/**
 * Initial demo records, loaded into the local store on first run (and on "Reset demo data").
 * Field names match the form schemas in src/config/modules/*.
 * All records describe a rooftop and commercial solar business (Arkannect).
 */
import { daysFromToday as d } from '../lib/format'
import { SYSTEM_ROLES } from '../config/access'
import { CRM_SEED } from './seed-crm'
import { MORE } from './seed-more'

// Real coordinates for each territory (used by Live Tracking and location fields).
export const REGION_COORDS = {
  'Mumbai West': { lat: 19.1330, lng: 72.8410, area: 'Andheri West, Mumbai' },
  Pune: { lat: 18.5204, lng: 73.8567, area: 'Shivajinagar, Pune' },
  Thane: { lat: 19.2183, lng: 72.9781, area: 'Thane West' },
  'Navi Mumbai': { lat: 19.0771, lng: 72.9986, area: 'Vashi, Navi Mumbai' },
  Andheri: { lat: 19.1136, lng: 72.8697, area: 'Andheri East, Mumbai' },
  Bandra: { lat: 19.0596, lng: 72.8295, area: 'Bandra West, Mumbai' },
  Borivali: { lat: 19.2307, lng: 72.8567, area: 'Borivali West, Mumbai' },
  Powai: { lat: 19.1176, lng: 72.906, area: 'Powai, Mumbai' },
}

const now = Date.now()
const ago = (h) => new Date(now - h * 3600e3).toISOString()

export const EMPLOYEE_NAMES = ['Rahul Sharma', 'Priya Patel', 'Amit Verma', 'Sneha Iyer', 'Vikram Singh', 'Neha Gupta', 'Karan Mehta', 'Anjali Rao']

const employees = [
  ['Rahul Sharma', 'Sales Executive', 'Sales', 'Mumbai West', 'On Field', '09:02', 7, 38, 30, 'Priya Patel'],
  ['Priya Patel', 'Area Manager', 'Sales', 'Pune', 'In Meeting', '08:47', 4, 55, 48, 'Anjali Rao'],
  ['Amit Verma', 'Site Surveyor', 'Projects', 'Thane', 'On Field', '09:15', 5, 30, 62, 'Anjali Rao'],
  ['Sneha Iyer', 'Sales Executive', 'Sales', 'Navi Mumbai', 'Idle', '09:30', 2, 68, 25, 'Priya Patel'],
  ['Vikram Singh', 'Installation Lead', 'Projects', 'Andheri', 'On Field', '08:58', 9, 45, 75, 'Priya Patel'],
  ['Neha Gupta', 'Sales Executive', 'Sales', 'Bandra', 'Offline', '', 0, 72, 58, 'Priya Patel'],
  ['Karan Mehta', 'O&M Technician', 'Service', 'Borivali', 'On Field', '09:10', 6, 22, 42, 'Anjali Rao'],
  ['Anjali Rao', 'Regional Manager', 'Operations', 'Powai', 'In Meeting', '08:40', 3, 60, 80, ''],
].map(([name, role, department, region, liveStatus, checkIn, visits, , , manager], i) => ({
  id: `EMP-${101 + i}`, name, role, department, region, manager, liveStatus, checkIn, visits,
  lat: +(REGION_COORDS[region].lat + ((i * 37) % 11 - 5) * 0.002).toFixed(5), lng: +(REGION_COORDS[region].lng + ((i * 53) % 13 - 6) * 0.002).toFixed(5),
  email: `${name.split(' ')[0].toLowerCase()}@demo.com`, phone: `+91 98${String(20000000 + i * 1234567).slice(0, 8)}`,
  joiningDate: d(-(200 + i * 90)), status: i === 5 ? 'On Leave' : 'Active', shift: 'General (9 AM – 6 PM)', trackingEnabled: true,
  monthlyTarget: [500000, 1200000, 0, 400000, 300000, 450000, 0, 2500000][i], battery: [82, 64, 47, 91, 23, 0, 76, 58][i],
  createdAt: ago(24 * 200),
}))

