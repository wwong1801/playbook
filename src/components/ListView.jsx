import { sortedAreas, playsInArea, currentVersion } from '../App'
import AreaBlock from './AreaBlock'
import AreaEditForm from './AreaEditForm'

export default function ListView({
  areas,
  plays,
  search,
  onSearch,
  showNewArea,
  newAreaName,
  onNewAreaName,
  onToggleNewArea,
  onSaveNewArea,
  onOpenNewPlay,
  onToggleArea,
  onEditArea,
  onOpenDetail,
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
  const q = (search || '').toLowerCase()
  const sorted = sortedAreas(areas)

  return (
    <>
      <div className="header">
        <h1>My playbook</h1>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn-secondary" onClick={onToggleNewArea}>+ area</button>
          <button type="button" className="btn-primary" onClick={onOpenNewPlay}>+ play</button>
        </div>
      </div>
      <input
        className="search-bar"
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      {showNewArea && (
        <div className="add-area-row">
          <input
            type="text"
            placeholder="Area name e.g. Lose Weight"
            value={newAreaName}
            onChange={(e) => onNewAreaName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSaveNewArea()}
            autoFocus
          />
          <button type="button" className="btn-primary" onClick={onSaveNewArea}>add</button>
          <button type="button" className="btn-secondary" onClick={onToggleNewArea}>cancel</button>
        </div>
      )}
      <div id="areas-list">
        {sorted.map((area) => {
          const areaPlays = playsInArea(plays, area.id).filter(
            (p) => !q || p.title?.toLowerCase().includes(q) || (p.goal && p.goal.toLowerCase().includes(q))
          )
          return (
            <AreaBlock
              key={area.id}
              area={area}
              plays={areaPlays}
              onToggle={onToggleArea}
              onEdit={onEditArea}
              onOpenDetail={onOpenDetail}
              currentVersion={currentVersion}
              editAreaId={editAreaId}
              editAreaName={editAreaName}
              onEditAreaName={onEditAreaName}
              onSaveAreaEdit={onSaveAreaEdit}
              onCancelAreaEdit={onCancelAreaEdit}
              confirmDeleteAreaId={confirmDeleteAreaId}
              onConfirmDeleteArea={onConfirmDeleteArea}
              onDoDeleteArea={onDoDeleteArea}
              onCancelConfirmDeleteArea={onCancelConfirmDeleteArea}
            />
          )
        })}
      </div>
    </>
  )
}
