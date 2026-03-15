export default function PlayCard({ play, currentVersion, onClick }) {
  const versions = play?.versions || []
  const metrics = play?.metrics || []
  const lastMetric = metrics.length ? metrics[metrics.length - 1] : null

  return (
    <div className="play-card" onClick={onClick} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onClick()}>
      <span className="play-drag">⠿</span>
      <div className="play-body">
        <div className="play-card-top">
          <div>
            <div className="play-title">{play.title}</div>
            <div className="play-meta">{play.goal}</div>
          </div>
          <span className="badge badge-v">v{versions.length}</span>
        </div>
        {lastMetric && (
          <div className="metric-row">
            <span className="metric-pill">{lastMetric.label}: {lastMetric.value}</span>
          </div>
        )}
        {currentVersion && (
          <div className="play-current">
            <strong>Now:</strong> {currentVersion.approach}
          </div>
        )}
      </div>
    </div>
  )
}
