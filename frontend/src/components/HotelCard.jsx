import { MapPinIcon, StarIcon } from './Icons'
import './Cards.css'

export default function HotelCard({ hotel, onSelect }) {
  return (
    <article className="kc-card">
      <div className="kc-card__media">
        <img
          src={hotel.image}
          alt={hotel.name}
          className="kc-card__img"
          loading="lazy"
        />
        <span className="kc-card__badge-top">{hotel.type}</span>
        <span className="kc-card__rating-top">
          <StarIcon size={13} />
          {hotel.rating.toFixed(1)}
        </span>
      </div>

      <div className="kc-card__body">
        <div className="kc-card__meta-row">
          <span className="kc-card__location">
            <MapPinIcon size={14} />
            {hotel.location}
          </span>
          <span>{hotel.reviews} reviews</span>
        </div>

        <h3 className="kc-card__title">{hotel.name}</h3>
        <p className="kc-card__desc">{hotel.summary}</p>

        <div className="kc-card__chips">
          {hotel.amenities.slice(0, 3).map((amenity) => (
            <span key={amenity} className="kc-chip">
              {amenity}
            </span>
          ))}
        </div>

        <div className="kc-card__footer">
          <div className="kc-card__price">
            <span className="kc-card__price-value">PKR {hotel.pricePerNight.toLocaleString()}</span>
            <span className="kc-card__price-unit">per night</span>
          </div>
          <button
            type="button"
            className="kc-btn kc-btn--primary kc-btn--sm"
            onClick={() => onSelect(hotel)}
          >
            View Stay
          </button>
        </div>
      </div>
    </article>
  )
}
