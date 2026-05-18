import React from 'react'
import { PlayerProvider } from './context/PlayerContext.jsx'
import { SearchProvider } from './context/SearchContext.jsx'
import Sidebar from './components/Sidebar.jsx'
import MainContent from './components/MainContent.jsx'
import Player from './components/Player.jsx'
import './styles/App.css'

function App() {
  return (
    <PlayerProvider>
      <SearchProvider>
        <div className="app">
          <Sidebar />
          <MainContent />
          <Player />
        </div>
      </SearchProvider>
    </PlayerProvider>
  )
}

export default App
