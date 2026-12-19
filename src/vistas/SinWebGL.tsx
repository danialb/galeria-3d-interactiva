import { useTextos } from '../i18n/idioma.ts';

/** Mensaje claro cuando el navegador no puede dibujar en 3D. */
export function SinWebGL({
  motivo = 'sin-webgl',
}: {
  readonly motivo?: 'sin-webgl' | 'contexto-perdido';
}) {
  const textos = useTextos().sinWebGL;
  const sinWebGL = motivo === 'sin-webgl';
  return (
    <main className='portada' role='alert'>
      <h1>{sinWebGL ? textos.tituloSinWebGL : textos.tituloPerdido}</h1>
      <p>{sinWebGL ? textos.textoSinWebGL : textos.textoPerdido}</p>
      <p>{textos.mientras}</p>
      <div className='portada-botones'>
        <a className='boton-principal' href='#obras'>
          {textos.verLista}
        </a>
        <a className='boton-secundario' href='#inicio'>
          {textos.volver}
        </a>
      </div>
    </main>
  );
}
