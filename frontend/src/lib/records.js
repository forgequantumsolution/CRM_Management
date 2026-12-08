import { matches } from './metrics'

/** Replace tokens in an action's `set`: '$user' -> current user's name, '$now' -> ISO timestamp. */
export const resolveSet = (set, user) =>
  Object.fromEntries(Object.entries(set).map(([k, v]) => [k, v === '$user' ? user?.name : v === '$now' ? new Date().toISOString() : v]))

/** Actions from a module config that apply to this record. */
export const availableActions = (config, record) => (config.actions || []).filter((a) => !a.when || matches(record, a.when))

export const recordTitle = (config, r) => r?.[config.titleKey] || r?.id
