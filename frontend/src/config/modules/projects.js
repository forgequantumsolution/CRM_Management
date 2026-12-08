/**
 * Project pipeline: Enquiry → Site Visit → Proposal → Under Discussion → Won → I&C → Completed
 * (Lost and Hold are side exits). Shown as a Kanban board and as a table.
 */
const STAGES = ['Enquiry', 'Site Visit', 'Proposal', 'Under Discussion', 'Won', 'Lost', 'Hold', 'I&C', 'Completed']
const OPEN = ['Enquiry', 'Site Visit', 'Proposal', 'Under Discussion']

export default {
  entity: 'Project', idPrefix: 'PRJ', subtitle: 'Every solar project from enquiry to completion, with stage history, capacity and value.', primaryAction: 'New Project',
  titleKey: 'name', subtitleKey: 'customer', statusKey: 'stage',
  stats: [
    { label: 'Active Projects', icon: 'FolderKanban', where: { stage: OPEN } },
    { label: 'Total Capacity (kW)', icon: 'Sun', metric: 'sum', key: 'capacityKw', where: { stage: ['Won', 'I&C', 'Completed'] }, format: 'number' },
    { label: 'Pipeline Value', icon: 'Wallet', metric: 'sum', key: 'value', where: { stage: OPEN }, format: 'currency' },
    { label: 'Won', icon: 'Trophy', where: { stage: 'Won' } },
  ],
  charts: [
    { title: 'Project value by stage', type: 'bar', groupBy: 'stage', metric: 'sum', key: 'value' },
    { title: 'Residential vs. Commercial', type: 'pie', groupBy: 'type' },
  ],
  columns: [
    { key: 'id', label: 'Project ID', type: 'muted', sortable: true },
    { key: 'name', label: 'Project', type: 'bold', sortable: true },
    { key: 'customer', label: 'Customer' },
    { key: 'type', label: 'Type', type: 'status' },
    { key: 'capacityKw', label: 'kW', type: 'number', sortable: true, align: 'right' },
    { key: 'value', label: 'Value', type: 'currency', sortable: true, align: 'right' },
    { key: 'owner', label: 'Owner', type: 'avatar' },
    { key: 'stage', label: 'Stage', type: 'status' },
  ],
  filters: [
    { key: 'stage', label: 'Stage', options: STAGES },
    { key: 'type', label: 'Type', options: ['Residential', 'Commercial'] },
    { key: 'owner', label: 'Owner', optionsFrom: 'employees' },
  ],
  board: { groupBy: 'stage', columns: STAGES },
  actions: [
    { label: 'Move to Proposal', icon: 'FileSignature', set: { stage: 'Proposal' }, when: { stage: ['Site Visit'] } },
    { label: 'Mark Won', icon: 'Trophy', set: { stage: 'Won' }, when: { stage: ['Proposal', 'Under Discussion'] }, note: 'Project won 🎉' },
    { label: 'Put on Hold', icon: 'Pause', set: { stage: 'Hold' }, when: { stage: OPEN }, variant: 'outline' },
    { label: 'Mark Lost', icon: 'CircleX', set: { stage: 'Lost', lostReason: 'Chose competitor' }, when: { stage: OPEN }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Project', fields: [
      { name: 'name', label: 'Project name', type: 'text', required: true, span: 'full', placeholder: 'e.g. Sunrise Retail Rooftop' },
      { name: 'customer', label: 'Customer', type: 'select', optionsFrom: 'customers', required: true },
      { name: 'type', label: 'Project type', type: 'radio', required: true, options: ['Residential', 'Commercial'], default: 'Commercial' },
      { name: 'city', label: 'Site city', type: 'text', required: true },
      { name: 'capacityKw', label: 'System size (kW)', type: 'number', required: true, min: 1, unit: 'kW' },
      { name: 'value', label: 'Project value', type: 'currency', min: 0 },
    ] },
    { title: 'Stage & ownership', fields: [
      { name: 'stage', label: 'Stage', type: 'select', required: true, options: STAGES, default: 'Enquiry' },
      { name: 'owner', label: 'Project owner', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
      { name: 'startDate', label: 'Start date', type: 'date' },
      { name: 'expectedClose', label: 'Expected close', type: 'date' },
      { name: 'lostReason', label: 'Lost reason', type: 'select', options: ['Price too high', 'Chose competitor', 'No budget', 'No response'], showIf: { field: 'stage', equals: 'Lost' } },
      { name: 'notes', label: 'Remarks', type: 'textarea', rows: 3 },
    ] },
  ] },
}
