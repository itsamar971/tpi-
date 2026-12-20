import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { gsap, prefersReduced } from '@/lib/gsap';

type ToastMsg = { id: number; title: string; text?: string };
const Ctx = createContext<(t: Omit<ToastMsg, 'id'>) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastMsg | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  const show = useCallback((t: Omit<ToastMsg, 'id'>) => {
    window.clearTimeout(timer.current);
    setToast({ ...t, id: Date.now() });
    timer.current = window.setTimeout(() => {
      if (!ref.current || prefersReduced()) return setToast(null);
      gsap.to(ref.current, { y: 20, opacity: 0, duration: 0.3, onComplete: () => setToast(null) });
    }, 5200);
  }, []);

  useLayoutEffect(() => {
    if (toast && ref.current) {
      gsap.fromTo(ref.current, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: prefersReduced() ? 0 : 0.45, ease: 'back.out(1.6)' });
    }
  }, [toast]);

  return (
    <Ctx.Provider value={show}>
      {children}
      <div role="status" aria-live="polite" className="pointer-events-none fixed bottom-5 right-5 z-[150] max-w-[calc(100vw-2.5rem)]">
        {toast && (
          <div ref={ref} key={toast.id} className="pointer-events-auto flex w-[360px] max-w-full items-start gap-3 rounded-brand border border-white/10 bg-navy-900 p-4 text-white shadow-deep">
            <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true">
              <circle cx="12" cy="12" r="12" fill="#1E4FA8" />
              <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div className="flex-1">
              <p className="font-display text-sm font-semibold">{toast.title}</p>
              {toast.text && <p className="mt-1 text-sm text-white/75">{toast.text}</p>}
            </div>
            <button type="button" onClick={() => setToast(null)} className="rounded-none p-1 text-white/60 hover:text-white" aria-label="Dismiss notification">
              <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true">
                <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </Ctx.Provider>
  );
}

export const useToast = () => useContext(Ctx);
