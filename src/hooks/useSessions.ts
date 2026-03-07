import { useMemo } from 'react';
import { useAppStore } from '../store';
import { Session } from '../types';

type SessionFilter = {
  status?: Session['status'] | Session['status'][];
  skillLevel?: Session['skillLevel'];
  hostId?: string;
  cuisine?: string;
  isFeatured?: boolean;
  isTrending?: boolean;
  weeklyChallenge?: boolean;
  limit?: number;
};

export function useSessions(filter?: SessionFilter) {
  const sessions = useAppStore((s) => s.sessions);

  const filtered = useMemo(() => {
    let result = [...sessions];

    if (filter?.status) {
      const statuses = Array.isArray(filter.status) ? filter.status : [filter.status];
      result = result.filter((s) => statuses.includes(s.status));
    }
    if (filter?.skillLevel) {
      result = result.filter((s) => s.skillLevel === filter.skillLevel);
    }
    if (filter?.hostId) {
      result = result.filter((s) => s.hostId === filter.hostId);
    }
    if (filter?.cuisine) {
      const q = filter.cuisine.toLowerCase();
      result = result.filter((s) =>
        s.cuisineTags.some((t) => t.toLowerCase().includes(q))
      );
    }
    if (filter?.isFeatured !== undefined) {
      result = result.filter((s) => s.isFeatured === filter.isFeatured);
    }
    if (filter?.isTrending !== undefined) {
      result = result.filter((s) => s.isTrending === filter.isTrending);
    }
    if (filter?.weeklyChallenge !== undefined) {
      result = result.filter((s) => s.weeklyChallenge === filter.weeklyChallenge);
    }
    if (filter?.limit) {
      result = result.slice(0, filter.limit);
    }

    return result;
  }, [sessions, filter]);

  return {
    sessions: filtered,
    liveSessions: sessions.filter((s) => s.status === 'live'),
    upcomingSessions: sessions.filter((s) => s.status === 'scheduled'),
    replaySessions: sessions.filter((s) => s.status === 'ended'),
    featuredSessions: sessions.filter((s) => s.isFeatured),
    trendingSessions: sessions.filter((s) => s.isTrending),
  };
}
