interface Props {
  phases: { label: string; progress: number; status: 'waiting' | 'active' | 'done' }[]
}

export default function ScanProgress({ phases }: Props) {
  return (
    <div className="space-y-3">
      {phases.map((p) => (
        <div key={p.label}>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span className={`phase-badge ${
                p.status === 'done'   ? 'phase-done' :
                p.status === 'active' ? 'phase-active' : 'phase-waiting'
              }`}>
                {p.status === 'done'   ? '✓' :
                 p.status === 'active' ? '⟳' : '○'}
                {p.label}
              </span>
            </div>
            <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
              {p.progress}%
            </span>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${p.progress}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
