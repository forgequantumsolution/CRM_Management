/**
 * Cross-module automation that runs after a record is saved (would live on the backend later).
 * Keeps modules connected: a scanned card can become a lead, a won visit updates the client, and so on.
 */
import { api } from './api'

export async function afterSave(slug, rec, { isNew }) {
  const notes = []
  try {
  if (slug === 'card-scanner' && isNew && rec.saveAs === 'Lead') {
    await api.create('clients', {
      type: 'Lead', company: rec.company, contact: rec.name, designation: rec.designation, phone: rec.phone, email: rec.email,
      website: rec.website, address: rec.address, stage: 'New', source: 'Card Scan', owner: rec.scannedBy, notes: rec.notes,
    })
    notes.push(`Lead created for ${rec.company}`)
  }
  if (slug === 'visits' && rec.convertToLead) {
    const client = api.findBy('clients', 'company', rec.client)
    if (client && rec.outcome === 'Closed Won' && client.stage !== 'Won') {
      await api.update('clients', client.id, { stage: 'Won', type: 'Customer', probability: 100 }, `Won via visit ${rec.id}`)
      notes.push(`${rec.client} marked as Won`)
    }
  }
  } catch (e) {
    notes.push(`follow-up skipped: ${e.message}`)
  }
  return notes
}
