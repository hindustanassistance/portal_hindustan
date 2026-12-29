import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { endpoints, WEBSITE_API_TOKEN, setAuthToken } from '../api/client';

const AuthContext = createContext(null);
const STORAGE_KEY = 'hra_customer_token_v1';

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

function readStoredToken() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.token || null;
  } catch {
    return null;
  }
}

function saveStoredToken(token, remember = false) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, remember }));
    setAuthToken(token || null);
  } catch {
    // ignore
  }
}

function clearStoredToken() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    setAuthToken(null);
  } catch {
    // ignore
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  const buildHeaders = useCallback((token, extraHeaders = {}) => {
    const headers = {
      Accept: 'application/json',
      ...extraHeaders,
    };
    if (WEBSITE_API_TOKEN) {
      headers['X-Website-Api-Token'] = WEBSITE_API_TOKEN;
    }
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    return headers;
  }, []);

  const fetchProfile = useCallback(
    async (token) => {
      if (!token) throw new Error('No access token');
      const res = await fetch(endpoints.customerProfile(), {
        method: 'GET',
        headers: buildHeaders(token),
      });
      const data = await res.json().catch(() => null);
      if (res.status === 401 || res.status === 403) {
        const err = new Error(data?.msg || 'Session expired');
        err.status = res.status;
        throw err;
      }
      if (!res.ok || data?.res !== 'success' || !data?.data) {
        const err = new Error(data?.msg || 'Failed to fetch customer profile');
        err.status = res.status;
        throw err;
      }
      return data.data;
    },
    [buildHeaders]
  );

  useEffect(() => {
    const token = readStoredToken();
    if (!token) {
      setReady(true);
      return;
    }
    setAuthToken(token);
    fetchProfile(token)
      .then((profile) => setUser(profile))
      .catch((err) => {
        if (err?.status === 401 || err?.status === 403) {
          clearStoredToken();
          setUser(null);
        }
      })
      .finally(() => setReady(true));
  }, [fetchProfile]);

  const login = useCallback(
    async ({ login: loginId, email, password, remember = false }) => {
      clearStoredToken();
      const identifier = String(loginId ?? email ?? '').trim();
      const res = await fetch(endpoints.customerLogin(), {
        method: 'POST',
        headers: buildHeaders(null, { 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          login: identifier,
          password,
          remember: Boolean(remember),
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || data?.res !== 'success' || !data?.token) {
        throw new Error(data?.msg || `Login failed (${res.status})`);
      }
      saveStoredToken(data.token, remember);
      const profile = data.customer || (await fetchProfile(data.token));
      setUser(profile);
      return { profile, token: data.token };
    },
    [buildHeaders, fetchProfile]
  );

  const logout = useCallback(async () => {
    const token = readStoredToken();
    try {
      if (token) {
        await fetch(endpoints.customerLogout(), {
          method: 'POST',
          headers: buildHeaders(token),
        });
      }
    } catch {
      // ignore
    }
    clearStoredToken();
    setUser(null);
  }, [buildHeaders]);

  const fetchWithAuth = useCallback(
    async (url, opts = {}) => {
      const token = readStoredToken();
      if (!token) {
        clearStoredToken();
        setUser(null);
        throw new Error('Not authenticated');
      }
      const res = await fetch(url, {
        ...opts,
        headers: buildHeaders(token, opts.headers || {}),
      });
      if (res.status === 401) {
        clearStoredToken();
        setUser(null);
      }
      return res;
    },
    [buildHeaders]
  );

  const refreshProfile = useCallback(async () => {
    const token = readStoredToken();
    if (!token) return null;
    const profile = await fetchProfile(token);
    setUser(profile);
    return profile;
  }, [fetchProfile]);

  const updateToken = useCallback((newToken) => {
    if (newToken) {
      saveStoredToken(newToken, true);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        ready,
        loading: !ready,
        login,
        logout,
        fetchWithAuth,
        refreshProfile,
        updateToken,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
