import { useState } from 'react'
import { ArrowRightIcon, CompassIcon, MapPinIcon } from '../components/Icons'
import { DESTINATIONS } from '../data/destinations'
import { HOTELS } from '../data/hotels'
import './Pages.css'

export default function ExploreMapPage({ onNavigate }) {
  const [selectedDistrict, setSelectedDistrict] = useState('All')
  const [activePinId, setActivePinId] = useState(DESTINATIONS[0].id)

  const districts = ['All', 'Neelum Valley', 'Muzaffarabad', 'Bagh', 'Poonch', 'Hattian Bala']

  const visiblePins =
    selectedDistrict === 'All'
      ? DESTINATIONS
      : DESTINATIONS.filter((d) => d.district === selectedDistrict)

  const activeSpot =
    visiblePins.find((d) => d.id === activePinId) || visiblePins[0] || DESTINATIONS[0]

  const nearbyHotels = HOTELS.filter((h) => h.district === activeSpot.district)

  return (
    <div>
      <section className="kc-page-header">
        <div className="kc-container">
          <span className="kc-page-header__eyebrow">Interactive Prototype Map</span>
          <h1 className="kc-page-header__title">Explore Azad Kashmir by Region</h1>
          <p className="kc-page-header__desc">
            Click any lush green hotspot pin on the interactive district map to inspect
            summer highlights, travel windows, and nearby stays.
          </p>
        </div>
      </section>

      <section className="kc-section">
        <div className="kc-container">
          <div className="kc-filter-bar">
            <div className="kc-filter-pills" role="group" aria-label="Filter map by district">
              {districts.map((dist) => (
                <button
                  key={dist}
                  type="button"
                  className={`kc-pill ${selectedDistrict === dist ? 'kc-pill--active' : ''}`}
                  onClick={() => {
                    setSelectedDistrict(dist)
                    const nextList =
                      dist === 'All'
                        ? DESTINATIONS
                        : DESTINATIONS.filter((d) => d.district === dist)
                    if (nextList.length > 0) setActivePinId(nextList[0].id)
                  }}
                >
                  {dist}
                </button>
              ))}
            </div>
            <span className="kc-badge">
              <CompassIcon size={14} />
              {visiblePins.length} Locations Plotted
            </span>
          </div>

          <div className="kc-map-layout">
            <div className="kc-map-canvas-card">
              <div className="kc-map-canvas-header">
                <div>
                  <h2 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--kc-green-900)' }}>
                    Azad Kashmir Summer Discovery Map
                  </h2>
                  <p style={{ margin: '2px 0 0', fontSize: '0.86rem', color: 'var(--kc-text-muted)' }}>
                    Select a green marker to view valley details and nearby accommodations
                  </p>
                </div>
                <span className="kc-chip">Neelum &amp; Jhelum Rivers</span>
              </div>

              <div className="kc-map-svg-wrap">
                <svg
                  viewBox="0 0 640 540"
                  className="kc-map-svg"
                  role="img"
                  aria-label="Interactive prototype map of Azad Kashmir tourist spots"
                >
                  <defs>
                    <linearGradient id="kcTerrain" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ecfdf5" />
                      <stop offset="55%" stopColor="#dcfce7" />
                      <stop offset="100%" stopColor="#bbf7d0" />
                    </linearGradient>
                  </defs>

                  <rect width="640" height="540" fill="url(#kcTerrain)" />

                  {/* Subtle topographic contour rings */}
                  <ellipse cx="380" cy="140" rx="220" ry="120" fill="none" stroke="#86efac" strokeWidth="1" strokeDasharray="5 5" />
                  <ellipse cx="290" cy="320" rx="230" ry="150" fill="none" stroke="#86efac" strokeWidth="1" strokeDasharray="5 5" />
                  <ellipse cx="260" cy="430" rx="180" ry="90" fill="none" stroke="#86efac" strokeWidth="1" strokeDasharray="5 5" />

                  {/* Stylized Azad Kashmir Green Valley Silhouette */}
                  <path
                    d="M275 45 L395 40 L525 85 L565 155 L485 215 L405 235 L390 295 L345 365 L320 465 L230 495 L165 445 L160 355 L110 275 L135 205 L195 160 L225 95 Z"
                    fill="#ffffff"
                    fillOpacity="0.78"
                    stroke="#16a34a"
                    strokeWidth="2.5"
                  />

                  {/* Stylized Neelum & Jhelum Turquoise Rivers */}
                  <path
                    d="M525 98 C455 112, 395 150, 325 182 C260 212, 198 228, 165 256 C140 278, 148 312, 185 335"
                    fill="none"
                    stroke="#0ea5e9"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeOpacity="0.55"
                  />
                  <path
                    d="M295 275 C270 325, 248 380, 222 455"
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeOpacity="0.45"
                  />

                  {/* District Labels */}
                  <text x="365" y="88" fill="#14532d" fontSize="13" fontWeight="700" opacity="0.72">
                    NEELUM VALLEY
                  </text>
                  <text x="150" y="232" fill="#14532d" fontSize="12" fontWeight="700" opacity="0.72">
                    MUZAFFARABAD
                  </text>
                  <text x="275" y="295" fill="#14532d" fontSize="12" fontWeight="700" opacity="0.72">
                    HATTIAN BALA
                  </text>
                  <text x="215" y="370" fill="#14532d" fontSize="12" fontWeight="700" opacity="0.72">
                    BAGH
                  </text>
                  <text x="200" y="458" fill="#14532d" fontSize="12" fontWeight="700" opacity="0.72">
                    POONCH / RAWALAKOT
                  </text>

                  {/* Interactive Destination Pins */}
                  {visiblePins.map((spot, index) => {
                    const isSelected = spot.id === activeSpot.id
                    const labelText = spot.name.length > 16 ? spot.name.split(' ')[0] + ' ' + spot.name.split(' ')[1] : spot.name
                    const pillWidth = labelText.length * 7 + 18
                    const placeLeft = spot.coords.x > 340 || index % 2 === 1 && spot.coords.x > 250
                    const rectX = placeLeft ? -(pillWidth + 14) : 14
                    const textX = placeLeft ? -(pillWidth + 6) : 23

                    return (
                      <g
                        key={spot.id}
                        className="kc-map-pin"
                        transform={`translate(${spot.coords.x}, ${spot.coords.y})`}
                        onClick={() => setActivePinId(spot.id)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Select ${spot.name}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault()
                            setActivePinId(spot.id)
                          }
                        }}
                      >
                        {isSelected && (
                          <circle r="22" fill="#16a34a" fillOpacity="0.22" />
                        )}
                        <circle
                          r={isSelected ? 12 : 9}
                          fill={isSelected ? '#14532d' : '#16a34a'}
                          stroke="#ffffff"
                          strokeWidth="3"
                        />
                        <rect
                          x={rectX}
                          y="-13"
                          width={pillWidth}
                          height="24"
                          rx="12"
                          fill={isSelected ? '#14532d' : '#ffffff'}
                          stroke="#16a34a"
                          strokeWidth="1.2"
                        />
                        <text
                          x={textX}
                          y="3"
                          fill={isSelected ? '#ffffff' : '#0f172a'}
                          fontSize="11.5"
                          fontWeight="700"
                        >
                          {labelText}
                        </text>
                      </g>
                    )
                  })}
                </svg>
              </div>

              <div className="kc-map-list">
                {visiblePins.map((spot) => (
                  <button
                    key={spot.id}
                    type="button"
                    className={`kc-pill ${spot.id === activeSpot.id ? 'kc-pill--active' : ''}`}
                    onClick={() => setActivePinId(spot.id)}
                  >
                    {spot.name}
                  </button>
                ))}
              </div>
            </div>

            <aside className="kc-map-sidebar">
              <img
                src={activeSpot.image}
                alt={activeSpot.name}
                className="kc-map-sidebar__img"
              />
              <div className="kc-map-sidebar__body">
                <span className="kc-badge">{activeSpot.category}</span>
                <h2 className="kc-map-sidebar__title">{activeSpot.name}</h2>
                <div className="kc-map-sidebar__meta">
                  <MapPinIcon size={16} />
                  <span>
                    {activeSpot.district} &bull; {activeSpot.elevation}
                  </span>
                </div>
                <p className="kc-map-sidebar__desc">{activeSpot.fullDescription}</p>

                <div className="kc-card__chips">
                  {activeSpot.highlights.map((item) => (
                    <span key={item} className="kc-chip">
                      {item}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    padding: '14px',
                    borderRadius: '12px',
                    background: 'var(--kc-green-50)',
                    border: '1px solid var(--kc-green-100)',
                    marginBottom: '18px',
                  }}
                >
                  <strong style={{ display: 'block', fontSize: '0.86rem', color: 'var(--kc-green-900)', marginBottom: '6px' }}>
                    Nearby Stays in {activeSpot.district} ({nearbyHotels.length})
                  </strong>
                  {nearbyHotels.length > 0 ? (
                    <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.86rem', color: 'var(--kc-text-secondary)' }}>
                      {nearbyHotels.map((hotel) => (
                        <li key={hotel.id}>
                          {hotel.name} — PKR {hotel.pricePerNight.toLocaleString()}/night
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span style={{ fontSize: '0.85rem', color: 'var(--kc-text-secondary)' }}>
                      Browse Muzaffarabad &amp; Neelum stays in the Hotels directory.
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="kc-btn kc-btn--primary"
                    onClick={() => onNavigate('hotels')}
                  >
                    Browse Hotels
                    <ArrowRightIcon size={15} />
                  </button>
                  <button
                    type="button"
                    className="kc-btn kc-btn--secondary"
                    onClick={() => onNavigate('destinations')}
                  >
                    All Destinations
                  </button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}
