export default {
  entity: 'Expense Claim', idPrefix: 'EX', subtitle: 'Claims with receipts, approvals and reimbursement status.', primaryAction: 'New Claim',
  titleKey: 'category', subtitleKey: 'employee', statusKey: 'status', avatarKey: 'employee',
  computed: { amount: (r) => (r.items || []).reduce((s, i) => s + (Number(i.amount) || 0), 0) },
  stats: [
    { label: 'Pending Approval', icon: 'Hourglass', metric: 'sum', key: 'amount', where: { status: 'Pending' }, format: 'currency' },
    { label: 'Approved', icon: 'BadgeCheck', metric: 'sum', key: 'amount', where: { status: 'Approved' }, format: 'currency' },
    { label: 'Reimbursed', icon: 'Wallet', metric: 'sum', key: 'amount', where: { status: 'Reimbursed' }, format: 'currency' },
    { label: 'Pending Claims', icon: 'Receipt', where: { status: 'Pending' } },
  ],
  charts: [
    { title: 'Spend by category', type: 'pie', groupBy: 'category', metric: 'sum', key: 'amount' },
    { title: 'Monthly spend', type: 'area', groupBy: 'date', bucket: 'month', metric: 'sum', key: 'amount' },
  ],
  columns: [
    { key: 'id', label: 'Claim', type: 'muted' },
    { key: 'employee', label: 'Employee', type: 'avatar', sortable: true },
    { key: 'category', label: 'Category' },
    { key: 'date', label: 'Date', type: 'date', sortable: true },
    { key: 'amount', label: 'Amount', type: 'currency', sortable: true, align: 'right' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'status', label: 'Status', options: ['Pending', 'Approved', 'Rejected', 'Reimbursed'] },
    { key: 'category', label: 'Category', options: ['Travel', 'Fuel', 'Food', 'Lodging', 'Client Meal', 'Stationery', 'Mobile/Internet', 'Other'] },
  ],
  actions: [
    { label: 'Approve', permission: 'approve', icon: 'CircleCheck', set: { status: 'Approved', approver: '$user' }, when: { status: 'Pending' } },
    { label: 'Reject', permission: 'approve', icon: 'CircleX', set: { status: 'Rejected', approver: '$user' }, when: { status: 'Pending' }, variant: 'outline', confirm: 'Reject this claim? The employee will be notified.' },
    { label: 'Mark Reimbursed', permission: 'approve', icon: 'Wallet', set: { status: 'Reimbursed' }, when: { status: 'Approved' } },
  ],
  form: { sections: [
    { title: 'Claim', fields: [
      { name: 'employee', label: 'Employee', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
      { name: 'date', label: 'Expense date', type: 'date', required: true, default: 'today', validate: (v) => (v > new Date().toISOString().slice(0, 10) ? 'Date cannot be in the future' : undefined) },
      { name: 'category', label: 'Category', type: 'select', required: true, options: ['Travel', 'Fuel', 'Food', 'Lodging', 'Client Meal', 'Stationery', 'Mobile/Internet', 'Other'] },
      { name: 'paymentMode', label: 'Paid via', type: 'select', options: ['Cash', 'UPI', 'Card', 'Company Card'], default: 'UPI' },
      { name: 'client', label: 'Related client', type: 'select', optionsFrom: 'clients', help: 'Optional: link to a client visit' },
      { name: 'purpose', label: 'Business purpose', type: 'textarea', rows: 2, required: true },
    ] },
    { title: 'Travel', description: 'Distance-based claims are auto-checked against the GPS trail.', fields: [
      { name: 'travelMode', label: 'Mode of travel', type: 'select', options: ['Bike', 'Car', 'Bus', 'Train', 'Cab', 'Flight'], required: true, showIf: { field: 'category', in: ['Travel', 'Fuel'] } },
      { name: 'fromPlace', label: 'From', type: 'text', showIf: { field: 'category', equals: 'Travel' } },
      { name: 'toPlace', label: 'To', type: 'text', showIf: { field: 'category', equals: 'Travel' } },
      { name: 'distanceKm', label: 'Distance', type: 'number', min: 0, unit: 'km', showIf: { field: 'category', in: ['Travel', 'Fuel'] } },
    ] },
    { title: 'Bill items & receipt', fields: [
      { name: 'items', label: 'Bill items', type: 'lineItems', itemLabel: 'item', required: true, totalKey: 'amount', default: [{ description: '', amount: '' }], columns: [
        { name: 'description', label: 'Description', width: 280 },
        { name: 'amount', label: 'Amount (₹)', type: 'currency', width: 130 },
      ] },
      { name: 'receipt', label: 'Receipt / bill photo', type: 'file', accept: 'image/*', required: true },
    ] },
    { title: 'Approval', description: 'Filled by the approver.', fields: [
      { name: 'status', label: 'Status', type: 'select', options: ['Pending', 'Approved', 'Rejected', 'Reimbursed'], default: 'Pending', required: true },
      { name: 'approver', label: 'Approver', type: 'select', optionsFrom: 'employees' },
      { name: 'remarks', label: 'Approver remarks', type: 'textarea', rows: 2 },
    ] },
  ] },
}
