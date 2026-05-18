import React from 'react'
import { Search, X } from 'lucide-react'
import { useSearch } from '../context/SearchContext.jsx'
import '../styles/SearchBar.css'

export default function SearchBar({ autoFocus = false }) {
  const { query, setQuery } = useSearch()

  return (
    <div className="search-bar">
      <Search size={18} className="search-icon" />
      <input
        type="text"
        placeholder="What do you want to play?"
        value={query}
        onChange={e => setQuery(e.target.value)}
        autoFocus={autoFocus}
        className="search-input"
      />
      {query && (
        <button className="search-clear" onClick={() => setQuery('')}>
          <X size={16} />
        </button>
      )}
    </div>
  )
}
