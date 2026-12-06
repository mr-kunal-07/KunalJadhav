import { ThemeProvider } from "next-themes";
import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import Index from "./pages/Index";

const VercelMetrics = lazy(() => import("./components/VercelMetrics"));

function ProductionMetrics() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    setEnabled(import.meta.env.PROD && window.location.protocol === "https:");
  }, []);
  return enabled ? <Suspense fallback={null}><VercelMetrics /></Suspense> : null;
}

export function PortfolioShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      {children}
      <ProductionMetrics />
    </ThemeProvider>
  );
}

export default function HomeApp() {
  return <PortfolioShell><Index /></PortfolioShell>;
}
