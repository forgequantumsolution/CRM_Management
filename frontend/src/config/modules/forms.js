// The Dynamic Forms module uses a custom builder page (pages/app/FormBuilder.jsx); this config powers its list and dashboard.
export default {
  entity: 'Form', idPrefix: 'F', subtitle: 'Build custom forms your field team fills on the go, with no code.', primaryAction: 'Build Form',
  titleKey: 'name', subtitleKey: 'category', statusKey: 'status',
  computed: { fieldCount: (r) => (r.fields || []).length },
  stats: [
    { label: 'Live Forms', icon: 'FileText', where: { status: 'Active' } },
    { label: 'Total Responses', icon: 'Inbox', metric: 'sum', key: 'responses' },
    { label: 'Avg. Fields', icon: 'ListChecks', metric: 'avg', key: 'fieldCount', format: 'decimal' },
    { label: 'Drafts', icon: 'FilePen', where: { status: 'Draft' } },
  ],
  charts: [
    { title: 'Responses by form', type: 'bar', groupBy: 'name', metric: 'sum', key: 'responses' },
    { title: 'Forms by category', type: 'pie', groupBy: 'category' },
  ],
  columns: [
    { key: 'name', label: 'Form', type: 'bold', sortable: true },
    { key: 'category', label: 'Category' },
    { key: 'fieldCount', label: 'Fields', type: 'number', align: 'right' },
    { key: 'responses', label: 'Responses', type: 'number', sortable: true, align: 'right' },
    { key: 'owner', label: 'Owner', type: 'avatar' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  actions: [
    { label: 'Publish', icon: 'Rocket', set: { status: 'Active' }, when: { status: 'Draft' } },
    { label: 'Unpublish', icon: 'EyeOff', set: { status: 'Draft' }, when: { status: 'Active' }, variant: 'outline' },
  ],
  form: { sections: [] },
}
