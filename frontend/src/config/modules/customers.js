export default {
  entity: 'Customer', idPrefix: 'CU', subtitle: 'One record per customer, with every project, document, complaint and warranty linked to it.', primaryAction: 'Add Customer',
  titleKey: 'name', subtitleKey: 'contactPerson', statusKey: 'status',
  stats: [
    { label: 'Customers', icon: 'Building2' },
    { label: 'Commercial', icon: 'Store', where: { type: 'Commercial' } },
    { label: 'Residential', icon: 'Handshake', where: { type: 'Residential' } },
    { label: 'Linked to My Arkannect App', icon: 'Mail', where: { appAccount: 'Linked' } },
  ],
  charts: [
    { title: 'Customers by type', type: 'pie', groupBy: 'type' },
    { title: 'Customers by city', type: 'bar', groupBy: 'city' },
  ],
  columns: [
    { key: 'id', label: 'Customer ID', type: 'muted', sortable: true },
    { key: 'name', label: 'Customer', type: 'bold', sortable: true },
    { key: 'type', label: 'Type', type: 'status' },
    { key: 'contactPerson', label: 'Contact' },
    { key: 'city', label: 'City' },
    { key: 'projectCount', label: 'Projects', type: 'number', align: 'right' },
    { key: 'appAccount', label: 'App account', type: 'status' },
    { key: 'accountOwner', label: 'Owner', type: 'avatar' },
  ],
  filters: [
    { key: 'type', label: 'Type', options: ['Residential', 'Commercial'] },
    { key: 'status', label: 'Status', options: ['Active', 'Inactive'] },
    { key: 'appAccount', label: 'App account', options: ['Linked', 'Not linked'] },
  ],
  form: { sections: [
    { title: 'Customer', fields: [
      { name: 'name', label: 'Customer / organisation name', type: 'text', required: true, span: 'full' },
      { name: 'type', label: 'Customer type', type: 'radio', required: true, options: ['Residential', 'Commercial'], default: 'Residential', span: 'full' },
      { name: 'gstin', label: 'GSTIN', type: 'text', pattern: '^$|^[0-9A-Z]{15}$', patternMessage: 'GSTIN must be 15 characters' },
      { name: 'address', label: 'Address', type: 'textarea', rows: 2 },
      { name: 'city', label: 'City', type: 'text', required: true },
      { name: 'state', label: 'State', type: 'text' },
      { name: 'pincode', label: 'PIN code', type: 'text', pattern: '^$|^\\d{6}$', patternMessage: 'PIN code must be 6 digits' },
    ] },
    { title: 'Contacts', description: 'Add more contact persons from the record once it is created.', fields: [
      { name: 'contactPerson', label: 'Primary contact', type: 'text', required: true },
      { name: 'phone', label: 'Phone', type: 'tel', required: true },
      { name: 'email', label: 'Email', type: 'email' },
    ] },
    { title: 'Account', fields: [
      { name: 'accountOwner', label: 'Account owner', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
      { name: 'appAccount', label: 'My Arkannect App account', type: 'select', options: ['Linked', 'Not linked'], default: 'Not linked' },
      { name: 'status', label: 'Status', type: 'select', options: ['Active', 'Inactive'], default: 'Active' },
      { name: 'kycVerified', label: 'KYC verified', type: 'switch' },
    ] },
  ] },
}
