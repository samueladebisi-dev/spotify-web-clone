import React from 'react'
import { useSearch } from '../context/SearchContext.jsx'
import HomePage from '../pages/HomePage.jsx'
import SearchPage from '../pages/SearchPage.jsx'
import LibraryPage from '../pages/LibraryPage.jsx'
import PlaylistPage from '../pages/PlaylistPage.jsx'
import AlbumPage from '../pages/AlbumPage.jsx'
import '../styles/MainContent.css'

export default function MainContent() {
  const { activePage } = useSearch()

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <HomePage />
      case 'search': return <SearchPage />
      case 'library': return <LibraryPage />
      case 'playlist': return <PlaylistPage />
      case 'album': return <AlbumPage />
      default: return <HomePage />
    }
  }

  return (
    <main className="main-content">
      {renderPage()}
    </main>
  )
}
