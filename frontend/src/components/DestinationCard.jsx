import { ArrowRightIcon, CalendarIcon, MapPinIcon } from './Icons'
import './Cards.css'

export default function DestinationCard({ destination, onSelect }) {
  return (
    <article className="kc-card">
      <div className="kc-card__media">
        <img
          src={destination.image}
          alt={destination.name}
          className="kc-card__img"
          loading="lazy"
        />
        <span className="kc-card__badge-top">{destination.category}</span>
      </div>

      <div className="kc-card__body">
        <div className="kc-card__meta-row">
          <span className="kc-card__location">
            <MapPinIcon size={14} />
            {destination.district}
          </span>
          <span>{destination.elevation}</span>
        </div>

        <h3 className="kc-card__title">{destination.name}</h3>
        <p className="kc-card__desc">{destination.shortDescription}</p>

        <div className="kc-card__chips">
          {destination.highlights.slice(0, 3).map((item) => (
            <span key={item} className="kc-chip">
              {item}
            </span>
          ))}
        </div>

        <div className="kc-card__footer">
          <span className="kc-card__season">
            <CalendarIcon size={15} />
            {destination.bestSeason}
          </span>
          <button
            type="button"
            className="kc-btn kc-btn--secondary kc-btn--sm"
            onClick={() => onSelect(destination)}
          >
            Explore
            <ArrowRightIcon size={14} />
          </button>
        </div>
      </div>
    </article>
  )
}
