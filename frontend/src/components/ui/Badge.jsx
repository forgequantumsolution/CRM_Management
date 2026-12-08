import { Tag } from 'antd'

// Brand tones -> antd Tag colours.
const TONES = { green: 'success', gold: 'gold', red: 'error', gray: 'default', blue: 'processing', dark: '#0a0a0a' }

// Known status strings -> tone. Extend as new statuses appear.
export const STATUS_TONE = {
  'On Field': 'green', 'In Meeting': 'gold', Idle: 'gray', Offline: 'red',
  Pending: 'gold', Approved: 'green', Rejected: 'red', Reimbursed: 'blue',
  New: 'blue', Qualified: 'gold', Proposal: 'gold', Negotiation: 'dark', Won: 'green', Lost: 'red',
  High: 'red', Medium: 'gold', Low: 'gray', 'To Do': 'gray', 'In Progress': 'gold', Done: 'green',
  Present: 'green', Late: 'gold', Absent: 'red', 'On Leave': 'blue',
  Active: 'green', Draft: 'gray', Scheduled: 'blue', Completed: 'green', Planned: 'blue', Paused: 'gray', 'On Hold': 'gray',
  'Half Day': 'gold', Interested: 'blue', 'Order Placed': 'green', 'Follow-up Needed': 'gold', 'Not Interested': 'red', 'Closed Won': 'green',
  Expected: 'blue', 'Checked In': 'green', 'Checked Out': 'gray', Cancelled: 'red', Lead: 'gold', Customer: 'green', Contact: 'gray', Inactive: 'red',
  PDF: 'red', Slides: 'gold', Doc: 'blue', Video: 'dark', Link: 'gray',
  'Pending Approval': 'gold', Assigned: 'blue', Resolved: 'dark', Reopened: 'red', Verified: 'green', Closed: 'green', Critical: 'red',
}

export default function Badge({ tone = 'gray', dot = false, className, children }) {
  return (
    <Tag color={TONES[tone]} variant="filled" className={className} style={{ marginInlineEnd: 0, borderRadius: 999, fontWeight: 500 }}>
      {dot && <span className="mr-1.5 inline-block size-1.5 rounded-full bg-current align-middle" />}{children}
    </Tag>
  )
}

export const StatusBadge = ({ value, dot }) => <Badge tone={STATUS_TONE[value] || 'gray'} dot={dot}>{value}</Badge>
