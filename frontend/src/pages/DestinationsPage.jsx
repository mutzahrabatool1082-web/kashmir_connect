import { useState } from 'react'
import DestinationCard from '../components/DestinationCard'
import { SearchIcon } from '../components/Icons'
import { DESTINATIONS } from '../data/destinations'
import './Pages.css'

const CATEGORIES = ['All', 'Valleys', 'Lakes', 'Forest Ridges', 'Heritage']

export default function DestinationsPage({
  initialQuery = '',
  onClearInitialQuery,
  onSelectDestination,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedDistrict, setSelectedDistrict] = useState('All')
  const [searchQuery, setSearchQuery] = useState(initialQuery)

  const districts = ['All', ...new Set(DESTINATIONS.map((d) => d.district))]

  const filtered = DESTINATIONS.filter((dest) => {
    const matchesCategory =
      selectedCategory === 'All' || dest.category === selectedCategory
    const matchesDistrict =
      selectedDistrict === 'All' || dest.district === selectedDistrict
    const q = searchQuery.trim().toLowerCase()
    const matchesQuery =
      !q ||
      dest.name.toLowerCase().includes(q) ||
      dest.district.toLowerCase().includes(q) ||
      dest.shortDescription.toLowerCase().includes(q)
    return matchesCategory && matchesDistrict && matchesQuery
  })

  const handleReset = () => {
    setSelectedCategory('All')
    setSelectedDistrict('All')
    setSearchQuery('')
    if (onClearInitialQuery) onClearInitialQuery()
  }

  return (
    <div>
      <section className="kc-page-header">
        <div className="kc-container">
          <span className="kc-page-header__eyebrow">Azad Kashmir Guide</span>
          <h1 className="kc-page-header__title">Summer Destinations &amp; Valleys</h1>
          <p className="kc-page-header__desc">
            Browse emerald meadows, pine-bordered lakes, river towns, and heritage landmarks
            across Azad Kashmir.
          </p>
        </div>
      </section>

      <section className="kc-section">
        <div className="kc-container">
          <div className="kc-filter-bar">
            <div className="kc-filter-pills" role="group" aria-label="Filter by category">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`kc-pill ${
                    selectedCategory === category ? 'kc-pill--active' : ''
                  }`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="kc-filter-controls">
              <div className="kc-input-box">
                <span className="kc-input-box__icon">
                  <SearchIcon size={16} />
                </span>
                <input
                  type="text"
                  className="kc-control kc-control--with-icon"
                  placeholder="Search destination or valley..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search destinations"
                />
              </div>

              <select
                className="kc-control"
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                aria-label="Filter by district"
              >
                {districts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist === 'All' ? 'All Districts' : dist}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="kc-grid-3">
              {filtered.map((dest) => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  onSelect={onSelectDestination}
                />
              ))}
            </div>
          ) : (
            <div className="kc-empty-state">
              <h3 style={{ margin: '0 0 8px', color: 'var(--kc-green-900)' }}>
                No destinations match your filters
              </h3>
              <p style={{ margin: '0 0 16px', color: 'var(--kc-text-secondary)' }}>
                Try clearing your search term or selecting all categories.
              </p>
              <button type="button" className="kc-btn kc-btn--primary" onClick={handleReset}>
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
