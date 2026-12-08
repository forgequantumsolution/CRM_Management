/**
 * Extra solar demo records, merged after the hand-written seed (see seed.js).
 * Generated deterministically from the pools below, so every reload shows the same data.
 * Each generator returns objects with exactly the fields its module form and table use.
 */
import { daysFromToday as d } from '../lib/format'

const ago = (h) => new Date(Date.now() - h * 3600e3).toISOString()

/* ---------- deterministic helpers ---------- */
let seed = 20260
const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296 }
const int = (min, max) => Math.floor(min + rnd() * (max - min + 1))
const pick = (arr) => arr[int(0, arr.length - 1)]
const phone = (prefix) => `+91 ${prefix}${String(int(10000000, 99999999))}`

const REGIONS = {
  Mumbai: { lat: 19.076, lng: 72.8777 }, Thane: { lat: 19.2183, lng: 72.9781 }, Pune: { lat: 18.5204, lng: 73.8567 },
  'Navi Mumbai': { lat: 19.0771, lng: 72.9986 }, Nashik: { lat: 19.9975, lng: 73.7898 }, Andheri: { lat: 19.1136, lng: 72.8697 },
  Bandra: { lat: 19.0596, lng: 72.8295 }, Powai: { lat: 19.1176, lng: 72.906 }, Borivali: { lat: 19.2307, lng: 72.8567 },
}
const CITIES = Object.keys(REGIONS)
const at = (city) => ({ lat: +(REGIONS[city].lat + (rnd() - 0.5) * 0.02).toFixed(5), lng: +(REGIONS[city].lng + (rnd() - 0.5) * 0.02).toFixed(5) })

const OWNERS = ['Rahul Sharma', 'Priya Patel', 'Amit Verma', 'Sneha Iyer', 'Vikram Singh', 'Neha Gupta', 'Karan Mehta', 'Anjali Rao', 'Pooja Nair', 'Rohit Deshmukh', 'Imran Shaikh', 'Tanvi Kale']
const FIELD = ['Rahul Sharma', 'Amit Verma', 'Vikram Singh', 'Karan Mehta', 'Sneha Iyer', 'Pooja Nair', 'Rohit Deshmukh', 'Imran Shaikh']
const LEAD_MGMT = ['Priya Patel', 'Anjali Rao', 'Neha Gupta']

