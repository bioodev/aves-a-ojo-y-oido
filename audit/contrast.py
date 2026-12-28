#!/usr/bin/env python3
"""Contraste WCAG de textos con fondo pintado (soporta oklch vía canvas)."""
import json
import os
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

CHROME = os.environ.get("HERMES_CHROME", "/opt/chrome-for-testing/current/chrome-linux64/chrome")
BASE = os.environ.get("BASE", "http://127.0.0.1:8788/").rstrip("/") + "/"
OUT = Path(__file__).parent / "shots"

JS = r"""
() => {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  const ctx = cv.getContext('2d', { willReadFrequently: true });
  function rgba(str) {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = str;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  }
  function over(top, bot) {
    const a = top[3] + bot[3] * (1 - top[3]);
    if (a === 0) return [0, 0, 0, 0];
    return [
      (top[0] * top[3] + bot[0] * bot[3] * (1 - top[3])) / a,
      (top[1] * top[3] + bot[1] * bot[3] * (1 - top[3])) / a,
      (top[2] * top[3] + bot[2] * bot[3] * (1 - top[3])) / a,
      a,
    ];
  }
  function lin(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function lum(c) { return 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]); }
  function ratio(a, b) { const l1 = lum(a), l2 = lum(b); const hi = Math.max(l1, l2), lo = Math.min(l1, l2); return (hi + 0.05) / (lo + 0.05); }
  const SKIP = el => el.closest('.feature, .listener, .play-big, .feature-play, .pill, noscript, script, style, svg');
  const out = [];
  for (const el of document.querySelectorAll('body *')) {
    if (SKIP(el)) continue;
    const direct = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim().length > 0);
    if (!direct.length) continue;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.display === 'none' || parseFloat(s.opacity) < 0.9) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    if (el.closest('.opt.is-dim')) continue;
    // fondos: junta ancestros hasta uno con alpha 1 (o body)
    const layers = [];
    let n = el, imageBg = false, ok = false;
    while (n) {
      const ns = getComputedStyle(n);
      if (ns.backgroundImage && ns.backgroundImage !== 'none') imageBg = true;
      const c = rgba(ns.backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] >= 0.999) { ok = true; break; }
      n = n.parentElement;
    }
    if (!ok || imageBg) continue;
    let bg = layers.pop();
    while (layers.length) bg = over(layers.pop(), bg);
    let fg = rgba(s.color);
    fg = over(fg, bg);
    const px = parseFloat(s.fontSize);
    const bold = parseInt(s.fontWeight, 10) >= 600;
    const large = px >= 24 || (px >= 18.66 && bold);
    const need = large ? 3 : 4.5;
    const cr = ratio(fg, bg);
    {
      out.push({ text: direct.map(t => t.textContent.trim()).join(' ').slice(0, 42), cr: Math.round(cr * 100) / 100, need, px: Math.round(px * 10) / 10, cls: (el.className || el.tagName).toString().slice(0, 30) });
    }
  }
  return out;
}
"""


def run():
    fails = []
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        for theme in ("light", "dark"):
            ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=1)
            page = ctx.new_page()
            page.goto(BASE + "#/inicio")
            page.wait_for_selector(".feature")
            page.evaluate(f"localStorage.setItem('cac:theme', '{theme}')")
            page.reload()
            page.wait_for_selector(".feature")
            page.wait_for_timeout(300)
            for route in ("#/inicio", "#/jugar/oido", "#/jugar/pistas", "#/jugar/ojo", "#/ficha/picaflor-azul", "#/libreta", "#/fuentes", "#/en-linea"):
                page.goto(BASE + route)
                page.wait_for_timeout(500)
                rows = page.evaluate(JS)
                low = [r for r in rows if r["cr"] < r["need"]]
                near = [r for r in rows if r["cr"] < r["need"] + 0.6]
                mins = sorted(rows, key=lambda r: r["cr"])[:3]
                print(f"[{theme}] {route}: n={len(rows)} | cerca={len(near)} | fallan={len(low)} | min={[(m['cr'], m['text'][:22]) for m in mins]}")
                fails += low
            ctx.close()
        b.close()
    print("\nTOTAL FALLAS:", len(fails))
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(run())
