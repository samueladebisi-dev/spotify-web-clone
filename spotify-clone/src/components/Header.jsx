import { FaSearch } from 'react-icons/fa'

function Header({ search, setSearch }) {
  return (
    <header className="header">
      <div className="search-bar">
        <FaSearch />
        <input
          type="text"
          placeholder="Search songs or artists"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
    </header>
  )
}

export default Header