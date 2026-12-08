export default {
  entity: 'Channel Partner / MDB', idPrefix: 'CP', subtitle: 'Channel Partners and Master Distributors: territory, agreement, KYC, leads submitted and revenue.', primaryAction: 'Onboard Partner',
  titleKey: 'name', subtitleKey: 'territory', statusKey: 'status',
  stats: [
    { label: 'Active Partners', icon: 'Network', where: { status: 'Active' } },
    { label: 'Master Distributors', icon: 'Building2', where: { kind: 'Master Distributor' } },
    { label: 'Leads Submitted', icon: 'Inbox', metric: 'sum', key: 'leadsSubmitted', format: 'number' },
    { label: 'Partner Revenue', icon: 'Wallet', metric: 'sum', key: 'revenue', format: 'currency' },
  ],
  charts: [
    { title: 'Revenue by partner', type: 'bar', groupBy: 'name', metric: 'sum', key: 'revenue' },
    { title: 'Partners by type', type: 'pie', groupBy: 'kind' },
  ],
  columns: [
    { key: 'id', label: 'Partner ID', type: 'muted', sortable: true },
    { key: 'name', label: 'Organisation', type: 'bold', sortable: true },
    { key: 'kind', label: 'Type', type: 'status' },
    { key: 'territory', label: 'Territory' },
    { key: 'leadsSubmitted', label: 'Leads', type: 'number', align: 'right' },
    { key: 'projectsWon', label: 'Projects won', type: 'number', align: 'right' },
    { key: 'revenue', label: 'Revenue', type: 'currency', sortable: true, align: 'right' },
    { key: 'kycStatus', label: 'KYC', type: 'status' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'kind', label: 'Type', options: ['Channel Partner', 'Master Distributor'] },
    { key: 'status', label: 'Status', options: ['Active', 'Inactive'] },
    { key: 'kycStatus', label: 'KYC', options: ['Verified', 'Pending', 'Rejected'] },
  ],
  actions: [
    { label: 'Deactivate', icon: 'Pause', set: { status: 'Inactive' }, when: { status: 'Active' }, variant: 'outline' },
    { label: 'Activate', icon: 'Play', set: { status: 'Active' }, when: { status: 'Inactive' } },
    { label: 'Verify KYC', icon: 'ShieldCheck', set: { kycStatus: 'Verified' }, when: { kycStatus: 'Pending' }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Organisation', fields: [
      { name: 'name', label: 'Organisation name', type: 'text', required: true, span: 'full' },
      { name: 'kind', label: 'Partner type', type: 'radio', required: true, options: ['Channel Partner', 'Master Distributor'], default: 'Channel Partner', span: 'full' },
      { name: 'territory', label: 'Territory', type: 'select', required: true, options: ['Mumbai', 'Thane', 'Navi Mumbai', 'Pune', 'Nashik', 'Other'] },
      { name: 'gstin', label: 'GSTIN', type: 'text', pattern: '^$|^[0-9A-Z]{15}$', patternMessage: 'GSTIN must be 15 characters' },
    ] },
    { title: 'Contact & login', fields: [
      { name: 'contactPerson', label: 'Contact person', type: 'text', required: true },
      { name: 'phone', label: 'Phone', type: 'tel', required: true },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'partnerLogin', label: 'Partner portal login', type: 'email', help: 'Partners use this login to submit leads and track their own projects only' },
    ] },
    { title: 'Agreement & compliance', fields: [
      { name: 'agreementStatus', label: 'Agreement', type: 'select', options: ['Signed', 'Pending', 'Expired'], default: 'Pending' },
      { name: 'agreement', label: 'Signed agreement', type: 'file', accept: '.pdf' },
      { name: 'kycStatus', label: 'KYC', type: 'select', options: ['Verified', 'Pending', 'Rejected'], default: 'Pending' },
      { name: 'kycDocs', label: 'KYC documents', type: 'file', accept: '.pdf,image/*', multiple: true },
      { name: 'status', label: 'Status', type: 'radio', options: ['Active', 'Inactive'], default: 'Active' },
      { name: 'owner', label: 'Relationship manager', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
    ] },
  ] },
}
