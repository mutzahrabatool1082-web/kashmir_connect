import { useState } from 'react'
import heroValleyImg from '../assets/images/arang-kel.jpg'
import { ShieldCheckIcon } from '../components/Icons'
import './Pages.css'

export default function AuthPage({ mode, onSwitchMode, onNavigate }) {
  const isLogin = mode === 'login'

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [submittedUser, setSubmittedUser] = useState(null)

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: '' }))
    setSubmittedUser(null)
  }

  const validate = () => {
    const nextErrors = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!isLogin && form.fullName.trim().length < 3) {
      nextErrors.fullName = 'Please enter your full name (at least 3 characters).'
    }
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (form.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters long.'
    }
    if (!isLogin && form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = 'Passwords do not match.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    setSubmittedUser({
      action: isLogin ? 'Signed in' : 'Account created',
      name: isLogin ? form.email.split('@')[0] : form.fullName.trim(),
      email: form.email.trim(),
    })
  }

  return (
    <section className="kc-auth-section">
      <div className="kc-container">
        <div className="kc-auth-grid">
          <div className="kc-auth-showcase">
            <img
              src={heroValleyImg}
              alt="Lush green summer meadows of Azad Kashmir"
              className="kc-auth-showcase__img"
            />
            <div className="kc-auth-showcase__overlay" aria-hidden="true" />
            <div className="kc-auth-showcase__copy">
              <span className="kc-badge">
                <ShieldCheckIcon size={14} />
                Traveler Portal
              </span>
              <h1 className="kc-auth-showcase__title">
                Plan Your Green Summer Journey Across Azad Kashmir
              </h1>
              <p className="kc-auth-showcase__text">
                Save favorite valleys, compare lakeside lodges, and build your personal
                itinerary. Frontend validation is active now; backend database sync will be
                connected in the next milestone.
              </p>
            </div>
          </div>

          <div className="kc-auth-card">
            <div className="kc-auth-tabs" role="tablist" aria-label="Authentication mode">
              <button
                type="button"
                role="tab"
                aria-selected={isLogin}
                className={`kc-auth-tab ${isLogin ? 'kc-auth-tab--active' : ''}`}
                onClick={() => {
                  setErrors({})
                  setSubmittedUser(null)
                  onSwitchMode('login')
                }}
              >
                Login
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={!isLogin}
                className={`kc-auth-tab ${!isLogin ? 'kc-auth-tab--active' : ''}`}
                onClick={() => {
                  setErrors({})
                  setSubmittedUser(null)
                  onSwitchMode('signup')
                }}
              >
                Sign Up
              </button>
            </div>

            <h2 style={{ margin: '0 0 6px', fontSize: '1.45rem', color: 'var(--kc-text-primary)' }}>
              {isLogin ? 'Welcome Back, Traveler' : 'Create Your Kashmir Connect Account'}
            </h2>
            <p style={{ margin: '0 0 20px', fontSize: '0.92rem', color: 'var(--kc-text-secondary)' }}>
              {isLogin
                ? 'Sign in with your email and password to access your saved trips.'
                : 'Register for free to explore valleys, hotels, and interactive routes.'}
            </p>

            {submittedUser && (
              <div className="kc-auth-notice" role="status">
                <strong>
                  {submittedUser.action} ({submittedUser.email})!
                </strong>{' '}
                Frontend validation passed cleanly. Database persistence will be wired in the
                backend phase.{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--kc-green-800)',
                    fontWeight: 700,
                    textDecoration: 'underline',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  Return Home
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              {!isLogin && (
                <div className="kc-form-group">
                  <label htmlFor="kc-fullname" className="kc-form-label">
                    Full Name
                  </label>
                  <input
                    id="kc-fullname"
                    type="text"
                    className={`kc-form-input ${errors.fullName ? 'kc-form-input--error' : ''}`}
                    placeholder="e.g., Ayesha Khan"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                  />
                  {errors.fullName && <p className="kc-form-error">{errors.fullName}</p>}
                </div>
              )}

              <div className="kc-form-group">
                <label htmlFor="kc-email" className="kc-form-label">
                  Email Address
                </label>
                <input
                  id="kc-email"
                  type="email"
                  className={`kc-form-input ${errors.email ? 'kc-form-input--error' : ''}`}
                  placeholder="traveler@kashmirconnect.pk"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                />
                {errors.email && <p className="kc-form-error">{errors.email}</p>}
              </div>

              <div className="kc-form-group">
                <label htmlFor="kc-password" className="kc-form-label">
                  Password
                </label>
                <input
                  id="kc-password"
                  type="password"
                  className={`kc-form-input ${errors.password ? 'kc-form-input--error' : ''}`}
                  placeholder="At least 6 characters"
                  value={form.password}
                  onChange={(e) => handleChange('password', e.target.value)}
                />
                {errors.password && <p className="kc-form-error">{errors.password}</p>}
              </div>

              {!isLogin && (
                <div className="kc-form-group">
                  <label htmlFor="kc-confirm" className="kc-form-label">
                    Confirm Password
                  </label>
                  <input
                    id="kc-confirm"
                    type="password"
                    className={`kc-form-input ${
                      errors.confirmPassword ? 'kc-form-input--error' : ''
                    }`}
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={(e) => handleChange('confirmPassword', e.target.value)}
                  />
                  {errors.confirmPassword && (
                    <p className="kc-form-error">{errors.confirmPassword}</p>
                  )}
                </div>
              )}

              <button
                type="submit"
                className="kc-btn kc-btn--primary kc-btn--lg"
                style={{ width: '100%', marginTop: '6px' }}
              >
                {isLogin ? 'Login to Account' : 'Create Free Account'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
