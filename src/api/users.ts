/**
 * Users API
 *
 * Supabase schema (users table):
 *   id uuid, name text, username text, avatar_url text,
 *   country text, country_flag text, bio text,
 *   languages text[], cooking_level text, role text,
 *   sessions_hosted int, rating float, followers int,
 *   cuisines text[], is_verified bool, badges text[],
 *   created_at timestamptz
 *
 * Follows table: follower_id uuid, followed_id uuid, created_at timestamptz
 */

import { supabase } from './client';
import { User } from '../types';

export const UsersAPI = {
  async getById(id: string): Promise<User | null> {
    if (!supabase) return null;
    const { data, error } = await supabase.from('users').select('*').eq('id', id).single();
    if (error) { console.warn('[UsersAPI.getById]', error.message); return null; }
    return data;
  },

  async getByUsername(username: string): Promise<User | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('username', username)
      .single();
    if (error) { console.warn('[UsersAPI.getByUsername]', error.message); return null; }
    return data;
  },

  async updateProfile(id: string, updates: Partial<User>): Promise<boolean> {
    if (!supabase) return false;
    const { error } = await supabase.from('users').update(updates).eq('id', id);
    if (error) { console.warn('[UsersAPI.updateProfile]', error.message); return false; }
    return true;
  },

  async createProfile(user: Partial<User>): Promise<User | null> {
    if (!supabase) return null;
    const { data, error } = await supabase.from('users').insert(user).select().single();
    if (error) { console.warn('[UsersAPI.createProfile]', error.message); return null; }
    return data;
  },

  async isFollowing(followerId: string, followedId: string): Promise<boolean> {
    if (!supabase) return false;
    const { data } = await supabase
      .from('follows')
      .select('id')
      .match({ follower_id: followerId, followed_id: followedId })
      .single();
    return !!data;
  },

  async toggleFollow(followerId: string, followedId: string, isFollowing: boolean): Promise<boolean> {
    if (!supabase) return false;
    if (isFollowing) {
      const { error } = await supabase
        .from('follows')
        .delete()
        .match({ follower_id: followerId, followed_id: followedId });
      return !error;
    }
    const { error } = await supabase
      .from('follows')
      .insert({ follower_id: followerId, followed_id: followedId });
    return !error;
  },

  async getFollowers(userId: string): Promise<User[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('follows')
      .select('follower:follower_id(users(*))')
      .eq('followed_id', userId);
    if (error) { console.warn('[UsersAPI.getFollowers]', error.message); return null; }
    return data?.map((d: any) => d.follower) ?? [];
  },

  async searchUsers(query: string): Promise<User[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .or(`name.ilike.%${query}%,username.ilike.%${query}%`)
      .limit(20);
    if (error) { console.warn('[UsersAPI.searchUsers]', error.message); return null; }
    return data;
  },
};
