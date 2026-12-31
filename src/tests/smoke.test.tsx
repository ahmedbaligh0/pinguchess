import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import { afterEach, describe, expect, it } from 'vitest'
import App from '../App'
import i18n from '../i18n'

afterEach(cleanup)

describe('app shell', () => {
  it('renders English (LTR) by default', async () => {
    await i18n.changeLanguage('en')
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'Welcome to Pinguchess' }),
    ).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('en')
    expect(document.documentElement.dir).toBe('ltr')
  })

  it('switches to Arabic (RTL) via the language toggle', async () => {
    await i18n.changeLanguage('en')
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: 'Language' }))

    expect(
      await screen.findByRole('heading', { name: 'مرحبًا بك في Pinguchess' }),
    ).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('ar')
    expect(document.documentElement.dir).toBe('rtl')
  })
})
