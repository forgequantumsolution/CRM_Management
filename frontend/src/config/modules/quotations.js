/**
 * Quotation workflow: Draft → Pending Approval (discount) → Approved → Sent → Accepted / Rejected.
 * Each revision is a new version (v1, v2, …) linked to the same project.
 */
export default {
  entity: 'Quotation', idPrefix: 'QT', subtitle: 'Priced system proposals with versions, discounts, GST and customer acceptance tracking.', primaryAction: 'New Quotation',
  titleKey: 'customer', subtitleKey: 'project', statusKey: 'status',
  stats: [
    { label: 'Open Quotations', icon: 'FileText', where: { status: ['Draft', 'Pending Approval', 'Approved', 'Sent'] } },
    { label: 'Awaiting Discount Approval', icon: 'Hourglass', where: { status: 'Pending Approval' } },
    { label: 'Accepted Value', icon: 'Wallet', metric: 'sum', key: 'total', where: { status: 'Accepted' }, format: 'currency' },
    { label: 'Accepted', icon: 'Trophy', where: { status: 'Accepted' } },
  ],
  charts: [
    { title: 'Quotations by status', type: 'bar', groupBy: 'status' },
    { title: 'Quotations by pricing type', type: 'pie', groupBy: 'pricingType' },
  ],
  columns: [
    { key: 'id', label: 'Quote', type: 'muted', sortable: true },
    { key: 'customer', label: 'Customer', type: 'bold' },
    { key: 'project', label: 'Project' },
    { key: 'version', label: 'Version' },
    { key: 'capacityKw', label: 'kW', type: 'number', align: 'right' },
    { key: 'total', label: 'Total (incl. GST)', type: 'currency', sortable: true, align: 'right' },
    { key: 'owner', label: 'Owner', type: 'avatar' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'status', label: 'Status', options: ['Draft', 'Pending Approval', 'Approved', 'Sent', 'Accepted', 'Rejected', 'Revised'] },
    { key: 'pricingType', label: 'Pricing', options: ['Residential', 'Commercial'] },
  ],
  actions: [
    { label: 'Request discount approval', icon: 'Send', set: { status: 'Pending Approval' }, when: { status: 'Draft' } },
    { label: 'Send to customer', icon: 'Mail', set: { status: 'Sent', sharedWith: 'Customer' }, when: { status: 'Approved' } },
    { label: 'Mark accepted', icon: 'BadgeCheck', set: { status: 'Accepted' }, when: { status: 'Sent' }, note: 'Customer accepted the quote 🎉' },
    { label: 'Mark rejected', icon: 'CircleX', set: { status: 'Rejected' }, when: { status: 'Sent' }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Quote', fields: [
      { name: 'customer', label: 'Customer', type: 'select', optionsFrom: 'customers', required: true },
      { name: 'project', label: 'Project', type: 'select', optionsFrom: 'projects', required: true },
      { name: 'pricingType', label: 'Pricing structure', type: 'radio', required: true, options: ['Residential', 'Commercial'], default: 'Commercial', span: 'full' },
      { name: 'version', label: 'Version', type: 'text', default: 'v1' },
      { name: 'owner', label: 'Owner', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
    ] },
    { title: 'System configuration', fields: [
      { name: 'panelBrand', label: 'Panel', type: 'text', placeholder: 'e.g. Mono PERC 540 Wp' },
      { name: 'panelQty', label: 'Number of panels', type: 'number', min: 0 },
      { name: 'inverterBrand', label: 'Inverter', type: 'text', placeholder: 'e.g. String 50kW ×2' },
      { name: 'capacityKw', label: 'System capacity (kW)', type: 'number', min: 0, unit: 'kW' },
    ] },
    { title: 'Pricing', fields: [
      { name: 'basePrice', label: 'Equipment & system price', type: 'currency', min: 0, required: true },
      { name: 'installationCharges', label: 'Installation & other charges', type: 'currency', min: 0 },
      { name: 'discountPct', label: 'Discount', type: 'percent', min: 0, max: 100, help: 'Above 5% needs discount approval' },
      { name: 'gstPct', label: 'GST', type: 'select', options: [5, 12, 18], default: 18 },
      { name: 'total', label: 'Total (incl. GST)', type: 'currency', min: 0 },
      { name: 'validUntil', label: 'Valid until', type: 'date' },
    ] },
    { title: 'Status', fields: [
      { name: 'status', label: 'Status', type: 'select', required: true, options: ['Draft', 'Pending Approval', 'Approved', 'Sent', 'Accepted', 'Rejected', 'Revised'], default: 'Draft' },
      { name: 'pdf', label: 'Quotation PDF', type: 'file', accept: '.pdf' },
    ] },
  ] },
}
