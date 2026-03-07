/**
 * Supabase client
 *
 * Setup:
 *  1. Create a project at https://supabase.com
 *  2. Add to .env.local:
 *       EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
 *       EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
 *  3. Run: npx expo install @supabase/supabase-js
 *  4. Uncomment the real client below and delete the placeholder export
 */

// import { createClient } from '@supabase/supabase-js';
//
// const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
// const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;
//
// export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
//   auth: {
//     autoRefreshToken: true,
//     persistSession: true,
//     detectSessionInUrl: false,
//   },
// });

/** Placeholder — returns null until credentials are configured */
export const supabase = null as any;

export const isSupabaseConfigured = (): boolean => {
  return (
    !!process.env.EXPO_PUBLIC_SUPABASE_URL &&
    !!process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY
  );
};