/* ---------- name pools (all solar context) ---------- */
const COMPANIES = [
  ['Lotus Logistics Pvt Ltd', 'Commercial', 'Thane'], ['Kalyan Textiles', 'Industrial', 'Thane'], ['Sai Prakash Mall', 'Commercial', 'Pune'],
  ['Vastu Hospitality', 'Commercial', 'Mumbai'], ['Greenfield Dairy', 'Agriculture', 'Nashik'], ['Nirmal Steel Works', 'Industrial', 'Pune'],
  ['Bluebell Schools', 'Institutional', 'Navi Mumbai'], ['Coastal Cold Storage', 'Industrial', 'Thane'], ['Harmony Hospital', 'Institutional', 'Pune'],
  ['Silver Oak Society', 'Residential', 'Powai'], ['Pinnacle IT Park', 'Commercial', 'Navi Mumbai'], ['Sagar Auto Components', 'Industrial', 'Pune'],
  ['Riverside Bakery', 'Commercial', 'Bandra'], ['Shivam Cement Depot', 'Commercial', 'Nashik'], ['Anand Rice Mills', 'Industrial', 'Nashik'],
  ['Mangalam Plastics', 'Industrial', 'Thane'], ['Orchid Residency Society', 'Residential', 'Pune'], ['Star Auto Showroom', 'Commercial', 'Andheri'],
  ['Crescent Pharma Plant', 'Industrial', 'Navi Mumbai'], ['Vertex Packaging', 'Industrial', 'Thane'], ['Ashwin Poultry Farm', 'Agriculture', 'Nashik'],
  ['Skyline Hotels', 'Commercial', 'Bandra'], ['City Hospital Annex', 'Institutional', 'Borivali'], ['Kaveri Ceramics', 'Industrial', 'Pune'],
  ['Lakeside Villas', 'Residential', 'Powai'], ['Mehta Residence', 'Residential', 'Thane'], ['Joshi Residence', 'Residential', 'Pune'],
  ['Patil Residence', 'Residential', 'Nashik'], ['Shah Residence', 'Residential', 'Andheri'], ['Desai Residence', 'Residential', 'Borivali'],
  ['Nair Residence', 'Residential', 'Navi Mumbai'], ['Kulkarni Residence', 'Residential', 'Pune'], ['Gokhale Residence', 'Residential', 'Thane'],
]
const CONTACTS = ['Sandeep Kulkarni', 'Meghana Joshi', 'Rajesh Khanna', 'Nisha Bhatt', 'Arjun Mehta', 'Pallavi Rao', 'Farooq Ansari', 'Sunil Patil', 'Kavya Iyer', 'Tushar Shah', 'Deepa Nair', 'Hemant Pawar', 'Asha Kale', 'Vivek Sharma', 'Ritika Jain', 'Prakash Naik']
const SOURCES = ['Website', 'Campaign', 'Referral', 'Field Visit', 'Cold Call', 'Card Scan', 'Exhibition']
const SOLAR_TASKS = ['Site survey', 'Panel installation', 'Inverter commissioning', 'Net meter follow-up', 'Subsidy documentation', 'Panel cleaning', 'Monitoring setup', 'Structure inspection', 'Cable re-routing', 'Warranty certificate upload']
const TASK_TYPES = ['Site Survey', 'Installation', 'Commissioning', 'Documentation', 'Collection', 'O&M Visit', 'Repair', 'Follow-up', 'Delivery']
const VISIT_PURPOSES = ['Site Survey', 'Product Demo', 'Proposal Discussion', 'Installation Check', 'Follow-up', 'Complaint', 'Payment Collection']
const VISIT_OUTCOMES = ['Interested', 'Order Placed', 'Follow-up Needed', 'Not Interested', 'Closed Won']
const EXPENSE_ITEMS = [
  ['Cab to site survey', 480], ['Petrol — 14 L (site run)', 1120], ['Auto to rooftop site', 260], ['Lunch with customer team', 1850],
  ['Parking at site', 120], ['Printed site survey forms', 390], ['Tools: multimeter and clamp meter', 2400], ['Hotel stay, Nashik survey', 3900],
  ['Train pass top-up', 900], ['Mobile recharge (site calls)', 299], ['Safety harness and gloves', 860], ['Courier of panel samples', 540],
]
const EXPENSE_CATS = ['Travel', 'Fuel', 'Food', 'Lodging', 'Client Meal', 'Stationery', 'Mobile/Internet', 'Other']
const TICKET_TITLES = [
  ['Inverter tripping on high temperature', 'Inverter', 'Critical', 'Breakdown'], ['Panel hotspot found during inspection', 'Solar Panels', 'High', 'Inspection'],
  ['DC isolator not closing', 'Electrical', 'High', 'Breakdown'], ['Monitoring logger offline for two days', 'Monitoring', 'Medium', 'Service Request'],
  ['Mounting clamp loose after wind', 'Mounting Structure', 'Medium', 'Service Request'], ['Earthing resistance above limit', 'Electrical', 'High', 'Inspection'],
  ['Battery bank capacity dropping fast', 'Battery', 'High', 'Breakdown'], ['Water ingress in junction box', 'Cabling & Wiring', 'Medium', 'Service Request'],
  ['Preventive cleaning and IV test due', 'Solar Panels', 'Low', 'Preventive Maintenance'], ['Inverter firmware update request', 'Inverter', 'Low', 'Service Request'],
  ['Bird nest removal from array', 'Solar Panels', 'Low', 'Service Request'], ['Shadow from new hoarding on array', 'Civil / Roof', 'Medium', 'Inspection'],
  ['Cable tray cover broken', 'Cabling & Wiring', 'Low', 'Service Request'], ['Generation lower than forecast for a month', 'Monitoring', 'Medium', 'Inspection'],
]
const SLA = { Critical: 4, High: 24, Medium: 72, Low: 168 }
const TICKET_STATUS = ['Pending Approval', 'Approved', 'Assigned', 'In Progress', 'On Hold', 'Rejected']

/* ---------- generators ---------- */

function employees() {
  const rows = [
    ['Pooja Nair', 'Sales Executive', 'Sales', 'Thane', 'On Field', '09:05', 5, 40, 35, 'Priya Patel'],
    ['Rohit Deshmukh', 'Site Surveyor', 'Projects', 'Pune', 'On Field', '08:55', 6, 34, 40, 'Priya Patel'],
    ['Imran Shaikh', 'Installation Lead', 'Projects', 'Borivali', 'Idle', '09:20', 1, 50, 60, 'Anjali Rao'],
    ['Tanvi Kale', 'Project Manager', 'Operations', 'Navi Mumbai', 'In Meeting', '08:50', 2, 58, 44, 'Anjali Rao'],
  ]
  return rows.map(([name, role, department, region, liveStatus, checkIn, visits, m1, m2, manager], i) => ({
    id: `EMP-${109 + i}`, name, role, department, region, manager, liveStatus, checkIn, visits,
    lat: REGIONS[region].lat, lng: REGIONS[region].lng, email: `${name.split(' ')[0].toLowerCase()}@demo.com`, phone: phone('97'),
    joiningDate: d(-(60 + i * 40)), status: 'Active', shift: 'General (9 AM – 6 PM)', trackingEnabled: true,
    monthlyTarget: 400000 + i * 150000, battery: 60 + i * 9, createdAt: ago(24 * (60 + i * 40)),
  }))
}

