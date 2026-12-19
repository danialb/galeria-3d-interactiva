# Librerías, versión y motivo

Versiones comprobadas el **2026-12-19** en el registro oficial de npm
(`npm view <paquete> version`, y `peerDependencies` y `engines` para ver que
encajan entre sí). Node de la máquina virtual: 22.22.1. Gestor: Yarn 1.22, como
en el portfolio.

Se instalan con versión exacta (`--exact`) en el hito H1 (hecho el 2026-12-19: todas las versiones de esta tabla seguían siendo las últimas, salvo TypeScript, que se queda en la 6.0.3 por G8). `@gltf-transform/*`, `meshoptimizer`, `sharp` y `tsx` se instalan en el hito H9, cuando hagan falta. Si al instalar hay una
más nueva, se vuelve a comprobar que encaja y se anota aquí.

## Para la aplicación

| Paquete              | Versión | Para qué sirve (en llano)                                                                                                                                         | Por qué esta y no otra                                                                                    |
| -------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `three`              | 0.187.0 | El motor 3D: dibuja en el navegador con WebGL (la tarjeta gráfica) mallas, luces, sombras y sonido posicional                                                     | El estándar de 3D en la web; lo pide la ficha y el usuario lo usó en Retailgas                            |
| `react`, `react-dom` | 19.3.1  | Construir la interfaz con componentes                                                                                                                             | Lo pide la ficha. React Three Fiber 9.8 admite `>=19 <19.4`                                               |
| `@react-three/fiber` | 9.8.2   | Escribir la escena de Three.js como componentes de React («componentes declarativos 3D» de la ficha)                                                              | Versión 9 = la de React 19. Pide `three >=0.156`                                                          |
| `@react-three/drei`  | 10.7.9  | Piezas ya hechas para Fiber: carga de glTF y KTX2, `Detailed` (LOD), `PointerLockControls`, `useProgress`, `PerformanceMonitor`, `AdaptiveDpr`, `PositionalAudio` | Evita reescribir piezas probadas. Se importa pieza a pieza para que Vite quite lo que no se usa           |
| `zustand`            | 5.1.0   | Estado compartido entre la escena 3D y la interfaz HTML                                                                                                           | Lo usan los propios autores de Fiber; se puede leer en cada fotograma sin repintar React (G4). Muy ligero |

## Para desarrollar y comprobar

