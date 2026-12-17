import { Check, Droplets, Gauge, Info, Layers, Palette, Ruler, Sparkles, Thermometer } from "lucide-react";
import { useMemo, useState } from "react";
import { COUNTERTOPS, FACADES, getRecommendation } from "../data/configurator";
import { cn, formatPrice } from "../lib/utils";
import Reveal, { SectionHeading } from "./Reveal";

function SwatchOption({ item, active, onSelect, tile = false }) {
  const check = (
    <span
      className={cn(
        "grid h-5 w-5 shrink-0 place-items-center rounded-full border transition",
        active ? "border-accent bg-accent text-white" : "border-line text-transparent group-hover:border-ink/25"
      )}
      aria-hidden="true"
    >
      <Check className="h-3 w-3" strokeWidth={3} />
    </span>
  );

  const interactive =
    "group rounded-2xl border text-left transition-all duration-200 focus-visible:ring-4 focus-visible:ring-accent/20";
  const state = active ? "border-accent bg-card shadow-soft ring-2 ring-accent/15" : "border-line bg-card hover:border-ink/25 hover:shadow-soft";

  if (tile) {
    return (
      <button type="button" onClick={onSelect} aria-pressed={active} className={cn(interactive, state, "relative p-3")}>
        <span className={cn("block h-16 w-full rounded-xl border border-line/70", item.texture)} aria-hidden="true" />
        <span className="mt-2.5 block text-[13px] font-semibold leading-tight text-ink">{item.name}</span>
        <span className="mt-1 block text-[11px] leading-tight text-muted">{item.subtitle}</span>
        <span className="absolute right-2 top-2">{check}</span>
      </button>
    );
  }

  return (
    <button type="button" onClick={onSelect} aria-pressed={active} className={cn(interactive, state, "flex items-center gap-3 p-3")}>
      <span className={cn("h-12 w-12 shrink-0 rounded-xl border border-line/70", item.texture)} aria-hidden="true" />
      <span className="min-w-0 flex-1">
        <span className="block text-[13.5px] font-semibold leading-tight text-ink">{item.name}</span>
        <span className="mt-1 block text-[11.5px] leading-tight text-muted">{item.subtitle}</span>
      </span>
      {check}
    </button>
  );
}

