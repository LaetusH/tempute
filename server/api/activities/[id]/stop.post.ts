import { query } from '~/server/utils/db'
import { requireOwnActivityId } from '~/server/utils/activity'

export default defineEventHandler(async (event) => {
    const activityId = await requireOwnActivityId(event)

    const result = await query(
        'INSERT INTO stopTimestamps (activity) VALUES (?)',
        [activityId]
    )

    return { id: result.insertId.toString(), stamp: new Date().toISOString() }
})