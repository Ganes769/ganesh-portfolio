"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initAnalytics, trackCVDownload } from "@/lib/analytics";

export default function PortfolioAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    initAnalytics();
    function onDownload(event: MouseEvent) {
      if (event.target instanceof Element && event.target.closest('a[download][href="/ganesh-gnawali.pdf"]')) {
        trackCVDownload(pathname.startsWith("/contact") ? "contact" : "about");
      }
    }
    document.addEventListener("click", onDownload);
    return () => document.removeEventListener("click", onDownload);
  }, [pathname]);

  return null;
}
