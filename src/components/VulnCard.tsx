import { AlertTriangle, ChevronDown, ChevronUp, Shield, Zap, Bug } from 'lucide-react'
import { useState } from 'react'

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info'

export interface VulnData {
  id: string
  title: string
  severity: Severity
  category: string
  description?: string
  risk?: string
  attackScenario?: string
  fix?: string
  aiExplanation?: string
}

const SEVERITY_ICON: Record<Severity, React.ComponentType<any>> = {
  critical: AlertTriangle,
  high:     AlertTriangle,
  medium:   Zap,
  low:      Shield,
  info:     Shield,
}

interface Props {
  vuln: VulnData
  onGenerateReport?: (v: VulnData) => void
}

export default function VulnCard({ vuln, onGenerateReport }: Props) {
  const [expanded, setExpanded] = useState(false)
  const Icon = SEVERITY_ICON[vuln.severity]

  const bg = {
    critical: 'rgba(255,56,96,0.15)',
    high:     'rgba(255,107,43,0.15)',
    medium:   'rgba(255,193,7,0.15)',
    low:      'rgba(0,255,159,0.1)',
    info:     'rgba(116,192,252,0.1)',
  }[vuln.severity]

  const col = {
    critical: 'var(--critical)',
    high:     'var(--high)',
    medium:   'var(--medium)',
    low:      'var(--low)',
    info:     'var(--info)',
  }[vuln.severity]

  return (
    <div className="card animate-fade-in-up mb-3 overflow-hidden">
      <button
        className="w-full flex items-center gap-3 p-4 text-left transition-colors"
        style={{ background: 'transparent' }}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="p-2 rounded-md flex-shrink-0" style={{ background: bg }}>
          <Icon size={16} style={{ color: col }} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{vuln.title}</span>
            <span className={`badge badge-${vuln.severity}`}>{vuln.severity}</span>
          </div>
          <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{vuln.category}</div>
        </div>
        <div className="flex-shrink-0 ml-2" style={{ color: 'var(--text-muted)' }}>
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t space-y-4 animate-fade-in-up" style={{ borderColor: 'var(--border)' }}>
          {vuln.description && (
            <div className="pt-4">
              <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>Description</div>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{vuln.description}</p>
            </div>
          )}
          {vuln.aiExplanation && (
            <div className="p-3 rounded-lg" style={{ background: 'rgba(0,255,159,0.04)', border: '1px solid rgba(0,255,159,0.12)' }}>
              <div className="flex items-center gap-2 mb-2">
                <Zap size={12} style={{ color: 'var(--accent)' }} />
                <span className="text-xs font-semibold font-mono glow-text">AI Explanation</span>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{vuln.aiExplanation}</p>
            </div>
          )}
          {vuln.attackScenario && (
            <div className="p-3 rounded-lg" style={{ background: 'rgba(255,56,96,0.04)', border: '1px solid rgba(255,56,96,0.12)' }}>
              <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--critical)' }}>Attack Scenario</div>
              <p className="text-sm font-mono" style={{ color: 'var(--text-secondary)' }}>{vuln.attackScenario}</p>
            </div>
          )}
          {vuln.fix && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--low)' }}>Recommended Fix</div>
              <pre className="log-panel text-xs whitespace-pre-wrap" style={{ color: 'var(--low)' }}>{vuln.fix}</pre>
            </div>
          )}
          {onGenerateReport && (
            <button className="btn-ghost text-xs" onClick={() => onGenerateReport(vuln)}>
              <Bug size={12} style={{ color: 'var(--accent)' }} /> Generate Bug Report
            </button>
          )}
        </div>
      )}
    </div>
  )
}
