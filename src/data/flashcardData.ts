import type { Flashcard } from './types'
import { chapterData } from './content'

export type { Flashcard } from './types'

export const flashcardData: Flashcard[] = Object.values(chapterData).flatMap(d => d.flashcards)
