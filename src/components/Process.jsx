import { BadgeCheck, CalendarCheck, FileText, Mail, MapPin, PencilRuler, PhoneCall, Ruler, Truck } from "lucide-react";
import LeadForm from "./LeadForm";
import Reveal, { SectionHeading } from "./Reveal";

const STEPS = [
  {
    icon: PhoneCall,
    title: "Заявка и звонок",
    meta: "15 минут",
    text: "Отвечаем в течение 15 минут, уточняем размеры, планировку и удобное время приезда замерщика.",
  },
  {
    icon: PencilRuler,
    title: "Замер с образцами",
    meta: "24 часа",
    text: "Дизайнер-замерщик привозит 20+ текстур материалов, снимает точные размеры и делает 3D-проект за 24 часа.",
  },
  {
    icon: FileText,
    title: "Договор и производство",
    meta: "от 14 дней",
    text: "Фиксируем цену и срок в договоре, вносите предоплату 30% — запускаем производство на своей фабрике.",
  },
  {
    icon: Truck,
    title: "Монтаж за 1 день",
    meta: "1 день",
    text: "Привозим, собираем и подключаем технику за один день, вывозим упаковку и убираем после себя.",
  },
];

const BENEFITS = [
  "Замер бесплатный и без обязательств — можно просто примерить материалы",
  "Привозим реальные образцы: 4 фасада, 3 столешницы и 12 декоров плиты",
  "3D-проект вашей кухни в подарок, даже если решите не заказывать",
  "На месте считаем смету с точностью до рубля и бронируем цену на 14 дней",
];

const CONTACTS = [
  { icon: MapPin, label: "Шоурум", value: "г. Москва, ул. Производственная, 12, стр. 4" },
  { icon: Ruler, label: "Производство", value: "г. Москва, ул. Производственная, 12, стр. 4" },
  { icon: Mail, label: "Почта", value: "info@forma-kuhni.ru" },
];

export default function Process() {
  return (
    <section id="steps" className="border-b border-line bg-sand">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Этапы работы"
            title="От заявки на замер до монтажа за 1 день"
            subtitle="Прозрачный процесс без скрытых платежей: вы всегда знаете, на каком этапе ваша кухня и что будет дальше."
          />
        </Reveal>

        <div className="relative mt-10">
          <div className="absolute left-[27px] top-6 hidden h-[calc(100%-3rem)] w-px bg-line sm:block lg:left-0 lg:top-[34px] lg:h-px lg:w-full" aria-hidden="true" />

          <ol className="relative grid gap-5 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <Reveal key={step.title} delay={index * 80} as="li">
                <div className="flex h-full gap-4 rounded-3xl border border-line bg-card p-5 shadow-soft lg:flex-col lg:gap-0">
                  <div className="relative z-10 flex shrink-0 items-center gap-3 lg:mb-4">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line bg-sand text-accent">
                      <step.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[13px] font-bold text-accent lg:hidden">0{index + 1}</span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="hidden font-mono text-[12px] font-bold text-accent lg:inline">0{index + 1}</span>
                      <h3 className="text-[16px] leading-snug">{step.title}</h3>
                    </div>
                    <p className="mt-1 font-mono text-[11.5px] font-semibold uppercase tracking-[0.1em] text-muted">{step.meta}</p>
                    <p className="mt-3 text-[13px] leading-relaxed text-muted">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.05fr] lg:gap-8">
          <Reveal>
            <div className="rounded-3xl border border-line bg-card p-6 shadow-soft sm:p-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.12em] text-accent-dark">
                <CalendarCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Бесплатно
              </span>
              <h3 className="mt-5 text-2xl leading-tight sm:text-3xl">Вызвать дизайнера-замерщика с образцами материалов</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                Приедем в удобное время, включая выходные, и привезём образцы фасадов, столешниц и фурнитуры. Замер ни к чему не
                обязывает — вы получите 3D-проект и точную смету.
              </p>

              <ul className="mt-6 space-y-3">
                {BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex gap-3 text-[13.5px] leading-snug text-ink/90">
                    <BadgeCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-2.5 border-t border-line pt-6">
                {CONTACTS.map((contact) => (
                  <div key={contact.label} className="flex items-start gap-3">
                    <contact.icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">{contact.label}</p>
                      <p className="text-[13.5px] font-medium text-ink">{contact.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-[12.5px] text-muted">
                <span className="font-mono">Замерщик работает ежедневно 09:00–21:00</span>
                <span className="font-mono">Выезд по Москве и МО — 0 ₽</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-line bg-card p-6 shadow-lift sm:p-7">
              <h3 className="text-xl leading-snug">Оставьте заявку на замер</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">Перезвоним в течение 15 минут и согласуем удобное время.</p>
              <div className="mt-6">
                <LeadForm source="Секция «Этапы»" submitLabel="Записаться на замер" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
