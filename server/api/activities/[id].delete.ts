import { query } from '~/server/utils/db'
import { requireOwnActivityId } from '~/server/utils/activity'

export default defineEventHandler(async (event) => {
	const activityId = await requireOwnActivityId(event)

	const result = await query(
		'DELETE FROM activities WHERE id = ?',
		[activityId]
	)

	return {}
})
