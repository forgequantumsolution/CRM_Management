export default {
  entity: 'Visit', idPrefix: 'V', subtitle: 'Every client visit with purpose, outcome and proof of presence.', primaryAction: 'Log Visit',
  titleKey: 'client', subtitleKey: 'purpose', statusKey: 'outcome', avatarKey: null,
  stats: [
    { label: 'Visits Today', icon: 'Handshake', where: { visitDate: { today: true } } },
    { label: 'Orders Won', icon: 'ShoppingBag', where: { outcome: ['Order Placed', 'Closed Won'] } },
    { label: 'Order Value', icon: 'IndianRupee', metric: 'sum', key: 'orderValue', format: 'currency' },
    { label: 'Avg. Duration', icon: 'Timer', metric: 'avg', key: 'durationMin', format: 'number', suffix: ' min' },
  ],
  charts: [
    { title: 'Visit outcomes', type: 'pie', groupBy: 'outcome' },
    { title: 'Visits by agent', type: 'bar', groupBy: 'agent' },
  ],
  columns: [
    { key: 'client', label: 'Client', type: 'bold', sortable: true },
    { key: 'agent', label: 'Agent', type: 'avatar' },
    { key: 'purpose', label: 'Purpose' },
    { key: 'visitDate', label: 'Date', type: 'date', sortable: true },
    { key: 'checkInMethod', label: 'Check-in', type: 'muted' },
    { key: 'outcome', label: 'Outcome', type: 'status' },
  ],
  filters: [{ key: 'outcome', label: 'Outcome', options: ['Interested', 'Order Placed', 'Follow-up Needed', 'Not Interested', 'Closed Won', 'Lost'] }],
  form: { sections: [
    { title: 'Visit details', fields: [
      { name: 'client', label: 'Client', type: 'select', optionsFrom: 'clients', required: true },
      { name: 'contactPerson', label: 'Person met', type: 'text' },
      { name: 'agent', label: 'Field agent', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
      { name: 'purpose', label: 'Purpose', type: 'select', required: true, options: ['Site Survey', 'Product Demo', 'Proposal Discussion', 'Installation Check', 'Follow-up', 'Complaint', 'Payment Collection'] },
      { name: 'visitDate', label: 'Visit date', type: 'date', required: true, default: 'today' },
      { name: 'visitTime', label: 'Check-in time', type: 'time', default: 'now' },
    ] },
    { title: 'Proof of presence', description: 'How the agent verified being at the outlet.', fields: [
      { name: 'checkInMethod', label: 'Check-in method', type: 'radio', options: ['GPS', 'QR Code at outlet', 'OTP from client'], default: 'GPS', required: true },
      { name: 'outletQr', label: 'Outlet QR code', type: 'text', placeholder: 'Scanned code, e.g. OUT-ANDHERI-014', showIf: { field: 'checkInMethod', equals: 'QR Code at outlet' }, required: true },
      { name: 'otp', label: 'Client OTP', type: 'text', pattern: '^\\d{4,6}$', patternMessage: 'Enter the 4–6 digit OTP', showIf: { field: 'checkInMethod', equals: 'OTP from client' }, required: true },
      { name: 'location', label: 'Location', type: 'location' },
      { name: 'durationMin', label: 'Duration', type: 'number', min: 1, unit: 'min' },
      { name: 'photos', label: 'Visit photo', type: 'file', accept: 'image/*' },
    ] },
    { title: 'Outcome', fields: [
      { name: 'outcome', label: 'Outcome', type: 'select', required: true, options: ['Interested', 'Order Placed', 'Follow-up Needed', 'Not Interested', 'Closed Won', 'Lost'] },
      { name: 'orderValue', label: 'Order value', type: 'currency', min: 0, required: true, showIf: { field: 'outcome', in: ['Order Placed', 'Closed Won'] } },
      { name: 'nextFollowUp', label: 'Next follow-up', type: 'date', required: true, showIf: { field: 'outcome', equals: 'Follow-up Needed' } },
      { name: 'rating', label: 'Client sentiment', type: 'rating' },
      { name: 'notes', label: 'Visit notes', type: 'textarea', rows: 3 },
      { name: 'convertToLead', label: 'Create / update lead', type: 'switch', description: 'Sync this visit to Clients & Leads' },
    ] },
  ] },
}
