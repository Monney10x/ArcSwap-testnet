'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export const AdminKeyboardShortcut = () => {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Check for Ctrl+Alt+A (or Cmd+Alt+A on Mac)
      if ((event.ctrlKey || event.metaKey) && event.altKey && event.key.toLowerCase() === 'a') {
        event.preventDefault();
        console.log('[v0] Admin shortcut triggered - navigating to /admin');
        router.push('/admin');
      }
    };

    // Use capture phase to intercept even when input is focused
    window.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('keydown', handleKeyDown, true);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [router]);

  return null; // This component doesn't render anything
};
