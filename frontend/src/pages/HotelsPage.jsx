import { useState } from 'react'
import HotelCard from '../components/HotelCard'
import { HotelIcon, SearchIcon } from '../components/Icons'
import { HOTELS } from '../data/hotels'
import './Pages.css'

const STAY_TYPES = ['All', 'Resort', 'Cottage', 'Guesthouse', 'Hotel']

export default function HotelsPage({ onSelectHotel }) {
  const [stayType, setStayType] = useState('All')
  const [district, setDistrict] = useState('All')
  const [maxPrice, setMaxPrice] = useState(20000)
  const [query, setQuery] = useState('')

  const districts = ['All', ...new Set(HOTELS.map((h) => h.district))]

  const filteredHotels = HOTELS.filter((hotel) => {
    const matchesType = stayType === 'All' || hotel.type === stayType
    const matchesDistrict = district === 'All' || hotel.district === district
    const matchesPrice = hotel.pricePerNight <= maxPrice
    const q = query.trim().toLowerCase()
    const matchesQuery =
      !q ||
      hotel.name.toLowerCase().includes(q) ||
      hotel.location.toLowerCase().includes(q)
    return matchesType && matchesDistrict && matchesPrice && matchesQuery
  })

  return (
    <div>
      <section className="kc-page-header">
        <div className="kc-container">
          <span className="kc-page-header__eyebrow">Verified Stays</span>
          <h1 className="kc-page-header__title">Hotels, Cottages &amp; Valley Resorts</h1>
          <p className="kc-page-header__desc">
            Find comfortable riverside resorts, pine-forest cottages, and warm local
            guesthouses across Azad Kashmir.
          </p>
        </div>
      </section>

      <section className="kc-section">
        <div className="kc-container">
          <div className="kc-filter-bar">
            <div className="kc-filter-pills" role="group" aria-label="Filter by stay type">
              {STAY_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  className={`kc-pill ${stayType === type ? 'kc-pill--active' : ''}`}
                  onClick={() => setStayType(type)}
                >
                  {type}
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
                  placeholder="Search hotel or city..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search hotels"
                />
              </div>

              <select
                className="kc-control"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                aria-label="Filter hotels by district"
              >
                {districts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist === 'All' ? 'All Districts' : dist}
                  </option>
                ))}
              </select>

              <select
                className="kc-control"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                aria-label="Maximum price per night"
              >
                <option value={20000}>Any Budget</option>
                <option value={10000}>Up to PKR 10,000</option>
                <option value={13000}>Up to PKR 13,000</option>
                <option value={15000}>Up to PKR 15,000</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', color: 'var(--kc-green-900)', fontWeight: 600 }}>
            <HotelIcon size={18} />
            <span>Showing {filteredHotels.length} stays in Azad Kashmir</span>
          </div>

          {filteredHotels.length > 0 ? (
            <div className="kc-grid-3">
              {filteredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} onSelect={onSelectHotel} />
              ))}
            </div>
          ) : (
            <div className="kc-empty-state">
              <h3 style={{ margin: '0 0 8px', color: 'var(--kc-green-900)' }}>
                No stays found within these filters
              </h3>
              <p style={{ margin: '0 0 16px', color: 'var(--kc-text-secondary)' }}>
                Try increasing your maximum nightly budget or resetting the district filter.
              </p>
              <button
                type="button"
                className="kc-btn kc-btn--primary"
                onClick={() => {
                  setStayType('All')
                  setDistrict('All')
                  setMaxPrice(20000)
                  setQuery('')
                }}
              >
                Show All Hotels
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