const clients = [
  ['Sunrise Retail Pvt Ltd', 'Commercial', 'Manoj Kulkarni', 'New', 1480000, 'Rahul Sharma', 'Field Visit', 'Lead'],
  ['GreenLeaf Pharma', 'Industrial', 'Dr. Sunita Rao', 'Qualified', 2140000, 'Priya Patel', 'Referral', 'Lead'],
  ['BlueStar Distributors', 'Commercial', 'Imran Shaikh', 'Proposal', 890000, 'Vikram Singh', 'Campaign', 'Lead'],
  ['Metro Hardware', 'Commercial', 'Rakesh Jain', 'Negotiation', 720000, 'Anjali Rao', 'Cold Call', 'Lead'],
  ['Kiran Desai (Residence)', 'Residential', 'Kiran Desai', 'Won', 310000, 'Karan Mehta', 'Website', 'Customer'],
  ['Apex Electricals', 'Industrial', 'Deepak Nair', 'Lost', 510000, 'Sneha Iyer', 'Card Scan', 'Lead'],
  ['Orbit Telecom', 'Industrial', 'Farah Khan', 'Qualified', 2950000, 'Rahul Sharma', 'Card Scan', 'Lead'],
  ['Andheri Supermart', 'Commercial', 'Suresh Patil', 'Won', 1020000, 'Vikram Singh', 'Field Visit', 'Customer'],
  ['Nova Healthcare', 'Institutional', 'Dr. Arvind Menon', 'Proposal', 1650000, 'Priya Patel', 'Referral', 'Lead'],
  ['Ganesh Pawar (Residence)', 'Residential', 'Ganesh Pawar', 'New', 180000, 'Neha Gupta', 'Field Visit', 'Lead'],
].map(([company, industry, contact, stage, value, owner, source, type], i) => ({
  id: `CL-${1041 - i}`, type, company, industry, contact, stage, value, owner, source,
  designation: ['Owner', 'Procurement Head', 'Director', 'Purchase Manager', 'Founder', 'Plant Head', 'VP Operations', 'Store Manager', 'Medical Director', 'Proprietor'][i],
  phone: `+91 99${String(30000000 + i * 2345671).slice(0, 8)}`, email: `${contact.split(' ').pop().toLowerCase()}@${company.split(' ')[0].toLowerCase()}.in`,
  city: ['Mumbai', 'Pune', 'Thane', 'Mumbai', 'Mumbai', 'Navi Mumbai', 'Mumbai', 'Mumbai', 'Pune', 'Nashik'][i],
  probability: { New: 10, Qualified: 30, Proposal: 50, Negotiation: 70, Won: 100, Lost: 0 }[stage],
  expectedClose: d(5 + i * 4), tags: [['Hot'], ['Hot', 'Enterprise'], ['Channel Partner'], ['Hot', 'Key Account'], ['Subsidy Eligible'], [], ['Enterprise'], ['Key Account'], ['Hot'], ['Subsidy Eligible']][i],
  lostReason: stage === 'Lost' ? 'Price too high' : '', createdAt: ago(24 * (3 + i * 5)),
}))

const attendance = employees.flatMap((e, i) => [0, -1, -2, -3, -4].map((off, j) => {
  const status = off === 0 ? ['Present', 'Present', 'Late', 'Present', 'Present', 'On Leave', 'Present', 'Present'][i] : ['Present', 'Present', 'Late', 'Present', 'Half Day', 'Absent', 'Present'][(i + j) % 7]
  const cin = status === 'Late' ? '09:48' : status === 'Present' ? `0${8 + ((i + j) % 2)}:${String(10 + ((i * 7 + j * 3) % 45)).padStart(2, '0')}` : status === 'Half Day' ? '09:05' : ''
  const cout = off === 0 ? '' : status === 'Half Day' ? '13:30' : cin ? `18:${String(5 + ((i + j) * 4) % 50).padStart(2, '0')}` : ''
  return {
    id: `ATT-${5000 + i * 10 + j}`, employee: e.name, date: d(off), status, shift: e.shift, checkIn: cin, checkOut: cout,
    checkInMethod: ['Selfie + GPS', 'QR Code', 'Selfie + GPS', 'Biometric'][(i + j) % 4], leaveType: status === 'On Leave' ? 'Sick Leave' : '',
    location: cin ? { lat: e.lat, lng: e.lng } : null, createdAt: ago(24 * -off + 1),
  }
}))

const tasks = [
  ['Site survey — Sunrise Retail rooftop', 'Site Survey', 'Sunrise Retail Pvt Ltd', 'Amit Verma', 'High', 0, 'In Progress'],
  ['Collect advance payment — Kiran Desai', 'Collection', 'Kiran Desai (Residence)', 'Anjali Rao', 'High', 0, 'To Do'],
  ['Panel cleaning — Andheri Supermart rooftop', 'O&M Visit', 'Andheri Supermart', 'Vikram Singh', 'Medium', 1, 'To Do'],
  ['Net meter application — Orbit Telecom', 'Documentation', 'Orbit Telecom', 'Rahul Sharma', 'Medium', 2, 'In Progress'],
  ['Inverter commissioning — Kiran Desai', 'Commissioning', 'Kiran Desai (Residence)', 'Karan Mehta', 'Low', -1, 'Done'],
  ['Upload warranty certificate — Sunrise Retail', 'Documentation', 'Sunrise Retail Pvt Ltd', 'Rahul Sharma', 'Low', -2, 'Done'],
  ['Inverter fault check — Shree Mall Rooftop', 'Repair', 'Shree Mall Rooftop', 'Karan Mehta', 'High', -1, 'On Hold'],
  ['Follow up on Orbit Telecom proposal', 'Follow-up', 'Orbit Telecom', 'Rahul Sharma', 'Medium', 3, 'To Do'],
].map(([title, type, client, assignee, priority, due, status], i) => ({
  id: `T-${311 - i}`, title, type, client, assignee, priority, dueDate: d(due), dueTime: ['11:00', '15:30', '10:00', '16:00', '12:00', '17:00', '14:00', '11:30'][i], status,
  estimatedHours: [3, 1, 4, 2, 1, 5, 2, 1][i], description: 'Coordinate with the customer before starting. Share photo proof on completion.',
  checklist: [{ item: 'Confirm appointment', done: status !== 'To Do' }, { item: 'Carry required material', done: status === 'Done' }, { item: 'Upload photo proof', done: status === 'Done' }],
  requirePhotoProof: true, requireSignature: type === 'Installation' || type === 'Commissioning', createdAt: ago(24 * (2 + i)),
}))

