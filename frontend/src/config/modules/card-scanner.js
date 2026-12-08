export default {
  entity: 'Scanned Card', idPrefix: 'SC', subtitle: 'Scan a visiting card and AI fills in the contact for you.', primaryAction: 'Scan Card',
  titleKey: 'name', subtitleKey: 'company', statusKey: 'saveAs', avatarKey: 'name',
  stats: [
    { label: 'Cards Scanned', icon: 'ScanLine' },
    { label: 'Saved as Leads', icon: 'UserPlus', where: { saveAs: 'Lead' } },
    { label: 'Scanned Today', icon: 'CalendarCheck', where: { scanDate: { today: true } } },
    { label: 'Lead Conversion', icon: 'TrendingUp', metric: 'percent', where: { saveAs: 'Lead' }, format: 'percent' },
  ],
  charts: [
    { title: 'Scans by team member', type: 'bar', groupBy: 'scannedBy' },
    { title: 'Saved as', type: 'pie', groupBy: 'saveAs' },
  ],
  columns: [
    { key: 'name', label: 'Name', type: 'avatar', sortable: true },
    { key: 'company', label: 'Company', type: 'bold' },
    { key: 'phone', label: 'Phone' },
    { key: 'email', label: 'Email', type: 'muted' },
    { key: 'scannedBy', label: 'Scanned By' },
    { key: 'saveAs', label: 'Saved As', type: 'status' },
  ],
  form: { sections: [
    { title: 'Scan', description: 'Upload a photo of the card. AI reads it and fills the fields below. Check them before saving.', fields: [
      { name: 'cardImage', label: 'Card photo', type: 'ocr' },
    ] },
    { title: 'Contact details', fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'designation', label: 'Designation', type: 'text' },
      { name: 'company', label: 'Company', type: 'text', required: true },
      { name: 'phone', label: 'Phone', type: 'tel', required: true },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'website', label: 'Website', type: 'text' },
      { name: 'address', label: 'Address', type: 'textarea', rows: 2 },
    ] },
    { title: 'Save as', fields: [
      { name: 'saveAs', label: 'Save as', type: 'radio', options: ['Contact', 'Lead'], default: 'Lead', required: true },
      { name: 'scannedBy', label: 'Scanned by', type: 'select', optionsFrom: 'employees', default: 'currentUser' },
      { name: 'scanDate', label: 'Scan date', type: 'date', default: 'today' },
      { name: 'metAt', label: 'Met at', type: 'text', placeholder: 'e.g. Pharma Expo 2026' },
      { name: 'notes', label: 'Notes', type: 'textarea', rows: 2 },
    ] },
  ] },
}
