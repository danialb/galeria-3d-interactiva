import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { useVisita } from '../estado/visita.ts';
import { BotonSonido } from './BotonSonido.tsx';

describe('BotonSonido', () => {
  beforeEach(() => {
    act(() => {
      useVisita.getState().reiniciar();
    });
  });

  it('empieza apagado y al pulsarlo se activa; al volver a pulsar, se silencia', () => {
    render(<BotonSonido />);
    const boton = screen.getByRole('button', { name: /activar sonido/i });
    expect(boton.getAttribute('aria-pressed')).toBe('false');
    expect(useVisita.getState().sonidoActivado).toBe(false);

    fireEvent.click(boton);
    expect(useVisita.getState().sonidoActivado).toBe(true);
    const silenciar = screen.getByRole('button', { name: /silenciar/i });
    expect(silenciar.getAttribute('aria-pressed')).toBe('true');

    fireEvent.click(silenciar);
    expect(useVisita.getState().sonidoActivado).toBe(false);
  });
});
