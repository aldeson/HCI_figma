import { getPayload } from 'payload'
import config from '../src/payload.config'
import seed from './menu-seed.json' with { type: 'json' }

const payload = await getPayload({ config })
const existing = await payload.count({ collection: 'menu-items', overrideAccess: true })

if (existing.totalDocs > 0) {
  console.log(`Menu already has ${existing.totalDocs} items - skipping seed.`)
} else {
  for (const doc of seed.documents) {
    await payload.create({ collection: 'menu-items', overrideAccess: true, data: doc.data as never })
  }
  console.log(`Seeded ${seed.documents.length} menu items.`)
}
process.exit(0)
