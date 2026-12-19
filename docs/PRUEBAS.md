# Plan de pruebas

Tres niveles. Las comprobaciones de [CLAUDE.md](../CLAUDE.md) los pasan antes de
cada commit, salvo las de navegador, que se pasan al cerrar cada hito que toque
la escena.

## 1. Lógica (Vitest, sin navegador)

Funciones puras de `src/logica/` y datos de `src/datos/`. Rápidas y deterministas.

| Qué                 | Casos mínimos                                                                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `movimiento.ts`     | Avanza a la velocidad fijada por segundo (independiente de los fotogramas); diagonal no más rápida; giro con teclado; límites de mirada vertical        |
| `colisiones.ts`     | No atraviesa paredes ni el tabique; se desliza a lo largo de la pared; esquinas; paso grande (fotograma lento) sin «túnel»; no queda atrapado           |
| `proximidad.ts`     | Elige la obra más cercana dentro de 2,5 m **y** de frente; ninguna si está de espaldas; cambio limpio entre dos obras (con margen para que no parpadee) |
| `calidad.ts`        | Nivel inicial según el dispositivo (móvil, núcleos, memoria); baja si los fotogramas caen; sube con cuidado; nunca por debajo de «baja»                 |
| `webgl.ts`          | Sin WebGL 2 → «no admitido»; con contexto perdido → mensaje                                                                                             |
| `i18n/`             | `en.ts` tiene **las mismas claves** que `es.ts` (lo garantiza el tipo y una prueba)                                                                     |
| `datos/obras.ts`    | Cada obra tiene título, autor, fecha, texto en los dos idiomas, imagen y **licencia y enlace**; no hay dos obras en el mismo hueco                      |
| `datos/sala.ts`     | Las obras y fuentes de sonido están dentro de la sala y fuera de las paredes; el punto de salida no choca                                               |
| `datos/recursos.ts` | Cada fichero de `public/` aparece en la lista de recursos con licencia (y al revés)                                                                     |

Cobertura mínima de `src/logica/`: 90 % de líneas (se fija en `vitest.config.ts`).

## 2. Componentes y arranque (Vitest con happy-dom y `@react-three/test-renderer`)

- **Arranque de la escena**: se monta `<Sala>` con el renderizador de pruebas de
  Fiber y se comprueba que crea las 8 obras, las paredes y las luces con sombra.
- Portada: botones «Entrar» y «Ver la lista», cambio de idioma.
- `SinWebGL`: mensaje y enlace a la lista.
- `FichaObra`: anuncia la obra con `aria-live` y se puede cerrar con Escape.
- `BotonSonido`: empieza apagado; al pulsarlo cambia el estado.
- `ListaObras`: encabezados en orden, cada obra con su texto alternativo.

## 3. Navegador real (Playwright, Chrome del sistema)

La máquina virtual no tiene tarjeta gráfica: Chrome dibuja WebGL con SwiftShader
(por software). Sirve para comprobar que funciona, **no** para medir
fotogramas: eso lo mide el usuario en su móvil (paso 11c).

| Prueba          | Qué comprueba                                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------------ |
| Arranque        | Portada → «Entrar» → barra de progreso → lienzo visible; **sin errores en la consola**                             |
| Recorrido       | Pulsar teclas un tiempo fijo y comprobar (leyendo el estado expuesto en modo `?pruebas`) que no se sale de la sala |
| Obra cercana    | Llevar al visitante delante de un cuadro y ver su ficha                                                            |
| Táctil          | Con un móvil simulado (Pixel 7 de Playwright), el joystick mueve al visitante                                      |
| Sin WebGL       | Chrome con WebGL desactivado → mensaje claro y lista de obras                                                      |
| Lista accesible | Navegar con el tabulador; revisión con axe (sin fallos graves)                                                     |
| Idiomas         | Mismos pasos en inglés                                                                                             |
| Peso            | Suma de lo descargado hasta «Entrar» y hasta la escena completa, comparada con [OBJETIVOS.md](OBJETIVOS.md)        |
| Capturas        | Portada, sala y lista; se revisan a mano antes de aceptarlas                                                       |

## 4. Integración continua (paso 11c)

GitHub Actions, cuando exista el repositorio en GitHub: tipos, ESLint, formato,
Vitest y `vite build`; Playwright sin capturas (dependen de la máquina), igual
que el portfolio.

**Preparado el 2026-12-19 (paso 11c):** `.github/workflows/comprobar.yml` (G36). Se pondrá en marcha al subir el repositorio; entonces, comprobar con `gh run list -L 3` que sale en verde.

