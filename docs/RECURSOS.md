# Recursos de terceros: modelos, texturas, cuadros y sonidos

Elegidos el **2026-12-19** (paso 11a). **Todos son de dominio público o CC0**:
se pueden usar, modificar y publicar sin pedir permiso ni pagar, también en un
portfolio profesional. Aun así, se cita a cada autor (es de buena educación y
lo agradecen).

Comprobación hecha ese día:

- **Poly Haven**: autor, polígonos y peso de cada recurso con su API oficial
  (`https://api.polyhaven.com/info/<id>` y `/files/<id>`); licencia en
  https://polyhaven.com/license (CC0, abierta con éxito).
- **The Met**: cada cuadro con la API oficial de su colección
  (`https://collectionapi.metmuseum.org/public/collection/v1/objects/<id>`),
  que devolvió `isPublicDomain: true`. Política Open Access (imágenes de dominio
  público bajo CC0): https://www.metmuseum.org/hubs/open-access (la web respondió
  «demasiadas peticiones» a la descarga automática; el dato de la API basta).
- **Freesound**: licencia leída en la página de cada sonido (enlace a
  `creativecommons.org/publicdomain/zero/1.0`).
- **Kenney**: la página de cada paquete dice «CC0 License».

`src/datos/recursos.ts` repetirá esta lista y una prueba comprobará que cada
fichero de `public/` aparece en ella (ver [PRUEBAS.md](PRUEBAS.md)). La
portada tendrá un apartado «Créditos» con estos enlaces.

## Modelos 3D (Poly Haven, CC0)

Peso = glTF de 1k (texturas a 1024 px) **antes** de optimizar; el objetivo tras
optimizar está en [OBJETIVOS.md](OBJETIVOS.md).

| Uso en la sala         | Recurso                | Autor           | Polígonos | Peso 1k | Enlace                                         |
| ---------------------- | ---------------------- | --------------- | --------- | ------- | ---------------------------------------------- |
| Banco (2)              | Painted Wooden Bench   | Kirill Sannikov | 630       | 1,9 MB  | https://polyhaven.com/a/painted_wooden_bench   |
| Planta de esquina (4)  | Potted Plant 04        | James Ray Cock  | 6.097     | 2,0 MB  | https://polyhaven.com/a/potted_plant_04        |
| Jarrón sobre peana (2) | Ceramic Vase 01        | James Ray Cock  | 2.548     | 0,4 MB  | https://polyhaven.com/a/ceramic_vase_01        |
| Lámpara de techo (4)   | Modern Ceiling Lamp 01 | James Ray Cock  | 5.602     | 0,4 MB  | https://polyhaven.com/a/modern_ceiling_lamp_01 |

Descartados: `potted_plant_02` (69.806 polígonos) y `potted_plant_01` (96.030):
demasiado pesados para el móvil. Las peanas, marcos, paredes y el tabique se
hacen con geometría por código (sin recursos externos). Los modelos repetidos
se dibujan con instancias (una sola descarga).

**Descargados el 2026-12-19** (paso 11c, H9) con `yarn recursos:descargar` (API de Poly Haven, MD5 comprobado; originales en `recursos-originales/modelos/`, 4,9 MB) y convertidos con `yarn recursos:optimizar` (G21, G22): un `.glb` por modelo en `public/modelos/`, con 2 o 3 niveles de detalle, geometría meshopt y texturas KTX2 a 512 px (banco y planta) o 256 px (jarrón y lámpara).

| Fichero               | Peso   | Triángulos por nivel   |
| --------------------- | ------ | ---------------------- |
| `modelos/banco.glb`   | 187 KB | 630 / 314              |
| `modelos/planta.glb`  | 360 KB | 8.929 / 4.044 / 3.051  |
| `modelos/jarron.glb`  | 163 KB | 10.296 / 3.088 / 1.230 |
| `modelos/lampara.glb` | 107 KB | 5.602 / 1.607          |

## Texturas (Poly Haven, CC0)

Mapas de color, relieve (normal) y rugosidad a 1k. Peso de los tres JPG juntos.

| Uso     | Recurso          | Autor           | Peso 1k | Enlace                                   |
| ------- | ---------------- | --------------- | ------- | ---------------------------------------- |
| Suelo   | Wood Floor       | Dimitrios Savva | 3,8 MB  | https://polyhaven.com/a/wood_floor       |
| Paredes | White Plaster 02 | Rob Tuytel      | 3,7 MB  | https://polyhaven.com/a/white_plaster_02 |

Descargadas el 2026-12-19 (H9): color, relieve y «arm» a 1k (2,9 MB en `recursos-originales/texturas/`), publicadas a 512 px en KTX2 en `public/texturas/` (175 KB en total). La pared va sin mapa de color (G25).

