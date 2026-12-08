export default {
  entity: 'Task', idPrefix: 'T', subtitle: 'Assign, prioritise and track jobs in the field.', primaryAction: 'Assign Task',
  titleKey: 'title', subtitleKey: 'type', statusKey: 'status',
  stats: [
    { label: 'Open Tasks', icon: 'ListTodo', where: { status: ['To Do', 'In Progress', 'On Hold'] } },
    { label: 'Due Today', icon: 'CalendarClock', where: { dueDate: { today: true } } },
    { label: 'Completed', icon: 'CircleCheck', where: { status: 'Done' } },
    { label: 'Completion Rate', icon: 'Gauge', metric: 'percent', where: { status: 'Done' }, format: 'percent' },
  ],
  charts: [
    { title: 'Tasks by status', type: 'pie', groupBy: 'status' },
    { title: 'Open tasks by assignee', type: 'bar', groupBy: 'assignee', where: { status: ['To Do', 'In Progress', 'On Hold'] } },
  ],
  columns: [
    { key: 'id', label: 'ID', type: 'muted' },
    { key: 'title', label: 'Task', type: 'bold', sortable: true },
    { key: 'assignee', label: 'Assignee', type: 'avatar' },
    { key: 'priority', label: 'Priority', type: 'status' },
    { key: 'dueDate', label: 'Due', type: 'date', sortable: true },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'status', label: 'Status', options: ['To Do', 'In Progress', 'On Hold', 'Done'] },
    { key: 'priority', label: 'Priority', options: ['High', 'Medium', 'Low'] },
  ],
  actions: [
    { label: 'Start', icon: 'Play', set: { status: 'In Progress' }, when: { status: ['To Do', 'On Hold'] } },
    { label: 'Put on Hold', icon: 'Pause', set: { status: 'On Hold' }, when: { status: 'In Progress' }, variant: 'outline' },
    { label: 'Mark Done', icon: 'CircleCheck', set: { status: 'Done' }, when: { status: ['To Do', 'In Progress'] } },
    { label: 'Reopen', icon: 'RotateCcw', set: { status: 'To Do' }, when: { status: 'Done' }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Task', fields: [
      { name: 'title', label: 'Task title', type: 'text', required: true, span: 'full', placeholder: 'e.g. Install POS unit at Kiran Foods' },
      { name: 'type', label: 'Task type', type: 'select', required: true, options: ['Site Survey', 'Installation', 'Commissioning', 'Documentation', 'Collection', 'O&M Visit', 'Repair', 'Follow-up', 'Delivery', 'Other'] },
      { name: 'client', label: 'Client', type: 'select', optionsFrom: 'clients' },
      { name: 'description', label: 'Description', type: 'textarea', rows: 3 },
    ] },
    { title: 'Assignment & schedule', fields: [
      { name: 'assignee', label: 'Assign to', type: 'select', optionsFrom: 'employees', required: true },
      { name: 'priority', label: 'Priority', type: 'radio', options: ['High', 'Medium', 'Low'], default: 'Medium', required: true, span: 'half' },
      { name: 'dueDate', label: 'Due date', type: 'date', required: true, default: 'today' },
      { name: 'dueTime', label: 'Due time', type: 'time' },
      { name: 'estimatedHours', label: 'Estimated effort', type: 'number', min: 0, unit: 'hrs' },
      { name: 'status', label: 'Status', type: 'select', options: ['To Do', 'In Progress', 'On Hold', 'Done'], default: 'To Do', required: true },
      { name: 'location', label: 'Job location', type: 'location' },
    ] },
    { title: 'Checklist & proof', description: 'What the agent must complete and submit.', fields: [
      { name: 'checklist', label: 'Checklist', type: 'lineItems', itemLabel: 'step', columns: [{ name: 'item', label: 'Step', width: 300 }, { name: 'done', label: 'Done', type: 'checkbox' }] },
      { name: 'requirePhotoProof', label: 'Photo proof required', type: 'switch', default: true, description: 'Agent must upload a photo to close the task' },
      { name: 'requireSignature', label: 'Customer signature required', type: 'switch', description: 'Collect e-signature on completion' },
      { name: 'attachment', label: 'Attachment', type: 'file' },
    ] },
  ] },
}
