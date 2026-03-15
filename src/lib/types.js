/**
 * Types matching your Supabase tables: areas, plays, versions, metrics.
 * Row types use snake_case as returned by Supabase; we map to camelCase in the app where helpful.
 */

/** @typedef { { id: string, name: string, order: number, open: boolean } } Area */
/** @typedef { { id: string, area_id: string, order: number, title: string, goal: string, metric: string | null, created_at: string } } Play */
/** @typedef { { id: string, play_id: string, approach: string, why: string, date: string, current: boolean } } Version */
/** @typedef { { id: string, play_id: string, label: string, value: string, date: string } } Metric */

export default {}
