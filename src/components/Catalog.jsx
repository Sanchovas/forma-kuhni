import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { PROJECT_FILTERS, PROJECTS } from "../data/projects";
import { cn, formatPrice } from "../lib/utils";
import Reveal, { SectionHeading } from "./Reveal";
import { Button } from "./ui";

const MATERIAL_ROWS = [
  ["Фасады", "facades"],
  ["Столешница", "countertop"],
  ["Фурнитура", "hardware"],
];

const projectWord = (count) => {
  if (count % 10 === 1 && count % 100 !== 11) return "проект";
  if ([2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)) return "проекта";
  return "проектов";
};

function ProjectCard({ project, onOpen }) {
  return (
    <article className="group relative flex h-full flex-1 flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/15 hover:shadow-lift">
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Открыть смету проекта: кухня в ${project.object}`}
        className="absolute inset-0 z-20 rounded-3xl focus-visible:ring-4 focus-visible:ring-accent/25"
      />

      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <img
          src={project.image}
          alt={`Кухня в ${project.object} — ${project.materials.facades}`}
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.06]"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-full border border-cream/25 bg-ink/60 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur-md">
          {project.style}
        </span>
        <span className="absolute right-3 top-3 rounded-full bg-cream/92 px-3 py-1 font-mono text-[11.5px] font-semibold text-ink backdrop-blur-md">
          {project.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[17px] leading-snug">{project.object}</h3>
        <p className="mt-1 text-[12.5px] text-muted">
          {project.layout} планировка • {project.length}
        </p>

        <dl className="mt-4 space-y-2 border-t border-line pt-4">
          {MATERIAL_ROWS.map(([label, key]) => (
            <div key={key} className="flex gap-3 text-[12.5px] leading-snug">
              <dt className="w-[76px] shrink-0 text-muted">{label}</dt>
              <dd className="font-medium text-ink/85">{project.materials[key]}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto">
          <div className="flex items-end justify-between gap-3 border-t border-line pt-4">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">Срок</p>
              <p className="mt-0.5 flex items-center gap-1.5 font-mono text-[12.5px] font-medium text-ink">
                <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {project.duration}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">Под ключ</p>
              <p className="mt-0.5 font-mono text-[19px] font-bold leading-none text-accent">{formatPrice(project.price)}</p>
            </div>
          </div>

          <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent transition-all group-hover:gap-2.5">
            Смотреть смету
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  );
}

export default function Catalog({ onOpenProject }) {
  const [filter, setFilter] = useState(PROJECT_FILTERS[0]);
  const [expanded, setExpanded] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const trackRef = useRef(null);

  const projects = useMemo(
    () => (filter === PROJECT_FILTERS[0] ? PROJECTS : PROJECTS.filter((project) => project.style === filter)),
    [filter]
  );

  useEffect(() => {
    setExpanded(false);
    setActiveSlide(0);
    if (trackRef.current) trackRef.current.scrollLeft = 0;
  }, [filter]);

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;
    const first = track.children[0];
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap) || 0;
    const step = first.getBoundingClientRect().width + gap;
    if (!step) return;
    const index = Math.round(track.scrollLeft / step);
    setActiveSlide(Math.max(0, Math.min(projects.length - 1, index)));
  };

  const goToSlide = (index) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(projects.length - 1, index));
    const target = track.children[clamped];
    if (!target) return;
    const trackRect = track.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const paddingLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
    const left = track.scrollLeft + targetRect.left - trackRect.left - paddingLeft;
    track.scrollTo({ left, behavior: "smooth" });
    setActiveSlide(clamped);
  };

  const hiddenCount = Math.max(0, projects.length - 3);

  return (
    <section id="catalog" className="border-y border-line bg-sand">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Каталог"
              title="Реализованные проекты кухонь"
              subtitle="Реальные кухни из Москвы и МО: с полной сметой, материалами и сроком изготовления. Нажмите на проект — покажем, из чего сложилась цена."
            />
          </Reveal>

          <Reveal delay={80} className="shrink-0">
            <p className="text-[13px] text-muted">
              Найдено <span className="font-mono font-semibold text-ink">{projects.length}</span> из{" "}
              <span className="font-mono font-semibold text-ink">{PROJECTS.length}</span> проектов
            </p>
          </Reveal>
        </div>

        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Фильтр проектов по стилю"
            className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {PROJECT_FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item)}
                  className={cn(
                    "shrink-0 rounded-full border px-4 py-2 text-[13.5px] font-semibold transition-all duration-200 focus-visible:ring-4 focus-visible:ring-accent/20",
                    active
                      ? "border-accent bg-accent text-white shadow-[0_10px_24px_-14px_rgba(184,107,67,0.9)]"
                      : "border-line bg-card text-muted hover:border-ink/20 hover:text-ink"
                  )}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="no-scrollbar -mx-4 mt-6 flex items-stretch snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0 md:snap-none"
        >
          {projects.map((project, index) => {
            const hiddenOnDesktop = !expanded && index >= 3;
            return (
              <Reveal
                key={project.id}
                delay={Math.min(index * 60, 240)}
                className={cn("flex w-[85vw] shrink-0 snap-start flex-col md:w-auto", hiddenOnDesktop && "md:hidden")}
              >
                <ProjectCard project={project} onOpen={onOpenProject} />
              </Reveal>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 md:hidden">
          <button
            type="button"
            onClick={() => goToSlide(activeSlide - 1)}
            disabled={activeSlide === 0}
            aria-label="Предыдущий проект"
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-[16px] leading-none text-ink transition hover:border-ink/25 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:ring-4 focus-visible:ring-accent/20"
          >
            ←
          </button>
          <p className="font-mono text-[12px] text-muted" aria-live="polite">
            <span className="font-semibold text-ink">{activeSlide + 1}</span> / {projects.length}
          </p>
          <button
            type="button"
            onClick={() => goToSlide(activeSlide + 1)}
            disabled={activeSlide >= projects.length - 1}
            aria-label="Следующий проект"
            className="grid h-9 w-9 place-items-center rounded-full border border-line bg-card text-[16px] leading-none text-ink transition hover:border-ink/25 disabled:cursor-not-allowed disabled:opacity-35 focus-visible:ring-4 focus-visible:ring-accent/20"
          >
            →
          </button>
        </div>

        {hiddenCount > 0 ? (
          <div className="mt-8 hidden justify-center md:flex">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
            >
              {expanded ? "Свернуть до 3" : `Показать ещё ${hiddenCount} ${projectWord(hiddenCount)}`}
            </Button>
          </div>
        ) : null}

        <Reveal delay={100}>
          <p className="mt-8 text-[13px] leading-relaxed text-muted">
            Не нашли похожую планировку? Мы изготовили более 1 200 кухонь — покажем проекты по вашей геометрии помещения на
            бесплатной консультации.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
