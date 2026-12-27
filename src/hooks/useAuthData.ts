"use client";

import { useCallback, useEffect, useState } from "react";
import { authFetch } from "@/lib/auth-fetch";

interface State<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export function useAuthData<T>(path: string) {
  const [state, setState] = useState<State<T>>({ data: null, error: null, loading: true });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let cancelled = false;
    authFetch<T>(path)
      .then((data) => {
        if (!cancelled) setState({ data, error: null, loading: false });
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setState({
            data: null,
            error: err instanceof Error ? err.message : "Failed to load data",
            loading: false,
          });
        }
      });
    return () => {
      cancelled = true;
    };
  }, [path, version]);

  const refresh = useCallback(() => setVersion((v) => v + 1), []);

  return { ...state, refresh };
}