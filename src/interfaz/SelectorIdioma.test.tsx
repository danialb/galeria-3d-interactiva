import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Inicio } from '../vistas/Inicio.tsx';

describe('cambio de idioma', () => {
  it('la portada pasa al inglés y vuelve al español; cambia el lang de la página', () => {
    render(
      <Inicio
        onEntrar={() => {
          // Nada.
        }}
      />,
    );
    expect(
      screen.getByRole('heading', { name: 'Galería 3D interactiva' }),
    ).toBeTruthy();
    fireEvent.click(
      screen.getByRole('button', { name: 'Ver la galería en inglés' }),
    );
    expect(
      screen.getByRole('heading', { name: 'Interactive 3D gallery' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('button', { name: 'Enter the gallery' }),
    ).toBeTruthy();
    expect(document.documentElement.lang).toBe('en');
    fireEvent.click(
      screen.getByRole('button', { name: 'View the gallery in Spanish' }),
    );
    expect(document.documentElement.lang).toBe('es');
  });
});
