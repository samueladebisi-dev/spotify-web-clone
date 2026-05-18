import React from 'react'
import { usePlayer } from '../context/PlayerContext.jsx'
import { albums, playlists, recentlyPlayed, featuredPlaylists, getAlbumById, getPlaylistById, getSongsByIds, getSongsByAlbum } from '../assets/mockData.js'
import CardGrid from '../components/CardGrid.jsx'
import TopBar from '../components/TopBar.jsx'
import SearchBar from '../components/SearchBar.jsx'
import { useSearch } from '../context/SearchContext.jsx'
import { Play } from 'lucide-react'
import '../styles/HomePage.css'

function RecentCard({ item, type }) {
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

  return (
    <div className="recent-card" onClick={handleClick}>
      <div className="recent-art" style={{ background: item.gradient || item.color }} />
      <span className="recent-title">{item.title || item.name}</span>
      <button className="recent-play" onClick={handlePlay}>
        <Play size={16} fill="white" />
      </button>
    </div>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

export default function HomePage() {
  const recentAlbums = recentlyPlayed.map(id => getAlbumById(id)).filter(Boolean)
  const featured = featuredPlaylists.map(id => getPlaylistById(id)).filter(Boolean)

  return (
    <div className="home-page">
      <TopBar />
      <div className="home-content">
        <div className="home-search-wrap">
          <SearchBar />
        </div>
        <h1 className="greeting">{getGreeting()}</h1>
        <div className="recent-grid">
          {recentAlbums.map(al => (
            <RecentCard key={al.id} item={al} type="album" />
          ))}
        </div>
        <CardGrid items={featured} type="playlist" title="Featured Playlists" />
        <CardGrid items={albums} type="album" title="Popular Albums" />
        <CardGrid items={playlists.slice(3)} type="playlist" title="Made For You" />
      </div>
    </div>
  )
}
