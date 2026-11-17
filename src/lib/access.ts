import type { Access, FieldAccess } from 'payload'

export const isAdmin: Access = ({ req: { user } }) => user?.role === 'admin'
export const isEditor: Access = ({ req: { user } }) => Boolean(user)
export const adminField: FieldAccess = ({ req: { user } }) => user?.role === 'admin'
export const publishedOrEditor: Access = ({ req: { user } }) => user ? true : { _status: { equals: 'published' } }
export const adminOrSelf: Access = ({ req: { user } }) => user?.role === 'admin' ? true : user ? { id: { equals: user.id } } : false
