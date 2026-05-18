import { FaPlay, FaPause } from 'react-icons/fa'

function SongCard({ song, currentSong, isPlaying, onPlay }) {
  const active = currentSong.id === song.id

  return (
    <div className="song-card">
      <img src={song.cover} alt={song.title} />
      <div className="song-info">
        <h3>{song.title}</h3>
        <p>{song.artist}</p>
      </div>

      <button className="play-btn" onClick={onPlay}>
        {active && isPlaying ? <FaPause /> : <FaPlay />}
      </button>
    </div>
  )
}

export default SongCard