/** Схематичный «фронтальный вид» кухни из выбранных текстур. */
function KitchenPreview({ facade, countertop }) {
  const door = (index) => (
    <div
      key={index}
      className={cn(
        "relative flex-1 rounded-[3px] border border-black/[0.12] shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
        facade.texture
      )}
    >
      <span className="absolute left-[12%] h-[3px] w-[30%] rounded-full bg-black/35" aria-hidden="true" />
    </div>
  );

  return (
    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl border border-line bg-[#D8CFBE]">
      {/* Стена */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#EAE2D4] to-[#CFC4B0]" aria-hidden="true" />

      {/* Верхний ярус: шкафы слева и справа, вытяжка по центру */}
      <div className="absolute inset-x-[6%] top-[6%] flex h-[23%] items-stretch gap-[1.2%]">
        <div className={cn("relative flex-1 rounded-[3px] border border-black/[0.12] shadow-[0_4px_8px_-2px_rgba(0,0,0,0.3)]", facade.texture)}>
          <span className="absolute bottom-[10%] left-[12%] h-[3px] w-[30%] rounded-full bg-black/35" aria-hidden="true" />
        </div>

        {/* Вытяжка */}
        <div className="relative w-[19%] shrink-0" aria-hidden="true">
          <span className="absolute left-1/2 top-0 h-[56%] w-[46%] -translate-x-1/2 rounded-t-[3px] border border-black/[0.18] bg-gradient-to-b from-[#C7C5BF] to-[#96948E] shadow-[0_2px_5px_-2px_rgba(0,0,0,0.35)]" />
          <span className="absolute inset-x-0 bottom-0 h-[44%] rounded-b-[3px] border border-black/[0.2] bg-gradient-to-b from-[#DAD8D1] to-[#A5A39C] shadow-[0_4px_8px_-2px_rgba(0,0,0,0.35)]">
            <span className="absolute inset-x-[14%] bottom-[16%] h-[16%] rounded-full bg-black/25" />
          </span>
        </div>

        {/* Правый шкаф: увеличенный зазор до вытяжки, чтобы элементы не наезжали */}
        <div className={cn("relative ml-[0.8%] flex-1 rounded-[3px] border border-black/[0.12] shadow-[0_4px_8px_-2px_rgba(0,0,0,0.3)]", facade.texture)}>
          <span className="absolute bottom-[10%] left-[12%] h-[3px] w-[30%] rounded-full bg-black/35" aria-hidden="true" />
        </div>
      </div>

      {/* Тень от верхних секций */}
      <div className="absolute inset-x-[6%] top-[28.8%] h-[3.6%] bg-gradient-to-b from-black/25 to-transparent" aria-hidden="true" />

      {/* Подсветка рабочей зоны */}
      <div className="absolute inset-x-[6%] top-[32.6%] h-[1.8%] rounded-full bg-accent/60" aria-hidden="true" />

      {/* Фартук из того же материала, что столешница */}
      <div
        className={cn("absolute inset-x-[6%] top-[35%] h-[6%] rounded-[2px] border border-black/[0.16] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.25)]", countertop.texture)}
        aria-hidden="true"
      />

      {/* Столешница */}
      <div
        className={cn(
          "absolute inset-x-[2.5%] top-[41%] h-[8%] overflow-hidden rounded-[3px] border border-black/[0.15] shadow-[0_8px_18px_-4px_rgba(0,0,0,0.55)]",
          countertop.texture
        )}
      >
        <span className="absolute inset-x-0 bottom-0 h-[30%] bg-black/20" aria-hidden="true" />
        <span className="absolute inset-x-0 top-0 h-[22%] bg-white/25" aria-hidden="true" />
        <span className="absolute left-[12%] top-1/2 h-[42%] w-[12%] -translate-y-1/2 rounded-[2px] bg-black/25" aria-hidden="true" />
        <span className="absolute right-[15%] top-1/2 h-[38%] w-[9%] -translate-y-1/2 rounded-full bg-black/28" aria-hidden="true" />
      </div>

      {/* Нижний ярус */}
      <div className="absolute inset-x-[2.5%] top-[49%] flex h-[36%] gap-[1.2%]">{[0, 1, 2, 3].map(door)}</div>

      {/* Цоколь и пол */}
      <div className="absolute inset-x-[2.5%] top-[85%] h-[3%] rounded-b-[2px] bg-[#3D3830]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-[12%] bg-[#BDB29C]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-[12%] h-[1%] bg-black/35" aria-hidden="true" />

      {/* Световой акцент */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/[0.06] via-transparent to-white/[0.18]" aria-hidden="true" />
    </div>
  );
}

const TONES = {
  perfect: { wrapper: "border-accent/30 bg-accent-soft", title: "text-accent-dark", icon: Sparkles, iconClass: "text-accent" },
  note: { wrapper: "border-line bg-sand", title: "text-ink", icon: Info, iconClass: "text-muted" },
  warning: { wrapper: "border-amber-300/70 bg-amber-50", title: "text-amber-900", icon: Info, iconClass: "text-amber-600" },
};

export default function Configurator() {
  const [facadeId, setFacadeId] = useState(FACADES[0].id);
  const [countertopId, setCountertopId] = useState(COUNTERTOPS[0].id);

  const facade = useMemo(() => FACADES.find((item) => item.id === facadeId) ?? FACADES[0], [facadeId]);
  const countertop = useMemo(() => COUNTERTOPS.find((item) => item.id === countertopId) ?? COUNTERTOPS[0], [countertopId]);
  const recommendation = useMemo(() => getRecommendation(facade, countertop), [facade, countertop]);

  const tone = TONES[recommendation.tone] ?? TONES.note;
  const perMeter = facade.pricePerMeter + countertop.pricePerMeter;

  return (
    <section id="materials" className="border-b border-line bg-cream">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Конфигуратор материалов"
            title="Соберите сочетание"
            subtitle="Выберите фасад и столешницу — сразу обновится живой мудборд с характеристиками износостойкости и рекомендацией дизайнера. Этот же набор образцов мы привозим на замер."
          />
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-8">
          <Reveal className="space-y-7">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Layers className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
                <h3 className="text-[15px] font-bold text-ink">Цвет и материал фасада</h3>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {FACADES.map((item) => (
                  <SwatchOption key={item.id} item={item} active={item.id === facadeId} onSelect={() => setFacadeId(item.id)} />
                ))}
              </div>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2">
                <Ruler className="h-[18px] w-[18px] text-accent" aria-hidden="true" />
                <h3 className="text-[15px] font-bold text-ink">Столешница</h3>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-3">
                {COUNTERTOPS.map((item) => (
                  <SwatchOption
                    key={item.id}
                    item={item}
                    tile
                    active={item.id === countertopId}
                    onSelect={() => setCountertopId(item.id)}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-sand/70 p-4">
              <div className="flex items-center gap-2 text-[12.5px] font-semibold text-ink">
                <Palette className="h-4 w-4 text-accent" aria-hidden="true" />
                Ориентир по цене выбранного сочетания
              </div>
              <p className="mt-2 font-mono text-[22px] font-bold leading-none text-accent">{formatPrice(perMeter)}</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
                за метр погонный гарнитура с корпусом, фурнитурой и столешницей. Точная цена — после замера, погрешность до 8%.
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-soft lg:sticky lg:top-24">
              <div className="p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-[15px] font-bold text-ink">Ваш мудборд</h3>
                  <span className="font-mono text-[11.5px] text-muted">live-превью</span>
                </div>
                <KitchenPreview facade={facade} countertop={countertop} />

                <dl className="mt-4 divide-y divide-line/70">
                  <div className="flex items-start justify-between gap-4 py-2.5">
                    <dt className="text-[12.5px] text-muted">Фасад</dt>
                    <dd className="text-right font-mono text-[12.5px] font-medium text-ink">{facade.name}</dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 py-2.5">
                    <dt className="text-[12.5px] text-muted">Столешница</dt>
                    <dd className="text-right font-mono text-[12.5px] font-medium text-ink">{countertop.name}</dd>
                  </div>
                </dl>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-xl border border-line bg-sand/60 p-3">
                    <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                      <Gauge className="h-3.5 w-3.5" aria-hidden="true" /> Износостойкость
                    </p>
                    <p className="mt-1.5 text-[13px] font-semibold text-ink">{facade.wear}</p>
                    <span className="mt-2 block h-1.5 w-full overflow-hidden rounded-full bg-line">
                      <span className="block h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${facade.wearScore}%` }} />
                    </span>
                    <p className="mt-1.5 font-mono text-[11px] text-muted">{facade.wearScore} / 100 баллов</p>
                  </div>

                  <div className="space-y-2">
                    <p className="flex items-center gap-1.5 rounded-xl border border-line bg-sand/60 px-3 py-2 text-[11.5px] text-muted">
                      <Droplets className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                      {facade.water}
                    </p>
                    <p className="flex items-center gap-1.5 rounded-xl border border-line bg-sand/60 px-3 py-2 text-[11.5px] text-muted">
                      <Thermometer className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                      {countertop.heat}
                    </p>
                    <p className="flex items-center gap-1.5 rounded-xl border border-line bg-sand/60 px-3 py-2 text-[11.5px] text-muted">
                      <Ruler className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                      Толщина камня: <span className="font-mono">{countertop.thickness}</span>
                    </p>
                  </div>
                </div>

                <div className={cn("mt-4 rounded-2xl border p-4", tone.wrapper)}>
                  <p className={cn("flex items-center gap-2 text-[13px] font-bold", tone.title)}>
                    <tone.icon className={cn("h-4 w-4 shrink-0", tone.iconClass)} aria-hidden="true" />
                    Рекомендация дизайнера: {recommendation.title}
                  </p>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-ink/80">{recommendation.text}</p>
                </div>

                <div className="mt-3 space-y-1.5 text-[11.5px] leading-relaxed text-muted">
                  <p>
                    <span className="font-semibold text-ink/80">Уход за фасадом: </span>
                    {facade.care}
                  </p>
                  <p>
                    <span className="font-semibold text-ink/80">Уход за столешницей: </span>
                    {countertop.care}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
