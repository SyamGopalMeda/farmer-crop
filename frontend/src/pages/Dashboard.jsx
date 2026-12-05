import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import axios from 'axios'
import { motion } from 'framer-motion'
import AppLayout from '../components/AppLayout'
import { FiMapPin, FiArrowRight, FiDroplet, FiWind, FiCalendar, FiAlertTriangle } from 'react-icons/fi'
import { TOOLS } from '../tools'
import './Dashboard.css'

function greetingKey() {
  const h = new Date().getHours()
  if (h < 12) return ['dashboard.goodMorning', 'Good morning']
  if (h < 17) return ['dashboard.goodAfternoon', 'Good afternoon']
  return ['dashboard.goodEvening', 'Good evening']
}

function WeatherSnapshot({ location }) {
  const { t } = useTranslation()
  const [weather, setWeather] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    if (!location) return
    let cancelled = false
    setStatus('loading')
    axios.post('/api/weather/current', { location })
      .then((res) => { if (!cancelled) { setWeather(res.data); setStatus('ok') } })
      .catch(() => { if (!cancelled) setStatus('error') })
    return () => { cancelled = true }
  }, [location])

  if (status === 'loading') {
    return (
      <div className="weather-snap">
        <div className="skeleton" style={{ height: 44, width: '55%' }} />
        <div className="skeleton" style={{ height: 16, width: '75%', marginTop: 12 }} />
        <div className="skeleton" style={{ height: 16, width: '60%', marginTop: 8 }} />
      </div>
    )
  }

  if (status === 'error' || !weather?.main) {
    return (
      <Link to="/weather" className="weather-snap weather-snap-empty">
        <span>{t('dashboard.weatherUnavailable', 'Weather is loading slowly. Open the weather page.')}</span>
        <FiArrowRight />
      </Link>
    )
  }

  return (
    <Link to="/weather" className="weather-snap">
      <span className="weather-snap-label">{t('dashboard.weatherNow', 'Weather now')}</span>
      <div className="weather-snap-temp">
        {Math.round(weather.main.temp)}<span>°C</span>
      </div>
      <div className="weather-snap-desc">{weather.weather?.[0]?.description || 'Clear'}</div>
      <div className="weather-snap-meta">
        <span><FiDroplet size={13} /> {weather.main.humidity}%</span>
        <span><FiWind size={13} /> {((weather.wind?.speed || 0) * 3.6).toFixed(0)} km/h</span>
      </div>
    </Link>
  )
}

function Dashboard({ user, onUserUpdate }) {
  const { t, i18n } = useTranslation()
  const [alerts, setAlerts] = useState([])
  const [gKey, gDefault] = greetingKey()
  const today = new Date().toLocaleDateString(i18n.language || 'en', { weekday: 'long', day: 'numeric', month: 'long' })

  useEffect(() => {
    if (!user?.id) return
    axios.get(`/api/weather/alerts/user/${user.id}?unread_only=true&limit=3`)
      .then((res) => {
        const data = res.data
        setAlerts(Array.isArray(data) ? data : (data?.alerts || []))
      })
      .catch(() => setAlerts([]))
  }, [user?.id])

  return (
    <AppLayout user={user} onUserUpdate={onUserUpdate}>
      <div className="dashboard">
        <div className="container">
          <motion.section
            className="dash-hero"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <div className="dash-hero-main">
              <span className="dash-date"><FiCalendar size={14} /> {today}</span>
              <h1 className="dash-title">
                {t(gKey, gDefault)}, <span className="display">{user?.name || 'Farmer'}</span> 🌱
              </h1>
              <p className="dash-location"><FiMapPin size={15} /> {user?.location}</p>
              <p className="dash-tip">{t('dashboard.tip')}</p>
              <div className="dash-hero-actions">
                <Link to="/crop-recommendation" className="btn btn-light">
                  {t('dashboard.cropRecommendation')} <FiArrowRight />
                </Link>
                <Link to="/disease-detection" className="btn btn-glass">
                  {t('dashboard.diseaseDetection')}
                </Link>
              </div>
            </div>
            <WeatherSnapshot location={user?.location} />
          </motion.section>

          {alerts.length > 0 && (
            <motion.section
              className="alerts-section"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              <h2 className="dash-heading"><FiAlertTriangle /> {t('dashboard.activeAlerts')}</h2>
              <div className="dash-alerts">
                {alerts.map((alert) => (
                  <Link
                    key={alert.id}
                    to={`/alert/${alert.id}`}
                    className={`dash-alert severity-${alert.severity}`}
                  >
                    <span className="dash-alert-badge">{alert.severity}</span>
                    <h3>{alert.title}</h3>
                    <p>{alert.description}</p>
                  </Link>
                ))}
              </div>
            </motion.section>
          )}

          <section className="tools-section">
            <div className="section-head">
              <h2 className="dash-heading">{t('dashboard.tools')}</h2>
              <p className="section-sub">{t('dashboard.toolsSub', 'Pick a tool to get started. No sign-in needed.')}</p>
            </div>
            <div className="tools-grid">
              {TOOLS.map(({ path, icon: Icon, titleKey, descKey, color, bg }, i) => (
                <motion.div
                  key={path}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Link to={path} className="tool-card" style={{ '--tool-color': color, '--tool-bg': bg }}>
                    <div className="tool-icon"><Icon size={22} /></div>
                    <div className="tool-body">
                      <h3>{t(titleKey)}</h3>
                      <p>{t(descKey)}</p>
                    </div>
                    <FiArrowRight className="tool-arrow" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </AppLayout>
  )
}

export default Dashboard
