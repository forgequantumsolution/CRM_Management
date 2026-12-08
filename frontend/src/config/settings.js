// Organisation settings form (rendered with DynamicForm on the Settings page).
export const SETTINGS_SCHEMA = { sections: [
  { title: 'Company', description: 'Basic organisation details used across the app.', fields: [
    { name: 'companyName', label: 'Company name', type: 'text', required: true },
    { name: 'logo', label: 'Company logo', type: 'file', accept: 'image/*' },
    { name: 'timezone', label: 'Time zone', type: 'select', options: ['Asia/Kolkata (IST)', 'Asia/Dubai (GST)', 'Asia/Singapore (SGT)', 'Europe/London (GMT)', 'America/New_York (ET)'], required: true },
    { name: 'currency', label: 'Currency', type: 'select', options: ['INR (₹)', 'USD ($)', 'AED (د.إ)', 'EUR (€)', 'GBP (£)'], required: true },
    { name: 'dateFormat', label: 'Date format', type: 'radio', options: ['DD MMM YYYY', 'DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'] },
    { name: 'fyStart', label: 'Financial year starts', type: 'select', options: ['January', 'April', 'July', 'October'] },
  ] },
  { title: 'Working hours', fields: [
    { name: 'workStart', label: 'Shift start', type: 'time', required: true },
    { name: 'workEnd', label: 'Shift end', type: 'time', required: true, validate: (v, all) => (v && all.workStart && v <= all.workStart ? 'Shift end must be after start' : undefined) },
    { name: 'workDays', label: 'Working days', type: 'multiselect', options: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], required: true },
    { name: 'graceMinutes', label: 'Late grace period', type: 'number', min: 0, max: 120, unit: 'min' },
  ] },
  { title: 'Attendance', fields: [
    { name: 'selfieRequired', label: 'Selfie at punch-in', type: 'switch', description: 'Require a selfie with every punch' },
    { name: 'geofenceAttendance', label: 'Geo-fenced punch-in', type: 'switch', description: 'Allow punch-in only near assigned locations' },
    { name: 'geofenceRadius', label: 'Geo-fence radius', type: 'number', min: 50, max: 2000, unit: 'm', showIf: { field: 'geofenceAttendance', truthy: true } },
    { name: 'autoCheckout', label: 'Auto check-out at', type: 'time', help: 'Closes open punches at this time' },
  ] },
  { title: 'Live tracking', fields: [
    { name: 'trackingInterval', label: 'Location ping interval', type: 'number', min: 5, max: 600, unit: 'sec', required: true, help: 'Also used by the Live Tracking map' },
    { name: 'minAccuracy', label: 'Ignore fixes worse than', type: 'number', min: 10, max: 500, unit: 'm' },
    { name: 'trackOnlyInShift', label: 'Track during shift only', type: 'switch', description: 'Privacy: no tracking outside working hours' },
    { name: 'batterySaver', label: 'Battery saver', type: 'switch', description: 'Reduce ping rate when battery is below 20%' },
  ] },
  { title: 'Expenses', fields: [
    { name: 'perKmBike', label: 'Two-wheeler rate', type: 'currency', min: 0, help: 'Per km' },
    { name: 'perKmCar', label: 'Four-wheeler rate', type: 'currency', min: 0, help: 'Per km' },
    { name: 'dailyLimit', label: 'Daily claim limit', type: 'currency', min: 0 },
    { name: 'receiptAbove', label: 'Receipt mandatory above', type: 'currency', min: 0 },
    { name: 'autoApproveBelow', label: 'Auto-approve claims below', type: 'currency', min: 0 },
    { name: 'claimWindowDays', label: 'Claim submission window', type: 'number', min: 1, max: 90, unit: 'days' },
  ] },
  { title: 'Visitors', fields: [
    { name: 'visitorNda', label: 'NDA required', type: 'switch', description: 'Visitors must accept the NDA' },
    { name: 'notifyHost', label: 'Notify host on check-in', type: 'switch' },
    { name: 'passValidityHours', label: 'QR pass validity', type: 'number', min: 1, max: 72, unit: 'hrs' },
    { name: 'kioskEnabled', label: 'Self check-in kiosk', type: 'switch', description: 'Enable the public /kiosk page' },
  ] },
  { title: 'Notifications', fields: [
    { name: 'notifyEmail', label: 'Email', type: 'switch' },
    { name: 'notifyWhatsapp', label: 'WhatsApp', type: 'switch' },
    { name: 'notifySms', label: 'SMS', type: 'switch' },
    { name: 'dailyDigest', label: 'Daily digest to managers', type: 'switch' },
  ] },
  { title: 'Security', description: 'Applies to every user account.', fields: [
    { name: 'passwordMinLength', label: 'Minimum password length', type: 'number', min: 6, max: 32, required: true },
    { name: 'sessionTimeout', label: 'Idle session timeout', type: 'number', min: 5, max: 720, unit: 'min' },
    { name: 'enforce2fa', label: 'Enforce 2FA for all users', type: 'switch' },
    { name: 'ipRestriction', label: 'Restrict sign-in by IP', type: 'switch' },
    { name: 'allowedIps', label: 'Allowed IPs / ranges', type: 'textarea', rows: 2, placeholder: 'One per line, e.g. 203.0.113.0/24', showIf: { field: 'ipRestriction', truthy: true }, required: true },
  ] },
] }
