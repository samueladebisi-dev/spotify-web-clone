import React from 'react'
import { Play } from 'lucide-react'
import { usePlayer } from '../context/PlayerContext.jsx'
import { useSearch } from '../context/SearchContext.jsx'
import { getSongsByIds, getSongsByAlbum } from '../assets/mockData.js'
import '../styles/CardGrid.css'

function Card({ item, type }) {
  const { playSong } = usePlayer()
  const { navigateTo } = useSearch()

  const handlePlay = (e) => {
    e.stopPropagation()
    let songList = []
    if (type === 'playlist') songList = getSongsByIds(item.songIds)
    if (type === 'album') songList = getSongsByAlbum(item.id)
    if (songList.length > 0) playSong(songList[0], songList)
  }

  const handleClick = () => {
    if (type === 'playlist') navigateTo('playlist', item.id)
    if (type === 'album') navigateTo('album', item.id)
  }

  const subtitle = type === 'playlist'
    ? item.description
    : `${item.year} • ${item.artist}`

  return (
    <div className="card" onClick={handleClick}>
      <div className="card-image" style={{ background: item.gradient || item.color }}>
        <div className="card-art-pattern">
          <div className="card-ring" />
          <div className="card-ring inner" />
        </div>
        <button className="card-play-btn" onClick={handlePlay}>
          <Play size={20} fill="white" />
        </button>
      </div>
      <div className="card-info">
        <p className="card-title">{item.title || item.name}</p>
        <p className="card-subtitle">{subtitle}</p>
      </div>
    </div>
  )
}

export default function CardGrid({ items, type, title }) {
  return (
    <section className="card-section">
      {title && <h2 className="section-title">{title}</h2>}
      <div className="card-grid">
        {items.map(item => (
          <Card key={item.id} item={item} type={type} />
        ))}
      </div>
    </section>
  )
}
