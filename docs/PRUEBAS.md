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

## 5. A mano (el usuario)

- Una vuelta completa a la sala sin atravesar paredes (paso 11b).
- Fotogramas por segundo en su móvil con `?medir` (paso 11c), anotados en
  [OBJETIVOS.md](OBJETIVOS.md).
