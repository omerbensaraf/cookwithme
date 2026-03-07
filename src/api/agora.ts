/**
 * Agora.io Real-Time Video Service
 *
 * Setup:
 *  1. Create a project at https://console.agora.io
 *  2. Add to .env.local:
 *       EXPO_PUBLIC_AGORA_APP_ID=your-agora-app-id
 *  3. Run: npx expo install react-native-agora
 *  4. Deploy the Supabase Edge Function below
 *  5. Wire up AgoraView in app/session/live.tsx (see comments there)
 *
 * Architecture:
 *   Client → generateToken(sessionId, userId)
 *          → Supabase Edge Function (POST /functions/v1/generate-agora-token)
 *          → Returns { token, uid, channel, appId }
 *   Client → AgoraRtcEngine.joinChannel(token, channel, uid)
 *
 * ─── Supabase Edge Function (deploy to supabase/functions/generate-agora-token/index.ts) ──
 *
 * import { RtcTokenBuilder, RtcRole } from 'npm:agora-token@2';
 *
 * Deno.serve(async (req) => {
 *   const { channelName, uid } = await req.json();
 *   const appId = Deno.env.get('AGORA_APP_ID')!;
 *   const appCertificate = Deno.env.get('AGORA_APP_CERTIFICATE')!;
 *   const expiresAt = Math.floor(Date.now() / 1000) + 3600; // 1 hour
 *
 *   const token = RtcTokenBuilder.buildTokenWithUid(
 *     appId, appCertificate, channelName,
 *     parseInt(uid, 10), RtcRole.PUBLISHER, expiresAt, expiresAt
 *   );
 *
 *   return new Response(
 *     JSON.stringify({ token, appId, channel: channelName, uid }),
 *     { headers: { 'Content-Type': 'application/json' } }
 *   );
 * });
 * ────────────────────────────────────────────────────────────────────────────────────────────
 */

export interface AgoraTokenResponse {
  token: string;
  uid: number;
  channel: string;
  appId: string;
}

const AGORA_APP_ID = process.env.EXPO_PUBLIC_AGORA_APP_ID ?? '';

export const AgoraService = {
  /**
   * Request an RTC token for a live session channel.
   * Channel name = session ID.
   */
  async generateToken(sessionId: string, userId: string): Promise<AgoraTokenResponse | null> {
    try {
      const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
      const supabaseKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

      if (supabaseUrl && supabaseKey) {
        const response = await fetch(
          `${supabaseUrl}/functions/v1/generate-agora-token`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${supabaseKey}`,
            },
            body: JSON.stringify({ channelName: sessionId, uid: userId }),
          }
        );
        if (response.ok) {
          return await response.json();
        }
      }

      // Fallback mock token for development
      console.warn('[AgoraService] Using mock token — configure Supabase to get real tokens');
      return {
        token: 'mock-agora-token',
        uid: Math.floor(Math.random() * 100_000),
        channel: sessionId,
        appId: AGORA_APP_ID || 'mock-app-id',
      };
    } catch (err) {
      console.warn('[AgoraService.generateToken]', err);
      return null;
    }
  },

  /**
   * Called when a user leaves a live session.
   * Use to update participant count on the server.
   */
  async onUserLeft(sessionId: string, userId: string): Promise<void> {
    // TODO: call Supabase to decrement current_participants
    console.log(`[AgoraService] ${userId} left channel ${sessionId}`);
  },

  getAppId(): string {
    return AGORA_APP_ID;
  },

  isConfigured(): boolean {
    return !!AGORA_APP_ID;
  },
};
