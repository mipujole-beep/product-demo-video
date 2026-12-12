# Orbix · edición Lawgic

El proyecto abre en 85 s. Desde esta carpeta usa Node 24, Chromium, FFmpeg 7.1 con libass, Python 3.12 y NumPy. Instala Hyperframes 0.10.36 y puppeteer-core. Para reproducir el movimiento sin exportar usa el reproductor de Hyperframes. El sonido se añade en la exportación.

```sh
npm install --no-save hyperframes@0.10.36 puppeteer-core
export PATH="$PWD/node_modules/.bin:$PATH"
export HYPERFRAMES_BROWSER_PATH=/usr/bin/chromium
python3 produce.py
bash render.sh 85 vertical 30
bash finish.sh 85 vertical 30
python3 build.py 85
```

Para la portada inicia un servidor local con `python3 -m http.server 8433 --bind 127.0.0.1` y ejecuta `node cover.cjs` en otra terminal. La portada se guarda en la carpeta superior.

## Edición

- film.js contiene el movimiento de cámara, las órbitas, los clics y el texto. Las coordenadas de la aplicación usan 1440 unidades de ancho. short.js define el corte de 30 segundos y recompone la versión vertical. build.py elige la duración y la orientación.
- Las capturas de Orbix_Assets se tomaron del piloto público. El cursor y las marcas de revisión son capas de posproducción. Las fechas de alerta reflejan el corte del prototipo.
- cues contiene el texto, con tiempos orientativos. produce.py fija los tiempos finales y genera el SRT, la voz y las mezclas con reducción automática de música. music.py monta los sonidos de Brag. finish.sh incorpora el audio y genera subtítulos abiertos con FFmpeg.
- Se incluyen las 19 tomas WAV. Para sustituir una usa el mismo número y formato mono 24 kHz PCM 16 bits. Para sintetizar de nuevo instala kokoro-onnx y coloca los modelos Kokoro v1.0 full.onnx y voices-v1.0.bin en models antes de ejecutar voice.py. No se necesita red ni un modelo para renderizar las tomas incluidas.
- Conserva el crédito musical de LICENSES.md al publicar. Los materiales de marca se destinan al proyecto de Orbix.
