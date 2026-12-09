import heroValleyImg from '../assets/images/hero-valley.jpg'
import DestinationCard from '../components/DestinationCard'
import HeroSection from '../components/HeroSection'
import HotelCard from '../components/HotelCard'
import {
  ArrowRightIcon,
  CompassIcon,
  MapPinIcon,
  SunIcon,
  TreePineIcon,
  WavesIcon,
} from '../components/Icons'
import SectionHeader from '../components/SectionHeader'
import { DESTINATIONS } from '../data/destinations'
import { HOTELS } from '../data/hotels'
import './Pages.css'

const SUMMER_HIGHLIGHTS = [
  {
    icon: TreePineIcon,
    title: 'Lush Pine & Deodar Forests',
    description:
      'Wander through fragrant evergreen trails in Banjosa, Arang Kel, and Dunga Gali-style ridgelines.',
  },
  {
    icon: WavesIcon,
    title: 'Crystal Rivers & Lakes',
    description:
      'Relax beside the turquoise Neelum River, Banjosa Lake, and vibrant summer alpine tarns.',
  },
  {
    icon: SunIcon,
    title: 'Pleasant Summer Climate',
    description:
      'Enjoy clear blue skies, fresh green meadows, and cool mountain breezes from May through October.',
  },
  {
    icon: MapPinIcon,
    title: 'Guided Discovery & Stays',
    description:
      'Compare districts on our interactive map and find verified riverside cottages and eco-lodges.',
  },
]

export default function HomePage({
  onNavigate,
  onSearchDestinations,
  onSelectDestination,
  onSelectHotel,
}) {
  const featuredDestinations = DESTINATIONS.slice(0, 6)
  const featuredHotels = HOTELS.slice(0, 3)

  return (
    <div>
      <HeroSection
        heroImage={heroValleyImg}
        onSearchDestinations={onSearchDestinations}
        onNavigate={onNavigate}
      />

      {/* Featured Summer Destinations */}
      <section className="kc-section">
        <div className="kc-container">
          <SectionHeader
            badge="Summer Highlights"
            title="Top Green Destinations in Azad Kashmir"
            subtitle="From the emerald pastures of Arang Kel to the calm waters of Banjosa Lake, explore Pakistan's greenest mountain escapes."
            actionLabel="View All Destinations"
            onAction={() => onNavigate('destinations')}
          />

          <div className="kc-grid-3">
            {featuredDestinations.map((dest) => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                onSelect={onSelectDestination}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Visit Azad Kashmir */}
      <section className="kc-section kc-section--tint">
        <div className="kc-container">
          <SectionHeader
            badge="Why Kashmir Connect"
            title="Designed for Memorable Summer Travel"
            subtitle="Everything you need to discover valleys, lakes, forest ridges, and welcoming local stays in one clean platform."
            centered
          />

          <div className="kc-grid-4">
            {SUMMER_HIGHLIGHTS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="kc-feature-card">
                  <div className="kc-feature-card__icon">
                    <Icon size={22} />
                  </div>
                  <h3 className="kc-feature-card__title">{item.title}</h3>
                  <p className="kc-feature-card__desc">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Hotels & Stays */}
      <section className="kc-section">
        <div className="kc-container">
          <SectionHeader
            badge="Curated Stays"
            title="Riverside Resorts & Forest Cottages"
            subtitle="Handpicked green-setting accommodations across Neelum Valley, Rawalakot, Muzaffarabad, and Bagh."
            actionLabel="Browse All Hotels"
            onAction={() => onNavigate('hotels')}
          />

          <div className="kc-grid-3">
            {featuredHotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} onSelect={onSelectHotel} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Map Teaser */}
      <section className="kc-section" style={{ paddingTop: 0 }}>
        <div className="kc-container">
          <div className="kc-map-cta">
            <div>
              <span className="kc-badge">Interactive Prototype</span>
              <h2 className="kc-map-cta__title">
                Explore Azad Kashmir Districts on Our Interactive Map
              </h2>
              <p className="kc-map-cta__desc">
                Visualize Neelum Valley, Muzaffarabad, Hattian Bala, Bagh, and Poonch
                side by side. Tap destination markers to inspect elevation, summer
                highlights, and nearby stays.
              </p>
              <button
                type="button"
                className="kc-btn kc-btn--secondary kc-btn--lg"
                onClick={() => onNavigate('map')}
              >
                <CompassIcon size={18} />
                Launch Explore Map
                <ArrowRightIcon size={16} />
              </button>
            </div>

            <div className="kc-map-cta__preview" aria-hidden="true">
              <div className="kc-map-cta__pin-row">
                <span>Arang Kel</span>
                <span>Neelum Valley &bull; 2,550 m</span>
              </div>
              <div className="kc-map-cta__pin-row">
                <span>Banjosa Lake</span>
                <span>Poonch &bull; 1,981 m</span>
              </div>
              <div className="kc-map-cta__pin-row">
                <span>Pir Chinasi</span>
                <span>Muzaffarabad &bull; 2,900 m</span>
              </div>
              <div className="kc-map-cta__pin-row">
                <span>Toli Pir Meadow</span>
                <span>Bagh &bull; 2,680 m</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
