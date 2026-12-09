import { CloseIcon, MapPinIcon } from './Icons'
import './DetailModal.css'

export default function DetailModal({ item, type, onClose, onNavigate }) {
  if (!item) return null

  const isHotel = type === 'hotel'

  return (
    <div
      className="kc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={item.name}
      onClick={onClose}
    >
      <div className="kc-modal" onClick={(e) => e.stopPropagation()}>
        <div className="kc-modal__media">
          <img src={item.image} alt={item.name} className="kc-modal__img" />
          <button
            type="button"
            className="kc-modal__close"
            onClick={onClose}
            aria-label="Close details"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="kc-modal__body">
          <span className="kc-badge">{isHotel ? item.type : item.category}</span>
          <h3 className="kc-modal__title">{item.name}</h3>
          <div className="kc-modal__sub">
            <MapPinIcon size={16} />
            <span>{isHotel ? item.location : `${item.district}, Azad Kashmir`}</span>
          </div>

          <p className="kc-modal__text">
            {isHotel ? item.description : item.fullDescription}
          </p>

          <div className="kc-modal__facts">
            {isHotel ? (
              <>
                <div>
                  <span className="kc-modal__fact-label">Rate</span>
                  <span className="kc-modal__fact-val">
                    PKR {item.pricePerNight.toLocaleString()} / night
                  </span>
                </div>
                <div>
                  <span className="kc-modal__fact-label">Guest Rating</span>
                  <span className="kc-modal__fact-val">
                    {item.rating.toFixed(1)} / 5.0 ({item.reviews} reviews)
                  </span>
                </div>
              </>
            ) : (
              <>
                <div>
                  <span className="kc-modal__fact-label">Best Summer Window</span>
                  <span className="kc-modal__fact-val">{item.bestSeason}</span>
                </div>
                <div>
                  <span className="kc-modal__fact-label">Elevation</span>
                  <span className="kc-modal__fact-val">{item.elevation}</span>
                </div>
              </>
            )}
          </div>

          <div className="kc-card__chips">
            {(isHotel ? item.amenities : item.highlights).map((tag) => (
              <span key={tag} className="kc-chip">
                {tag}
              </span>
            ))}
          </div>

          <div className="kc-modal__actions">
            <button type="button" className="kc-btn kc-btn--ghost" onClick={onClose}>
              Close
            </button>
            {isHotel ? (
              <button
                type="button"
                className="kc-btn kc-btn--primary"
                onClick={() => {
                  onClose()
                  onNavigate('login')
                }}
              >
                Sign in to Book
              </button>
            ) : (
              <button
                type="button"
                className="kc-btn kc-btn--primary"
                onClick={() => {
                  onClose()
                  onNavigate('hotels')
                }}
              >
                Find Nearby Stays
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
