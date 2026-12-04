import type { ConceptDefinition } from './types'
import { chapterData } from './content'

export type { ConceptDefinition } from './types'

// Built lazily: the chapter data files import ConceptLink, which imports this module,
// so `chapterData` is not initialised yet when this module is first evaluated.
let concepts: Record<string, ConceptDefinition> | null = null

function index(): Record<string, ConceptDefinition> {
  if (!concepts) {
    concepts = {}
    for (const data of Object.values(chapterData)) {
      for (const c of data.concepts) concepts[c.id] = c
    }
  }
  return concepts
}

export function getConcept(id: string): ConceptDefinition | undefined {
  return index()[id]
}

export function getAllConcepts(): ConceptDefinition[] {
  return Object.values(index())
}
