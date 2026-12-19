# Arquitectura de la galería 3D

Diseño del paso 11a (2026-12-19). Cubre todo lo que promete la ficha
`galeria-3d-interactiva` de
`/home/danigl/proyectos/portfolio/src/common/constant/projects.ts`.

## Qué promete la ficha y dónde se resuelve

| Promesa de la ficha                         | Cómo se resuelve                                                                                            | Hito    |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------- | ------- |
| Recorrido en primera persona                | `controles/`: teclado + ratón (bloqueo del puntero) y táctil (joystick y arrastrar para mirar)              | H3, H4  |
| Colisiones (no atravesar paredes)           | `logica/colisiones.ts`: círculo del visitante contra rectángulos del plano, sin motor de física (G2)        | H3      |
| Iluminación y sombras en tiempo real        | `escena/Luces.tsx`: luz ambiental de entorno generada por código + focos con sombra (G5)                    | H5      |
| Obras que muestran información al acercarse | `logica/proximidad.ts` decide la obra cercana; `interfaz/FichaObra.tsx` la enseña en HTML accesible         | H6      |
| Sonido posicional                           | `sonido/`: `PositionalAudio` de Three.js, **apagado** hasta que el visitante lo activa (G6)                 | H10     |
| Optimizada para móviles                     | Calidad por niveles (`logica/calidad.ts`), texturas KTX2, LOD y presupuesto de [OBJETIVOS.md](OBJETIVOS.md) | H9, H12 |
| Carga diferida de recursos                  | La escena 3D se descarga solo al pulsar «Entrar» (`React.lazy`) y con barra de progreso                     | H7      |
| Carga progresiva de modelos                 | Primero cuadros a 512 px y modelos sencillos; la versión buena se pide cuando el visitante se acerca        | H9      |
| Texturas comprimidas                        | KTX2 (Basis Universal) generadas por `scripts/optimizar-recursos.ts` (G7)                                   | H9      |
| Niveles de detalle (LOD)                    | `<Detailed>` de drei con 2 o 3 versiones de cada modelo, generadas con glTF Transform                       | H9      |
| Componentes declarativos 3D                 | React Three Fiber: la escena se escribe como componentes de React (G3)                                      | H2      |
| Web estática (demo `static`)                | `vite build` deja `dist/` con HTML, JS y recursos: se publica gratis (paso 11d)                             | H13     |
| Español e inglés (paso 11c)                 | Diccionarios tipados propios en `i18n/`, como en el portfolio, sin librería                                 | H11     |
| Alternativa sin 3D (paso 11c)               | `#obras`: lista HTML de las obras con la misma fuente de datos                                              | H8      |
| Mensaje si no hay WebGL                     | `logica/webgl.ts` lo comprueba **antes** de descargar la escena y ofrece la lista                           | H7      |

## Cómo funciona, de principio a fin

1. **Portada** (`#inicio`, HTML ligero, sin Three.js): título, explicación,
   botones «Entrar en la galería» y «Ver la lista de obras», selector de idioma.
2. Al pulsar «Entrar» se comprueba WebGL 2. Si no hay, mensaje claro y enlace a
   la lista. Si hay, se importa la escena con `React.lazy` y se ve la **barra de
   progreso** (`useProgress` de drei) mientras bajan modelos y texturas.
3. **Visita** (`#visita`): un `<Canvas>` de React Three Fiber a pantalla completa
   y, encima, la interfaz en HTML (ficha de la obra, botón de sonido, ayuda de
   controles, botón de salir). El HTML queda fuera del lienzo para que lo lean
   los lectores de pantalla.
4. En cada fotograma (`useFrame`): se lee la entrada (teclado, ratón o táctil),
   `logica/movimiento.ts` calcula la posición nueva, `logica/colisiones.ts` la
   corrige, y `logica/proximidad.ts` decide qué obra está delante y cerca.
5. **Lista** (`#obras`): las mismas obras en HTML, navegable con teclado.

La lógica (movimiento, colisiones, proximidad, calidad, idioma) son **funciones
puras de TypeScript sin Three.js ni React**: se prueban con Vitest sin
navegador. Los componentes solo las llaman.

## Estado compartido

Un almacén pequeño con Zustand (`estado/visita.ts`) guarda lo que comparten la
escena y la interfaz HTML: obra cercana, sonido activado, nivel de calidad,
idioma y progreso de carga. Zustand permite leerlo dentro de `useFrame` sin
volver a pintar componentes de React en cada fotograma (G4).

## La sala

Una sala rectangular de 20 × 12 m y 4 m de alto, con un tabique central de
8 m que crea un recorrido en U. 8 cuadros en las paredes, un banco en el centro
de cada mitad, plantas en las esquinas, jarrones sobre peanas y lámparas de
techo. El plano (paredes, obras, muebles, fuentes de sonido) se describe como
datos en `datos/sala.ts`: la escena y las colisiones salen de la misma fuente.

## Carpetas

```text
galeria-3d-interactiva/
├── CLAUDE.md              normas para Claude en este proyecto
├── README.md
├── docs/                  diseño, decisiones, recursos, objetivos, sesiones
├── index.html             entrada de Vite
├── public/
│   ├── modelos/           .glb ya optimizados (meshopt + KTX2), con sus LOD
│   ├── obras/             cuadros en KTX2, a 512 y 1024 px
│   ├── sonidos/           .ogg y .m4a recortados y normalizados
│   └── texturas/          suelo y paredes en KTX2 (el transcodificador lo empaqueta Vite, G23)
├── recursos-originales/   descargas sin tocar (fuera de git, se regeneran con el script)
├── scripts/
│   ├── descargar-recursos.ts   baja los originales de RECURSOS.md
│   └── optimizar-recursos.ts   glTF Transform: LOD, meshopt y KTX2
├── src/
│   ├── main.tsx           arranque
│   ├── App.tsx            elige vista: inicio, visita u obras
│   ├── datos/             obras.ts, sala.ts, modelos.ts, recursos.ts (con licencias)
│   ├── i18n/              es.ts (manda), en.ts y el tipo del diccionario
│   ├── logica/            funciones puras: movimiento, colisiones, proximidad, calidad, webgl
│   ├── estado/            almacén de Zustand
│   ├── escena/            componentes 3D: Sala, Obra, Mueble, Luces, Visitante
│   ├── controles/         teclado y ratón, táctil
│   ├── sonido/            ambiente y fuentes posicionales
│   ├── interfaz/          HTML encima del lienzo: FichaObra, BarraCarga, Ayuda, BotonSonido
│   └── vistas/            Inicio, Visita (carga diferida), ListaObras, SinWebGL
├── e2e/                   pruebas de Playwright
├── vite.config.ts
├── vitest.config.ts
├── playwright.config.ts
├── eslint.config.ts
└── tsconfig.json
```

## Lo que queda fuera (a propósito)

- Motor de física, varias salas, multijugador, realidad virtual: no los pide la
  ficha y suben el peso.
- Texto en 3D dentro de la escena: las fichas son HTML (accesibles y sin
  descargar fuentes).
- Servidor o base de datos: es una web estática.
