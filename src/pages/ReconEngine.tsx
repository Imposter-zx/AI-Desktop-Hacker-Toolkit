import { useState, useEffect } from 'react'
import { Target, Activity, Radar, Terminal } from 'lucide-react'
import { startRecon, getModules } from '../lib/api'
import { toast } from 'react-hot-toast'

export default function ReconEngine() {
  const [target, setTarget] = useState('')
  const [running, setRunning] = useState(false)
  const [progress, setProgress] = useState(0)
  const [results, setResults] = useState<any>(null)
  const [logs, setLogs] = useState<string[]>([])
  const [availableModules, setAvailableModules] = useState<string[]>([])

  useEffect(() => {
    getModules().then(res => setAvailableModules(res.available))
  }, [])

  const handleLaunch = async () => {
    if (!target) return
    setRunning(true)
    setProgress(10)
    setLogs(['[SYSTEM] Initializing Professional Recon...'])
    
    try {
      const data = await startRecon(target)
      if (data.error) {
        toast.error(data.error)
      } else {
        setResults(data.results)
        setLogs(data.logs || [])
        setProgress(100)
        toast.success('Recon Scan Completed Successfully!')
      }
    } catch (err: any) {
      toast.error('Recon failed: ' + err.message)
    } finally {
      setRunning(false)
    }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto flex flex-col h-full gap-6">
      
      {/* Header Panel */}
      <div className="panel p-6 animate-fade-in-up flex-shrink-0">
        <div className="flex items-center gap-4 mb-2">
          <Activity size={24} style={{ color: 'var(--accent)' }} />
          <h2 className="text-xl font-bold font-mono glow-text">Automated Recon Engine</h2>
        </div>
        <p className="text-sm opacity-70 mb-6 font-mono text-emerald-500/80">Available Modules: {availableModules.join(', ')}</p>
        
        <div className="flex gap-4">
          <div className="target-input-wrap flex-1 max-w-xl">
            <div className="flex items-center pl-4 opacity-50"><Target size={18} /></div>
            <input
              type="text"
              placeholder="Target Domain (e.g. example.com)"
              value={target}
              onChange={e => setTarget(e.target.value)}
              className="target-input"
              disabled={running}
            />
          </div>
          <button onClick={handleLaunch} disabled={running} className="btn-primary w-40 justify-center text-base py-3">
            {running ? <Activity className="animate-spin" size={18} /> : 'LAUNCH RECON'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden flex-1">
        
        {/* Left: Progression & Logs */}
        <div className="panel p-5 overflow-y-auto flex flex-col gap-4">
          <div className="flex items-center justify-between border-b pb-2 mb-2" style={{ borderColor: 'var(--border)' }}>
             <h3 className="text-xs font-bold font-mono flex items-center gap-2"><Terminal size={12}/> Live Activity</h3>
             <span className="text-[10px] font-mono opacity-50">{progress}%</span>
          </div>
          
          <div className="bg-black/40 rounded p-3 font-mono text-[10px] space-y-1 flex-1 overflow-y-auto max-h-[400px]">
            {logs.map((log, i) => (
              <div key={i} className={log.includes('SUCCESS') ? 'text-emerald-400' : log.includes('ERROR') ? 'text-rose-400' : 'text-gray-400'}>
                {log}
              </div>
            ))}
            {logs.length === 0 && <div className="opacity-20">Waiting for activity...</div>}
          </div>
        </div>

        {/* Center/Right: Results Area */}
        <div className="lg:col-span-2 panel bg-[#04070f] overflow-y-auto p-6 relative flex flex-col gap-8">
           {!results && !running && (
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-30">
                <Radar size={64} className="mb-4 animate-pulse" />
                <p className="font-mono text-lg tracking-widest uppercase">Target Passive</p>
              </div>
           )}

           {results && (
              <div className="space-y-8">
                {/* Subdomains section */}
                {results.subdomain && (
                  <div className="animate-fade-in-up">
                    <h3 className="text-sm font-bold font-mono mb-4 flex items-center gap-2 text-blue-400 border-b border-blue-400/20 pb-1">
                      <Target size={16}/> Discovered Assets ({results.subdomain.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                       {results.subdomain.slice(0, 10).map((s: any, i: number) => (
                         <div key={i} className="bg-white/5 p-2 rounded border border-white/10 text-xs font-mono flex justify-between">
                            <span>{s.subdomain}</span>
                            <span className="opacity-50 text-[10px] capitalize">{s.status}</span>
                         </div>
                       ))}
                       {results.subdomain.length > 10 && <div className="text-[10px] opacity-40 italic">and {results.subdomain.length - 10} more...</div>}
                    </div>
                  </div>
                )}

                {/* Ports section */}
                {results.port && (
                  <div className="animate-fade-in-up">
                    <h3 className="text-sm font-bold font-mono mb-4 flex items-center gap-2 text-emerald-400 border-b border-emerald-400/20 pb-1">
                      <Terminal size={16}/> Open Ports ({results.port.length})
                    </h3>
                    <div className="flex flex-wrap gap-2">
                       {results.port.map((p: any, i: number) => (
                         <div key={i} className="bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 text-[10px] font-mono text-emerald-400">
                            PORT {p.port} ({p.service})
                         </div>
                       ))}
                    </div>
                  </div>
                )}
              </div>
           )}
        </div>
      </div>
    </div>
  )
}
