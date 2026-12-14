'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'
import { dateKey, type Note, type NoteTag } from '@/lib/calendar'
import { addNote, deleteNote, setNoteDone } from '@/app/actions/notes'
import { signOut } from '@/lib/auth-client'
import { MonthHeader } from './month-header'
import { CalendarGrid } from './calendar-grid'
import { NotesPanel } from './notes-panel'

type Props = {
  userName: string
  initialNotes: Record<string, Note[]>
}

export function FarmCalendar({ userName, initialNotes }: Props) {
  const router = useRouter()
  const [month, setMonth] = useState(0)
  const [selectedDay, setSelectedDay] = useState(1)
  const [notes, setNotes] = useState<Record<string, Note[]>>(initialNotes)
  const [error, setError] = useState<string | null>(null)
  const pendingIds = useRef(new Set<number>())

  const selectedKey = dateKey(month, selectedDay)

  function goToMonth(next: number) {
    if (next < 0 || next > 11) return
    setMonth(next)
    setSelectedDay(1)
  }

  function updateDay(key: string, updater: (list: Note[]) => Note[]) {
    setNotes((prev) => ({ ...prev, [key]: updater(prev[key] ?? []) }))
  }

  async function handleAdd(text: string, tag: NoteTag) {
    const key = selectedKey
    setError(null)
    try {
      const saved = await addNote({ date: key, text, tag })
      updateDay(key, (list) => [...list, saved])
      return true
    } catch {
      setError("Couldn't save that note. Please try again.")
      return false
    }
  }

  async function handleToggle(id: number) {
    const key = selectedKey
    const note = notes[key]?.find((n) => n.id === id)
    if (!note || pendingIds.current.has(id)) return
    const target = !note.done
    const setDone = (done: boolean) => (list: Note[]) =>
      list.map((n) => (n.id === id ? { ...n, done } : n))
    pendingIds.current.add(id)
    setError(null)
    updateDay(key, setDone(target))
    try {
      await setNoteDone(id, target)
    } catch {
      updateDay(key, setDone(!target))
      setError("Couldn't update that note. Please try again.")
    } finally {
      pendingIds.current.delete(id)
    }
  }

  async function handleDelete(id: number) {
    const key = selectedKey
    const list = notes[key] ?? []
    const index = list.findIndex((n) => n.id === id)
    if (index === -1) return
    const removed = list[index]
    setError(null)
    updateDay(key, (l) => l.filter((n) => n.id !== id))
    try {
      await deleteNote(id)
    } catch {
      updateDay(key, (l) => {
        const restored = [...l]
        restored.splice(index, 0, removed)
        return restored
      })
      setError("Couldn't delete that note. Please try again.")
    }
  }

  async function handleSignOut() {
    await signOut()
    router.push('/sign-in')
    router.refresh()
  }

  return (
    <main className="wood-grain min-h-dvh px-3 py-6 md:px-8 md:py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <div className="flex items-center justify-end gap-3">
          <p className="font-pixel text-sm text-parchment">
            Farmer {userName}
          </p>
          <button
            type="button"
            onClick={handleSignOut}
            className="pixel-btn font-pixel flex items-center gap-1.5 bg-parchment-dark px-2.5 py-1 text-sm text-ink transition-transform hover:-translate-y-0.5"
          >
            <LogOut className="size-4" aria-hidden="true" />
            Sign out
          </button>
        </div>

        <MonthHeader month={month} onSelectMonth={goToMonth} />

        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <CalendarGrid
            month={month}
            selectedDay={selectedDay}
            notes={notes}
            onSelectDay={setSelectedDay}
          />
          <NotesPanel
            month={month}
            day={selectedDay}
            notes={notes[selectedKey] ?? []}
            error={error}
            onAdd={handleAdd}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        </div>
      </div>
    </main>
  )
}
