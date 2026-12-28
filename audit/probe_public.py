#!/usr/bin/env python3
"""Sonda de la app pública Aves: a ojo y oído.

Mide render (5 anchos), flujos de los 3 juegos, fuentes y donación, PWA/offline
real y duelo en línea entre dos contextos. Devuelve exit != 0 si algo falla.
"""
import json
import os
import sys
import time
from pathlib import Path

from playwright.sync_api import sync_playwright

CHROME = os.environ.get("HERMES_CHROME", "/opt/chrome-for-testing/current/chrome-linux64/chrome")
BASE = os.environ.get("BASE", "http://127.0.0.1:8788/").rstrip("/") + "/"
OUT = Path(__file__).parent / "shots"
OUT.mkdir(parents=True, exist_ok=True)

results = []
errors = []
console_errors = []


def check(name, ok, detail=""):
    results.append((name, bool(ok), str(detail)))
    print(("PASS " if ok else "FAIL ") + name + ((" :: " + str(detail)) if detail != "" else ""))
    return bool(ok)


def wait_fonts(page):
    page.evaluate("document.fonts.ready")
    page.wait_for_timeout(200)


def attach(page, tag):
    page.on("pageerror", lambda e: errors.append(f"[{tag}] {e}"))
    page.on("console", lambda m: console_errors.append(f"[{tag}] {m.type}: {m.text}") if m.type == "error" else None)


def metrics(page):
    return page.evaluate(
        """() => {
          const de = document.documentElement;
          const imgs = [...document.images].filter(i => i.getBoundingClientRect().width > 0);
          const ctrls = [...document.querySelectorAll('button, [role=button], .btn, .tabbar a, input')].filter(e => {
            const r = e.getBoundingClientRect(); const s = getComputedStyle(e);
            return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none';
          });
          const small = ctrls.map(e => { const r = e.getBoundingClientRect(); return {t:(e.innerText||e.getAttribute('aria-label')||e.name||'').trim().slice(0,32), w:Math.round(r.width), h:Math.round(r.height)}; })
            .filter(x => x.h < 44);
          return {
            vw: innerWidth,
            doc: de.scrollWidth,
            body: document.body.scrollWidth,
            overflowX: getComputedStyle(de).overflowX,
            broken: imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.getAttribute('src')).slice(0,3),
            imgs: imgs.length,
            small,
            ctrls: ctrls.length,
            title: document.title,
          };
        }"""
    )


def gate(page, label, allow_inline_links=True):
    m = metrics(page)
    ok = m["doc"] <= m["vw"] and m["body"] <= m["vw"] and not m["broken"] and not m["small"]
    check("render " + label, ok, json.dumps(m, ensure_ascii=False))
    return m


def goto(page, route):
    page.goto(BASE + route, wait_until="domcontentloaded")
    page.wait_for_timeout(250)


def finish_round(page, first_wrong=False):
    """Responde 8 preguntas del juego actual y devuelve el título del resumen."""
    answered = 0
    wrong_done = not first_wrong
    while answered < 8:
        page.wait_for_selector(".options .opt", timeout=8000)
        if not wrong_done:
            sel = '.opt:not([data-correct="1"])'
            wrong_done = True
        else:
            sel = '.opt[data-correct="1"]'
        page.click(sel + " >> nth=0")
        page.wait_for_selector(".sheet", timeout=8000)
        answered += 1
        page.click('[data-action="next"]')
        page.wait_for_timeout(80)
    page.wait_for_selector(".summary-title", timeout=8000)
    return page.inner_text(".summary-title")


