import { chapters } from './chapters'
import { chapterData } from './content'
import { getAllConcepts } from './conceptDefinitions'

export interface SearchEntry {
  title: string
  path: string
  keywords: string[]
  type: 'chapter' | 'concept' | 'formula' | 'resource'
}

const chapterEntries: SearchEntry[] = chapters.map(c => ({
  title: `Ch ${c.num}: ${c.title}`,
  path: c.path,
  keywords: [c.short.toLowerCase(), ...c.desc.toLowerCase().split(/,\s*/), ...(chapterData[c.id]?.searchKeywords ?? []).map(k => k.toLowerCase())],
  type: 'chapter',
}))

const conceptEntries = (): SearchEntry[] => getAllConcepts().map(c => ({
  title: c.displayName,
  path: '/glossary',
  keywords: [c.displayName.toLowerCase(), c.id.replace(/-/g, ' ')],
  type: 'concept',
}))

const formulaEntries: SearchEntry[] = Object.values(chapterData).flatMap(d =>
  d.formulas.map(f => ({ title: f.name, path: '/formulas', keywords: [f.name.toLowerCase()], type: 'formula' as const })),
)

const resourceEntries: SearchEntry[] = [
  { title: 'Glossary', path: '/glossary', keywords: ['glossary', 'definitions', 'terms', 'vocabulary'], type: 'resource' },
  { title: 'Formula Sheet', path: '/formulas', keywords: ['formula', 'equation', 'math', 'reference'], type: 'resource' },
  { title: 'Flashcards', path: '/flashcards', keywords: ['flashcard', 'review', 'study', 'quiz'], type: 'resource' },
  { title: 'Case Studies', path: '/case-studies', keywords: ['case study', 'real world', 'example', 'history'], type: 'resource' },
  { title: 'Concept Map', path: '/map', keywords: ['concept map', 'graph', 'relationships', 'prerequisites'], type: 'resource' },
]

let cached: SearchEntry[] | null = null
export function getSearchIndex(): SearchEntry[] {
  return (cached ??= [...chapterEntries, ...conceptEntries(), ...formulaEntries, ...resourceEntries])
}

export function search(query: string): SearchEntry[] {
  const q = query.toLowerCase().trim()
  if (!q) return []

  return getSearchIndex()
    .map(entry => {
      let score = 0
      if (entry.title.toLowerCase().includes(q)) score += 10
      for (const kw of entry.keywords) {
        if (kw.includes(q)) score += 5
        if (q.includes(kw)) score += 3
      }
      if (entry.type === 'chapter') score += 1
      return { entry, score }
    })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20)
    .map(r => r.entry)
}
