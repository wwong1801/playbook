export default function VersionList({
  play,
  versions,
  editVersionId,
  vForm,
  setVForm,
  onStartEditVersion,
  onSaveVersionEdit,
  onCancelVersionEdit,
  onConfirmDeleteVersion,
  onDoDeleteVersion,
  onCancelConfirmDeleteVersion,
  confirmDeleteVersionId,
}) {
  const total = versions.length

  return (
    <div className="version-list">
      {versions.map((v, i) => (
        <div key={v.id}>
          {i > 0 && <div className="connector" />}
          {editVersionId === v.id ? (
            <div className="form-wrap">
              <div className="form-title">edit version</div>
              <div className="form-row">
                <label>Approach</label>
                <textarea
                  value={vForm.approach}
                  onChange={(e) => setVForm((f) => ({ ...f, approach: e.target.value }))}
                />
              </div>
              <div className="form-row">
                <label>Notes</label>
                <textarea
                  value={vForm.why}
                  onChange={(e) => setVForm((f) => ({ ...f, why: e.target.value }))}
                />
              </div>
              <div className="form-actions">
                <button type="button" className="btn-primary" onClick={onSaveVersionEdit}>update</button>
                <button type="button" className="btn-secondary" onClick={onCancelVersionEdit}>cancel</button>
              </div>
            </div>
          ) : (
            <div className={`version-item ${v.current ? 'current' : ''}`}>
              {v.current && <span className="badge" style={{ position: 'absolute', top: 10, right: 10 }}>current</span>}
              <div className="version-label">v{total - i}</div>
              <div className="version-approach">{v.approach}</div>
              <div className="version-why">
                {v.current ? v.why : `moved on because: ${v.why || ''}`}
              </div>
              <div className="version-date">{v.date}</div>
              <div className="row-actions">
                <button type="button" className="icon-btn" onClick={() => onStartEditVersion(v)}>edit</button>
                {!v.current && (
                  <button type="button" className="icon-btn del" onClick={() => onConfirmDeleteVersion(v.id)}>delete</button>
                )}
              </div>
              {confirmDeleteVersionId === v.id && (
                <div className="confirm-box">
                  <p>Delete this version?</p>
                  <div className="form-actions">
                    <button type="button" className="btn-danger" onClick={onDoDeleteVersion}>yes, delete</button>
                    <button type="button" className="btn-secondary" onClick={onCancelConfirmDeleteVersion}>cancel</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
