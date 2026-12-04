"use client";

import { useLayoutEffect, useRef } from "react";

export function ArticleSidebar({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const sidebar = ref.current;
    if (!sidebar) return;
    const measure = () => {
      sidebar.style.setProperty("--article-sidebar-height", `${sidebar.offsetHeight}px`);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(sidebar);
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      ref={ref}
      className="self-start lg:sticky lg:max-h-[calc(100dvh-10rem)] lg:overflow-y-auto"
      // Center within the reading area below the fixed 7rem navigation.
      // Long outlines stay below the header and scroll within the sidebar.
      style={{ top: "max(8.5rem, calc(50dvh + 3.5rem - var(--article-sidebar-height, 16rem) / 2))" }}
    >
      {children}
    </aside>
  );
}
