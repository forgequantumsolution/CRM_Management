export default {
  entity: 'Solar Plant', idPrefix: 'PLT', subtitle: 'Commissioned plants pulled from monitoring providers: generation, performance, health and alerts.', primaryAction: 'Register Plant',
  titleKey: 'name', subtitleKey: 'customer', statusKey: 'healthStatus',
  stats: [
    { label: 'Plants', icon: 'Sun' },
    { label: 'Total Capacity (kW)', icon: 'Gauge', metric: 'sum', key: 'capacityKw', format: 'number' },
    { label: 'Generated Today (kWh)', icon: 'TrendingUp', metric: 'sum', key: 'todayKwh', format: 'number' },
    { label: 'Offline / Critical', icon: 'AlarmClock', where: { healthStatus: ['Offline', 'Critical'] } },
  ],
  charts: [
    { title: 'Plants by health', type: 'bar', groupBy: 'healthStatus' },
    { title: 'Plants by monitoring provider', type: 'pie', groupBy: 'provider' },
  ],
  columns: [
    { key: 'id', label: 'Plant ID', type: 'muted', sortable: true },
    { key: 'name', label: 'Plant', type: 'bold' },
    { key: 'customer', label: 'Customer' },
    { key: 'capacityKw', label: 'kW', type: 'number', align: 'right' },
    { key: 'todayKwh', label: 'Today (kWh)', type: 'number', sortable: true, align: 'right' },
    { key: 'monthKwh', label: 'Month (kWh)', type: 'number', align: 'right' },
    { key: 'performancePct', label: 'Performance', type: 'percent', align: 'right' },
    { key: 'syncStatus', label: 'Sync', type: 'status' },
    { key: 'healthStatus', label: 'Health', type: 'status' },
    { key: 'lastSync', label: 'Last sync', type: 'ago' },
  ],
  filters: [
    { key: 'healthStatus', label: 'Health', options: ['Healthy', 'Warning', 'Critical', 'Offline'] },
    { key: 'provider', label: 'Monitoring provider', options: ['Monitoring Provider A', 'Monitoring Provider B', 'Monitoring Provider C'] },
    { key: 'city', label: 'City', options: ['Mumbai', 'Pune', 'Thane', 'Navi Mumbai', 'Nashik'] },
  ],
  actions: [
    { label: 'Mark resolved', icon: 'CircleCheck', set: { healthStatus: 'Healthy', alerts: '' }, when: { healthStatus: ['Warning', 'Critical', 'Offline'] } },
    { label: 'Raise O&M request', icon: 'Wrench', set: { alerts: 'Raised to O&M' }, when: { healthStatus: ['Critical', 'Offline'] }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Plant', fields: [
      { name: 'name', label: 'Plant name', type: 'text', required: true, span: 'full' },
      { name: 'customer', label: 'Customer', type: 'select', optionsFrom: 'customers', required: true },
      { name: 'project', label: 'Project', type: 'select', optionsFrom: 'projects' },
      { name: 'city', label: 'City', type: 'text', required: true },
      { name: 'capacityKw', label: 'Capacity (kW)', type: 'number', min: 0, required: true, unit: 'kW' },
      { name: 'inverterSerial', label: 'Inverter serial number', type: 'text' },
    ] },
    { title: 'Monitoring', fields: [
      { name: 'provider', label: 'Monitoring provider', type: 'select', required: true, options: ['Monitoring Provider A', 'Monitoring Provider B', 'Monitoring Provider C'] },
      { name: 'syncStatus', label: 'Provider sync', type: 'select', options: ['Synced', 'Syncing', 'Failed'], default: 'Syncing' },
      { name: 'healthStatus', label: 'Health', type: 'select', options: ['Healthy', 'Warning', 'Critical', 'Offline'], default: 'Healthy' },
      { name: 'alerts', label: 'Alerts', type: 'textarea', rows: 2 },
    ] },
    { title: 'Generation', fields: [
      { name: 'todayKwh', label: 'Today (kWh)', type: 'number', min: 0 },
      { name: 'monthKwh', label: 'This month (kWh)', type: 'number', min: 0 },
      { name: 'lifetimeKwh', label: 'Lifetime (kWh)', type: 'number', min: 0 },
      { name: 'performancePct', label: 'Performance ratio', type: 'percent', min: 0, max: 100 },
    ] },
  ] },
}
