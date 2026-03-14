import { useState, useEffect } from 'react'
import { History, Search, Download, Trash2, ExternalLink, Zap } from 'lucide-react'
import { getAllScans } from '../lib/api'
import { toast } from 'react-hot-toast'

export default function ScanHistory() {
  const [search, setSearch] = useState('')
  const [scans, setScans] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllScans().then(data => {
      setScans(data)
      setLoading(false)
    }).catch(err => {
      toast.error('Failed to load history')
      setLoading(false)
    })
  }, [])

  const filtered = scans.filter(h => 
    h.target.toLowerCase().includes(search.toLowerCase()) || 
    h.type.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Zap className="animate-pulse text-blue-500" size={48} />
      </div>
    )
  }

  return (
    <div className="p-6 max-w-6xl mx-auto h-full flex flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold font-mono glow-text mb-1 flex items-center gap-2"><History size={20}/> Scan History DB</h2>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Local SQLite archive of all past reconnaissance and scans.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="target-input-wrap w-64">
            <div className="flex items-center pl-3 opacity-50"><Search size={14} /></div>
            <input
              type="text"
              placeholder="Filter by target..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="target-input py-2 text-sm"
            />
          </div>
          <button className="btn-ghost px-3"><Download size={14}/> Export All JSON</button>
        </div>
      </div>

      <div className="panel flex-1 overflow-hidden flex flex-col p-0">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="font-mono text-xs uppercase sticky top-0 bg-[#080b14]" style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-muted)' }}>
              <tr>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Target</th>
                <th className="px-6 py-4 font-semibold">Scan Type</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y overflow-y-auto" style={{ borderColor: 'var(--border)' }}>
              {filtered.map((row, i) => (
                <tr key={row.id || i} className="hover:bg-white/[0.02] transition-colors group cursor-pointer animate-fade-in-up" style={{ animationDelay: `${i * 30}ms` }}>
                  <td className="px-6 py-4 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{new Date(row.date).toLocaleString()}</td>
                  <td className="px-6 py-4 font-medium" style={{ color: 'var(--text-primary)' }}>{row.target}</td>
                  <td className="px-6 py-4" style={{ color: 'var(--text-secondary)' }}>{row.type}</td>
                  <td className="px-6 py-4">
                     <span className={`badge ${row.status === 'completed' ? 'badge-info' : 'badge-medium'}`}>{row.status}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="btn-ghost flex items-center gap-1 text-[11px] px-2 py-1"><ExternalLink size={12}/> View</button>
                      <button className="btn-ghost flex items-center gap-1 text-[11px] px-2 py-1 text-red-400 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400"><Trash2 size={12} /> Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filtered.length === 0 && (
            <div className="p-12 text-center" style={{ color: 'var(--text-muted)' }}>
              <History size={48} className="mx-auto mb-4 opacity-20" />
              <p>No scans found in history.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
