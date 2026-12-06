import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return visible ? (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      className="enter-motion fixed bottom-24 right-6 z-50 grid h-11 w-11 place-items-center rounded-full bg-foreground text-background shadow-lg hover:opacity-90"
      aria-label="Back to top"
    >
      <ArrowUp size={18} aria-hidden="true" />
    </button>
  ) : null;
}
