// Login accounts. A user links to an employee record (for data scope) and has exactly one role.
export default {
  entity: 'User', idPrefix: 'U', subtitle: 'Login accounts for your team: who can sign in, with which role, and their status.', primaryAction: 'Invite User',
  titleKey: 'name', subtitleKey: 'email', statusKey: 'status', avatarKey: 'name',
  stats: [
    { label: 'Total Users', icon: 'Users' },
    { label: 'Active', icon: 'UserCheck', where: { status: 'Active' } },
    { label: 'Pending Invites', icon: 'Mail', where: { status: 'Invited' } },
    { label: '2FA Enabled', icon: 'ShieldCheck', where: { twoFactor: true } },
  ],
  charts: [
    { title: 'Users by role', type: 'pie', groupBy: 'roleName' },
    { title: 'Users by status', type: 'bar', groupBy: 'status' },
  ],
  columns: [
    { key: 'name', label: 'User', type: 'avatar', sortable: true },
    { key: 'email', label: 'Email', type: 'muted' },
    { key: 'roleName', label: 'Role', type: 'role' },
    { key: 'employee', label: 'Linked employee', type: 'muted' },
    { key: 'lastLogin', label: 'Last sign-in', type: 'ago', sortable: true },
    { key: 'status', label: 'Status', type: 'status' },
  ],
  filters: [
    { key: 'roleName', label: 'Role', optionsFrom: 'roleNames' },
    { key: 'status', label: 'Status', options: ['Active', 'Invited', 'Suspended'] },
  ],
  actions: [
    { label: 'Suspend', icon: 'Ban', set: { status: 'Suspended' }, when: { status: ['Active', 'Invited'] }, variant: 'outline', confirm: 'Suspend this account? The user is signed out and can’t sign in until re-activated.' },
    { label: 'Activate', icon: 'CircleCheck', set: { status: 'Active' }, when: { status: 'Suspended' } },
    { label: 'Resend Invite', icon: 'Send', set: { status: 'Invited' }, when: { status: 'Invited' }, variant: 'outline', note: 'Invitation email re-sent' },
    { label: 'Reset Password', icon: 'KeyRound', set: { mustChangePassword: true }, when: { status: 'Active' }, variant: 'outline', note: 'Password reset link sent', confirm: 'Send a password reset link? The user must set a new password at next sign-in.' },
  ],
  form: { sections: [
    { title: 'Account', description: 'The person’s sign-in identity.', fields: [
      { name: 'name', label: 'Full name', type: 'text', required: true },
      { name: 'email', label: 'Work email (login)', type: 'email', required: true, help: 'Used to sign in. Must be unique.' },
      { name: 'phone', label: 'Mobile number', type: 'tel' },
      { name: 'employee', label: 'Linked employee record', type: 'select', optionsFrom: 'employees', help: 'Needed for “Team” and “Own records” data scope. Leave empty for office-only users.' },
    ] },
    { title: 'Access', description: 'What this user can see and do.', fields: [
      { name: 'role', label: 'Role', type: 'select', optionsFrom: 'roles', required: true, help: 'Permissions and data scope come from the role. Manage roles under Roles & Permissions.' },
      { name: 'status', label: 'Status', type: 'radio', options: ['Invited', 'Active', 'Suspended'], default: 'Invited', required: true },
      { name: 'sendInvite', label: 'Send invitation email', type: 'switch', default: true, description: 'Email a sign-in link to set a password', showIf: { field: 'status', equals: 'Invited' } },
    ] },
    { title: 'Security', fields: [
      { name: 'twoFactor', label: 'Two-factor authentication', type: 'switch', description: 'Require an OTP at every sign-in' },
      { name: 'mustChangePassword', label: 'Change password at next sign-in', type: 'switch', default: true },
      { name: 'loginHours', label: 'Allowed sign-in hours', type: 'select', options: ['Any time', 'Shift hours only', 'Business hours (8 AM – 8 PM)'], default: 'Any time' },
      { name: 'notes', label: 'Admin notes', type: 'textarea', rows: 2 },
    ] },
  ] },
}
