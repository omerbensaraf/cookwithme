/**
 * Sessions API
 *
 * Reads from Supabase when configured, otherwise returns null and the app
 * falls back to the Zustand store mock data.
 *
 * Supabase schema (sessions table):
 *   id uuid, host_id uuid, title text, description text, cover_image text,
 *   dish_name text, culture_origin text, culture_flag text, culture_name text,
 *   cuisine_tags text[], skill_level text, language text,
 *   scheduled_at timestamptz, duration_minutes int,
 *   max_participants int, current_participants int,
 *   status text, recording_url text,
 *   is_featured bool, is_trending bool, weekly_challenge bool,
 *   created_at timestamptz, updated_at timestamptz
 */

import { supabase } from './client';
import { Session } from '../types';

export const SessionsAPI = {
  async getAll(): Promise<Session[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('sessions')
      .select('*, host:users(*)')
      .order('scheduled_at', { ascending: true });
    if (error) { console.warn('[SessionsAPI.getAll]', error.message); return null; }
    return data;
  },

  async getById(id: string): Promise<Session | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('sessions')
      .select('*, host:users(*)')
      .eq('id', id)
      .single();
    if (error) { console.warn('[SessionsAPI.getById]', error.message); return null; }
    return data;
  },

  async getLive(): Promise<Session[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('sessions')
      .select('*, host:users(*)')
      .eq('status', 'live');
    if (error) { console.warn('[SessionsAPI.getLive]', error.message); return null; }
    return data;
  },

  async getByHost(hostId: string): Promise<Session[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('sessions')
      .select('*, host:users(*)')
      .eq('host_id', hostId)
      .order('scheduled_at', { ascending: false });
    if (error) { console.warn('[SessionsAPI.getByHost]', error.message); return null; }
    return data;
  },

  async create(session: Partial<Session>): Promise<Session | null> {
    if (!supabase) return null;
    const { data, error } = await supabase.from('sessions').insert(session).select().single();
    if (error) { console.warn('[SessionsAPI.create]', error.message); return null; }
    return data;
  },

  async registerParticipant(sessionId: string, userId: string): Promise<boolean> {
    if (!supabase) return false;
    const { error } = await supabase
      .from('session_participants')
      .upsert({ session_id: sessionId, user_id: userId });
    if (error) { console.warn('[SessionsAPI.registerParticipant]', error.message); return false; }
    return true;
  },

  async unregisterParticipant(sessionId: string, userId: string): Promise<boolean> {
    if (!supabase) return false;
    const { error } = await supabase
      .from('session_participants')
      .delete()
      .match({ session_id: sessionId, user_id: userId });
    if (error) { console.warn('[SessionsAPI.unregisterParticipant]', error.message); return false; }
    return true;
  },

  async getRegisteredSessionIds(userId: string): Promise<string[] | null> {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('session_participants')
      .select('session_id')
      .eq('user_id', userId);
    if (error) { console.warn('[SessionsAPI.getRegisteredSessionIds]', error.message); return null; }
    return data.map((row: { session_id: string }) => row.session_id);
  },

  async updateStatus(
    sessionId: string,
    status: Session['status']
  ): Promise<boolean> {
    if (!supabase) return false;
    const { error } = await supabase
      .from('sessions')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', sessionId);
    if (error) { console.warn('[SessionsAPI.updateStatus]', error.message); return false; }
    return true;
  },
};
