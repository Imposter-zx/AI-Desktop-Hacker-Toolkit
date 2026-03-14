import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Globe, Search, Radar, Bug, Flame, AlertTriangle, CheckCircle, Clock, TrendingUp } from 'lucide-react'
import { getStats } from '../lib/api'

export default function Dashboard() {
  const nav = useNavigate()
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getStats().then(data => {
      setStats(data)
      setLoading(false)
    })
  }, [])

  if (loading || !stats) {
    return (
      <div className="flex items-center justify-center h-full">
        <Radar className="animate-spin opacity-20" size={64} />
      </div>
    )
  }

  const GRID_STATS = [
    { label: 'Total Scans',    value: stats.total_scans,     sub: 'Lifetime',     icon: Globe,         color: 'var(--accent)' },
    { label: 'Vulns Found',    value: stats.total_findings,  sub: `${stats.critical_findings} critical`,  icon: AlertTriangle, color: 'var(--critical)' },
    { label: 'Network Assets', value: stats.total_targets,   sub: 'Discovered',   icon: Search,        color: 'var(--info)' },
    { label: 'Active Intel',   value: 'v1.2',                sub: 'System Status',icon: Bug,           color: 'var(--medium)' },
  ]

  const QUICK_ACTIONS = [
    { label: 'Web Scanner',  icon: Globe,  to: '/scanner',  hint: 'Analyze headers, SSL, ports' },
    { label: 'OSINT Lookup', icon: Search, to: '/osint',    hint: 'DNS, WHOIS, subdomains' },
    { label: 'Recon Engine', icon: Radar,  to: '/recon',    hint: 'Full one-click recon' },
    { label: 'Payloads',     icon: Flame,  to: '/payloads', hint: 'XSS, SQLi, LFI lists' },
  ]

  return (
    <div className="p-6 space-y-6 max-w-6xl mx-auto">

      {/* Header */}
      <div className="animate-fade-in-up">
        <h1 className="text-2xl font-bold font-mono glow-text mb-1">~/dashboard</h1>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Welcome back. {new Date().toLocaleDateString('en-GB', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {GRID_STATS.map((s, i) => {
          const Icon = s.icon
          return (
            <div key={s.label} className="stat-card animate-fade-in-up" style={{ animationDelay: `${i * 60}ms` }}>
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 rounded-lg" style={{ background: `${s.color}15` }}>
                  <Icon size={16} style={{ color: s.color }} />
                </div>
                <TrendingUp size={12} style={{ color: 'var(--text-muted)', marginTop: 4 }} />
              </div>
              <div className="stat-number" style={{ color: s.color }}>{s.value}</div>
              <div className="text-xs font-semibold mt-1" style={{ color: 'var(--text-primary)' }}>{s.label}</div>
              <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{s.sub}</div>
            </div>
          )
        })}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Quick Actions */}
        <div className="panel p-5">
          <h2 className="text-sm font-bold font-mono mb-4" style={{ color: 'var(--accent)' }}>// Quick Launch</h2>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_ACTIONS.map(a => {
              const Icon = a.icon
              return (
                <button
                  key={a.label}
                  onClick={() => nav(a.to)}
                  className="flex flex-col items-center gap-2 p-4 rounded-lg text-center transition-all hover:scale-105"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--border-hover)')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}
                >
                  <Icon size={20} style={{ color: 'var(--accent)' }} />
                  <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{a.label}</span>
                  <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{a.hint}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Recent Scans */}
        <div className="panel p-5 lg:col-span-2">
          <h2 className="text-sm font-bold font-mono mb-4" style={{ color: 'var(--accent)' }}>// Recent Activity</h2>
          <div className="space-y-2">
            {stats.recent_scans.map((s: any, i: number) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors animate-fade-in-up"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', animationDelay: `${i * 50}ms` }}
                onClick={() => nav('/history')}
              >
                <CheckCircle size={14} style={{ color: 'var(--accent)', flexShrink: 0 }} />
                <div className="flex-1 min-w-0">
                  <div className="font-mono text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>
                    {s.target}
                  </div>
                  <div className="text-xs text-uppercase" style={{ color: 'var(--text-muted)' }}>{s.type} — {s.status}</div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <div className="flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <Clock size={11} />
                    <span className="text-xs">{new Date(s.time).toLocaleTimeString()}</span>
                  </div>
                </div>
              </div>
            ))}
            {stats.recent_scans.length === 0 && <div className="text-xs opacity-30 text-center py-8 font-mono">No recent activity detected.</div>}
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="p-4 rounded-lg" style={{ background: 'rgba(255,193,7,0.05)', border: '1px solid rgba(255,193,7,0.2)' }}>
        <p className="text-xs font-mono" style={{ color: 'var(--medium)' }}>
          ⚠ ETHICAL USE NOTICE: This tool is for authorized penetration testing and security research only. 
          Scanning systems without explicit permission is illegal. Ensure you have written authorization before any scan.
        </p>
      </div>
    </div>
  )
}
