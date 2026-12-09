import { useState } from 'react'
import DetailModal from './components/DetailModal'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import AuthPage from './pages/AuthPage'
import DestinationsPage from './pages/DestinationsPage'
import ExploreMapPage from './pages/ExploreMapPage'
import HomePage from './pages/HomePage'
import HotelsPage from './pages/HotelsPage'
import './App.css'

export default function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [destinationQuery, setDestinationQuery] = useState('')
  const [selectedModal, setSelectedModal] = useState(null)

  const navigate = (pageId, preserveQuery = false) => {
    if (!preserveQuery && pageId !== 'destinations') {
      setDestinationQuery('')
    }
    setCurrentPage(pageId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleHeroSearch = (query) => {
    setDestinationQuery(query)
    navigate('destinations', true)
  }

  return (
    <div className="kc-app-shell">
      <Navbar currentPage={currentPage} onNavigate={navigate} />

      <main className="kc-main">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSearchDestinations={handleHeroSearch}
            onSelectDestination={(item) => setSelectedModal({ item, type: 'destination' })}
            onSelectHotel={(item) => setSelectedModal({ item, type: 'hotel' })}
          />
        )}

        {currentPage === 'destinations' && (
          <DestinationsPage
            initialQuery={destinationQuery}
            onClearInitialQuery={() => setDestinationQuery('')}
            onSelectDestination={(item) => setSelectedModal({ item, type: 'destination' })}
          />
        )}

        {currentPage === 'hotels' && (
          <HotelsPage
            onSelectHotel={(item) => setSelectedModal({ item, type: 'hotel' })}
          />
        )}

        {currentPage === 'map' && <ExploreMapPage onNavigate={navigate} />}

        {(currentPage === 'login' || currentPage === 'signup') && (
          <AuthPage
            mode={currentPage}
            onSwitchMode={(mode) => navigate(mode)}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <DetailModal
        item={selectedModal?.item}
        type={selectedModal?.type}
        onClose={() => setSelectedModal(null)}
        onNavigate={navigate}
      />
    </div>
  )
}
