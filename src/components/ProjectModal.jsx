import { ArrowRight, Clock, Layers, Maximize2, Ruler, Sofa, Wrench } from "lucide-react";
import Modal from "./Modal";
import { Button, Chip } from "./ui";
import { formatPrice } from "../lib/utils";

function MaterialLine({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-3 rounded-2xl border border-line bg-sand/60 p-3.5">
      <Icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent" aria-hidden="true" />
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
        <p className="mt-0.5 text-[13.5px] font-medium leading-snug text-ink">{value}</p>
      </div>
    </div>
  );
}

/** Подробная карточка проекта: фото, материалы, полная смета и CTA. */
export default function ProjectModal({ project, open, onClose, onWant }) {
  if (!project) return null;

  return (
    <Modal open={open} onClose={onClose} size="xl" labelledBy="project-modal-title" panelClassName="p-0">
      <div className="relative h-52 shrink-0 sm:h-64">
        <img src={project.image} alt={project.object} className="h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-cream/30 bg-cream/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-cream backdrop-blur">
              {project.style}
            </span>
            <span className="font-mono text-[12px] text-cream/85">Проект № {project.id.slice(0, 4).toUpperCase()}</span>
          </div>
          <h2 id="project-modal-title" className="mt-2.5 text-2xl text-cream sm:text-3xl">
            Кухня в {project.object}
          </h2>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap gap-2">
          <Chip>
            <Sofa className="h-3.5 w-3.5" /> Планировка: {project.layout}
          </Chip>
          <Chip>
            <Maximize2 className="h-3.5 w-3.5" /> Длина: <span className="font-mono">{project.length}</span>
          </Chip>
          <Chip>
            <Clock className="h-3.5 w-3.5" /> Срок: <span className="font-mono">{project.duration}</span>
          </Chip>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Материалы проекта</h3>
            <div className="mt-3 space-y-2.5">
              <MaterialLine icon={Layers} label="Фасады" value={project.materials.facades} />
              <MaterialLine icon={Ruler} label="Столешница" value={project.materials.countertop} />
              <MaterialLine icon={Wrench} label="Фурнитура" value={project.materials.hardware} />
            </div>

            <h3 className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Что решали в проекте</h3>
            <ul className="mt-3 space-y-2">
              {project.solves.map((item) => (
                <li key={item} className="flex gap-3 text-[13.5px] leading-snug text-ink/90">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-line bg-sand/50 p-4 sm:p-5">
            <div className="flex items-baseline justify-between">
              <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">Смета по проекту</h3>
              <span className="font-mono text-[11px] text-muted">{project.estimate.length} позиций</span>
            </div>

            <div className="mt-3 divide-y divide-line/70">
              {project.estimate.map((item) => (
                <div key={item.name} className="flex items-start justify-between gap-4 py-2.5">
                  <div className="min-w-0">
                    <p className="text-[13.5px] font-semibold leading-snug text-ink">{item.name}</p>
                    <p className="mt-0.5 text-[11.5px] leading-snug text-muted">{item.note}</p>
                  </div>
                  <span className="shrink-0 pt-0.5 font-mono text-[13px] font-medium text-ink">
                    {item.price === 0 ? <span className="text-accent">подарок</span> : formatPrice(item.price)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-accent/25 bg-accent-soft p-4">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[12px] font-semibold text-accent-dark">Итого «под ключ»</p>
                  <p className="mt-0.5 text-[11px] text-muted">С монтажом, доставкой и подключением техники</p>
                </div>
                <p className="font-mono text-2xl font-bold leading-none text-accent-dark sm:text-[28px]">
                  {formatPrice(project.price)}
                </p>
              </div>
            </div>

            <p className="mt-3 text-[11.5px] leading-relaxed text-muted">
              Цена зафиксирована на дату замера и не меняется в процессе производства — это условие прописано в договоре.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-muted">
            Хотите такую же кухню в своих размерах? Посчитаем смету за 15 минут.
          </p>
          <Button
            size="md"
            onClick={() => onWant?.(project)}
            iconRight={ArrowRight}
            className="w-full sm:w-auto"
            data-autofocus=""
          >
            Хочу похожую кухню
          </Button>
        </div>
      </div>
    </Modal>
  );
}
