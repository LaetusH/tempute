import type { H3Event } from 'h3'
import { query } from './db'
import { getCurrentUser } from './auth'

// Returns the activity id from the route, but only if it belongs to the logged-in user.
// Other users' activities answer 404, so their ids cannot be probed.
export async function requireOwnActivityId(event: H3Event): Promise<number> {
  const user = await getCurrentUser(event)
  if (!user) throw createError({ statusCode: 401, message: 'Unauthorized' })

  const activityId = Number(event.context.params?.id)
  if (!Number.isInteger(activityId)) throw createError({ statusCode: 400, message: 'Invalid activity ID' })

  const rows: any = await query('SELECT id FROM activities WHERE id = ? AND user_id = ?', [activityId, user.id])
  if (!rows[0]) throw createError({ statusCode: 404, message: 'Activity not found' })

  return activityId
}
