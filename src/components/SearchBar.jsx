import { useState } from 'react'
import { FaSearch, FaTimes } from 'react-icons/fa'
import './SearchBar.css'

function SearchBar({ onSearch, placeholder = "Search matches..." }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearch(query)
  }

  const handleClear = () => {
    setQuery('')
    onSearch('')
  }

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit} className="position-relative">
        <div className="input-group">
          <span className="input-group-text bg-transparent border-end-0">
            <FaSearch className="text-muted" />
          </span>
          <input
            type="text"
            className="form-control border-start-0"
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search"
          />
          {query && (
            <button
              type="button"
              className="btn btn-outline-secondary border-start-0"
              onClick={handleClear}
              aria-label="Clear search"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default SearchBar