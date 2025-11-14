const THEME_KEY = 'icc-wwc-theme'

export const getStoredTheme = () => {
  try {
    return localStorage.getItem(THEME_KEY) || 'light'
  } catch (error) {
    console.warn('Could not access localStorage:', error)
    return 'light'
  }
}

export const setStoredTheme = (theme) => {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch (error) {
    console.warn('Could not save theme to localStorage:', error)
  }
}

export const getStoredData = (key, defaultValue = null) => {
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : defaultValue
  } catch (error) {
    console.warn(`Could not get data from localStorage for key: ${key}`, error)
    return defaultValue
  }
}

export const setStoredData = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (error) {
    console.warn(`Could not save data to localStorage for key: ${key}`, error)
  }
}

export const removeStoredData = (key) => {
  try {
    localStorage.removeItem(key)
  } catch (error) {
    console.warn(`Could not remove data from localStorage for key: ${key}`, error)
  }
}

export const clearStoredData = () => {
  try {
    localStorage.clear()
  } catch (error) {
    console.warn('Could not clear localStorage:', error)
  }
}