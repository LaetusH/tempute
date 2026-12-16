import { query } from '~/server/utils/db'
import { requireOwnActivityId } from '~/server/utils/activity'

export default defineEventHandler(async (event) => {
    const activityId = await requireOwnActivityId(event)

    const starts = await query(
        'SELECT stamp FROM startTimestamps WHERE activity = ? ORDER BY stamp ASC',
        [activityId]
    )
    const stops = await query(
        'SELECT stamp FROM stopTimestamps WHERE activity = ? ORDER BY stamp ASC',
        [activityId]
    )

    let total = 0
    const length = Math.min(starts.length, stops.length)

    for (let i = 0; i < length; i++) {
        total += new Date(stops[i].stamp).getTime() - new Date(starts[i].stamp).getTime()
    }

    let running = false
    let lastStart: string | null = null
    let lastStop: string | null = null

    if (starts.length > stops.length) {
        running = true
        lastStart = starts[starts.length - 1].stamp
    } else if (stops.length > 0) {
        lastStop = stops[stops.length - 1].stamp
    }

    return { elapsedMs: total, running, lastStart, lastStop, serverNow: new Date().toISOString() }
})