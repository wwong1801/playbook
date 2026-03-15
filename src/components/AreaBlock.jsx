import PlayCard from './PlayCard'
import AreaEditForm from './AreaEditForm'

export default function AreaBlock({
  area,
  plays,
  onToggle,
  onEdit,
  onOpenDetail,
  currentVersion,
  editAreaId,
  editAreaName,
  onEditAreaName,
  onSaveAreaEdit,
  onCancelAreaEdit,
  confirmDeleteAreaId,
  onConfirmDeleteArea,
  onDoDeleteArea,
  onCancelConfirmDeleteArea,
}) {
  const isOpen = area.open !== false
  const isEditing = editAreaId === area.id

  return (
    <div className="area-block" data-area-id={area.id}>
      <div className="area-header">
        <span className="drag-handle">⠿</span>
        <span className="area-name">{area.name}</span>
        <button
          type="button"
          className="icon-btn"
          onClick={(e) => { e.stopPropagation(); onEdit(area.id) }}
        >
          edit
        </button>
        <button type="button" className="area-toggle" onClick={() => onToggle(area.id)}>
          {isOpen ? '▾' : '▸'}
        </button>
      </div>
      {isOpen && (
        <div className="area-drop-zone" data-drop-area={area.id}>
          {plays.map((play) => {
            const cur = currentVersion(play)
            return (
              <PlayCard
                key={play.id}
                play={play}
                currentVersion={cur}
                onClick={() => onOpenDetail(play.id)}
              />
            )
          })}
          {plays.length === 0 && <div className="empty">No plays yet</div>}
        </div>
      )}
      {isEditing && (
        <AreaEditForm
          area={area}
          editAreaName={editAreaName}
          onEditAreaName={onEditAreaName}
          onSave={onSaveAreaEdit}
          onCancel={onCancelAreaEdit}
          onConfirmDelete={onConfirmDeleteArea}
          onDoDelete={onDoDeleteArea}
          onCancelConfirmDelete={onCancelConfirmDeleteArea}
          confirmDeleteId={confirmDeleteAreaId}
        />
      )}
    </div>
  )
}
