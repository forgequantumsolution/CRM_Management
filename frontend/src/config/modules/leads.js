const CLASSES = ['MQL', 'SQL', 'Junk']
const JUNK_REASONS = ['Invalid Contact', 'Duplicate', 'Spam', 'Out of Service Area', 'No Requirement']

export default {
  entity: 'Lead', idPrefix: 'LD', subtitle: 'Every enquiry, classified as MQL, SQL or Junk, with source, follow-ups and ageing.', primaryAction: 'Add Lead',
  titleKey: 'name', subtitleKey: 'city', statusKey: 'classification',
  stats: [
    { label: 'Total Leads', icon: 'Inbox' },
    { label: 'MQL', icon: 'Megaphone', where: { classification: 'MQL' } },
    { label: 'SQL', icon: 'Target', where: { classification: 'SQL' } },
    { label: 'Junk', icon: 'Ban', where: { classification: 'Junk' } },
  ],
  charts: [
    { title: 'Leads by classification', type: 'bar', groupBy: 'classification' },
    { title: 'Leads by source', type: 'pie', groupBy: 'source' },
  ],
  columns: [
    { key: 'id', label: 'Lead ID', type: 'muted', sortable: true },
    { key: 'name', label: 'Name', type: 'bold', sortable: true },
    { key: 'segment', label: 'Segment' },
    { key: 'source', label: 'Source' },
    { key: 'city', label: 'City' },
    { key: 'temperature', label: 'Temp.', type: 'status' },
    { key: 'classification', label: 'Class', type: 'status' },
    { key: 'assignee', label: 'Assignee', type: 'avatar' },
    { key: 'ageDays', label: 'Age (days)', type: 'number', sortable: true, align: 'right' },
  ],
  filters: [
    { key: 'classification', label: 'Classification', options: CLASSES },
    { key: 'temperature', label: 'Temperature', options: ['Hot', 'Warm', 'Cold'] },
    { key: 'source', label: 'Source', options: ['Website', 'Meta', 'Google', 'WhatsApp', 'Channel Partner', 'MDB', 'Referral', 'Manual', 'Bulk Upload'] },
    { key: 'segment', label: 'Segment', options: ['Residential', 'Commercial'] },
  ],
  actions: [
    { label: 'Qualify as SQL', icon: 'BadgeCheck', set: { classification: 'SQL' }, when: { classification: 'MQL' } },
    { label: 'Mark Junk', icon: 'Ban', set: { classification: 'Junk', junkReason: 'Invalid Contact' }, when: { classification: ['MQL', 'SQL'] }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Contact', fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'phone', label: 'Phone', type: 'tel', required: true },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'city', label: 'City', type: 'text' },
      { name: 'state', label: 'State', type: 'text' },
      { name: 'pincode', label: 'PIN code', type: 'text', pattern: '^$|^\\d{6}$', patternMessage: 'PIN code must be 6 digits' },
    ] },
    { title: 'Requirement', fields: [
      { name: 'segment', label: 'Segment', type: 'radio', required: true, options: ['Residential', 'Commercial'], default: 'Residential', span: 'full' },
      { name: 'monthlyBill', label: 'Monthly electricity bill', type: 'currency', min: 0 },
      { name: 'consumptionKwh', label: 'Monthly consumption (kWh)', type: 'number', min: 0 },
      { name: 'source', label: 'Lead source', type: 'select', required: true, options: ['Website', 'Meta', 'Google', 'WhatsApp', 'Channel Partner', 'MDB', 'Referral', 'Manual', 'Bulk Upload'] },
      { name: 'campaign', label: 'Campaign', type: 'text' },
      { name: 'temperature', label: 'Temperature', type: 'radio', options: ['Hot', 'Warm', 'Cold'], default: 'Warm' },
    ] },
    { title: 'Classification & follow-up', fields: [
      { name: 'classification', label: 'Classification', type: 'radio', required: true, options: CLASSES, default: 'MQL', span: 'full', help: 'MQL = marketing qualified · SQL = sales qualified · Junk = not genuine' },
      { name: 'junkReason', label: 'Junk / disqualification reason', type: 'select', options: JUNK_REASONS, required: true, showIf: { field: 'classification', equals: 'Junk' } },
      { name: 'assignee', label: 'Assigned to', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
      { name: 'nextFollowUp', label: 'Next follow-up', type: 'date' },
      { name: 'notes', label: 'Remarks', type: 'textarea', rows: 3 },
    ] },
  ] },
}
