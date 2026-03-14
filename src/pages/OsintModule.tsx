import { useState } from 'react'
import { Search, Globe, Share2, Shield, Fingerprint, Dna } from 'lucide-react'
import { scanOSINT } from '../lib/api'
import { toast } from 'react-hot-toast'

export default function OsintModule() {
  const [target, setTarget] = useState('')
  const [results, setResults] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const handleScan = async () => {
    if (!target) return
    setLoading(true)
    try {
      const data = await scanOSINT(target)
      if (data.error) {
        toast.error(data.error)
      } else {
        setResults(data.info || data.results) // Support both formats
        toast.success('OSINT Intelligence Collected')
      }
    } catch (err: any) {
      toast.error('OSINT failed: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 flex flex-col h-full">
      
      {/* Header Panel */}
      <div className="panel p-6 animate-fade-in-up flex-shrink-0">
        <div className="flex items-center gap-4 mb-2">
          <Fingerprint size={24} style={{ color: 'var(--accent)' }} />
          <h2 className="text-xl font-bold font-mono glow-text">OSINT Intelligence Gathering</h2>
        </div>
        <p className="text-sm opacity-70 mb-6 font-mono text-blue-500/80">Querying DNS, WHOIS, and public registrars for target data.</p>
        
        <div className="flex gap-4">
          <div className="target-input-wrap flex-1">
            <div className="flex items-center pl-4 opacity-50"><Search size={18} /></div>
            <input
              type="text"
              placeholder="Domain (e.g. example.com)"
              value={target}
              onChange={e => setTarget(e.target.value)}
              className="target-input"
              disabled={loading}
              onKeyDown={e => e.key === 'Enter' && handleScan()}
            />
          </div>
          <button onClick={handleScan} disabled={loading} className="btn-primary w-40 justify-center">
            {loading ? <Dna className="animate-spin" size={18} /> : 'SEARCH INTEL'}
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {results ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up">
            
            {/* WHOIS Data */}
            <div className="panel p-5 space-y-4">
              <h3 className="text-sm font-bold font-mono flex items-center gap-2 text-blue-400 border-b border-blue-400/20 pb-2">
                <Shield size={16}/> WHOIS Record
              </h3>
              <div className="space-y-3 font-mono text-[11px]">
                 <div className="flex justify-between border-b border-white/5 pb-1">
                   <span className="opacity-50">Registrar</span>
                   <span className="text-right pl-4">{results.whois?.registrar || 'Unknown'}</span>
                 </div>
                 <div className="flex justify-between border-b border-white/5 pb-1">
                   <span className="opacity-50">Created</span>
                   <span>{results.whois?.creation_date || 'N/A'}</span>
                 </div>
                 <div className="flex justify-between border-b border-white/5 pb-1">
                   <span className="opacity-50">Expires</span>
                   <span>{results.whois?.expiration_date || 'N/A'}</span>
                 </div>
                 <div className="flex flex-col gap-1">
                   <span className="opacity-50">Admin Emails</span>
                   <div className="pl-2 opacity-80">
                      {Array.isArray(results.whois?.emails) 
                        ? results.whois.emails.join(', ') 
                        : results.whois?.emails || 'Private'}
                   </div>
                 </div>
              </div>
            </div>

            {/* DNS Records */}
            <div className="panel p-5 space-y-4">
              <h3 className="text-sm font-bold font-mono flex items-center gap-2 text-purple-400 border-b border-purple-400/20 pb-2">
                <Share2 size={16}/> DNS Mapping
              </h3>
              <div className="space-y-4 font-mono text-[11px]">
                 {results.dns && Object.entries(results.dns).map(([rtype, list]: [string, any]) => (
                   <div key={rtype}>
                      <div className="text-xs font-bold mb-1 opacity-70">{rtype} Records</div>
                      <div className="pl-3 border-l border-white/10 space-y-1">
                        {list && list.length > 0 ? (
                          list.map((r: string, i: number) => (
                            <div key={i} className="opacity-90 break-all">{r}</div>
                          ))
                        ) : (
                          <div className="opacity-20 italic">No records found</div>
                        )}
                      </div>
                   </div>
                 ))}
                 {!results.dns && <div className="opacity-20 italic">No DNS data available</div>}
              </div>
            </div>

          </div>
        ) : (
          !loading && (
            <div className="h-full flex flex-col items-center justify-center opacity-20 border-2 border-dashed border-white/10 rounded-xl">
               <Fingerprint size={64} className="mb-4" />
               <p className="font-mono text-sm uppercase tracking-widest text-center px-4">Enter a target domain to begin intelligence collection</p>
            </div>
          )
        )}
      </div>
    </div>
  )
}
