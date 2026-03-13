import { useState } from 'react'
import { Target, Activity, MonitorPlay, AlertTriangle, Bug } from 'lucide-react'
import ScanProgress from '../components/ScanProgress'

const STAGES = [
  { id: 'sub', label: '1. Subdomain Enumeration' },
  { id: 'scr', label: '2. Screenshot Capture' },
  { id: 'prt', label: '3. Port Scanning' },
  { id: 'dir', label: '4. Directory Brute-force' },
  { id: 'vul', label: '5. Vulnerability Checks' },
]

export default function ReconEngine() {
  const [target, setTarget] = useState('')
  const [running, setRunning] = useState(false)
  const [progress, setProgress] = useState(0)

  // Mock function to simulate recon steps
  const startRecon = () => {
    if(!target) return
    setRunning(true)
    setProgress(0)

    let p = 0
    const int = setInterval(() => {
      p += 2
      setProgress(p)
      if (p >= 100) {
        clearInterval(int)
        setRunning(false)
      }
    }, 200)
  }

  const getPhaseStatus = (phaseIdx: number) => {
    const threshold = phaseIdx * 20
    const nextLimit = (phaseIdx + 1) * 20
    if (progress >= nextLimit) return 'done'
    if (progress > threshold) return 'active'
    return 'waiting'
  }

  const getPhaseProgress = (phaseIdx: number) => {
    const threshold = phaseIdx * 20
    const nextLimit = (phaseIdx + 1) * 20
    if (progress >= nextLimit) return 100
    if (progress <= threshold) return 0
    return Math.floor(((progress - threshold) / 20) * 100)
  }

  return (
    <div className="p-6 max-w-6xl mx-auto flex flex-col h-full gap-6">
      
      {/* Header Panel */}
      <div className="panel p-6 animate-fade-in-up flex-shrink-0">
        <div className="flex items-center gap-4 mb-2">
          <Activity size={24} style={{ color: 'var(--accent)' }} />
          <h2 className="text-xl font-bold font-mono glow-text">Automated Recon Engine</h2>
        </div>
        <p className="text-sm opacity-70 mb-6">One-click full autonomous reconnaissance. Maps subdomains, captures screenshots, scans ports, and hunts for vulns.</p>
        
        <div className="flex gap-4">
          <div className="target-input-wrap flex-1 max-w-xl">
            <div className="flex items-center pl-4 opacity-50"><Target size={18} /></div>
            <input
              type="text"
              placeholder="Target Domain (e.g. hacker101.com)"
              value={target}
              onChange={e => setTarget(e.target.value)}
              className="target-input"
              disabled={running}
            />
          </div>
          <button onClick={startRecon} disabled={running} className="btn-primary w-40 justify-center text-base py-3">
            {running ? <Activity className="animate-pulse" size={18} /> : 'LAUNCH RECON'}
          </button>
        </div>
      </div>

      <div className="flex flex-1 gap-6 overflow-hidden">
        {/* Left: Progress sequence */}
        <div className="w-80 panel p-5 overflow-y-auto flex-shrink-0">
          <h3 className="text-sm font-bold font-mono mb-5 border-b pb-2" style={{ borderColor: 'var(--border)' }}>// Execution Pipeline</h3>
          <ScanProgress phases={STAGES.map((s, i) => ({
            label: s.label,
            status: getPhaseStatus(i),
            progress: getPhaseProgress(i)
          }))} />
        </div>

        {/* Right: Real-time results area */}
        <div className="flex-1 panel bg-[#04070f] overflow-y-auto p-6 relative">
          
          {!running && progress === 0 && (
             <div className="absolute inset-0 flex flex-col items-center justify-center opacity-30">
               <Target size={64} className="mb-4" />
               <p className="font-mono text-lg tracking-widest uppercase">Waiting for Target</p>
             </div>
          )}

          {/* Screenshot Gallery Preview (Mock) */}
          {(progress > 30) && (
            <div className="animate-fade-in-up mb-8">
              <h3 className="text-sm font-bold font-mono mb-4 flex items-center gap-2"><MonitorPlay size={16} style={{ color:'var(--info)' }}/> Acquired Targets (Screenshots)</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[1,2,3].map(i => (
                  <div key={i} className="screenshot-card">
                    <div className="h-32 bg-gray-900 border-b flex items-center justify-center" style={{ borderColor: 'var(--border)' }}>
                      <MonitorPlay size={24} className="opacity-20" />
                    </div>
                    <div className="p-2 bg-[var(--bg-card)]">
                      <div className="text-xs font-mono truncate">target-{i}.example.com</div>
                      <div className="text-[10px] text-emerald-400">200 OK — Apache 2.4</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quick Find Preview (Mock) */}
          {(progress > 80) && (
            <div className="animate-fade-in-up">
              <h3 className="text-sm font-bold font-mono mb-4 flex items-center gap-2"><AlertTriangle size={16} style={{ color:'var(--critical)' }}/> Important Findings</h3>
              <div className="card p-4 border-l-4 border-l-[var(--critical)] mb-3 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1"><span className="badge badge-critical">Critical</span> <span className="font-bold text-sm">Git Repository Exposed</span></div>
                  <div className="text-xs opacity-70">Discovered /.git/config on sub.example.com</div>
                </div>
                <button className="btn-ghost text-xs"><Bug size={14}/> Report</button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
