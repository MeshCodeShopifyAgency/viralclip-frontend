import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Studio from './pages/Studio.jsx'
import Result from './pages/Result.jsx'
import History from './pages/History.jsx'
import './index.css'

function NotInstalled() {
  const shop = new URLSearchParams(window.location.search).get('shop')
  if (!shop) return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: 16 }}>
      <div style={{ fontSize: 48 }}>▶</div>
      <h1 style={{ fontSize: 22, fontWeight: 600 }}>ViralClip</h1>
      <p style={{ color: 'var(--text-muted)' }}>Install this app from the Shopify App Store.</p>
    </div>
  )
  // Store shop for API calls
  localStorage.setItem('vc_shop', shop)
  return <Navigate to="/" replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/studio/:productId" element={<Studio />} />
        <Route path="/result" element={<Result />} />
        <Route path="/history" element={<History />} />
        <Route path="/install" element={<NotInstalled />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}
