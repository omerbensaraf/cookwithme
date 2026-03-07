import { useMemo } from 'react';
import { useAppStore } from '../store';
import { Recipe } from '../types';

type RecipeFilter = {
  skillLevel?: Recipe['skillLevel'];
  authorId?: string;
  tag?: string;
  limit?: number;
};

export function useRecipes(filter?: RecipeFilter) {
  const recipes = useAppStore((s) => s.recipes);

  const filtered = useMemo(() => {
    let result = [...recipes];

    if (filter?.skillLevel) {
      result = result.filter((r) => r.skillLevel === filter.skillLevel);
    }
    if (filter?.authorId) {
      result = result.filter((r) => r.authorId === filter.authorId);
    }
    if (filter?.tag) {
      const q = filter.tag.toLowerCase();
      result = result.filter((r) => r.tags.some((t) => t.toLowerCase().includes(q)));
    }
    if (filter?.limit) {
      result = result.slice(0, filter.limit);
    }

    return result;
  }, [recipes, filter]);

  return { recipes: filtered };
}

export function useRecipe(id: string | undefined) {
  const recipes = useAppStore((s) => s.recipes);
  const savedRecipeIds = useAppStore((s) => s.savedRecipeIds);
  const toggleSaveRecipe = useAppStore((s) => s.toggleSaveRecipe);

  const recipe = id ? recipes.find((r) => r.id === id) : undefined;
  const isSaved = id ? savedRecipeIds.has(id) : false;

  return {
    recipe,
    isSaved,
    toggleSave: () => id && toggleSaveRecipe(id),
  };
}
