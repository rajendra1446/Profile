"use client";

import { useEffect } from "react";
import { API_BASE_URL } from "@/lib/api";

const SESSION_KEY = "rc_visit_notified";

export function VisitTracker() {
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY)) return;
      window.sessionStorage.setItem(SESSION_KEY, "1");

      const payload = JSON.stringify({
        path: window.location.pathname || "/",
        referrer: document.referrer || "Direct",
      });

      void fetch(`${API_BASE_URL}/visits`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: payload,
        keepalive: true,
      }).catch(() => {
        // Silent failure — never interrupt visitor experience
      });
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, []);

  return null;
}

