export const YEAR = 2027

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
]

export const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const WEEKDAY_NAMES = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
]

export type Season = 'spring' | 'summer' | 'fall' | 'winter'

export const SEASON_META: Record<
  Season,
  { label: string; image: string; tagline: string }
> = {
  spring: {
    label: 'Spring',
    image: '/seasons/spring.png',
    tagline: 'Blossoms, parsnips, and fresh starts.',
  },
  summer: {
    label: 'Summer',
    image: '/seasons/summer.png',
    tagline: 'Long days, blueberries, and beach trips.',
  },
  fall: {
    label: 'Fall',
    image: '/seasons/fall.png',
    tagline: 'Pumpkins, cranberries, and cozy evenings.',
  },
  winter: {
    label: 'Winter',
    image: '/seasons/winter.png',
    tagline: 'Snowfall, warm cocoa, and the Winter Star.',
  },
}

export function seasonForMonth(month: number): Season {
  if (month >= 2 && month <= 4) return 'spring'
  if (month >= 5 && month <= 7) return 'summer'
  if (month >= 8 && month <= 10) return 'fall'
  return 'winter'
}

/** Holidays for 2027, keyed by `MM-DD`. */
const HOLIDAYS: Record<string, string> = {
  '01-01': "New Year's Day",
  '01-18': 'Martin Luther King Jr. Day',
  '02-14': "Valentine's Day",
  '02-15': "Presidents' Day",
  '03-17': "St. Patrick's Day",
  '03-28': 'Easter',
  '04-22': 'Earth Day',
  '05-09': "Mother's Day",
  '05-31': 'Memorial Day',
  '06-20': "Father's Day",
  '07-04': 'Independence Day',
  '09-06': 'Labor Day',
  '10-31': 'Halloween',
  '11-11': "Veterans Day",
  '11-25': 'Thanksgiving',
  '12-24': 'Christmas Eve',
  '12-25': 'Christmas Day',
  '12-31': "New Year's Eve",
}

const pad = (n: number) => String(n).padStart(2, '0')

/** ISO date key, e.g. `2027-03-17`. `month` is 0-indexed. */
export function dateKey(month: number, day: number) {
  return `${YEAR}-${pad(month + 1)}-${pad(day)}`
}

export function holidayFor(month: number, day: number) {
  return HOLIDAYS[`${pad(month + 1)}-${pad(day)}`]
}

export function daysInMonth(month: number) {
  return new Date(YEAR, month + 1, 0).getDate()
}

/** Number of blank cells before day 1 in a Monday-first grid. */
export function leadingBlanks(month: number) {
  return (new Date(YEAR, month, 1).getDay() + 6) % 7
}

export function weekdayName(month: number, day: number) {
  return WEEKDAY_NAMES[new Date(YEAR, month, day).getDay()]
}

export type NoteTag = 'chore' | 'crop' | 'gift' | 'event'

export const NOTE_TAGS: { value: NoteTag; label: string }[] = [
  { value: 'chore', label: 'Chore' },
  { value: 'crop', label: 'Garden' },
  { value: 'gift', label: 'Gift' },
  { value: 'event', label: 'Event' },
]

export type Note = {
  id: string
  text: string
  tag: NoteTag
  done: boolean
}
