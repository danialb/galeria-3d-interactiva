# Decisiones de la galería 3D

Cada decisión con su número (G1, G2…), la fecha y el motivo. Las del portfolio
llevan la letra D y están en
`/home/danigl/proyectos/portfolio/docs/DECISIONES.md`.

| #   | Fecha      | Decisión                                                                                               | Motivo                                                                                                                                            |
| --- | ---------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| G1  | 2026-12-19 | Repositorio propio en `/home/danigl/proyectos/galeria-3d-interactiva`, rama `main`, solo local         | Lo pide el paso 11a. Crear el repositorio en GitHub (público, según la ficha) le toca al usuario: es hacer algo público y crear algo en su cuenta |
| G2  | 2026-12-19 | Colisiones propias (círculo contra rectángulos en el plano del suelo), sin motor de física             | La sala es plana y rectangular; `@react-three/rapier` añade unos 2 MB de WebAssembly. Funciones puras, fáciles de probar                          |
| G3  | 2026-12-19 | React Three Fiber 9 + drei 10 sobre Three.js 0.187                                                     | La ficha promete «componentes declarativos 3D» con React y Three.js                                                                               |
| G4  | 2026-12-19 | Estado compartido con Zustand                                                                          | Se lee en cada fotograma sin repintar React; es el que usan los autores de Fiber                                                                  |
| G5  | 2026-12-19 | Luz de entorno generada por código (`RoomEnvironment` de Three.js) y 2 focos con sombra; sin mapa HDRI | Un HDRI de 1k pesa 1,6 MB (art_studio de Poly Haven, medido); el entorno generado pesa 0 KB y basta para una sala interior                        |
| G6  | 2026-12-19 | Sonido apagado hasta que el visitante pulse el botón                                                   | Los navegadores bloquean el sonido sin un gesto del usuario, y sonar sin avisar molesta                                                           |
| G7  | 2026-12-19 | Texturas en KTX2 con `toktx`; plan B, WebP                                                             | KTX2 ocupa menos memoria de la tarjeta gráfica, clave en el móvil. `toktx` se descomprime en `herramientas/` sin `sudo`                           |
| G8  | 2026-12-19 | TypeScript 6.0.3, no la 7.1.2                                                                          | `typescript-eslint` 8.76 solo admite `<6.1.0` (comprobado en npm)                                                                                 |
| G9  | 2026-12-19 | `happy-dom` en vez de `jsdom`                                                                          | `jsdom` 31 pide Node `^22.22.2` y la máquina virtual tiene 22.22.1                                                                                |
| G10 | 2026-12-19 | Fichas de las obras en HTML encima del lienzo, no texto 3D                                             | Accesibles para lectores de pantalla, traducibles y sin descargar fuentes                                                                         |
| G11 | 2026-12-19 | Vistas por ancla (`#inicio`, `#visita`, `#obras`), sin router                                          | Funciona en cualquier alojamiento estático sin reglas de reescritura                                                                              |
