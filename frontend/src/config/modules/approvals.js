export default {
  entity: 'Approval', idPrefix: 'APR', subtitle: 'One place for every internal approval: discounts, stage changes, purchases, payments and certificates.', primaryAction: 'Raise Approval Request',
  titleKey: 'type', subtitleKey: 'reference', statusKey: 'status',
  stats: [
    { label: 'Pending', icon: 'Hourglass', where: { status: 'Pending' } },
    { label: 'Escalated', icon: 'AlarmClock', where: { status: 'Escalated' } },
    { label: 'Approved', icon: 'CircleCheck', where: { status: 'Approved' } },
    { label: 'Rejected / Sent Back', icon: 'CircleX', where: { status: ['Rejected', 'Sent Back'] } },
  ],
  charts: [
    { title: 'Approvals by type', type: 'bar', groupBy: 'type' },
    { title: 'Approvals by level', type: 'pie', groupBy: 'level' },
  ],
  columns: [
    { key: 'id', label: 'Request', type: 'muted', sortable: true },
    { key: 'type', label: 'Type', type: 'bold' },
    { key: 'reference', label: 'Reference' },
    { key: 'requestedBy', label: 'Requested by', type: 'avatar' },
    { key: 'amount', label: 'Amount', type: 'currency', align: 'right' },
    { key: 'level', label: 'Approval level' },
    { key: 'daysPending', label: 'Days pending', type: 'number', align: 'right' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'status', label: 'Status', options: ['Pending', 'Escalated', 'Approved', 'Rejected', 'Sent Back'] },
    { key: 'type', label: 'Type', options: ['Quotation discount', 'Project stage change', 'Warranty certificate', 'Purchase request', 'Payment approval', 'Special commercial approval'] },
    { key: 'level', label: 'Level', options: ['L1 · Manager', 'L2 · Regional Head', 'L3 · Management'] },
  ],
  actions: [
    { label: 'Approve', icon: 'CircleCheck', set: { status: 'Approved' }, when: { status: ['Pending', 'Escalated'] }, note: 'Approved' },
    { label: 'Send back', icon: 'RotateCcw', set: { status: 'Sent Back' }, when: { status: ['Pending', 'Escalated'] }, variant: 'outline' },
    { label: 'Reject', icon: 'CircleX', set: { status: 'Rejected' }, when: { status: ['Pending', 'Escalated'] }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Request', fields: [
      { name: 'type', label: 'Approval type', type: 'select', required: true, options: ['Quotation discount', 'Project stage change', 'Warranty certificate', 'Purchase request', 'Payment approval', 'Special commercial approval', 'Project creation', 'Order confirmation'] },
      { name: 'reference', label: 'Reference (quote / project / PO ID)', type: 'text', required: true },
      { name: 'amount', label: 'Amount', type: 'currency', min: 0 },
      { name: 'requestedBy', label: 'Requested by', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
      { name: 'requestedOn', label: 'Requested on', type: 'date' },
      { name: 'remarks', label: 'Justification', type: 'textarea', rows: 3, required: true },
    ] },
    { title: 'Routing', fields: [
      { name: 'level', label: 'Approval level', type: 'select', required: true, options: ['L1 · Manager', 'L2 · Regional Head', 'L3 · Management'], default: 'L1 · Manager' },
      { name: 'status', label: 'Status', type: 'select', required: true, options: ['Pending', 'Escalated', 'Approved', 'Rejected', 'Sent Back'], default: 'Pending' },
      { name: 'decidedBy', label: 'Decided by', type: 'text' },
    ] },
  ] },
}