const visits = [
  ['Andheri Supermart', 'Suresh Patil', 'Vikram Singh', 0, '10:20', 'Proposal Discussion', 'Order Placed', 25, 1020000, 5],
  ['GreenLeaf Pharma', 'Dr. Sunita Rao', 'Priya Patel', 0, '11:05', 'Product Demo', 'Interested', 50, 0, 4],
  ['Metro Hardware', 'Rakesh Jain', 'Anjali Rao', 0, '12:30', 'Proposal Discussion', 'Follow-up Needed', 40, 0, 3],
  ['Kiran Desai (Residence)', 'Kiran Desai', 'Amit Verma', -1, '14:15', 'Installation Check', 'Closed Won', 70, 310000, 5],
  ['Apex Electricals', 'Deepak Nair', 'Sneha Iyer', -1, '15:40', 'Follow-up', 'Not Interested', 15, 0, 2],
  ['Sunrise Retail Pvt Ltd', 'Manoj Kulkarni', 'Rahul Sharma', -2, '11:45', 'Site Survey', 'Interested', 35, 0, 4],
  ['Ganesh Pawar (Residence)', 'Ganesh Pawar', 'Neha Gupta', -3, '16:10', 'Site Survey', 'Order Placed', 20, 180000, 4],
  ['Nova Healthcare', 'Dr. Arvind Menon', 'Priya Patel', -4, '10:00', 'Proposal Discussion', 'Follow-up Needed', 45, 0, 3],
].map(([client, contactPerson, agent, day, visitTime, purpose, outcome, durationMin, orderValue, rating], i) => ({
  id: `V-${901 - i}`, client, contactPerson, agent, visitDate: d(day), visitTime, purpose, outcome, durationMin, orderValue, rating,
  checkInMethod: i % 3 === 0 ? 'QR Code at outlet' : 'GPS', location: { lat: +(19.06 + i * 0.012).toFixed(5), lng: +(72.84 + i * 0.009).toFixed(5) },
  nextFollowUp: outcome === 'Follow-up Needed' ? d(3) : '', notes: 'Met the decision maker. Shared the solar proposal and subsidy details.', createdAt: ago(24 * -day + 2),
}))

const expenses = [
  ['Rahul Sharma', 0, 'Travel', 'Pending', [['Cab to Andheri site survey', 640], ['Train pass top-up', 1200]], 'Car'],
  ['Priya Patel', -1, 'Client Meal', 'Approved', [['Lunch with GreenLeaf procurement team', 2350]], ''],
  ['Vikram Singh', -1, 'Fuel', 'Approved', [['Petrol — 12 L (installation site run)', 960]], 'Bike'],
  ['Amit Verma', -2, 'Lodging', 'Rejected', [['Hotel stay, Nashik survey', 4200]], ''],
  ['Karan Mehta', -2, 'Travel', 'Pending', [['Bus fare to O&M site', 210], ['Auto rickshaw', 1000]], 'Bus'],
  ['Anjali Rao', -3, 'Stationery', 'Reimbursed', [['Printed site survey forms', 430]], ''],
  ['Sneha Iyer', -5, 'Mobile/Internet', 'Reimbursed', [['Monthly data plan (site photo uploads)', 599]], ''],
  ['Rahul Sharma', -9, 'Fuel', 'Reimbursed', [['Petrol — 20 L', 1980]], 'Car'],
  ['Priya Patel', -14, 'Travel', 'Reimbursed', [['Flight Mumbai–Pune (solar expo)', 4800]], 'Flight'],
  ['Vikram Singh', -35, 'Food', 'Reimbursed', [['Installation crew lunch × 6', 1320]], ''],
].map(([employee, day, category, status, items, travelMode], i) => ({
  id: `EX-${2208 - i}`, employee, date: d(day), category, status, travelMode,
  items: items.map(([description, amount]) => ({ description, amount })), amount: items.reduce((s, [, a]) => s + a, 0),
  paymentMode: ['UPI', 'Card', 'Cash', 'Company Card'][i % 4], distanceKm: travelMode ? 18 + i * 6 : '',
  purpose: 'Solar site work as per the assigned territory.', approver: status === 'Pending' ? '' : 'Anjali Rao',
  remarks: status === 'Rejected' ? 'Stay not pre-approved.' : '', createdAt: ago(24 * -day + 3),
}))

const beats = [
  ['Andheri Rooftop Beat', 'Vikram Singh', 'Andheri', 'Weekly', ['Mon', 'Thu'], 'Active', 11],
  ['Thane Society Beat', 'Amit Verma', 'Thane', 'Weekly', ['Tue'], 'Completed', 10],
  ['Bandra Commercial Beat', 'Neha Gupta', 'Bandra', 'Fortnightly', [], 'Planned', 0],
  ['Pune Industrial Beat', 'Priya Patel', 'Pune', 'Weekly', ['Wed', 'Fri'], 'Active', 6],
  ['Borivali Residential Beat', 'Karan Mehta', 'Borivali', 'Daily', [], 'Paused', 3],
].map(([name, agent, region, frequency, days, status, covered], i) => {
  const outlets = Array.from({ length: [14, 10, 8, 12, 18][i] }, (_, k) => ({ outlet: `${region} Site ${k + 1}`, address: `Plot ${k + 3}, Main Road, ${region}`, priority: ['High', 'Medium', 'Low'][k % 3], minutes: 15 + (k % 3) * 10 }))
  return { id: `B-${21 + i}`, name, agent, region, frequency, days, status, covered, outlets, startDate: d(-20 + i * 3), startPoint: `${region} Office`, createdAt: ago(24 * (20 - i)) }
})

