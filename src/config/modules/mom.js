export default {
  entity: 'Minutes of Meeting', idPrefix: 'MOM', subtitle: 'AI summaries, decisions and action items from every recorded meeting.', primaryAction: 'New Minutes',
  titleKey: 'meeting', subtitleKey: 'date', statusKey: null,
  computed: { actionCount: (r) => (r.actionItems || []).length },
  stats: [
    { label: 'Minutes Generated', icon: 'Sparkles' },
    { label: 'Action Items', icon: 'ListChecks', metric: 'sum', key: 'actionCount' },
    { label: 'Minutes Recorded', icon: 'Mic', metric: 'sum', key: 'durationMin' },
    { label: 'Avg. Actions / Meeting', icon: 'Gauge', metric: 'avg', key: 'actionCount', format: 'decimal' },
  ],
  charts: [
    { title: 'Action items per meeting', type: 'bar', groupBy: 'meeting', metric: 'sum', key: 'actionCount' },
    { title: 'Meeting length (min)', type: 'bar', groupBy: 'meeting', metric: 'sum', key: 'durationMin' },
  ],
  columns: [
    { key: 'meeting', label: 'Meeting', type: 'bold', sortable: true },
    { key: 'date', label: 'Date', type: 'date', sortable: true },
    { key: 'durationMin', label: 'Minutes', type: 'number', align: 'right' },
    { key: 'actionCount', label: 'Actions', type: 'number', align: 'right' },
    { key: 'summary', label: 'AI Summary', type: 'wrap' },
  ],
  form: { sections: [
    { title: 'Meeting', fields: [
      { name: 'meeting', label: 'Meeting', type: 'select', optionsFrom: 'meetings', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true, default: 'today' },
      { name: 'durationMin', label: 'Duration', type: 'number', min: 1, unit: 'min' },
      { name: 'attendees', label: 'Attendees', type: 'multiselect', optionsFrom: 'employees' },
      { name: 'recording', label: 'Recording (audio/video)', type: 'file', help: 'Upload a recording and AI will draft the summary and action items' },
    ] },
    { title: 'Minutes', fields: [
      { name: 'summary', label: 'Summary', type: 'textarea', rows: 4, required: true },
      { name: 'decisions', label: 'Key decisions', type: 'lineItems', itemLabel: 'decision', columns: [{ name: 'decision', label: 'Decision', width: 420 }] },
      { name: 'actionItems', label: 'Action items', type: 'lineItems', itemLabel: 'action item', columns: [
        { name: 'task', label: 'Task', width: 260 },
        { name: 'owner', label: 'Owner', type: 'select', optionsFrom: 'employees', width: 170 },
        { name: 'due', label: 'Due', type: 'date', width: 150 },
      ] },
      { name: 'nextMeeting', label: 'Next meeting', type: 'date' },
    ] },
  ] },
}
