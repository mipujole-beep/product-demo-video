# Orbix by Casiopea · Tu universo corporativo, en orden

La pieza principal de 54 segundos abre con una pregunta sobre la firma de mañana. La versión extendida de 90 segundos recupera el arranque del brief sobre el crecimiento del grupo y amplía el recorrido por la ficha, el organigrama, el lector y la bitácora.

| Uso | Archivo |
|---|---|
| Presentación corta | Orbix_Principal_54s.mp4 |
| Presentación extendida | Orbix_Product_Launch_90s.mp4 |
| Anuncio horizontal | Orbix_Commercial_30s.mp4 |
| Avance | Orbix_Teaser_15s.mp4 |
| Redes en vertical | Orbix_Social_Vertical_30s.mp4 |
| Web, sin audio | Orbix_Website_Loop.mp4 |
| Música y efectos, 54 s | Orbix_No_Voiceover_54s.mp4 |
| Música y efectos, 90 s | Orbix_No_Voiceover.mp4 |

Los SRT en español llevan el nombre de su montaje. Las piezas con voz contienen una narración sintética. Al publicar con música, incluir la atribución de LICENSES.md. Para web usar autoplay, muted, playsinline y loop.

## Alcance de la demostración

Se usaron la portada y la demo pública de https://orbix-prototipo.vercel.app/ consultadas el 12 de diciembre de 2026. El sitio sigue identificado como piloto. Los ejemplos de la portada y los de la aplicación representan expedientes distintos. Las fechas, importes y participaciones corresponden a datos ficticios. Los cursores, encuadres y resaltados se añadieron en edición.

- Se consultaron ficha, matriz, mapa, poderes y bitácora. Se comprobó el filtro Por vencer y la exportación de un archivo Excel con seis hojas.
- En la portada se probaron el cambio de fecha y el recálculo del porcentaje indirecto. La cadena de la persona física y la del grupo tienen puntos de partida distintos.
- Se extrajo un poder sintético con el motor local de reglas. La aprobación de la portada es una simulación. No se activó ningún modelo externo ni se guardó una propuesta en un expediente.
- Las reglas legales siguen sujetas a validación profesional. Los ejemplos no constituyen una determinación jurídica. El acceso privado no se probó.

## Proyecto editable

Descomprimir Orbix_Editables.zip en una carpeta independiente. Usar Node 22 o superior, Hyperframes 0.10.36, Chrome o Chromium, Python 3, FFmpeg y FFprobe. Las fuentes y los audios están incluidos en Orbix_Source/Orbix_Assets. La apertura extendida se encuentra en intro.

Desde la carpeta descomprimida, ejecutar en Bash. La exportación escribe en esa carpeta y reemplaza archivos de salida con el mismo nombre.

```bash
npm install --no-save hyperframes@0.10.36
export PATH="$PWD/node_modules/.bin:$PATH"
# Solo si se usa Chromium instalado en Linux
export HYPERFRAMES_BROWSER_PATH="$(command -v chromium)"
hyperframes doctor
cd Orbix_Source
python3 build.py 54
hyperframes preview
```

La vista previa es visual. El audio se integra en la exportación. Para reconstruir el paquete, detener la vista previa y ejecutar desde Orbix_Source.

```bash
bash render.sh
(cd ../intro && hyperframes render --workers 2 --no-browser-gpu -o ../inicio.mp4)
python3 produce.py audio 54 90 30 vertical 15
python3 produce.py finish 54 90 30 vertical 15 12
python3 fix.py
```

Para cambiar textos de pantalla, editar film.js. Para sustituir narración, editar guion.json y reemplazar los WAV correspondientes en Orbix_Assets/voz por audio mono PCM de 16 bits a 24 kHz. intro.wav y log.wav corresponden a la apertura extendida y la bitácora. build.py define el orden y duración de las escenas. La pieza horizontal de 30 s y la de 54 s usan segmentos del montaje largo. La exportación vertical tiene composición propia.
