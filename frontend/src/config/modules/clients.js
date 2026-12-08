export default {
  entity: 'Client', idPrefix: 'CL', subtitle: 'Your pipeline from first contact to closed deal.', primaryAction: 'Add Client / Lead',
  titleKey: 'company', subtitleKey: 'contact', statusKey: 'stage',
  stats: [
    { label: 'Open Leads', icon: 'Users', where: { stage: ['New', 'Qualified', 'Proposal', 'Negotiation'] } },
    { label: 'Pipeline Value', icon: 'Wallet', metric: 'sum', key: 'value', where: { stage: ['New', 'Qualified', 'Proposal', 'Negotiation'] }, format: 'currency' },
    { label: 'Won Deals', icon: 'Trophy', where: { stage: 'Won' } },
    { label: 'Win Rate', icon: 'Target', metric: 'percent', where: { stage: 'Won' }, format: 'percent' },
  ],
  charts: [
    { title: 'Pipeline value by stage', type: 'bar', groupBy: 'stage', metric: 'sum', key: 'value' },
    { title: 'Leads by source', type: 'pie', groupBy: 'source' },
  ],
  columns: [
    { key: 'company', label: 'Company', type: 'bold', sortable: true },
    { key: 'contact', label: 'Contact' },
    { key: 'type', label: 'Type', type: 'status' },
    { key: 'stage', label: 'Stage', type: 'status' },
    { key: 'value', label: 'Value', type: 'currency', sortable: true, align: 'right' },
    { key: 'owner', label: 'Owner', type: 'avatar' },
  ],
  filters: [
    { key: 'stage', label: 'Stage', options: ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'] },
    { key: 'type', label: 'Type', options: ['Lead', 'Customer'] },
  ],
  actions: [
    { label: 'Mark Won', icon: 'Trophy', set: { stage: 'Won', type: 'Customer', probability: 100 }, when: { stage: ['New', 'Qualified', 'Proposal', 'Negotiation'] }, note: 'Deal won 🎉' },
    { label: 'Mark Lost', icon: 'CircleX', set: { stage: 'Lost', probability: 0 }, when: { stage: ['New', 'Qualified', 'Proposal', 'Negotiation'] }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Company', fields: [
      { name: 'type', label: 'Record type', type: 'radio', options: ['Lead', 'Customer'], default: 'Lead', required: true, span: 'full' },
      { name: 'company', label: 'Company name', type: 'text', required: true },
      { name: 'industry', label: 'Industry', type: 'select', options: ['Residential', 'Commercial', 'Industrial', 'Institutional', 'Government', 'Agriculture', 'Other'] },
      { name: 'website', label: 'Website', type: 'url', placeholder: 'www.example.com' },
      { name: 'gstin', label: 'GSTIN', type: 'text', pattern: '^$|^[0-9A-Z]{15}$', patternMessage: 'GSTIN must be 15 characters' },
      { name: 'address', label: 'Address', type: 'textarea', rows: 2 },
      { name: 'city', label: 'City', type: 'text' },
      { name: 'pincode', label: 'PIN code', type: 'text', pattern: '^$|^\\d{6}$', patternMessage: 'PIN code must be 6 digits' },
    ] },
    { title: 'Primary contact', fields: [
      { name: 'contact', label: 'Contact name', type: 'text', required: true },
      { name: 'designation', label: 'Designation', type: 'text' },
      { name: 'phone', label: 'Phone', type: 'tel', required: true },
      { name: 'email', label: 'Email', type: 'email' },
    ] },
    { title: 'Deal', fields: [
      { name: 'stage', label: 'Stage', type: 'select', required: true, options: ['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'], default: 'New' },
      { name: 'source', label: 'Lead source', type: 'select', options: ['Field Visit', 'Referral', 'Website', 'Campaign', 'Card Scan', 'Cold Call', 'Exhibition'] },
      { name: 'value', label: 'Deal value', type: 'currency', min: 0 },
      { name: 'probability', label: 'Win probability', type: 'percent', min: 0, max: 100 },
      { name: 'expectedClose', label: 'Expected close date', type: 'date' },
      { name: 'owner', label: 'Owner', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
      { name: 'lostReason', label: 'Lost reason', type: 'select', options: ['Price too high', 'Chose competitor', 'No budget', 'No response', 'Not a fit'], required: true, showIf: { field: 'stage', equals: 'Lost' } },
      { name: 'tags', label: 'Tags', type: 'multiselect', options: ['Hot', 'Key Account', 'Enterprise', 'Channel Partner', 'Subsidy Eligible', 'Net Metering', 'Government'] },
      { name: 'notes', label: 'Notes', type: 'textarea', rows: 3 },
    ] },
  ] },
}