function clients(n) {
  return Array.from({ length: n }, (_, k) => {
    const [company, industry, city] = COMPANIES[(k + 4) % COMPANIES.length]
    const stage = pick(['New', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost', 'Qualified', 'Proposal'])
    const kw = int(3, 240)
    const value = Math.round(kw * (industry === 'Residential' ? 62000 : 55000) / 1000) * 1000
    const contact = pick(CONTACTS)
    return {
      id: `CL-${1020 - k}`, type: stage === 'Won' ? 'Customer' : 'Lead', company, industry, contact, stage, value, owner: pick(OWNERS), source: pick(SOURCES),
      designation: pick(['Owner', 'Director', 'Facilities Head', 'Procurement Head', 'Plant Head', 'Society Secretary']), phone: phone('99'),
      email: `${contact.split(' ').pop().toLowerCase()}@${company.split(' ')[0].toLowerCase()}.in`, city,
      probability: { New: 10, Qualified: 30, Proposal: 50, Negotiation: 70, Won: 100, Lost: 0 }[stage],
      expectedClose: d(int(3, 60)), tags: [pick([['Hot'], ['Subsidy Eligible'], ['Net Metering'], ['Key Account'], []])][0],
      lostReason: stage === 'Lost' ? pick(['Price too high', 'Chose competitor', 'No budget', 'No response']) : '', createdAt: ago(24 * int(2, 120)),
    }
  })
}

function tasks(n) {
  return Array.from({ length: n }, (_, k) => {
    const [, , client] = COMPANIES[(k * 3) % COMPANIES.length]
    const status = pick(['To Do', 'In Progress', 'On Hold', 'Done', 'To Do', 'In Progress', 'Done'])
    const type = pick(TASK_TYPES)
    const priority = pick(['High', 'Medium', 'Low'])
    const dueOff = int(-5, 10)
    return {
      id: `T-${300 - k}`, title: `${pick(SOLAR_TASKS)} — ${client}`, type, client, assignee: pick(FIELD), priority, dueDate: d(dueOff),
      dueTime: pick(['09:30', '11:00', '12:30', '14:00', '15:30', '17:00']), status, estimatedHours: int(1, 6),
      description: 'Confirm the appointment with the customer before starting. Share photo proof on completion.',
      checklist: [{ item: 'Confirm appointment', done: status !== 'To Do' }, { item: 'Carry required material', done: status === 'Done' }, { item: 'Upload photo proof', done: status === 'Done' }],
      requirePhotoProof: true, requireSignature: type === 'Installation' || type === 'Commissioning', createdAt: ago(24 * (2 + k)),
    }
  })
}

function visits(n) {
  return Array.from({ length: n }, (_, k) => {
    const [company, , city] = COMPANIES[(k * 5 + 1) % COMPANIES.length]
    const outcome = pick(VISIT_OUTCOMES)
    const day = -int(0, 30)
    const orderValue = outcome === 'Order Placed' || outcome === 'Closed Won' ? int(80, 900) * 1000 : 0
    return {
      id: `V-${880 - k}`, client: company, contactPerson: pick(CONTACTS), agent: pick(FIELD), visitDate: d(day), visitTime: pick(['09:45', '10:30', '11:15', '12:00', '14:30', '15:45', '16:30']),
      purpose: pick(VISIT_PURPOSES), outcome, durationMin: pick([20, 30, 40, 45, 60]), orderValue, rating: int(2, 5),
      checkInMethod: pick(['GPS', 'QR Code at outlet', 'OTP from client']), location: at(city),
      nextFollowUp: outcome === 'Follow-up Needed' ? d(int(1, 7)) : '', notes: 'Discussed panel options, roof readiness and subsidy paperwork.', createdAt: ago(24 * -day + 2),
    }
  })
}

function expenses(n) {
  return Array.from({ length: n }, (_, k) => {
    const category = pick(EXPENSE_CATS)
    const status = pick(['Pending', 'Approved', 'Rejected', 'Reimbursed', 'Reimbursed', 'Approved'])
    const items = [pick(EXPENSE_ITEMS), pick(EXPENSE_ITEMS)].slice(0, int(1, 2)).map(([description, amount]) => ({ description, amount }))
    const travelMode = ['Travel', 'Fuel'].includes(category) ? pick(['Bike', 'Car', 'Bus', 'Train', 'Cab']) : ''
    const day = -int(0, 40)
    return {
      id: `EX-${2190 - k}`, employee: pick(FIELD), date: d(day), category, status, travelMode, items,
      amount: items.reduce((s, i) => s + i.amount, 0), paymentMode: pick(['UPI', 'Card', 'Cash', 'Company Card']),
      distanceKm: travelMode ? int(5, 60) : '', purpose: 'Solar site work as per the assigned territory.',
      approver: status === 'Pending' ? '' : 'Anjali Rao', remarks: status === 'Rejected' ? 'Receipt missing or not pre-approved.' : '', createdAt: ago(24 * -day + 3),
    }
  })
}

function tickets(n) {
  return Array.from({ length: n }, (_, k) => {
    const [title, category, priority, type] = TICKET_TITLES[k % TICKET_TITLES.length]
    const [company, , city] = COMPANIES[(k * 7 + 2) % COMPANIES.length]
    const status = pick(TICKET_STATUS)
    const raisedBy = pick(['Priya Patel', 'Anjali Rao', 'Vikram Singh', 'Rahul Sharma', 'Karan Mehta'])
    const t = {
      id: `TKT-${1011 + k}`, title, category, type, priority, site: `${company}, ${city}`, client: company,
      asset: pick(['String inverter 50 kW', 'String inverter 100 kW', 'Mono PERC 540 Wp array', 'LFP 10 kWh battery', 'Data logger DL-44']),
      description: `${title}. Reported during the monthly O&M round.`, raisedBy, createdAt: ago(int(2, 200)), status,
      downtime: priority === 'Critical' || priority === 'High' ? rnd() > 0.5 : false,
    }
    if (status !== 'Pending Approval') { t.approvedBy = 'Anjali Rao'; t.approvedAt = ago(int(3, 180)) }
    if (['Assigned', 'In Progress', 'On Hold'].includes(status)) { t.assignee = pick(FIELD); t.assignedBy = 'Anjali Rao'; t.assignedAt = ago(int(2, 170)) }
    if (['In Progress', 'On Hold'].includes(status)) t.startedAt = ago(int(1, 60))
    if (status === 'On Hold') { t.holdReason = pick(['Waiting for spare parts', 'Customer access pending', 'Waiting for DISCOM approval']); t.holdNotes = 'Follow up with the customer on the next visit.' }
    if (status === 'Rejected') { t.rejectedBy = 'Priya Patel'; t.rejectedAt = ago(int(5, 80)); t.rejectReason = 'Duplicate ticket'; t.rejectNotes = 'Already logged under a previous ticket.' }
    if (t.approvedAt) t.dueBy = new Date(new Date(t.approvedAt).getTime() + SLA[priority] * 3600e3).toISOString()
    return { ...t, updatedAt: t.createdAt, activity: [] }
  })
}

function meetings(n) {
  const titles = ['Proposal review — {c}', 'Site survey debrief — {c}', 'Subsidy paperwork check — {c}', 'Installation schedule — {c}', 'Monthly service review — {c}']
  return Array.from({ length: n }, (_, k) => {
    const [company] = COMPANIES[(k * 2 + 5) % COMPANIES.length]
    const type = pick(['Client Meeting', 'Internal', 'Review', 'Demo'])
    return {
      id: `M-${40 - k}`, title: pick(titles).replace('{c}', company), type, client: type === 'Client Meeting' || type === 'Demo' ? company : '',
      host: pick(LEAD_MGMT), date: d(int(-7, 10)), time: pick(['09:30', '10:30', '11:00', '14:00', '16:00']), durationMin: pick([30, 45, 60]),
      status: pick(['Scheduled', 'Completed', 'Scheduled']), mode: pick(['DialTM Video', 'Audio Call', 'In Person']),
      participants: [pick(OWNERS), pick(OWNERS)], agenda: 'Review status, agree next steps and owners.', recordMeeting: true, generateMinutes: true, createdAt: ago(24 * int(1, 20)),
    }
  })
}

function cards(n) {
  return Array.from({ length: n }, (_, k) => {
    const [company] = COMPANIES[(k * 4 + 3) % COMPANIES.length]
    const name = pick(CONTACTS)
    return {
      id: `SC-${5 + k}`, name, designation: pick(['Owner', 'Director', 'Plant Head', 'Facilities Head', 'Procurement Head']), company,
      scannedBy: pick(FIELD), saveAs: pick(['Lead', 'Contact']), scanDate: d(-int(0, 30)),
      phone: phone('98'), email: `${name.split(' ')[0].toLowerCase()}@${company.split(' ')[0].toLowerCase()}.com`,
      website: `www.${company.split(' ')[0].toLowerCase()}.com`, createdAt: ago(24 * int(1, 30)),
    }
  })
}

function visitors(n) {
  const types = ['Client', 'Vendor', 'Guest', 'Delivery', 'Contractor', 'Interview']
  return Array.from({ length: n }, (_, k) => {
    const visitorType = pick(types)
    const status = pick(['Expected', 'Checked In', 'Checked Out', 'Checked Out', 'Cancelled'])
    const day = -int(0, 5)
    const expectedTime = pick(['09:30', '10:45', '12:15', '14:00', '15:30', '17:00'])
    const name = pick(CONTACTS)
    const company = visitorType === 'Interview' ? '' : pick(['SolarMount Structures', 'Sparkline Electricals', 'Transport Logistics', 'Sunrise Retail Pvt Ltd', 'Nova Healthcare', 'Metro Hardware'])
    return {
      id: `VIS-${7008 + k}`, passCode: `VP-${(60000 + k * 613).toString(36).toUpperCase()}`, name, visitorType, company,
      purpose: pick(['Site visit', 'Panel delivery', 'Subsidy paperwork', 'Proposal meeting', 'Structure inspection', 'Interview — Site Surveyor']),
      host: pick(LEAD_MGMT), visitDate: d(day), expectedTime, status, phone: phone('97'),
      email: `${name.split(' ')[0].toLowerCase()}@mail.com`, idType: pick(['Aadhaar', 'Driving Licence', 'PAN', 'Passport']), idNumber: `XXXX-${5100 + k * 17}`,
      accessArea: [pick(['Reception', 'Meeting Room', 'Warehouse', 'Office Floor'])], ndaSigned: visitorType === 'Client', vehicleNumber: k % 2 ? `MH 12 CD ${2000 + k}` : '',
      checkInAt: status === 'Expected' || status === 'Cancelled' ? '' : new Date(new Date(`${d(day)}T${expectedTime}`).getTime() + 5 * 60e3).toISOString(),
      checkOutAt: status === 'Checked Out' ? new Date(new Date(`${d(day)}T${expectedTime}`).getTime() + 70 * 60e3).toISOString() : '',
      createdAt: ago(24 * -day + 5),
    }
  })
}

function beats() {
  return [
    ['Kalyan Rooftop Beat', 'Imran Shaikh', 'Thane', 'Weekly', ['Wed'], 'Planned', 0],
    ['Nashik Agri Beat', 'Rohit Deshmukh', 'Nashik', 'Monthly', [], 'Active', 4],
  ].map(([name, agent, region, frequency, days, status, covered], i) => ({
    id: `B-${26 + i}`, name, agent, region, frequency, days, status, covered,
    outlets: Array.from({ length: 6 + i * 3 }, (_, k) => ({ outlet: `${region} Site ${k + 1}`, address: `Plot ${k + 1}, ${region}`, priority: ['High', 'Medium', 'Low'][k % 3], minutes: 30 + (k % 3) * 15 })),
    startDate: d(-5 + i), startPoint: `${region} Office`, createdAt: ago(24 * (8 - i)),
  }))
}

function knowledge() {
  return [
    ['Residential Solar Brochure', 'PDF', 'Catalogue', 'residential-brochure.pdf', 3.4e6, ['Products', 'Pricing']],
    ['Commercial Rooftop Proposal Template', 'Doc', 'Pitch', 'commercial-proposal.docx', 1.1e6, ['Pricing', 'Installation']],
    ['Monitoring Portal User Guide', 'PDF', 'Training', 'monitoring-guide.pdf', 2.2e6, ['Onboarding', 'Installation']],
    ['Subsidy Application Checklist', 'PDF', 'Policy', 'subsidy-checklist.pdf', 0.5e6, ['Subsidy', 'Warranty']],
  ].map(([title, type, category, file, size, tags], i) => ({
    id: `K-${7 + i}`, title, type, category, file: { name: file, size }, views: int(20, 400), version: 'v1.0', visibleTo: ['All'],
    availableOffline: i % 2 === 0, tags, description: 'Latest approved version. Share with customers only after manager approval.', createdAt: ago(24 * (20 - i * 3)),
  }))
}

function campaigns() {
  return [
    ['Monsoon Maintenance Offer', 'Discount Scheme', 'Residential', -3, 40, 150000, 6000, 2100, 260, 'Active'],
    ['Corporate Rooftop Roadshow', 'Product Launch', 'Commercial', 12, 30, 200000, 4000, 0, 0, 'Scheduled'],
    ['Housing Society Subsidy Camp', 'Awareness', 'Society', -25, -10, 90000, 3000, 2800, 190, 'Completed'],
  ].map(([name, type, channel, s, e, budget, targetReach, reach, conversions, status], i) => ({
    id: `C-${17 + i}`, name, type, channel, startDate: d(s), endDate: d(e), budget, targetReach, reach, conversions, status,
    targetRegions: [['Thane', 'Mumbai'], ['Pune', 'Navi Mumbai'], ['Nashik']][i], team: [['Rahul Sharma'], ['Priya Patel'], ['Imran Shaikh']][i],
    objective: 'Generate rooftop enquiries and subsidy-eligible leads.', createdAt: ago(24 * (30 - i * 6)),
  }))
}

/* ---------- CRM collections (same shapes as seed-crm.js) ---------- */

const CRM_CITIES = ['Pune', 'Mumbai', 'Thane', 'Navi Mumbai', 'Nashik']
// Cities used by the filter lists of the O&M, plant and installation modules.
const listedCity = (c) => (CRM_CITIES.includes(c) ? c : 'Mumbai')

function leads(n) {
  const sources = ['Website', 'Meta', 'Google', 'WhatsApp', 'Channel Partner', 'MDB', 'Referral', 'Manual', 'Bulk Upload']
  const reasons = ['Invalid Contact', 'Duplicate', 'Spam', 'Out of Service Area', 'No Requirement']
  return Array.from({ length: n }, (_, k) => {
    const classification = pick(['MQL', 'MQL', 'SQL', 'SQL', 'Junk'])
    const segment = pick(['Residential', 'Commercial'])
    const city = pick(CRM_CITIES)
    const monthlyBill = segment === 'Residential' ? int(3000, 15000) : int(40000, 300000)
    const name = segment === 'Residential' ? `${pick(CONTACTS)}` : `${pick(COMPANIES)[0]}`
    return {
      id: `LD-${2011 + k}`, name, segment, source: pick(sources), campaign: pick(['Diwali Rooftop Scheme', 'Google Search Ads', 'Net Metering Drive', 'Organic', 'Q4 Bulk Import']),
      city, state: 'Maharashtra', pincode: String(int(400001, 411099)), monthlyBill, temperature: pick(['Hot', 'Warm', 'Cold']),
      classification, junkReason: classification === 'Junk' ? pick(reasons) : '', assignee: pick(LEAD_MGMT),
      phone: phone('98'), email: `lead${k}@mail.com`, nextFollowUp: classification === 'Junk' ? '' : d(int(0, 7)),
      notes: classification === 'Junk' ? 'Not a genuine enquiry.' : 'Interested in a rooftop solar quote.', consumptionKwh: Math.round(monthlyBill / 8), ageDays: int(1, 90),
      createdAt: ago(24 * int(1, 90)), updatedAt: ago(24 * int(0, 5)),
    }
  })
}

function customers(n) {
  return Array.from({ length: n }, (_, k) => {
    const [company, industry, city] = COMPANIES[(k + 10) % COMPANIES.length]
    const type = industry === 'Residential' ? 'Residential' : 'Commercial'
    const contact = pick(CONTACTS)
    return {
      id: `CU-${3007 + k}`, name: company, type, contactPerson: contact, city, state: 'Maharashtra', appAccount: pick(['Linked', 'Not linked']),
      accountOwner: pick(LEAD_MGMT), status: rnd() > 0.15 ? 'Active' : 'Inactive', phone: phone('98'), email: `${contact.split(' ').pop().toLowerCase()}@example.in`,
      address: `${int(1, 90)}, Main Road, ${city}`, pincode: String(int(400001, 411099)), gstin: type === 'Commercial' ? `27CU${String(int(10000, 99999))}Z${k % 9}` : '',
      projectCount: int(1, 3), kycVerified: rnd() > 0.2, createdAt: ago(24 * int(20, 200)), updatedAt: ago(24 * int(1, 20)),
    }
  })
}

function projects(n) {
  const stages = ['Enquiry', 'Site Visit', 'Proposal', 'Under Discussion', 'Won', 'Lost', 'Hold', 'I&C', 'Completed']
  return Array.from({ length: n }, (_, k) => {
    const [company, industry, city] = COMPANIES[(k * 2 + 6) % COMPANIES.length]
    const type = industry === 'Residential' ? 'Residential' : 'Commercial'
    const capacityKw = type === 'Residential' ? int(3, 10) : int(25, 300)
    const stage = pick(stages)
    return {
      id: `PRJ-${4010 + k}`, name: `${company} ${capacityKw} kW rooftop`, customer: company, type, city, capacityKw,
      value: Math.round(capacityKw * (type === 'Residential' ? 62000 : 55000) / 1000) * 1000, stage, owner: pick(OWNERS),
      expectedClose: d(int(5, 90)), startDate: stage === 'Enquiry' ? '' : d(-int(3, 60)), notes: `${capacityKw} kW ${type.toLowerCase()} project for ${company}.`,
      lostReason: stage === 'Lost' ? pick(['Price too high', 'Chose competitor', 'No budget']) : '', activity: [],
      createdAt: ago(24 * int(5, 120)), updatedAt: ago(24 * int(0, 5)),
    }
  })
}

function surveys(n) {
  const roofs = ['RCC', 'Tin shed', 'Metal sheet', 'Ground mount', 'Carport']
  return Array.from({ length: n }, (_, k) => {
    const [company, , city] = COMPANIES[(k * 3 + 4) % COMPANIES.length]
    const proposedKw = int(3, 200)
    const status = pick(['Scheduled', 'In Progress', 'Completed', 'Completed'])
    return {
      id: `SRV-${5007 + k}`, project: `PRJ-${4010 + k}`, customer: company, city, roofType: pick(roofs), availableAreaSqft: proposedKw * 90,
      shadowAnalysis: pick(['None', 'Minor', 'Moderate', 'Severe']), proposedKw,
      feasibility: pick(['Feasible', 'Feasible', 'Conditionally feasible', 'Not feasible']), technicalApproval: pick(['Pending', 'Approved', 'Approved', 'Not required']),
      status, surveyor: pick(FIELD), siteAddress: `Plot ${int(1, 50)}, ${city}`, avgMonthlyBill: proposedKw * 5200 / 25,
      panelConfig: `${Math.round(proposedKw * 1000 / 540)} × 540 Wp`, inverterConfig: `${Math.max(1, Math.ceil(proposedKw / 50))} × string inverter`,
      visitDate: d(int(-10, 10)), surveyNotes: 'Roof load and cable route checked.', createdAt: ago(24 * int(2, 60)), updatedAt: ago(24 * int(0, 2)),
    }
  })
}

function quotations(n) {
  return Array.from({ length: n }, (_, k) => {
    const [company, industry] = COMPANIES[(k * 5 + 7) % COMPANIES.length]
    const pricingType = industry === 'Residential' ? 'Residential' : 'Commercial'
    const basePrice = int(150, 2500) * 1000
    const installationCharges = Math.round(basePrice * 0.04 / 1000) * 1000
    const discountPct = pick([0, 0, 3, 5, 8])
    const gross = basePrice + installationCharges
    const discount = Math.round(gross * discountPct / 100)
    const status = pick(['Draft', 'Pending Approval', 'Approved', 'Sent', 'Accepted', 'Rejected'])
    return {
      id: `QT-${6008 + k}`, project: `PRJ-${4010 + k}`, customer: company, pricingType, version: pick(['v1', 'v2']), status, owner: pick(OWNERS),
      basePrice, installationCharges, discountPct, discount, gstPct: 18, total: Math.round((gross - discount) * 1.18),
      panelBrand: 'Mono PERC 540 Wp', panelQty: int(6, 400), inverterBrand: 'String inverter', capacityKw: int(3, 200),
      validUntil: d(int(5, 30)), sharedWith: status === 'Sent' || status === 'Accepted' ? company : '',
      createdAt: ago(24 * int(3, 90)), updatedAt: ago(24 * int(0, 5)),
    }
  })
}

function partners(n) {
  return Array.from({ length: n }, (_, k) => {
    const kind = pick(['Channel Partner', 'Channel Partner', 'Master Distributor'])
    const name = `${pick(['Surya', 'Shakti', 'Prakash', 'Vidyut', 'Dinkar', 'Ujjwal'])} ${pick(['Energy', 'Solutions', 'Power', 'Renewables'])} ${k + 1}`
    const status = pick(['Active', 'Active', 'Inactive'])
    return {
      id: `CP-${7006 + k}`, name, kind, territory: pick(['Mumbai', 'Thane', 'Navi Mumbai', 'Pune', 'Nashik']), contactPerson: pick(CONTACTS),
      agreementStatus: pick(['Signed', 'Signed', 'Pending', 'Expired']), kycStatus: pick(['Verified', 'Verified', 'Pending']), status,
      owner: pick(LEAD_MGMT), leadsSubmitted: int(5, 120), projectsWon: int(0, 15), revenue: int(20, 900) * 10000, paymentsReceived: int(10, 600) * 10000,
      phone: phone('97'), email: `partner${k}@example.in`, gstin: `27CP${String(int(10000, 99999))}Z${k % 9}`, partnerLogin: `partner${k}@partner.arkannect.in`,
      createdAt: ago(24 * int(30, 200)), updatedAt: ago(24 * int(1, 30)),
    }
  })
}

function referrals(n) {
  const statuses = ['Registered', 'Converted to Lead', 'Converted to Project', 'Not Converted']
  return Array.from({ length: n }, (_, k) => {
    const incentive = pick([0, 2000, 5000, 10000, 25000])
    return {
      id: `REF-${8006 + k}`, referrerName: pick(CONTACTS), referrerType: pick(['Customer', 'Channel Partner', 'Employee']),
      referredName: pick(CONTACTS), referredCompany: pick(COMPANIES)[0], referredPhone: phone('96'), status: pick(statuses), owner: pick(OWNERS),
      incentive, incentiveStatus: incentive ? pick(['Pending', 'Paid']) : 'Not applicable', receivedOn: d(-int(0, 60)),
      createdAt: ago(24 * int(1, 60)), updatedAt: ago(24 * int(0, 5)),
    }
  })
}

function installations(n) {
  const statuses = ['Material Dispatched', 'Installation In Progress', 'Inspection Pending', 'Commissioned', 'Handed Over', 'Delayed']
  return Array.from({ length: n }, (_, k) => {
    const [company, , rawCity] = COMPANIES[(k * 4 + 8) % COMPANIES.length]
    const status = pick(statuses)
    const city = listedCity(rawCity)
    const progress = { 'Material Dispatched': 10, 'Installation In Progress': 55, 'Inspection Pending': 92, Commissioned: 100, 'Handed Over': 100, Delayed: 40 }[status]
    const capacityKw = int(3, 200)
    return {
      id: `INS-${9007 + k}`, project: `PRJ-${4010 + k}`, customer: company, city, installer: pick(FIELD), status, progress, capacityKw,
      qualityCheck: ['Commissioned', 'Handed Over'].includes(status) ? 'Pass' : 'Pending', team: `${pick(FIELD)} team`,
      startDate: d(-int(2, 30)), expectedEnd: d(int(2, 40)), panelsInstalled: Math.round(capacityKw * 1000 / 540 * progress / 100),
      inverterSerials: `INV-${(90000 + k * 23).toString(36).toUpperCase()}`, commissionedOn: ['Commissioned', 'Handed Over'].includes(status) ? d(-int(1, 20)) : '',
      handoverDone: status === 'Handed Over', delayReason: status === 'Delayed' ? pick(['Roof waterproofing pending', 'Grid connection delayed by utility', 'Material short delivery']) : '',
      createdAt: ago(24 * int(3, 60)), updatedAt: ago(24 * int(0, 4)),
    }
  })
}

function warranties(n) {
  const statuses = ['Pending Verification', 'Approval Requested', 'Sent Back', 'Rejected', 'Approved', 'Certificate Issued']
  return Array.from({ length: n }, (_, k) => {
    const [company] = COMPANIES[(k * 6 + 1) % COMPANIES.length]
    const years = pick([5, 7, 10, 25])
    const status = pick(statuses)
    const start = -int(20, 300)
    return {
      id: `WC-${9507 + k}`, project: `PRJ-${4010 + k}`, customer: company, productType: pick(['Solar Panels', 'Inverter', 'Battery', 'Mounting Structure']),
      productModel: pick(['Mono PERC 540 Wp', 'String inverter 50 kW', 'LFP 10 kWh', 'Hot-dip galvanised structure']),
      serialNumbers: `Batch ${pick(['PNL', 'INV', 'BAT', 'MS'])}-${int(1000, 9999)}`, warrantyYears: years, status,
      requestedBy: pick(FIELD), certificateNo: status === 'Certificate Issued' ? `CERT-2026-${int(1100, 9000)}` : (status === 'Approved' ? 'Pending' : ''),
      startDate: d(start), endDate: d(365 * years + start), documentsVerified: !['Pending Verification', 'Sent Back'].includes(status),
      remarks: status === 'Sent Back' ? 'Serial numbers missing for one batch. Please re-upload.' : '',
      createdAt: ago(24 * int(5, 200)), updatedAt: ago(24 * int(0, 5)),
    }
  })
}

function approvals(n) {
  const types = ['Quotation discount', 'Project stage change', 'Warranty certificate', 'Purchase request', 'Payment approval', 'Special commercial approval']
  const levels = ['L1 · Manager', 'L2 · Regional Head', 'L3 · Management']
  return Array.from({ length: n }, (_, k) => {
    const status = pick(['Pending', 'Pending', 'Escalated', 'Approved', 'Rejected', 'Sent Back'])
    const open = status === 'Pending' || status === 'Escalated'
    return {
      id: `APR-${1108 + k}`, type: pick(types), reference: pick([`QT-${6008 + k}`, `PRJ-${4010 + k}`, `PO-${3400 + k}`, `WC-${9507 + k}`]),
      requestedBy: pick(FIELD), amount: int(0, 900) * 1000, level: pick(levels), status,
      remarks: pick(['Discount above the approved slab.', 'Stage change after the site survey.', 'Purchase of mounting structures for an installation.', 'Advance for the installation crew.']),
      requestedOn: d(-int(1, 30)), decidedBy: open ? '' : 'Anjali Rao', daysPending: open ? int(1, 9) : 0,
      createdAt: ago(24 * int(1, 30)), updatedAt: ago(24 * int(0, 3)),
    }
  })
}

function plants(n) {
  const health = ['Healthy', 'Healthy', 'Healthy', 'Warning', 'Critical', 'Offline']
  return Array.from({ length: n }, (_, k) => {
    const [company, , rawCity] = COMPANIES[(k * 5 + 9) % COMPANIES.length]
    const capacityKw = int(3, 200)
    const city = listedCity(rawCity)
    const h = pick(health)
    const todayKwh = h === 'Offline' ? 0 : Math.round(capacityKw * int(3, 5))
    return {
      id: `PLT-${1207 + k}`, name: `${company} plant`, customer: company, city, capacityKw,
      provider: pick(['Monitoring Provider A', 'Monitoring Provider B', 'Monitoring Provider C']), healthStatus: h,
      syncStatus: h === 'Offline' ? 'Failed' : pick(['Synced', 'Synced', 'Syncing']), todayKwh, monthKwh: todayKwh * int(18, 26),
      lifetimeKwh: todayKwh * int(300, 900), performancePct: h === 'Offline' ? 0 : int(70, 95),
      inverterSerial: `INV-SN-${90000 + k * 13}`, alerts: h === 'Healthy' ? '' : (h === 'Offline' ? 'No data for 3 days' : 'Low generation vs. forecast'),
      lastSync: ago(h === 'Offline' ? 72 : int(1, 20)), createdAt: ago(24 * int(30, 200)), updatedAt: ago(int(1, 20)),
    }
  })
}

function om(n) {
  const types = ['Corrective Maintenance', 'Preventive Maintenance', 'Inspection', 'Cleaning', 'AMC Visit']
  const statuses = ['Requested', 'Scheduled', 'In Progress', 'Completed', 'Rescheduled', 'Overdue']
  return Array.from({ length: n }, (_, k) => {
    const [company, , rawCity] = COMPANIES[(k * 3 + 5) % COMPANIES.length]
    const type = pick(types)
    const status = pick(statuses)
    const city = listedCity(rawCity)
    return {
      id: `OM-${1309 + k}`, type, customer: company, plant: `PLT-${1207 + (k % 8)}`, city, technician: pick(FIELD), status,
      frequency: pick(['One-time', 'Monthly', 'Quarterly', 'Half-yearly', 'Annual AMC']), notes: `${type} at ${company}.`,
      scheduledDate: d(int(-10, 20)), scheduledTime: pick(['09:00', '10:30', '12:00', '14:00', '15:30']),
      spareParts: type === 'Corrective Maintenance' ? pick(['1 × cooling fan', '1 × comm. card', 'DC connector pair']) : '',
      rescheduledFrom: status === 'Rescheduled' ? d(-int(1, 10)) : '', cancelReason: '', createdAt: ago(24 * int(1, 40)), updatedAt: ago(int(1, 48)),
    }
  })
}

/* ---------- public API ---------- */

/** Extra rows per collection, appended to the base seed by seed.js. */
export const MORE = {
  employees: employees(),
  clients: clients(24),
  tasks: tasks(24),
  visits: visits(30),
  expenses: expenses(26),
  tickets: tickets(16),
  meetings: meetings(8),
  campaigns: campaigns(),
  'card-scanner': cards(12),
  visitors: visitors(12),
  knowledge: knowledge(),
  'beat-planning': beats(),
  leads: leads(40),
  customers: customers(22),
  projects: projects(24),
  surveys: surveys(14),
  quotations: quotations(16),
  partners: partners(6),
  referrals: referrals(12),
  installations: installations(14),
  warranties: warranties(14),
  approvals: approvals(16),
  plants: plants(16),
  om: om(28),
}
