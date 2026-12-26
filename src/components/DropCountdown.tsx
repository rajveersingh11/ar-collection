import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';

function getNextSundayDropMs(): number {
  const now = new Date();
  const target = new Date(now);
  const daysUntilSunday = (7 - now.getDay()) % 7;
  target.setDate(now.getDate() + daysUntilSunday);
  target.setHours(18, 0, 0, 0);
  if (target.getTime() <= now.getTime()) {
    target.setDate(target.getDate() + 7);
  }
  return Math.max(0, target.getTime() - now.getTime());
}

export function DropCountdown() {
  const [remainingMs, setRemainingMs] = useState<number>(getNextSundayDropMs);

  useEffect(() => {
    const timer = setInterval(() => {
      setRemainingMs(getNextSundayDropMs());
    }, 60_000);
    return () => clearInterval(timer);
  }, []);

  const totalMinutes = Math.floor(remainingMs / 60_000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#3e1e47]/90 border border-[#c7e84b]/35 text-[11px] font-semibold text-[#f5f1e8] tabular-nums">
      <Clock className="w-3 h-3 text-[#c7e84b]" />
      <span>
        Next Drop:{' '}
        <strong className="text-[#c7e84b]">
          {days}d : {String(hours).padStart(2, '0')}h :{' '}
          {String(mins).padStart(2, '0')}m
        </strong>
      </span>
    </span>
  );
}
