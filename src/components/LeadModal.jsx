import { CalendarCheck } from "lucide-react";
import Modal from "./Modal";
import LeadForm from "./LeadForm";

/** Модалка записи на замер / консультацию дизайнера. */
export default function LeadModal({ open, onClose, title, subtitle, presetProject = null }) {
  return (
    <Modal open={open} onClose={onClose} size="lg" labelledBy="lead-modal-title">
      <div className="px-5 pb-6 pt-7 sm:px-8 sm:pb-8 sm:pt-9">
        <div className="mb-6 flex items-start gap-4 pr-10">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent">
            <CalendarCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 id="lead-modal-title" className="text-[22px] leading-tight sm:text-2xl">
              {title ?? "Вызвать замерщика"}
            </h2>
            <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
              {subtitle ?? "Бесплатный замер с образцами материалов и 3D-проект за 24 часа. Замерщик приедет в удобное время, в том числе в выходные."}
            </p>
          </div>
        </div>

        <LeadForm
          presetProject={presetProject}
          source={presetProject ? "Модалка: хочу похожую кухню" : "Модалка: вызвать замерщика"}
          submitLabel={presetProject ? "Хочу похожую кухню" : "Записаться на замер"}
        />
      </div>
    </Modal>
  );
}
