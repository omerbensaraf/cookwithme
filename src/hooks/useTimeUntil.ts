import { useState, useEffect } from 'react';

/**
 * Returns a human-readable label for time remaining until a target date.
 * Updates every 30 seconds.
 *
 * Examples: "in 2d 3h", "in 45m", "Now", "Started"
 */
export function useTimeUntil(targetDate: Date | null | undefined): string {
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (!targetDate) {
      setLabel('');
      return;
    }

    const compute = () => {
      const diff = targetDate.getTime() - Date.now();

      if (diff <= -60_000) {
        setLabel('Started');
        return;
      }
      if (diff <= 0) {
        setLabel('Now');
        return;
      }

      const totalMinutes = Math.floor(diff / 60_000);
      const totalHours = Math.floor(totalMinutes / 60);
      const days = Math.floor(totalHours / 24);
      const remHours = totalHours % 24;
      const remMinutes = totalMinutes % 60;

      if (days > 0) {
        setLabel(`in ${days}d${remHours > 0 ? ` ${remHours}h` : ''}`);
      } else if (totalHours > 0) {
        setLabel(`in ${totalHours}h${remMinutes > 0 ? ` ${remMinutes}m` : ''}`);
      } else {
        setLabel(`in ${totalMinutes}m`);
      }
    };

    compute();
    const interval = setInterval(compute, 30_000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return label;
}
