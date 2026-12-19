/**
 * Descarga de Poly Haven (CC0) los modelos y texturas de docs/RECURSOS.md a
 * `recursos-originales/` (fuera de git). Usa su API oficial
 * (`https://api.polyhaven.com/files/<id>`) y comprueba el MD5 de cada fichero.
 * Si un fichero ya está, no lo vuelve a bajar.
 *
 * Uso: `yarn recursos:descargar` y después `yarn recursos:optimizar`.
 */
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { MODELOS, TEXTURAS } from '../src/datos/modelos.ts';

/** Mapas de Poly Haven: color, relieve y oclusión-rugosidad-metal. */
const MAPAS = ['Diffuse', 'nor_gl', 'arm'] as const;

const RAIZ = path.resolve(import.meta.dirname, '..');
const ORIGINALES = path.join(RAIZ, 'recursos-originales');

interface FicheroApi {
  readonly url: string;
  readonly md5: string;
  readonly include?: Readonly<Record<string, FicheroApi>>;
}

function esFicheroApi(valor: unknown): valor is FicheroApi {
  return (
    typeof valor === 'object' &&
    valor !== null &&
    'url' in valor &&
    typeof valor.url === 'string' &&
    'md5' in valor &&
    typeof valor.md5 === 'string'
  );
}

/** Recorre la respuesta de la API por claves (`gltf`, `1k`, `gltf`…). */
function leerRuta(datos: unknown, claves: readonly string[]): FicheroApi {
  let actual: unknown = datos;
  for (const clave of claves) {
    if (typeof actual !== 'object' || actual === null || !(clave in actual)) {
      throw new Error(`La API de Poly Haven no tiene ${claves.join('.')}`);
    }
    actual = (actual as Record<string, unknown>)[clave]; // comprobado justo arriba con `in`
  }
  if (!esFicheroApi(actual)) {
    throw new Error(`Respuesta inesperada en ${claves.join('.')}`);
  }
  return actual;
}

async function bajar(fichero: FicheroApi, destino: string): Promise<void> {
  if (existsSync(destino)) {
    const md5 = createHash('md5')
      .update(await readFile(destino))
      .digest('hex');
    if (md5 === fichero.md5) {
      return;
    }
  }
  const respuesta = await fetch(fichero.url);
  if (!respuesta.ok) {
    throw new Error(`No se pudo bajar ${fichero.url}: ${respuesta.status}`);
  }
  const datos = Buffer.from(await respuesta.arrayBuffer());
  const md5 = createHash('md5').update(datos).digest('hex');
  if (md5 !== fichero.md5) {
    throw new Error(`MD5 distinto en ${fichero.url}`);
  }
  await mkdir(path.dirname(destino), { recursive: true });
  await writeFile(destino, datos);
  console.log(
    `  ${path.relative(RAIZ, destino)} (${Math.round(datos.length / 1024)} KB)`,
  );
}

async function api(id: string): Promise<unknown> {
  const respuesta = await fetch(`https://api.polyhaven.com/files/${id}`);
  if (!respuesta.ok) {
    throw new Error(
      `La API de Poly Haven respondió ${respuesta.status} para ${id}`,
    );
  }
  return respuesta.json();
}

for (const { idPolyHaven: id } of MODELOS) {
  console.log(`Modelo ${id}`);
  const gltf = leerRuta(await api(id), ['gltf', '1k', 'gltf']);
  const carpeta = path.join(ORIGINALES, 'modelos', id);
  await bajar(gltf, path.join(carpeta, `${id}.gltf`));
  for (const [ruta, incluido] of Object.entries(gltf.include ?? {})) {
    await bajar(incluido, path.join(carpeta, ruta));
  }
}

for (const { idPolyHaven: id } of TEXTURAS) {
  console.log(`Textura ${id}`);
  const datos = await api(id);
  for (const mapa of MAPAS) {
    await bajar(
      leerRuta(datos, [mapa, '1k', 'jpg']),
      path.join(ORIGINALES, 'texturas', id, `${mapa}.jpg`),
    );
  }
}
