import { BoxGeometry, Group, Mesh, MeshStandardMaterial, Texture } from 'three';

/**
 * Sustitutos de `escena/cargadores.ts` para las pruebas sin navegador: no se
 * puede bajar nada, así que cada textura es una vacía y cada modelo, una caja
 * con dos niveles de detalle.
 */
export function useTexturaKtx2(): Texture {
  return new Texture();
}

export function useTexturasKtx2(rutas: readonly string[]): Texture[] {
  return rutas.map(() => new Texture());
}

export function useModelo(): { scene: Group } {
  const scene = new Group();
  for (const nombre of ['lod0', 'lod1', 'lod2']) {
    const nivel = new Group();
    nivel.name = nombre;
    nivel.add(new Mesh(new BoxGeometry(1, 1, 1), new MeshStandardMaterial()));
    scene.add(nivel);
  }
  return { scene };
}

export function liberarCargadores(): void {
  // Nada que liberar.
}
