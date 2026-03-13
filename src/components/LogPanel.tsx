import { useEffect, useRef } from 'react'

export interface LogEntry {
  id: string
  level: 'INFO' | 'SUCCESS' | 'WARN' | 'ERROR' | 'DEBUG'
  message: string
  ts: string
}

interface Props {
  entries: LogEntry[]
  maxHeight?: string
}

export default function LogPanel({ entries, maxHeight = '220px' }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight
  }, [entries])

  return (
    <div ref={ref} className="log-panel" style={{ maxHeight, overflowY: 'auto' }}>
      {entries.length === 0 && (
        <span style={{ color: 'var(--text-muted)' }}>// Waiting for scan to start...</span>
      )}
      {entries.map(e => (
        <div key={e.id} className={`log-${e.level} flex gap-3`}>
          <span style={{ color: 'var(--text-muted)', flexShrink: 0 }}>{e.ts}</span>
          <span style={{ color: e.level === 'SUCCESS' ? 'var(--accent)' :
                                  e.level === 'ERROR'   ? 'var(--critical)' :
                                  e.level === 'WARN'    ? 'var(--medium)' :
                                  e.level === 'DEBUG'   ? 'var(--info)' : 'var(--text-secondary)' }}>
            [{e.level}]
          </span>
          <span style={{ color: 'var(--text-secondary)' }}>{e.message}</span>
        </div>
      ))}
    </div>
  )
}

export function makeLog(level: LogEntry['level'], message: string): LogEntry {
  return {
    id: Math.random().toString(36).slice(2),
    level,
    message,
    ts: new Date().toLocaleTimeString('en-US', { hour12: false }),
  }
}
