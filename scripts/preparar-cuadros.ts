/**
 * Descarga las imágenes de los cuadros desde la API oficial del Met y las
 * reduce a 512 px por el lado largo (JPEG). Los originales se guardan en
 * `recursos-originales/cuadros/` (fuera de git) y las reducidas en
 * `public/obras/`. Al final enseña el ancho y alto de cada una para copiarlos
 * en `src/datos/obras.ts`.
 *
 * Uso: `yarn recursos:cuadros` (Node 22 ejecuta TypeScript sin compilar).
 * Esos JPEG son para la lista HTML; la escena usa los KTX2 que hace
 * `yarn recursos:optimizar` (H9, G28).
 */
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { OBRAS } from '../src/datos/obras.ts';

const RAIZ = path.resolve(import.meta.dirname, '..');
const ORIGINALES = path.join(RAIZ, 'recursos-originales', 'cuadros');
const PUBLICO = path.join(RAIZ, 'public');
const LADO_LARGO = 512;

interface ObjetoMet {
  readonly isPublicDomain: boolean;
  readonly primaryImage: string;
}

function esObjetoMet(valor: unknown): valor is ObjetoMet {
  return (
    typeof valor === 'object' &&
    valor !== null &&
    'isPublicDomain' in valor &&
    'primaryImage' in valor &&
    typeof valor.primaryImage === 'string'
  );
}

async function descargarOriginal(idMet: number): Promise<string> {
  const destino = path.join(ORIGINALES, `${idMet}.jpg`);
  if (existsSync(destino)) {
    return destino;
  }
  const respuesta = await fetch(
    `https://collectionapi.metmuseum.org/public/collection/v1/objects/${idMet}`,
  );
  const datos: unknown = await respuesta.json();
  if (!esObjetoMet(datos) || !datos.isPublicDomain) {
    throw new Error(`El objeto ${idMet} del Met no es de dominio público`);
  }
  const imagen = await fetch(datos.primaryImage);
  if (!imagen.ok) {
    throw new Error(`No se pudo bajar ${datos.primaryImage}: ${imagen.status}`);
  }
  await writeFile(destino, Buffer.from(await imagen.arrayBuffer()));
  return destino;
}

await mkdir(ORIGINALES, { recursive: true });
await mkdir(path.join(PUBLICO, 'obras'), { recursive: true });

for (const obra of OBRAS) {
  const original = await descargarOriginal(obra.idMet);
  const salida = path.join(PUBLICO, obra.imagen);
  const info = await sharp(original)
    .resize(LADO_LARGO, LADO_LARGO, { fit: 'inside' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(salida);
  console.log(
    `${obra.id}: ${info.width} × ${info.height} px, ${Math.round(info.size / 1024)} KB`,
  );
}
