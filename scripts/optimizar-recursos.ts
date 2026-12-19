/**
 * Convierte los originales de `recursos-originales/` en lo que se publica en
 * `public/` (hito H9, decisión G7):
 *
 * - cuadros a 512 y 1024 px en KTX2 (Basis Universal ETC1S, con mipmaps);
 * - texturas del suelo y las paredes a 512 px en KTX2;
 * - modelos de Poly Haven en `.glb` con tres niveles de detalle (LOD) dentro
 *   del mismo fichero (`lod0`, `lod1`, `lod2`), geometría comprimida con
 *   meshopt y texturas en KTX2 (comparten texturas: se bajan una vez).
 *
 * El transcodificador de KTX2 no se copia: Vite lo empaqueta desde Three.js.
 *
 * Necesita `toktx` (KTX-Software 4.4.2) descomprimido en `herramientas/`
 * (docs/LIBRERIAS.md). Uso: `yarn recursos:descargar && yarn recursos:optimizar`.
 */
import { execFileSync } from 'node:child_process';
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  stat,
  writeFile,
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import {
  NodeIO,
  type Document,
  type Mesh,
  type Node,
} from '@gltf-transform/core';
import {
  ALL_EXTENSIONS,
  EXTMeshoptCompression,
  KHRTextureBasisu,
} from '@gltf-transform/extensions';
import {
  dedup,
  flatten,
  getTextureColorSpace,
  listTextureSlots,
  meshopt,
  prune,
  simplifyPrimitive,
  textureCompress,
  weld,
} from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import { OBRAS, rutaCuadro } from '../src/datos/obras.ts';
import {
  MODELOS,
  rutaModelo,
  TEXTURAS,
  rutaTextura,
} from '../src/datos/modelos.ts';

const RAIZ = path.resolve(import.meta.dirname, '..');
const ORIGINALES = path.join(RAIZ, 'recursos-originales');
const PUBLICO = path.join(RAIZ, 'public');
const KTX = path.join(RAIZ, 'herramientas', 'KTX-Software-4.4.2-Linux-x86_64');

type TipoMapa = 'color' | 'relieve' | 'datos';

/** Opciones de `toktx` según lo que guarda la imagen. */
function opcionesToktx(tipo: TipoMapa): string[] {
  const comunes = ['--t2', '--encode', 'etc1s', '--clevel', '2', '--genmipmap'];
  if (tipo === 'color') {
    return [...comunes, '--qlevel', '160', '--assign_oetf', 'srgb'];
  }
  if (tipo === 'relieve') {
    return [
      ...comunes,
      '--qlevel',
      '255',
      // Sin `--normal_mode`: guarda el relieve en rojo y alfa, y Three.js lo lee
      // en rojo y verde (salían manchas en el suelo y las paredes).
      '--assign_oetf',
      'linear',
    ];
  }
  return [...comunes, '--qlevel', '128', '--assign_oetf', 'linear'];
}

let temporal = '';

/**
 * Imagen → KTX2 con `toktx`. Devuelve los bytes. `voltear` da la vuelta a la
 * imagen de arriba abajo: Three.js no puede voltear las texturas comprimidas
 * al subirlas (`flipY`), y las geometrías hechas por código las esperan así.
 * Las de los modelos glTF no se voltean (glTF ya usa ese convenio).
 */
async function aKtx2(
  entrada: Buffer,
  tipo: TipoMapa,
  lado: number,
  voltear = false,
): Promise<Buffer> {
  const png = path.join(temporal, 'entrada.png');
  const ktx2 = path.join(temporal, 'salida.ktx2');
  const imagen = sharp(entrada).resize(lado, lado, {
    fit: 'inside',
    withoutEnlargement: true,
  });
  const { width, height } = await imagen
    .toBuffer({ resolveWithObject: true })
    .then((r) => r.info);
  // Medidas múltiplo de 4: los formatos comprimidos van en bloques de 4 × 4.
  const ancho = Math.max(4, Math.round(width / 4) * 4);
  const alto = Math.max(4, Math.round(height / 4) * 4);
  await sharp(entrada)
    .resize(ancho, alto, { fit: 'fill' })
    .flip(voltear)
    .png()
    .toFile(png);
  execFileSync(
    path.join(KTX, 'bin', 'toktx'),
    [...opcionesToktx(tipo), ktx2, png],
    {
      env: { ...process.env, LD_LIBRARY_PATH: path.join(KTX, 'lib') },
    },
  );
  return readFile(ktx2);
}

async function escribir(ruta: string, datos: Buffer): Promise<void> {
  await mkdir(path.dirname(ruta), { recursive: true });
  await writeFile(ruta, datos);
}

async function kb(ruta: string): Promise<string> {
  return `${((await stat(ruta)).size / 1024).toFixed(1)} KB`;
}

async function cuadros(): Promise<void> {
  console.log('Cuadros');
  for (const obra of OBRAS) {
    const original = await readFile(
      path.join(ORIGINALES, 'cuadros', `${obra.idMet}.jpg`),
    );
    for (const lado of [512, 1024] as const) {
      const destino = path.join(PUBLICO, rutaCuadro(obra, lado));
      await escribir(destino, await aKtx2(original, 'color', lado, true));
      console.log(`  ${rutaCuadro(obra, lado)}: ${await kb(destino)}`);
    }
  }
}