def run_games(browser):
    ctx = browser.new_context(
        viewport={"width": 390, "height": 844}, device_scale_factor=2,
        is_mobile=True, has_touch=True, locale="es-CL",
        permissions=["clipboard-read", "clipboard-write"],
    )
    page = ctx.new_page()
    attach(page, "juegos")

    goto(page, "#/inicio")
    page.wait_for_selector(".feature")
    wait_fonts(page)
    check("título inicio", page.title().startswith("Aves: a ojo y oído"), page.title())
    check("nav en línea en inicio", page.locator('a[href="#/en-linea"]').count() >= 1,
          page.locator('a[href="#/en-linea"]').count())
    gate(page, "inicio 390")
    page.screenshot(path=str(OUT / "inicio-390.png"), full_page=True)

    # Ojo avizor: ronda completa con todas correctas
    goto(page, "#/jugar/ojo")
    page.wait_for_selector(".photo")
    wait_fonts(page)
    ok_photo = page.evaluate("document.querySelector('.photo').naturalWidth > 0")
    check("ojo: foto cargada", ok_photo)
    gate(page, "ojo 390")
    title = finish_round(page)
    check("ojo: ronda completa 8/8", title == "8 de 8", title)
    gate(page, "resumen ojo 390")

    # Oído fino: primera respuesta incorrecta (feedback 'Casi.') y resto correctas
    goto(page, "#/jugar/oido")
    page.wait_for_selector(".listener")
    wait_fonts(page)
    page.click(".play-big")
    page.wait_for_timeout(900)
    pressed = page.get_attribute(".play-big", "aria-pressed")
    audio_state = page.evaluate("(() => { const a = document.querySelector('audio'); return a ? {src: a.currentSrc ? a.currentSrc.split('/').slice(-2).join('/') : '', paused: a.paused, dur: a.duration} : null; })()")
    check("oído: botón reproduce y audio activo", pressed == "true", f"pressed={pressed} audio={audio_state}")
    title = finish_round(page, first_wrong=True)
    check("oído: ronda con 1 error da 7 de 8", title == "7 de 8", title)

    # Pistas: revelar pista, fallar una, completar
    goto(page, "#/jugar/pistas")
    page.wait_for_selector(".clues")
    before = page.locator(".clues li").count()
    page.click('[data-action="reveal"]')
    page.wait_for_timeout(200)
    after = page.locator(".clues li").count()
    check("pistas: revelar agrega pista", after == before + 1, f"{before}->{after}")
    title = finish_round(page, first_wrong=True)
    check("pistas: ronda completa con 1 error", title == "7 de 8", title)

    # Ficha
    goto(page, "#/ficha/picaflor-azul")
    page.wait_for_selector(".ficha-hero")
    wait_fonts(page)
    check("ficha: foto cargada", page.evaluate("document.querySelector('.ficha-hero').naturalWidth > 0"))
    credit = page.inner_text(".credit") if page.locator(".credit").count() else ""
    check("ficha: crédito con licencia", ("CC" in credit) or ("©" in credit), credit[:140])
    check("ficha: enlace a fuentes", page.locator('a[href="#/fuentes"]').count() >= 1)
    gate(page, "ficha 390")
    page.screenshot(path=str(OUT / "ficha-390.png"), full_page=True)

    # Fuentes y donación
    goto(page, "#/fuentes")
    page.wait_for_selector(".source-list")
    wait_fonts(page)
    txt = page.inner_text(".view-fuentes")
    check("fuentes: donación visible", "Donar al Museo Bioacústico" in txt and "Ley de Donaciones Culturales" in txt)
    check("fuentes: enlace al sitio del museo", page.locator('a[href^="https://museobioacustico"]').count() >= 1)
    check("fuentes: fuentes listadas", page.locator(".source-row").count() >= 2, page.locator(".source-row").count())
    check("fuentes: 23 créditos por ave", page.locator(".credit-row").count() == 23, page.locator(".credit-row").count())
    copies = page.locator('[data-action="copy"]')
    check("fuentes: botones copiar donación", copies.count() >= 3, copies.count())
    if copies.count():
        copies.first.click()
        page.wait_for_timeout(300)
        clipboard = page.evaluate("navigator.clipboard.readText()")
        check("fuentes: copiar funciona", len(clipboard) > 2, clipboard[:60])
    gate(page, "fuentes 390")
    page.screenshot(path=str(OUT / "fuentes-390.png"), full_page=True)

    # Libreta
    goto(page, "#/libreta")
    page.wait_for_selector(".grid")
    wait_fonts(page)
    cards = page.locator(".bird").count()
    check("libreta: 23 aves", cards == 23, cards)
    gate(page, "libreta 390")
    page.screenshot(path=str(OUT / "libreta-390.png"), full_page=True)

    # En línea: entrada, validación de código
    goto(page, "#/en-linea")
    page.wait_for_selector(".duel-form")
    wait_fonts(page)
    gate(page, "en-linea 390")
    page.fill("#duel-alias", "Anfitrión")
    page.fill("#duel-code", "AB")
    page.click('[data-action="join-room"]')
    page.wait_for_timeout(200)
    err_visible = page.is_visible("#duel-form-error")
    check("en-linea: valida código corto", err_visible, page.inner_text("#duel-form-error") if err_visible else "")
    page.screenshot(path=str(OUT / "en-linea-390.png"), full_page=True)

    # Tema oscuro + contraste de fondo
    goto(page, "#/inicio")
    page.wait_for_selector(".feature")
    bg_light = page.evaluate("getComputedStyle(document.body).backgroundColor")
    page.click('[data-action="theme"]')
    page.wait_for_timeout(250)
    theme = page.evaluate("document.documentElement.dataset.theme")
    bg_dark = page.evaluate("getComputedStyle(document.body).backgroundColor")
    check("tema oscuro alterna", theme == "dark" and bg_dark != bg_light, f"{bg_light} -> {bg_dark}")
    gate(page, "inicio oscuro 390")
    page.screenshot(path=str(OUT / "inicio-oscuro-390.png"), full_page=True)
    page.click('[data-action="theme"]')
    page.wait_for_timeout(150)

    ctx.close()


