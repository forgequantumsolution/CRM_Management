/**
 * Static demo data for the solar-CRM modules (leads, customers, projects, surveys, quotations,
 * channel partners, referrals, installations, warranties, approvals, plants and O&M).
 * Merged into SEED in seed.js.
 */
import { daysFromToday as d } from '../lib/format'

const ago = (h) => new Date(Date.now() - h * 3600e3).toISOString()
const stamp = (rows, hours) => rows.map((r, i) => ({ ...r, createdAt: ago(hours(i)), updatedAt: ago(hours(i) / 2) }))

/* ---------- Leads: MQL / SQL / Junk ---------- */
const leads = stamp([
  ['LD-2001', 'Manoj Kulkarni', 'Residential', 'Website', 'Diwali Rooftop Scheme', 'Pune', 'Maharashtra', '411004', 14200, 'Hot', 'SQL', '', 'Rahul Sharma', 2],
  ['LD-2002', 'Farah Khan', 'Commercial', 'Meta', 'Factory Rooftop Q1', 'Thane', 'Maharashtra', '400601', 185000, 'Hot', 'SQL', '', 'Priya Patel', 5],
  ['LD-2003', 'Imran Shaikh', 'Commercial', 'Channel Partner', 'CP Referral Drive', 'Mumbai', 'Maharashtra', '400053', 96000, 'Warm', 'MQL', '', 'Vikram Singh', 9],
  ['LD-2004', 'Sanjay Joshi', 'Residential', 'Google', 'Google Search Ads', 'Nashik', 'Maharashtra', '422001', 6800, 'Cold', 'MQL', '', 'Neha Gupta', 14],
  ['LD-2005', 'Test Lead', 'Residential', 'WhatsApp', 'Organic', '', '', '', 0, 'Cold', 'Junk', 'Invalid Contact', 'Karan Mehta', 20],
  ['LD-2006', 'Deepak Nair', 'Commercial', 'Referral', 'Customer Referral', 'Navi Mumbai', 'Maharashtra', '400706', 142000, 'Warm', 'SQL', '', 'Anjali Rao', 30],
  ['LD-2007', 'Ganesh Pawar', 'Residential', 'Manual', 'Walk-in', 'Pune', 'Maharashtra', '411030', 9400, 'Warm', 'MQL', '', 'Sneha Iyer', 38],
  ['LD-2008', 'Sunita Rao', 'Commercial', 'Google', 'Google Search Ads', 'Andheri', 'Maharashtra', '400058', 210000, 'Hot', 'MQL', '', 'Amit Verma', 44],
  ['LD-2009', 'Spam Enquiry', 'Residential', 'Website', 'Diwali Rooftop Scheme', '', '', '', 0, 'Cold', 'Junk', 'Duplicate', 'Karan Mehta', 50],
  ['LD-2010', 'Arvind Menon', 'Commercial', 'Bulk Upload', 'Q4 Bulk Import', 'Powai', 'Maharashtra', '400076', 77000, 'Cold', 'MQL', '', 'Priya Patel', 70],
].map(([id, name, segment, source, campaign, city, state, pincode, monthlyBill, temperature, classification, junkReason, assignee, days]) => ({
  id, name, segment, source, campaign, city, state, pincode, monthlyBill, temperature, classification, junkReason, assignee,
  phone: `+91 9${String(800000000 + days * 1234567).slice(0, 9)}`, email: `${name.split(' ')[0].toLowerCase()}@mail.com`,
  nextFollowUp: classification === 'Junk' ? '' : d(days % 4 + 1), notes: classification === 'Junk' ? 'Not a genuine enquiry.' : 'Interested in a rooftop solar quote.',
  consumptionKwh: Math.round(monthlyBill / 8), ageDays: days,
})), (i) => i * 6 + 2)

