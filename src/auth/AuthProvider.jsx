import { useCallback, useEffect, useMemo, useState } from 'react';
import { AuthContext } from './authContext.js';
import { apiRequest } from '../utils/api.js';

// сайт узнаёт, кто вошёл, спрашивая сервер (GET /api/auth/me).
export default function AuthProvider({ children }) {
  const [client, setClient] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | ready

  useEffect(() => {
    const controller = new AbortController();
    apiRequest('/api/auth/me', { signal: controller.signal })
      .then((data) => setClient(data.client))
      .catch((error) => {
        if (error.name !== 'AbortError') setClient(null);
      })
      .finally(() => {
        if (!controller.signal.aborted) setStatus('ready');
      });
    return () => controller.abort();
  }, []);

  const login = useCallback(async (email, password) => {
    const data = await apiRequest('/api/auth/login', { method: 'POST', body: { email, password } });
    setClient(data.client);
    return data.client;
  }, []);

  const register = useCallback(async (fields) => {
    const data = await apiRequest('/api/auth/register', { method: 'POST', body: fields });
    setClient(data.client);
    return data.client;
  }, []);

  const logout = useCallback(async () => {
    await apiRequest('/api/auth/logout', { method: 'POST' });
    setClient(null);
  }, []);

  const value = useMemo(
    () => ({ client, status, login, register, logout }),
    [client, status, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