def run_sweep(browser):
    routes = ["#/inicio", "#/jugar/oido", "#/jugar/ojo", "#/jugar/pistas",
              "#/ficha/picaflor-azul", "#/libreta", "#/fuentes", "#/en-linea"]
    for w, h in [(320, 700), (375, 812), (414, 896), (768, 1024), (1440, 1000)]:
        c = browser.new_context(viewport={"width": w, "height": h}, locale="es-CL")
        p = c.new_page()
        attach(p, f"sweep{w}")
        pg = c.new_page()
        pg.close()
        for route in routes:
            p.goto(BASE + route, wait_until="domcontentloaded")
            p.wait_for_timeout(450)
            p.evaluate("document.fonts.ready")
            p.wait_for_timeout(80)
            gate(p, f"{route} @{w}")
        c.close()


def run_pwa_offline(browser):
    ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, locale="es-CL")
    page = ctx.new_page()
    attach(page, "pwa")
    goto(page, "#/inicio")
    page.wait_for_selector(".feature")
    sw = page.evaluate(
        """async () => {
          const reg = await navigator.serviceWorker.ready;
          return { scope: reg.scope, active: !!reg.active };
        }"""
    )
    check("pwa: service worker activo", sw.get("active") is True, sw)
    page.wait_for_timeout(800)
    keys = page.evaluate("caches.keys()")
    check("pwa: caché con versión", any(k.startswith("aves-a-ojo-y-oido-") for k in keys), keys)
    page.reload(wait_until="domcontentloaded")
    page.wait_for_selector(".feature")
    controlled = page.evaluate("!!navigator.serviceWorker.controller")
    check("pwa: página controlada por SW", controlled)
    entry_count = page.evaluate(
        """async () => { const ks = await caches.keys(); const c = await caches.open(ks[0]); return (await c.keys()).length; }"""
    )
    check("pwa: precache de app + 23 aves", entry_count >= 80, entry_count)

    ctx.set_offline(True)
    page.reload(wait_until="domcontentloaded")
    page.wait_for_selector(".feature", timeout=10000)
    offline_ok = page.evaluate("document.querySelector('.feature img') ? document.querySelector('.feature img').naturalWidth > 0 : false")
    check("offline: inicio renderiza con foto", offline_ok)
    page.goto(BASE + "#/jugar/oido", wait_until="domcontentloaded")
    page.wait_for_selector(".listener", timeout=10000)
    offline_spec = page.evaluate("document.querySelector('.listener img.spec').naturalWidth > 0")
    check("offline: juego de oído carga espectrograma", offline_spec)
    page.click(".play-big")
    page.wait_for_timeout(1200)
    pressed = page.get_attribute(".play-big", "aria-pressed")
    check("offline: audio disponible sin red", pressed == "true", f"aria-pressed={pressed}")
    page.screenshot(path=str(OUT / "offline-oido.png"), full_page=True)
    ctx.set_offline(False)
    ctx.close()


def wait_until(fn, timeout=25, interval=0.5):
    end = time.time() + timeout
    last = None
    while time.time() < end:
        try:
            last = fn()
            if last:
                return last
        except Exception as e:
            last = str(e)
        time.sleep(interval)
    return last


