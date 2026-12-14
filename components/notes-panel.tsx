'use client'

import { useState, type FormEvent } from 'react'
import { Check, Plus, Star, Trash2 } from 'lucide-react'
import {
  MONTHS,
  NOTE_TAGS,
  YEAR,
  holidayFor,
  weekdayName,
  type Note,
  type NoteTag,
} from '@/lib/calendar'
import { cn } from '@/lib/utils'

type Props = {
  month: number
  day: number
  notes: Note[]
  error: string | null
  onAdd: (text: string, tag: NoteTag) => Promise<boolean>
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

const TAG_STYLES: Record<NoteTag, string> = {
  chore: 'bg-wood text-parchment',
  crop: 'bg-leaf text-parchment',
  gift: 'bg-gold text-ink',
  event: 'bg-ink text-parchment',
}

export function NotesPanel({
  month,
  day,
  notes,
  error,
  onAdd,
  onToggle,
  onDelete,
}: Props) {
  const [text, setText] = useState('')
  const [tag, setTag] = useState<NoteTag>('chore')
  const [saving, setSaving] = useState(false)
  const holiday = holidayFor(month, day)
  const doneCount = notes.filter((n) => n.done).length

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed || saving) return
    setSaving(true)
    const ok = await onAdd(trimmed.slice(0, 200), tag)
    setSaving(false)
    if (ok) setText('')
  }

  return (
    <aside
      aria-labelledby="notes-heading"
      className="pixel-frame flex flex-col gap-4 bg-card p-5 md:p-6"
    >
      <div className="flex flex-col gap-1 border-b-4 border-dashed border-wood/40 pb-4">
        <p className="font-pixel text-sm uppercase tracking-widest text-muted-foreground">
          {weekdayName(month, day)} &middot; {YEAR}
        </p>
        <h2 id="notes-heading" className="font-pixel text-3xl leading-none">
          {MONTHS[month]} {day}
        </h2>
        {holiday && (
          <p className="mt-2 flex items-center gap-2 bg-leaf px-2 py-1 text-sm font-semibold text-parchment">
            <Star className="size-4 fill-gold text-gold" aria-hidden="true" />
            {holiday}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between">
        <h3 className="font-pixel text-xl">Journal</h3>
        {notes.length > 0 && (
          <span className="text-sm text-muted-foreground">
            {doneCount}/{notes.length} done
          </span>
        )}
      </div>

      {notes.length === 0 ? (
        <p className="pixel-inset bg-parchment-dark/50 px-4 py-6 text-center leading-relaxed text-muted-foreground">
          Nothing planned yet. Jot down crops to water, gifts to give, or
          friends to visit.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {notes.map((note) => (
            <li
              key={note.id}
              className="pixel-inset flex items-start gap-3 bg-parchment p-2.5 animate-in fade-in slide-in-from-left-2 duration-200"
            >
              <button
                type="button"
                onClick={() => onToggle(note.id)}
                aria-label={note.done ? `Mark "${note.text}" as not done` : `Mark "${note.text}" as done`}
                aria-pressed={note.done}
                className={cn(
                  'pixel-btn mt-0.5 grid size-6 shrink-0 place-items-center',
                  note.done ? 'bg-leaf text-parchment' : 'bg-parchment',
                )}
              >
                {note.done && <Check className="size-4" strokeWidth={4} />}
              </button>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p
                  className={cn(
                    'break-words leading-snug',
                    note.done && 'text-muted-foreground line-through',
                  )}
                >
                  {note.text}
                </p>
                <span
                  className={cn(
                    'font-pixel w-fit px-1.5 text-xs uppercase leading-5',
                    TAG_STYLES[note.tag],
                  )}
                >
                  {note.tag}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onDelete(note.id)}
                aria-label={`Delete "${note.text}"`}
                className="grid size-8 shrink-0 place-items-center text-muted-foreground transition-colors hover:text-destructive"
              >
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <form
        onSubmit={handleSubmit}
        className="mt-auto flex flex-col gap-3 border-t-4 border-dashed border-wood/40 pt-4"
      >
        <label htmlFor="note-text" className="font-pixel text-lg">
          New note
        </label>
        <textarea
          id="note-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing || e.keyCode === 229) return
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              e.currentTarget.form?.requestSubmit()
            }
          }}
          maxLength={200}
          rows={2}
          placeholder="Water the cauliflower..."
          className="pixel-inset resize-none bg-parchment px-3 py-2 leading-relaxed placeholder:text-muted-foreground/70 focus:outline-none focus-visible:ring-4 focus-visible:ring-ring"
        />
        <fieldset className="flex flex-col gap-2">
          <legend className="sr-only">Note type</legend>
          <div className="flex flex-wrap gap-2">
            {NOTE_TAGS.map((t) => (
              <label
                key={t.value}
                className={cn(
                  'pixel-btn font-pixel cursor-pointer px-2.5 py-1 text-sm transition-transform has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-ring',
                  tag === t.value
                    ? TAG_STYLES[t.value]
                    : 'bg-parchment-dark text-ink hover:-translate-y-0.5',
                )}
              >
                <input
                  type="radio"
                  name="note-tag"
                  value={t.value}
                  checked={tag === t.value}
                  onChange={() => setTag(t.value)}
                  className="sr-only"
                />
                {t.label}
              </label>
            ))}
          </div>
        </fieldset>
        {error && (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={!text.trim() || saving}
          className="pixel-btn font-pixel flex items-center justify-center gap-2 bg-leaf py-2 text-lg text-parchment transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          <Plus className="size-5" strokeWidth={3} />
          {saving ? 'Saving...' : 'Add to journal'}
        </button>
      </form>
    </aside>
  )
}
