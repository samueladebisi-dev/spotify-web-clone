import { FaPlay, FaPause, FaVolumeUp } from 'react-icons/fa'

function MusicPlayer({ currentSong, isPlaying, setIsPlaying }) {
  return (
    <div className="music-player">
      <div className="player-song">
        <img src={currentSong.cover} alt={currentSong.title} />
        <div>
          <h4>{currentSong.title}</h4>
          <p>{currentSong.artist}</p>
        </div>
      </div>

      <div className="player-controls">
        <button onClick={() => setIsPlaying(!isPlaying)}>
          {isPlaying ? <FaPause /> : <FaPlay />}
        </button>

        <input type="range" min="0" max="100" />
      </div>

      <div className="volume-control">
        <FaVolumeUp />
        <input type="range" min="0" max="100" />
      </div>
    </div>
  )
}

export default MusicPlayer