const campaigns = [
  ['Diwali Rooftop Solar Scheme', 'Discount Scheme', 'Residential', -50, -20, 250000, 12000, 12400, 1830, 'Completed'],
  ['Net Metering Awareness Drive', 'Awareness', 'Residential', -10, 20, 180000, 9000, 6800, 940, 'Active'],
  ['Rooftop Solar Expo 2027', 'Product Launch', 'Commercial', 20, 45, 120000, 5000, 0, 0, 'Scheduled'],
  ['Society Solar Camp', 'Awareness', 'Society', -5, 25, 90000, 4000, 3200, 410, 'Active'],
  ['Q1 Subsidy Referral Program', 'Loyalty', 'All', 30, 120, 300000, 20000, 0, 0, 'Draft'],
].map(([name, type, channel, s, e, budget, targetReach, reach, conversions, status], i) => ({
  id: `C-${12 + i}`, name, type, channel, startDate: d(s), endDate: d(e), budget, targetReach, reach, conversions, status,
  targetRegions: [['Mumbai', 'Thane'], ['Pune', 'Nashik'], ['Mumbai'], ['Mumbai', 'Pune'], ['Mumbai', 'Pune', 'Thane', 'Navi Mumbai']][i],
  team: [['Vikram Singh', 'Rahul Sharma'], ['Priya Patel'], ['Vikram Singh'], ['Priya Patel', 'Sneha Iyer'], []][i],
  objective: 'Generate rooftop enquiries, site surveys and subsidy-eligible leads in the period.', createdAt: ago(24 * (60 - i * 10)),
}))

const knowledge = [
  ['Solar Product Catalogue 2026', 'PDF', 'Catalogue', 'solar-catalogue-2026.pdf', 842],
  ['Panel & Inverter Datasheets', 'PDF', 'Catalogue', 'panel-inverter-datasheets.pdf', 391],
  ['Net Metering Process Guide', 'Doc', 'Training', 'net-metering-guide.docx', 276],
  ['Installation SOP & Safety Checklist', 'PDF', 'Training', 'installation-sop.pdf', 615],
  ['Warranty Terms & Certificate Policy', 'PDF', 'Policy', 'warranty-policy.pdf', 503],
  ['Sunrise Retail Rooftop Case Study', 'PDF', 'Case Study', 'sunrise-case-study.pdf', 188],
].map(([title, type, category, file, views], i) => ({
  id: `K-${i + 1}`, title, type, category, file: { name: file, size: [12.4e6, 6.1e6, 88e6, 1.2e6, 0.8e6, 2.3e6][i] }, views,
  version: `v${1 + (i % 3)}.0`, visibleTo: ['All'], availableOffline: i % 2 === 0, tags: [['Products'], ['Panels', 'Inverters'], ['Net Metering'], ['Installation', 'Safety'], ['Warranty'], ['Case Study']][i],
  description: 'Latest approved version. Share with customers only after manager approval.', createdAt: ago(24 * (30 - i * 4)),
}))

const meetings = [
  ['Rooftop Proposal Review — Sunrise Retail', 'Client Meeting', 'Sunrise Retail Pvt Ltd', 'Priya Patel', 0, '16:00', 45, 'Scheduled'],
  ['Weekly Installation Stand-up', 'Internal', '', 'Anjali Rao', 0, '09:30', 30, 'Completed'],
  ['Orbit Telecom Factory Proposal', 'Client Meeting', 'Orbit Telecom', 'Anjali Rao', 1, '11:00', 60, 'Scheduled'],
  ['Q4 Business Review', 'Review', '', 'Anjali Rao', -3, '15:00', 90, 'Completed'],
  ['New Joiner Solar Training', 'Training', '', 'Priya Patel', 2, '10:00', 60, 'Scheduled'],
].map(([title, type, client, host, day, time, durationMin, status], i) => ({
  id: `M-${51 - i}`, title, type, client, host, date: d(day), time, durationMin, status, mode: i === 2 ? 'In Person' : 'DialTM Video',
  participants: [['Rahul Sharma'], EMPLOYEE_NAMES.slice(0, 6), ['Karan Mehta'], EMPLOYEE_NAMES, ['Sneha Iyer', 'Neha Gupta']][i],
  agenda: 'Review status, agree next steps and owners.', recordMeeting: true, generateMinutes: true, createdAt: ago(24 * (6 - i)),
}))

