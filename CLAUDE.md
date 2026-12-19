# Instrucciones para Claude en la galería 3D

Museo virtual en el navegador, proyecto personal de **Daniel Gallego López**
para su portfolio (`/home/danigl/proyectos/portfolio`, ficha
`galeria-3d-interactiva` de `src/common/constant/projects.ts`). Diseño completo
en [`docs/`](docs/ARQUITECTURA.md).

## Normas del usuario (obligatorias)

1. **Todo en español.** El proyecto se lleva en español: respuestas, commits,
   comentarios, nombres de carpetas y documentación en español. Si sale un
   término técnico en inglés, explicarlo. El código puede usar los nombres en
   inglés de las librerías (`useFrame`, `mesh`), pero lo propio va en español.
2. **Lista de pendientes al final de CADA respuesta**, sincronizada con
   `/home/danigl/proyectos/portfolio/docs/PENDIENTES.md`.
3. **Documentar y referenciar todo**, con su ruta o enlace:
   - decisiones de la galería → [`docs/DECISIONES.md`](docs/DECISIONES.md) (G1, G2…);
   - librerías nuevas, con versión comprobada en npm y motivo → [`docs/LIBRERIAS.md`](docs/LIBRERIAS.md);
   - recursos (modelos, texturas, cuadros, sonidos) con autor, enlace y licencia →
     [`docs/RECURSOS.md`](docs/RECURSOS.md) **y** `src/datos/recursos.ts`. Nada
     sin licencia CC0, dominio público u otra que permita publicarlo;
   - mediciones → la tabla de [`docs/OBJETIVOS.md`](docs/OBJETIVOS.md);
   - hitos → [`docs/HITOS.md`](docs/HITOS.md);
   - preguntas, pendientes, historial y sesiones → los `docs/` del portfolio.
4. **TypeScript estricto en todo**: `strict`, sin `any` y sin conversiones
   forzadas (`as`) que no estén justificadas con un comentario. Configuración en
   `.ts` siempre que la herramienta lo admita (`vite.config.ts`,
   `eslint.config.ts`, `vitest.config.ts`, `playwright.config.ts`).
5. **Las decisiones que cuestan dinero las toma el usuario**, con una
   recomendación y el coste en euros. No crear cuentas, no contratar nada, no
   publicar y no crear el repositorio en GitHub sin que él lo pida.

## Cómo se trabaja

- Los encargos llegan como pasos del portfolio (`docs/pasos/11b-…`, `11c-…`,
  `11d-…`). Al empezar, leer ese fichero, `docs/HANDOFF.md` y `docs/ESTADO.md` del
  portfolio, este `docs/` y `git log -5` de los dos repositorios.
- **Al acabar cada tarea**: pasar las comprobaciones, documentar, hacer **su
  propio commit aquí** (código y documentación juntos, nombrando el paso:
  `feat(sala): colisiones con las paredes (paso 11b, tarea 1)`) y, en el
  portfolio, marcar la casilla y actualizar `HANDOFF.md` con otro commit.
- Subir los commits de los dos repositorios con `git push origin main`. El de la
  galería es **público** (https://github.com/danialb/galeria-3d-interactiva, G38):
  nada de datos personales, y los commits llevan la dirección anónima de GitHub.
  Después, comprobar con `gh run list -L 3` que sale en verde.
- Un hito de [`docs/HITOS.md`](docs/HITOS.md) por commit, sin mezclar.
- La lógica (movimiento, colisiones, proximidad, calidad) va en `src/logica/`
  como funciones puras, con sus pruebas. Los componentes solo la usan.
- Respetar el presupuesto de [`docs/OBJETIVOS.md`](docs/OBJETIVOS.md): una
  librería o un recurso nuevo que se lo salte necesita una decisión anotada.

## Comprobaciones antes de cada commit

```bash
yarn typecheck && yarn lint && yarn format:check && yarn test && yarn build
```

Al cerrar cada hito que toque la escena, además `yarn test:e2e` (Playwright con
el Chrome del sistema). Si una comprobación falla, no hay commit: se arregla o
se anota en el `HANDOFF.md` del portfolio y se avisa.

Hasta el hito H1 (antes de existir `package.json`), solo hay `.md`: se
comprueban con el Prettier del portfolio,
`cd /home/danigl/proyectos/portfolio && npx prettier --check ../galeria-3d-interactiva/**/*.md`.

Commits con prefijo convencional y en español (`feat:`, `fix:`, `docs:`,
`test:`, `perf:`, `build:`, `chore:`), con commitlint desde H1.

## Entorno

- Máquina virtual con Ubuntu Server, **sin pantalla ni tarjeta gráfica**, IP
  `192.168.1.130`. Para que el usuario la vea: `yarn build` y
  `yarn preview --host 0.0.0.0 --port 4173`, y él abre
  http://192.168.1.130:4173. Antes, comprobar que el puerto está libre con
  `ss -ltnp | grep 4173` (el 3000 es del portfolio).
- Chrome dibuja WebGL por software (SwiftShader): sirve para comprobar que
  funciona, no para medir fotogramas. Los FPS los mide el usuario en su móvil.
- **Disco casi lleno** (2,8 GB libres el 2026-12-19): no descargar navegadores
  de Playwright (usar el Chrome del sistema) y guardar los originales de los
  recursos en `recursos-originales/` (fuera de git), borrables.
- `mv`, `rm`, `kill`, `sed -i`, `python3` y escribir fuera de los repositorios
  piden aprobación al usuario.

## Privacidad y seguridad

- Nunca escribir contraseñas, claves ni datos privados del usuario.
- `git add` siempre de rutas concretas; **nunca** añadir `.claude/`.
- Ningún recurso de clientes o empresas anteriores del usuario: solo los de
  [`docs/RECURSOS.md`](docs/RECURSOS.md).
- Todo se sirve desde el propio sitio (también el transcodificador de KTX2): sin
  peticiones a terceros, para no tener que pedir consentimiento de cookies.