## 5. A mano (el usuario)

- Una vuelta completa a la sala sin atravesar paredes (paso 11b).
- Fotogramas por segundo en su móvil con `?medir` (paso 11c), anotados en
  [OBJETIVOS.md](OBJETIVOS.md).

## Estado (paso 11b, 2026-12-19)

`yarn test` (Vitest, mide la cobertura y falla por debajo del 90 % de líneas de
`src/logica/`; hoy 99 %) y `yarn test:e2e` (Playwright, Chrome del sistema).

| Fichero                                                                                                 | Qué prueba                                                                                               |
| ------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `src/logica/movimiento.test.ts`                                                                         | Velocidad por segundo, diagonal, paso lateral, giro con teclado y ratón, límites                         |
| `src/logica/colisiones.test.ts`                                                                         | Pared, deslizamiento, túnel, esquinas, salir de dentro, no quedar atrapado                               |
| `src/logica/vuelta.test.ts`                                                                             | Vuelta completa por la U con piloto automático; el atajo por el tabique no existe                        |
| `src/logica/proximidad.test.ts`                                                                         | Obra cercana, de espaldas, detrás de la pared, la más cercana, margen                                    |
| `src/logica/joystick.test.ts`, `teclado.test.ts`                                                        | Joystick (zona muerta, intensidad, recorte) y teclas                                                     |
| `src/logica/calidad.test.ts`, `encaje.test.ts` (paso 11c)                                               | Nivel inicial, `?calidad=`, tabla de ajustes, bajar y subir según FPS, tope; encajar modelos en su caja  |
| `src/logica/sonido.test.ts`, `interfaz/BotonSonido.test.tsx` (paso 11c)                                 | Sonidos generados (duración, sin saturar, bucle limpio), un paso por zancada; el botón empieza apagado   |
| `e2e/sonido.spec.ts` (paso 11c)                                                                         | Al pulsar «Activar sonido» arranca el audio; al silenciar, se para; sin errores                          |
| `src/logica/idioma.test.ts`, `i18n/diccionarios.test.ts`, `interfaz/SelectorIdioma.test.tsx` (paso 11c) | Idioma inicial; mismas claves y nada sin traducir; el botón cambia textos y `lang`                       |
| `e2e/idiomas.spec.ts` (paso 11c)                                                                        | Portada, visita y lista en inglés; el idioma elegido se recuerda                                         |
| `e2e/accesibilidad.spec.ts` (paso 11c)                                                                  | axe sin fallos graves en la lista (es y en) y la portada; tabulador en orden por la lista                |
| `src/logica/medicion.test.ts`, `e2e/medir.spec.ts` (paso 11c; la e2e solo con `MEDIR=1`)                | Media, p5 y tirones; memoria de una textura; peso y tiempo con «Fast 4G» y «Slow 4G» contra OBJETIVOS.md |
| `src/logica/webgl.test.ts`, `vistas.test.ts`                                                            | Sin WebGL 2, error al crear el contexto; vistas por ancla; porcentaje                                    |
| `src/datos/sala.test.ts`, `obras.test.ts`                                                               | Plano coherente; obras completas; cada fichero de `public/` con su licencia                              |
| `src/escena/Sala.test.tsx`, `Luces.test.tsx`, `Escena.test.tsx`                                         | **Arranque** con el renderizador de Fiber: sala, 8 obras, focos y sombras                                |
| `src/App.test.tsx`, `interfaz/*.test.tsx`                                                               | Portada, carga diferida, sin WebGL, lista; ficha (Escape, botón); barra                                  |
| `e2e/arranque.spec.ts`                                                                                  | Portada → «Entrar» → barra → sala → «Salir», sin errores; lista sin 3D                                   |
| `e2e/recorrido.spec.ts`, `vuelta.spec.ts`                                                               | Teclado sin salir de la sala; vuelta completa sin cruzar el tabique                                      |
| `e2e/obras.spec.ts`                                                                                     | Ficha al mirar un cuadro de cerca; Escape la cierra                                                      |
| `e2e/tactil.spec.ts`                                                                                    | Pixel 7 simulado: joystick y arrastrar para mirar (toques por CDP)                                       |
| `e2e/sin-webgl.spec.ts`                                                                                 | Sin WebGL: mensaje, lista y sin descargar la escena                                                      |

Quedan para el paso 11c: axe en la lista (H8), idiomas (H11) y peso con la red
limitada (H12).
