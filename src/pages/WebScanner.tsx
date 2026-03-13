import { useState } from 'react'
import { Globe, Play, Square, ShieldCheck, Database, Server, Fingerprint, Download, FileText } from 'lucide-react'
import LogPanel, { type LogEntry, makeLog } from '../components/LogPanel'
import VulnCard, { type VulnData } from '../components/VulnCard'
import toast, { Toaster } from 'react-hot-toast'
import { scanHeaders, checkSSL, detectTech } from '../lib/api'
import { exportToJSON, exportToMarkdown, exportToPDF } from '../lib/exportUtils'

const MODULES = [
  { id: 'headers', label: 'HTTP Headers', icon: ShieldCheck, checked: true },
  { id: 'ssl',     label: 'SSL/TLS',      icon: Globe,       checked: true },
  { id: 'tech',    label: 'Tech Fingerprint', icon: Fingerprint, checked: true },
  { id: 'vuln',    label: 'Basic Vulns',  icon: Database,    checked: true },
  { id: 'ports',   label: 'Port Scan',    icon: Server,      checked: false },
]

export default function WebScanner() {
  const [target, setTarget] = useState('')
  const [scanning, setScanning] = useState(false)
  const [logs, setLogs] = useState<LogEntry[]>([])
  const [vulns, setVulns] = useState<VulnData[]>([])
  const [activeModules, setActiveModules] = useState<Set<string>>(new Set(['headers', 'ssl', 'tech', 'vuln']))

  const toggleModule = (id: string) => {
    const next = new Set(activeModules)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setActiveModules(next)
  }

  const handleScan = async () => {
    if (!target) return toast.error('Please enter a target URL')
    setScanning(true)
    setLogs([makeLog('INFO', `Initializing scan engine for target: ${target}`)])
    setVulns([])

    try {
      // 1. Headers Scan
      if (activeModules.has('headers')) {
        setLogs(l => [...l, makeLog('INFO', 'Running HTTP header analysis module...')])
        const res = await scanHeaders(target)
        if (res.error) {
          setLogs(l => [...l, makeLog('ERROR', `Header scan failed: ${res.error}`)])
        } else if (res.issues) {
          setVulns(v => [...v, ...res.issues!])
          setLogs(l => [...l, makeLog('SUCCESS', `Header scan completed. Found ${res.issues!.length} issues.`)])
        }
      }

      // 2. SSL Check
      if (activeModules.has('ssl')) {
        setLogs(l => [...l, makeLog('INFO', 'Running SSL/TLS security check...')])
        const res = await checkSSL(target)
        if (res.error) {
          setLogs(l => [...l, makeLog('ERROR', `SSL check failed: ${res.error}`)])
        } else if (res.issues) {
          setVulns(v => [...v, ...res.issues!])
          setLogs(l => [...l, makeLog('SUCCESS', `SSL check completed. Found ${res.issues!.length} issues.`)])
        }
      }

      // 3. Tech Detect
      if (activeModules.has('tech')) {
        setLogs(l => [...l, makeLog('INFO', 'Running Technology Fingerprinting...')])
        const res = await detectTech(target)
        if (res.error) {
          setLogs(l => [...l, makeLog('ERROR', `Tech detection failed: ${res.error}`)])
        } else if (res.detected) {
          const techFindings: VulnData[] = res.detected!.map((t: any) => ({
            id: `tech_${t.name.toLowerCase()}`,
            title: `Detected Technology: ${t.name}`,
            severity: 'info',
            category: 'Fingerprinting',
            description: `Target is using ${t.name} (${t.type}).`,
            aiExplanation: `Identifying technologies helps map the attack surface. Known versions of ${t.name} might have specific vulnerabilities.`,
            fix: 'Keep your technology stack updated and hide version headers if possible.'
          }))
          setVulns(v => [...v, ...techFindings])
          setLogs(l => [...l, makeLog('SUCCESS', `Tech detection completed. Identified ${res.detected!.length} technologies.`)])
        }
      }

      setLogs(l => [...l, makeLog('SUCCESS', 'All tasks completed successfully.')])
      toast.success('Scan completed!')
    } catch (err: any) {
      setLogs(l => [...l, makeLog('ERROR', `Scan aborted: ${err.message}`)])
      toast.error('Scan encountered an error.')
    } finally {
      setScanning(false)
    }
  }

  const stopScan = () => {
    setScanning(false)
    setLogs(l => [...l, makeLog('ERROR', 'Scan manually aborted by user')])
  }

  const handleExport = (type: 'json' | 'md' | 'pdf') => {
    if (type === 'json') exportToJSON(vulns, target)
    if (type === 'md') exportToMarkdown(vulns, target)
    if (type === 'pdf') exportToPDF(vulns, target)
  }

  return (
    <div className="p-6 max-w-7xl mx-auto h-full flex flex-col xl:flex-row gap-6">
      <Toaster position="bottom-right" toastOptions={{ style: { background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border)' } }} />
      
      {/* Left Column: Input & Logs */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="panel p-5 animate-fade-in-up">
          <h2 className="text-lg font-bold font-mono glow-text mb-4">Web Vulnerability Scanner</h2>
          
          <div className="flex gap-3 mb-5">
            <div className="target-input-wrap flex-1">
              <div className="flex items-center pl-4 opacity-50"><Globe size={18} /></div>
              <input
                type="text"
                placeholder="https://example.com"
                value={target}
                onChange={e => setTarget(e.target.value)}
                className="target-input"
                disabled={scanning}
              />
            </div>
            {!scanning ? (
              <button onClick={handleScan} className="btn-primary">
                <Play size={16} /> Scan Target
              </button>
            ) : (
              <button onClick={stopScan} className="btn-danger">
                <Square size={16} /> Stop Scan
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {MODULES.map(m => {
              const Icon = m.icon
              return (
                <label key={m.id} className="flex items-center gap-3 p-3 rounded-lg border cursor-pointer hover:bg-white/[0.02] transition-colors"
                  style={{ borderColor: activeModules.has(m.id) ? 'var(--accent)' : 'var(--border)', background: activeModules.has(m.id) ? 'rgba(0,255,159,0.02)' : 'transparent' }}>
                  <input 
                    type="checkbox" 
                    checked={activeModules.has(m.id)} 
                    onChange={() => toggleModule(m.id)}
                    disabled={scanning} 
                    className="accent-[#00ff9f]" 
                  />
                  <Icon size={16} style={{ color: activeModules.has(m.id) ? 'var(--accent)' : 'var(--text-muted)' }} />
                  <span className="text-xs font-semibold">{m.label}</span>
                </label>
              )
            })}
          </div>
        </div>

        <div className="flex-1 flex flex-col min-h-[300px]">
          <h3 className="text-xs font-bold font-mono mb-2" style={{ color: 'var(--text-muted)' }}>// Scan Event Log</h3>
          <LogPanel entries={logs} maxHeight="100%" />
        </div>
      </div>

      {/* Right Column: Findings */}
      <div className="xl:w-[450px] flex flex-col gap-4 overflow-hidden border-l xl:pl-6" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center justify-between pb-2 border-b" style={{ borderColor: 'var(--border)' }}>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold font-mono glow-text">Scan Findings</h3>
            <span className="badge badge-info">{vulns.length} Issues</span>
          </div>
          
          {vulns.length > 0 && !scanning && (
            <div className="flex gap-2">
              <button onClick={() => handleExport('json')} className="p-1.5 rounded hover:bg-white/5 transition-colors" title="Export JSON"><Download size={14} /></button>
              <button onClick={() => handleExport('md')} className="p-1.5 rounded hover:bg-white/5 transition-colors" title="Export Markdown"><FileText size={14} /></button>
              <button onClick={() => handleExport('pdf')} className="p-1.5 rounded hover:bg-white/5 transition-colors" title="Export PDF"><Globe size={14} /></button>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto pr-2 pb-10">
          {vulns.length === 0 && !scanning && (
            <div className="h-40 flex flex-col items-center justify-center text-center opacity-50">
              <ShieldCheck size={32} className="mb-2" />
              <p className="text-sm">No findings yet.<br/>Enter a target to start scanning.</p>
            </div>
          )}
          
          {scanning && (
            <div className="h-40 flex flex-col items-center justify-center opacity-50 animate-pulse">
              <Globe size={32} className="mb-2 animate-spin-slow" style={{ color: 'var(--accent)' }} />
              <p className="text-sm">Engine running...</p>
            </div>
          )}

          {vulns.map((v, i) => (
             <VulnCard key={v.id + i} vuln={v} onGenerateReport={() => toast.success('Sent to Bug Bounty assistant')} />
          ))}
        </div>
      </div>
    </div>
  )
}