const mom = [
  ['Weekly Installation Stand-up', 0, 28, 'Installation backlog down to four sites. Kiran Desai inverter commissioning done; Bandra site survey delayed by monsoon access.',
    ['Prioritise the Bandra survey after monsoon', 'Installation crews to share daily photo logs'], [['Reschedule Bandra survey', 'Amit Verma', 3], ['Share daily photo-log template', 'Vikram Singh', 1]]],
  ['Q4 Business Review', -3, 72, 'Installations up 22% QoQ with 1.2 MW commissioned. Subsidy referral program approved for Q1; two more site surveyors to be hired.',
    ['Launch subsidy referral program in Q1', 'Hire two site surveyors for Pune and Nashik'], [['Draft subsidy referral program', 'Priya Patel', 10], ['Open two surveyor requisitions', 'Anjali Rao', 7], ['Prepare Q1 installation targets', 'Anjali Rao', 14]]],
  ['Kiran Desai Rooftop Handover', -5, 35, 'Rooftop 5 kW commissioned and net meter applied. Customer app access enabled; warranty certificate pending upload.',
    ['Warranty certificate to be issued'], [['Upload warranty certificate', 'Rahul Sharma', 2], ['Schedule first AMC visit', 'Karan Mehta', 30]]],
].map(([meeting, day, durationMin, summary, decisions, actions], i) => ({
  id: `MOM-${31 - i}`, meeting, date: d(day), durationMin, summary, attendees: EMPLOYEE_NAMES.slice(0, 4 + i),
  decisions: decisions.map((decision) => ({ decision })), actionItems: actions.map(([task, owner, due]) => ({ task, owner, due: d(due) })),
  createdAt: ago(24 * -day + 1),
}))

const cards = [
  ['Manoj Kulkarni', 'Owner', 'Sunrise Retail Pvt Ltd', 'Rahul Sharma', 0, 'Lead'],
  ['Farah Khan', 'VP Operations', 'Orbit Telecom', 'Rahul Sharma', -1, 'Lead'],
  ['Deepak Nair', 'Plant Head', 'Apex Electricals', 'Sneha Iyer', -4, 'Contact'],
  ['Ritu Malhotra', 'Facilities Head', 'Zenith Paints', 'Priya Patel', -6, 'Contact'],
].map(([name, designation, company, scannedBy, day, saveAs], i) => ({
  id: `SC-${i + 1}`, name, designation, company, scannedBy, saveAs, scanDate: d(day),
  phone: `+91 98${String(70000000 + i * 1122334).slice(0, 8)}`, email: `${name.split(' ')[0].toLowerCase()}@${company.split(' ')[0].toLowerCase()}.com`,
  website: `www.${company.split(' ')[0].toLowerCase()}.com`, createdAt: ago(24 * -day + 2),
}))

const visitors = [
  ['Arjun Kapoor', 'Client', 'Kiran Desai (Residence)', 'Site survey follow-up', 'Anjali Rao', 0, '10:30', 'Checked Out'],
  ['Meera Shah', 'Interview', '', 'Interview — Site Surveyor', 'Priya Patel', 0, '11:30', 'Checked In'],
  ['Ravi Kumar', 'Vendor', 'SolarMount Structures', 'Panel delivery inspection', 'Vikram Singh', 0, '13:00', 'Checked In'],
  ['Sana Qureshi', 'Guest', 'GreenLeaf Pharma', 'Rooftop walkthrough', 'Priya Patel', 0, '15:00', 'Expected'],
  ['Dev Malhotra', 'Contractor', 'Sparkline Electricals', 'Cable routing work', 'Karan Mehta', 0, '16:30', 'Expected'],
  ['Pooja Nair', 'Client', 'Nova Healthcare', 'Proposal meeting', 'Anjali Rao', -1, '12:00', 'Checked Out'],
  ['Vivek Joshi', 'Delivery', 'Transport Logistics', 'Solar panel delivery', 'Rahul Sharma', -1, '17:00', 'Checked Out'],
].map(([name, visitorType, company, purpose, host, day, expectedTime, status], i) => ({
  id: `VIS-${7001 + i}`, passCode: `VP-${(48213 + i * 977).toString(36).toUpperCase()}`, name, visitorType, company, purpose, host,
  visitDate: d(day), expectedTime, status, phone: `+91 97${String(40000000 + i * 3344556).slice(0, 8)}`,
  email: `${name.split(' ')[0].toLowerCase()}@mail.com`, idType: ['Aadhaar', 'Driving Licence', 'PAN', 'Passport'][i % 4], idNumber: `XXXX-${4821 + i * 13}`,
  accessArea: [['Meeting Room'], ['Reception', 'Office Floor'], ['Warehouse'], ['Meeting Room'], ['Office Floor'], ['Meeting Room'], ['Reception']][i],
  ndaSigned: visitorType === 'Client', vehicleNumber: i % 2 ? `MH 02 AB ${1200 + i}` : '',
  checkInAt: status !== 'Expected' ? new Date(new Date(`${d(day)}T${expectedTime}`).getTime() + 5 * 60e3).toISOString() : '',
  checkOutAt: status === 'Checked Out' ? new Date(new Date(`${d(day)}T${expectedTime}`).getTime() + 65 * 60e3).toISOString() : '',
  createdAt: ago(24 * -day + 5),
}))

