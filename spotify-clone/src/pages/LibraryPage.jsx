import React from 'react'
import { usePlayer } from '../context/PlayerContext.jsx'
import { songs } from '../assets/mockData.js'
import SongRow from '../components/SongRow.jsx'
import TopBar from '../components/TopBar.jsx'
import { Heart } from 'lucide-react'
import '../styles/LibraryPage.css'

export default function LibraryPage() {
  const { isLiked } = usePlayer()
  const likedSongs = songs.filter(s => isLiked(s.id))

  return (
    <div className="library-page">
      <div className="library-header" style={{ background: 'linear-gradient(135deg, #509BF5, #1a4fa0)' }}>
        <TopBar />
        <div className="library-hero">
          <div className="liked-icon">
            <Heart size={48} fill="white" color="white" />
          </div>
          <div className="library-hero-info">
            <p className="library-label">Playlist</p>
            <h1 className="library-title">Liked Songs</h1>
            <p className="library-count">{likedSongs.length} songs</p>
          </div>
        </div>
      </div>
      <div className="library-content">
        {likedSongs.length === 0 ? (
          <div className="library-empty">
            <Heart size={48} />
            <p>Songs you like will appear here.</p>
          </div>
        ) : (
          <div className="song-list">
            {likedSongs.map((song, i) => (
              <SongRow key={song.id} song={song} index={i} songList={likedSongs} showAlbum />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