/* ---------- Customers ---------- */
const customers = stamp([
  ['CU-3001', 'Sunrise Retail Pvt Ltd', 'Commercial', 'Manoj Kulkarni', 'Pune', 'Maharashtra', 'Linked', 'Priya Patel', 'Active'],
  ['CU-3002', 'Kiran Desai (Residence)', 'Residential', 'Kiran Desai', 'Mumbai', 'Maharashtra', 'Linked', 'Rahul Sharma', 'Active'],
  ['CU-3003', 'Orbit Telecom Ltd', 'Commercial', 'Farah Khan', 'Thane', 'Maharashtra', 'Not linked', 'Priya Patel', 'Active'],
  ['CU-3004', 'Andheri Supermart', 'Commercial', 'Suresh Patil', 'Mumbai', 'Maharashtra', 'Linked', 'Vikram Singh', 'Active'],
  ['CU-3005', 'GreenLeaf Pharma', 'Commercial', 'Dr. Sunita Rao', 'Navi Mumbai', 'Maharashtra', 'Linked', 'Anjali Rao', 'Active'],
  ['CU-3006', 'Ganesh Pawar (Residence)', 'Residential', 'Ganesh Pawar', 'Pune', 'Maharashtra', 'Not linked', 'Neha Gupta', 'Inactive'],
].map(([id, name, type, contactPerson, city, state, appAccount, accountOwner, status], i) => ({
  id, name, type, contactPerson, city, state, appAccount, accountOwner, status,
  phone: `+91 98${String(20000000 + i * 3456789).slice(0, 8)}`, email: `${contactPerson.split(' ').pop().toLowerCase()}@example.in`,
  address: `${(i + 3) * 11}, Main Road, ${city}`, pincode: '4' + String(10000 + i * 137).slice(0, 5), gstin: type === 'Commercial' ? `27AB${String(10000 + i * 91)}C1Z${i + 1}` : '',
  projectCount: [2, 1, 1, 1, 1, 1][i], kycVerified: i !== 2,
})), (i) => 30 + i * 20)

/* ---------- Projects (CRM pipeline) ---------- */
const projects = stamp([
  ['PRJ-4001', 'Sunrise Retail Rooftop', 'Sunrise Retail Pvt Ltd', 'Commercial', 'Pune', 120, 1480000, 'Won', 'Priya Patel', 0],
  ['PRJ-4002', 'Kiran Desai Home Rooftop', 'Kiran Desai (Residence)', 'Residential', 'Mumbai', 5, 310000, 'I&C', 'Rahul Sharma', 2],
  ['PRJ-4003', 'Orbit Telecom Factory', 'Orbit Telecom Ltd', 'Commercial', 'Thane', 250, 2950000, 'Proposal', 'Priya Patel', 3],
  ['PRJ-4004', 'Andheri Supermart Roof', 'Andheri Supermart', 'Commercial', 'Mumbai', 90, 1020000, 'Under Discussion', 'Vikram Singh', 4],
  ['PRJ-4005', 'GreenLeaf Pharma Plant', 'GreenLeaf Pharma', 'Commercial', 'Navi Mumbai', 180, 2140000, 'Site Visit', 'Anjali Rao', 6],
  ['PRJ-4006', 'Ganesh Pawar Residence', 'Ganesh Pawar (Residence)', 'Residential', 'Pune', 3, 180000, 'Enquiry', 'Neha Gupta', 7],
  ['PRJ-4007', 'Metro Hardware Warehouse', 'Metro Hardware', 'Commercial', 'Thane', 60, 720000, 'Hold', 'Anjali Rao', 8],
  ['PRJ-4008', 'Shree Mall Rooftop', 'Andheri Supermart', 'Commercial', 'Mumbai', 75, 890000, 'Completed', 'Vikram Singh', 9],
  ['PRJ-4009', 'Apex Electricals Shed', 'Orbit Telecom Ltd', 'Commercial', 'Pune', 40, 510000, 'Lost', 'Sneha Iyer', 10],
].map(([id, name, customer, type, city, capacityKw, value, stage, owner, days]) => ({
  id, name, customer, type, city, capacityKw, value, stage, owner,
  expectedClose: d(10 + days * 3), startDate: stage === 'Enquiry' ? '' : d(-days * 2),
  notes: `${capacityKw} kW ${type.toLowerCase()} project for ${customer}.`,
  lostReason: stage === 'Lost' ? 'Chose competitor' : '', activity: [],
})), (i) => 4 + i * 8)

