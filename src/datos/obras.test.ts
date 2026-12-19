import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { OBRAS } from './obras.ts';
import { RECURSOS } from './recursos.ts';
import { HUECOS } from './sala.ts';

const PUBLICO = path.resolve(import.meta.dirname, '../../public');

function ficherosDe(carpeta: string, base = carpeta): string[] {
  return readdirSync(carpeta).flatMap((nombre) => {
    const ruta = path.join(carpeta, nombre);
    return statSync(ruta).isDirectory()
      ? ficherosDe(ruta, base)
      : [path.relative(base, ruta).split(path.sep).join('/')];
  });
}

describe('obras', () => {
  it('hay una obra para cada uno de los 8 huecos, sin repetir', () => {
    expect(OBRAS).toHaveLength(HUECOS.length);
    const huecos = new Set(OBRAS.map((obra) => obra.hueco));
    expect(huecos.size).toBe(OBRAS.length);
    for (const hueco of huecos) {
      expect(HUECOS.some((h) => h.id === hueco)).toBe(true);
    }
    expect(new Set(OBRAS.map((obra) => obra.id)).size).toBe(OBRAS.length);
  });

  it('cada obra tiene título, fecha y texto en los dos idiomas, autor, imagen, licencia y enlace', () => {
    for (const obra of OBRAS) {
      for (const campo of [obra.titulo, obra.fecha, obra.texto]) {
        expect(campo.es.length).toBeGreaterThan(0);
        expect(campo.en.length).toBeGreaterThan(0);
      }
      expect(obra.autor.length).toBeGreaterThan(0);
      expect(obra.licencia).toMatch(/dominio público|CC0/i);
      expect(obra.enlace).toBe(
        `https://www.metmuseum.org/art/collection/search/${obra.idMet}`,
      );
      expect(Math.max(obra.anchoPx, obra.altoPx)).toBe(512);
    }
  });
});

describe('recursos con licencia', () => {
  it('cada fichero de public/ está en la lista de recursos, y al revés', () => {
    const enDisco = ficherosDe(PUBLICO).sort();
    const enLista = RECURSOS.map((recurso) => recurso.fichero).sort();
    expect(enDisco).toEqual(enLista);
  });
});
