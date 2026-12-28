#!/usr/bin/env python3
"""Checklist PWA de Aves: a ojo y oído (manifest, íconos reales, SW, color-scheme, estado)."""
import json
import os
import struct
import sys
import urllib.request
from pathlib import Path
from urllib.parse import urljoin

from playwright.sync_api import sync_playwright

CHROME = os.environ.get("HERMES_CHROME", "/opt/chrome-for-testing/current/chrome-linux64/chrome")
BASE = os.environ.get("BASE", "http://127.0.0.1:8788/").rstrip("/") + "/"
errors = []
results = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), str(detail)))
    print(("PASS " if ok else "FAIL ") + name + ((" :: " + str(detail)) if detail != "" else ""))
    return ok


def fetch(url):
    with urllib.request.urlopen(url, timeout=15) as r:
        return r.status, r.read()


def png_dims(data):
    if data[:8] != b"\x89PNG\r\n\x1a\n":
        return None
    return struct.unpack(">II", data[16:24])


def main():
    code, body = fetch(BASE + "manifest.webmanifest")
    manifest = json.loads(body)
    check("manifest 200 JSON", code == 200 and isinstance(manifest, dict), code)
    for field in ("name", "short_name", "display", "start_url", "theme_color", "lang", "description"):
        check(f"manifest.{field}", bool(manifest.get(field)), manifest.get(field))
    check("manifest display standalone", manifest.get("display") == "standalone", manifest.get("display"))
    icons = manifest.get("icons", [])
    check("manifest iconos declarados", len(icons) >= 3, [i.get("sizes") for i in icons])
    seen = {}
    for icon in icons:
        data = fetch(urljoin(BASE, icon["src"]))[1]
        dims = png_dims(data)
        declared = icon.get("sizes")
        seen[declared] = dims
        check(f"ícono {icon['src']} es PNG real {declared}", dims is not None and f"{dims[0]}x{dims[1]}" == declared, dims)
    check("maskable 512 presente",
          any(i.get("purpose") == "maskable" and i.get("sizes") == "512x512" for i in icons), icons)
    apple = fetch(BASE + "icons/apple-touch-icon.png")[1]
    check("apple-touch-icon 180x180", png_dims(apple) == (180, 180), png_dims(apple))
    code, index = fetch(BASE + "index.html")
    html = index.decode()
    check("index enlaza manifest", 'rel="manifest"' in html and "manifest.webmanifest" in html)
    check("index apple-mobile-web-app-capable", 'name="apple-mobile-web-app-capable"' in html)
    code, sw = fetch(BASE + "sw.js")
    check("sw.js servido", code == 200 and b"serviceWorker" not in b"", code)

    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME, args=["--no-sandbox"])
        ctx = b.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, locale="es-CL")
        page = ctx.new_page()
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(BASE + "#/inicio", wait_until="networkidle")
        page.wait_for_selector(".feature")
        cs_meta = page.get_attribute('meta[name="color-scheme"]', "content")
        cs_css = page.evaluate("getComputedStyle(document.documentElement).colorScheme")
        check("meta color-scheme light dark", cs_meta and "light" in cs_meta and "dark" in cs_meta, cs_meta)
        check("CSS color-scheme computado", cs_css in ("light", "light dark", "dark"), cs_css)
        regs = page.evaluate("navigator.serviceWorker.getRegistrations().then(rs => rs.map(r => ({scope:r.scope, active:!!r.active})))")
        check("service worker registrado", len(regs) > 0 and regs[0]["active"], regs)
        check("scope = BASE", any(r["scope"].rstrip("/") == BASE.rstrip("/") for r in regs), regs)

        # Estado persistente: tema tras reload + deep link hash
        page.click('[data-action="theme"]')
        page.wait_for_timeout(200)
        check("tema oscuro aplicado", page.evaluate("document.documentElement.dataset.theme") == "dark")
        page.reload(wait_until="networkidle")
        page.wait_for_selector(".feature")
        check("tema persiste tras reload", page.evaluate("document.documentElement.dataset.theme") == "dark")
        page.goto(BASE + "#/jugar/oido", wait_until="networkidle")
        page.wait_for_selector(".listener")
        page.reload(wait_until="networkidle")
        page.wait_for_selector(".listener")
        check("deep link #/jugar/oido sobrevive reload", page.title().startswith("Oído fino"), page.title())

        # Estado de práctica persiste: responder 1 y recargar libreta
        page.click('.opt[data-correct="1"]')
        page.wait_for_selector(".sheet")
        page.wait_for_timeout(200)
        page.goto(BASE + "#/libreta", wait_until="networkidle")
        page.wait_for_selector(".grid")
        page.reload(wait_until="networkidle")
        page.wait_for_selector(".grid")
        marked = page.locator(".bird.is-practica, .bird[data-practica]").count()
        chips = page.locator(".chip").all_inner_texts()
        check("progreso persiste tras reload", "En práctica" in " ".join(chips) and page.locator(".grid .bird").count() == 23,
              f"marked={marked} chips={chips}")
        ctx.close()
        b.close()

    check("sin pageerror", len(errors) == 0, errors[:3])
    fails = [r for r in results if not r[1]]
    print(f"\nTOTAL {len(results) - len(fails)} PASS / {len(fails)} FAIL")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
