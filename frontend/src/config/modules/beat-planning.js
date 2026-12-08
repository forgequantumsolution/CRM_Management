export default {
  entity: 'Beat', idPrefix: 'B', subtitle: 'Plan routes so every outlet is covered on the right day.', primaryAction: 'Create Beat',
  titleKey: 'name', subtitleKey: 'region', statusKey: 'status',
  computed: { outletCount: (r) => (r.outlets || []).length },
  stats: [
    { label: 'Total Beats', icon: 'Route' },
    { label: 'Active Beats', icon: 'Navigation', where: { status: 'Active' } },
    { label: 'Outlets Planned', icon: 'Store', metric: 'sum', key: 'outletCount' },
    { label: 'Outlets Covered', icon: 'Target', metric: 'sum', key: 'covered' },
  ],
  charts: [
    { title: 'Outlets per agent', type: 'bar', groupBy: 'agent', metric: 'sum', key: 'outletCount' },
    { title: 'Beats by status', type: 'pie', groupBy: 'status' },
  ],
  columns: [
    { key: 'name', label: 'Beat', type: 'bold', sortable: true },
    { key: 'agent', label: 'Agent', type: 'avatar' },
    { key: 'region', label: 'Region' },
    { key: 'frequency', label: 'Frequency', type: 'muted' },
    { key: 'covered', label: 'Coverage', type: 'progress', totalKey: 'outletCount' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [{ key: 'status', label: 'Status', options: ['Planned', 'Active', 'Paused', 'Completed'] }],
  actions: [
    { label: 'Activate', icon: 'Play', set: { status: 'Active' }, when: { status: ['Planned', 'Paused'] } },
    { label: 'Pause', icon: 'Pause', set: { status: 'Paused' }, when: { status: 'Active' }, variant: 'outline' },
    { label: 'Mark Completed', icon: 'CircleCheck', set: { status: 'Completed' }, when: { status: 'Active' }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Beat details', fields: [
      { name: 'name', label: 'Beat name', type: 'text', required: true, placeholder: 'e.g. Andheri Retail Beat' },
      { name: 'agent', label: 'Assigned agent', type: 'select', optionsFrom: 'employees', required: true },
      { name: 'region', label: 'Region', type: 'text', required: true },
      { name: 'startPoint', label: 'Start point', type: 'text', placeholder: 'e.g. Andheri Office' },
      { name: 'status', label: 'Status', type: 'select', options: ['Planned', 'Active', 'Paused', 'Completed'], default: 'Planned', required: true },
      { name: 'startDate', label: 'Start date', type: 'date', default: 'today', required: true },
    ] },
    { title: 'Schedule', fields: [
      { name: 'frequency', label: 'Frequency', type: 'radio', options: ['Daily', 'Weekly', 'Fortnightly', 'Monthly'], default: 'Weekly', required: true },
      { name: 'days', label: 'Visit days', type: 'multiselect', options: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], required: true, showIf: { field: 'frequency', equals: 'Weekly' } },
      { name: 'endDate', label: 'End date', type: 'date', help: 'Leave empty for an ongoing beat' },
      { name: 'optimiseRoute', label: 'Optimise route order', type: 'switch', default: true, description: 'Reorder outlets for the shortest travel' },
    ] },
    { title: 'Outlets', description: 'Outlets to visit on this beat, in order.', fields: [
      { name: 'outlets', label: 'Outlet list', type: 'lineItems', itemLabel: 'outlet', required: true, columns: [
        { name: 'outlet', label: 'Outlet name', placeholder: 'Shop name' },
        { name: 'address', label: 'Address', width: 220 },
        { name: 'priority', label: 'Priority', type: 'select', options: ['High', 'Medium', 'Low'], width: 120 },
        { name: 'minutes', label: 'Mins', type: 'number', width: 80 },
      ] },
      { name: 'notes', label: 'Notes for agent', type: 'textarea', rows: 2 },
    ] },
  ] },
}
