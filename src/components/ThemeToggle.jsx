import { FaSun, FaMoon } from 'react-icons/fa'
import './ThemeToggle.css'

function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      className="theme-toggle btn btn-outline-light d-flex align-items-center"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <>
          <FaMoon className="me-1" />
          <span className="d-none d-sm-inline">Dark</span>
        </>
      ) : (
        <>
          <FaSun className="me-1" />
          <span className="d-none d-sm-inline">Light</span>
        </>
      )}
    </button>
  )
}

export default ThemeToggle