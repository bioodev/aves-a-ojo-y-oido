#!/usr/bin/env python3
"""Snapshot de las 23 aves del Museo Bioacústico para "Aves: a ojo y oído".

- Lee la API publica de Supabase que usa el sitio (anon key publica, embebida
  en su bundle JS). No guarda credenciales en disco ni en la salida.
- Reemplaza las 4 fotos marcadas (c) por fotos Creative Commons de iNaturalist.
- Normaliza a webp (fotos/espectrogramas) y m4a mono 64 kbps (audio).
- Deja procedencia y licencia por asset en aves.json (meta + aves).
"""
import datetime
import json
import re
import subprocess
import unicodedata
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATOS = ROOT / "datos"
APP = ROOT / "app"
ASSETS = APP / "assets"
SITIO = "https://museobioacustico.org/"
UA = {
    "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126 Safari/537.36"
}

# Fotos del museo marcadas (c) que se reemplazan por fotos CC de iNaturalist.
PHOTO_OVERRIDES = {
    "concon": {
        "author": "Federico Muñoz",
        "license": "CC0",
        "observation": 243478553,
        "photo_id": 434160694,
        "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/434160694/large.jpeg",
        "source_page": "https://www.inaturalist.org/observations/243478553",
    },
    "aguilucho-de-cola-rojiza": {
        "author": "Gabriel Delasala",
        "license": "CC BY-NC",
        "observation": 281858768,
        "photo_id": 506347792,
        "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/506347792/large.jpg",
        "source_page": "https://www.inaturalist.org/observations/281858768",
    },
    "pilpilen-austral": {
        "author": "Patricia Bacchetti",
        "license": "CC BY",
        "observation": 412929949,
        "photo_id": 759904950,
        "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/759904950/large.jpg",
        "source_page": "https://www.inaturalist.org/observations/412929949",
    },
    "hued-hued-castano": {
        "author": "Quentin Vandemoortele",
        "license": "CC BY-NC",
        "observation": 199314495,
        "photo_id": 351452496,
        "url": "https://inaturalist-open-data.s3.amazonaws.com/photos/351452496/large.jpg",
        "source_page": "https://www.inaturalist.org/observations/199314495",
    },
}

LICENSE_URL = {
    "CC BY": "https://creativecommons.org/licenses/by/",
    "CC BY-SA": "https://creativecommons.org/licenses/by-sa/",
    "CC BY-NC": "https://creativecommons.org/licenses/by-nc/",
    "CC BY-NC-SA": "https://creativecommons.org/licenses/by-nc-sa/",
    "CC BY-ND": "https://creativecommons.org/licenses/by-nd/",
    "CC BY-NC-ND": "https://creativecommons.org/licenses/by-nc-nd/",
    "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
    "CC0 (Dominio publico)": "https://creativecommons.org/publicdomain/zero/1.0/",
}


def fetch(url, headers=None):
    h = dict(UA)
    h.update(headers or {})
    req = urllib.request.Request(url, headers=h)
    with urllib.request.urlopen(req, timeout=90) as r:
        return r.read()


def supabase_config():
    html = fetch(SITIO).decode("utf-8", "ignore")
    js_path = re.search(r'src="(/assets/index-[^"]+\.js)"', html).group(1)
    js = fetch(SITIO.rstrip("/") + js_path).decode("utf-8", "ignore")
    base = re.search(r"https://[a-z0-9]+\.supabase\.co", js).group(0)
    key = re.search(
        r"eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{50,}\.[A-Za-z0-9_-]{20,}", js
    ).group(0)
    return base, key


def get_json(base, key, path):
    raw = fetch(base + path, {"apikey": key, "Authorization": "Bearer " + key})
    return json.loads(raw)


def slugify(name):
    s = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def img_fields(source_name, author, license_, platform, source_page, source_url, replaced=False):
    return {
        "source_name": source_name,
        "author": (author or "").strip(),
        "license": license_ or "",
        "license_url": LICENSE_URL.get(license_ or "", ""),
        "platform": platform or "",
        "source_page": source_page or "",
        "source_url": source_url or "",
        "replaced": replaced,
    }


