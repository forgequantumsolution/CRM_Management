// All marketing copy for the landing page. Edit text here, not inside components.
export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how' },
  { label: 'Industries', href: '#industries' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
]

export const HERO = {
  eyebrow: 'Workforce automation platform',
  title: ['Manage your field team', 'with total clarity.'],
  subtitle: 'Track, plan, assign and analyse everything your field force does: attendance, visits, expenses, leads and meetings, from one dashboard and one mobile app.',
  stats: [{ value: '100+', label: 'Businesses' }, { value: '5,000+', label: 'Field agents' }, { value: '16', label: 'Modules' }],
}

export const CLIENTS = ['Northwind', 'Apex Retail', 'GreenLeaf', 'BlueStar', 'Orbit', 'Metro Supply', 'Kiran Foods', 'Sunrise']

export const PAIN_POINTS = {
  managers: [
    'No visibility into where the team is', 'Fake or inflated visit reports', 'Manual attendance registers',
    'Expense claims without proof', 'Leads lost between visits', 'Reports take days to compile',
  ],
  agents: [
    'Too much paperwork after every visit', 'Unclear daily route and targets', 'Slow reimbursements',
    'No product info on the go', 'Missed follow-ups', 'Hard to show the work done',
  ],
}

export const IMPACT = [
  { value: '22%', label: 'More client visits per agent' },
  { value: '35%', label: 'Faster expense reimbursement' },
  { value: '70%', label: 'Less time spent on reporting' },
]

export const STEPS = [
  { title: 'Set up your team', text: 'Add employees, regions and reporting lines. Import from Excel in minutes.' },
  { title: 'Plan & assign', text: 'Create beats, assign tasks and set targets. Agents get them on their phone instantly.' },
  { title: 'Track & improve', text: 'Watch live progress, approve claims and use reports to coach the team.' },
]

export const PRODUCT_TABS = [
  { value: 'manager', label: 'Manager Dashboard', title: 'See the whole team at a glance',
    points: ['Live map with every agent’s location', 'KPIs, targets and leaderboards', 'One-click approvals for leave and expenses', 'Scheduled reports in your inbox'] },
  { value: 'agent', label: 'Field Agent App', title: 'Everything an agent needs, in their pocket',
    points: ['Selfie + GPS attendance', 'Today’s beat with turn-by-turn order', 'Log visits, orders and photos offline', 'Scan visiting cards into leads'] },
  { value: 'ai', label: 'AI Suite', title: 'AI that does the busywork',
    points: ['Automatic minutes of meeting', 'Ask questions in plain language', 'Smart lead suggestions', 'Anomaly alerts for suspicious claims'] },
]

export const AI_FEATURES = [
  { title: 'AI Minutes of Meeting', text: 'Record any meeting. Get a clean summary, decisions and action items assigned to the right people.' },
  { title: '24x7 AI Assistant', text: '“Who missed their beat yesterday?” Ask in plain language and get answers from live data.' },
  { title: 'Business Card Scanner', text: 'Point the camera at a visiting card; the contact is created and linked to a lead automatically.' },
]

export const INDUSTRIES = ['FMCG & Consumer Goods', 'Pharma & Healthcare', 'Manufacturing', 'Telecom', 'Real Estate', 'Field Services']

export const TESTIMONIALS = [
  { quote: 'We finally know what happens on the ground. Visit counts went up and reporting time went to almost zero.', name: 'Rohit Malhotra', role: 'Head of Sales, FMCG distributor' },
  { quote: 'Expense approvals used to take two weeks. Now it’s two days, and every claim has a receipt and a location.', name: 'Meera Joshi', role: 'Finance Manager, Pharma company' },
  { quote: 'The AI minutes alone save my managers hours every week. The team actually likes using the app.', name: 'Arjun Nair', role: 'COO, Field services firm' },
]

export const FAQS = [
  { q: 'Does the app work without internet?', a: 'Yes. Agents can mark attendance, log visits and fill forms offline; data syncs automatically when they’re back online.' },
  { q: 'How accurate is location tracking?', a: 'We use GPS with network fallback and filter out spoofed locations. Tracking only runs during working hours.' },
  { q: 'Can I customise forms and reports?', a: 'Yes. Build any form with the drag-and-drop builder and create custom reports with filters and scheduled exports.' },
  { q: 'How long does it take to go live?', a: 'Most teams are live within a week, including data import and training.' },
  { q: 'Is my data secure?', a: 'Data is encrypted in transit and at rest, with role-based access control and audit logs.' },
]

export const FOOTER_LINKS = {
  Product: ['Features', 'AI Suite', 'Mobile App', 'Integrations'],
  Company: ['About', 'Careers', 'Contact', 'Blog'],
  Resources: ['Help Center', 'Privacy Policy', 'Terms of Service', 'Security'],
}
