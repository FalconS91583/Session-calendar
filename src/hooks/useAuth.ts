import { useState } from 'react';

// Global constant injected by Vite at build time
declare const __ADMIN_HASH__: string;

export function useAuth() {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('session_admin') === 'true';
    }
    return false;
  });

  const login = async (token: string) => {
    const msgBuffer = new TextEncoder().encode(token);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    
    if (hashHex === __ADMIN_HASH__) {
      setIsAdmin(true);
      localStorage.setItem('session_admin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('session_admin');
  };

  return { isAdmin, login, logout };
}
