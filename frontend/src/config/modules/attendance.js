import { hoursBetween } from '../../lib/format'

export default {
  entity: 'Attendance Record', idPrefix: 'ATT', subtitle: 'Daily punch-ins with selfie, GPS and QR verification.', primaryAction: 'Mark Attendance',
  titleKey: 'employee', subtitleKey: 'date', statusKey: 'status', avatarKey: 'employee',
  computed: { hours: (r) => hoursBetween(r.checkIn, r.checkOut) },
  stats: [
    { label: 'Present Today', icon: 'UserCheck', where: { date: { today: true }, status: ['Present', 'Late', 'Half Day'] } },
    { label: 'Late Today', icon: 'Clock', where: { date: { today: true }, status: 'Late' } },
    { label: 'On Leave Today', icon: 'Plane', where: { date: { today: true }, status: 'On Leave' } },
    { label: 'Avg. Hours Worked', icon: 'Timer', metric: 'avg', key: 'hours', where: { hours: { gte: 0.1 } }, format: 'hours' },
  ],
  charts: [
    { title: 'Attendance by status', type: 'pie', groupBy: 'status' },
    { title: 'Daily present count', type: 'bar', groupBy: 'date', bucket: 'weekday', where: { status: ['Present', 'Late', 'Half Day'] } },
  ],
  columns: [
    { key: 'employee', label: 'Employee', type: 'avatar', sortable: true },
    { key: 'date', label: 'Date', type: 'date', sortable: true },
    { key: 'checkIn', label: 'Check-in', type: 'time' },
    { key: 'checkOut', label: 'Check-out', type: 'time' },
    { key: 'hours', label: 'Hours', type: 'number', align: 'right', sortable: true },
    { key: 'checkInMethod', label: 'Method', type: 'muted' },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [{ key: 'status', label: 'Status', options: ['Present', 'Late', 'Half Day', 'Absent', 'On Leave'] }],
  actions: [
    { label: 'Approve Leave', permission: 'approve', icon: 'CircleCheck', set: { leaveApproved: true }, when: { status: 'On Leave', leaveApproved: [undefined, false, ''] }, note: 'Leave approved' },
    { label: 'Regularise as Present', permission: 'approve', icon: 'UserCheck', set: { status: 'Present' }, when: { status: ['Late', 'Absent', 'Half Day'] }, variant: 'outline' },
  ],
  form: { sections: [
    { title: 'Attendance', fields: [
      { name: 'employee', label: 'Employee', type: 'select', optionsFrom: 'employees', required: true },
      { name: 'date', label: 'Date', type: 'date', required: true, default: 'today' },
      { name: 'status', label: 'Status', type: 'radio', required: true, options: ['Present', 'Late', 'Half Day', 'Absent', 'On Leave'], default: 'Present' },
      { name: 'shift', label: 'Shift', type: 'select', options: ['General (9 AM – 6 PM)', 'Morning (7 AM – 4 PM)', 'Evening (1 PM – 10 PM)'], default: 'General (9 AM – 6 PM)' },
    ] },
    { title: 'Punch details', description: 'Captured automatically on the mobile app; editable by admins.', fields: [
      { name: 'checkIn', label: 'Check-in time', type: 'time', default: 'now', required: true, showIf: { field: 'status', in: ['Present', 'Late', 'Half Day'] } },
      { name: 'checkOut', label: 'Check-out time', type: 'time', showIf: { field: 'status', in: ['Present', 'Late', 'Half Day'] },
        validate: (v, all) => (v && all.checkIn && v <= all.checkIn ? 'Check-out must be after check-in' : undefined) },
      { name: 'checkInMethod', label: 'Verification method', type: 'select', options: ['Selfie + GPS', 'QR Code', 'Biometric', 'Manual (admin)'], default: 'Selfie + GPS', showIf: { field: 'status', in: ['Present', 'Late', 'Half Day'] } },
      { name: 'location', label: 'Punch-in location', type: 'location', showIf: { field: 'status', in: ['Present', 'Late', 'Half Day'] } },
      { name: 'selfie', label: 'Selfie', type: 'file', accept: 'image/*', showIf: { field: 'checkInMethod', equals: 'Selfie + GPS' } },
    ] },
    { title: 'Leave', fields: [
      { name: 'leaveType', label: 'Leave type', type: 'select', required: true, options: ['Casual Leave', 'Sick Leave', 'Earned Leave', 'Unpaid Leave', 'Comp Off'], showIf: { field: 'status', equals: 'On Leave' } },
      { name: 'leaveReason', label: 'Reason', type: 'textarea', showIf: { field: 'status', equals: 'On Leave' } },
      { name: 'remarks', label: 'Remarks', type: 'textarea', rows: 2 },
    ] },
  ] },
}
