export default {
  entity: 'Employee', idPrefix: 'EMP', subtitle: 'Your field team: roles, regions, shifts and targets.', primaryAction: 'Add Employee',
  titleKey: 'name', subtitleKey: 'role', statusKey: 'status', avatarKey: 'name',
  stats: [
    { label: 'Total Employees', icon: 'Users' },
    { label: 'Active', icon: 'UserCheck', where: { status: 'Active' } },
    { label: 'On Field Now', icon: 'MapPin', where: { liveStatus: 'On Field' } },
    { label: 'Monthly Target', icon: 'Target', metric: 'sum', key: 'monthlyTarget', format: 'currency' },
  ],
  charts: [
    { title: 'Team by role', type: 'pie', groupBy: 'role' },
    { title: 'Team by region', type: 'bar', groupBy: 'region' },
  ],
  columns: [
    { key: 'name', label: 'Employee', type: 'avatar', sortable: true },
    { key: 'role', label: 'Role' },
    { key: 'department', label: 'Department', type: 'muted' },
    { key: 'region', label: 'Region' },
    { key: 'phone', label: 'Phone', type: 'muted' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'department', label: 'Department', options: ['Sales', 'Projects', 'Service', 'Operations', 'Marketing'] },
    { key: 'status', label: 'Status', options: ['Active', 'On Leave', 'Inactive'] },
  ],
  form: { sections: [
    { title: 'Personal details', description: 'Basic information about the employee.', fields: [
      { name: 'name', label: 'Full name', type: 'text', required: true, placeholder: 'e.g. Rahul Sharma' },
      { name: 'email', label: 'Work email', type: 'email', required: true, placeholder: 'name@company.com' },
      { name: 'phone', label: 'Mobile number', type: 'tel', required: true, placeholder: '+91 98XXX XXXXX' },
      { name: 'dob', label: 'Date of birth', type: 'date' },
      { name: 'gender', label: 'Gender', type: 'radio', options: ['Male', 'Female', 'Other'], span: 'half' },
      { name: 'bloodGroup', label: 'Blood group', type: 'select', options: ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'] },
      { name: 'address', label: 'Residential address', type: 'textarea', rows: 2 },
      { name: 'photo', label: 'Profile photo', type: 'file', accept: 'image/*' },
    ] },
    { title: 'Employment', description: 'Role, reporting line and working hours.', fields: [
      { name: 'role', label: 'Designation', type: 'select', required: true, options: ['Sales Executive', 'Area Manager', 'Regional Manager', 'Site Surveyor', 'Installation Lead', 'O&M Technician', 'Project Manager', 'Channel Partner Manager'] },
      { name: 'department', label: 'Department', type: 'select', required: true, options: ['Sales', 'Projects', 'Service', 'Operations', 'Marketing'] },
      { name: 'region', label: 'Region / territory', type: 'text', required: true, placeholder: 'e.g. Mumbai West' },
      { name: 'manager', label: 'Reporting manager', type: 'select', optionsFrom: 'employees' },
      { name: 'joiningDate', label: 'Joining date', type: 'date', required: true, default: 'today' },
      { name: 'employmentType', label: 'Employment type', type: 'select', options: ['Full-time', 'Contract', 'Intern'], default: 'Full-time' },
      { name: 'shift', label: 'Shift', type: 'select', options: ['General (9 AM – 6 PM)', 'Morning (7 AM – 4 PM)', 'Evening (1 PM – 10 PM)'], default: 'General (9 AM – 6 PM)' },
      { name: 'status', label: 'Status', type: 'select', options: ['Active', 'On Leave', 'Inactive'], default: 'Active', required: true },
    ] },
    { title: 'Targets & tracking', fields: [
      { name: 'monthlyTarget', label: 'Monthly sales target', type: 'currency', min: 0 },
      { name: 'dailyVisitTarget', label: 'Daily visit target', type: 'number', min: 0, unit: 'visits' },
      { name: 'trackingEnabled', label: 'Live location tracking', type: 'switch', default: true, description: 'Track location during working hours only' },
      { name: 'geofenceAttendance', label: 'Geo-fenced attendance', type: 'switch', default: false, description: 'Allow punch-in only at assigned locations' },
    ] },
    { title: 'Emergency contact', fields: [
      { name: 'emergencyName', label: 'Contact name', type: 'text' },
      { name: 'emergencyPhone', label: 'Contact phone', type: 'tel' },
    ] },
  ] },
}
