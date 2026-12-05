/**
 * Reusable teaching components for the revised chapters (see AUTHORING_GUIDE.md §10):
 * ProblemFrame, TrackGuide, TrackTag, Predict, CheckUnderstanding, MasteryExercise, LabCard, References.
 */
import { useState, type ReactNode } from 'react'

export type Track = 'understand' | 'derive' | 'practice'

const TRACK: Record<Track, { label: string; blurb: string; cls: string }> = {
  understand: { label: 'Understand', blurb: 'intuition, prediction, pictures', cls: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200' },
  derive: { label: 'Derive', blurb: 'definitions, assumptions, proofs', cls: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-200' },
  practice: { label: 'Practice', blurb: 'computation, data, diagnostics, decisions', cls: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200' },
}

/** Small label placed right under an <h2> to say which track a section serves (kept out of the h2 so the ToC stays clean). */
export function TrackTag({ tracks }: { tracks: Track[] }) {
  return (
    <div className="flex flex-wrap gap-1.5 -mt-2 mb-3" aria-label="Tracks for this section">
      {tracks.map(t => (
        <span key={t} className={`text-xs font-medium px-2 py-0.5 rounded-full ${TRACK[t].cls}`}>{TRACK[t].label}</span>
      ))}
    </div>
  )
}

/** Explains the three tracks once per chapter. */
export function TrackGuide() {
  return (
    <div className="my-4 rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-sm">
      <p className="font-semibold text-gray-800 dark:text-gray-100 mb-2">Three ways through this chapter</p>
      <ul className="space-y-1.5">
        {(Object.keys(TRACK) as Track[]).map(t => (
          <li key={t} className="flex items-start gap-2">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${TRACK[t].cls}`}>{TRACK[t].label}</span>
            <span className="text-gray-600 dark:text-gray-300">{TRACK[t].blurb}</span>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-gray-500 dark:text-gray-400">
        Sections are tagged. A first read can follow Understand + Practice; come back for Derive. Nothing is removed from any track.
      </p>
    </div>
  )
}

/** The statistical question behind the chapter: population, data, estimand, decision. */
export function ProblemFrame({ question, population, data, estimand, decision }: {
  question: ReactNode; population: ReactNode; data: ReactNode; estimand: ReactNode; decision: ReactNode
}) {
  const rows: [string, ReactNode][] = [['Population', population], ['Data', data], ['Estimand', estimand], ['Decision', decision]]
  return (
    <div className="my-4 rounded-lg border-l-4 border-slate-500 bg-slate-50 dark:bg-slate-800/50 p-4">
      <p className="font-semibold text-slate-800 dark:text-slate-100 mb-2">The problem: {question}</p>
      <dl className="grid grid-cols-[auto,1fr] gap-x-3 gap-y-1 text-sm">
        {rows.map(([k, v]) => (
          <div key={k} className="contents">
            <dt className="font-medium text-slate-600 dark:text-slate-300">{k}</dt>
            <dd className="text-slate-700 dark:text-slate-200">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function RevealButton({ open, onClick, children }: { open: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button onClick={onClick} aria-expanded={open}
      className="mt-2 text-sm font-medium px-3 py-1 rounded-md border border-current opacity-90 hover:opacity-100">
      {open ? 'Hide' : children}
    </button>
  )
}

/** Ask the reader to commit to a prediction before the material answers it. */
export function Predict({ prompt, children }: { prompt: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="my-4 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-300 dark:border-yellow-700 p-4 text-yellow-900 dark:text-yellow-100">
      <p className="font-semibold mb-1">Predict before you read on</p>
      <div className="text-sm">{prompt}</div>
      <p className="text-xs mt-1 opacity-80">Write your guess down (even a rough one) — then check it.</p>
      <RevealButton open={open} onClick={() => setOpen(o => !o)}>Check my prediction</RevealButton>
      {open && <div className="mt-2 text-sm border-t border-yellow-300 dark:border-yellow-700 pt-2">{children}</div>}
    </div>
  )
}

/** A short self-check between sections. */
export function CheckUnderstanding({ question, children }: { question: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="my-4 rounded-lg bg-gray-50 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 p-4 text-gray-800 dark:text-gray-100">
      <p className="font-semibold text-sm mb-1">Quick check</p>
      <div className="text-sm">{question}</div>
      <RevealButton open={open} onClick={() => setOpen(o => !o)}>Show answer</RevealButton>
      {open && <div className="mt-2 text-sm text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700 pt-2">{children}</div>}
    </div>
  )
}

export type Mastery = 'conceptual' | 'mathematical' | 'computational' | 'judgment'
const MASTERY: Record<Mastery, string> = {
  conceptual: 'Conceptual — explain without equations',
  mathematical: 'Mathematical — derive or justify',
  computational: 'Computational — implement and validate',
  judgment: 'Judgment — diagnose, choose, communicate',
}

/** An open exercise with an optional hint and a hidden model solution. */
export function MasteryExercise({ kind, title, children, hint, solution }: {
  kind: Mastery; title: string; children: ReactNode; hint?: ReactNode; solution: ReactNode
}) {
  const [showHint, setShowHint] = useState(false)
  const [showSol, setShowSol] = useState(false)
  return (
    <div className="my-4 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
      <p className="text-xs uppercase tracking-wide text-gray-500 dark:text-gray-400">{MASTERY[kind]}</p>
      <p className="font-semibold text-gray-800 dark:text-gray-100 mb-1">{title}</p>
      <div className="text-sm text-gray-700 dark:text-gray-300 space-y-2">{children}</div>
      <div className="flex gap-2">
        {hint && <RevealButton open={showHint} onClick={() => setShowHint(h => !h)}>Hint</RevealButton>}
        <RevealButton open={showSol} onClick={() => setShowSol(s => !s)}>Model solution</RevealButton>
      </div>
      {showHint && hint && <div className="mt-2 text-sm text-gray-600 dark:text-gray-400 italic">{hint}</div>}
      {showSol && <div className="mt-2 text-sm text-gray-700 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700 pt-2 space-y-2">{solution}</div>}
    </div>
  )
}

/** Link card to a reproducible lab notebook in the repository. */
export function LabCard({ title, href, minutes, summary, objectives }: {
  title: string; href: string; minutes: string; summary: ReactNode; objectives: string[]
}) {
  return (
    <div className="my-6 rounded-lg border-2 border-emerald-400 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-900/20 p-4">
      <p className="text-xs uppercase tracking-wide text-emerald-700 dark:text-emerald-300">Practice lab · about {minutes} · Python</p>
      <p className="font-semibold text-emerald-900 dark:text-emerald-100 text-lg">{title}</p>
      <div className="text-sm text-emerald-800 dark:text-emerald-200 mt-1">{summary}</div>
      <ul className="list-disc list-inside text-sm text-emerald-800 dark:text-emerald-200 mt-2">
        {objectives.map(o => <li key={o}>{o}</li>)}
      </ul>
      <a href={href} target="_blank" rel="noreferrer"
        className="inline-block mt-3 px-3 py-1.5 rounded-md bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-700">
        Open the lab on GitHub ↗
      </a>
    </div>
  )
}

/** Reference list with DOIs. Only verified references belong here. */
export function References({ items }: { items: { text: ReactNode; doi?: string; url?: string }[] }) {
  return (
    <ol className="list-decimal list-inside text-sm space-y-1 text-gray-700 dark:text-gray-300">
      {items.map((it, i) => (
        <li key={i}>
          {it.text}{' '}
          {it.doi && <a className="text-blue-600 dark:text-blue-400 underline" href={`https://doi.org/${it.doi}`} target="_blank" rel="noreferrer">doi:{it.doi}</a>}
          {!it.doi && it.url && <a className="text-blue-600 dark:text-blue-400 underline" href={it.url} target="_blank" rel="noreferrer">link</a>}
        </li>
      ))}
    </ol>
  )
}
