# Hitos pequeños

Un hito = un commit (o pocos), que deja el proyecto funcionando y con sus
pruebas. Cada uno dice en qué paso del portfolio cae.

| Hito | Paso | Qué se hace                                                                                          | Terminado cuando                                                        |
| ---- | ---- | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| H0   | 11a  | Diseño: este `docs/`, recursos con licencia, objetivos y `CLAUDE.md`                                 | El usuario lo revisa                                                    |
| H1   | 11b  | Esqueleto: Vite + React + TypeScript estricto, ESLint, Prettier, Vitest, Husky, commitlint           | `yarn comprobar` en verde con una prueba vacía                          |
| H2   | 11b  | Sala sin texturas desde `datos/sala.ts`: suelo, paredes, tabique y huecos de las obras               | Se ve en Chrome; prueba de arranque con el renderizador de Fiber        |
| H3   | 11b  | Visitante con teclado y ratón (bloqueo del puntero) y colisiones                                     | Pruebas de `movimiento` y `colisiones`; no se atraviesan paredes        |
| H4   | 11b  | Controles táctiles: joystick a la izquierda, arrastrar para mirar a la derecha                       | Prueba con móvil simulado                                               |
| H5   | 11b  | Luces y sombras en tiempo real (entorno generado + 2 focos con sombra)                               | Captura revisada                                                        |
| H6   | 11b  | Obras con su imagen y ficha al acercarse                                                             | Prueba de `proximidad` y de la ficha                                    |
| H7   | 11b  | Portada, carga diferida con barra de progreso y mensaje sin WebGL                                    | Pruebas de arranque y «sin WebGL» en Playwright; sin errores en consola |
| H8   | 11c  | Lista de obras accesible (`#obras`)                                                                  | axe sin fallos graves                                                   |
| H9   | 11c  | Recursos: script de descarga y optimización (LOD, meshopt, KTX2), modelos reales y calidad adaptable | Peso dentro de [OBJETIVOS.md](OBJETIVOS.md), medido antes y después     |
| H10  | 11c  | Sonido: ambiente, música posicional y pasos, apagado hasta que se active                             | Prueba del botón; se oye al pulsar                                      |
| H11  | 11c  | Español e inglés                                                                                     | Prueba de claves iguales; e2e en los dos idiomas                        |
| H12  | 11c  | Medir memoria, peso y fotogramas (`?medir`), antes y después                                         | Tabla rellena en [OBJETIVOS.md](OBJETIVOS.md)                           |
| H13  | 11c  | Integración continua en GitHub                                                                       | En verde (necesita el repositorio en GitHub)                            |
| H14  | 11d  | Publicar gratis y enlazar desde el portfolio (ficha con `status` y demo reales)                      | Lo decide y publica el usuario                                          |

**Hechos el 2026-12-19 (paso 11b):** H1 a H7, un commit cada uno (ver `git log`).

**H9 hecho el 2026-12-19 (paso 11c, tarea 1):** `yarn recursos:descargar` y `yarn recursos:optimizar`; modelos reales con LOD, cuadros y texturas en KTX2 y calidad adaptable (G21 a G29). Pesos en [OBJETIVOS.md](OBJETIVOS.md).

Para el paso 11b (sin sonido ni optimización avanzada), los modelos de H2 a H7
son formas sencillas (cajas y cilindros) y los cuadros, imágenes a 512 px sin
comprimir. Los modelos reales entran en H9.

**H10 hecho el 2026-12-19 (paso 11c, tarea 2):** botón «Activar sonido» (empieza apagado), ambiente, música posicional y pasos generados por código (G30, G31). Prueba del botón en Vitest y en Chrome (`e2e/sonido.spec.ts`: el contexto de audio arranca al pulsar).

**H11 hecho el 2026-12-19 (paso 11c, tarea 3):** español e inglés (G33, G34). Prueba de claves iguales (`src/i18n/diccionarios.test.ts`) y e2e en inglés (`e2e/idiomas.spec.ts`); el resto de e2e van en español.

**H8 hecho el 2026-12-19 (paso 11c, tarea 4):** lista `#obras` revisada con axe sin fallos graves, en español e inglés, y recorrida con el tabulador (`e2e/accesibilidad.spec.ts`, G35).

**H12 hecho el 2026-12-19 (paso 11c, tarea 6), salvo los FPS:** modo `?medir` (panel con FPS, p5, tirones, llamadas, triángulos y memoria) y `MEDIR=1 yarn test:e2e:rapido medir` (peso y tiempo con la red limitada). Tabla en [OBJETIVOS.md](OBJETIVOS.md); los FPS los mide el usuario en su móvil. **H13 preparado** (`.github/workflows/comprobar.yml`, G36): falta el repositorio en GitHub.
