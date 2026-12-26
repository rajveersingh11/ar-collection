import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#3e1e47] border border-[#c7e84b] text-[#f5f1e8] text-xs font-semibold shadow-2xl"
    >
      <CheckCircle2 className="w-4 h-4 text-[#c7e84b] shrink-0" />
      <span>{message}</span>
    </div>
  );
}
