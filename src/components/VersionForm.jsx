export default function VersionForm({
  approach,
  why,
  onApproach,
  onWhy,
  onSave,
  onCancel,
  title,
}) {
  return (
    <div className="form-wrap">
      <div className="form-title">{title}</div>
      <div className="form-row">
        <label>{title === 'new version' ? 'New approach' : 'Approach'}</label>
        <textarea
          placeholder="What are you doing now?"
          value={approach}
          onChange={(e) => onApproach(e.target.value)}
        />
      </div>
      <div className="form-row">
        <label>{title === 'new version' ? 'Why you upgraded' : 'Notes'}</label>
        <textarea
          placeholder={title === 'new version' ? 'What was wrong with before?' : ''}
          value={why}
          onChange={(e) => onWhy(e.target.value)}
        />
      </div>
      <div className="form-actions">
        <button type="button" className="btn-primary" onClick={onSave}>
          {title === 'new version' ? 'save version' : 'update'}
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel}>cancel</button>
      </div>
    </div>
  )
}
