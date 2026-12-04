import type { QuizQuestion } from './types'
import { chapterData } from './content'

export type { QuizQuestion } from './types'

export const quizData: Record<string, QuizQuestion[]> = Object.fromEntries(
  Object.entries(chapterData).map(([id, d]) => [id, d.quiz]),
)
