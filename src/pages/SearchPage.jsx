import React from 'react'
import { useSearch } from '../context/SearchContext.jsx'
import { albums, playlists } from '../assets/mockData.js'
import SearchBar from '../components/SearchBar.jsx'
import CardGrid from '../components/CardGrid.jsx'
import SongRow from '../components/SongRow.jsx'
import TopBar from '../components/TopBar.jsx'
import '../styles/SearchPage.css'

const BROWSE_CATEGORIES = [
  { id: 1, name: 'Pop', color: '#E91429' },
  { id: 2, name: 'Hip-Hop', color: '#509BF5' },
  { id: 3, name: 'R&B', color: '#F037A5' },
  { id: 4, name: 'Electronic', color: '#1DB954' },
  { id: 5, name: 'Rock', color: '#FF6437' },
  { id: 6, name: 'Latin', color: '#8400E7' },
  { id: 7, name: 'Podcasts', color: '#148A08' },
  { id: 8, name: 'Jazz', color: '#C5005A' },
  { id: 9, name: 'Classical', color: '#2D46B9' },
  { id: 10, name: 'Country', color: '#E13300' },
]

export default function SearchPage() {
  const { query, searchResults } = useSearch()

  return (
    <div className="search-page">
      <TopBar />
      <div className="search-content">
        <SearchBar autoFocus />

        {!query && (
          <>
            <h2 className="section-title">Browse all</h2>
            <div className="browse-grid">
              {BROWSE_CATEGORIES.map(cat => (
                <div key={cat.id} className="browse-card" style={{ background: cat.color }}>
                  <span>{cat.name}</span>
                </div>
              ))}
            </div>
          </>
        )}

        {query && searchResults && (
          <div className="search-results">
            {searchResults.songs.length > 0 && (
              <section>
                <h2 className="section-title">Songs</h2>
                <div className="song-list">
                  {searchResults.songs.map((song, i) => (
                    <SongRow key={song.id} song={song} index={i} songList={searchResults.songs} showAlbum />
                  ))}
                </div>
              </section>
            )}
            {searchResults.albums.length > 0 && (
              <CardGrid items={searchResults.albums} type="album" title="Albums" />
            )}
            {searchResults.playlists.length > 0 && (
              <CardGrid items={searchResults.playlists} type="playlist" title="Playlists" />
            )}
            {searchResults.songs.length === 0 && searchResults.albums.length === 0 && searchResults.playlists.length === 0 && (
              <div className="no-results">
                <p>No results found for "{query}"</p>
                <p className="no-results-sub">Please make sure your words are spelled correctly, or use fewer or different keywords.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