/* ---------- Site surveys ---------- */
const surveys = stamp([
  ['SRV-5001', 'PRJ-4003', 'Orbit Telecom Factory', 'Thane', 'Metal sheet', 9200, 'Minor', 250, 'Feasible', 'Approved', 'Completed', 'Priya Patel', -2],
  ['SRV-5002', 'PRJ-4004', 'Andheri Supermart Roof', 'Mumbai', 'RCC', 6100, 'None', 90, 'Feasible', 'Pending', 'Completed', 'Vikram Singh', -4],
  ['SRV-5003', 'PRJ-4005', 'GreenLeaf Pharma Plant', 'Navi Mumbai', 'RCC', 15800, 'Moderate', 180, 'Conditionally feasible', 'Pending', 'In Progress', 'Anjali Rao', 0],
  ['SRV-5004', 'PRJ-4006', 'Ganesh Pawar Residence', 'Pune', 'Tin shed', 420, 'Severe', 3, 'Not feasible', 'Not required', 'Completed', 'Neha Gupta', -6],
  ['SRV-5005', 'PRJ-4002', 'Kiran Desai Home Rooftop', 'Mumbai', 'RCC', 520, 'None', 5, 'Feasible', 'Approved', 'Completed', 'Rahul Sharma', -9],
  ['SRV-5006', 'PRJ-4007', 'Metro Hardware Warehouse', 'Thane', 'Metal sheet', 11000, 'Minor', 60, 'Feasible', 'Pending', 'Scheduled', 'Anjali Rao', 3],
].map(([id, project, customer, city, roofType, availableAreaSqft, shadowAnalysis, proposedKw, feasibility, technicalApproval, status, surveyor, offset]) => ({
  id, project, customer, city, roofType, availableAreaSqft, shadowAnalysis, proposedKw, feasibility, technicalApproval, status, surveyor,
  siteAddress: `Plot ${id.slice(-2)}, Industrial Area, ${city}`, avgMonthlyBill: proposedKw * 5200 / 25,
  panelConfig: proposedKw > 50 ? `${Math.round(proposedKw * 1000 / 540)} × 540 Wp bifacial` : `${Math.round(proposedKw * 1000 / 400)} × 400 Wp mono`,
  inverterConfig: proposedKw > 50 ? `${Math.ceil(proposedKw / 50)} × 50 kW string inverter` : `1 × ${proposedKw} kW string inverter`,
  visitDate: d(offset), surveyNotes: 'Roof load and cable route checked. Shadow impact noted on the eastern edge.',
})), (i) => 12 + i * 9)

