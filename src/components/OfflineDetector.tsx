import { useState, useEffect, ReactNode } from 'react';
import OfflineGame from './OfflineGame';

export default function OfflineDetector({ children }: { children: ReactNode }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);

    // Extra safety: poll every 5 seconds by pinging a tiny resource
    const interval = setInterval(async () => {
      try {
        await fetch('https://www.gstatic.com/generate_204', { mode: 'no-cors', cache: 'no-store' });
        setIsOnline(true);
      } catch {
        setIsOnline(false);
      }
    }, 5000);

    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
      clearInterval(interval);
    };
  }, []);

  return isOnline ? <>{children}</> : <OfflineGame />;
}