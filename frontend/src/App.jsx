import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect, useCallback } from 'react'
import axios from 'axios'
import i18n, { getStoredLanguage } from './i18n'
import Landing from './pages/Landing'
import About from './pages/About'
import Dashboard from './pages/Dashboard'
import SoilAnalysis from './pages/SoilAnalysis'
import CropRecommendation from './pages/CropRecommendation'
import Weather from './pages/Weather'
import DiseaseDetection from './pages/DiseaseDetection'
import SoilTypeDetection from './pages/SoilTypeDetection'
import MarketPrices from './pages/MarketPrices'
import AlertDetail from './pages/AlertDetail'
import AlertBanner from './components/AlertBanner'

const USER_KEY = 'user'
const DEFAULT_PROFILE = { id: null, name: 'Farmer', location: 'Andhra Pradesh', language: 'en' }

function readSavedUser() {
    try {
        return JSON.parse(localStorage.getItem(USER_KEY)) || null
    } catch {
        return null
    }
}

/**
 * No login: every visitor gets an anonymous profile created on the backend.
 * Its id is kept in localStorage so soil history and alerts persist per browser.
 */
function useGuestProfile() {
    const [user, setUser] = useState(() => readSavedUser() || { ...DEFAULT_PROFILE, language: getStoredLanguage() })

    const saveUser = useCallback((u) => {
        setUser(u)
        localStorage.setItem(USER_KEY, JSON.stringify(u))
    }, [])

    useEffect(() => {
        let cancelled = false
        const saved = readSavedUser()

        const createGuest = () =>
            axios.post('/api/auth/guest', {
                name: saved?.name || DEFAULT_PROFILE.name,
                location: saved?.location || DEFAULT_PROFILE.location,
                language: getStoredLanguage(),
            })

        const bootstrap = async () => {
            try {
                let data
                if (saved?.id) {
                    try {
                        ({ data } = await axios.get(`/api/auth/user/${saved.id}`))
                    } catch (err) {
                        // Profile gone (e.g. database reset): make a fresh one
                        if (err.response?.status === 404) ({ data } = await createGuest())
                        else throw err
                    }
                } else {
                    ({ data } = await createGuest())
                }
                if (!cancelled) saveUser({ ...data, language: getStoredLanguage() })
            } catch {
                /* Backend unreachable: keep the local profile; features retry on use */
            }
        }
        bootstrap()
        return () => { cancelled = true }
    }, [saveUser])

    useEffect(() => {
        i18n.changeLanguage(getStoredLanguage())
    }, [])

    return [user, saveUser]
}

function App() {
    const [user, saveUser] = useGuestProfile()
    const pageProps = { user, onUserUpdate: saveUser }

    return (
        <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            {user?.id && <AlertBanner user={user} />}

            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/about" element={<About />} />
                <Route path="/dashboard" element={<Dashboard {...pageProps} />} />
                <Route path="/soil-analysis" element={<SoilAnalysis {...pageProps} />} />
                <Route path="/crop-recommendation" element={<CropRecommendation {...pageProps} />} />
                <Route path="/weather" element={<Weather {...pageProps} />} />
                <Route path="/disease-detection" element={<DiseaseDetection {...pageProps} />} />
                <Route path="/soil-detection" element={<SoilTypeDetection {...pageProps} />} />
                <Route path="/market-prices" element={<MarketPrices {...pageProps} />} />
                <Route path="/alert/:id" element={<AlertDetail {...pageProps} />} />

                {/* Old auth URLs now go straight to the app */}
                <Route path="/login" element={<Navigate to="/dashboard" replace />} />
                <Route path="/register" element={<Navigate to="/dashboard" replace />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </Router>
    )
}

export default App
