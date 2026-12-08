/**
 * O&M: corrective and preventive maintenance, inspections, cleaning and AMC visits.
 * Shown as a table, a board and a calendar (see `calendar`).
 */
const STATUSES = ['Requested', 'Scheduled', 'In Progress', 'Completed', 'Rescheduled', 'Overdue', 'Cancelled']

export default {
  entity: 'O&M Visit', idPrefix: 'OM', subtitle: 'Post-installation service: requests, preventive schedules, technician visits and completion reports.', primaryAction: 'Schedule O&M Visit',
  titleKey: 'customer', subtitleKey: 'type', statusKey: 'status',
  stats: [
    { label: 'Scheduled', icon: 'CalendarClock', where: { status: 'Scheduled' } },
    { label: 'Overdue', icon: 'AlarmClock', where: { status: 'Overdue' } },
    { label: 'Corrective Open', icon: 'Wrench', where: { type: 'Corrective Maintenance', status: ['Requested', 'Scheduled', 'In Progress'] } },
    { label: 'Completed', icon: 'CircleCheck', where: { status: 'Completed' } },
  ],
  charts: [
    { title: 'Visits by status', type: 'bar', groupBy: 'status' },
    { title: 'Visits by type', type: 'pie', groupBy: 'type' },
  ],
  calendar: { dateKey: 'scheduledDate', timeKey: 'scheduledTime', titleKey: 'customer', statusKey: 'status' },
  columns: [
    { key: 'id', label: 'Visit ID', type: 'muted', sortable: true },
    { key: 'type', label: 'Type', type: 'bold' },
    { key: 'customer', label: 'Customer' },
    { key: 'plant', label: 'Plant' },
    { key: 'city', label: 'City' },
    { key: 'scheduledDate', label: 'Date', type: 'date', sortable: true },
    { key: 'technician', label: 'Technician', type: 'avatar' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'status', label: 'Status', options: STATUSES },
    { key: 'type', label: 'Type', options: ['Corrective Maintenance', 'Preventive Maintenance', 'Inspection', 'Cleaning', 'AMC Visit'] },
    { key: 'city', label: 'City', options: ['Mumbai', 'Pune', 'Thane', 'Navi Mumbai', 'Nashik'] },
    { key: 'technician', label: 'Technician', optionsFrom: 'employees' },
  ],
  board: { groupBy: 'status', columns: STATUSES },
  actions: [
    { label: 'Start visit', icon: 'Play', set: { status: 'In Progress' }, when: { status: ['Scheduled', 'Overdue'] } },
    { label: 'Mark completed', icon: 'CircleCheck', set: { status: 'Completed' }, when: { status: 'In Progress' }, note: 'Service completed' },
    { label: 'Reschedule', icon: 'CalendarClock', set: { status: 'Rescheduled' }, when: { status: ['Scheduled', 'Overdue'] }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Visit', fields: [
      { name: 'type', label: 'Visit type', type: 'select', required: true, options: ['Corrective Maintenance', 'Preventive Maintenance', 'Inspection', 'Cleaning', 'AMC Visit'] },
      { name: 'customer', label: 'Customer', type: 'select', optionsFrom: 'customers', required: true },
      { name: 'plant', label: 'Plant', type: 'select', optionsFrom: 'plants', required: true },
      { name: 'city', label: 'City', type: 'text', required: true },
      { name: 'frequency', label: 'Service frequency', type: 'select', options: ['One-time', 'Monthly', 'Quarterly', 'Half-yearly', 'Annual AMC'], default: 'One-time' },
      { name: 'notes', label: 'Issue / scope', type: 'textarea', rows: 2, span: 'full' },
    ] },
    { title: 'Schedule', fields: [
      { name: 'technician', label: 'Technician', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
      { name: 'scheduledDate', label: 'Visit date', type: 'date', required: true },
      { name: 'scheduledTime', label: 'Visit time', type: 'time' },
      { name: 'status', label: 'Status', type: 'select', required: true, options: STATUSES, default: 'Requested' },
      { name: 'rescheduledFrom', label: 'Rescheduled from', type: 'date', showIf: { field: 'status', equals: 'Rescheduled' } },
      { name: 'cancelReason', label: 'Cancellation reason', type: 'text', showIf: { field: 'status', equals: 'Cancelled' } },
    ] },
    { title: 'Service report', fields: [
      { name: 'spareParts', label: 'Spare parts required', type: 'textarea', rows: 2 },
      { name: 'serviceReport', label: 'Service report', type: 'file', accept: '.pdf,image/*' },
      { name: 'photos', label: 'Site photographs', type: 'file', accept: 'image/*', multiple: true },
    ] },
  ] },
}
