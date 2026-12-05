import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FiArrowRight, FiGlobe, FiCheckCircle, FiVolume2, FiZap } from 'react-icons/fi'
import i18n, { SUPPORTED_LANGS, setStoredLanguage } from '../i18n'
import { TOOLS } from '../tools'
import './Landing.css'

const LANDING_COPY = {
  '/weather': ['landing.apLiveWeather', 'landing.apLiveWeatherDesc'],
  '/crop-recommendation': ['landing.cropRecommendations', 'landing.cropRecommendationsDesc'],
  '/soil-analysis': ['landing.soilAnalysis', 'landing.soilAnalysisDesc'],
  '/disease-detection': ['landing.diseaseDetection', 'landing.diseaseDetectionDesc'],
  '/market-prices': ['landing.apMandiPrices', 'landing.apMandiPricesDesc'],
}

function FeatureCard({ tool, delay }) {
  const { t } = useTranslation()
  const [titleKey, descKey] = LANDING_COPY[tool.path] || [tool.titleKey, tool.descKey]
  const Icon = tool.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay }}
    >
      <Link to={tool.path} className="lp-feature" style={{ '--tool-color': tool.color, '--tool-bg': tool.bg }}>
        <div className="lp-feature-icon"><Icon size={22} /></div>
        <h3>{t(titleKey)}</h3>
        <p>{t(descKey)}</p>
        <span className="lp-feature-link">{t('landing.tryIt', 'Try it')} <FiArrowRight /></span>
      </Link>
    </motion.div>
  )
}

function Landing() {
  const { t } = useTranslation()
  const currentLang = i18n.language || 'en'

  const handleLanguageChange = (lang) => {
    setStoredLanguage(lang)
    i18n.changeLanguage(lang)
  }

  return (
    <div className="landing">
      <header className="landing-header">
        <div className="container">
          <div className="header-inner">
            <Link to="/" className="logo"><span className="logo-mark">🌾</span> {t('brand')}</Link>
            <nav className="header-nav">
              <select className="lang-select-inline" value={currentLang} onChange={(e) => handleLanguageChange(e.target.value)} aria-label={t('common.language')}>
                {SUPPORTED_LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
              </select>
              <Link to="/about" className="btn btn-ghost hide-sm">{t('nav.about')}</Link>
              <Link to="/dashboard" className="btn btn-primary">{t('nav.openApp', 'Open App')}</Link>
            </nav>
          </div>
        </div>
      </header>

      <section className="lp-hero">
        <div className="container lp-hero-grid">
          <motion.div
            className="lp-hero-content"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="lp-eyebrow"><FiZap size={14} /> {t('landing.eyebrow', 'Free · No sign-up · 7 languages')}</span>
            <h1 className="lp-title">{t('landing.title')}</h1>
            <p className="lp-subtitle">{t('landing.subtitle')}</p>
            <div className="lp-actions">
              <Link to="/dashboard" className="btn btn-primary btn-lg">
                {t('landing.openDashboard', 'Open Dashboard')} <FiArrowRight />
              </Link>
              <Link to="/disease-detection" className="btn btn-secondary btn-lg">{t('landing.diseaseDetection')}</Link>
            </div>
            <ul className="lp-checks">
              <li><FiCheckCircle /> {t('landing.checkNoLogin', 'Start instantly, no login')}</li>
              <li><FiVolume2 /> {t('landing.checkVoice', 'Listen to advice aloud')}</li>
              <li><FiGlobe /> {t('landing.multilingual')}</li>
            </ul>
          </motion.div>

          <motion.div
            className="lp-hero-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            aria-hidden="true"
          >
            <div className="lp-photo" />
            <div className="lp-float lp-float-1">
              <span className="lp-float-icon">⛅</span>
              <div><strong>29°C</strong><small>Guntur · 62% humidity</small></div>
            </div>
            <div className="lp-float lp-float-2">
              <span className="lp-float-icon">🌶️</span>
              <div><strong>Chilli ↑ 4%</strong><small>Mandi price trend</small></div>
            </div>
            <div className="lp-float lp-float-3">
              <span className="lp-float-icon">🍃</span>
              <div><strong>Healthy leaf</strong><small>AI scan · 96%</small></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="lp-section">
        <div className="container">
          <motion.div className="lp-section-head" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2>{t('landing.everythingYouNeed')}</h2>
            <p>{t('landing.featuresSub', 'Six tools that work together, from soil to sale.')}</p>
          </motion.div>
          <div className="lp-features">
            {TOOLS.map((tool, i) => <FeatureCard key={tool.path} tool={tool} delay={i * 0.05} />)}
          </div>
        </div>
      </section>

      <section className="lp-section">
        <div className="container">
          <motion.div className="lp-cta" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div>
              <h2>{t('landing.ctaTitle')}</h2>
              <p>{t('landing.ctaSubtitle')}</p>
            </div>
            <Link to="/dashboard" className="btn btn-lg lp-cta-btn">
              {t('landing.openDashboard', 'Open Dashboard')} <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="container">
          <p>{t('landing.copyright')}</p>
        </div>
      </footer>
    </div>
  )
}

export default Landing
