import { useEffect, useState } from 'react';
import { supabase } from '../client.js';

export default function EnvBanner() {
  const [status, setStatus] = useState('checking');
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
      setStatus('warn'); setMessage('Supabase env vars missing'); return;
    }
    let done = false;
    (async () => {
      const { error } = await supabase.from('recipes').select('id', { head: true, count: 'exact' }).limit(1);
      if (done) return;
      if (error) { setStatus('error'); setMessage('Supabase unreachable'); } else setStatus('ok');
    })();
    return () => { done = true; };
  }, []);
  if (status === 'ok') return null;
  const color = status === 'warn' ? '#f08c00' : '#c92a2a';
  return <div style={{background:color,color:'#fff',padding:'.4rem .75rem',borderRadius:'.5rem',margin:'0 0 1rem',fontSize:'.8rem'}}>{message}</div>;
}
