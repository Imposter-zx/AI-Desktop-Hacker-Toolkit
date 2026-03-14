import { useState, useEffect } from 'react'
import { Flame, Copy, Search, Shield, Zap, Terminal } from 'lucide-react'
import { getPayloads } from '../lib/api'
import { toast } from 'react-hot-toast'

export default function PayloadLibrary() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [payloads, setPayloads] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPayloads().then(data => {
      setPayloads(data)
      setLoading(false)
    }).catch(err => {
      toast.error('Failed to load payloads')
      setLoading(false)
    })
  }, [])

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    toast.success('Payload copied!', {
      icon: '🔥',
    })
  }

  if (loading || !payloads) {
    return (
      <div className="flex items-center justify-center h-full">
        <Zap className="animate-pulse text-yellow-500" size={48} />
      </div>
    )
  }

  const categories = Object.keys(payloads)
  const displayPayloads = selectedCategory 
    ? { [selectedCategory]: payloads[selectedCategory] }
    : payloads

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 flex flex-col h-full">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 animate-fade-in-up">
        <div>
          <h1 className="text-2xl font-bold font-mono glow-text flex items-center gap-3">
            <Flame className="text-orange-500" /> ~/payload-library
          </h1>
          <p className="text-sm opacity-70">Curated database of exploit strings for security testing.</p>
        </div>
        
        <div className="flex gap-2">
          {['ALL', ...categories].map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat === 'ALL' ? null : cat)}
              className={`px-3 py-1 rounded-md text-xs font-mono transition-all border ${
                (selectedCategory === cat || (cat === 'ALL' && !selectedCategory))
                ? 'bg-orange-500/20 border-orange-500 text-orange-400'
                : 'bg-white/5 border-white/10 opacity-60 hover:opacity-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search Bar */}
      <div className="panel p-2 flex items-center gap-3 bg-black/20 animate-fade-in-up">
        <Search size={18} className="ml-2 opacity-40" />
        <input 
          type="text" 
          placeholder="Search payloads..."
          className="bg-transparent border-none outline-none flex-1 text-sm py-2 font-mono"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Payload Grid */}
      <div className="flex-1 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
        {Object.entries(displayPayloads).map(([cat, items]: [string, any], catIdx) => {
          const filtered = items.filter((p: any) => 
            p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
            p.payload.toLowerCase().includes(searchTerm.toLowerCase())
          )
          
          if (filtered.length === 0) return null

          return (
            <div key={cat} className="space-y-4 animate-fade-in-up" style={{ animationDelay: `${catIdx * 100}ms` }}>
              <h3 className="text-xs font-bold font-mono text-orange-500 flex items-center gap-2 px-1 uppercase tracking-wider">
                <Shield size={14} /> {cat} Vectors
              </h3>
              
              <div className="space-y-3">
                {filtered.map((p: any, i: number) => (
                  <div key={i} className="panel p-4 hover:border-orange-500/30 transition-all group">
                    <div className="flex items-start justify-between mb-2">
                       <div>
                         <div className="text-sm font-bold text-gray-200">{p.name}</div>
                         <div className="text-[10px] opacity-50 italic">{p.desc}</div>
                       </div>
                       <button 
                         onClick={() => copyToClipboard(p.payload)}
                         className="p-2 rounded bg-orange-500/10 hover:bg-orange-500/20 text-orange-500 opacity-0 group-hover:opacity-100 transition-all"
                       >
                         <Copy size={14} />
                       </button>
                    </div>
                    <div className="relative">
                       <code className="block p-3 rounded bg-black/40 text-xs font-mono text-orange-200/90 break-all border border-white/5">
                         {p.payload}
                       </code>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
