import { useState } from 'react'
import { Bug, FileText, Download, Copy, Zap } from 'lucide-react'
import toast, { Toaster } from 'react-hot-toast'

export default function BugBounty() {
  const [report, setReport] = useState('')
  const [generating, setGenerating] = useState(false)

  const handleGenerate = () => {
    setGenerating(true)
    setTimeout(() => {
      setReport(`## Vulnerability Report: Missing Content-Security-Policy
      
**Date:** ${new Date().toISOString().split('T')[0]}
**Target:** https://example.com
**Severity:** Medium (CVSS: 5.3)

### 1. Description
The web application does not implement a \`Content-Security-Policy\` (CSP) header. This header is a defense-in-depth security mechanism that helps detect and mitigate certain types of attacks, including Cross-Site Scripting (XSS) and data injection attacks.

### 2. Steps To Reproduce
1. Intercept the HTTP response from \`https://example.com\`
2. Observe the absence of the \`Content-Security-Policy\` header in the response headers.

### 3. Impact
While not directly exploitable on its own, the lack of a CSP means that if an XSS vulnerability exists anywhere in the application, an attacker can freely execute malicious scripts, load external payloads, and exfiltrate data to arbitrary domains.

### 4. Recommended Fix
Implement a strict CSP header. A secure baseline would be:
\`\`\`http
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none'; upgrade-insecure-requests;
\`\`\`

### 5. References
- [MDN: Content-Security-Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [OWASP Secure Headers Project](https://owasp.org/www-project-secure-headers/)
`)
      setGenerating(false)
      toast.success('AI Report Generated!')
    }, 2500)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(report)
    toast.success('Copied to clipboard')
  }

  return (
    <div className="p-6 max-w-5xl mx-auto h-full flex flex-col">
      <Toaster position="bottom-right" toastOptions={{ style: { background: 'var(--bg-card)', color: '#fff', border: '1px solid var(--border)' } }} />
      
      <div className="panel p-6 animate-fade-in-up flex-shrink-0 mb-6 flex justify-between items-center bg-gradient-to-r from-[rgba(0,255,159,0.05)] to-transparent">
        <div>
          <h2 className="text-xl font-bold font-mono glow-text flex items-center gap-3 mb-2">
            <Bug size={24} style={{ color: 'var(--accent)' }}/> AI Report Generator
          </h2>
          <p className="text-sm opacity-70 max-w-2xl">
            Automatically draft professional, ready-to-submit vulnerability reports. 
            Select a finding from your scan history to generate a detailed proof-of-concept, impact analysis, and CVSS score using the configured AI provider.
          </p>
        </div>
        
        <button className="btn-primary" onClick={handleGenerate} disabled={generating || report.length > 0}>
          {generating ? <Zap size={16} className="animate-pulse" /> : <FileText size={16} />} 
          {generating ? 'Drafting Report...' : 'Generate Demo Report'}
        </button>
      </div>

      <div className="flex-1 panel relative overflow-hidden flex flex-col">
        {!report && !generating && (
          <div className="absolute inset-0 flex flex-col items-center justify-center opacity-30">
            <FileText size={64} className="mb-4" />
            <p className="font-mono text-lg tracking-widest uppercase">No Report Generated</p>
          </div>
        )}

        {generating && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10 bg-[var(--bg-panel)] bg-opacity-80 backdrop-blur-sm">
            <div className="relative mb-6">
              <Zap size={48} style={{ color: 'var(--accent)' }} />
              <div className="absolute inset-0 rounded-full animate-pulse-ring" style={{ border: '2px solid var(--accent)' }} />
            </div>
            <p className="font-mono text-sm glow-text animate-pulse">AI is writing your report...</p>
          </div>
        )}

        {report && (
          <>
            <div className="flex justify-end gap-3 p-3 border-b bg-[var(--bg-card)]" style={{ borderColor: 'var(--border)' }}>
              <button className="btn-ghost" onClick={copyToClipboard}><Copy size={14}/> Copy Markdown</button>
              <button className="btn-ghost"><Download size={14}/> Export PDF</button>
            </div>
            <div className="flex-1 overflow-y-auto p-6 font-mono text-sm leading-relaxed whitespace-pre-wrap animate-fade-in-up" 
                 style={{ color: 'var(--text-primary)' }}>
              {report}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
