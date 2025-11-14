import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaTrophy, FaBars, FaTimes } from 'react-icons/fa'
import ThemeToggle from './ThemeToggle'
import './Header.css'

function Header({ theme, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const location = useLocation()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const isActiveLink = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  return (
    <header className="site-header sticky-top">
      <nav className="navbar navbar-expand-lg navbar-dark bg-accent">
        <div className="container">
          <Link 
            className="navbar-brand d-flex align-items-center fw-bold" 
            to="/"
            onClick={closeMenu}
          >
            <FaTrophy className="me-2" />
            ICC Women's World Cup
          </Link>
          
          <button
            className="navbar-toggler"
            type="button"
            onClick={toggleMenu}
            aria-label="Toggle navigation"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`}>
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActiveLink('/')}`}
                  to="/"
                  onClick={closeMenu}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActiveLink('/matches')}`}
                  to="/matches"
                  onClick={closeMenu}
                >
                  Matches
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActiveLink('/teams')}`}
                  to="/teams"
                  onClick={closeMenu}
                >
                  Teams
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActiveLink('/players')}`}
                  to="/players"
                  onClick={closeMenu}
                >
                  Players
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActiveLink('/media')}`}
                  to="/media"
                  onClick={closeMenu}
                >
                  Media
                </Link>
              </li>
              <li className="nav-item">
                <Link 
                  className={`nav-link ${isActiveLink('/about')}`}
                  to="/about"
                  onClick={closeMenu}
                >
                  About
                </Link>
              </li>
            </ul>
            
            <div className="d-flex align-items-center">
              <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header