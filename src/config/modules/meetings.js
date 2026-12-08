export default {
  entity: 'Meeting', idPrefix: 'M', subtitle: 'Video meetings with clients and team, powered by DialTM.', primaryAction: 'Schedule Meeting',
  titleKey: 'title', subtitleKey: 'type', statusKey: 'status',
  stats: [
    { label: 'Today', icon: 'Video', where: { date: { today: true } } },
    { label: 'Upcoming', icon: 'CalendarDays', where: { status: 'Scheduled' } },
    { label: 'Completed', icon: 'CircleCheck', where: { status: 'Completed' } },
    { label: 'Total Minutes', icon: 'Timer', metric: 'sum', key: 'durationMin', where: { status: 'Completed' } },
  ],
  charts: [
    { title: 'Meetings by type', type: 'pie', groupBy: 'type' },
    { title: 'Meetings hosted', type: 'bar', groupBy: 'host' },
  ],
  columns: [
    { key: 'title', label: 'Meeting', type: 'bold', sortable: true },
    { key: 'host', label: 'Host', type: 'avatar' },
    { key: 'date', label: 'Date', type: 'date', sortable: true },
    { key: 'time', label: 'Time', type: 'time' },
    { key: 'mode', label: 'Mode', type: 'muted' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [{ key: 'status', label: 'Status', options: ['Scheduled', 'Completed', 'Cancelled'] }],
  actions: [
    { label: 'Mark Completed', icon: 'CircleCheck', set: { status: 'Completed' }, when: { status: 'Scheduled' }, variant: 'outline' },
    { label: 'Cancel Meeting', icon: 'CircleX', set: { status: 'Cancelled' }, when: { status: 'Scheduled' }, variant: 'outline', confirm: 'Cancel this meeting? Participants will be notified.' },
  ],
  form: { sections: [
    { title: 'Meeting', fields: [
      { name: 'title', label: 'Title', type: 'text', required: true, span: 'full' },
      { name: 'type', label: 'Type', type: 'select', options: ['Client Meeting', 'Internal', 'Review', 'Training', 'Demo'], required: true },
      { name: 'client', label: 'Client', type: 'select', optionsFrom: 'clients', showIf: { field: 'type', in: ['Client Meeting', 'Demo'] }, required: true },
      { name: 'host', label: 'Host', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
      { name: 'status', label: 'Status', type: 'select', options: ['Scheduled', 'Completed', 'Cancelled'], default: 'Scheduled' },
      { name: 'agenda', label: 'Agenda', type: 'textarea', rows: 3 },
    ] },
    { title: 'When & where', fields: [
      { name: 'date', label: 'Date', type: 'date', required: true, default: 'today' },
      { name: 'time', label: 'Start time', type: 'time', required: true },
      { name: 'durationMin', label: 'Duration', type: 'select', options: [15, 30, 45, 60, 90, 120], default: 30 },
      { name: 'mode', label: 'Mode', type: 'radio', options: ['DialTM Video', 'Audio Call', 'In Person'], default: 'DialTM Video', required: true },
      { name: 'venue', label: 'Venue', type: 'text', showIf: { field: 'mode', equals: 'In Person' }, required: true },
    ] },
    { title: 'Participants', fields: [
      { name: 'participants', label: 'Team members', type: 'multiselect', optionsFrom: 'employees' },
      { name: 'externalEmails', label: 'External guests', type: 'text', placeholder: 'Comma-separated emails', span: 'full' },
    ] },
    { title: 'AI & recording', fields: [
      { name: 'recordMeeting', label: 'Record meeting', type: 'switch', default: true },
      { name: 'generateMinutes', label: 'Generate AI minutes', type: 'switch', default: true, description: 'Summary, decisions and action items after the call' },
      { name: 'reminder', label: 'Reminder', type: 'select', options: ['None', '5 minutes before', '15 minutes before', '1 hour before'], default: '15 minutes before' },
    ] },
  ] },
}
