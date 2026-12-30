import { render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, test } from 'vitest'
import App from './App.tsx'
import { Proveedores } from './Proveedores.tsx'

describe('App', () => {
  beforeEach(() => {
    render(<App />, { wrapper: Proveedores })
  })

  test('muestra el título de la aplicación', () => {
    expect(screen.getByRole('heading', { name: 'D&D App' })).toBeInTheDocument()
  })

  test('muestra los botones de las secciones', () => {
    expect(screen.getByRole('button', { name: 'Hechizos' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Monstruos' })).toBeInTheDocument()
  })
})
