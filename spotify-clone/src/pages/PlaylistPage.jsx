import React from 'react'
import { useSearch } from '../context/SearchContext.jsx'
import { usePlayer } from '../context/PlayerContext.jsx'
import { getPlaylistById, getSongsByIds } from '../assets/mockData.js'
import SongRow from '../components/SongRow.jsx'
import TopBar from '../components/TopBar.jsx'
import { Play, Shuffle } from 'lucide-react'
import '../styles/DetailPage.css'

export default function PlaylistPage() {
  const { activePlaylistId } = useSearch()
  const { playSong } = usePlayer()
  const playlist = getPlaylistById(activePlaylistId)

  if (!playlist) return <div className="detail-page"><p>Playlist not found.</p></div>

  const songs = getSongsByIds(playlist.songIds)

  const handlePlayAll = () => {
    if (songs.length > 0) playSong(songs[0], songs)
  }

  const handleShuffle = () => {
    const shuffled = [...songs].sort(() => Math.random() - 0.5)
    if (shuffled.length > 0) playSong(shuffled[0], shuffled)
  }

  return (
    <div className="detail-page">
      <div className="detail-header" style={{ background: playlist.gradient }}>
        <TopBar />
        <div className="detail-hero">
          <div className="detail-art" style={{ background: playlist.gradient }}>
            <div className="detail-art-pattern">
              <div className="detail-ring" />
              <div className="detail-ring inner" />
            </div>
          </div>
          <div className="detail-info">
            <p className="detail-label">Playlist</p>
            <h1 className="detail-title">{playlist.name}</h1>
            <p className="detail-description">{playlist.description}</p>
            <p className="detail-meta">{songs.length} songs</p>
          </div>
        </div>
      </div>
      <div className="detail-content">
        <div className="detail-actions">
          <button className="btn-play-large" onClick={handlePlayAll}>
            <Play size={24} fill="black" />
          </button>
          <button className="btn-shuffle" onClick={handleShuffle}>
            <Shuffle size={20} />
          </button>
        </div>
        <div className="song-list">
          {songs.map((song, i) => (
            <SongRow key={song.id} song={song} index={i} songList={songs} showAlbum />
          ))}
        </div>
      </div>
    </div>
  )
}
