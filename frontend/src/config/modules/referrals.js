export default {
  entity: 'Referral', idPrefix: 'REF', subtitle: 'Customer, partner and employee referrals, tracked through to leads, projects and incentives.', primaryAction: 'Register Referral',
  titleKey: 'referredName', subtitleKey: 'referrerName', statusKey: 'status',
  stats: [
    { label: 'Referrals', icon: 'Gift' },
    { label: 'Converted', icon: 'Trophy', where: { status: ['Converted to Lead', 'Converted to Project'] } },
    { label: 'Pending Incentives', icon: 'Coins', metric: 'sum', key: 'incentive', where: { incentiveStatus: 'Pending' }, format: 'currency' },
    { label: 'Not Converted', icon: 'CircleX', where: { status: 'Not Converted' } },
  ],
  charts: [
    { title: 'Referrals by status', type: 'bar', groupBy: 'status' },
    { title: 'Referrals by referrer type', type: 'pie', groupBy: 'referrerType' },
  ],
  columns: [
    { key: 'id', label: 'Referral ID', type: 'muted', sortable: true },
    { key: 'referredName', label: 'Referred', type: 'bold' },
    { key: 'referredCompany', label: 'Company' },
    { key: 'referrerName', label: 'Referred by' },
    { key: 'referrerType', label: 'Referrer type', type: 'status' },
    { key: 'incentive', label: 'Incentive', type: 'currency', align: 'right' },
    { key: 'owner', label: 'Owner', type: 'avatar' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'status', label: 'Status', options: ['Registered', 'Converted to Lead', 'Converted to Project', 'Not Converted'] },
    { key: 'referrerType', label: 'Referrer type', options: ['Customer', 'Channel Partner', 'Employee'] },
    { key: 'incentiveStatus', label: 'Incentive', options: ['Pending', 'Paid', 'Not applicable'] },
  ],
  actions: [
    { label: 'Convert to lead', icon: 'Target', set: { status: 'Converted to Lead' }, when: { status: 'Registered' } },
    { label: 'Mark incentive paid', icon: 'Coins', set: { incentiveStatus: 'Paid' }, when: { incentiveStatus: 'Pending' }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Referrer', fields: [
      { name: 'referrerName', label: 'Referrer name', type: 'text', required: true },
      { name: 'referrerType', label: 'Referrer type', type: 'radio', required: true, options: ['Customer', 'Channel Partner', 'Employee'], default: 'Customer', span: 'full' },
      { name: 'referrerPhone', label: 'Referrer phone', type: 'tel' },
    ] },
    { title: 'Referred customer', fields: [
      { name: 'referredName', label: 'Referred person', type: 'text', required: true },
      { name: 'referredCompany', label: 'Company', type: 'text' },
      { name: 'referredPhone', label: 'Phone', type: 'tel', required: true },
      { name: 'receivedOn', label: 'Date received', type: 'date' },
    ] },
    { title: 'Tracking', fields: [
      { name: 'status', label: 'Status', type: 'select', required: true, options: ['Registered', 'Converted to Lead', 'Converted to Project', 'Not Converted'], default: 'Registered' },
      { name: 'incentive', label: 'Incentive amount', type: 'currency', min: 0 },
      { name: 'incentiveStatus', label: 'Incentive status', type: 'select', options: ['Not applicable', 'Pending', 'Paid'], default: 'Not applicable' },
      { name: 'owner', label: 'Registered by', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
    ] },
  ] },
}
