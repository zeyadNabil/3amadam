(() => {
  const W = document.documentElement.clientWidth;
  const out = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width && (r.right > W + 1 || r.left < -1)) {
      let p = el.parentElement, clipped = false;
      while (p && p !== document.body) {
        const o = getComputedStyle(p);
        if (o.overflowX !== 'visible' || o.overflow === 'hidden' || o.overflow === 'clip') { clipped = true; break; }
        p = p.parentElement;
      }
      if (!clipped && getComputedStyle(el).position !== 'fixed') {
        out.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')} L${Math.round(r.left)} R${Math.round(r.right)}`);
      }
    }
  }
  return out.slice(0, 25);
})()
