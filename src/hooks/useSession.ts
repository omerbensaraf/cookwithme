import { useAppStore } from '../store';

export function useSession(id: string | undefined) {
  const sessions = useAppStore((s) => s.sessions);
  const savedSessionIds = useAppStore((s) => s.savedSessionIds);
  const toggleSaveSession = useAppStore((s) => s.toggleSaveSession);

  const session = id ? sessions.find((s) => s.id === id) : undefined;
  const isSaved = id ? savedSessionIds.has(id) : false;

  return {
    session,
    isSaved,
    toggleSave: () => id && toggleSaveSession(id),
  };
}
