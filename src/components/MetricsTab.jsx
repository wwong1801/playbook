import { useState } from 'react'

export default function MetricsTab({
  metrics,
  metricLabel,
  onLogMetric,
  editMetricId,
  onStartEditMetric,
  onCancelEditMetric,
  onSaveMetricEdit,
  onDeleteMetric,
}) {
  const [editValue, setEditValue] = useState('')

  const startEdit = (m) => {
    onStartEditMetric(m.id)
    setEditValue(m.value)
  }

  const saveEdit = () => {
    if (editMetricId) {
      onSaveMetricEdit(editMetricId, editValue)
      setEditValue('')
    }
  }

  return (
    <>
      <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '.05em', margin: '1.25rem 0 8px' }}>
        Progress
      </div>
      <div className="metrics-grid">
        {(metrics || []).map((m) => (
          <div key={m.id} className="metric-card">
            {editMetricId === m.id ? (
              <>
                <input
                  type="text"
                  value={editValue}
                  style={{ fontSize: 18, fontWeight: 500, textAlign: 'center', width: 80, background: 'transparent', border: '0.5px solid var(--border-med)', borderRadius: 4, color: 'var(--text-primary)', padding: '2px 4px' }}
                  onChange={(e) => setEditValue(e.target.value)}
                />
                <div className="row-actions" style={{ justifyContent: 'center', marginTop: 6 }}>
                  <button type="button" className="icon-btn" onClick={saveEdit}>save</button>
                  <button type="button" className="icon-btn del" onClick={() => onDeleteMetric(m.id)}>delete</button>
                </div>
              </>
            ) : (
              <>
                <div className="metric-val">{m.value}</div>
                <div className="metric-lbl">{m.label}</div>
                <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2 }}>{m.date}</div>
                <div className="row-actions" style={{ justifyContent: 'center', marginTop: 4 }}>
                  <button type="button" className="icon-btn" onClick={() => startEdit(m)}>edit</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
      <button type="button" className="btn-secondary" style={{ marginTop: '1rem' }} onClick={onLogMetric}>
        + log progress
      </button>
    </>
  )
}
