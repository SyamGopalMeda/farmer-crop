import React from 'react'
import ReactDOM from 'react-dom/client'
import axios from 'axios'
import './i18n'
import App from './App'
import './styles/index.css'

// In production, use backend URL; in dev, empty = use Vite proxy
axios.defaults.baseURL = import.meta.env.VITE_API_URL || ''

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