/* ---------- Quotations ---------- */
const quotationRows = [
  ['QT-6001', 'PRJ-4001', 'Sunrise Retail Pvt Ltd', 'Commercial', 'v2', 'Accepted', 'Priya Patel', 1450000, 30000, 5, 'Mono PERC 540 Wp', 220, 'Sungrow-class string 100kW'],
  ['QT-6002', 'PRJ-4002', 'Kiran Desai (Residence)', 'Residential', 'v1', 'Accepted', 'Rahul Sharma', 290000, 20000, 0, 'Mono PERC 545 Wp', 10, 'String 5kW'],
  ['QT-6003', 'PRJ-4003', 'Orbit Telecom Ltd', 'Commercial', 'v3', 'Sent', 'Priya Patel', 2800000, 150000, 4, 'Bifacial 580 Wp', 480, 'String 125kW ×2'],
  ['QT-6004', 'PRJ-4004', 'Andheri Supermart', 'Commercial', 'v1', 'Pending Approval', 'Vikram Singh', 980000, 40000, 8, 'Mono PERC 540 Wp', 170, 'String 50kW ×2'],
  ['QT-6005', 'PRJ-4005', 'GreenLeaf Pharma', 'Commercial', 'v1', 'Draft', 'Anjali Rao', 2050000, 90000, 0, 'Bifacial 580 Wp', 310, 'String 60kW ×3'],
  ['QT-6006', 'PRJ-4006', 'Ganesh Pawar (Residence)', 'Residential', 'v1', 'Rejected', 'Neha Gupta', 175000, 5000, 0, 'Mono PERC 540 Wp', 6, 'String 3kW'],
  ['QT-6007', 'PRJ-4009', 'Orbit Telecom Ltd', 'Commercial', 'v2', 'Rejected', 'Sneha Iyer', 490000, 10000, 12, 'Mono PERC 540 Wp', 74, 'String 40kW'],
]
const quotations = stamp(quotationRows.map(([id, project, customer, pricingType, version, status, owner, basePrice, installationCharges, discountPct, panelBrand, panelQty, inverterBrand], i) => {
  const gross = basePrice + installationCharges
  const discount = Math.round(gross * discountPct / 100)
  const taxable = gross - discount
  return {
    id, project, customer, pricingType, version, status, owner, basePrice, installationCharges, discountPct, discount,
    gstPct: 18, total: Math.round(taxable * 1.18), panelBrand, panelQty, inverterBrand,
    validUntil: d(20 - i * 2), capacityKw: Math.round(panelQty * 0.54 * 10) / 10,
    sharedWith: status === 'Sent' || status === 'Accepted' ? customer : '',
  }
}), (i) => 20 + i * 11)

/* ---------- Channel partners & MDBs ---------- */
const partners = stamp([
  ['CP-7001', 'Shakti Solar Associates', 'Channel Partner', 'Pune', 'Ajay Deshmukh', 'Signed', 'Verified', 'Active', 'Priya Patel', 46, 6, 1840000, 1220000],
  ['CP-7002', 'GreenPower Distributors', 'Master Distributor', 'Mumbai', 'Ritu Malhotra', 'Signed', 'Verified', 'Active', 'Anjali Rao', 120, 14, 6200000, 4300000],
  ['CP-7003', 'Surya Enterprises', 'Channel Partner', 'Thane', 'Mahesh Gaikwad', 'Pending', 'Pending', 'Inactive', 'Vikram Singh', 12, 1, 240000, 60000],
  ['CP-7004', 'Konkan Renewables', 'Channel Partner', 'Navi Mumbai', 'Pooja Shetty', 'Signed', 'Verified', 'Active', 'Neha Gupta', 31, 3, 720000, 510000],
  ['CP-7005', 'Western Power Solutions', 'Master Distributor', 'Nashik', 'Rakesh Pawar', 'Expired', 'Verified', 'Inactive', 'Sneha Iyer', 58, 4, 1380000, 900000],
].map(([id, name, kind, territory, contactPerson, agreementStatus, kycStatus, status, owner, leadsSubmitted, projectsWon, revenue, paymentsReceived], i) => ({
  id, name, kind, territory, contactPerson, agreementStatus, kycStatus, status, owner, leadsSubmitted, projectsWon, revenue, paymentsReceived,
  phone: `+91 97${String(10000000 + i * 2345678).slice(0, 8)}`, email: `${contactPerson.split(' ')[0].toLowerCase()}@${name.split(' ')[0].toLowerCase()}.in`,
  gstin: `27CP${String(40000 + i * 77)}Z${i + 1}`, partnerLogin: `${name.split(' ')[0].toLowerCase()}@partner.arkannect.in`,
})), (i) => 60 + i * 30)

