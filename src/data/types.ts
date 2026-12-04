import type { ReactNode } from 'react'

export type ConceptCategory =
  | 'probability'
  | 'estimation'
  | 'testing'
  | 'bayesian'
  | 'regression'
  | 'multivariate'

export interface ConceptDefinition {
  id: string
  displayName: string
  shortDefinition: string
  content: ReactNode
  prerequisites: string[]
  chapterOrigin: string
  category: ConceptCategory
}

export interface QuizQuestion {
  id: string
  question: string
  options: { id: string; text: string }[]
  correctId: string
  explanation: string
}

export interface Flashcard {
  front: string
  back: string
  chapter: string
}

export interface FormulaEntry {
  name: string
  tex: string
  chapter: string
  note?: string
}

/** Everything a chapter contributes beyond its page content. One file per chapter: src/data/content/chN.tsx */
export interface ChapterData {
  quiz: QuizQuestion[]
  flashcards: Flashcard[]
  formulas: FormulaEntry[]
  concepts: ConceptDefinition[]
  searchKeywords: string[]
}
