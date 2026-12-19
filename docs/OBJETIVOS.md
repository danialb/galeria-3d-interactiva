# Objetivos medibles en móvil

Fijados en el paso 11a (2026-12-19). Son el «presupuesto» de la galería: si un
cambio se pasa, o se arregla o se anota aquí por qué se acepta. Se miden en los
hitos H9 y H12 ([HITOS.md](HITOS.md)), **antes y después** de optimizar.

## Dispositivo de referencia

- **Móvil de gama media**: un Android de unos 250 € de 2021–2022 (por ejemplo,
  con gráfica Adreno 6xx o Mali-G68), y el móvil del usuario, sea cual sea. Si
  el del usuario es de gama alta, se mide además con Chrome simulando un móvil
  lento (4× más lento de procesador).
- **Red**: «Fast 4G» de las herramientas de Chrome (9 Mbit/s de bajada, 60 ms
  de latencia) y, como peor caso, «Slow 4G» (1,6 Mbit/s, 150 ms).
- La máquina virtual no tiene tarjeta gráfica: **los fotogramas los mide el
  usuario** en su móvil (paso 11c). Aquí solo se miden pesos, número de
  objetos y memoria.

## 1. Peso de descarga (transferido, ya comprimido)

| Qué                                                                           | Objetivo móvil | Objetivo escritorio | Cómo se mide                                       |
| ----------------------------------------------------------------------------- | -------------- | ------------------- | -------------------------------------------------- |
| Portada (HTML, CSS y JS antes de pulsar «Entrar»)                             | ≤ 120 KB       | ≤ 120 KB            | Playwright: suma de respuestas hasta la portada    |
| Código 3D (Three.js, Fiber, drei y la escena), se baja al pulsar «Entrar»     | ≤ 320 KB       | ≤ 320 KB            | `vite build` (tamaños con gzip) y Playwright       |
| Recursos para empezar a andar (modelos, texturas y cuadros a calidad inicial) | ≤ 2,5 MB       | ≤ 4 MB              | Playwright: suma hasta que la barra llega al 100 % |
| Todo cargado, incluida la mejora de cerca de los cuadros                      | ≤ 4 MB         | ≤ 6 MB              | Playwright tras recorrer la sala                   |
| Sonido (solo si el visitante lo activa)                                       | ≤ 1 MB         | ≤ 1 MB              | Playwright tras pulsar el botón de sonido          |

Reparto orientativo de los 2,5 MB del móvil: cuadros a 512 px en KTX2
(8 × ~90 KB), suelo y paredes a 512 px (~400 KB), modelos con LOD bajo y
geometría comprimida (~600 KB), transcodificador de KTX2 y descompresor de
geometría (~300 KB), y margen.

## 2. Tiempos

| Qué                                        | Objetivo                      | Cómo se mide                                    |
| ------------------------------------------ | ----------------------------- | ----------------------------------------------- |
| Portada: Lighthouse en móvil, rendimiento  | ≥ 90 (LCP ≤ 2,5 s)            | Lighthouse, como `yarn velocidad` del portfolio |
| De «Entrar» a poder andar, en «Fast 4G»    | ≤ 5 s                         | Playwright con la red limitada                  |
| De «Entrar» a poder andar, en «Slow 4G»    | ≤ 15 s, con barra de progreso | Playwright con la red limitada                  |
| Primer fotograma tras terminar la descarga | ≤ 1 s                         | Marca de tiempo en modo `?medir`                |

## 3. Fotogramas por segundo (FPS)

| Qué                                           | Objetivo móvil de gama media | Objetivo escritorio |
| --------------------------------------------- | ---------------------------- | ------------------- |
| Media andando 60 s por la sala                | ≥ 30 FPS                     | ≥ 60 FPS            |
| Peor 5 % de los fotogramas (percentil 5)      | ≥ 24 FPS                     | ≥ 50 FPS            |
| Tirones (fotogramas de más de 100 ms) en 60 s | ≤ 3                          | 0                   |

Se miden con el modo `?medir` (contador propio que enseña media, percentil 5 y
tirones, y permite copiarlos). La **calidad adaptable** baja un nivel si la media
de 2 s cae de 28 FPS y sube si pasa de 55 FPS durante 5 s.

## 4. Lo que se dibuja (límites para que el móvil llegue a los FPS)

| Qué                                                | Calidad baja | Media            | Alta (escritorio) |
| -------------------------------------------------- | ------------ | ---------------- | ----------------- |
| Llamadas de dibujo por fotograma (`renderer.info`) | ≤ 60         | ≤ 80             | ≤ 120             |
| Triángulos visibles                                | ≤ 100.000    | ≤ 200.000        | ≤ 500.000         |
| Luces con sombra                                   | 1            | 2                | 2                 |
| Tamaño del mapa de sombras                         | 512          | 1024             | 2048              |
| Resolución (densidad de píxeles máxima)            | 1            | 1,5              | 2                 |
| Cuadros                                            | 512 px       | 1024 px de cerca | 1024 px           |

## 5. Memoria

| Qué                                       | Objetivo móvil | Cómo se mide                                                    |
| ----------------------------------------- | -------------- | --------------------------------------------------------------- |
| Texturas en la tarjeta gráfica (estimado) | ≤ 64 MB        | Suma por textura (ancho × alto × bytes del formato) en `?medir` |
| Memoria de JavaScript                     | ≤ 80 MB        | `performance.memory` en Chrome                                  |
| Al salir de la visita                     | Se libera todo | Geometrías y texturas a 0 en `renderer.info`                    |

## Resultados

Se rellenan en los hitos H9 y H12 (paso 11c). La primera fila es la referencia del paso 11b,
antes de añadir modelos y texturas (tamaños con gzip de `yarn build` y de los ficheros de `public/`).

| Fecha      | Dispositivo y red                                  | Portada                              | Código 3D                             | Para andar                                                                                                         | Total                                         | FPS media / p5                               | Memoria texturas                                       | Notas                                                                                                                                                                      |
| ---------- | -------------------------------------------------- | ------------------------------------ | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- | -------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-19 | `yarn build`, sin red (máquina virtual)            | 76 KB (JS 74,3 + CSS 1,4 + HTML 0,4) | 247 KB                                | ≈ 0,5 MB (código 3D + 8 cuadros, 254 KB)                                                                           | ≈ 0,58 MB                                     | — (sin tarjeta gráfica; los mide el usuario) | 8 cuadros de 512 px ≈ 9 MB sin comprimir (con mipmaps) | Paso 11b: formas sencillas, sin modelos ni texturas ni sonido                                                                                                              |
| 2026-12-19 | Ficheros de `yarn build` y `public/` (H9, sin red) | 76 KB (sin cambios)                  | 294 KB + transcodificador KTX2 264 KB | ≈ 1,9 MB en «media» (código 3D + transcodificador + cuadros 512 en KTX2 417 KB + texturas 175 KB + modelos 816 KB) | ≈ 3,2 MB (con los cuadros a 1024 px, 1,27 MB) | — (los mide el usuario)                      | Se mide en la tarea 6 con `?medir`                     | Paso 11c, H9: modelos reales con LOD, KTX2 y calidad adaptable. En «alta» (ordenador) se piden ya los cuadros a 1024: ≈ 3,2 MB al entrar, dentro de los 4 MB de escritorio |
