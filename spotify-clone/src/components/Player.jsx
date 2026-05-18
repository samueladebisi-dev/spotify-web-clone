import React, { useState } from 'react'
import {
  Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Repeat1,
  Volume2, VolumeX, Volume1, Heart, ListMusic, Maximize2
} from 'lucide-react'
import { usePlayer } from '../context/PlayerContext.jsx'
import '../styles/Player.css'

function formatTime(sec) {
  if (!sec) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

function AlbumArt({ song }) {
  if (!song) return <div className="player-art empty" />
  return (
    <div className="player-art" style={{ background: song.color }}>
      <div className="art-pattern">
        <div className="art-ring" />
        <div className="art-ring inner" />
        <div className="art-center" />
      </div>
    </div>
  )
}

export default function Player() {
  const {
    currentSong, isPlaying, progress, volume, isMuted,
    isShuffled, repeatMode,
    togglePlay, handleNext, handlePrev,
    seek, setVolume, toggleMute, toggleShuffle, cycleRepeat,
    toggleLike, isLiked,
  } = usePlayer()

  const duration = currentSong?.duration || 0
  const progressPct = duration > 0 ? (progress / duration) * 100 : 0

  const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2
  const RepeatIcon = repeatMode === 'one' ? Repeat1 : Repeat

  return (
    <footer className="player">
      {/* Left: Song Info */}
      <div className="player-left">
        <AlbumArt song={currentSong} />
        <div className="player-song-info">
          <p className="player-song-title">{currentSong?.title || 'No song selected'}</p>
          <p className="player-song-artist">{currentSong?.artist || ''}</p>
        </div>
        {currentSong && (
          <button
            className={`player-icon-btn like-btn ${isLiked(currentSong.id) ? 'liked' : ''}`}
            onClick={() => toggleLike(currentSong.id)}
          >
            <Heart size={16} fill={isLiked(currentSong.id) ? 'currentColor' : 'none'} />
          </button>
        )}
      </div>

      {/* Center: Controls */}
      <div className="player-center">
        <div className="player-controls">
          <button
            className={`player-icon-btn ${isShuffled ? 'active' : ''}`}
            onClick={toggleShuffle}
            title="Shuffle"
          >
            <Shuffle size={18} />
          </button>
          <button className="player-icon-btn" onClick={handlePrev} title="Previous">
            <SkipBack size={20} />
          </button>
          <button className="play-pause-btn" onClick={togglePlay} title={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
          </button>
          <button className="player-icon-btn" onClick={handleNext} title="Next">
            <SkipForward size={20} />
          </button>
          <button
            className={`player-icon-btn ${repeatMode !== 'none' ? 'active' : ''}`}
            onClick={cycleRepeat}
            title="Repeat"
          >
            <RepeatIcon size={18} />
          </button>
        </div>

        <div className="player-progress">
          <span className="time-label">{formatTime(progress)}</span>
          <div
            className="progress-bar"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect()
              const ratio = (e.clientX - rect.left) / rect.width
              seek(Math.floor(ratio * duration))
            }}
          >
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
              <div className="progress-thumb" style={{ left: `${progressPct}%` }} />
            </div>
          </div>
          <span className="time-label">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right: Volume */}
      <div className="player-right">
        <button className="player-icon-btn" title="Queue">
          <ListMusic size={18} />
        </button>
        <button className="player-icon-btn" onClick={toggleMute} title="Mute">
          <VolumeIcon size={18} />
        </button>
        <div
          className="volume-bar"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const ratio = (e.clientX - rect.left) / rect.width
            setVolume(Math.max(0, Math.min(1, ratio)))
          }}
        >
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${(isMuted ? 0 : volume) * 100}%` }} />
          </div>
        </div>
        <button className="player-icon-btn" title="Full screen">
          <Maximize2 size={16} />
        </button>
      </div>
    </footer>
  )
}
