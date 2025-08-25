import { createContext, useCallback, useContext, useState } from 'react';
const ToastCtx = createContext(null);
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const push = useCallback((msg, opts = {}) => {
    const id = crypto.randomUUID();
    const toast = { id, msg, type: opts.type || 'info', ttl: opts.ttl || 3500 };
    setToasts(t => [...t, toast]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), toast.ttl);
  }, []);
  return (
    <ToastCtx.Provider value={{ push }}>
      {children}
      <div className="toast-stack" role="status" aria-live="polite">
        {toasts.map(t => <div key={t.id} className={`toast ${t.type}`}>{t.msg}</div>)}
      </div>
    </ToastCtx.Provider>
  );
}
export function useToast() { return useContext(ToastCtx); }
