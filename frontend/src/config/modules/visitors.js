export default {
  entity: 'Visitor', idPrefix: 'VIS', subtitle: 'Pre-register guests, issue QR passes and track check-in and check-out.', primaryAction: 'Register Visitor',
  titleKey: 'name', subtitleKey: 'purpose', statusKey: 'status', avatarKey: 'name',
  stats: [
    { label: 'Expected Today', icon: 'CalendarClock', where: { visitDate: { today: true }, status: 'Expected' } },
    { label: 'Inside Now', icon: 'DoorOpen', where: { status: 'Checked In' } },
    { label: 'Visitors Today', icon: 'Users', where: { visitDate: { today: true } } },
    { label: 'NDA Signed', icon: 'FileSignature', where: { ndaSigned: true } },
  ],
  charts: [
    { title: 'Visitors by type', type: 'pie', groupBy: 'visitorType' },
    { title: 'Visitors per day', type: 'bar', groupBy: 'visitDate', bucket: 'weekday' },
  ],
  columns: [
    { key: 'name', label: 'Visitor', type: 'avatar', sortable: true },
    { key: 'visitorType', label: 'Type' },
    { key: 'host', label: 'Host' },
    { key: 'visitDate', label: 'Date', type: 'date', sortable: true },
    { key: 'expectedTime', label: 'Time', type: 'time' },
    { key: 'passCode', label: 'Pass', type: 'muted' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'status', label: 'Status', options: ['Expected', 'Checked In', 'Checked Out', 'Cancelled'] },
    { key: 'visitorType', label: 'Type', options: ['Guest', 'Client', 'Vendor', 'Interview', 'Delivery', 'Contractor'] },
  ],
  actions: [
    { label: 'Check In', permission: 'approve', icon: 'LogIn', set: { status: 'Checked In', checkInAt: '$now' }, when: { status: 'Expected' } },
    { label: 'Check Out', permission: 'approve', icon: 'LogOut', set: { status: 'Checked Out', checkOutAt: '$now' }, when: { status: 'Checked In' } },
    { label: 'Cancel Visit', permission: 'approve', icon: 'CircleX', set: { status: 'Cancelled' }, when: { status: 'Expected' }, variant: 'outline', confirm: 'Cancel this visit? The QR pass will stop working.' },
  ],
  form: { sections: [
    { title: 'Visitor', fields: [
      { name: 'name', label: 'Full name', type: 'text', required: true },
      { name: 'phone', label: 'Mobile number', type: 'tel', required: true, help: 'The QR pass is sent here by SMS/WhatsApp' },
      { name: 'email', label: 'Email', type: 'email' },
      { name: 'company', label: 'Company', type: 'text' },
      { name: 'visitorType', label: 'Visitor type', type: 'select', required: true, options: ['Guest', 'Client', 'Vendor', 'Interview', 'Delivery', 'Contractor'] },
      { name: 'photo', label: 'Visitor photo', type: 'file', accept: 'image/*' },
    ] },
    { title: 'Visit', fields: [
      { name: 'purpose', label: 'Purpose of visit', type: 'text', required: true },
      { name: 'host', label: 'Host (whom to meet)', type: 'select', optionsFrom: 'employees', required: true },
      { name: 'visitDate', label: 'Visit date', type: 'date', required: true, default: 'today' },
      { name: 'expectedTime', label: 'Expected time', type: 'time', required: true, default: 'now' },
      { name: 'accessArea', label: 'Access areas', type: 'multiselect', options: ['Reception', 'Meeting Room', 'Office Floor', 'Warehouse', 'Factory Floor'], default: ['Reception'] },
      { name: 'status', label: 'Status', type: 'select', options: ['Expected', 'Checked In', 'Checked Out', 'Cancelled'], default: 'Expected' },
    ] },
    { title: 'Security & compliance', fields: [
      { name: 'idType', label: 'ID proof', type: 'select', options: ['Aadhaar', 'PAN', 'Driving Licence', 'Passport', 'Company ID'] },
      { name: 'idNumber', label: 'ID number', type: 'text', help: 'Store only the last 4 digits where possible' },
      { name: 'vehicleNumber', label: 'Vehicle number', type: 'text', placeholder: 'MH 02 AB 1234' },
      { name: 'itemsCarried', label: 'Laptop / items carried', type: 'text' },
      { name: 'ndaSigned', label: 'NDA signed', type: 'switch', description: 'Visitor accepted the NDA' },
      { name: 'passCode', label: 'Pass code', type: 'text', default: 'code:VP', readOnly: true, help: 'Generated automatically and encoded in the QR pass' },
    ] },
  ] },
}
