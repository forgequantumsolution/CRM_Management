import { Link } from 'react-router-dom'
import { Button } from '../components/ui'

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-ink-900 px-6 text-center">
      <div>
        <p className="gold-text font-display text-8xl font-bold">404</p>
        <p className="mt-4 text-neutral-400">This page doesn’t exist.</p>
        <Button as={Link} to="/" className="mt-8">Go home</Button>
      </div>
    </div>
  )
}
