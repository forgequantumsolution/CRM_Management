import {
  MapPin, LayoutDashboard, Route, Receipt, Handshake, BarChart3, Megaphone,
  FileText, CalendarCheck, ListTodo, Users, BookOpen, Video, Bot, Sparkles, ScanLine, QrCode, IdCard,
  UserCog, ShieldCheck, Settings, ScrollText, Wrench,
} from 'lucide-react'

// Single source of truth for every module: used by the landing page, sidebar and routes.
export const MODULES = [
  { slug: 'dashboard', name: 'Comprehensive Dashboard', short: 'Dashboard', icon: LayoutDashboard,
    desc: 'One screen for KPIs, team activity, sales pipeline and alerts in real time.' },
  { slug: 'tracking', name: 'Real-time Location Tracking', short: 'Live Tracking', icon: MapPin,
    desc: 'See where every field agent is, with routes, stoppages and geo-fenced check-ins.' },
  { slug: 'attendance', name: 'Attendance Management', short: 'Attendance', icon: CalendarCheck,
    desc: 'Selfie + GPS punch-in, shifts, leaves and overtime without paper registers.' },
  { slug: 'beat-planning', name: 'Beat Planning', short: 'Beat Planning', icon: Route,
    desc: 'Plan daily and weekly beats so agents cover the right outlets in the best order.' },
  { slug: 'tasks', name: 'Job Scheduling & Task Assignment', short: 'Tasks & Jobs', icon: ListTodo,
    desc: 'Assign jobs, set priorities and deadlines, and track completion with proof.' },
  { slug: 'tickets', name: 'Maintenance & Ticket Management', short: 'Maintenance', icon: Wrench, isNew: true,
    desc: 'Raise, approve, assign, resolve, verify and certify maintenance work with SLAs and a full audit trail.' },
  { slug: 'visits', name: 'Client Visit & Lead Management', short: 'Client Visits', icon: Handshake,
    desc: 'Log visits with notes, photos and outcomes, and turn every visit into a lead.' },
  { slug: 'clients', name: 'Client & Lead Management', short: 'Clients & Leads', icon: Users,
    desc: 'A lightweight CRM: contacts, deal stages, follow-ups and history in one place.' },
  { slug: 'expenses', name: 'Expense & Reimbursement Management', short: 'Expenses', icon: Receipt,
    desc: 'Snap receipts, auto-calculate travel allowance and approve claims in a tap.' },
  { slug: 'campaigns', name: 'Campaigns Management', short: 'Campaigns', icon: Megaphone,
    desc: 'Run on-ground promotions and schemes, and measure their reach and ROI.' },
  { slug: 'forms', name: 'Dynamic Forms for Data Collection', short: 'Dynamic Forms', icon: FileText,
    desc: 'Build custom surveys and audit forms with drag-and-drop, no code required.' },
  { slug: 'reports', name: 'Analytics & Reports', short: 'Analytics', icon: BarChart3,
    desc: 'Ready-made and custom reports on productivity, sales and coverage, exportable.' },
  { slug: 'knowledge', name: 'Digitized Knowledge Bank', short: 'Knowledge Bank', icon: BookOpen,
    desc: 'Product catalogues, pitch decks and training videos available offline.' },
  { slug: 'meetings', name: 'Digital Meetings with DialTM', short: 'DialTM Meetings', icon: Video,
    desc: 'Schedule and join video meetings with clients and the team from one app.' },
  { slug: 'mom', name: 'AI-powered Minutes of Meeting', short: 'AI Minutes', icon: Sparkles, ai: true,
    desc: 'Record a meeting and get a summary, decisions and action items automatically.' },
  { slug: 'assistant', name: '24x7 AI Assistance', short: 'AI Assistant', icon: Bot, ai: true,
    desc: 'Ask questions in plain language about your team, sales or reports, anytime.' },
  { slug: 'visitors', name: 'Visitor Management with QR Passes', short: 'Visitors', icon: QrCode, isNew: true,
    desc: 'Pre-register guests, send QR passes and check them in and out at the front desk in seconds.' },
  { slug: 'employees', name: 'Team & Employee Management', short: 'Team', icon: IdCard,
    desc: 'Profiles, roles, reporting lines, shifts and targets for your whole field force.' },
  { slug: 'card-scanner', name: 'Business Card Scanner', short: 'Card Scanner', icon: ScanLine, ai: true,
    desc: 'Scan a visiting card and save it as a contact or lead in seconds.' },
]

// Administration & configuration: always last in the sidebar, never shown on the landing page.
export const ADMIN_MODULES = [
  { slug: 'users', name: 'Users & Access', short: 'Users & Access', icon: UserCog, desc: 'Login accounts, roles and status for every employee.' },
  { slug: 'roles', name: 'Roles & Permissions', short: 'Roles & Permissions', icon: ShieldCheck, desc: 'What each role can see and do, and its data scope.' },
  { slug: 'settings', name: 'Settings', short: 'Settings', icon: Settings, desc: 'Company, attendance, tracking, expense and security configuration.' },
  { slug: 'audit', name: 'Audit Log', short: 'Audit Log', icon: ScrollText, desc: 'Who did what, and when.' },
]

export const SIDEBAR_GROUPS = [
  { label: 'Overview', slugs: ['dashboard', 'reports', 'employees'] },
  { label: 'Field Operations', slugs: ['tracking', 'attendance', 'beat-planning', 'tasks', 'tickets', 'visits'] },
  { label: 'Sales & CRM', slugs: ['clients', 'campaigns', 'forms', 'expenses'] },
  { label: 'Collaboration & AI', slugs: ['visitors', 'knowledge', 'meetings', 'mom', 'assistant', 'card-scanner'] },
  { label: 'Administration', slugs: ['users', 'roles', 'settings', 'audit'], admin: true },
]

export const getModule = (slug) => MODULES.find((m) => m.slug === slug) || ADMIN_MODULES.find((m) => m.slug === slug)

/** Ordered list of every navigable module (used to pick a user's home page). */
export const NAV_ORDER = SIDEBAR_GROUPS.flatMap((g) => g.slugs)
