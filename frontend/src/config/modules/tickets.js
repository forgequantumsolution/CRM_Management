import { slaDueFrom } from '../../lib/workflow'

const now = () => new Date().toISOString()
const PRIORITIES = ['Critical', 'High', 'Medium', 'Low']
const certNo = () => `CERT-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`

/**
 * Maintenance & ticket workflow:
 * Pending Approval → Approved → Assigned → In Progress (⇄ On Hold) → Resolved → Verified → Closed (certified)
 *                  ↘ Rejected                               Verification failed ↘ Reopened → In Progress
 */
export default {
  entity: 'Ticket', idPrefix: 'TKT', subtitle: 'Maintenance requests and service tickets: approve, assign, resolve, verify and certify.', primaryAction: 'Raise Ticket', submitLabel: 'Raise ticket',
  titleKey: 'title', subtitleKey: 'category', statusKey: 'status',
  editableWhen: { status: ['Pending Approval', 'Reopened'] },
  stats: [
    { label: 'Open Tickets', icon: 'Wrench', where: { status: ['Pending Approval', 'Approved', 'Assigned', 'In Progress', 'On Hold', 'Reopened', 'Resolved', 'Verified'] } },
    { label: 'Awaiting Approval', icon: 'Hourglass', where: { status: 'Pending Approval' } },
    { label: 'Overdue (SLA)', icon: 'AlarmClock', where: { overdue: true } },
    { label: 'Certified & Closed', icon: 'Award', where: { status: 'Closed' } },
  ],
  charts: [
    { title: 'Tickets by status', type: 'bar', groupBy: 'status' },
    { title: 'Tickets by category', type: 'pie', groupBy: 'category' },
  ],
  columns: [
    { key: 'id', label: 'Ticket', type: 'muted', sortable: true },
    { key: 'title', label: 'Issue', type: 'bold', sortable: true },
    { key: 'category', label: 'Category' },
    { key: 'priority', label: 'Priority', type: 'status' },
    { key: 'assignee', label: 'Assignee', type: 'avatar' },
    { key: 'dueBy', label: 'SLA', type: 'sla', sortable: true },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'status', label: 'Status', options: ['Pending Approval', 'Approved', 'Assigned', 'In Progress', 'On Hold', 'Resolved', 'Reopened', 'Verified', 'Closed', 'Rejected', 'Cancelled'] },
    { key: 'priority', label: 'Priority', options: PRIORITIES },
    { key: 'category', label: 'Category', options: ['Inverter', 'Solar Panels', 'Battery', 'Cabling & Wiring', 'Mounting Structure', 'Monitoring', 'Electrical', 'Civil / Roof', 'Vehicle', 'Other'] },
  ],
  board: { groupBy: 'status', columns: ['Pending Approval', 'Approved', 'Assigned', 'In Progress', 'On Hold', 'Reopened', 'Resolved', 'Verified', 'Closed'] },
  queues: [
    { key: 'all', label: 'All' },
    { key: 'mine', label: 'Awaiting my action' },
    { key: 'raised', label: 'Raised by me', where: (r, me) => r.raisedBy === me },
    { key: 'assigned', label: 'Assigned to me', where: (r, me) => r.assignee === me },
  ],

  /* ---------- Create / edit form (only while pending approval or reopened) ---------- */
  form: { sections: [
    { title: 'Issue', description: 'What is wrong and how urgent is it?', fields: [
      { name: 'title', label: 'Issue summary', type: 'text', required: true, span: 'full', placeholder: 'e.g. AC not cooling in conference room' },
      { name: 'category', label: 'Category', type: 'select', required: true, options: ['Inverter', 'Solar Panels', 'Battery', 'Cabling & Wiring', 'Mounting Structure', 'Monitoring', 'Electrical', 'Civil / Roof', 'Vehicle', 'Other'] },
      { name: 'type', label: 'Request type', type: 'select', required: true, default: 'Breakdown', options: ['Breakdown', 'Preventive Maintenance', 'Installation', 'Inspection', 'Service Request'] },
      { name: 'priority', label: 'Priority', type: 'radio', required: true, default: 'Medium', options: PRIORITIES, help: 'SLA: Critical 4h · High 24h · Medium 3 days · Low 7 days' },
      { name: 'description', label: 'Describe the problem', type: 'textarea', required: true, rows: 3, minLength: 10 },
      { name: 'photo', label: 'Photo of the issue', type: 'file', accept: 'image/*' },
    ] },
    { title: 'Location & asset', description: 'Where should the technician go?', fields: [
      { name: 'site', label: 'Site / branch', type: 'text', required: true, placeholder: 'e.g. Pune office, 2nd floor' },
      { name: 'client', label: 'Client site (if any)', type: 'select', optionsFrom: 'clients' },
      { name: 'asset', label: 'Asset / equipment', type: 'text', placeholder: 'e.g. AC Unit #3, Serial DX-2231' },
      { name: 'location', label: 'GPS location', type: 'location' },
    ] },
    { title: 'Requester', fields: [
      { name: 'raisedBy', label: 'Raised by', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
      { name: 'contactPhone', label: 'Contact on site', type: 'tel' },
      { name: 'preferredDate', label: 'Preferred visit date', type: 'date' },
      { name: 'downtime', label: 'Is work stopped?', type: 'switch', description: 'Operations are blocked until this is fixed' },
    ] },
  ] },

  /* ---------- Workflow ---------- */
  workflow: {
    statusKey: 'status',
    initial: 'Pending Approval',
    tracker: [
      { label: 'Raised', at: 'createdAt', by: 'raisedBy' },
      { label: 'Approved', at: 'approvedAt', by: 'approvedBy', failed: { status: 'Rejected', label: 'Rejected', at: 'rejectedAt', by: 'rejectedBy' } },
      { label: 'Assigned', at: 'assignedAt', by: 'assignee' },
      { label: 'In progress', at: 'startedAt', by: 'assignee' },
      { label: 'Resolved', at: 'resolvedAt', by: 'resolvedBy' },
      { label: 'Verified', at: 'verifiedAt', by: 'verifiedBy' },
      { label: 'Certified', at: 'certifiedAt', by: 'certifiedBy' },
    ],
    transitions: [
      {
        key: 'approve', label: 'Approve', icon: 'CircleCheck', from: ['Pending Approval'], permission: 'approve',
        guard: (r, c) => (r.raisedBy && r.raisedBy === c.employeeName ? 'You can’t approve a ticket you raised.' : null),
        form: { sections: [{ title: 'Approve ticket', fields: [
          { name: 'priority', label: 'Confirm priority', type: 'radio', options: PRIORITIES, required: true, help: 'The SLA clock starts now, based on this priority.' },
          { name: 'approvalNotes', label: 'Notes for the team', type: 'textarea', rows: 2 },
        ] }] },
        defaults: (r) => ({ priority: r.priority }),
        patch: (v, r, c) => ({ status: 'Approved', priority: v.priority, approvalNotes: v.approvalNotes, approvedBy: c.user.name, approvedAt: now(), dueBy: slaDueFrom(v.priority) }),
        note: (v) => `Approved (${v.priority} priority)`,
      },
      {
        key: 'reject', label: 'Reject', icon: 'CircleX', variant: 'outline', from: ['Pending Approval'], permission: 'approve',
        guard: (r, c) => (r.raisedBy && r.raisedBy === c.employeeName ? 'You can’t reject a ticket you raised.' : null),
        form: { sections: [{ title: 'Reject ticket', fields: [
          { name: 'rejectReason', label: 'Reason', type: 'select', required: true, options: ['Duplicate ticket', 'Not a maintenance issue', 'Insufficient details', 'Out of scope / vendor responsibility', 'Budget not approved'] },
          { name: 'rejectNotes', label: 'Explain to the requester', type: 'textarea', rows: 2, required: true },
        ] }] },
        patch: (v, r, c) => ({ status: 'Rejected', rejectReason: v.rejectReason, rejectNotes: v.rejectNotes, rejectedBy: c.user.name, rejectedAt: now() }),
        note: (v) => `Rejected: ${v.rejectReason}`,
      },
      {
        key: 'assign', label: 'Assign Technician', icon: 'UserPlus', from: ['Approved'], permission: 'assign',
        form: { sections: [{ title: 'Assign technician', fields: [
          { name: 'assignee', label: 'Technician', type: 'select', optionsFrom: 'employees', required: true },
          { name: 'dueDate', label: 'Target completion date', type: 'date', help: 'Leave empty to use the SLA deadline' },
          { name: 'instructions', label: 'Instructions', type: 'textarea', rows: 2 },
        ] }] },
        patch: (v, r, c) => ({ status: 'Assigned', assignee: v.assignee, instructions: v.instructions, assignedBy: c.user.name, assignedAt: now(), ...(v.dueDate && { dueBy: new Date(`${v.dueDate}T18:00:00`).toISOString() }) }),
        note: (v) => `Assigned to ${v.assignee}`,
      },
      {
        key: 'reassign', label: 'Reassign', icon: 'Users', variant: 'outline', secondary: true, from: ['Assigned', 'In Progress', 'On Hold', 'Reopened'], permission: 'assign',
        form: { sections: [{ title: 'Reassign ticket', fields: [
          { name: 'assignee', label: 'New technician', type: 'select', optionsFrom: 'employees', required: true },
          { name: 'reassignReason', label: 'Reason', type: 'textarea', rows: 2, required: true },
        ] }] },
        defaults: (r) => ({ assignee: r.assignee }),
        patch: (v, r, c) => ({ status: 'Assigned', assignee: v.assignee, assignedBy: c.user.name, assignedAt: now(), startedAt: '' }),
        note: (v, r) => `Reassigned from ${r.assignee} to ${v.assignee}: ${v.reassignReason}`,
      },
      {
        key: 'start', label: 'Start Work', icon: 'Play', from: ['Assigned', 'On Hold', 'Reopened'], permission: 'resolve',
        guard: (r, c) => (r.assignee !== c.employeeName ? `Only the assigned technician (${r.assignee}) can start work.` : null),
        patch: (v, r) => ({ status: 'In Progress', startedAt: r.startedAt && r.status === 'On Hold' ? r.startedAt : now(), holdReason: '' }),
        note: (v, r) => (r.status === 'On Hold' ? 'Work resumed' : r.status === 'Reopened' ? 'Rework started' : 'Work started on site'),
      },
      {
        key: 'hold', label: 'Put on Hold', icon: 'Pause', variant: 'outline', secondary: true, from: ['In Progress'], permission: 'resolve',
        guard: (r, c) => (r.assignee !== c.employeeName ? 'Only the assigned technician can put this on hold.' : null),
        form: { sections: [{ title: 'Put on hold', fields: [
          { name: 'holdReason', label: 'Reason', type: 'select', required: true, options: ['Waiting for spare parts', 'Customer / site unavailable', 'Access not granted', 'Needs vendor support', 'Other'] },
          { name: 'holdNotes', label: 'Details', type: 'textarea', rows: 2 },
        ] }] },
        patch: (v) => ({ status: 'On Hold', holdReason: v.holdReason, holdNotes: v.holdNotes }),
        note: (v) => `On hold: ${v.holdReason}`,
      },
      {
        key: 'resolve', label: 'Mark Resolved', icon: 'Wrench', from: ['In Progress'], permission: 'resolve',
        guard: (r, c) => (r.assignee !== c.employeeName ? `Only the assigned technician (${r.assignee}) can resolve this ticket.` : null),
        form: { sections: [{ title: 'Resolution report', description: 'What was done? This goes to the verifier and onto the certificate.', fields: [
          { name: 'rootCause', label: 'Root cause', type: 'select', required: true, options: ['Wear and tear', 'Component failure', 'Power fluctuation', 'Improper usage', 'Installation defect', 'External damage', 'Unknown'] },
          { name: 'timeSpent', label: 'Time spent', type: 'number', min: 0.25, required: true, unit: 'hrs' },
          { name: 'workDone', label: 'Work done', type: 'textarea', rows: 3, required: true, minLength: 10 },
          { name: 'partsUsed', label: 'Parts / material used', type: 'lineItems', itemLabel: 'part', totalKey: 'cost', columns: [
            { name: 'part', label: 'Part', width: 220 }, { name: 'qty', label: 'Qty', type: 'number', width: 80 }, { name: 'cost', label: 'Cost (₹)', type: 'currency', width: 120 },
          ] },
          { name: 'afterPhoto', label: 'After photo', type: 'file', accept: 'image/*' },
          { name: 'customerAck', label: 'Customer acknowledgement', type: 'checkbox', description: 'Site contact has seen the fix', required: true },
        ] }] },
        patch: (v, r, c) => ({ status: 'Resolved', resolution: v, resolvedBy: c.user.name, resolvedAt: now() }),
        note: (v) => `Resolved (${v.rootCause}, ${v.timeSpent} h)`,
      },
      {
        key: 'verify', label: 'Verify Work', icon: 'ShieldCheck', from: ['Resolved'], permission: 'verify',
        guard: (r, c) => (r.resolvedBy === c.user.name || r.assignee === c.employeeName ? 'The technician who did the work can’t verify it.' : null),
        form: { sections: [{ title: 'Verification', description: 'Inspect the work on site or from the photos.', fields: [
          { name: 'outcome', label: 'Result', type: 'radio', options: ['Pass', 'Fail – reopen'], required: true },
          { name: 'rating', label: 'Quality of work', type: 'rating', showIf: { field: 'outcome', equals: 'Pass' } },
          { name: 'verificationNotes', label: 'Notes', type: 'textarea', rows: 2, required: true },
        ] }] },
        patch: (v, r, c) => (v.outcome === 'Pass'
          ? { status: 'Verified', verifiedBy: c.user.name, verifiedAt: now(), verificationNotes: v.verificationNotes, rating: v.rating }
          : { status: 'Reopened', reopenCount: (r.reopenCount || 0) + 1, lastFailNotes: v.verificationNotes, resolvedAt: '', resolvedBy: '', startedAt: '' }),
        note: (v) => (v.outcome === 'Pass' ? 'Verification passed' : `Verification failed, reopened: ${v.verificationNotes}`),
        auditAction: (v) => (v.outcome === 'Pass' ? 'approve' : 'update'),
      },
      {
        key: 'certify', label: 'Certify & Close', icon: 'Award', from: ['Verified'], permission: 'certify',
        form: { sections: [{ title: 'Issue completion certificate', fields: [
          { name: 'signatory', label: 'Signatory name', type: 'text', required: true },
          { name: 'designation', label: 'Designation', type: 'text', required: true, default: 'Maintenance Manager' },
          { name: 'warrantyDays', label: 'Workmanship warranty', type: 'number', min: 0, max: 365, unit: 'days', default: 30 },
          { name: 'certRemarks', label: 'Remarks on certificate', type: 'textarea', rows: 2 },
        ] }] },
        defaults: (r, c) => ({ signatory: c.user.name }),
        patch: (v, r, c) => ({ status: 'Closed', certificateNo: certNo(), certifiedBy: c.user.name, certifiedAt: now(), certificate: v, closedAt: now() }),
        note: () => 'Certified and closed',
        auditAction: () => 'approve',
      },
      {
        key: 'cancel', label: 'Cancel Ticket', icon: 'Ban', variant: 'outline', secondary: true, from: ['Pending Approval', 'Approved', 'Assigned'], permission: 'edit',
        confirm: 'Cancel this ticket? It will be closed without any work.',
        patch: (v, r, c) => ({ status: 'Cancelled', cancelledBy: c.user.name, cancelledAt: now() }),
        note: () => 'Ticket cancelled',
      },
    ],
  },
}
