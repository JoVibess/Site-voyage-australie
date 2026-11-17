import type { CollectionConfig } from 'payload'
import { adminField, adminOrSelf, isAdmin } from '../lib/access'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utilisateur', plural: 'Utilisateurs' },
  auth: { maxLoginAttempts: 5, lockTime: 600000 },
  admin: { useAsTitle: 'name' },
  access: { create: isAdmin, read: adminOrSelf, update: adminOrSelf, delete: isAdmin },
  fields: [
    { name: 'name', label: 'Nom', type: 'text', required: true },
    { name: 'role', label: 'Rôle', type: 'select', required: true, defaultValue: 'editor', saveToJWT: true, admin: { condition: (_data, _siblingData, { user }) => user?.role === 'admin' }, access: { create: adminField, update: adminField }, options: [{ label: 'Administrateur', value: 'admin' }, { label: 'Rédacteur', value: 'editor' }] },
  ],
  hooks: {
    beforeChange: [async ({ data, operation, req }) => {
      // Payload allows first-user registration even with restricted create access.
      if (operation === 'create' && !req.user) {
        const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true, req })
        if (totalDocs !== 0) throw new Error('La création de comptes est réservée à un administrateur.')
        return { ...data, role: 'admin' }
      }
      return data
    }],
  },
}
