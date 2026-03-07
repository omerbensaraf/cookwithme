/**
 * Recipes API
 *
 * Supabase schema (recipes table):
 *   id uuid, author_id uuid, session_id uuid?,
 *   name text, description text, story text, cover_image text,
 *   culture_origin text, culture_flag text, tags text[],
 *   prep_time_min int, cook_time_min int, servings int,
 *   skill_level text, rating float, saved_count int,
 *   ingredients jsonb, steps jsonb, created_at timestamptz
 */

import { supabase } from './client';
import { Recipe } from '../types';

export const RecipesAPI = {
  async getAll(): Promise<Recipe[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('recipes')
      .select('*, author:users(*)')
      .order('created_at', { ascending: false });
    if (error) { console.warn('[RecipesAPI.getAll]', error.message); return null; }
    return data;
  },

  async getById(id: string): Promise<Recipe | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('recipes')
      .select('*, author:users(*)')
      .eq('id', id)
      .single();
    if (error) { console.warn('[RecipesAPI.getById]', error.message); return null; }
    return data;
  },

  async getByAuthor(authorId: string): Promise<Recipe[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('recipes')
      .select('*, author:users(*)')
      .eq('author_id', authorId);
    if (error) { console.warn('[RecipesAPI.getByAuthor]', error.message); return null; }
    return data;
  },

  async getSaved(userId: string): Promise<Recipe[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('saved_recipes')
      .select('recipe:recipe_id(*, author:users(*))')
      .eq('user_id', userId);
    if (error) { console.warn('[RecipesAPI.getSaved]', error.message); return null; }
    return data?.map((d: any) => d.recipe) ?? [];
  },

  async toggleSaved(recipeId: string, userId: string, isSaved: boolean): Promise<boolean> {
    if (!supabase) return false;
    if (isSaved) {
      const { error } = await supabase
        .from('saved_recipes')
        .delete()
        .match({ recipe_id: recipeId, user_id: userId });
      return !error;
    }
    const { error } = await supabase
      .from('saved_recipes')
      .insert({ recipe_id: recipeId, user_id: userId });
    return !error;
  },
};
