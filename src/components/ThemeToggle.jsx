import { useState, useEffect } from 'react'
import './ThemeToggle.css'

function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setIsDark(savedTheme === 'dark')
      document.body.className = savedTheme
    } else {
      // Set dark mode as default
      setIsDark(true)
      document.body.className = 'dark'
      localStorage.setItem('theme', 'dark')
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    const theme = newTheme ? 'dark' : 'light'
    document.body.className = theme
    localStorage.setItem('theme', theme)
  }

  return (
    <button className="theme-toggle" onClick={toggleTheme}>
      <span className="theme-icon">
        {isDark ? '☀️' : '🌙'}
      </span>
    </button>
  )
}

export default ThemeToggle