import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX, FiGrid, FiUser, FiMapPin, FiCheck } from 'react-icons/fi'
import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import axios from 'axios'
import i18n, { SUPPORTED_LANGS, setStoredLanguage, getStoredLanguage } from '../i18n'
import { TOOLS } from '../tools'
import './AppLayout.css'

function ProfileMenu({ user, onUserUpdate, onClose }) {
  const { t } = useTranslation()
  const [name, setName] = useState(user?.name || '')
  const [location, setLocation] = useState(user?.location || '')
  const [saving, setSaving] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const onClick = (e) => { if (ref.current && !ref.current.contains(e.target)) onClose() }
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const save = async (e) => {
    e.preventDefault()
    const next = { ...user, name: name.trim() || 'Farmer', location: location.trim() || user?.location }
    setSaving(true)
    try {
      if (user?.id) {
        const params = new URLSearchParams({ name: next.name, location: next.location })
        const { data } = await axios.put(`/api/auth/user/${user.id}?${params}`)
        Object.assign(next, data, { language: user.language })
      }
    } catch { /* keep the local change even if the server is unreachable */ }
    onUserUpdate?.(next)
    setSaving(false)
    onClose()
  }

  return (
    <motion.form
      ref={ref}
      className="profile-menu"
      onSubmit={save}
      initial={{ opacity: 0, y: -6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.98 }}
      transition={{ duration: 0.15 }}
    >
      <p className="profile-menu-title">{t('profile.title', 'Your farm profile')}</p>
      <p className="profile-menu-hint">{t('profile.hint', 'No account needed. This is saved in this browser.')}</p>
      <label className="form-label" htmlFor="profile-name">{t('profile.name', 'Name')}</label>
      <input id="profile-name" className="form-input" value={name} onChange={(e) => setName(e.target.value)} maxLength={200} />
      <label className="form-label" htmlFor="profile-location" style={{ marginTop: 'var(--space-3)' }}>{t('profile.location', 'Location (district or state)')}</label>
      <input id="profile-location" className="form-input" value={location} onChange={(e) => setLocation(e.target.value)} maxLength={200} placeholder="e.g. Guntur" />
      <button type="submit" className="btn btn-primary btn-block" disabled={saving} style={{ marginTop: 'var(--space-4)' }}>
        <FiCheck size={16} /> {saving ? t('profile.saving', 'Saving...') : t('profile.save', 'Save')}
      </button>
    </motion.form>
  )
}

function AppLayout({ children, user, onUserUpdate }) {
  const { t } = useTranslation()
  const location = useLocation()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const currentLang = i18n.language || user?.language || getStoredLanguage() || 'en'

  useEffect(() => { setMobileMenuOpen(false) }, [location.pathname])

  const handleLanguageChange = async (lang) => {
    setStoredLanguage(lang)
    i18n.changeLanguage(lang)
    if (user?.id && onUserUpdate) {
      try {
        const { data } = await axios.put(`/api/auth/user/${user.id}?language=${lang}`)
        onUserUpdate({ ...data, language: lang })
        return
      } catch { /* ignore */ }
    }
    onUserUpdate?.({ ...user, language: lang })
  }

  const initials = (user?.name || 'F').trim().charAt(0).toUpperCase()

  const langSelect = (className) => (
    <select
      className={className}
      value={currentLang}
      onChange={(e) => handleLanguageChange(e.target.value)}
      aria-label={t('common.language')}
    >
      {SUPPORTED_LANGS.map((l) => (
        <option key={l.code} value={l.code}>{l.label}</option>
      ))}
    </select>
  )

  return (
    <div className="app-layout">
      <header className="app-nav">
        <div className="nav-container">
          <Link to="/dashboard" className="nav-brand">
            <span className="brand-icon" aria-hidden="true">🌾</span>
            <span className="brand-text">{t('brand')}</span>
          </Link>

          <div className="nav-actions">
            <div className="lang-selector">{langSelect('lang-select')}</div>
            <div className="profile-wrap">
              <button
                type="button"
                className="profile-chip"
                onClick={() => setProfileOpen((o) => !o)}
                aria-expanded={profileOpen}
                aria-label={t('profile.title', 'Your farm profile')}
              >
                <span className="avatar">{initials}</span>
                <span className="profile-text">
                  <span className="profile-name">{user?.name || 'Farmer'}</span>
                  <span className="profile-loc"><FiMapPin size={11} /> {user?.location || '—'}</span>
                </span>
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <ProfileMenu user={user} onUserUpdate={onUserUpdate} onClose={() => setProfileOpen(false)} />
                )}
              </AnimatePresence>
            </div>
          </div>

          <button
            className="nav-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>

        <nav className="tool-bar" aria-label="Tools">
          <div className="tool-bar-inner">
            <NavLink to="/dashboard" end className={({ isActive }) => `tool-tab ${isActive ? 'active' : ''}`}>
              <FiGrid size={15} /> {t('common.dashboard')}
            </NavLink>
            {TOOLS.map(({ path, icon: Icon, titleKey }) => (
              <NavLink key={path} to={path} className={({ isActive }) => `tool-tab ${isActive ? 'active' : ''}`}>
                <Icon size={15} /> {t(titleKey)}
              </NavLink>
            ))}
          </div>
        </nav>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="nav-mobile"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="nav-mobile-inner">
                <NavLink to="/dashboard" end className={({ isActive }) => `nav-mobile-link ${isActive ? 'active' : ''}`}>
                  <FiGrid size={18} /> {t('common.dashboard')}
                </NavLink>
                {TOOLS.map(({ path, icon: Icon, titleKey }) => (
                  <NavLink key={path} to={path} className={({ isActive }) => `nav-mobile-link ${isActive ? 'active' : ''}`}>
                    <Icon size={18} /> {t(titleKey)}
                  </NavLink>
                ))}
                <div className="lang-selector-mobile">
                  <span className="lang-label">{t('common.languageLabel')}</span>
                  {langSelect('lang-select-mobile')}
                </div>
                <button
                  type="button"
                  className="nav-mobile-link"
                  onClick={() => { setMobileMenuOpen(false); setProfileOpen(true) }}
                >
                  <FiUser size={18} /> {t('profile.edit', 'Edit profile')}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="app-main">
        {children}
      </main>

      <footer className="app-footer">
        <div className="container">
          <span>🌾 {t('brand')}</span>
          <span className="app-footer-sep">·</span>
          <Link to="/about">{t('nav.about')}</Link>
        </div>
      </footer>
    </div>
  )
}

export default AppLayout
