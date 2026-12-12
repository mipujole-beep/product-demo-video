# Orbix · ¿El final o el final FINAL?

[Vertical de 30 s](Orbix_Vertical.mp4) · [Horizontal de 30 s](Orbix_Breve.mp4) · [Recorrido de 85 s](Orbix_Principal.mp4)

![Cinco escenas del video](Vista.png)

Una carpeta llena de versiones de un poder da paso a la matriz de Orbix. La pregunta cambia de qué archivo abrir a quién puede firmar y hasta cuándo. Los PDF iniciales son una ilustración. Las vistas de la matriz y del poder son recortes del prototipo con datos ficticios. Persona B tiene ejercicio mancomunado.

Los tres videos llevan música y efectos. Las locuciones en español e inglés quedan pendientes. El proyecto no contiene grabaciones de voz.

## Probar textos sin instalar nada

1. Descomprime el ZIP y abre **Proyecto/Editor.html** en Chrome o Edge.
2. Elige el formato y la escena. Cambia una línea para ver el resultado. Usa **Ver** para reproducir la animación sin sonido.
3. **Imagen PNG** guarda el fotograma actual. **Guardar textos** descarga los cambios como textos.json. Usa **Abrir textos** para retomar tu edición. El editor no modifica los videos existentes.

## Volver a exportar los MP4

Sustituye Proyecto/textos.json por el archivo descargado. Desde esa carpeta, con Node 22 o superior, Bash y FFmpeg con libx264, ejecuta los comandos siguientes. La exportación sustituye los tres MP4, así que guarda tu versión anterior si quieres conservarla.

```sh
npm install --no-save @napi-rs/canvas@1.2.1
bash render.sh
```

El editor incluye las imágenes y los textos iniciales. Para regenerarlo con el contenido de textos.json ejecuta `python3 preview.py` en Proyecto.

Al publicar, conserva el crédito musical de [LICENSES.md](LICENSES.md).
