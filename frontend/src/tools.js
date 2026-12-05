import { FiDroplet, FiCloudRain, FiMapPin, FiTrendingUp, FiShield, FiSun } from 'react-icons/fi'

/** Every tool in the app, used by the navigation and the dashboard. */
export const TOOLS = [
  { path: '/weather', icon: FiCloudRain, titleKey: 'dashboard.weatherAlerts', descKey: 'dashboard.weatherAlertsDesc', color: '#0284c7', bg: '#e0f2fe' },
  { path: '/crop-recommendation', icon: FiSun, titleKey: 'dashboard.cropRecommendation', descKey: 'dashboard.cropRecommendationDesc', color: '#15803d', bg: '#dcfce7' },
  { path: '/soil-analysis', icon: FiDroplet, titleKey: 'dashboard.soilAnalysis', descKey: 'dashboard.soilAnalysisDesc', color: '#92400e', bg: '#fef3c7' },
  { path: '/disease-detection', icon: FiShield, titleKey: 'dashboard.diseaseDetection', descKey: 'dashboard.diseaseDetectionDesc', color: '#be123c', bg: '#ffe4e6' },
  { path: '/soil-detection', icon: FiMapPin, titleKey: 'dashboard.soilType', descKey: 'dashboard.soilTypeDesc', color: '#7c2d12', bg: '#ffedd5' },
  { path: '/market-prices', icon: FiTrendingUp, titleKey: 'dashboard.marketPrices', descKey: 'dashboard.marketPricesDesc', color: '#6d28d9', bg: '#ede9fe' },
]
