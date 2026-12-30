import { act, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, test } from 'vitest'
import i18n from '@/compartido/i18n/i18n.ts'
import App from './App.tsx'
import { Proveedores } from './Proveedores.tsx'

describe('App', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('es')
    render(<App />, { wrapper: Proveedores })
  })

  test('muestra el título de la aplicación', () => {
    expect(screen.getByRole('heading', { name: 'D&D App' })).toBeInTheDocument()
  })

  test('muestra los botones de las secciones en español', () => {
    expect(screen.getByRole('button', { name: 'Hechizos' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Monstruos' })).toBeInTheDocument()
  })

  test('muestra los botones en inglés al cambiar el idioma', async () => {
    await act(() => i18n.changeLanguage('en'))

    expect(screen.getByRole('button', { name: 'Spells' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Monsters' })).toBeInTheDocument()
  })
})
