import { currentVersion } from '../App'
import VersionForm from './VersionForm'
import VersionList from './VersionList'
import MetricsTab from './MetricsTab'

export default function DetailView({
  play,
  area,
  tab,
  onSetTab,
  onBack,
  onEditPlay,
  showForm,
  playForm,
  editVersionId,
  vForm,
  setVForm,
  showVersionForm,
  onShowVersionForm,
  onCancelVersionForm,
  onSaveVersion,
  onStartEditVersion,
  onCancelVersionEdit,
  onSaveVersionEdit,
  confirmDeleteVersionId,
  onConfirmDeleteVersion,
  onDoDeleteVersion,
  onCancelConfirmDeleteVersion,
  onLogMetric,
  editMetricId,
  onStartEditMetric,
  onCancelEditMetric,
  onSaveMetricEdit,
  onDeleteMetric,
}) {
  const curV = currentVersion(play)
  const versions = play?.versions || []
  const rev = [...versions].reverse()

  return (
    <>
      <button type="button" className="back-btn" onClick={onBack}>
        ← {area?.name || 'back'}
      </button>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8, marginBottom: 4 }}>
        <div style={{ fontSize: 18, fontWeight: 500 }}>{play.title}</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="badge badge-v">v{versions.length}</span>
          <button type="button" className="icon-btn" onClick={onEditPlay}>edit</button>
        </div>
      </div>
      <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>{play.goal}</div>
      {showForm && playForm}
      <div className="tab-row">
        <button
          type="button"
          className={`tab ${tab === 'current' ? 'active' : ''}`}
          onClick={() => onSetTab('current')}
        >
          current
        </button>
        <button
          type="button"
          className={`tab ${tab === 'history' ? 'active' : ''}`}
          onClick={() => onSetTab('history')}
        >
          history
        </button>
        {play.metric && (
          <button
            type="button"
            className={`tab ${tab === 'metrics' ? 'active' : ''}`}
            onClick={() => onSetTab('metrics')}
          >
            metrics
          </button>
        )}
      </div>
      {tab === 'current' && (
        <>
          {editVersionId === curV?.id ? (
            <VersionForm
              approach={vForm.approach}
              why={vForm.why}
              onApproach={(v) => setVForm((f) => ({ ...f, approach: v }))}
              onWhy={(v) => setVForm((f) => ({ ...f, why: v }))}
              onSave={onSaveVersionEdit}
              onCancel={onCancelVersionEdit}
              title="edit version"
            />
          ) : (
            curV && (
              <div className="version-item current">
                <div className="version-label">Current best approach</div>
                <div className="version-approach">{curV.approach}</div>
                <div className="version-why">{curV.why}</div>
                <div className="version-date">{curV.date}</div>
                <div className="row-actions">
                  <button type="button" className="icon-btn" onClick={() => onStartEditVersion(curV)}>edit</button>
                </div>
              </div>
            )
          )}
          {!editVersionId && !showVersionForm && (
            <button type="button" className="btn-primary" style={{ marginTop: '1rem' }} onClick={onShowVersionForm}>
              + upgrade approach
            </button>
          )}
          {showVersionForm && (
            <VersionForm
              approach={vForm.approach}
              why={vForm.why}
              onApproach={(v) => setVForm((f) => ({ ...f, approach: v }))}
              onWhy={(v) => setVForm((f) => ({ ...f, why: v }))}
              onSave={onSaveVersion}
              onCancel={onCancelVersionForm}
              title="new version"
            />
          )}
        </>
      )}
      {tab === 'history' && (
        <VersionList
          play={play}
          versions={rev}
          editVersionId={editVersionId}
          vForm={vForm}
          setVForm={setVForm}
          onStartEditVersion={onStartEditVersion}
          onSaveVersionEdit={onSaveVersionEdit}
          onCancelVersionEdit={onCancelVersionEdit}
          onConfirmDeleteVersion={onConfirmDeleteVersion}
          onDoDeleteVersion={onDoDeleteVersion}
          onCancelConfirmDeleteVersion={onCancelConfirmDeleteVersion}
          confirmDeleteVersionId={confirmDeleteVersionId}
        />
      )}
      {tab === 'metrics' && play.metric && (
        <MetricsTab
          metrics={play.metrics || []}
          metricLabel={play.metric}
          onLogMetric={onLogMetric}
          editMetricId={editMetricId}
          onStartEditMetric={onStartEditMetric}
          onCancelEditMetric={onCancelEditMetric}
          onSaveMetricEdit={onSaveMetricEdit}
          onDeleteMetric={onDeleteMetric}
        />
      )}
    </>
  )
}