async function texturas(): Promise<void> {
  console.log('Texturas');
  for (const textura of TEXTURAS) {
    for (const [mapa, tipo, original] of [
      ['color', 'color', 'Diffuse'],
      ['relieve', 'relieve', 'nor_gl'],
      ['arm', 'datos', 'arm'],
    ] as const) {
      if (!textura.mapas.includes(mapa)) {
        continue;
      }
      const entrada = await readFile(
        path.join(
          ORIGINALES,
          'texturas',
          textura.idPolyHaven,
          `${original}.jpg`,
        ),
      );
      const destino = path.join(PUBLICO, rutaTextura(textura, mapa));
      await escribir(destino, await aKtx2(entrada, tipo, textura.lado, true));
      console.log(`  ${rutaTextura(textura, mapa)}: ${await kb(destino)}`);
    }
  }
}

/** Copia simplificada de una malla (comparte materiales y texturas). */
function mallaSimplificada(
  documento: Document,
  malla: Mesh,
  proporcion: number,
): Mesh {
  const copia = documento.createMesh(`${malla.getName()}-${proporcion}`);
  for (const primitiva of malla.listPrimitives()) {
    copia.addPrimitive(
      simplifyPrimitive(primitiva.clone(), {
        simplifier: MeshoptSimplifier,
        ratio: proporcion,
        error: 0.01,
      }),
    );
  }
  return copia;
}

function triangulos(nodo: Node): number {
  let total = 0;
  nodo.traverse((hijo) => {
    for (const primitiva of hijo.getMesh()?.listPrimitives() ?? []) {
      total += (primitiva.getIndices()?.getCount() ?? 0) / 3;
    }
  });
  return total;
}

async function modelos(): Promise<void> {
  console.log('Modelos');
  await MeshoptEncoder.ready;
  await MeshoptSimplifier.ready;
  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ 'meshopt.encoder': MeshoptEncoder });

  for (const modelo of MODELOS) {
    const documento = await io.read(
      path.join(
        ORIGINALES,
        'modelos',
        modelo.idPolyHaven,
        `${modelo.idPolyHaven}.gltf`,
      ),
    );
    await documento.transform(dedup(), flatten(), weld(), prune());

    // Tres niveles de detalle colgando de la raíz de la escena.
    const escena =
      documento.getRoot().getDefaultScene() ??
      documento.getRoot().listScenes()[0];
    if (!escena) {
      throw new Error(`${modelo.idPolyHaven} no tiene escena`);
    }
    const originales = escena.listChildren();
    const niveles = modelo.proporciones.map((proporcion, indice) => {
      const nivel = documento.createNode(`lod${indice}`);
      for (const nodo of originales) {
        const malla = nodo.getMesh();
        const copia = documento
          .createNode(nodo.getName())
          .setTranslation(nodo.getTranslation())
          .setRotation(nodo.getRotation())
          .setScale(nodo.getScale());
        if (malla) {
          copia.setMesh(
            proporcion === 1
              ? malla
              : mallaSimplificada(documento, malla, proporcion),
          );
        }
        nivel.addChild(copia);
      }
      return nivel;
    });
    for (const nodo of originales) {
      escena.removeChild(nodo);
      nodo.dispose();
    }
    for (const nivel of niveles) {
      escena.addChild(nivel);
    }

    // Texturas: reducidas con sharp y pasadas a KTX2 con toktx.
    await documento.transform(
      textureCompress({
        encoder: sharp,
        targetFormat: 'png',
        resize: [modelo.ladoTextura, modelo.ladoTextura],
      }),
    );
    documento.createExtension(KHRTextureBasisu).setRequired(true);
    for (const textura of documento.getRoot().listTextures()) {
      const imagen = textura.getImage();
      if (!imagen) {
        continue;
      }
      const tipo: TipoMapa =
        getTextureColorSpace(textura) === 'srgb'
          ? 'color'
          : listTextureSlots(textura).includes('normalTexture')
            ? 'relieve'
            : 'datos';
      textura
        .setImage(await aKtx2(Buffer.from(imagen), tipo, modelo.ladoTextura))
        .setMimeType('image/ktx2')
        .setURI(textura.getURI().replace(/\.\w+$/, '.ktx2'));
    }

    await documento.transform(
      prune(),
      meshopt({ encoder: MeshoptEncoder, level: 'medium' }),
    );
    documento.createExtension(EXTMeshoptCompression).setRequired(true);

    const destino = path.join(PUBLICO, rutaModelo(modelo));
    await mkdir(path.dirname(destino), { recursive: true });
    await io.write(destino, documento);
    const resumen = niveles.map((nivel) => triangulos(nivel)).join(' / ');
    console.log(
      `  ${rutaModelo(modelo)}: ${await kb(destino)}, triángulos ${resumen}`,
    );
  }
}

temporal = await mkdtemp(path.join(tmpdir(), 'galeria-ktx2-'));
try {
  await cuadros();
  await texturas();
  await modelos();
} finally {
  await rm(temporal, { recursive: true, force: true });
}
