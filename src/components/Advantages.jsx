import { BadgeCheck, Check, ClipboardCheck, Timer, TrendingDown, Wallet, X } from "lucide-react";
import Reveal, { SectionHeading } from "./Reveal";

const ROWS = [
  {
    icon: Wallet,
    criterion: "Цена",
    factory: "Цена производителя: без наценки за аренду салона, персонал и «витрину».",
    retail: "Наценка 30–40% на аренду в ТЦ, зарплаты менеджеров и склад.",
    saving: "−152 000 ₽ в среднем",
  },
  {
    icon: Timer,
    criterion: "Сроки",
    factory: "От 14 рабочих дней. Срок зафиксирован в договоре — за просрочку платим мы.",
    retail: "45–90 дней: посредник ждёт фабрику, фабрика — поставщика плиты.",
    saving: "быстрее на 30–75 дней",
  },
  {
    icon: BadgeCheck,
    criterion: "Фурнитура",
    factory: "Blum и Hettich по прямым контрактам, сертификаты и гарантия 5 лет.",
    retail: "Часто аналоги, которые продают «как Blum», без гарантии на механизмы.",
    saving: "гарантия 5 лет",
  },
  {
    icon: ClipboardCheck,
    criterion: "Контроль сборки",
    factory: "Сборка на своей фабрике, ОТК по 42 пунктам, фотоотчёт до отправки.",
    retail: "Сборка на аутсорсе: приёмку качества никто не контролирует.",
    saving: "42 пункта ОТК",
  },
];

const STATS = [
  { value: "1 200+", label: "кухонь изготовлено с 2014 года" },
  { value: "1 400 м²", label: "собственное производство в Москве" },
  { value: "4,9 / 5", label: "рейтинг по 187 отзывам" },
];

export default function Advantages() {
  return (
    <section id="why" className="border-b border-line bg-cream">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Преимущества производства"
            title="Почему напрямую с фабрики выгоднее, чем в мебельном ТЦ"
            subtitle="Мы не посредник: проектируем, изготавливаем и монтируем сами. Поэтому за одни и те же деньги вы получаете материалы классом выше."
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 overflow-hidden rounded-3xl border border-line bg-card shadow-soft">
            <div className="hidden border-b border-line bg-sand/70 lg:grid lg:grid-cols-[0.85fr_1.45fr_1.2fr]">
              <div className="px-6 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Критерий</div>
              <div className="flex items-center gap-2 px-6 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                FORMA — напрямую с производства
              </div>
              <div className="px-6 py-4 text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Мебельный ТЦ / салон</div>
            </div>

            {ROWS.map((row) => (
              <div key={row.criterion} className="border-b border-line last:border-0 lg:grid lg:grid-cols-[0.85fr_1.45fr_1.2fr]">
                <div className="flex items-center gap-3 border-b border-line/70 bg-sand/50 px-5 py-4 lg:border-0 lg:bg-transparent lg:px-6">
                  <row.icon className="h-[18px] w-[18px] shrink-0 text-accent" aria-hidden="true" />
                  <span className="text-[15px] font-bold text-ink">{row.criterion}</span>
                </div>

                <div className="flex gap-3 px-5 py-4 lg:bg-accent-soft/45 lg:px-6">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-white" aria-hidden="true">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <div>
                    <p className="text-[13.5px] leading-snug text-ink/90">{row.factory}</p>
                    <p className="mt-1.5 font-mono text-[11.5px] font-semibold text-accent">{row.saving}</p>
                  </div>
                </div>

                <div className="flex gap-3 border-t border-line/60 px-5 py-4 lg:border-0 lg:px-6">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-sand text-muted" aria-hidden="true">
                    <X className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <p className="text-[13.5px] leading-snug text-muted">{row.retail}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {STATS.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 70}>
              <div className="h-full rounded-2xl border border-line bg-card p-5 shadow-soft">
                <p className="flex items-center gap-2 font-mono text-[26px] font-bold leading-none text-ink">
                  {index === 0 ? <TrendingDown className="h-5 w-5 text-accent" aria-hidden="true" /> : null}
                  {stat.value}
                </p>
                <p className="mt-2 text-[12.5px] leading-snug text-muted">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
