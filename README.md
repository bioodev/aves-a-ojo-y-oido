# 🐦 Aves: a ojo y oído

![JavaScript](https://img.shields.io/badge/JavaScript-sin%20build-blue?logo=javascript) ![PWA](https://img.shields.io/badge/PWA-instalable-blue) ![Python](https://img.shields.io/badge/Python-3-blue?logo=python) ![Licencia](https://img.shields.io/badge/licencia-MIT-green)

> Aplicación web para aprender 23 aves de Chile por su foto, sus rasgos y su canto, sola o en un duelo de hasta 4 personas.

**[Probar en línea](https://aves-a-ojo-y-oido.netlify.app)**

![Pantalla de inicio: tres juegos, el ave del día, la libreta y el duelo a oído](docs/img/inicio.png)

*En la captura, fotos del [Museo Bioacústico](https://museobioacustico.org/) con licencia Creative Commons.*

## ✨ Qué incluye

| Juego | Cómo funciona |
|---|---|
| 👁️ Ojo avizor | Reconoce el ave por su foto |
| 👂 Oído fino | Reconoce el ave por su canto, con espectrograma |
| 🔭 Pistas de campo | Deduce el ave por familia, hábitat, frecuencia y localidad |
| 📓 Mi libreta | Guarda tu progreso en el navegador |
| 👥 Duelo a oído | Sala entre navegadores con código de 5 caracteres |

## 🔄 Cómo funciona

![Arquitectura: el script descarga datos del museo y de iNaturalist, y la app corre en el navegador](docs/img/arquitectura.png)

## ⚙️ Requisitos

| Qué | Para qué |
|---|---|
| Python 3 | Descargar los datos y servir la app |
| `ffmpeg` con soporte WebP y AAC | Comprimir fotos y audios |
| Internet | Descarga inicial y duelo en línea |

## 📥 Instalación

El repositorio **no incluye las fichas, fotos, cantos ni espectrogramas**. Se descargan una vez:

```bash
git clone https://github.com/bioodev/aves-a-ojo-y-oido.git
cd aves-a-ojo-y-oido
python3 datos/snapshot.py
```

## 🚀 Uso

```bash
python3 -m http.server 8788 --directory app
# abrir http://127.0.0.1:8788/#/inicio
```

El modo sin conexión funciona en `127.0.0.1` o con HTTPS.

## 🧪 Pruebas

En `audit/` hay sondas de navegador (flujo, PWA y contraste). Requieren Playwright.

## 🗂️ Estructura

```
app/            la aplicación (sitio estático)
  index.html    carga los estilos y scripts en orden
  sw.js         caché para jugar sin conexión
  js/           datos, audio, rondas, vistas y duelo
  css/          estilos por pantalla
  vendor/       librerías de terceros
  assets/       tipografías y, tras la descarga, fotos y cantos
datos/          snapshot.py, el script de descarga
audit/          pruebas de navegador
docs/           diagrama y captura
```

## ⚠️ Limitaciones

- El script lee la API pública que usa el sitio del museo: si el sitio cambia, puede dejar de funcionar.
- El duelo usa relays públicos de Nostr para conectar a los jugadores; no hay servidor propio.
- El contenido está en español y solo cubre las aves publicadas por el museo.

## 📚 Fuentes y licencias

- **[Museo Bioacústico](https://museobioacustico.org/):** fichas, cantos, espectrogramas y 19 fotos. Es un proyecto independiente del museo. Los cantos no declaran licencia de uso: **no los redistribuyas sin su permiso**.
- **[iNaturalist](https://www.inaturalist.org/):** 4 fotos Creative Commons, con autor y licencia en cada ficha.
- **Tipografías** Inter y Space Grotesk (OFL, en `app/assets/fonts/`) y [Trystero](https://github.com/dmotz/trystero) (MIT, en `app/vendor/`).

## ⚖️ Licencia

El código está bajo [MIT](LICENSE). Los datos y medios descargados conservan la licencia de sus autores.

## 👤 Autoría

Proyecto de Enrique Fernández Mora (@bioodev). El código se escribió con agentes de IA, bajo su dirección.
