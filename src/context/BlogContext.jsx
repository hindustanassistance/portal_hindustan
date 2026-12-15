import React, { createContext, useContext, useState, useCallback } from 'react';
import { websiteApi, endpoints } from '../api/client';

const BlogContext = createContext(null);

export function useBlogs() {
  return useContext(BlogContext);
}

export function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState([]);
  const [pagination, setPagination] = useState({ count: 0, next: null, previous: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadBlogs = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const cleanParams = Object.fromEntries(
        Object.entries(params).filter(([, v]) => v !== '' && v !== null && v !== undefined)
      );
      const res = await websiteApi.get(endpoints.blogs(), { params: cleanParams });
      const payload = res.data || {};
      const list = Array.isArray(payload.data) ? payload.data : (payload.results || []);
      const meta = payload.meta || {};
      const total = meta.total ?? payload.count ?? list.length;
      const currentPage = meta.current_page ?? 1;
      const lastPage = meta.last_page ?? 1;

      setBlogs(list);
      setPagination({
        count: total,
        next: currentPage < lastPage ? currentPage + 1 : (payload.next || null),
        previous: currentPage > 1 ? currentPage - 1 : (payload.previous || null),
      });
    } catch (err) {
      setError(err);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <BlogContext.Provider value={{ blogs, pagination, loading, error, loadBlogs }}>
      {children}
    </BlogContext.Provider>
  );
}
