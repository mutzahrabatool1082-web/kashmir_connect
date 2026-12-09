import { useState } from 'react'
import { CloseIcon, MenuIcon, MountainLogoIcon } from './Icons'
import './Navbar.css'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'hotels', label: 'Hotels' },
  { id: 'map', label: 'Explore Map' },
]

export default function Navbar({ currentPage, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleSelect = (pageId) => {
    onNavigate(pageId)
    setMobileOpen(false)
  }

  return (
    <header className="kc-navbar">
      <div className="kc-container kc-navbar__inner">
        <button
          type="button"
          className="kc-brand"
          onClick={() => handleSelect('home')}
          aria-label="Kashmir Connect Home"
        >
          <MountainLogoIcon size={32} />
          <span className="kc-brand__text">
            <span className="kc-brand__name">Kashmir Connect</span>
            <span className="kc-brand__tag">Azad Kashmir Tourism</span>
          </span>
        </button>

        <nav aria-label="Primary Navigation">
          <ul className="kc-nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`kc-nav-link ${currentPage === item.id ? 'kc-nav-link--active' : ''}`}
                  onClick={() => handleSelect(item.id)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="kc-nav-actions">
          <button
            type="button"
            className={`kc-btn kc-btn--sm ${
              currentPage === 'login' ? 'kc-btn--secondary' : 'kc-btn--ghost'
            }`}
            onClick={() => handleSelect('login')}
          >
            Login
          </button>
          <button
            type="button"
            className="kc-btn kc-btn--primary kc-btn--sm"
            onClick={() => handleSelect('signup')}
          >
            Sign Up
          </button>
        </div>

        <button
          type="button"
          className="kc-mobile-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="kc-mobile-drawer">
          <div className="kc-mobile-drawer__links">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`kc-nav-link ${currentPage === item.id ? 'kc-nav-link--active' : ''}`}
                onClick={() => handleSelect(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="kc-mobile-drawer__actions">
            <button
              type="button"
              className="kc-btn kc-btn--secondary"
              onClick={() => handleSelect('login')}
            >
              Login
            </button>
            <button
              type="button"
              className="kc-btn kc-btn--primary"
              onClick={() => handleSelect('signup')}
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
