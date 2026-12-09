import { useState } from 'react'
import { ArrowRightIcon, CompassIcon, SearchIcon, SunIcon } from './Icons'
import './HeroSection.css'

export default function HeroSection({ heroImage, onSearchDestinations, onNavigate }) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSearchDestinations(query.trim())
  }

  return (
    <section className="kc-hero">
      <img
        src={heroImage}
        alt="Lush green summer valley and pine forests of Azad Kashmir"
        className="kc-hero__bg"
      />
      <div className="kc-hero__overlay" aria-hidden="true" />

      <div className="kc-container">
        <div className="kc-hero__content">
          <span className="kc-hero__eyebrow">
            <SunIcon size={15} />
            Azad Kashmir Summer Discovery
          </span>

          <h1 className="kc-hero__title">
            Discover the <span>Emerald Valleys</span> of Azad Kashmir
          </h1>

          <p className="kc-hero__subtitle">
            Explore lush pine-covered hills, turquoise rivers, serene summer lakes,
            and welcoming hillside stays across Neelum, Muzaffarabad, Bagh, and Rawalakot.
          </p>

          <form className="kc-hero__search" onSubmit={handleSubmit}>
            <div className="kc-hero__input-wrap">
              <SearchIcon size={19} />
              <input
                type="text"
                className="kc-hero__input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Arang Kel, Banjosa Lake, Sharda, Pir Chinasi..."
                aria-label="Search Azad Kashmir destinations"
              />
            </div>
            <button type="submit" className="kc-btn kc-btn--primary">
              Search Places
            </button>
          </form>

          <div className="kc-hero__actions">
            <button
              type="button"
              className="kc-btn kc-btn--secondary"
              onClick={() => onNavigate('destinations')}
            >
              Explore Destinations
              <ArrowRightIcon size={16} />
            </button>
            <button
              type="button"
              className="kc-btn kc-btn--primary"
              onClick={() => onNavigate('map')}
            >
              <CompassIcon size={17} />
              Open Interactive Map
            </button>
          </div>

          <div className="kc-hero__stats">
            <div>
              <span className="kc-hero__stat-val">10+ Districts</span>
              <span className="kc-hero__stat-label">Lush Valleys &amp; Ridges</span>
            </div>
            <div>
              <span className="kc-hero__stat-val">May – Oct</span>
              <span className="kc-hero__stat-label">Peak Green Summer Season</span>
            </div>
            <div>
              <span className="kc-hero__stat-val">Curated Stays</span>
              <span className="kc-hero__stat-label">Riverside &amp; Forest Lodges</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
