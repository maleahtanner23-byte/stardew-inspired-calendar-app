import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { getYearNotes } from '@/app/actions/notes'
import { FarmCalendar } from '@/components/farm-calendar'
import type { Note } from '@/lib/calendar'

export default async function Page() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/sign-in')

  const rows = await getYearNotes()
  const byDate: Record<string, Note[]> = {}
  for (const { date, ...note } of rows) {
    ;(byDate[date] ??= []).push(note)
  }

  return (
    <FarmCalendar userName={session.user.name} initialNotes={byDate} />
  )
}
