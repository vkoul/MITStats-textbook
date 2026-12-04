import type { FormulaEntry } from './types'
import { chapterData } from './content'

export type { FormulaEntry } from './types'

export const formulaData: FormulaEntry[] = Object.values(chapterData).flatMap(d => d.formulas)