/* ---------- Referrals ---------- */
const referrals = stamp([
  ['REF-8001', 'Manoj Kulkarni', 'Customer', 'Deepak Nair', 'Apex Electricals', 'Registered', 'Priya Patel', 0],
  ['REF-8002', 'Kiran Desai (Residence)', 'Customer', 'Ravi Kumar', 'Ravi Enterprises', 'Converted to Lead', 'Rahul Sharma', 5000],
  ['REF-8003', 'Shakti Solar Associates', 'Channel Partner', 'Farah Khan', 'Orbit Telecom Ltd', 'Converted to Project', 'Priya Patel', 25000],
  ['REF-8004', 'Anjali Rao', 'Employee', 'Sanjay Joshi', 'Joshi Residence', 'Registered', 'Anjali Rao', 0],
  ['REF-8005', 'Andheri Supermart', 'Customer', 'Mohit Bhatia', 'Bhatia Stores', 'Not Converted', 'Vikram Singh', 0],
].map(([id, referrerName, referrerType, referredName, referredCompany, status, owner, incentive], i) => ({
  id, referrerName, referrerType, referredName, referredCompany, status, owner, incentive,
  incentiveStatus: incentive ? (i === 2 ? 'Paid' : 'Pending') : 'Not applicable',
  referredPhone: `+91 96${String(10000000 + i * 3456789).slice(0, 8)}`, receivedOn: d(-i * 3 - 1),
})), (i) => 10 + i * 14)

/* ---------- Installations & commissioning ---------- */
const installations = stamp([
  ['INS-9001', 'PRJ-4001', 'Sunrise Retail Pvt Ltd', 'Pune', 'Amit Verma', 'Commissioned', 100, 120, 'Pass', 'Vikram Singh'],
  ['INS-9002', 'PRJ-4002', 'Kiran Desai (Residence)', 'Mumbai', 'Amit Verma', 'Inspection Pending', 92, 5, 'Pending', 'Karan Mehta'],
  ['INS-9003', 'PRJ-4008', 'Andheri Supermart', 'Mumbai', 'Vikram Singh', 'Handed Over', 100, 75, 'Pass', 'Vikram Singh'],
  ['INS-9004', 'PRJ-4007', 'Metro Hardware', 'Thane', 'Karan Mehta', 'Delayed', 40, 60, 'Pending', 'Karan Mehta'],
  ['INS-9005', 'PRJ-4005', 'GreenLeaf Pharma', 'Navi Mumbai', 'Amit Verma', 'Installation In Progress', 55, 180, 'Pending', 'Amit Verma'],
  ['INS-9006', 'PRJ-4004', 'Andheri Supermart Roof', 'Mumbai', 'Karan Mehta', 'Material Dispatched', 10, 90, 'Pending', 'Karan Mehta'],
].map(([id, project, customer, city, installer, status, progress, capacityKw, qualityCheck, team], i) => ({
  id, project, customer, city, installer, status, progress, capacityKw, qualityCheck, team: `${team} team`,
  startDate: d(-12 + i * 2), expectedEnd: d(4 + i * 3), panelsInstalled: Math.round(capacityKw * 1000 / 540 * progress / 100),
  inverterSerials: `INV-${(88100 + i * 17).toString(36).toUpperCase()}, INV-${(88200 + i * 19).toString(36).toUpperCase()}`,
  commissionedOn: ['Commissioned', 'Handed Over'].includes(status) ? d(-3 - i) : '',
  handoverDone: status === 'Handed Over', delayReason: status === 'Delayed' ? 'Roof waterproofing pending from client' : '',
})), (i) => 8 + i * 12)

