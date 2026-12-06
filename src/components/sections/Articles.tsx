import { ArrowRight } from "lucide-react";
import { useInView } from "react-intersection-observer";
import ArticleList from "@/components/ArticleList";
import SectionHeading from "@/components/SectionHeading";

export default function Articles() {
  const { ref, inView } = useInView({ rootMargin: "400px 0px", triggerOnce: true, fallbackInView: true });
  return (
    <section ref={ref} id="articles" className="section-container" aria-labelledby="articles-heading">
      <div id="articles-heading">
        <SectionHeading title="Articles" subtitle="Notes, ideas, and lessons from building for the web." />
      </div>
      <ArticleList limit={3} ready={inView} />
      <div className="mt-8 flex justify-center">
        <a href="/articles" className="hero-button-outline">
          Explore articles <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
