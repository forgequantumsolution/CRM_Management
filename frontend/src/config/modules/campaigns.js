export default {
  entity: 'Campaign', idPrefix: 'C', subtitle: 'On-ground promotions and their measurable impact.', primaryAction: 'New Campaign',
  titleKey: 'name', subtitleKey: 'type', statusKey: 'status',
  computed: { conversionRate: (r) => (r.reach ? Math.round((r.conversions / r.reach) * 1000) / 10 : 0) },
  stats: [
    { label: 'Active Campaigns', icon: 'Megaphone', where: { status: 'Active' } },
    { label: 'Total Reach', icon: 'Radio', metric: 'sum', key: 'reach' },
    { label: 'Conversions', icon: 'TrendingUp', metric: 'sum', key: 'conversions' },
    { label: 'Total Budget', icon: 'Coins', metric: 'sum', key: 'budget', format: 'currency' },
  ],
  charts: [
    { title: 'Reach by campaign', type: 'bar', groupBy: 'name', metric: 'sum', key: 'reach', where: { reach: { gte: 1 } } },
    { title: 'Budget by type', type: 'pie', groupBy: 'type', metric: 'sum', key: 'budget' },
  ],
  columns: [
    { key: 'name', label: 'Campaign', type: 'bold', sortable: true },
    { key: 'type', label: 'Type' },
    { key: 'startDate', label: 'Starts', type: 'date', sortable: true },
    { key: 'reach', label: 'Reach', type: 'number', align: 'right', sortable: true },
    { key: 'budget', label: 'Budget', type: 'currency', align: 'right' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [{ key: 'status', label: 'Status', options: ['Draft', 'Scheduled', 'Active', 'Paused', 'Completed'] }],
  actions: [
    { label: 'Launch', permission: 'approve', icon: 'Rocket', set: { status: 'Active' }, when: { status: ['Draft', 'Scheduled', 'Paused'] } },
    { label: 'Pause', permission: 'approve', icon: 'Pause', set: { status: 'Paused' }, when: { status: 'Active' }, variant: 'outline' },
    { label: 'End Campaign', permission: 'approve', icon: 'Flag', set: { status: 'Completed' }, when: { status: ['Active', 'Paused'] }, variant: 'outline', confirm: 'End this campaign now?' },
  ],
  form: { sections: [
    { title: 'Campaign', fields: [
      { name: 'name', label: 'Campaign name', type: 'text', required: true },
      { name: 'type', label: 'Type', type: 'select', required: true, options: ['Discount Scheme', 'Display Contest', 'Sampling', 'Product Launch', 'Loyalty', 'Awareness'] },
      { name: 'channel', label: 'Channel', type: 'select', options: ['Residential', 'Commercial', 'Channel Partner', 'Society', 'All'], required: true },
      { name: 'status', label: 'Status', type: 'select', options: ['Draft', 'Scheduled', 'Active', 'Paused', 'Completed'], default: 'Draft', required: true },
      { name: 'objective', label: 'Objective', type: 'textarea', rows: 2, required: true },
      { name: 'offerDetails', label: 'Offer / scheme details', type: 'textarea', rows: 3 },
    ] },
    { title: 'Schedule & budget', fields: [
      { name: 'startDate', label: 'Start date', type: 'date', required: true },
      { name: 'endDate', label: 'End date', type: 'date', required: true, validate: (v, all) => (v && all.startDate && v < all.startDate ? 'End date must be after start date' : undefined) },
      { name: 'budget', label: 'Budget', type: 'currency', required: true, min: 0 },
      { name: 'targetReach', label: 'Target reach', type: 'number', min: 0, unit: 'outlets' },
    ] },
    { title: 'Targeting', fields: [
      { name: 'targetRegions', label: 'Regions', type: 'multiselect', options: ['Mumbai', 'Thane', 'Navi Mumbai', 'Pune', 'Nashik', 'Nagpur'], required: true },
      { name: 'team', label: 'Field team', type: 'multiselect', optionsFrom: 'employees' },
      { name: 'creative', label: 'Creative / POSM artwork', type: 'file', accept: 'image/*' },
    ] },
    { title: 'Performance', description: 'Updated automatically from field data; editable.', fields: [
      { name: 'reach', label: 'Outlets reached', type: 'number', min: 0, default: 0 },
      { name: 'conversions', label: 'Conversions', type: 'number', min: 0, default: 0 },
    ] },
  ] },
}
