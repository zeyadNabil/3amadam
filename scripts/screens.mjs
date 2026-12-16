// Screenshots at the acceptance widths using headless Edge/Chrome over the DevTools protocol.
// Usage: node scripts/screens.mjs <name> <route> [--full] [--widths=360,768,1280]
//        [--base=http://localhost:4300] [--scroll=600] [--reduced] [--wait=2500] [--eval="js"]
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const flag = (k, d) => {
  const hit = args.find((a) => a === `--${k}` || a.startsWith(`--${k}=`));
  if (!hit) return d;
  return hit.includes('=') ? hit.slice(k.length + 3) : true;
};
const [name = 'page', route = '/'] = args.filter((a) => !a.startsWith('--'));
const base = flag('base', 'http://localhost:4300');
const widths = String(flag('widths', '360,768,1280')).split(',').map(Number);
const full = !!flag('full', false);
const scrollY = Number(flag('scroll', 0));
const reduced = !!flag('reduced', false);
const wait = Number(flag('wait', 2500));
const evalArg = flag('eval', '');
const evalJs = evalArg.startsWith?.('@') ? readFileSync(evalArg.slice(1), 'utf8') : evalArg;

const browser = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
].find(existsSync);
if (!browser) throw new Error('No Edge/Chrome found');

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, '.screens');
mkdirSync(outDir, { recursive: true });

const port = 9300 + Math.floor(Math.random() * 500);
const proc = spawn(
  browser,
  [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${join(tmpdir(), `shots-${port}`)}`,
    '--no-first-run',
    '--hide-scrollbars',
    '--disable-gpu',
    'about:blank',
  ],
  { stdio: 'ignore' },
);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function targetWs() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find((t) => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {
      /* not ready */
    }
    await sleep(200);
  }
  throw new Error('DevTools endpoint not ready');
}

const ws = new WebSocket(await targetWs());
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let seq = 0;
const pending = new Map();
const events = [];
ws.addEventListener('message', (m) => {
  const msg = JSON.parse(m.data);
  if (msg.id && pending.has(msg.id)) {
    pending.get(msg.id)(msg);
    pending.delete(msg.id);
  } else if (msg.method) {
    events.push(msg);
  }
});
const send = (method, params = {}) =>
  new Promise((resolve, reject) => {
    const id = ++seq;
    pending.set(id, (msg) => (msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result)));
    ws.send(JSON.stringify({ id, method, params }));
  });

await send('Page.enable');
await send('Runtime.enable');
if (reduced) {
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  });
}

for (const w of widths) {
  const h = w < 700 ? 760 : w < 1000 ? 1024 : 800;
  await send('Emulation.setDeviceMetricsOverride', {
    width: w,
    height: h,
    deviceScaleFactor: 1,
    mobile: w < 700,
  });
  await send('Page.navigate', { url: base + route });
  await sleep(wait);
  if (evalJs) {
    const out = await send('Runtime.evaluate', {
      expression: evalJs,
      awaitPromise: true,
      returnByValue: true,
    });
    if (out.exceptionDetails) console.log('eval error:', out.exceptionDetails.exception?.description);
    else if (out.result?.value !== undefined) console.log(JSON.stringify(out.result.value));
    await sleep(700);
  }
  if (scrollY) {
    await send('Runtime.evaluate', {
      expression: `window.scrollTo({ top: ${scrollY}, behavior: 'instant' })`,
    });
    await sleep(900);
  }
  const errors = events
    .filter((e) => e.method === 'Runtime.exceptionThrown')
    .map((e) => e.params.exceptionDetails?.exception?.description ?? e.params.exceptionDetails?.text);
  events.length = 0;

  let clip;
  if (full) {
    // Reveal everything that animates in on scroll before measuring.
    await send('Runtime.evaluate', {
      expression:
        "document.querySelectorAll('.reveal').forEach(e=>e.classList.add('is-revealed'));document.documentElement.scrollHeight",
    });
    const { result } = await send('Runtime.evaluate', {
      expression: 'Math.min(document.documentElement.scrollHeight, 9000)',
    });
    clip = { x: 0, y: 0, width: w, height: result.value, scale: 1 };
    await sleep(600);
  }
  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    captureBeyondViewport: full,
    ...(clip ? { clip } : {}),
  });
  const file = join(outDir, `${name}-${w}.png`);
  writeFileSync(file, Buffer.from(shot.data, 'base64'));
  console.log(file + (errors.length ? `\n  JS errors: ${errors.join(' | ')}` : ''));
}

ws.close();
proc.kill();
process.exit(0);
