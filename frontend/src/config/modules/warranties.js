/**
 * Warranty certificate workflow (never issued without verification and approval):
 * Pending Verification → Approval Requested → Approved → Certificate Issued
 *                      ↘ Sent Back (correction) → Approval Requested      ↘ Rejected (remarks mandatory)
 */
const STATUSES = ['Pending Verification', 'Approval Requested', 'Sent Back', 'Rejected', 'Approved', 'Certificate Issued']

export default {
  entity: 'Warranty', idPrefix: 'WC', subtitle: 'Warranty approval requests after commissioning, with serial-number mapping and certificates issued only after approval.', primaryAction: 'New Warranty Request',
  titleKey: 'project', subtitleKey: 'customer', statusKey: 'status',
  stats: [
    { label: 'Awaiting Approval', icon: 'Hourglass', where: { status: ['Approval Requested'] } },
    { label: 'Pending Verification', icon: 'FileSignature', where: { status: ['Pending Verification', 'Sent Back'] } },
    { label: 'Certificates Issued', icon: 'Award', where: { status: 'Certificate Issued' } },
    { label: 'Rejected', icon: 'CircleX', where: { status: 'Rejected' } },
  ],
  charts: [
    { title: 'Warranty requests by status', type: 'bar', groupBy: 'status' },
    { title: 'By product type', type: 'pie', groupBy: 'productType' },
  ],
  columns: [
    { key: 'id', label: 'Request', type: 'muted', sortable: true },
    { key: 'customer', label: 'Customer', type: 'bold' },
    { key: 'project', label: 'Project' },
    { key: 'productType', label: 'Product' },
    { key: 'warrantyYears', label: 'Years', type: 'number', align: 'right' },
    { key: 'endDate', label: 'Valid until', type: 'date', sortable: true },
    { key: 'requestedBy', label: 'Requested by', type: 'avatar' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'status', label: 'Status', options: STATUSES },
    { key: 'productType', label: 'Product', options: ['Solar Panels', 'Inverter', 'Battery', 'Mounting Structure'] },
  ],
  actions: [
    { label: 'Approve & issue certificate', icon: 'Award', set: { status: 'Certificate Issued', documentsVerified: true, remarks: '' }, when: { status: 'Approval Requested' }, note: 'Warranty certificate issued' },
    { label: 'Send back for correction', icon: 'RotateCcw', set: { status: 'Sent Back' }, when: { status: ['Approval Requested', 'Pending Verification'] }, variant: 'outline' },
    { label: 'Reject', icon: 'CircleX', set: { status: 'Rejected' }, when: { status: 'Approval Requested' }, variant: 'outline' },
    { label: 'Submit for approval', icon: 'Send', set: { status: 'Approval Requested', documentsVerified: true }, when: { status: ['Pending Verification', 'Sent Back'] } },
  ],
  form: { sections: [
    { title: 'Project', fields: [
      { name: 'project', label: 'Project', type: 'select', optionsFrom: 'projects', required: true },
      { name: 'customer', label: 'Customer', type: 'select', optionsFrom: 'customers', required: true },
      { name: 'requestedBy', label: 'Requested by', type: 'select', optionsFrom: 'employees', required: true, default: 'currentUser' },
      { name: 'installationJob', label: 'Installation job ID', type: 'text', placeholder: 'e.g. INS-9001' },
    ] },
    { title: 'Product & serial numbers', description: 'Inverter and other equipment serials are mapped to the plant record.', fields: [
      { name: 'productType', label: 'Product type', type: 'select', required: true, options: ['Solar Panels', 'Inverter', 'Battery', 'Mounting Structure'] },
      { name: 'productModel', label: 'Model', type: 'text', required: true },
      { name: 'serialNumbers', label: 'Serial numbers / batch', type: 'textarea', rows: 2, required: true },
      { name: 'warrantyYears', label: 'Warranty period (years)', type: 'number', min: 1, required: true },
      { name: 'startDate', label: 'Warranty start', type: 'date', required: true },
      { name: 'endDate', label: 'Warranty end', type: 'date' },
    ] },
    { title: 'Verification', fields: [
      { name: 'documentsVerified', label: 'Documents verified', type: 'switch' },
      { name: 'supportingDocs', label: 'Supporting documents', type: 'file', accept: '.pdf,image/*', multiple: true },
      { name: 'status', label: 'Status', type: 'select', required: true, options: STATUSES, default: 'Pending Verification' },
      { name: 'remarks', label: 'Remarks (mandatory when rejected or sent back)', type: 'textarea', rows: 2 },
      { name: 'certificateNo', label: 'Certificate number', type: 'text', help: 'Generated automatically when the certificate is issued' },
    ] },
  ] },
}