/* ---------- Warranty certificates ---------- */
const warranties = stamp([
  ['WC-9501', 'PRJ-4001', 'Sunrise Retail Pvt Ltd', 'Inverter', 'String 100kW', 'INV-SN-88100-A1, INV-SN-88100-A2', 5, 'Approval Requested', 'Anjali Rao', 'Pending'],
  ['WC-9502', 'PRJ-4001', 'Sunrise Retail Pvt Ltd', 'Solar Panels', 'Mono PERC 540 Wp', 'Lot PNL-2291 (220 panels)', 25, 'Certificate Issued', 'Anjali Rao', 'CERT-2026-1042'],
  ['WC-9503', 'PRJ-4003', 'Orbit Telecom Ltd', 'Inverter', 'String 125kW', 'INV-SN-77310-B4', 5, 'Pending Verification', 'Priya Patel', ''],
  ['WC-9504', 'PRJ-4003', 'Orbit Telecom Ltd', 'Mounting Structure', 'Hot-dip galvanised', 'Batch MS-0912', 10, 'Sent Back', 'Priya Patel', ''],
  ['WC-9505', 'PRJ-4002', 'Kiran Desai (Residence)', 'Battery', 'LFP 10 kWh', 'BAT-LFP-5521', 7, 'Approval Requested', 'Rahul Sharma', 'Pending'],
  ['WC-9506', 'PRJ-4008', 'Andheri Supermart', 'Solar Panels', 'Mono PERC 540 Wp', 'Lot PNL-2188 (140 panels)', 25, 'Certificate Issued', 'Vikram Singh', 'CERT-2026-1017'],
].map(([id, project, customer, productType, productModel, serialNumbers, years, status, requestedBy, certificateNo], i) => ({
  id, project, customer, productType, productModel, serialNumbers, warrantyYears: years, status, requestedBy, certificateNo,
  startDate: d(-30 - i * 5), endDate: d(365 * years - 30 - i * 5), documentsVerified: !['Pending Verification', 'Sent Back'].includes(status),
  remarks: status === 'Sent Back' ? 'Serial numbers missing for two mounting batches. Please re-upload.' : '',
})), (i) => 40 + i * 10)

/* ---------- Approvals center ---------- */
const approvals = stamp([
  ['APR-1101', 'Quotation discount', 'QT-6004', 'Vikram Singh', 980000, 'L2 · Regional Head', 'Pending', 'Discount of 8% above the 5% limit.'],
  ['APR-1102', 'Warranty certificate', 'WC-9501', 'Anjali Rao', 0, 'L1 · Manager', 'Escalated', 'Inverter serials pending verification for 3 days.'],
  ['APR-1103', 'Project stage change', 'PRJ-4003', 'Priya Patel', 2950000, 'L1 · Manager', 'Pending', 'Move to Under Discussion after the site visit.'],
  ['APR-1104', 'Purchase request', 'PO-3380', 'Amit Verma', 185000, 'L3 · Management', 'Pending', 'Structures for GreenLeaf Pharma installation.'],
  ['APR-1105', 'Special commercial approval', 'PRJ-4004', 'Vikram Singh', 1020000, 'L3 · Management', 'Approved', 'Extended 60-day payment terms.'],
  ['APR-1106', 'Payment approval', 'INV-5520', 'Karan Mehta', 96000, 'L2 · Regional Head', 'Approved', 'Advance payment for installation crew.'],
  ['APR-1107', 'Quotation discount', 'QT-6007', 'Sneha Iyer', 490000, 'L2 · Regional Head', 'Rejected', 'Discount beyond the approved slab.'],
].map(([id, type, reference, requestedBy, amount, level, status, remarks], i) => ({
  id, type, reference, requestedBy, amount, level, status, remarks,
  requestedOn: d(-i - 1), decidedBy: status === 'Pending' || status === 'Escalated' ? '' : 'Anjali Rao', daysPending: status === 'Pending' || status === 'Escalated' ? i + 1 : 0,
})), (i) => 4 + i * 7)

