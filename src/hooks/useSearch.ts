import { useState, useMemo } from 'react';
import { useAppStore } from '../store';
import { Session, User, Recipe } from '../types';

export type SearchResultType = 'session' | 'cook' | 'recipe';

export type SearchResult =
  | { type: 'session'; data: Session }
  | { type: 'cook'; data: User }
  | { type: 'recipe'; data: Recipe };

export type SearchFilter = 'all' | 'sessions' | 'cooks' | 'recipes';

export function useSearch() {
  const { sessions, recipes } = useAppStore();
  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<SearchFilter>('all');

  // Build unique cooks list from session hosts
  const cooks = useMemo(() => {
    const seen = new Set<string>();
    return sessions
      .map((s) => s.host)
      .filter((h) => {
        if (seen.has(h.id)) return false;
        seen.add(h.id);
        return true;
      });
  }, [sessions]);

  const results = useMemo<SearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const sessionResults: SearchResult[] =
      activeFilter === 'all' || activeFilter === 'sessions'
        ? sessions
            .filter(
              (s) =>
                s.title.toLowerCase().includes(q) ||
                s.dishName.toLowerCase().includes(q) ||
                s.cultureName.toLowerCase().includes(q) ||
                s.cuisineTags.some((t) => t.toLowerCase().includes(q)) ||
                s.host.name.toLowerCase().includes(q)
            )
            .map((s) => ({ type: 'session' as const, data: s }))
        : [];

    const cookResults: SearchResult[] =
      activeFilter === 'all' || activeFilter === 'cooks'
        ? cooks
            .filter(
              (c) =>
                c.name.toLowerCase().includes(q) ||
                c.username.toLowerCase().includes(q) ||
                c.cuisines.some((x) => x.toLowerCase().includes(q)) ||
                c.country.toLowerCase().includes(q)
            )
            .map((c) => ({ type: 'cook' as const, data: c }))
        : [];

    const recipeResults: SearchResult[] =
      activeFilter === 'all' || activeFilter === 'recipes'
        ? recipes
            .filter(
              (r) =>
                r.name.toLowerCase().includes(q) ||
                r.description.toLowerCase().includes(q) ||
                r.tags.some((t) => t.toLowerCase().includes(q)) ||
                r.author.name.toLowerCase().includes(q)
            )
            .map((r) => ({ type: 'recipe' as const, data: r }))
        : [];

    return [...sessionResults, ...cookResults, ...recipeResults];
  }, [query, activeFilter, sessions, cooks, recipes]);

  const clearSearch = () => {
    setQuery('');
    setActiveFilter('all');
  };

  return {
    query,
    setQuery,
    activeFilter,
    setActiveFilter,
    results,
    cooks,
    hasResults: results.length > 0,
    isEmpty: query.trim().length > 0 && results.length === 0,
    clearSearch,
  };
}
