import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BarraCarga } from './BarraCarga.tsx';

describe('BarraCarga', () => {
  it('anuncia el porcentaje a los lectores de pantalla', () => {
    render(<BarraCarga progreso={42.4} texto='Preparando la sala…' />);
    const barra = screen.getByRole('progressbar', {
      name: 'Preparando la sala…',
    });
    expect(barra.getAttribute('aria-valuenow')).toBe('42');
    expect(screen.getByText('42 %')).toBeDefined();
  });

  it('sin progreso conocido es indeterminada', () => {
    render(<BarraCarga progreso={null} texto='Descargando el motor 3D…' />);
    expect(
      screen.getByRole('progressbar').getAttribute('aria-valuenow'),
    ).toBeNull();
  });
});
