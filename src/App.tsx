import { PortfolioShell } from "./HomeApp";
import Resume from "./pages/Resume";
import { BrowserRouter, MemoryRouter, Routes, Route } from "react-router-dom";
import PageSeo from "./components/PageSeo";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ArticlesPage from "./pages/Articles";
import { lazy, Suspense } from "react";
const Admin = lazy(() => import("./pages/Admin"));
const ArticlePage = lazy(() => import("./pages/Article"));

function AppRoutes() {
  return (
    <>
      <PageSeo />
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/kunal-resume" element={<Resume />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/articles/:slug" element={<Suspense fallback={<p role="status" className="p-10">Loading article…</p>}><ArticlePage /></Suspense>} />
        <Route path="/admin" element={<Suspense fallback={<p role="status" className="p-10">Loading admin…</p>}><Admin /></Suspense>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

const App = ({ url }: { url?: string }) => (
  <PortfolioShell>
    {url ? (
      <MemoryRouter
        initialEntries={[url]}
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRoutes />
      </MemoryRouter>
    ) : (
      <BrowserRouter
        future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
      >
        <AppRoutes />
      </BrowserRouter>
    )}
  </PortfolioShell>
);

export default App;
