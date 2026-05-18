import React from 'react'
import { Play, Pause, Heart, MoreHorizontal } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext.jsx'
import '../styles/SongRow.css'

function formatTime(sec) {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function SongRow({ song, index, songList, showAlbum = false }) {
  const { currentSong, isPlaying, playSong, togglePlay, toggleLike, isLiked } = usePlayer()
  const isActive = currentSong?.id === song.id
  const liked = isLiked(song.id)

  const handlePlay = () => {
    if (isActive) {
      togglePlay()
    } else {
      playSong(song, songList || [song])
    }
  }

  return (
    <div className={`song-row ${isActive ? 'active' : ''}`} onDoubleClick={handlePlay}>
      <div className="song-row-index">
        <span className="index-num">{index + 1}</span>
        <button className="song-row-play" onClick={handlePlay}>
          {isActive && isPlaying ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
        </button>
      </div>

      <div className="song-row-info">
        <div className="song-row-art" style={{ background: song.color }}>
          <div className="mini-art-pattern" />
        </div>
        <div>
          <p className={`song-row-title ${isActive ? 'playing' : ''}`}>{song.title}</p>
          <p className="song-row-artist">{song.artist}</p>
        </div>
      </div>

      {showAlbum && <p className="song-row-album">{song.album}</p>}

      <div className="song-row-actions">
        <button
          className={`song-row-like ${liked ? 'liked' : ''}`}
          onClick={() => toggleLike(song.id)}
        >
          <Heart size={14} fill={liked ? 'currentColor' : 'none'} />
        </button>
        <span className="song-row-duration">{formatTime(song.duration)}</span>
        <button className="song-row-more">
          <MoreHorizontal size={16} />
        </button>
      </div>
    </div>
  )
}
