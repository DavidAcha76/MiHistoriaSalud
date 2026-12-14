# Video promocional — Clinia

Archivos:

- `Clinia_video_promocional.mp4` (42 MB): H.264, 1920 × 1080, 30 fps. Es el formato para PowerPoint, WhatsApp y redes.
- `Clinia_video_promocional.webm` (34 MB): VP8, la misma resolución, para la web.
- `Clinia_video_portada.png`: miniatura o diapositiva de presentación.

El video dura 59 s y no tiene audio. Las pantallas son capturas reales de la interfaz con datos ficticios (Elena Rojas y Mateo Rojas); no hay información de personas reales.

## Escenas y locución sugerida

| Tiempo | Escena | Locución sugerida |
| --- | --- | --- |
| 0:00 – 0:05 | Aparece el logotipo | «Clinia. Tu salud, organizada.» |
| 0:05 – 0:11 | Inicio en la web y en el celular | «Medicamentos, consultas y documentos de toda tu familia, en un solo lugar.» |
| 0:11 – 0:20 | Se confirma una toma de medicamento | «Consulta tus horarios y confirma cada toma con un toque. Clinia lleva el seguimiento por ti.» |
| 0:20 – 0:28 | Historial en línea de tiempo | «Encuentra cualquier consulta, síntoma o resultado, ordenado por fecha.» |
| 0:28 – 0:35 | Centro de IA y asistente | «La inteligencia artificial te ayuda a organizar tu información y a preparar preguntas, siempre con tu permiso. No reemplaza a tu médico.» |
| 0:35 – 0:42 | Perfiles familiares y compartir | «Cuida también de los tuyos y comparte solo lo que decidas, con enlaces que vencen.» |
| 0:42 – 0:48 | Resumen para la consulta | «Llega a tu cita con un resumen claro.» |
| 0:48 – 0:54 | Celular, tablet y computadora | «En cualquier pantalla, con textos grandes y alto contraste.» |
| 0:54 – 0:59 | Cierre | «Clinia. Tu salud, organizada. www.clinia.win» |

# Trailer cinematográfico — Clinia

Archivos:

- `Clinia_trailer.mp4` (54 MB): H.264 High, 1920 × 1080, 30 fps, con audio AAC estéreo a 48 kHz y 192 kb/s. Dura 3:00.
- `Clinia_trailer_portada.png`: cuadro del logotipo, para usar como miniatura.

El trailer no tiene locución. Los mensajes aparecen como títulos en pantalla. La música es una partitura original en re menor a 96 BPM, sintetizada por código: cuerdas, ostinato, piano, taikos, coro, campanas, golpes graves y subidas. No usa muestras ni pistas de terceros, así que no hay derechos que gestionar. Los golpes de la música caen en los mismos instantes que los cortes y destellos de la imagen.

Las pantallas son capturas reales de la aplicación con datos ficticios (Elena Rojas, Mateo Rojas y Rosa Vargas). El cierre lo indica con el texto «Datos ficticios con fines demostrativos».

| Tiempo | Escena | Título en pantalla |
| --- | --- | --- |
| 0:00 – 0:25 | El problema: ilustraciones y un electrocardiograma que late con la música | «Cada consulta. Cada receta. Cada resultado.» / «Y cuando más la necesitas, no la tienes a mano.» |
| 0:25 – 0:35 | Tensión: las pantallas giran y convergen al centro | «¿Y si toda tu salud estuviera en un solo lugar?» |
| 0:35 – 0:45 | Golpe y aparición del logotipo | «Clinia. Tu salud, organizada.» |
| 0:45 – 0:57 | 01 · Inicio, en la web y en el celular | «Todo tu día de salud, de un vistazo.» |
| 0:57 – 1:10 | 02 · Medicamentos: notificación y confirmación de una toma | «Cada toma, a su hora.» |
| 1:10 – 1:22 | 03 · Historial en línea de tiempo y detalle | «Tu historia clínica, en orden.» |
| 1:22 – 1:35 | 04 · Documentos y resumen para la consulta | «Recetas y resultados, siempre a mano.» |
| 1:35 – 1:40 | Pausa | «Y cuando necesitas entender tu información…» |
| 1:40 – 2:02 | 05 · Centro de IA, revisiones y asistente | «Tu asistente de organización.» / «Revisa lo que podría faltar.» / «Pregunta con tus palabras.» + «La IA orienta y organiza. No diagnostica ni reemplaza a tu médico.» |
| 2:02 – 2:15 | 06 · Perfiles familiares y enlaces que vencen | «Cuida de toda tu familia.» / «Comparte con quien tú elijas.» |
| 2:15 – 2:27 | 07 · Privacidad y 08 · Android y web | «Tú decides quién ve tu información.» / «En tu celular y en la web.» |
| 2:27 – 2:40 | Clímax: montaje rápido | «Organiza. Recuerda. Comprende. Comparte. Protege.» |
| 2:40 – 3:00 | Cierre y fundido | Logotipo, «clinia.win», proyecto de grado, Universidad Privada del Valle · 2026 |

## Cómo se produjo

El video se hizo sin ffmpeg, en cuatro pasos:

1. Se capturaron las pantallas de la compilación web (`frontend/dist`) con Playwright. Las respuestas de la API se simularon en local con datos ficticios, así que no se contactó al servidor de producción.
2. La música se sintetizó en Node.
3. Las escenas se dibujaron cuadro a cuadro en un canvas de Chromium. El navegador codificó la imagen y el audio con WebCodecs (H.264 + AAC).
4. Un empaquetador MP4 escrito para este fin unió las dos pistas en el archivo final.

El archivo se comprobó en Chromium: dura 180 s, en la prueba de reproducción no perdió cuadros, sus cuadros coinciden con el guion y el audio se decodifica completo.
