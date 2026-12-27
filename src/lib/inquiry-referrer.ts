"use client";

import { useState, useEffect, useCallback } from "react";

const KEY = "mal-inquiry-referrer";

export function useInquiryReferrer() {
  const [referrer, setReferrerState] = useState("");

  useEffect(() => {
    try {
      setReferrerState(sessionStorage.getItem(KEY) || "");
    } catch {}
  }, []);

  const setReferrer = useCallback((r: string) => {
    const v = r.slice(0, 100);
    setReferrerState(v);
    try { sessionStorage.setItem(KEY, v); } catch {}
  }, []);

  const resetReferrer = useCallback(() => {
    setReferrerState("");
    try { sessionStorage.removeItem(KEY); } catch {}
  }, []);

  return { referrer, setReferrer, resetReferrer };
}

export function getStoredInquiryReferrer(): string {
  try {
    return sessionStorage.getItem(KEY) || "";
  } catch { return ""; }
}
