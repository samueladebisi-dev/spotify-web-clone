import React from 'react'
import { Home, Search, Library, Heart, Plus, Music2, ListMusic } from 'lucide-react'
import { useSearch } from '../context/SearchContext.jsx'
import { playlists } from '../assets/mockData.js'
import '../styles/Sidebar.css'

export default function Sidebar() {
  const { activePage, navigateTo } = useSearch()

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">
          <Music2 size={28} />
        </div>
        <span className="logo-text">Spotify</span>
      </div>

      <nav className="sidebar-nav">
        <button
          className={`nav-item ${activePage === 'home' ? 'active' : ''}`}
          onClick={() => navigateTo('home')}
        >
          <Home size={22} />
          <span>Home</span>
        </button>
        <button
          className={`nav-item ${activePage === 'search' ? 'active' : ''}`}
          onClick={() => navigateTo('search')}
        >
          <Search size={22} />
          <span>Search</span>
        </button>
        <button
          className={`nav-item ${activePage === 'library' ? 'active' : ''}`}
          onClick={() => navigateTo('library')}
        >
          <Library size={22} />
          <span>Your Library</span>
        </button>
      </nav>

      <div className="sidebar-section">
        <button className="sidebar-action-btn">
          <div className="action-icon plus"><Plus size={16} /></div>
          <span>Create Playlist</span>
        </button>
        <button
          className="sidebar-action-btn"
          onClick={() => navigateTo('library')}
        >
          <div className="action-icon heart"><Heart size={16} /></div>
          <span>Liked Songs</span>
        </button>
      </div>

      <div className="sidebar-divider" />

      <div className="sidebar-playlists">
        {playlists.map(pl => (
          <button
            key={pl.id}
            className={`playlist-item ${activePage === 'playlist' ? 'selected' : ''}`}
            onClick={() => navigateTo('playlist', pl.id)}
          >
            <ListMusic size={14} style={{ color: pl.color, flexShrink: 0 }} />
            <span>{pl.name}</span>
          </button>
        ))}
      </div>
    </aside>
  )
}
