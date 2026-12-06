import { createRoot, hydrateRoot } from "react-dom/client";
import type { ReactElement } from "react";
import HomeApp from "./HomeApp";
import "./index.css";
import { registerSW } from "virtual:pwa-register";

const root = document.getElementById("root")!;
const route = window.location.pathname.replace(/\/$/, "") || "/";
function renderApp(app: ReactElement) {
  // The admin starts fresh from live browser auth state.
  if (root.dataset.prerendered === route && route !== "/admin") hydrateRoot(root, app);
  else createRoot(root).render(app);
}

if (route === "/") renderApp(<HomeApp />);
else void import("./App").then(({ default: App }) => renderApp(<App />));

function registerOfflineSupport() {
  const register = () => registerSW({ immediate: true });
  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(register, { timeout: 2000 });
  } else {
    window.setTimeout(register, 0);
  }
}
if (document.readyState === "complete") registerOfflineSupport();
else window.addEventListener("load", registerOfflineSupport, { once: true });

// Vercel captures page views. Start the optional Firebase analytics after engagement.
if (import.meta.env.PROD && window.location.protocol === "https:") {
  const events = ["pointerdown", "keydown", "scroll"] as const;
  const startAnalytics = () => {
    for (const event of events) window.removeEventListener(event, startAnalytics);
    void import("./lib/firebase-app")
      .then(({ initializeAnalytics }) => initializeAnalytics())
      .catch(() => {});
  };
  for (const event of events) {
    window.addEventListener(event, startAnalytics, { passive: true, once: true });
  }
}
