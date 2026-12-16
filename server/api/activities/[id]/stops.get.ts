import { query } from '~/server/utils/db'
import { requireOwnActivityId } from '~/server/utils/activity'

export default defineEventHandler(async (event) => {
    const activityId = await requireOwnActivityId(event)

    const rows: any = await query(
        'SELECT id, stamp FROM stopTimestamps WHERE activity = ? ORDER BY stamp DESC', 
        [activityId]
    )
    
    return rows
})