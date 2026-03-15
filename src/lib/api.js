import { supabase } from './supabase'

/**
 * Fetch all areas ordered by "order" column.
 */
export async function fetchAreas() {
  const { data, error } = await supabase
    .from('areas')
    .select('*')
    .order('order', { ascending: true })
  if (error) throw error
  return data || []
}

/**
 * Fetch all plays with their versions and metrics (nested).
 * Supabase returns arrays for versions and metrics when using the select below.
 */
export async function fetchPlays() {
  const { data, error } = await supabase
    .from('plays')
    .select(`
      *,
      versions (*),
      metrics (*)
    `)
    .order('order', { ascending: true })
  if (error) throw error
  return data || []
}

/**
 * Toggle area open state.
 */
export async function updateAreaOpen(id, open) {
  const { error } = await supabase.from('areas').update({ open }).eq('id', id)
  if (error) throw error
}

/**
 * Create a new area.
 */
export async function createArea(name, order) {
  const { data, error } = await supabase
    .from('areas')
    .insert({ name, order, open: true })
    .select('id')
    .single()
  if (error) throw error
  return data.id
}

/**
 * Update area name and optionally order.
 */
export async function updateArea(id, updates) {
  const { error } = await supabase.from('areas').update(updates).eq('id', id)
  if (error) throw error
}

/**
 * Delete an area. Caller may want to unlink plays first (set area_id to null if allowed).
 */
export async function deleteArea(id) {
  const { error } = await supabase.from('areas').delete().eq('id', id)
  if (error) throw error
}

/**
 * Reorder areas: update "order" for each.
 */
export async function reorderAreas(areaIdsInOrder) {
  for (let i = 0; i < areaIdsInOrder.length; i++) {
    const { error } = await supabase
      .from('areas')
      .update({ order: i })
      .eq('id', areaIdsInOrder[i])
    if (error) throw error
  }
}

/**
 * Create a new play with an initial version.
 */
export async function createPlay({ area_id, order, title, goal, metric, approach, why }) {
  const created_at = new Date().toISOString().split('T')[0]
  const { data: playData, error: playError } = await supabase
    .from('plays')
    .insert({ area_id: area_id || null, order, title, goal, metric: metric === undefined || metric === null ? '' : metric, created_at })
    .select('id')
    .single()
  if (playError) throw playError
  const play_id = playData.id
  await supabase.from('versions').insert({
    play_id,
    approach,
    why,
    date: created_at,
    current: true,
  })
  return play_id
}

/**
 * Update play fields.
 */
export async function updatePlay(id, updates) {
  const { error } = await supabase.from('plays').update(updates).eq('id', id)
  if (error) throw error
}

/**
 * Delete a play (versions and metrics are usually deleted by DB cascade if FK is set).
 */
export async function deletePlay(id) {
  const { error } = await supabase.from('plays').delete().eq('id', id)
  if (error) throw error
}

/**
 * Move play to another area and set order.
 */
export async function movePlay(playId, area_id, order) {
  await updatePlay(playId, { area_id, order })
}

/**
 * Reorder plays within an area.
 */
export async function reorderPlays(playIdsInOrder, area_id) {
  for (let i = 0; i < playIdsInOrder.length; i++) {
    const { error } = await supabase
      .from('plays')
      .update({ order: i, area_id })
      .eq('id', playIdsInOrder[i])
    if (error) throw error
  }
}

/**
 * Add a new version and set it as current (unset current on others).
 */
export async function createVersion(play_id, approach, why) {
  const date = new Date().toISOString().split('T')[0]
  await supabase.from('versions').update({ current: false }).eq('play_id', play_id)
  const { error } = await supabase
    .from('versions')
    .insert({ play_id, approach, why, date, current: true })
  if (error) throw error
}

/**
 * Update a version.
 */
export async function updateVersion(id, updates) {
  const { error } = await supabase.from('versions').update(updates).eq('id', id)
  if (error) throw error
}

/**
 * Delete a version.
 */
export async function deleteVersion(id) {
  const { error } = await supabase.from('versions').delete().eq('id', id)
  if (error) throw error
}

/**
 * Set one version as current (unset others).
 */
export async function setCurrentVersion(play_id, versionId) {
  await supabase.from('versions').update({ current: false }).eq('play_id', play_id)
  const { error } = await supabase.from('versions').update({ current: true }).eq('id', versionId)
  if (error) throw error
}

/**
 * Add a metric entry for a play.
 */
export async function createMetric(play_id, label, value) {
  const date = new Date().toISOString().split('T')[0]
  const { error } = await supabase.from('metrics').insert({ play_id, label, value, date })
  if (error) throw error
}

/**
 * Update a metric.
 */
export async function updateMetric(id, updates) {
  const { error } = await supabase.from('metrics').update(updates).eq('id', id)
  if (error) throw error
}

/**
 * Delete a metric.
 */
export async function deleteMetric(id) {
  const { error } = await supabase.from('metrics').delete().eq('id', id)
  if (error) throw error
}
