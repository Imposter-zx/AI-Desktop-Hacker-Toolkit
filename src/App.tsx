import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import WebScanner from './pages/WebScanner'
import OsintModule from './pages/OsintModule'
import ReconEngine from './pages/ReconEngine'
import BugBounty from './pages/BugBounty'
import PayloadLibrary from './pages/PayloadLibrary'
import ScanHistory from './pages/ScanHistory'
import Settings from './pages/Settings'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard"       element={<Dashboard />} />
          <Route path="scanner"         element={<WebScanner />} />
          <Route path="osint"           element={<OsintModule />} />
          <Route path="recon"           element={<ReconEngine />} />
          <Route path="bugbounty"       element={<BugBounty />} />
          <Route path="payloads"        element={<PayloadLibrary />} />
          <Route path="history"         element={<ScanHistory />} />
          <Route path="settings"        element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
