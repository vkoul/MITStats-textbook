import { getAllConcepts } from './conceptDefinitions'

export interface ConceptNode {
  id: string
  prerequisites: string[]
  chapterOrigin: string
  category: string
}

/** Derived from the concept definitions so the graph and the tooltips can never disagree. */
export const conceptGraph: Record<string, ConceptNode> = Object.fromEntries(
  getAllConcepts().map(c => [
    c.id,
    { id: c.id, prerequisites: c.prerequisites, chapterOrigin: c.chapterOrigin, category: c.category },
  ]),
)

export function isDAG(): boolean {
  const visited = new Set<string>()
  const stack = new Set<string>()

  function dfs(id: string): boolean {
    if (stack.has(id)) return false
    if (visited.has(id)) return true
    stack.add(id)
    const node = conceptGraph[id]
    if (node) {
      for (const pre of node.prerequisites) {
        if (!dfs(pre)) return false
      }
    }
    stack.delete(id)
    visited.add(id)
    return true
  }

  for (const id of Object.keys(conceptGraph)) {
    if (!dfs(id)) return false
  }
  return true
}
