import { useState } from 'react'
import HomePage from './pages/HomePage'

export default function App() {
  const [dark, setDark] = useState(false)

  const toggleTheme = () => {
    const html = document.documentElement
    const next = !dark
    setDark(next)
    html.className = next ? 'dark' : 'light'
    html.setAttribute('data-theme', next ? 'dark' : 'light')
  }

  return (
    <>
      <button
        onClick={toggleTheme}
        className="fixed top-4 right-4 z-50 px-3 py-1.5 rounded-lg text-sm font-medium bg-surface text-foreground border border-border shadow-surface hover:bg-default transition-colors cursor-pointer"
        aria-label="Toggle theme"
      >
        {dark ? '☀️ Light' : '🌙 Dark'}
      </button>
      <HomePage />
    </>
  )
}
