/** Mensaje claro cuando el navegador no puede dibujar en 3D. */
export function SinWebGL({
  motivo = 'sin-webgl',
}: {
  readonly motivo?: 'sin-webgl' | 'contexto-perdido';
}) {
  return (
    <main className='portada' role='alert'>
      <h1>
        {motivo === 'sin-webgl'
          ? 'Tu navegador no puede mostrar la galería en 3D'
          : 'Se ha perdido la conexión con la tarjeta gráfica'}
      </h1>
      <p>
        {motivo === 'sin-webgl'
          ? 'La galería necesita WebGL 2, la tecnología con la que el navegador dibuja en 3D usando la tarjeta gráfica. Puede que esté desactivada o que tu dispositivo no la admita. Prueba con la última versión de Chrome, Firefox, Edge o Safari, o activa la «aceleración por hardware» en los ajustes del navegador.'
          : 'El navegador ha liberado la tarjeta gráfica (suele pasar si hay muchas pestañas abiertas o el dispositivo se queda sin memoria). Recarga la página para volver a entrar.'}
      </p>
      <p>Mientras tanto, puedes ver las mismas obras en una lista.</p>
      <div className='portada-botones'>
        <a className='boton-principal' href='#obras'>
          Ver la lista de obras
        </a>
        <a className='boton-secundario' href='#inicio'>
          Volver a la portada
        </a>
      </div>
    </main>
  );
}