def main():
    base, key = supabase_config()
    species = get_json(base, key, "/rest/v1/species?select=*&limit=200")
    points = get_json(base, key, "/rest/v1/map_recordings?select=*&limit=500")
    (DATOS / "species_raw.json").write_text(json.dumps(species, ensure_ascii=False, indent=1))
    (DATOS / "map_recordings_raw.json").write_text(json.dumps(points, ensure_ascii=False, indent=1))

    birds = [x for x in species if x.get("taxon") == "aves"]
    by_species = {}
    for p in points:
        by_species.setdefault(p["species_id"], []).append(p)

    for sub in ("img", "audio", "spectro"):
        (ASSETS / sub).mkdir(parents=True, exist_ok=True)

    out = []
    replaced_slugs = []
    for b in birds:
        slug = slugify(b["common_name"])
        sg = b.get("spectrogram_image")
        if isinstance(sg, str):
            sg = json.loads(sg)
        sg = sg or {}
        img_out = ASSETS / f"img/{slug}.webp"
        aud_out = ASSETS / f"audio/{slug}.m4a"
        sg_out = ASSETS / f"spectro/{slug}.webp"

        ov = PHOTO_OVERRIDES.get(slug)
        if ov:
            img_raw = ASSETS / f"img/{slug}.src"
            img_raw.write_bytes(fetch(ov["url"]))
            run(["ffmpeg", "-y", "-i", str(img_raw), "-vf", "scale='min(760,iw)':-2",
                 "-c:v", "libwebp", "-quality", "82", str(img_out)])
            img_raw.unlink()
            image = img_fields(
                "iNaturalist", ov["author"], ov["license"], "iNaturalist",
                ov["source_page"], ov["url"], replaced=True,
            )
            image["observation"] = ov["observation"]
            image["photo_id"] = ov["photo_id"]
            replaced_slugs.append(slug)
        else:
            img_raw = ASSETS / f"img/{slug}.src"
            img_raw.write_bytes(fetch(b["image_url"]))
            run(["ffmpeg", "-y", "-i", str(img_raw), "-vf", "scale='min(760,iw)':-2",
                 "-c:v", "libwebp", "-quality", "82", str(img_out)])
            img_raw.unlink()
            image = img_fields(
                "Museo Bioacústico", b.get("image_author", ""), b.get("image_license", ""),
                b.get("image_source_platform", ""), b.get("image_source_url", ""),
                b["image_url"], replaced=False,
            )
        image["url"] = f"assets/img/{slug}.webp"

        aud_raw = ASSETS / f"audio/{slug}.src"
        aud_raw.write_bytes(fetch(b["audio_url"]))
        run(["ffmpeg", "-y", "-i", str(aud_raw), "-ac", "1", "-b:a", "64k", str(aud_out)])
        aud_raw.unlink()

        sg_url = sg.get("url")
        if sg_url:
            sg_out.write_bytes(fetch(sg_url))

        pts = by_species.get(b["id"], [])
        out.append({
            "id": b["id"],
            "slug": slug,
            "common_name": (b.get("common_name") or "").strip(),
            "scientific_name": (b.get("scientific_name") or "").strip(),
            "taxon": b.get("taxon"),
            "order": b.get("order"),
            "family": b.get("family"),
            "conservation_status": b.get("conservation_status"),
            "iucn_global_status": b.get("iucn_global_status"),
            "description": b.get("description") or "",
            "sound_description": b.get("sound_description") or "",
            "habitat": b.get("habitat") or "",
            "frequency_min": b.get("frequency_min"),
            "frequency_max": b.get("frequency_max"),
            "frequency_range": b.get("frequency_range") or "",
            "recording_location": b.get("recording_location") or "",
            "recording_date": b.get("recording_date") or "",
            "recordist": b.get("recordist") or "",
            "featured": bool(b.get("featured")),
            "source": {
                "name": "Museo Bioacústico",
                "url": "https://museobioacustico.org/",
                "species_url": "https://museobioacustico.org/especie/" + b["id"],
            },
            "image": image,
            "audio": {
                "url": f"assets/audio/{slug}.m4a",
                "source_url": b["audio_url"],
                "duration": sg.get("duration"),
                "recordist": (b.get("recordist") or "").strip(),
                "license": "No declarada",
                "license_url": "",
                "source_name": "Museo Bioacústico",
                "source_page": "https://museobioacustico.org/",
            },
            "spectrogram": {
                "url": f"assets/spectro/{slug}.webp",
                "width": sg.get("width"),
                "height": sg.get("height"),
                "duration": sg.get("duration"),
                "min_hz": sg.get("min_hz"),
                "max_hz": sg.get("max_hz"),
                "vis_min_hz": sg.get("vis_min_hz"),
                "vis_max_hz": sg.get("vis_max_hz"),
            },
            "map_recordings": [
                {k: p.get(k) for k in ("latitude", "longitude", "location_name", "recording_date", "recordist")}
                for p in pts
            ],
        })

    today = datetime.date.today().isoformat()
    data = {
        "meta": {
            "app": "Aves: a ojo y oído",
            "version": "1.0.1",
            "snapshot": today,
            "total_birds": len(out),
            "sources": [
                {"name": "Museo Bioacústico", "url": "https://museobioacustico.org/",
                 "used_for": "las 23 fichas, 23 audios, 23 espectrogramas y 19 fotos"},
                {"name": "iNaturalist", "url": "https://www.inaturalist.org/",
                 "used_for": "4 fotos de reemplazo con licencia Creative Commons"},
            ],
            "photo_replacements": replaced_slugs,
            "license_summary": {
                "photos": "23 de 23 fotos con licencia Creative Commons: 19 del Museo Bioacústico y 4 de iNaturalist.",
                "audio": "23 grabaciones del Museo Bioacústico, con crédito a cada grabador. La fuente no declara licencia de uso; permiso formal pendiente.",
            },
            "donation": {
                "name": "Museo Bioacústico",
                "email": "contacto@museobioacustico.org",
                "site": "https://museobioacustico.org/",
                "note": "El museo recibe donaciones por transferencia bancaria y tiene beneficio tributario bajo la Ley de Donaciones Culturales (Ley 18.985). Datos publicados en su sitio; verifícalos allá antes de transferir.",
                "bank": [
                    {"label": "Nombre / Beneficiario", "value": "Museo Bioacústico"},
                    {"label": "RUT", "value": "65.217.977-0"},
                    {"label": "Banco", "value": "BancoEstado"},
                    {"label": "Tipo de cuenta", "value": "Cuenta RUT (Chequera Electrónica)"},
                    {"label": "Número de cuenta", "value": "53372371451"},
                    {"label": "Código SWIFT / BIC", "value": "BECHCLRMXXX"},
                ],
            },
        },
        "aves": out,
    }
    (DATOS / "aves.json").write_text(json.dumps(data, ensure_ascii=False, indent=1))
    (APP / "aves.json").write_text(json.dumps(data, ensure_ascii=False, indent=1))
    print("aves:", len(out), "| fotos reemplazadas:", ", ".join(replaced_slugs))
    print("img:", len(list((ASSETS / "img").glob("*.webp"))),
          "audio:", len(list((ASSETS / "audio").glob("*.m4a"))),
          "spectro:", len(list((ASSETS / "spectro").glob("*.webp"))))


if __name__ == "__main__":
    main()
