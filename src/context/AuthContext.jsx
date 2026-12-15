import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { API_BASE, setAuthToken } from '../api/client';

const AuthContext = createContext(null);
const STORAGE_KEY = 'auth_tokens_v1';

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

function readStoredTokens() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveTokens(tokens) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tokens));
    setAuthToken(tokens?.access || null);
  } catch {
    // ignore storage errors
  }
}

function clearTokens() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    setAuthToken(null);
  } catch {
    // ignore storage errors
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const refreshPromiseRef = useRef(null);

  const fetchProfile = useCallback(async (accessToken) => {
    if (!accessToken) throw new Error('No access token provided');
    const res = await fetch(`${API_BASE}/api/auth/profile/`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${accessToken}`,
      },
      credentials: 'omit',
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) throw data || new Error('Failed to fetch profile');
    return data;
  }, []);

  useEffect(() => {
    const tokens = readStoredTokens();
    if (!tokens?.access) {
      setReady(true);
      return;
    }
    setAuthToken(tokens.access);
    fetchProfile(tokens.access)
      .then((profile) => setUser(profile))
      .catch(() => setUser(null))
      .finally(() => setReady(true));
  }, [fetchProfile]);

  const login = useCallback(async ({ email, password, remember = false, communication_consent = false }) => {
    clearTokens();
    const res = await fetch(`${API_BASE}/api/auth/token/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      credentials: 'omit',
      body: JSON.stringify({ email, password, communication_consent }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) throw data || new Error(`Login failed (${res.status})`);
    const access = data?.access;
    const refresh = data?.refresh;
    if (!access) throw new Error('Login did not return an access token.');
    saveTokens({ access, refresh, remember });
    const profile = await fetchProfile(access);
    setUser(profile);
    return { profile, tokens: { access, refresh } };
  }, [fetchProfile]);

  const logout = useCallback(async () => {
    try {
      await fetch(`${API_BASE}/api/auth/logout/`, { method: 'POST', credentials: 'include' });
    } catch {
      // ignore
    }
    clearTokens();
    setUser(null);
  }, []);

  const refreshAccessToken = useCallback(async () => {
    const tokens = readStoredTokens();
    if (!tokens?.refresh) throw new Error('No refresh token available');
    if (!refreshPromiseRef.current) {
      refreshPromiseRef.current = (async () => {
        try {
          const res = await fetch(`${API_BASE}/api/auth/token/refresh/`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            credentials: 'omit',
            body: JSON.stringify({ refresh: tokens.refresh }),
          });
          const data = await res.json().catch(() => null);
          if (!res.ok || !data?.access) {
            clearTokens();
            setUser(null);
            throw data || new Error('Failed to refresh token');
          }
          const updated = { ...tokens, access: data.access };
          saveTokens(updated);
          return updated;
        } finally {
          refreshPromiseRef.current = null;
        }
      })();
    }
    return refreshPromiseRef.current;
  }, []);

  const fetchWithAuth = useCallback(async (input, init = {}) => {
    const url = typeof input === 'string' ? input : input.url;
    const opts = { ...(typeof input === 'string' ? init : input), ...init };
    opts.headers = { ...(opts.headers || {}) };
    const tokens = readStoredTokens();
    if (tokens?.access) {
      opts.headers.Authorization = `Bearer ${tokens.access}`;
    }
    opts.credentials = opts.credentials || 'omit';
    let res = await fetch(url, opts);
    if (res.status !== 401) return res;
    try {
      const refreshed = await refreshAccessToken();
      opts.headers.Authorization = `Bearer ${refreshed.access}`;
      res = await fetch(url, opts);
      return res;
    } catch {
      return res;
    }
  }, [refreshAccessToken]);

  const register = useCallback(async ({ username, email, password, communication_consent }) => {
    const res = await fetch(`${API_BASE}/api/auth/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      credentials: 'omit',
      body: JSON.stringify({ username, email, password, communication_consent }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) return { ok: false, error: data || new Error(`Register failed (${res.status})`) };
    if (data?.access) {
      const tokens = { access: data.access, refresh: data.refresh };
      saveTokens(tokens);
      const profile = await fetchProfile(data.access);
      setUser(profile);
      return { ok: true, profile, tokens };
    }
    return { ok: true, data };
  }, [fetchProfile]);

  return (
    <AuthContext.Provider value={{ user, ready, login, logout, register, fetchWithAuth }}>
      {children}
    </AuthContext.Provider>
  );
}
