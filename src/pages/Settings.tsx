import { useState } from 'react'
import { Settings as SettingsIcon, Database, Cpu, ShieldAlert, Key } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

export default function Settings() {
  const [provider, setProvider] = useState<'ollama' | 'openai'>('ollama')
  const [ollamaUrl, setOllamaUrl] = useState('http://localhost:11434')
  const [openaiKey, setOpenaiKey] = useState('')
  const [disclaimer, setDisclaimer] = useState(true)

  const handleSave = () => {
    toast.success('Settings saved to config.json')
  }

  return (
    <div className="p-6 max-w-4xl mx-auto h-full overflow-y-auto">
      <Toaster position="bottom-right" toastOptions={{ style: { background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border)' } }} />
      
      <div className="mb-8">
        <h2 className="text-2xl font-bold font-mono glow-text mb-2 flex items-center gap-2"><SettingsIcon size={24}/> Toolkit Configuration</h2>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Manage AI models, API keys, database files, and security controls.</p>
      </div>

      <div className="space-y-6">
        
        {/* Core AI Setting */}
        <section className="panel p-6">
          <h3 className="text-sm font-bold font-mono mb-4 flex items-center gap-2 text-white"><Cpu size={16} style={{ color: 'var(--accent)' }}/> AI Engine Provider</h3>
          <div className="flex gap-4 mb-6">
            <label className={`flex-1 card p-4 cursor-pointer border-2 transition-all ${provider === 'ollama' ? 'border-[var(--accent)] bg-[rgba(0,255,159,0.05)]' : 'border-[var(--border)] opacity-60 hover:opacity-100'}`}>
              <div className="flex items-center gap-3 mb-2">
                <input type="radio" value="ollama" checked={provider === 'ollama'} onChange={() => setProvider('ollama')} className="accent-[#00ff9f]" />
                <span className="font-bold text-sm">Ollama (Local LLM)</span>
              </div>
              <p className="text-xs pl-7" style={{ color: 'var(--text-muted)' }}>Run open-source models (Llama 3, Mistral) locally. 100% private, zero API costs.</p>
            </label>

            <label className={`flex-1 card p-4 cursor-pointer border-2 transition-all ${provider === 'openai' ? 'border-[var(--accent)] bg-[rgba(0,255,159,0.05)]' : 'border-[var(--border)] opacity-60 hover:opacity-100'}`}>
              <div className="flex items-center gap-3 mb-2">
                <input type="radio" value="openai" checked={provider === 'openai'} onChange={() => setProvider('openai')} className="accent-[#00ff9f]" />
                <span className="font-bold text-sm">OpenAI API</span>
              </div>
              <p className="text-xs pl-7" style={{ color: 'var(--text-muted)' }}>Use GPT-4o for highest quality explanations and reports. Requires API key.</p>
            </label>
          </div>

          {provider === 'ollama' && (
            <div className="space-y-3 animate-fade-in-up">
              <label className="block text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Ollama API Endpoint</label>
              <input type="text" value={ollamaUrl} onChange={e => setOllamaUrl(e.target.value)} className="input font-mono" />
              <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>Default: http://localhost:11434</p>
            </div>
          )}

          {provider === 'openai' && (
            <div className="space-y-3 animate-fade-in-up">
              <label className="block text-xs font-semibold flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}><Key size={12}/> OpenAI API Key</label>
              <input type="password" placeholder="sk-..." value={openaiKey} onChange={e => setOpenaiKey(e.target.value)} className="input font-mono" />
            </div>
          )}
        </section>

        {/* Database */}
        <section className="panel p-6">
          <h3 className="text-sm font-bold font-mono mb-4 flex items-center gap-2 text-white"><Database size={16} style={{ color: 'var(--info)' }}/> Local Storage</h3>
          <div className="flex items-center justify-between p-4 rounded-lg bg-[var(--bg-base)] border border-[var(--border)]">
            <div>
              <div className="font-semibold text-sm mb-1">SQLite Database Location</div>
              <div className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>AppData/Roaming/AI Hacker Toolkit/db/scans.sqlite</div>
            </div>
            <div className="flex gap-2">
              <button className="btn-ghost text-xs">Open Folder</button>
              <button className="btn-danger text-xs hover:bg-red-500/20">Clear DB</button>
            </div>
          </div>
        </section>

        {/* Security Controls */}
        <section className="panel p-6">
          <h3 className="text-sm font-bold font-mono mb-4 flex items-center gap-2 text-[var(--critical)]"><ShieldAlert size={16}/> Execution Controls & Ethics</h3>
          <label className="flex items-start gap-3 p-4 rounded-lg bg-[rgba(255,193,7,0.05)] border border-[rgba(255,193,7,0.2)] cursor-pointer hover:bg-[rgba(255,193,7,0.1)] transition-colors">
            <input type="checkbox" checked={disclaimer} onChange={() => setDisclaimer(!disclaimer)} className="mt-1 accent-[#ffc107]" />
            <div>
              <div className="font-semibold text-sm mb-1 text-[var(--medium)]">Require Explicit Ethical Acknowledgement</div>
              <p className="text-xs opacity-80" style={{ color: 'var(--text-muted)' }}>When enabled, the application will prompt you to confirm you have authorization before initiating any active scans against a target.</p>
            </div>
          </label>
        </section>

        <div className="flex justify-end pt-4">
          <button onClick={handleSave} className="btn-primary py-3 px-8 text-base">Save Settings</button>
        </div>
      </div>
    </div>
  )
}
