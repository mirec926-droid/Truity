import { createContext, useContext, useState, type ReactNode } from 'react';

export interface DemoUser {
  username: string;
  displayName: string;
}

interface AuthContextValue {
  user: DemoUser | null;
  loading: boolean;
  mfaPending: boolean;
  signIn: (username: string, password: string, remember: boolean) => { ok: boolean; error?: string };
  completeMfa: (code: string) => { ok: boolean; error?: string };
  cancelMfa: () => void;
  signOut: () => void;
}

const DEMO_USERNAME = 'SFCkateTom';
const DEMO_PASSWORD = '@KatieFam23';
const DEMO_MFA_CODE = '123456';
const STORAGE_KEY = 'truity_demo_session';

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  mfaPending: false,
  signIn: () => ({ ok: false }),
  completeMfa: () => ({ ok: false }),
  cancelMfa: () => {},
  signOut: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw) as DemoUser;
    } catch {
      // ignore
    }
    return null;
  });
  const [loading] = useState(false);
  const [mfaPending, setMfaPending] = useState(false);
  const [pendingRemember, setPendingRemember] = useState(true);

  const persistUser = (u: DemoUser, remember: boolean) => {
    setUser(u);
    try {
      const key = STORAGE_KEY;
      const data = JSON.stringify(u);
      if (remember) localStorage.setItem(key, data);
      else sessionStorage.setItem(key, data);
    } catch {
      // ignore
    }
  };

  const signIn = (username: string, password: string, remember: boolean) => {
    if (username.trim() === DEMO_USERNAME && password === DEMO_PASSWORD) {
      setPendingRemember(remember);
      setMfaPending(true);
      return { ok: true };
    }
    return { ok: false, error: 'Invalid username or password. Try the test credential shown below.' };
  };

  const completeMfa = (code: string) => {
    if (code.trim() === DEMO_MFA_CODE) {
      const u: DemoUser = { username: DEMO_USERNAME, displayName: 'Kate Tom' };
      persistUser(u, pendingRemember);
      setMfaPending(false);
      return { ok: true };
    }
    return { ok: false, error: 'The code you entered is incorrect. Please try again.' };
  };

  const cancelMfa = () => {
    setMfaPending(false);
    setPendingRemember(true);
  };

  const signOut = () => {
    setUser(null);
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, mfaPending, signIn, completeMfa, cancelMfa, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

export const DEMO_CREDENTIALS = { username: DEMO_USERNAME, password: DEMO_PASSWORD, mfaCode: DEMO_MFA_CODE };
