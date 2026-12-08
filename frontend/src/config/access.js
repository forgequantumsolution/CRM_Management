/**
 * Access-control configuration (RBAC + data scope).
 * - ACTIONS: the permission verbs a role can be granted.
 * - PERMISSION_MATRIX: which actions apply to each module (drives the role editor and checks).
 * - OWNER_KEYS: the field that ties a record to an employee, used for "team" / "own" data scope.
 * - SYSTEM_ROLES: seed roles. "Super Admin" is locked and bypasses every check.
 */
export const ACTIONS = [
  { key: 'view', label: 'View' },
  { key: 'create', label: 'Create' },
  { key: 'edit', label: 'Edit' },
  { key: 'delete', label: 'Delete' },
  { key: 'approve', label: 'Approve' },
  { key: 'export', label: 'Export' },
  // Workflow actions (used by modules with an approval/maintenance workflow, e.g. Tickets)
  { key: 'assign', label: 'Assign', workflow: true },
  { key: 'resolve', label: 'Resolve', workflow: true },
  { key: 'verify', label: 'Verify', workflow: true },
  { key: 'certify', label: 'Certify', workflow: true },
]

const CRUD = ['view', 'create', 'edit', 'delete', 'export']

export const PERMISSION_MATRIX = {
  dashboard: ['view'],
  reports: ['view', 'export'],
  employees: CRUD,
  tracking: ['view'],
  attendance: [...CRUD, 'approve'],
  'beat-planning': CRUD,
  tasks: CRUD,
  tickets: [...CRUD, 'approve', 'assign', 'resolve', 'verify', 'certify'],
  visits: CRUD,
  clients: CRUD,
  campaigns: [...CRUD, 'approve'],
  forms: CRUD,
  expenses: [...CRUD, 'approve'],
  visitors: [...CRUD, 'approve'],
  knowledge: CRUD,
  meetings: CRUD,
  mom: CRUD,
  assistant: ['view'],
  'card-scanner': CRUD,
  leads: CRUD, customers: CRUD, projects: CRUD, surveys: CRUD, quotations: [...CRUD, 'approve'], partners: CRUD, referrals: CRUD,
  installations: CRUD, warranties: [...CRUD, 'approve', 'certify'], approvals: [...CRUD, 'approve'], plants: CRUD, om: [...CRUD, 'assign'],
  users: ['view', 'create', 'edit', 'delete'],
  roles: ['view', 'create', 'edit', 'delete'],
  settings: ['view', 'edit'],
  audit: ['view', 'export'],
}

/** Resources that are governed by another module's permissions. */
export const RESOURCE_MODULE = { 'form-responses': 'forms' }

/**
 * Field(s) linking a record to an employee (value may be a string or array of names). null = not scoped.
 * An array of keys means "any of these": a ticket is visible to the person who raised it AND the assigned technician.
 * The first key is the owner used when creating records.
 */
export const OWNER_KEYS = {
  employees: 'name', attendance: 'employee', 'beat-planning': 'agent', tasks: 'assignee', visits: 'agent', clients: 'owner',
  expenses: 'employee', tickets: ['raisedBy', 'assignee'], meetings: 'host', mom: 'attendees', 'card-scanner': 'scannedBy', visitors: 'host', campaigns: 'team',
  leads: 'assignee', customers: 'accountOwner', projects: 'owner', surveys: 'surveyor', quotations: 'owner', partners: 'owner', referrals: 'owner',
  installations: 'installer', warranties: 'requestedBy', approvals: 'requestedBy', plants: null, om: 'technician',
  forms: null, knowledge: null,
}

export const SCOPES = [
  { value: 'all', label: 'All records', help: 'Sees every record in the organisation' },
  { value: 'team', label: 'My team', help: 'Own records plus those of direct reports' },
  { value: 'own', label: 'Own records only', help: 'Only records assigned to the linked employee' },
]

/** Build a permissions object: grant({ tasks: 'all', visits: ['view','create'] }) */
export const grant = (map) => Object.fromEntries(Object.entries(map).map(([m, a]) => [m, a === 'all' ? [...PERMISSION_MATRIX[m]] : a]))
const ALL = Object.fromEntries(Object.keys(PERMISSION_MATRIX).map((m) => [m, 'all']))