Sin mapa HDRI: la luz de entorno se genera por código (decisión G5). Se valoró
`art_studio` (Oliksiy Yakovlyev, https://polyhaven.com/a/art_studio): 1,6 MB a 1k.

## Cuadros (The Met, dominio público, Open Access CC0)

8 obras para los 8 huecos. Se descarga la imagen original (`primaryImage`) y se
reduce a 512 y 1024 px (KTX2) en el script de recursos. Hay dos autores
españoles (Goya y El Greco, que trabajó en Toledo).

| #   | Obra                               | Autor                   | Fecha        | Id. del Met | Enlace                                                 |
| --- | ---------------------------------- | ----------------------- | ------------ | ----------- | ------------------------------------------------------ |
| 1   | Manuel Osorio Manrique de Zúñiga   | Francisco de Goya       | 1787–88      | 436545      | https://www.metmuseum.org/art/collection/search/436545 |
| 2   | Vista de Toledo                    | El Greco                | h. 1599–1600 | 436575      | https://www.metmuseum.org/art/collection/search/436575 |
| 3   | Campo de trigo con cipreses        | Vincent van Gogh        | 1889         | 436535      | https://www.metmuseum.org/art/collection/search/436535 |
| 4   | La gran ola de Kanagawa            | Katsushika Hokusai      | h. 1830–32   | 45434       | https://www.metmuseum.org/art/collection/search/45434  |
| 5   | Los segadores                      | Pieter Bruegel el Viejo | 1565         | 435809      | https://www.metmuseum.org/art/collection/search/435809 |
| 6   | Joven con una jarra de agua        | Johannes Vermeer        | h. 1662      | 437881      | https://www.metmuseum.org/art/collection/search/437881 |
| 7   | Aristóteles con un busto de Homero | Rembrandt               | 1653         | 437394      | https://www.metmuseum.org/art/collection/search/437394 |
| 8   | La clase de danza                  | Edgar Degas             | 1874         | 438817      | https://www.metmuseum.org/art/collection/search/438817 |

Los textos de cada ficha (2 o 3 frases por idioma) los redacta Claude a partir
de la página del Met y quedan **por revisar** por el usuario.

**Descargados el 2026-12-19** (paso 11b) con `yarn recursos:cuadros`
(`scripts/preparar-cuadros.ts`): la API devolvió `isPublicDomain: true` para
los 8 y la imagen `primaryImage` se bajó de `images.metmuseum.org` sin
problemas. Originales en `recursos-originales/cuadros/` (30 MB, fuera de git);
en `public/obras/`, JPEG a 512 px por el lado largo: 254 KB los 8.
Están en `src/datos/obras.ts` y `src/datos/recursos.ts`. **En H9** (paso 11c) se añadieron en KTX2 a 512 px (417 KB los 8) y a 1024 px (1,27 MB) en `public/obras/`; los JPEG quedan para la lista HTML (G28).

## Sonidos

**Decidido en H10 (2026-12-19, G30):** de momento no se usa ninguno de esta tabla. Los sonidos se generan por código (0 KB): Freesound pide cuenta y kenney.nl rechaza las descargas automáticas (403). La tabla queda como opción si el usuario quiere sonidos grabados.

| Uso                                     | Recurso                                        | Autor              | Licencia | Duración | Enlace                                                         |
| --------------------------------------- | ---------------------------------------------- | ------------------ | -------- | -------- | -------------------------------------------------------------- |
| Ambiente de museo (no posicional, bajo) | Museum Ambience                                | gravity_proof      | CC0      | 3:29     | https://freesound.org/people/gravity_proof/sounds/569166/      |
| Música posicional (rincón de la sala)   | Slow_Memory_80BPM                              | SignatureSoundsOrg | CC0      | 3:00     | https://freesound.org/people/SignatureSoundsOrg/sounds/873537/ |
| Fuente posicional (centro, alternativa) | Water from a Fountain Splashing into the Basin | bassimat           | CC0      | 0:44     | https://freesound.org/people/bassimat/sounds/863058/           |
| Pasos del visitante                     | RPG Audio (pasos `footstep*.ogg`)              | Kenney             | CC0      | cortos   | https://kenney.nl/assets/rpg-audio                             |
| Abrir y cerrar la ficha                 | Interface Sounds                               | Kenney             | CC0      | cortos   | https://kenney.nl/assets/interface-sounds                      |

Reserva de ambiente: «Ambience_Museum Interior» de exuberate (CC0, 1:40),
https://freesound.org/people/exuberate/sounds/580538/.

Freesound pide iniciar sesión para descargar: **la descarga de los tres sonidos
de Freesound la hace el usuario** (cuenta gratuita) o se sustituyen por otros
de Kenney. Se decide en el hito H10 (paso 11c). Los sonidos se recortan a bucles
de 30 a 60 s y se guardan en `.ogg` y `.m4a` (Safari) para no pasar del peso
fijado.