const forms = [
  { id: 'F-07', name: 'Site Survey Checklist', category: 'Audit', status: 'Active', responses: 642, description: 'Roof, shading and structure checks during every site survey.',
    fields: [
      { name: 'site', label: 'Site name', type: 'text', required: true },
      { name: 'roofCondition', label: 'Roof condition', type: 'rating', required: true },
      { name: 'shadowFree', label: 'Free from shading?', type: 'radio', options: ['Yes', 'No'], required: true },
      { name: 'shadowNotes', label: 'Shading details', type: 'textarea', showIf: { field: 'shadowFree', equals: 'No' } },
      { name: 'roofPhoto', label: 'Roof photo', type: 'file', accept: 'image/*' },
    ] },
  { id: 'F-08', name: 'Panel Price Survey', category: 'Survey', status: 'Active', responses: 318, description: 'Capture competitor panel and inverter prices from the market.',
    fields: [
      { name: 'brand', label: 'Competitor brand', type: 'select', options: ['Brand A', 'Brand B', 'Brand C'], required: true },
      { name: 'price', label: 'Price per Wp', type: 'currency', required: true },
      { name: 'offer', label: 'Running offer', type: 'text' },
    ] },
  { id: 'F-09', name: 'Post-Installation Feedback', category: 'Feedback', status: 'Active', responses: 1204, description: 'Customer feedback after rooftop installation.',
    fields: [
      { name: 'customer', label: 'Customer name', type: 'text', required: true },
      { name: 'rating', label: 'Overall experience', type: 'rating', required: true },
      { name: 'comments', label: 'Comments', type: 'textarea' },
    ] },
  { id: 'F-10', name: 'Commissioning Sign-off', category: 'Service', status: 'Draft', responses: 0, description: 'Customer sign-off once the system is commissioned.',
    fields: [{ name: 'serial', label: 'Inverter serial no.', type: 'text', required: true }, { name: 'working', label: 'System generating as expected', type: 'checkbox' }] },
].map((f, i) => ({ ...f, owner: ['Anjali Rao', 'Priya Patel', 'Anjali Rao', 'Amit Verma'][i], createdAt: ago(24 * (40 - i * 8)) }))

const users = [
  ['Aarav Kapoor', 'admin@demo.com', 'R-1', '', 'Active', 0.2, true],
  ['Anjali Rao', 'anjali@demo.com', 'R-3', 'Anjali Rao', 'Active', 3, true],
  ['Priya Patel', 'priya@demo.com', 'R-3', 'Priya Patel', 'Active', 5, false],
  ['Rahul Sharma', 'rahul@demo.com', 'R-4', 'Rahul Sharma', 'Active', 1, false],
  ['Vikram Singh', 'vikram@demo.com', 'R-4', 'Vikram Singh', 'Active', 26, false],
  ['Meena Iyer', 'finance@demo.com', 'R-5', '', 'Active', 20, true],
  ['Kavita Desai', 'frontdesk@demo.com', 'R-6', '', 'Active', 2, false],
  ['Rohit Verma', 'hr@demo.com', 'R-7', '', 'Active', 48, true],
  ['Neha Gupta', 'neha@demo.com', 'R-4', 'Neha Gupta', 'Suspended', 300, false],
  ['Sneha Iyer', 'sneha@demo.com', 'R-4', 'Sneha Iyer', 'Invited', null, false],
  ['Amit Verma', 'amit@demo.com', 'R-8', 'Amit Verma', 'Active', 2, false],
].map(([name, email, role, employee, status, lastH, twoFactor], i) => ({
  id: `U-${i + 1}`, name, email, role, employee, status, twoFactor, phone: `+91 98${String(11000000 + i * 1357913).slice(0, 8)}`,
  lastLogin: lastH == null ? '' : ago(lastH), mustChangePassword: status === 'Invited', createdAt: ago(24 * (120 - i * 9)),
}))

