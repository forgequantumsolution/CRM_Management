import { Spin } from 'antd'
export default function Spinner({ label = 'Loading…' }) {
  return <div className="flex justify-center py-16"><Spin description={label} size="large" /></div>
}