| Paquete                                              | Versión        | Para qué sirve                                                                        | Motivo                                                                                               |
| ---------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `typescript`                                         | 6.0.3          | Tipos estrictos                                                                       | **No la 7.1.2**: `typescript-eslint` 8.76 solo admite `<6.1.0`. Misma decisión que el portfolio (G8) |
| `@types/three`                                       | 0.187.0        | Tipos de Three.js                                                                     | Misma versión que `three`                                                                            |
| `@types/react`, `@types/react-dom`                   | 19.3.4, 19.3.0 | Tipos de React                                                                        | Los de React 19.3                                                                                    |
| `vite`                                               | 8.4.4          | Servidor de desarrollo y compilación de la web estática                               | Lo pide la ficha. Pide Node `^20.19 \|\| >=22.12`: la máquina tiene 22.22.1                          |
| `@vitejs/plugin-react`                               | 6.3.1          | Que Vite entienda React                                                               | Pide `vite ^8`                                                                                       |
| `vitest`                                             | 5.1.2          | Pruebas de la lógica y de los componentes                                             | Usa la misma configuración que Vite. Admite `vite ^8`                                                |
| `happy-dom`                                          | 21.0.4         | Un navegador simulado para probar componentes sin abrir Chrome                        | **No `jsdom` 31**: pide Node `^22.22.2` y la máquina tiene 22.22.1 (G9)                              |
| `@testing-library/react`                             | 16.3.3         | Probar componentes como los usa una persona (botones, textos, roles)                  | El estándar                                                                                          |
| `@react-three/test-renderer`                         | 9.1.1          | Montar la escena de Fiber en pruebas sin tarjeta gráfica y revisar qué objetos crea   | La oficial de Fiber 9; sirve para la «prueba de arranque» del paso 11b                               |
| `@playwright/test`                                   | 1.66.1         | Pruebas en Chrome de verdad: arranque, recorrido, lista de obras, errores de consola  | Igual que en el portfolio, con el Chrome del sistema (sin descargar navegadores)                     |
| `eslint`                                             | 10.17.0        | Revisar el código                                                                     | Aquí sí la 10: no hay `eslint-config-next` que la frene (el portfolio sigue en la 9)                 |
| `@eslint/js`                                         | 10.0.1         | Reglas básicas de ESLint                                                              | La de ESLint 10                                                                                      |
| `typescript-eslint`                                  | 8.76.0         | Reglas para TypeScript: `strictTypeChecked` prohíbe `any` y conversiones innecesarias | Admite ESLint 10                                                                                     |
| `eslint-plugin-react-hooks`                          | 7.1.1          | Avisa del mal uso de los hooks de React                                               | Admite ESLint 10                                                                                     |
| `globals`                                            | 17.15.0        | Lista de variables del navegador para ESLint                                          | La que pide la configuración plana                                                                   |
| `@vitest/coverage-v8`                                | 5.1.2          | Medir qué parte de `src/logica/` cubren las pruebas (cobertura)                       | Añadida en H1: la misma versión que Vitest; usa la medición propia de Node (v8)                      |
| `@testing-library/dom`                               | 10.4.2         | Base de `@testing-library/react`                                                      | Añadida en H1: `@testing-library/react` 16 la pide aparte                                            |
| `jiti`                                               | 2.7.0          | Que ESLint lea su configuración escrita en TypeScript (`eslint.config.ts`)            | Añadida en H1: ESLint la necesita para los `.ts` (norma 4 de CLAUDE.md)                              |
| `prettier`                                           | 3.10.3         | Formato uniforme del código y los `.md`                                               | El mismo estilo que el portfolio                                                                     |
| `husky`, `lint-staged`                               | 9.1.7, 17.7.0  | Revisar y formatear antes de cada commit                                              | Igual que el portfolio                                                                               |
| `@commitlint/cli`, `@commitlint/config-conventional` | 21.3.0         | Exigir mensajes de commit con prefijo (`feat:`, `docs:`…)                             | Igual que el portfolio                                                                               |
| `@gltf-transform/core`, `@gltf-transform/functions`  | 4.5.1          | Optimizar modelos 3D desde un script: LOD, compresión de geometría y texturas         | La herramienta de referencia para glTF; se usa desde `scripts/optimizar-recursos.ts` (TypeScript)    |
| `meshoptimizer`                                      | 1.3.0          | Comprimir la geometría y simplificarla para los LOD                                   | Lo usa glTF Transform; el descompresor lo trae Three.js                                              |
| `sharp`                                              | 0.35.6         | Redimensionar imágenes (cuadros a 512 y 1024 px)                                      | Lo usa glTF Transform                                                                                |
| `tsx`                                                | 4.23.16        | Ejecutar los scripts `.ts` de `scripts/`                                              | Como en el portfolio (que usa la 4.23)                                                               |

## Herramienta del sistema

| Herramienta                     | Para qué                                                                                     | Cómo se consigue                                                                                                                                                                                                                                                                                                                                                                                    |
| ------------------------------- | -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `toktx` (KTX-Software, Khronos) | Convertir imágenes a KTX2 (texturas comprimidas que la tarjeta gráfica lee sin descomprimir) | No está instalada (comprobado el 2026-12-19). Gratis y de código abierto (Apache 2.0): https://github.com/KhronosGroup/KTX-Software/releases. En el hito H9, descomprimir el paquete de Linux dentro de `herramientas/` del proyecto (fuera de git, sin `sudo`). Si no se puede, plan B: WebP con `sharp` (pesa poco al bajar, pero ocupa más memoria en la tarjeta gráfica), anotado como decisión |

## Lo que no se usa, y por qué

| Paquete                        | Motivo                                                                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `@react-three/rapier` (física) | 2 MB de WebAssembly para algo que resuelven 40 líneas de colisiones contra rectángulos (G2)                                                 |
| Babylon.js                     | La ficha pide Three.js                                                                                                                      |
| `i18next` y similares          | Dos idiomas y pocos textos: diccionarios tipados propios, como el portfolio                                                                 |
| Texto 3D de drei (`Text`)      | Descarga fuentes de terceros; las fichas son HTML                                                                                           |
| Router (`react-router`)        | Tres vistas: basta con el ancla de la dirección (`#inicio`, `#visita`, `#obras`), que funciona en cualquier alojamiento estático sin reglas |
| `r3f-perf`, `stats.js`         | Contador propio de fotogramas en modo `?medir` (unas líneas); no hace falta otra dependencia                                                |
