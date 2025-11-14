import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Routes from './router/Routes'
import Header from './components/Header'
import Footer from './components/Footer'
import { getStoredTheme, setStoredTheme } from './utils/localStorage'
import { setPageTitle } from './utils/seo'
import './index.css'

function App() {
  const [theme, setTheme] = useState('light')
  const location = useLocation()

  useEffect(() => {
    // Initialize theme from localStorage
    const storedTheme = getStoredTheme()
    if (storedTheme) {
      setTheme(storedTheme)
      document.documentElement.setAttribute('data-theme', storedTheme)
    }
  }, [])

  useEffect(() => {
    // Set page title based on current route
    setPageTitle(location.pathname)
  }, [location])

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    setStoredTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
  }

  return (
    <div className="App d-flex flex-column min-vh-100">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main id="main-content" className="flex-grow-1">
        <Routes />
      </main>
      <Footer />
    </div>
  )
}

export default App