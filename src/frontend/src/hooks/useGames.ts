// Legacy gaming file — no longer used. Retained to avoid breaking imports.
export function useGames(_searchQuery: string) {
  return { games: [], allGames: [] };
}

export function useSearchQuery() {
  return { query: "", setQuery: (_v: string) => {} };
}
