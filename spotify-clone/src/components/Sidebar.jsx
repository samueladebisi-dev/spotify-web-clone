import { FaSpotify, FaHome, FaSearch, FaMusic } from 'react-icons/fa'

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <FaSpotify />
        <span>Spotify</span>
      </div>

      <nav>
        <a href="#"><FaHome /> Home</a>
        <a href="#"><FaSearch /> Search</a>
        <a href="#"><FaMusic /> Your Library</a>
      </nav>

      <div className="playlist-box">
        <h3>Your Playlists</h3>
        <p>Liked Songs</p>
        <p>Top Hits</p>
        <p>Chill Vibes</p>
        <p>Workout Mix</p>
      </div>
    </aside>
  )
}

export default Sidebar