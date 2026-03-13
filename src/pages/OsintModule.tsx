import { useState } from 'react'
import { Search, Globe, Hash, Database, Link as LinkIcon, AlertTriangle } from 'lucide-react'

const TABS = ['Domain & DNS', 'Subdomains', 'Emails & Breaches', 'Graph Visualization']

export default function OsintModule() {
  const [target, setTarget] = useState('')
  const [activeTab, setActiveTab] = useState(0)
  const [searching, setSearching] = useState(false)
  const [hasResults, setHasResults] = useState(false)

  const handleSearch = () => {
    if (!target) return
    setSearching(true)
    setTimeout(() => {
      setSearching(false)
      setHasResults(true)
    }, 2000)
  }

  return (
    <div className="p-6 max-w-6xl mx-auto h-full flex flex-col">
      <div className="panel p-5 animate-fade-in-up mb-6 flex-shrink-0">
        <h2 className="text-lg font-bold font-mono glow-text mb-4">OSINT Intelligence Gathering</h2>
        
        <div className="flex gap-3">
          <div className="target-input-wrap flex-1">
            <div className="flex items-center pl-4 opacity-50"><Search size={18} /></div>
            <input
              type="text"
              placeholder="Enter Domain, Email, Username, or IP Address..."
              value={target}
              onChange={e => setTarget(e.target.value)}
              className="target-input"
              disabled={searching}
            />
          </div>
          <button onClick={handleSearch} disabled={searching} className="btn-primary w-32 justify-center">
            {searching ? <Hash className="animate-spin" size={16} /> : 'Search'}
          </button>
        </div>
      </div>

      <div className="flex-1 panel flex flex-col overflow-hidden animate-fade-in-up" style={{ animationDelay: '100ms' }}>
        <div className="flex border-b" style={{ borderColor: 'var(--border)' }}>
          {TABS.map((t, idx) => (
            <button
              key={t}
              onClick={() => setActiveTab(idx)}
              className={`tab flex-1 py-4 text-center ${activeTab === idx ? 'active' : ''}`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-[#04070f] flex flex-col">
          {!hasResults && !searching && (
            <div className="flex-1 flex flex-col items-center justify-center opacity-40">
              <Search size={48} className="mb-4" />
              <p>Enter a target to launch OSINT analysis</p>
            </div>
          )}

          {searching && (
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="relative mb-6">
                <Globe size={48} style={{ color: 'var(--accent)' }} />
                <div className="absolute inset-0 rounded-full animate-pulse-ring" style={{ border: '2px solid var(--accent)' }} />
              </div>
              <p className="font-mono text-sm glow-text animate-pulse">Querying public databases and registrars...</p>
            </div>
          )}

          {hasResults && !searching && activeTab === 0 && (
            <div className="space-y-6 animate-fade-in-up">
              <div>
                <h3 className="text-sm font-bold font-mono mb-3 flex items-center gap-2" style={{ color: 'var(--accent)' }}><Database size={16}/> DNS Records</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="card p-4">
                    <span className="badge badge-info mb-2">A Record</span>
                    <div className="font-mono text-sm">104.21.43.12 (Cloudflare)</div>
                  </div>
                  <div className="card p-4">
                    <span className="badge badge-info mb-2">MX Record</span>
                    <div className="font-mono text-sm">mail.google.com (Priority 10)</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {hasResults && !searching && activeTab === 1 && (
            <div className="card max-w-2xl mx-auto w-full overflow-hidden animate-fade-in-up">
              <table className="w-full text-left text-sm font-mono">
                <thead>
                  <tr style={{ background: 'var(--bg-hover)', borderBottom: '1px solid var(--border)' }}>
                    <th className="p-3">Subdomain</th><th className="p-3">IP Address</th><th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border)' }}>
                  <tr><td className="p-3">www.example.com</td><td className="p-3">104.21.23.1</td><td className="p-3 text-emerald-400">200 OK</td></tr>
                  <tr><td className="p-3">api.example.com</td><td className="p-3">104.21.23.2</td><td className="p-3 text-red-400">403 Forbidden</td></tr>
                  <tr><td className="p-3">admin.example.com</td><td className="p-3">104.21.23.3</td><td className="p-3 text-amber-400">401 Auth</td></tr>
                </tbody>
              </table>
            </div>
          )}

          {hasResults && !searching && activeTab === 2 && (
            <div className="grid md:grid-cols-2 gap-4 animate-fade-in-up">
              <div className="card p-5 border-l-4 border-l-[#ff3860]">
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle size={16} style={{ color: 'var(--critical)' }}/>
                  <span className="font-bold text-sm">Breach Data Found</span>
                </div>
                <p className="text-sm opacity-80 mb-2">Target email found in 2 public database breaches.</p>
                <div className="flex gap-2"><span className="badge badge-critical">LinkedIn (2012)</span><span className="badge badge-critical">Canva (2019)</span></div>
              </div>
            </div>
          )}

          {hasResults && !searching && activeTab === 3 && (
            <div className="flex-1 graph-container flex items-center justify-center min-h-[400px]">
              <div className="text-center opacity-50">
                <LinkIcon size={32} className="mx-auto mb-3" />
                <p className="font-mono text-sm">Graph Visualization requires `react-force-graph-2d` mounting.</p>
                <p className="text-xs mt-1">Simulated view active.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
