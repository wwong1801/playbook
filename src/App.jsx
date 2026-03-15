import { useState, useEffect, useCallback } from 'react'
import * as api from './lib/api'
import ListView from './components/ListView'
import DetailView from './components/DetailView'
import PlayForm from './components/PlayForm'
import './App.css'

/** Get current version for a play (current flag or last) */
export function currentVersion(play) {
  const versions = play?.versions || []
  return versions.find((v) => v.current) || versions[versions.length - 1]
}

/** Sorted areas by order */
export function sortedAreas(areas) {
  return [...(areas || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
}

/** Plays in an area, sorted by order */
export function playsInArea(plays, areaId) {
  return [...(plays || [])]
    .filter((p) => p.area_id === areaId)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
}

export default function App() {
  const [view, setView] = useState('list')
  const [activePlayId, setActivePlayId] = useState(null)
  const [areas, setAreas] = useState([])
  const [plays, setPlays] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [tab, setTab] = useState('current')
  const [showNewArea, setShowNewArea] = useState(false)
  const [newAreaName, setNewAreaName] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editPlayId, setEditPlayId] = useState(null)
  const [editAreaId, setEditAreaId] = useState(null)
  const [editAreaName, setEditAreaName] = useState('')
  const [editVersionId, setEditVersionId] = useState(null)
  const [editMetricId, setEditMetricId] = useState(null)
  const [confirmDeletePlayId, setConfirmDeletePlayId] = useState(null)
  const [confirmDeleteVersionId, setConfirmDeleteVersionId] = useState(null)
  const [confirmDeleteAreaId, setConfirmDeleteAreaId] = useState(null)
  const [showVersionForm, setShowVersionForm] = useState(false)
  const [form, setForm] = useState({ title: '', goal: '', metric: '', approach: '', why: '', area_id: '' })
  const [vForm, setVForm] = useState({ approach: '', why: '' })

  const loadData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [areasData, playsData] = await Promise.all([api.fetchAreas(), api.fetchPlays()])
      setAreas(areasData || [])
      setPlays((playsData || []).map((p) => ({ ...p, versions: p.versions || [], metrics: p.metrics || [] })))
    } catch (err) {
      setError(err.message || 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData])

  const openDetail = (playId) => {
    setActivePlayId(playId)
    setView('detail')
    setTab('current')
    setShowVersionForm(false)
    setEditVersionId(null)
    setEditMetricId(null)
    setEditPlayId(null)
    setConfirmDeletePlayId(null)
    setConfirmDeleteVersionId(null)
  }

  const goBack = () => {
    setView('list')
    setActivePlayId(null)
  }

  const openNewPlay = () => {
    setEditPlayId(null)
    setForm({ title: '', goal: '', metric: '', approach: '', why: '', area_id: sortedAreas(areas)[0]?.id || '' })
    setShowForm(true)
  }

  const cancelForm = () => {
    setShowForm(false)
    setEditPlayId(null)
    setConfirmDeletePlayId(null)
  }

  const startEditPlay = (play) => {
    setEditPlayId(play.id)
    setForm({
      title: play.title,
      goal: play.goal || '',
      metric: play.metric || '',
      approach: '',
      why: '',
      area_id: play.area_id,
    })
    setShowForm(true)
    setConfirmDeletePlayId(null)
  }

  const savePlay = async () => {
    if (!form.title?.trim()) return
    try {
      if (editPlayId) {
        await api.updatePlay(editPlayId, {
          title: form.title.trim(),
          goal: form.goal.trim(),
          metric: form.metric?.trim() ?? '',
          area_id: form.area_id,
        })
        setEditPlayId(null)
        setShowForm(false)
      } else {
        if (!form.approach?.trim()) return
        const order = playsInArea(plays, form.area_id).length
        await api.createPlay({
          area_id: form.area_id,
          order,
          title: form.title.trim(),
          goal: form.goal.trim(),
          metric: form.metric?.trim() ?? '',
          approach: form.approach.trim(),
          why: form.why.trim(),
        })
        setShowForm(false)
      }
      setForm({ title: '', goal: '', metric: '', approach: '', why: '', area_id: '' })
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  const confirmDeletePlay = (id) => setConfirmDeletePlayId(id)
  const cancelConfirmDeletePlay = () => setConfirmDeletePlayId(null)

  const doDeletePlay = async () => {
    if (!confirmDeletePlayId) return
    try {
      await api.deletePlay(confirmDeletePlayId)
      setConfirmDeletePlayId(null)
      setEditPlayId(null)
      setShowForm(false)
      setView('list')
      setActivePlayId(null)
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  const toggleArea = async (areaId) => {
    const area = areas.find((a) => a.id === areaId)
    if (!area) return
    const open = !(area.open !== false)
    try {
      await api.updateAreaOpen(areaId, open)
      setAreas((prev) => prev.map((a) => (a.id === areaId ? { ...a, open } : a)))
    } catch (err) {
      setError(err.message)
    }
  }

  const toggleNewArea = () => {
    setShowNewArea((s) => !s)
    setNewAreaName('')
  }

  const saveNewArea = async () => {
    if (!newAreaName?.trim()) return
    try {
      await api.createArea(newAreaName.trim(), areas.length)
      setShowNewArea(false)
      setNewAreaName('')
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  const editArea = (areaId) => {
    const area = areas.find((a) => a.id === areaId)
    if (area) {
      setEditAreaId(areaId)
      setEditAreaName(area.name)
      setConfirmDeleteAreaId(null)
    }
  }

  const saveAreaEdit = async () => {
    if (!editAreaId) return
    if (editAreaName?.trim()) {
      try {
        await api.updateArea(editAreaId, { name: editAreaName.trim() })
        setAreas((prev) => prev.map((a) => (a.id === editAreaId ? { ...a, name: editAreaName.trim() } : a)))
      } catch (err) {
        setError(err.message)
        return
      }
    }
    setEditAreaId(null)
    setConfirmDeleteAreaId(null)
  }

  const cancelAreaEdit = () => {
    setEditAreaId(null)
    setConfirmDeleteAreaId(null)
  }

  const confirmDeleteArea = () => setConfirmDeleteAreaId(editAreaId)

  const doDeleteArea = async () => {
    if (!confirmDeleteAreaId) return
    try {
      const playIds = plays.filter((p) => p.area_id === confirmDeleteAreaId).map((p) => p.id)
      for (const id of playIds) await api.updatePlay(id, { area_id: null })
      await api.deleteArea(confirmDeleteAreaId)
      setEditAreaId(null)
      setConfirmDeleteAreaId(null)
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  const saveVersion = async () => {
    if (!vForm.approach?.trim() || !activePlayId) return
    try {
      await api.createVersion(activePlayId, vForm.approach.trim(), vForm.why.trim())
      setShowVersionForm(false)
      setVForm({ approach: '', why: '' })
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  const startEditVersion = (version) => {
    setEditVersionId(version.id)
    setVForm({ approach: version.approach, why: version.why || '' })
    setShowVersionForm(false)
  }

  const cancelVersionEdit = () => setEditVersionId(null)

  const saveVersionEdit = async () => {
    if (!editVersionId) return
    try {
      await api.updateVersion(editVersionId, {
        approach: vForm.approach?.trim(),
        why: vForm.why?.trim(),
      })
      setEditVersionId(null)
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  const confirmDeleteVersion = (id) => setConfirmDeleteVersionId(id)
  const cancelConfirmDeleteVersion = () => setConfirmDeleteVersionId(null)

  const doDeleteVersion = async () => {
    if (!confirmDeleteVersionId) return
    try {
      await api.deleteVersion(confirmDeleteVersionId)
      setConfirmDeleteVersionId(null)
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  const logMetric = async () => {
    const play = plays.find((p) => p.id === activePlayId)
    if (!play?.metric) return
    const val = window.prompt(`Log ${play.metric}:`)
    if (val == null) return
    try {
      await api.createMetric(activePlayId, play.metric, val.trim())
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  const startEditMetric = (metricId) => setEditMetricId(metricId)
  const cancelEditMetric = () => setEditMetricId(null)

  const saveMetricEdit = async (metricId, value) => {
    try {
      await api.updateMetric(metricId, { value })
      setEditMetricId(null)
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  const deleteMetricById = async (metricId) => {
    try {
      await api.deleteMetric(metricId)
      setEditMetricId(null)
      await loadData()
    } catch (err) {
      setError(err.message)
    }
  }

  const activePlay = plays.find((p) => p.id === activePlayId)

  if (loading) return <div className="wrap"><p className="empty">Loading…</p></div>
  if (error) return <div className="wrap"><p className="empty" style={{ color: '#a32d2d' }}>{error}</p></div>

  return (
    <div className="wrap">
      {view === 'list' && (
        <>
          <ListView
            areas={areas}
            plays={plays}
            search={search}
            onSearch={setSearch}
            showNewArea={showNewArea}
            newAreaName={newAreaName}
            onNewAreaName={setNewAreaName}
            onToggleNewArea={toggleNewArea}
            onSaveNewArea={saveNewArea}
            onOpenNewPlay={openNewPlay}
            onToggleArea={toggleArea}
            onEditArea={editArea}
            onOpenDetail={openDetail}
            editAreaId={editAreaId}
            editAreaName={editAreaName}
            onEditAreaName={setEditAreaName}
            onSaveAreaEdit={saveAreaEdit}
            onCancelAreaEdit={cancelAreaEdit}
            confirmDeleteAreaId={confirmDeleteAreaId}
            onConfirmDeleteArea={confirmDeleteArea}
            onDoDeleteArea={doDeleteArea}
            onCancelConfirmDeleteArea={() => setConfirmDeleteAreaId(null)}
          />
          {showForm && (
            <PlayForm
              form={form}
              setForm={setForm}
              areas={areas}
              isEdit={!!editPlayId}
              editPlayId={editPlayId}
              onSave={savePlay}
              onCancel={cancelForm}
              onConfirmDelete={confirmDeletePlay}
              onDoDelete={doDeletePlay}
              onCancelConfirmDelete={cancelConfirmDeletePlay}
              confirmDeleteId={confirmDeletePlayId}
            />
          )}
        </>
      )}
      {view === 'detail' && activePlay && (
        <DetailView
          play={activePlay}
          area={areas.find((a) => a.id === activePlay.area_id)}
          tab={tab}
          onSetTab={setTab}
          onBack={goBack}
          onEditPlay={() => startEditPlay(activePlay)}
          showForm={showForm && editPlayId === activePlay.id}
          form={form}
          setForm={setForm}
          onSavePlay={savePlay}
          onCancelForm={cancelForm}
          onConfirmDeletePlay={confirmDeletePlay}
          onDoDeletePlay={doDeletePlay}
          onCancelConfirmDeletePlay={cancelConfirmDeletePlay}
          confirmDeletePlayId={confirmDeletePlayId}
          editVersionId={editVersionId}
          vForm={vForm}
          setVForm={setVForm}
          showVersionForm={showVersionForm}
          onShowVersionForm={() => setShowVersionForm(true)}
          onCancelVersionForm={() => setShowVersionForm(false)}
          onSaveVersion={saveVersion}
          onStartEditVersion={startEditVersion}
          onCancelVersionEdit={cancelVersionEdit}
          onSaveVersionEdit={saveVersionEdit}
          confirmDeleteVersionId={confirmDeleteVersionId}
          onConfirmDeleteVersion={confirmDeleteVersion}
          onDoDeleteVersion={doDeleteVersion}
          onCancelConfirmDeleteVersion={cancelConfirmDeleteVersion}
          onLogMetric={logMetric}
          editMetricId={editMetricId}
          onStartEditMetric={startEditMetric}
          onCancelEditMetric={cancelEditMetric}
          onSaveMetricEdit={saveMetricEdit}
          onDeleteMetric={deleteMetricById}
          playForm={
            showForm && editPlayId === activePlay.id ? (
              <PlayForm
                form={form}
                setForm={setForm}
                areas={areas}
                isEdit={true}
                editPlayId={activePlay.id}
                onSave={savePlay}
                onCancel={cancelForm}
                onConfirmDelete={confirmDeletePlay}
                onDoDelete={doDeletePlay}
                onCancelConfirmDelete={cancelConfirmDeletePlay}
                confirmDeleteId={confirmDeletePlayId}
              />
            ) : null
          }
        />
      )}
    </div>
  )
}
