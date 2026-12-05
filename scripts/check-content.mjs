#!/usr/bin/env node
// Static content checker: concept IDs, prerequisites DAG, ConceptLink targets, quiz/flashcard counts.
// Usage: node scripts/check-content.mjs            (all chapters)
//        node scripts/check-content.mjs ch3        (only report problems in ch3's files)
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const only = process.argv[2]
const contentDir = join(root, 'src/data/content')
const chapterDir = join(root, 'src/chapters')

const concepts = new Map() // id -> { chapter, prereqs }
const dupes = []
const counts = {}
const problems = []
const report = (ch, msg) => { if (!only || only === ch) problems.push(`[${ch}] ${msg}`) }

const chNum = id => parseInt(id.replace('ch', ''), 10)

for (let n = 1; n <= 12; n++) {
  const ch = `ch${n}`
  const file = join(contentDir, `${ch}.tsx`)
  if (!existsSync(file)) { report(ch, `missing ${file}`); continue }
  const src = readFileSync(file, 'utf8')
  const re = /\bid:\s*'([^']+)',\s*displayName:/g
  const starts = [...src.matchAll(re)]
  starts.forEach((m, i) => {
    const block = src.slice(m.index, i + 1 < starts.length ? starts[i + 1].index : src.length)
    const pre = block.match(/prerequisites:\s*\[([^\]]*)\]/)
    const prereqs = pre ? [...pre[1].matchAll(/'([^']+)'/g)].map(x => x[1]) : []
    const origin = block.match(/chapterOrigin:\s*'([^']+)'/)?.[1]
    if (origin && origin !== ch) report(ch, `concept ${m[1]} has chapterOrigin '${origin}'`)
    if (concepts.has(m[1])) dupes.push(`${m[1]} (in ${concepts.get(m[1]).chapter} and ${ch})`)
    concepts.set(m[1], { chapter: ch, prereqs })
  })
  counts[ch] = {
    concepts: starts.length,
    quiz: (src.match(/\bcorrectId:/g) || []).length,
    flashcards: (src.match(/\bback:/g) || []).length,
    formulas: (src.match(/\btex:/g) || []).length,
  }
}

// ConceptLink usages across chapters + data files
const usages = []
const files = [
  ...readdirSync(chapterDir).map(f => join(chapterDir, f)),
  ...readdirSync(contentDir).filter(f => f.endsWith('.tsx')).map(f => join(contentDir, f)),
]
for (const f of files) {
  const src = readFileSync(f, 'utf8')
  const ch = (f.match(/[Cc]h(\d+)\.tsx$/) || [])[1]
  for (const m of src.matchAll(/conceptId="([^"]+)"/g)) usages.push({ id: m[1], ch: ch ? `ch${ch}` : '?', file: f })
}

for (const u of usages) if (!concepts.has(u.id)) report(u.ch, `ConceptLink to undefined concept '${u.id}' (${u.file.split(/[\\/]/).slice(-2).join('/')})`)
for (const [id, c] of concepts) {
  for (const p of c.prereqs) {
    if (!concepts.has(p)) report(c.chapter, `concept ${id}: prerequisite '${p}' is not defined`)
    else if (chNum(concepts.get(p).chapter) > chNum(c.chapter)) report(c.chapter, `concept ${id}: prerequisite '${p}' comes from later chapter ${concepts.get(p).chapter}`)
    if (p === id) report(c.chapter, `concept ${id} lists itself as a prerequisite`)
  }
}
for (const d of dupes) problems.push(`[dup] concept defined twice: ${d}`)

// Cycle detection
const state = new Map()
const cycles = []
function dfs(id, path) {
  if (state.get(id) === 1) { cycles.push([...path, id].join(' -> ')); return }
  if (state.get(id) === 2) return
  state.set(id, 1)
  for (const p of concepts.get(id)?.prereqs ?? []) dfs(p, [...path, id])
  state.set(id, 2)
}
for (const id of concepts.keys()) dfs(id, [])
for (const c of cycles) problems.push(`[cycle] ${c}`)

// Master-list coverage (from AUTHORING_GUIDE.md)
const guide = join(root, '..', 'AUTHORING_GUIDE.md')
if (existsSync(guide)) {
  const g = readFileSync(guide, 'utf8')
  for (const m of g.matchAll(/^\*\*(ch\d+) \([^)]*\):\*\*(.*)$/gm)) {
    for (const id of [...m[2].matchAll(/`([^`]+)`/g)].map(x => x[1])) {
      if (!concepts.has(id)) report(m[1], `master-list concept '${id}' not defined yet`)
      else if (concepts.get(id).chapter !== m[1]) report(m[1], `master-list concept '${id}' defined in ${concepts.get(id).chapter} instead of ${m[1]}`)
    }
  }
}

// Stray empty files (usually created by a shell redirect typo) anywhere in the repo
function scanEmpty(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.git', 'dist'].includes(e.name)) continue
    const f = join(dir, e.name)
    if (e.isDirectory()) scanEmpty(f)
    else if (statSync(f).size === 0) problems.push(`[empty] stray empty file: ${f.slice(root.length + 1)}`)
  }
}
if (!only) scanEmpty(root)

for (const [ch, c] of Object.entries(counts)) {
  if (only && only !== ch) continue
  if (c.quiz !== 5) report(ch, `quiz has ${c.quiz} questions (want 5)`)
  if (c.flashcards !== 10) report(ch, `flashcards: ${c.flashcards} (want 10)`)
}

console.log('chapter  concepts quiz flashcards formulas')
for (const [ch, c] of Object.entries(counts)) if (!only || only === ch) console.log(`${ch.padEnd(8)} ${String(c.concepts).padStart(8)} ${String(c.quiz).padStart(4)} ${String(c.flashcards).padStart(10)} ${String(c.formulas).padStart(8)}`)
console.log(`total concepts: ${concepts.size}, ConceptLink usages: ${usages.length}`)
if (problems.length) { console.log(`\n${problems.length} problem(s):`); for (const p of problems) console.log(' - ' + p); process.exit(1) }
console.log('\nOK — no problems')
