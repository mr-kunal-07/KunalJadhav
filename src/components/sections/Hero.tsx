
import { useRef, useState } from "react";
import { ArrowDown, FileText, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  { image: "developer", title: "I am a Developer", alt: "Kunal Jadhav, Full Stack Developer, in a white suit" },
  { image: "office", title: "Me In the Office", alt: "Kunal Jadhav working on a laptop in the office" },
  { image: "bike", title: "My 1st Love", alt: "Kunal Jadhav’s coding desk with a laptop and monitor" },
];
const PHOTO_SIZES = "(min-width: 768px) 384px, (min-width: 336px) 288px, calc(100vw - 48px)";

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const touchStart = useRef<number | null>(null);
  const slide = SLIDES[current];

  function selectSlide(index: number) {
    setInteracted(true);
    setCurrent(index);
  }

  function changeSlide(direction: number) {
    setInteracted(true);
    setCurrent((index) => (index + direction + SLIDES.length) % SLIDES.length);
  }

  return (
    <section id="home" className="hero section-container relative isolate flex items-center overflow-hidden">
      <div className="relative grid w-full items-center gap-10 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col">
          <p className="mb-2 text-sm uppercase text-muted-foreground">Hi, I'm</p>
          <h1 className="mb-4 text-5xl font-bold leading-tight md:text-6xl lg:text-7xl">
            <span className="gradient-text">Kunal Jadhav</span>
          </h1>
          <p className="mb-5">
            <span className="text-muted-foreground">I am a </span>Full Stack Developer
          </p>
          <p className="mb-6 max-w-md text-muted-foreground">
            I’m Kunal, a Full-Stack Developer building thoughtful web experiences.
            Currently crafting frontends at IDSSPL.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="hero-button-primary min-h-11">
              <ArrowDown size={16} aria-hidden="true" /> View my work
            </a>
            <a href="/kunal-resume" target="_blank" rel="noreferrer" className="hero-button-outline min-h-11">
              <FileText size={16} aria-hidden="true" /> My Resume
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div
            className="hero-photo relative aspect-square w-full max-w-72 overflow-hidden rounded-2xl border border-border md:max-w-96"
            role="region"
            aria-label="Portfolio photos"
            aria-roledescription="carousel"
            onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
            onTouchCancel={() => { touchStart.current = null; }}
            onTouchEnd={(event) => {
              if (touchStart.current === null) return;
              const delta = touchStart.current - event.changedTouches[0].clientX;
              touchStart.current = null;
              if (Math.abs(delta) > 40) changeSlide(delta > 0 ? 1 : -1);
            }}
          >
            <img
              key={slide.image}
              src={`/hero/${slide.image}-768.webp`}
              srcSet={`/hero/${slide.image}-384.webp 384w, /hero/${slide.image}-512.webp 512w, /hero/${slide.image}-768.webp 768w`}
              sizes={PHOTO_SIZES}
              alt={slide.alt}
              {...{ fetchpriority: current === 0 ? "high" : "auto" }}
              decoding="async"
              width={384}
              height={384}
              className={`h-full w-full object-contain ${interacted ? "hero-photo-enter" : ""}`}
            />
            <div className="absolute inset-x-0 bottom-3 text-center" aria-live="polite">
              <span className="rounded bg-foreground px-2 py-1 text-xs text-background">{slide.title}</span>
            </div>
            <button
              type="button"
              onClick={() => changeSlide(-1)}
              aria-label="Previous slide"
              className="absolute left-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-background text-foreground"
            >
              <ChevronLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => changeSlide(1)}
              aria-label="Next slide"
              className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-background text-foreground"
            >
              <ChevronRight size={18} aria-hidden="true" />
            </button>
            <div className="absolute inset-x-0 bottom-7 flex justify-center">
              {SLIDES.map((item, index) => (
                <button
                  type="button"
                  key={item.image}
                  onClick={() => selectSlide(index)}
                  aria-label={`Show ${item.title}`}
                  aria-pressed={current === index}
                  className="flex h-11 w-11 items-center justify-center rounded-full"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 rounded-full border border-background bg-foreground ${current === index ? "w-6" : "w-2"}`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
