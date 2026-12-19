import { useLoader, useThree } from '@react-three/fiber';
import type { CompressedTexture, WebGLRenderer } from 'three';
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

/**
 * Cargadores de recursos compartidos por toda la escena. Un solo cargador
 * de KTX2 (cada uno arranca sus propios hilos de trabajo). Sin
 * `setTranscoderPath`, el transcodificador es el de Three.js, que Vite copia
 * en `dist/assets/`: nada se pide a terceros (CLAUDE.md, «Privacidad»).
 */
let ktx2: KTX2Loader | null = null;
let gltf: GLTFLoader | null = null;

function cargadorKtx2(gl: WebGLRenderer): KTX2Loader {
  ktx2 ??= new KTX2Loader().detectSupport(gl);
  return ktx2;
}

function cargadorGltf(gl: WebGLRenderer): GLTFLoader {
  gltf ??= new GLTFLoader()
    .setKTX2Loader(cargadorKtx2(gl))
    .setMeshoptDecoder(MeshoptDecoder);
  return gltf;
}

function url(ruta: string): string {
  return `${import.meta.env.BASE_URL}${ruta}`;
}

/** Textura KTX2 de `public/` (suspende mientras baja). */
export function useTexturaKtx2(ruta: string): CompressedTexture {
  const gl = useThree((estado) => estado.gl);
  return useLoader(cargadorKtx2(gl), url(ruta));
}

/** Varias texturas KTX2 a la vez. */
export function useTexturasKtx2(rutas: readonly string[]): CompressedTexture[] {
  const gl = useThree((estado) => estado.gl);
  return useLoader(cargadorKtx2(gl), rutas.map(url));
}

/** Modelo `.glb` de `public/` con meshopt y texturas KTX2. */
export function useModelo(ruta: string): GLTF {
  const gl = useThree((estado) => estado.gl);
  return useLoader(cargadorGltf(gl), url(ruta));
}

/** Libera los hilos de trabajo del transcodificador al salir de la visita. */
export function liberarCargadores(): void {
  ktx2?.dispose();
  ktx2 = null;
  gltf = null;
}
