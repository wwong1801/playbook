export default function AreaEditForm({
  area,
  editAreaName,
  onEditAreaName,
  onSave,
  onCancel,
  onConfirmDelete,
  onDoDelete,
  onCancelConfirmDelete,
  confirmDeleteId,
}) {
  return (
    <div className="form-wrap">
      <div className="form-title">edit area</div>
      <div className="form-row">
        <label>Name</label>
        <input
          type="text"
          value={editAreaName}
          onChange={(e) => onEditAreaName(e.target.value)}
        />
      </div>
      <div className="form-actions">
        <button type="button" className="btn-primary" onClick={onSave}>update</button>
        <button type="button" className="btn-secondary" onClick={onCancel}>cancel</button>
        <button type="button" className="btn-danger" onClick={onConfirmDelete}>delete area</button>
      </div>
      {confirmDeleteId && (
        <div className="confirm-box">
          <p>Delete area? Plays inside will become uncategorised.</p>
          <div className="form-actions">
            <button type="button" className="btn-danger" onClick={onDoDelete}>yes, delete</button>
            <button type="button" className="btn-secondary" onClick={onCancelConfirmDelete}>cancel</button>
          </div>
        </div>
      )}
    </div>
  )
}
