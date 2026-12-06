import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

export interface DockItem {
  title: string;
  icon: ReactNode;
  href: string;
  onClick?: () => void;
  target?: string;
}

function DockLink({ item, onSelect }: { item: DockItem; onSelect?: () => void }) {
  return (
    <a
      href={item.href}
      aria-label={item.title}
      target={item.target}
      rel={item.target === "_blank" ? "noreferrer" : undefined}
      onClick={(event) => {
        if (item.onClick && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
          event.preventDefault();
          item.onClick();
        }
        onSelect?.();
      }}
      className="dock-icon group relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-secondary text-foreground"
    >
      <span aria-hidden="true" className="h-5 w-5">{item.icon}</span>
      <span aria-hidden="true" className="pointer-events-none absolute -top-9 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-border bg-card px-2 py-1 text-xs md:group-hover:block md:group-focus-visible:block">
        {item.title}
      </span>
    </a>
  );
}

export function FloatingDock({ items }: { items: DockItem[] }) {
  const [open, setOpen] = useState(false);
  return (
    <nav aria-label="Site navigation">
      <div className="relative md:hidden">
        {open && (
          <div id="mobile-site-links" className="enter-motion absolute inset-x-0 bottom-full mb-2 flex flex-col gap-2">
            {items.map((item) => <DockLink key={item.title} item={item} onSelect={() => setOpen(false)} />)}
          </div>
        )}
        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls={open ? "mobile-site-links" : undefined}
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-full border border-border bg-secondary"
        >
          {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </div>
      <div className="hidden items-center gap-3 rounded-2xl border border-border bg-card/95 px-3 py-2 md:flex">
        {items.map((item) => <DockLink key={item.title} item={item} />)}
      </div>
    </nav>
  );
}
