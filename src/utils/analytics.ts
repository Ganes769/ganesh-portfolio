const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
const UTM_STORAGE_KEY = "portfolio_utm";

type UtmParams = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
};

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function isEnabled(): boolean {
  return Boolean(GA_ID && typeof window !== "undefined");
}

function readUtmsFromUrl(): UtmParams {
  const params = new URLSearchParams(window.location.search);
  const utms: UtmParams = {};

  (
    [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_content",
      "utm_term",
    ] as const
  ).forEach((key) => {
    const value = params.get(key);
    if (value) utms[key] = value;
  });

  return utms;
}

function persistUtms(utms: UtmParams): void {
  if (Object.keys(utms).length === 0) return;
  sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utms));
}

function getStoredUtms(): UtmParams {
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UtmParams) : {};
  } catch {
    return {};
  }
}

function getTrafficContext() {
  const utms = { ...getStoredUtms(), ...readUtmsFromUrl() };
  persistUtms(utms);

  return {
    ...utms,
    referrer: document.referrer || "(direct)",
    page_path: window.location.pathname + window.location.search,
  };
}

function loadGtagScript(measurementId: string): void {
  if (document.getElementById("ga4-gtag")) return;

  // Keep Consent Mode defaults from index.html; only define gtag if missing.
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer.push(args);
    };
  }

  const script = document.createElement("script");
  script.id = "ga4-gtag";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.appendChild(script);

  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    send_page_view: false,
    anonymize_ip: true,
  });
}

/** Call once on app start. No-ops if VITE_GA_MEASUREMENT_ID is missing. */
export function initAnalytics(): void {
  if (!isEnabled() || !GA_ID) return;

  loadGtagScript(GA_ID);
  persistUtms(readUtmsFromUrl());
  trackPageView();
}

export function trackPageView(path?: string): void {
  if (!isEnabled() || !GA_ID) return;

  const context = getTrafficContext();
  window.gtag("event", "page_view", {
    ...context,
    page_title: document.title,
    page_location: window.location.href,
    page_path: path ?? context.page_path,
  });
}

/** Fire when someone downloads the CV — shows up under Events → cv_download in GA4. */
export function trackCVDownload(source = "hero_button"): void {
  if (!isEnabled() || !GA_ID) return;

  const context = getTrafficContext();
  window.gtag("event", "cv_download", {
    event_category: "engagement",
    event_label: source,
    download_source: source,
    ...context,
  });
}
