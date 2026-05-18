import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Header from './components/Header'
import SongCard from './components/SongCard'
import MusicPlayer from './components/MusicPlayer'
import { songs } from './assets/mockData'

function App() {
  const [currentSong, setCurrentSong] = useState(songs[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [search, setSearch] = useState('')

  const filteredSongs = songs.filter(song =>
    song.title.toLowerCase().includes(search.toLowerCase()) ||
    song.artist.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <Sidebar />

      <div className="main-content">
        <Header search={search} setSearch={setSearch} />

        <section className="hero">
          <h1>Good Evening</h1>
          <p>Discover trending tracks and playlists.</p>
        </section>

        <div className="song-grid">
          {filteredSongs.map(song => (
            <SongCard
              key={song.id}
              song={song}
              currentSong={currentSong}
              isPlaying={isPlaying}
              onPlay={() => {
                setCurrentSong(song)
                setIsPlaying(song.id === currentSong.id ? !isPlaying : true)
              }}
            />
          ))}
        </div>
      </div>

      <MusicPlayer
        currentSong={currentSong}
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
      />
    </div>
  )
}

export default App