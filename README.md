# Galería 3D interactiva

Museo virtual en el navegador: recorrido en primera persona, luces y sombras en
tiempo real, sonido posicional y obras que muestran su información al acercarse.
Pensado para ir fluido también en el móvil.

Proyecto personal de **Daniel Gallego López** para su portfolio
([danielgallego.dev](https://danielgallego.dev)).

## Estado

Primera versión completa y en verde en GitHub Actions. Falta publicar la web.

Controles: `W` `A` `S` `D` o flechas para andar, `Q` y `E` (o flechas laterales) para girar, clic en la sala y ratón para mirar. En el móvil, joystick a la izquierda y arrastrar a la derecha. Con `?pruebas` en la dirección, el estado queda en `window.galeria` para las pruebas (G13).

```bash
yarn install
yarn dev          # servidor de desarrollo
yarn comprobar    # tipos, ESLint, formato, pruebas y compilación
yarn test:e2e     # pruebas en Chrome (construye antes; puerto 4180)
yarn build && yarn preview --host 0.0.0.0 --port 4173
```

| Documento                                    | Qué cuenta                                        |
| -------------------------------------------- | ------------------------------------------------- |
| [docs/ARQUITECTURA.md](docs/ARQUITECTURA.md) | Cómo se organiza la aplicación y sus carpetas     |
| [docs/LIBRERIAS.md](docs/LIBRERIAS.md)       | Cada librería, su versión y por qué               |
| [docs/PRUEBAS.md](docs/PRUEBAS.md)           | Plan de pruebas                                   |
| [docs/HITOS.md](docs/HITOS.md)               | Hitos pequeños, uno por commit                    |
| [docs/RECURSOS.md](docs/RECURSOS.md)         | Modelos, texturas, cuadros y sonidos con licencia |
| [docs/OBJETIVOS.md](docs/OBJETIVOS.md)       | Objetivos medibles en móvil                       |
| [docs/DECISIONES.md](docs/DECISIONES.md)     | Decisiones tomadas y su motivo                    |

## Capturas

Revisadas a mano el 2026-12-19 (Chrome sin pantalla, WebGL por software), en
[`docs/capturas/`](docs/capturas/): portada, visita, ficha de una obra, fondo
este de la sala y lista de obras.

## Licencia

El código, con licencia [MIT](LICENSE): se puede usar, copiar y cambiar citando
al autor. Los recursos de terceros conservan la suya, anotada en
[docs/RECURSOS.md](docs/RECURSOS.md).
