/** Recordatorio de los controles, en HTML encima del lienzo. */
export function Ayuda() {
  return (
    <aside className='ayuda' aria-label='Controles'>
      <p className='ayuda-escritorio'>
        <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> o flechas para andar
        · clic en la sala y ratón para mirar · <kbd>Esc</kbd> suelta el ratón
      </p>
      <p className='ayuda-tactil'>
        Joystick a la izquierda para andar · arrastra a la derecha para mirar
      </p>
    </aside>
  );
}
