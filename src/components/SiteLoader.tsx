"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function SiteLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const alreadyShown = sessionStorage.getItem("ast_loader_shown");
    if (alreadyShown) return;

    sessionStorage.setItem("ast_loader_shown", "1");
    const showTimer = setTimeout(() => setVisible(true), 0);
    const hideTimer = setTimeout(() => setVisible(false), 600);
    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] bg-[var(--bg)] flex flex-col items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
            AST Solutions
          </span>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">Preparing your journey…</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