/* ---------- Solar plants (monitoring) ---------- */
const plants = stamp([
  ['PLT-1201', 'Sunrise Retail Rooftop', 'Sunrise Retail Pvt Ltd', 'Pune', 120, 'Monitoring Provider A', 'Healthy', 'Synced', 612, 15820, 412000, 88],
  ['PLT-1202', 'Kiran Desai Home', 'Kiran Desai (Residence)', 'Mumbai', 5, 'Monitoring Provider B', 'Healthy', 'Synced', 22, 540, 9800, 92],
  ['PLT-1203', 'Andheri Supermart Roof', 'Andheri Supermart', 'Mumbai', 90, 'Monitoring Provider A', 'Warning', 'Synced', 240, 6100, 118000, 71],
  ['PLT-1204', 'Shree Mall Rooftop', 'Andheri Supermart', 'Mumbai', 75, 'Monitoring Provider C', 'Critical', 'Failed', 0, 0, 74000, 0],
  ['PLT-1205', 'Ganesh Pawar Home', 'Ganesh Pawar (Residence)', 'Pune', 3, 'Monitoring Provider B', 'Offline', 'Failed', 0, 210, 1800, 0],
  ['PLT-1206', 'Apex Electricals Shed', 'Orbit Telecom Ltd', 'Pune', 40, 'Monitoring Provider C', 'Healthy', 'Syncing', 170, 4300, 61000, 86],
].map(([id, name, customer, city, capacityKw, provider, healthStatus, syncStatus, todayKwh, monthKwh, lifetimeKwh, performancePct], i) => ({
  id, name, customer, city, capacityKw, provider, healthStatus, syncStatus, todayKwh, monthKwh, lifetimeKwh, performancePct,
  inverterSerial: `INV-SN-${88100 + i * 11}`, alerts: healthStatus === 'Healthy' ? '' : healthStatus === 'Offline' ? 'No data for 3 days' : 'Low generation vs. forecast',
  lastSync: ago(healthStatus === 'Offline' ? 72 : i * 2 + 1),
})), (i) => i * 2)

/* ---------- O&M requests & AMC schedule ---------- */
const om = stamp([
  ['OM-1301', 'Corrective Maintenance', 'Sunrise Retail Pvt Ltd', 'PLT-1201', 'Pune', 'Amit Verma', 0, 'In Progress', 'One-time', 'Inverter fan replacement'],
  ['OM-1302', 'Preventive Maintenance', 'Andheri Supermart', 'PLT-1203', 'Mumbai', 'Vikram Singh', 1, 'Scheduled', 'Quarterly', 'Panel cleaning and IV curve check'],
  ['OM-1303', 'Cleaning', 'Kiran Desai (Residence)', 'PLT-1202', 'Mumbai', 'Karan Mehta', 2, 'Scheduled', 'Monthly', 'Dry cleaning'],
  ['OM-1304', 'Corrective Maintenance', 'Shree Mall Rooftop', 'PLT-1204', 'Mumbai', 'Amit Verma', -1, 'Overdue', 'One-time', 'String fault, communication card replacement'],
  ['OM-1305', 'Inspection', 'Ganesh Pawar (Residence)', 'PLT-1205', 'Pune', 'Neha Gupta', 3, 'Requested', 'One-time', 'Plant offline for 3 days'],
  ['OM-1306', 'AMC Visit', 'Orbit Telecom Ltd', 'PLT-1206', 'Pune', 'Sneha Iyer', 4, 'Scheduled', 'Half-yearly', 'Half-yearly AMC health check'],
  ['OM-1307', 'Preventive Maintenance', 'Sunrise Retail Pvt Ltd', 'PLT-1201', 'Pune', 'Rahul Sharma', -4, 'Completed', 'Quarterly', 'Quarterly service completed'],
  ['OM-1308', 'Cleaning', 'Andheri Supermart', 'PLT-1203', 'Mumbai', 'Vikram Singh', 6, 'Rescheduled', 'Monthly', 'Moved from last week, client request'],
].map(([id, type, customer, plant, city, technician, offset, status, frequency, notes], i) => ({
  id, type, customer, plant, city, technician, status, frequency, notes,
  scheduledDate: d(offset), scheduledTime: ['09:30', '11:00', '10:00', '14:00', '12:00', '15:30', '09:00', '13:00'][i],
  spareParts: type === 'Corrective Maintenance' ? '1 × cooling fan, 1 × comm. card' : '',
  rescheduledFrom: status === 'Rescheduled' ? d(offset - 7) : '', cancelReason: '',
})), (i) => 3 + i * 5)

export const CRM_SEED = {
  leads, customers, projects, surveys, quotations, partners, referrals, installations, warranties, approvals, plants, om,
}
