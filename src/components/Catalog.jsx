import { useMemo, useState } from "react";
import { ArrowRight, Clock } from "lucide-react";
import { PROJECT_FILTERS, PROJECTS } from "../data/projects";
import { cn, formatPrice } from "../lib/utils";
import Reveal, { SectionHeading } from "./Reveal";

const MATERIAL_ROWS = [
  ["Фасады", "facades"],
  ["Столешница", "countertop"],
  ["Фурнитура", "hardware"],
];

function ProjectCard({ project, onOpen }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/15 hover:shadow-lift">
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

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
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
    </article>
  );
}

export default function Catalog({ onOpenProject }) {
  const [filter, setFilter] = useState(PROJECT_FILTERS[0]);

  const projects = useMemo(
    () => (filter === PROJECT_FILTERS[0] ? PROJECTS : PROJECTS.filter((project) => project.style === filter)),
    [filter]
  );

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
              Показано <span className="font-mono font-semibold text-ink">{projects.length}</span> из{" "}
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

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index * 60, 240)}>
              <ProjectCard project={project} onOpen={onOpenProject} />
            </Reveal>
          ))}
        </div>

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