export const SYSTEM_ROLES = [
  { id: 'R-1', name: 'Super Admin', locked: true, scope: 'all', color: '#0a0a0a', description: 'Full access to everything, including roles and settings. Cannot be edited.', permissions: grant(ALL) },
  { id: 'R-2', name: 'Admin', scope: 'all', color: '#92701b', description: 'Manages operations and users. Cannot change roles.',
    permissions: grant({ ...ALL, roles: ['view'], settings: ['view'] }) },
  { id: 'R-3', name: 'Manager', scope: 'team', color: '#d4af37', description: 'Leads a field team: plans beats, assigns tasks, approves claims and leave.',
    permissions: grant({
      dashboard: 'all', reports: 'all', employees: ['view', 'export'], tracking: 'all', attendance: ['view', 'create', 'edit', 'approve', 'export'],
      'beat-planning': 'all', tasks: 'all', tickets: ['view', 'create', 'edit', 'approve', 'assign', 'verify', 'certify', 'export'], visits: ['view', 'create', 'edit', 'export'], clients: ['view', 'create', 'edit', 'export'],
      campaigns: ['view', 'export'], forms: ['view', 'create', 'edit'], expenses: ['view', 'approve', 'export'], visitors: ['view', 'create'],
      knowledge: ['view'], meetings: 'all', mom: 'all', assistant: 'all', 'card-scanner': ['view', 'create'],
      leads: 'all', customers: 'all', projects: 'all', surveys: 'all', quotations: 'all', partners: 'all', referrals: 'all',
      installations: 'all', warranties: ['view', 'create', 'edit', 'approve', 'export'], approvals: ['view', 'approve', 'export'], plants: 'all', om: 'all',
    }) },
  { id: 'R-4', name: 'Field Agent', scope: 'own', color: '#10b981', description: 'Works in the field: attendance, visits, leads, claims and tasks of their own.',
    permissions: grant({
      dashboard: 'all', attendance: ['view', 'create'], 'beat-planning': ['view'], tasks: ['view', 'edit'], tickets: ['view', 'create'], visits: ['view', 'create', 'edit'],
      clients: ['view', 'create', 'edit'], expenses: ['view', 'create', 'edit'], forms: ['view'], knowledge: ['view'], meetings: ['view', 'create'],
      mom: ['view'], assistant: 'all', 'card-scanner': ['view', 'create'], visitors: ['view'],
      leads: ['view', 'create', 'edit'], customers: ['view', 'create', 'edit'], projects: ['view', 'create', 'edit'], surveys: ['view', 'create', 'edit'],
      quotations: ['view', 'create', 'edit'], referrals: ['view', 'create'], om: ['view'], plants: ['view'],
    }) },
  { id: 'R-5', name: 'Finance', scope: 'all', home: 'expenses', color: '#0ea5e9', description: 'Reviews, approves and reimburses expense claims; financial reports.',
    permissions: grant({ dashboard: 'all', reports: 'all', employees: ['view'], expenses: ['view', 'edit', 'approve', 'export'], campaigns: ['view', 'export'], tickets: ['view', 'export'], audit: ['view'] }) },
  { id: 'R-6', name: 'Front Desk', scope: 'all', home: 'visitors', color: '#8b5cf6', description: 'Registers visitors, issues QR passes and checks them in and out.',
    permissions: grant({ visitors: ['view', 'create', 'edit', 'approve'], employees: ['view'], tickets: ['view', 'create'] }) },
  { id: 'R-7', name: 'HR', scope: 'all', color: '#ef4444', description: 'Manages employee records, attendance, leave and user accounts.',
    permissions: grant({ dashboard: 'all', reports: 'all', employees: 'all', attendance: 'all', users: ['view', 'create', 'edit'], roles: ['view'], audit: ['view'] }) },
  { id: 'R-8', name: 'Technician', scope: 'own', home: 'tickets', color: '#f97316', description: 'Maintenance technician: works on assigned tickets and submits resolutions.',
    permissions: grant({ dashboard: 'all', tickets: ['view', 'create', 'resolve'], tasks: ['view', 'edit'], attendance: ['view', 'create'], knowledge: ['view'], assistant: 'all' }) },
]

export const SUPER_ADMIN_ROLE = 'R-1'
