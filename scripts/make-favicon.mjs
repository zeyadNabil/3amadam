import sharp from 'sharp';
import fs from 'fs';

const src = 'src/assets/brand/3amadamLogoMark-256.png';
const bg = { r: 8, g: 6, b: 4, alpha: 1 };

async function pngAt(size) {
  return sharp(src)
    .resize(size, size, { fit: 'contain', background: bg })
    .png()
    .toBuffer();
}

function icoFromPngs(pngs) {
  const count = pngs.length;
  const headerSize = 6 + count * 16;
  let offset = headerSize;
  const entries = [];
  for (const png of pngs) {
    const width = png.readUInt32BE(16);
    const height = png.readUInt32BE(20);
    entries.push({
      width: width >= 256 ? 0 : width,
      height: height >= 256 ? 0 : height,
      size: png.length,
      offset,
      png,
    });
    offset += png.length;
  }
  const buf = Buffer.alloc(offset);
  buf.writeUInt16LE(0, 0);
  buf.writeUInt16LE(1, 2);
  buf.writeUInt16LE(count, 4);
  let eOff = 6;
  for (const e of entries) {
    buf.writeUInt8(e.width, eOff++);
    buf.writeUInt8(e.height, eOff++);
    buf.writeUInt8(0, eOff++);
    buf.writeUInt8(0, eOff++);
    buf.writeUInt16LE(1, eOff);
    eOff += 2;
    buf.writeUInt16LE(32, eOff);
    eOff += 2;
    buf.writeUInt32LE(e.size, eOff);
    eOff += 4;
    buf.writeUInt32LE(e.offset, eOff);
    eOff += 4;
  }
  for (const e of entries) {
    e.png.copy(buf, e.offset);
  }
  return buf;
}

const png16 = await pngAt(16);
const png32 = await pngAt(32);
const png48 = await pngAt(48);
const png180 = await pngAt(180);

fs.writeFileSync('public/favicon-16.png', png16);
fs.writeFileSync('public/favicon-32.png', png32);
fs.writeFileSync('public/favicon-48.png', png48);
fs.writeFileSync('public/favicon.png', png32);
fs.writeFileSync('public/apple-touch-icon.png', png180);
fs.writeFileSync('public/favicon.ico', icoFromPngs([png16, png32, png48]));

console.log('Favicon assets written from logo mark');
