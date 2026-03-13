import { Outlet, NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Globe, Search, Radar, Bug,
  Flame, History, Settings, Shield, Wifi, Terminal
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { invoke } from '@tauri-apps/api/core'

const NAV = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/scanner',   icon: Globe,           label: 'Web Scanner' },
  { to: '/osint',     icon: Search,          label: 'OSINT' },
  { to: '/recon',     icon: Radar,           label: 'Recon Engine' },
  { to: '/bugbounty', icon: Bug,             label: 'Bug Bounty' },
  { to: '/payloads',  icon: Flame,           label: 'Payloads' },
  { to: '/history',   icon: History,         label: 'History' },
  { to: '/settings',  icon: Settings,        label: 'Settings' },
]

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  const currentPage = NAV.find(n => location.pathname.startsWith(n.to))?.label ?? 'Dashboard'
  
  useEffect(() => {
    // Only invoke if running in Tauri
    if ((window as any).__TAURI_INTERNALS__) {
      invoke('start_backend').catch(console.error)
    } else {
      console.log('Running in browser: backend sidecar will not be started via Tauri.')
    }
  }, [])

  return (
    <div className="flex h-screen overflow-hidden bg-grid" style={{ background: 'var(--bg-base)' }}>

      {/* ── Sidebar ── */}
      <aside
        className="flex flex-col flex-shrink-0 h-full border-r transition-all duration-300"
        style={{
          width: collapsed ? '64px' : '220px',
          background: 'var(--bg-panel)',
          borderColor: 'var(--border)',
        }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="relative flex-shrink-0">
            <Shield size={22} style={{ color: 'var(--accent)' }} />
            <div className="absolute inset-0 animate-pulse-ring rounded-full" style={{ background: 'var(--accent-glow)' }} />
          </div>
          {!collapsed && (
            <div className="animate-fade-in-up">
              <div className="font-mono text-xs font-bold glow-text leading-tight">AI HACKER</div>
              <div className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>TOOLKIT v1.0</div>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-1">
          {NAV.map(({ to, icon: Icon, label }) => (
            <NavLink key={to} to={to}
              className={({ isActive }) =>
                `nav-item ${isActive ? 'active' : ''} ${collapsed ? 'justify-center' : ''}`
              }
              title={collapsed ? label : undefined}
            >
              <Icon size={16} className="nav-icon flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Collapse toggle + status */}
        <div className="p-3 border-t" style={{ borderColor: 'var(--border)' }}>
          {!collapsed && (
            <div className="flex items-center gap-2 mb-3 px-2">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
              <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>Backend: Online</span>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="btn-ghost w-full justify-center text-xs py-2"
          >
            <Terminal size={14} />
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>

      {/* ── Main area ── */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top bar */}
        <header
          className="flex items-center justify-between px-6 py-3 border-b flex-shrink-0"
          style={{ background: 'var(--bg-panel)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>~/</span>
            <span className="font-mono text-sm font-semibold" style={{ color: 'var(--accent)' }}>
              {currentPage.toLowerCase().replace(' ', '_')}
            </span>
            <span className="animate-blink font-mono" style={{ color: 'var(--accent)' }}>▮</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full" style={{ background: 'rgba(255,193,7,0.1)', border: '1px solid rgba(255,193,7,0.25)' }}>
              <Wifi size={12} style={{ color: 'var(--medium)' }} />
              <span className="font-mono text-xs" style={{ color: 'var(--medium)' }}>Ethical Use Only</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full" style={{ background: 'rgba(0,255,159,0.08)', border: '1px solid rgba(0,255,159,0.2)' }}>
              <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
              <span className="font-mono text-xs glow-text">Ollama: Active</span>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto" style={{ background: 'var(--bg-base)' }}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
