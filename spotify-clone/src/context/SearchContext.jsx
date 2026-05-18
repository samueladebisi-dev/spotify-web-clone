import React, { createContext, useContext, useState, useMemo } from 'react'
import { songs, albums, playlists, artists } from '../assets/mockData.js'

const SearchContext = createContext(null)

export function SearchProvider({ children }) {
  const [query, setQuery] = useState('')
  const [activePage, setActivePage] = useState('home') // home | search | library | playlist | album

  const [activePlaylistId, setActivePlaylistId] = useState(null)
  const [activeAlbumId, setActiveAlbumId] = useState(null)

  const searchResults = useMemo(() => {
    if (!query.trim()) return null
    const q = query.toLowerCase()
    return {
      songs: songs.filter(s => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)),
      albums: albums.filter(a => a.title.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q)),
      playlists: playlists.filter(p => p.name.toLowerCase().includes(q)),
      artists: artists.filter(a => a.name.toLowerCase().includes(q)),
    }
  }, [query])

  const navigateTo = (page, id = null) => {
    setActivePage(page)
    if (page === 'playlist') setActivePlaylistId(id)
    if (page === 'album') setActiveAlbumId(id)
  }

  return (
    <SearchContext.Provider value={{
      query, setQuery,
      activePage, navigateTo,
      activePlaylistId, activeAlbumId,
      searchResults,
    }}>
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearch must be used within SearchProvider')
  return ctx
}
