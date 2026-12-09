import { MountainLogoIcon } from './Icons'
import './Footer.css'

export default function Footer({ onNavigate }) {
  return (
    <footer className="kc-footer">
      <div className="kc-container">
        <div className="kc-footer__grid">
          <div>
            <div className="kc-footer__brand">
              <MountainLogoIcon size={30} />
              <span className="kc-footer__brand-name">Kashmir Connect</span>
            </div>
            <p className="kc-footer__desc">
              A tourism discovery platform showcasing the lush green valleys, pine
              forests, serene lakes, and hospitality of Azad Kashmir, Pakistan.
            </p>
          </div>

          <div>
            <h3 className="kc-footer__heading">Explore</h3>
            <ul className="kc-footer__list">
              <li>
                <button type="button" className="kc-footer__link" onClick={() => onNavigate('home')}>
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="kc-footer__link"
                  onClick={() => onNavigate('destinations')}
                >
                  Destinations
                </button>
              </li>
              <li>
                <button type="button" className="kc-footer__link" onClick={() => onNavigate('hotels')}>
                  Hotels &amp; Stays
                </button>
              </li>
              <li>
                <button type="button" className="kc-footer__link" onClick={() => onNavigate('map')}>
                  Explore Map
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="kc-footer__heading">Top Regions</h3>
            <ul className="kc-footer__list">
              <li className="kc-footer__text">Neelum Valley</li>
              <li className="kc-footer__text">Muzaffarabad</li>
              <li className="kc-footer__text">Rawalakot &amp; Banjosa</li>
              <li className="kc-footer__text">Bagh &amp; Toli Pir</li>
            </ul>
          </div>

          <div>
            <h3 className="kc-footer__heading">Account</h3>
            <ul className="kc-footer__list">
              <li>
                <button type="button" className="kc-footer__link" onClick={() => onNavigate('login')}>
                  Traveler Login
                </button>
              </li>
              <li>
                <button type="button" className="kc-footer__link" onClick={() => onNavigate('signup')}>
                  Create Account
                </button>
              </li>
              <li className="kc-footer__text">Final Year Project (BS)</li>
            </ul>
          </div>
        </div>

        <div className="kc-footer__bottom">
          <span>&copy; {new Date().getFullYear()} Kashmir Connect — Azad Kashmir Tourism Discovery.</span>
          <span>Built with React &amp; Vite</span>
        </div>
      </div>
    </footer>
  )
}
