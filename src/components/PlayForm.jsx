import { sortedAreas } from '../App'

export default function PlayForm({
  form,
  setForm,
  areas,
  isEdit,
  editPlayId,
  onSave,
  onCancel,
  onConfirmDelete,
  onDoDelete,
  onCancelConfirmDelete,
  confirmDeleteId,
}) {
  const sorted = sortedAreas(areas)

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  return (
    <div className="form-wrap">
      <div className="form-title">{isEdit ? 'edit play' : 'new play'}</div>
      <div className="form-row">
        <label>Area</label>
        <select value={form.area_id} onChange={(e) => update('area_id', e.target.value)}>
          {sorted.map((a) => (
            <option key={a.id} value={a.id}>{a.name}</option>
          ))}
        </select>
      </div>
      <div className="form-row">
        <label>Title</label>
        <input
          type="text"
          value={form.title}
          placeholder="e.g. Lunch"
          onChange={(e) => update('title', e.target.value)}
        />
      </div>
      <div className="form-row">
        <label>Goal</label>
        <input
          type="text"
          value={form.goal}
          placeholder="What are you trying to achieve?"
          onChange={(e) => update('goal', e.target.value)}
        />
      </div>
      <div className="form-row">
        <label>Key metric (optional)</label>
        <input
          type="text"
          value={form.metric}
          placeholder="e.g. kg lost"
          onChange={(e) => update('metric', e.target.value)}
        />
      </div>
      {!isEdit && (
        <>
          <div className="form-row">
            <label>Current best approach</label>
            <textarea
              placeholder="What are you doing now?"
              value={form.approach}
              onChange={(e) => update('approach', e.target.value)}
            />
          </div>
          <div className="form-row">
            <label>Why it works</label>
            <textarea
              placeholder="Why this over previous?"
              value={form.why}
              onChange={(e) => update('why', e.target.value)}
            />
          </div>
        </>
      )}
      <div className="form-actions">
        <button type="button" className="btn-primary" onClick={onSave}>
          {isEdit ? 'update' : 'save play'}
        </button>
        <button type="button" className="btn-secondary" onClick={onCancel}>cancel</button>
        {isEdit && editPlayId && (
          <button type="button" className="btn-danger" onClick={() => onConfirmDelete(editPlayId)}>delete</button>
        )}
      </div>
      {confirmDeleteId && (
        <div className="confirm-box">
          <p>Delete this play and all its history?</p>
          <div className="form-actions">
            <button type="button" className="btn-danger" onClick={onDoDelete}>yes, delete</button>
            <button type="button" className="btn-secondary" onClick={onCancelConfirmDelete}>cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}