def run_duel(browser):
    a_ctx = browser.new_context(viewport={"width": 390, "height": 844}, locale="es-CL")
    b_ctx = browser.new_context(viewport={"width": 390, "height": 844}, locale="es-CL")
    a = a_ctx.new_page()
    b = b_ctx.new_page()
    attach(a, "duelA")
    attach(b, "duelB")

    a.goto(BASE + "#/en-linea", wait_until="domcontentloaded")
    a.wait_for_selector(".duel-form")
    a.fill("#duel-alias", "Anfitrión")
    a.click('[data-action="create-room"]')
    a.wait_for_selector(".room-code", timeout=20000)
    code = a.inner_text(".room-code").strip()
    check("duelo: sala creada con código", len(code) == 5 and code.isalnum(), code)
    gate(a, "sala anfitrión 390")
    a.screenshot(path=str(OUT / "duelo-lobby-host.png"), full_page=True)

    b.goto(BASE + "#/en-linea/" + code, wait_until="domcontentloaded")
    b.wait_for_selector("#duel-alias", timeout=10000)
    b.fill("#duel-alias", "Invitada")
    b.click('[data-action="join-confirm"]')
    b.wait_for_selector(".room-code", timeout=20000)
    gate(b, "sala invitada 390")

    both = wait_until(lambda: a.locator(".duel-player-row").count() >= 2 and b.locator(".duel-player-row").count() >= 2, 25)
    check("duelo: ambos se ven en la sala", bool(both),
          f"A={a.locator('.duel-player-row').count()} B={b.locator('.duel-player-row').count()}")
    if not both:
        a.screenshot(path=str(OUT / "duelo-fail-a.png"), full_page=True)
        b.screenshot(path=str(OUT / "duelo-fail-b.png"), full_page=True)
        a_ctx.close(); b_ctx.close()
        return
    a.click('[data-action="start-duel"]')
    started = wait_until(lambda: a.locator('[data-game="duelo"]').count() and b.locator('[data-game="duelo"]').count(), 15)
    check("duelo: ambos reciben la ronda", bool(started))
    if not started:
        a.screenshot(path=str(OUT / "duelo-fail-a.png"), full_page=True)
        b.screenshot(path=str(OUT / "duelo-fail-b.png"), full_page=True)
        a_ctx.close(); b_ctx.close()
        return

    # Ambos responden las 5 correctas, alternando y verificando marcador sincronizado
    for i in range(5):
        for p in (a, b):
            p.wait_for_selector('.opt[data-correct="1"]', timeout=10000)
            p.click('.opt[data-correct="1"]')
            p.wait_for_selector(".sheet", timeout=10000)
        if i == 0:
            score_sync = wait_until(lambda: a.locator(".duel-chip-score").all_inner_texts() == b.locator(".duel-chip-score").all_inner_texts(), 10)
            check("duelo: marcador sincronizado tras 1 respuesta", bool(score_sync),
                  f"A={a.locator('.duel-chip-score').all_inner_texts()} B={b.locator('.duel-chip-score').all_inner_texts()}")
            a.screenshot(path=str(OUT / "duelo-pregunta-respondida.png"), full_page=True)
        for p in (a, b):
            p.click('[data-action="duel-next"]')
            p.wait_for_timeout(150)

    sa = a.wait_for_selector(".summary-title", timeout=10000)
    sb = b.wait_for_selector(".summary-title", timeout=10000)
    ta, tb = a.inner_text(".summary-title"), b.inner_text(".summary-title")
    check("duelo: resumen 5 de 5 en ambos", ta == "5 de 5" and tb == "5 de 5", f"A={ta} B={tb}")
    rows_a, rows_b = a.locator(".duel-result-row").count(), b.locator(".duel-result-row").count()
    check("duelo: tabla con 2 jugadores", rows_a == 2 and rows_b == 2, f"{rows_a}/{rows_b}")
    scores_a = a.locator(".duel-result-score").all_inner_texts()
    scores_b = b.locator(".duel-result-score").all_inner_texts()
    check("duelo: puntaje 60/60", scores_a == ["60", "60"] and scores_b == ["60", "60"], f"{scores_a} / {scores_b}")
    txt = a.inner_text(".summary")
    check("duelo: nombres visibles", "Anfitrión" in txt and "Invitada" in txt, txt[:120].replace("\n", " | "))
    gate(a, "resumen duelo 390")
    a.screenshot(path=str(OUT / "duelo-resumen.png"), full_page=True)

    # A salir cierra la sala para B
    a.click('a[href="#/inicio"]')
    a.wait_for_selector(".feature", timeout=5000)
    gone = wait_until(lambda: b.locator(".duel-result-row").count() == 1, 12)
    check("duelo: salir saca al jugador de la sala", bool(gone),
          f"filas B={b.locator('.duel-result-row').count()}")
    a_ctx.close(); b_ctx.close()


def main():
    print(f"BASE={BASE}")
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=CHROME,
            args=["--no-sandbox", "--autoplay-policy=no-user-gesture-required", "--use-fake-ui-for-media-stream"],
        )
        try:
            run_games(browser)
            run_sweep(browser)
            run_pwa_offline(browser)
            run_duel(browser)
        finally:
            browser.close()

    print("\n--- console error ---")
    for m in console_errors[:20]:
        print(m)
    print("--- page errors ---")
    for e in errors[:20]:
        print(e)
    fails = [r for r in results if not r[1]]
    check("sin pageerror", len(errors) == 0, len(errors))
    check("sin console.error", len(console_errors) == 0, len(console_errors))
    fails = [r for r in results if not r[1]]
    print(f"\nTOTAL {len(results) - len(fails)} PASS / {len(fails)} FAIL")
    if fails:
        print("FALLOS:")
        for n, _, d in fails:
            print(" -", n, "::", d)
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
