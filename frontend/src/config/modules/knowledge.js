export default {
  entity: 'Document', idPrefix: 'K', subtitle: 'Catalogues, decks and training material, available offline.', primaryAction: 'Upload Document',
  titleKey: 'title', subtitleKey: 'category', statusKey: 'type',
  stats: [
    { label: 'Documents', icon: 'BookOpen' },
    { label: 'Videos', icon: 'CirclePlay', where: { type: 'Video' } },
    { label: 'Total Views', icon: 'Eye', metric: 'sum', key: 'views' },
    { label: 'Offline-ready', icon: 'HardDrive', where: { availableOffline: true } },
  ],
  charts: [
    { title: 'Most viewed', type: 'bar', groupBy: 'title', metric: 'sum', key: 'views', limit: 6 },
    { title: 'Library by category', type: 'pie', groupBy: 'category' },
  ],
  columns: [
    { key: 'title', label: 'Title', type: 'bold', sortable: true },
    { key: 'type', label: 'Type', type: 'status' },
    { key: 'category', label: 'Category' },
    { key: 'version', label: 'Version', type: 'muted' },
    { key: 'views', label: 'Views', type: 'number', sortable: true, align: 'right' },
  ],
  filters: [{ key: 'category', label: 'Category', options: ['Catalogue', 'Pitch', 'Training', 'Policy', 'Case Study'] }],
  form: { sections: [
    { title: 'Document', fields: [
      { name: 'title', label: 'Title', type: 'text', required: true, span: 'full' },
      { name: 'type', label: 'Type', type: 'radio', options: ['PDF', 'Slides', 'Doc', 'Video', 'Link'], required: true, default: 'PDF' },
      { name: 'file', label: 'File', type: 'file', required: true, showIf: { field: 'type', notEquals: 'Link' } },
      { name: 'url', label: 'URL', type: 'url', required: true, showIf: { field: 'type', equals: 'Link' } },
      { name: 'category', label: 'Category', type: 'select', options: ['Catalogue', 'Pitch', 'Training', 'Policy', 'Case Study'], required: true },
      { name: 'version', label: 'Version', type: 'text', default: 'v1.0' },
      { name: 'description', label: 'Description', type: 'textarea', rows: 3 },
    ] },
    { title: 'Access', fields: [
      { name: 'visibleTo', label: 'Visible to', type: 'multiselect', options: ['All', 'Sales', 'Service', 'Marketing', 'Managers'], default: ['All'], required: true },
      { name: 'tags', label: 'Tags', type: 'multiselect', options: ['Products', 'Pricing', 'Panels', 'Inverters', 'Net Metering', 'Installation', 'Safety', 'Warranty', 'Subsidy', 'Case Study', 'Onboarding'] },
      { name: 'availableOffline', label: 'Available offline', type: 'switch', default: true, description: 'Download to agents’ phones automatically' },
      { name: 'expiresOn', label: 'Expires on', type: 'date', help: 'Hidden from agents after this date' },
    ] },
  ] },
}