/* ---------- Maintenance tickets (solar O&M): one in every workflow stage ---------- */
const SLA_H = { Critical: 4, High: 24, Medium: 72, Low: 168 }
const tk = (o) => {
  const t = { ...o }
  if (t.approvedAt) t.dueBy = new Date(new Date(t.approvedAt).getTime() + SLA_H[t.priority] * 3600e3).toISOString()
  return t
}
const tickets = [
  tk({ id: 'TKT-1001', title: 'Inverter E-07 fault at Sunrise Retail rooftop', category: 'Inverter', type: 'Breakdown', priority: 'High', site: 'Sunrise Retail Pvt Ltd, Pune rooftop', asset: 'String inverter 100 kW (INV-SN-88100)',
    description: 'Inverter shows E-07 (grid frequency error) and output has dropped to zero since noon.', raisedBy: 'Priya Patel', createdAt: ago(120), status: 'Closed',
    approvedBy: 'Anjali Rao', approvedAt: ago(118), assignee: 'Amit Verma', assignedBy: 'Anjali Rao', assignedAt: ago(117), startedAt: ago(110),
    resolvedBy: 'Amit Verma', resolvedAt: ago(104), resolution: { rootCause: 'Loose DC connector', timeSpent: 3.5, workDone: 'Re-terminated DC string 3 connectors, cleared the fault and restored output to 98 kW. Thermal scan done.', partsUsed: [{ part: 'MC4 connector pair', qty: 2, cost: 600 }], customerAck: true },
    verifiedBy: 'Anjali Rao', verifiedAt: ago(100), verificationNotes: 'Output checked on site with Priya. Generation normal.', rating: 5,
    certificateNo: 'CERT-2026-4117', certifiedBy: 'Aarav Kapoor', certifiedAt: ago(98), closedAt: ago(98), certificate: { signatory: 'Aarav Kapoor', designation: 'Service Manager', warrantyDays: 30, certRemarks: 'Re-torque DC connectors at the next PM visit.' } }),
  tk({ id: 'TKT-1002', title: 'String output drop at Kiran Desai rooftop', category: 'Solar Panels', type: 'Breakdown', priority: 'Critical', site: 'Kiran Desai (Residence), Dadar', client: 'Kiran Desai (Residence)', asset: 'Mono PERC 540 Wp, string 2',
    description: 'String 2 output is about 40% of the others. Possible shading or a bypassed module.', raisedBy: 'Karan Mehta', createdAt: ago(30), status: 'Verified', downtime: true,
    approvedBy: 'Anjali Rao', approvedAt: ago(29.5), assignee: 'Amit Verma', assignedBy: 'Anjali Rao', assignedAt: ago(29.4), startedAt: ago(28.5),
    resolvedBy: 'Amit Verma', resolvedAt: ago(27), resolution: { rootCause: 'Bypass diode failure', timeSpent: 1.5, workDone: 'Replaced the faulty junction box diode on one module and re-tested the string at 530 W.', partsUsed: [{ part: 'Bypass diode junction box', qty: 1, cost: 1200 }], customerAck: true },
    verifiedBy: 'Anjali Rao', verifiedAt: ago(20), verificationNotes: 'Customer confirmed generation is back to normal.', rating: 4 }),
  tk({ id: 'TKT-1003', title: 'Water seepage at roof anchor, Andheri Supermart', category: 'Mounting Structure', type: 'Breakdown', priority: 'Medium', site: 'Andheri Supermart, roof', client: 'Andheri Supermart',
    description: 'Water seeping through a mounting anchor after rain. Ceiling stain under the array.', raisedBy: 'Vikram Singh', createdAt: ago(50), status: 'Resolved',
    approvedBy: 'Priya Patel', approvedAt: ago(48), assignee: 'Amit Verma', assignedBy: 'Priya Patel', assignedAt: ago(47), startedAt: ago(8),
    resolvedBy: 'Amit Verma', resolvedAt: ago(5), resolution: { rootCause: 'Anchor sealant worn out', timeSpent: 2, workDone: 'Re-sealed the anchor with roof sealant and tightened the mounting bolts. No leak after the next rain.', partsUsed: [{ part: 'Roof sealant', qty: 1, cost: 320 }], customerAck: true } }),
  tk({ id: 'TKT-1004', title: 'Monitoring data offline at Orbit Telecom plant', category: 'Monitoring', type: 'Breakdown', priority: 'High', site: 'Orbit Telecom, Thane plant', asset: 'Data logger DL-44',
    description: 'No generation data reaching the monitoring portal since last night.', raisedBy: 'Amit Verma', createdAt: ago(34), status: 'In Progress', downtime: true,
    approvedBy: 'Anjali Rao', approvedAt: ago(33), assignee: 'Amit Verma', assignedBy: 'Anjali Rao', assignedAt: ago(32), startedAt: ago(6) }),
  tk({ id: 'TKT-1005', title: 'Quarterly panel cleaning and IV curve test', category: 'Solar Panels', type: 'Preventive Maintenance', priority: 'Low', site: 'Sunrise Retail rooftop', asset: '120 kW array',
    description: 'Scheduled PM: dry clean all modules, check connectors and run IV curve test on each string.', raisedBy: 'Anjali Rao', createdAt: ago(26), status: 'Assigned',
    approvedBy: 'Aarav Kapoor', approvedAt: ago(25), assignee: 'Karan Mehta', assignedBy: 'Anjali Rao', assignedAt: ago(24), preferredDate: d(2) }),
  tk({ id: 'TKT-1006', title: 'Cable damage after storm, Andheri Supermart', category: 'Cabling & Wiring', type: 'Service Request', priority: 'Medium', site: 'Andheri Supermart, roof', client: 'Andheri Supermart',
    description: 'DC cable sheath cut near the combiner box after the storm. Exposed copper visible.', raisedBy: 'Vikram Singh', createdAt: ago(9), status: 'Approved',
    approvedBy: 'Priya Patel', approvedAt: ago(7) }),
  tk({ id: 'TKT-1007', title: 'Battery not charging at Kiran Desai home', category: 'Battery', type: 'Inspection', priority: 'High', site: 'Kiran Desai (Residence), Dadar', asset: 'LFP 10 kWh battery (BAT-LFP-5521)',
    description: 'Battery stays at 20% even with full solar output during the day.', raisedBy: 'Rahul Sharma', createdAt: ago(2), status: 'Pending Approval' }),
  tk({ id: 'TKT-1008', title: 'Net meter display blank at Bandra commercial site', category: 'Electrical', type: 'Service Request', priority: 'Low', site: 'Bandra commercial site',
    description: 'Net meter display is blank. Customer cannot read export units.', raisedBy: 'Neha Gupta', createdAt: ago(70), status: 'Rejected',
    rejectedBy: 'Priya Patel', rejectedAt: ago(68), rejectReason: 'Duplicate ticket', rejectNotes: 'Already logged with the utility by the customer; tracking with the utility.' }),
  tk({ id: 'TKT-1009', title: 'Inverter fan failure at Shree Mall Rooftop', category: 'Inverter', type: 'Breakdown', priority: 'Critical', site: 'Shree Mall Rooftop, Andheri', client: 'Andheri Supermart', asset: 'String inverter 50 kW (INV-SN-88390)',
    description: 'Inverter derating above 55°C; output reduced to 60%.', raisedBy: 'Vikram Singh', createdAt: ago(12), status: 'Reopened', downtime: true, reopenCount: 1,
    approvedBy: 'Priya Patel', approvedAt: ago(11.8), assignee: 'Karan Mehta', assignedBy: 'Anjali Rao', assignedAt: ago(11.5),
    lastFailNotes: 'Fan replaced but inverter still derating above 55°C; check heatsink and airflow.' }),
  tk({ id: 'TKT-1010', title: 'Monitoring app not showing generation, Kiran Desai', category: 'Monitoring', type: 'Service Request', priority: 'Low', site: 'Kiran Desai (Residence), Dadar', asset: 'Wi-Fi data logger',
    description: 'Customer app shows zero generation even though the inverter is running.', raisedBy: 'Sneha Iyer', createdAt: ago(40), status: 'On Hold',
    approvedBy: 'Anjali Rao', approvedAt: ago(39), assignee: 'Amit Verma', assignedBy: 'Anjali Rao', assignedAt: ago(38), startedAt: ago(30),
    holdReason: 'Waiting for customer Wi-Fi details', holdNotes: 'Customer to share router password; logger re-pairing pending.' }),
].map((t) => ({ ...t, updatedAt: t.createdAt, activity: [] }))

