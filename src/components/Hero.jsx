import { ArrowRight, Clock, Percent, ShieldCheck, Sparkles, Timer } from "lucide-react";
import { Badge, Button } from "./ui";
import Reveal from "./Reveal";

const FACTS = [
  { icon: ShieldCheck, title: "Гарантия 5 лет", note: "на корпус и фурнитуру" },
  { icon: Percent, title: "Рассрочка 0%", note: "на 12 месяцев" },
  { icon: Timer, title: "3D-проект", note: "за 24 часа" },
];

const HERO_IMAGE = "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1200&q=80";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-32 h-[360px] w-[360px] rounded-full bg-accent/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-4 pb-16 pt-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:pb-24 lg:pt-16">
        <div>
          <Reveal>
            <Badge icon={Clock}>Срок изготовления от 14 рабочих дней по договору</Badge>
          </Reveal>

          <Reveal delay={60}>
            <h1 className="mt-6 text-[32px] leading-[1.06] sm:text-[44px] lg:text-[54px]">
              Кухни на заказ по индивидуальным размерам{" "}
              <span className="text-accent">напрямую с производства</span> —{" "}
              <span className="relative inline-block">
                <span className="relative z-10">без наценок салонов до 40%</span>
                <span className="absolute inset-x-0 bottom-[0.08em] z-0 h-[0.32em] bg-accent/18" aria-hidden="true" />
              </span>
            </h1>
          </Reveal>

          <Reveal delay={120}>
            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted sm:text-[17px]">
              Проектируем с точностью до миллиметра, используем австрийскую фурнитуру Blum и привозим образцы материалов к вам домой
              на бесплатный замер.
            </p>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href="#calculator" size="lg" iconRight={ArrowRight}>
                Рассчитать стоимость за 1 минуту
              </Button>
              <Button href="#catalog" size="lg" variant="secondary" icon={Sparkles}>
                Смотреть проекты
              </Button>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <dl className="mt-10 grid grid-cols-1 gap-x-6 gap-y-5 border-t border-line pt-7 sm:grid-cols-3">
              {FACTS.map((fact) => (
                <div key={fact.title} className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-card text-accent">
                    <fact.icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-[15px] font-bold leading-tight text-ink">{fact.title}</dt>
                    <dd className="mt-0.5 text-[12px] leading-tight text-muted">{fact.note}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={140} className="relative">
          <div className="relative overflow-hidden rounded-[30px] border border-line bg-card shadow-lift">
            <img
              src={HERO_IMAGE}
              alt="Современная кухня в минимализме, изготовленная на производстве FORMA"
              className="aspect-[4/5] w-full object-cover sm:aspect-[5/5]"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" aria-hidden="true" />

            <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-cream/15 bg-ink/72 p-4 backdrop-blur-xl sm:inset-x-4 sm:bottom-4 sm:p-5">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-cream/65">Реализованный проект</p>
              <p className="mt-2 font-mono text-[13px] font-medium text-cream">ЖК Сердце Столицы • 4,2 м • Эмаль + Кварц</p>
              <p className="mt-1.5 font-mono text-[26px] font-bold leading-none text-cream sm:text-[30px]">285 000 ₽</p>
            </div>
          </div>

          <div className="absolute -left-3 top-6 hidden rounded-2xl border border-line bg-card/95 px-4 py-3 shadow-lift backdrop-blur sm:block">
            <p className="font-mono text-[22px] font-bold leading-none text-ink">14</p>
            <p className="mt-1 text-[10.5px] font-medium leading-tight text-muted">
              рабочих дней
              <br />
              по договору
            </p>
          </div>

          <div className="absolute -right-2 bottom-24 hidden rounded-2xl border border-line bg-card/95 px-4 py-3 shadow-lift backdrop-blur lg:block">
            <p className="text-[11px] font-semibold text-ink">Экономия против ТЦ</p>
            <p className="mt-1 font-mono text-[18px] font-bold leading-none text-accent">≈ 152 000 ₽</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
