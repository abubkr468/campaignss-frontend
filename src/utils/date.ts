/**
 * Date utility functions for timezone alignment and date range handling
 */

export function alignTimezones(
  dates: string[],
  _targetTimezone: string = 'UTC'
): string[] {
  // TODO: Implement timezone alignment
  return dates
}

export function formatDateRange(start: string, end: string): string {
  const startDate = new Date(start)
  const endDate = new Date(end)
  return `${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}`
}

export function getDefaultDateRange(days: number = 30): { start: string; end: string } {
  const end = new Date()
  const start = new Date()
  start.setDate(start.getDate() - days)
  
  return {
    start: start.toISOString().split('T')[0],
    end: end.toISOString().split('T')[0],
  }
}