const settings = [{
  id: 'org', companyName: 'Arkannect Solar Pvt Ltd', timezone: 'Asia/Kolkata (IST)', currency: 'INR (₹)', dateFormat: 'DD MMM YYYY', fyStart: 'April',
  workStart: '09:00', workEnd: '18:00', workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], graceMinutes: 15,
  selfieRequired: true, geofenceAttendance: false, geofenceRadius: 200, autoCheckout: '20:00',
  trackingInterval: 8, trackOnlyInShift: true, batterySaver: true, minAccuracy: 50,
  perKmBike: 4, perKmCar: 9, dailyLimit: 2500, receiptAbove: 200, autoApproveBelow: 300, claimWindowDays: 30,
  visitorNda: true, notifyHost: true, passValidityHours: 8, kioskEnabled: true,
  notifyEmail: true, notifyWhatsapp: true, notifySms: false, dailyDigest: true,
  passwordMinLength: 8, sessionTimeout: 60, enforce2fa: false, ipRestriction: false, allowedIps: '',
}]

const auditLog = [
  [0.1, 'Aarav Kapoor', 'login', 'auth', '', 'Signed in'],
  [1, 'Anjali Rao', 'approve', 'expenses', 'EX-2207', 'Status changed to Approved'],
  [3, 'Aarav Kapoor', 'update', 'roles', 'R-3', 'Updated permissions for Manager'],
  [5, 'Priya Patel', 'create', 'clients', 'CL-1040', 'Client created'],
  [26, 'Rohit Verma', 'update', 'users', 'U-9', 'Status changed to Suspended'],
  [30, 'Aarav Kapoor', 'update', 'settings', 'org', 'Updated tracking interval'],
].map(([h, by, action, module, recordId, detail], i) => ({ id: `AUD-${1000 + i}`, at: ago(h), by, action, module, recordId, detail }))

export const SEED = {
  users, roles: SYSTEM_ROLES, settings, audit: auditLog, tickets,
  employees, clients, attendance, tasks, visits, expenses, 'beat-planning': beats, campaigns, knowledge, meetings, mom,
  'card-scanner': cards, visitors, forms, 'form-responses': [],
  ...CRM_SEED,
}

// Append the generated solar records to each collection.
for (const [key, rows] of Object.entries(MORE)) SEED[key] = [...(SEED[key] || []), ...rows]

export const ACTIVITY_FEED = [
  { who: 'Vikram Singh', what: 'checked in at Andheri Supermart rooftop', when: '5 min ago' },
  { who: 'Priya Patel', what: 'moved GreenLeaf Pharma to Qualified', when: '18 min ago' },
  { who: 'Rahul Sharma', what: 'submitted an expense of ₹1,840', when: '32 min ago' },
  { who: 'AI Assistant', what: 'generated minutes for "Weekly Installation Stand-up"', when: '1 h ago' },
  { who: 'Amit Verma', what: 'completed a site survey at Thane', when: '1 h ago' },
]

// Trend series for the main dashboard (would come from an aggregate API).
export const WEEKLY_ACTIVITY = [
  { day: 'Mon', visits: 124, orders: 42 }, { day: 'Tue', visits: 138, orders: 51 }, { day: 'Wed', visits: 117, orders: 38 },
  { day: 'Thu', visits: 152, orders: 60 }, { day: 'Fri', visits: 169, orders: 66 }, { day: 'Sat', visits: 98, orders: 31 }, { day: 'Sun', visits: 41, orders: 12 },
]
export const REVENUE_TREND = [
  { month: 'Jul', revenue: 32 }, { month: 'Aug', revenue: 38 }, { month: 'Sep', revenue: 35 },
  { month: 'Oct', revenue: 44 }, { month: 'Nov', revenue: 51 }, { month: 'Dec', revenue: 58 },
]
