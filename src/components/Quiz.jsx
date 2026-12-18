import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CircleCheck, Gem, Mail, RotateCcw, Send, Sparkles, User } from "lucide-react";
import { HEIGHTS, LAYOUTS, LENGTH_MAX, LENGTH_MIN, QUIZ_STEP_TITLES, SEGMENTS, calculatePrice } from "../data/quiz";
import { cn, formatDecimal, formatPrice, isValidName, isValidPhone, submitLead } from "../lib/utils";
import { LayoutIcon } from "./LayoutIcons";
import { getContactNote, getMessengerName } from "./BrandIcons";
import { Badge, Button, Spinner } from "./ui";
import Reveal, { SectionHeading } from "./Reveal";
import { Field, FormError, MessengerPicker, PhoneInput, TextInput } from "./fields";

const INCLUDED = [
  "Замер и 3D-проект — бесплатно",
  "Доставка и монтаж за 1 день",
  "Фурнитура Blum, гарантия 5 лет",
  "Фиксированная цена в договоре",
];

function OptionCard({ active, onClick, children, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "relative flex flex-col rounded-2xl border p-4 text-left transition-all duration-200 focus-visible:ring-4 focus-visible:ring-accent/20",
        active ? "border-accent bg-accent-soft/60 shadow-soft ring-2 ring-accent/15" : "border-line bg-card hover:border-ink/25 hover:shadow-soft",
        className
      )}
    >
      {active ? (
        <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-accent text-white" aria-hidden="true">
          <Check className="h-3 w-3" strokeWidth={3} />
        </span>
      ) : null}
      {children}
    </button>
  );
}

export default function Quiz() {
  const [step, setStep] = useState(0);
  const [layoutId, setLayoutId] = useState("corner");
  const [length, setLength] = useState(4.2);
  const [heightId, setHeightId] = useState("standard");
  const [segmentId, setSegmentId] = useState("optimal");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [messenger, setMessenger] = useState("telegram");
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const result = useMemo(() => calculatePrice({ layoutId, length, heightId, segmentId }), [layoutId, length, heightId, segmentId]);

  const progress = status === "sent" ? 100 : ((step + 1) / 4) * 100;

  const reset = () => {
    setStep(0);
    setLayoutId("corner");
    setLength(4.2);
    setHeightId("standard");
    setSegmentId("optimal");
    setName("");
    setPhone("");
    setMessenger("telegram");
    setErrors({});
    setStatus("idle");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!isValidName(name)) nextErrors.name = "Как к вам обращаться?";
    if (!isValidPhone(phone)) nextErrors.phone = "Введите номер полностью: +7 (___) ___-__-__";

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setStatus("sending");
    try {
      await submitLead({
        source: "Квиз расчёта стоимости",
        name: name.trim(),
        phone,
        messenger,
        parameters: {
          layout: result.layout.name,
          length: `${formatDecimal(length)} м`,
          height: result.height.name,
          segment: `${result.segment.name} (${result.segment.materials})`,
        },
        estimate: `${formatPrice(result.low)} — ${formatPrice(result.high)}`,
      });
      setStatus("sent");
    } catch (error) {
      setStatus("idle");
      setErrors({ form: "Не удалось отправить. Напишите нам: info@forma-kuhni.ru" });
    }
  };

  return (
    <section id="calculator" className="border-b border-line bg-sand">
      <div className="mx-auto max-w-[1240px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Калькулятор"
            title="Рассчитайте стоимость за 1 минуту"
            subtitle="Ответьте на 3 вопроса и выберите, куда прислать смету"
            className="mx-auto"
          />
        </Reveal>

        <Reveal delay={80}>
          <div className="mx-auto mt-10 max-w-3xl overflow-hidden rounded-3xl border border-line bg-card shadow-lift">
            {/* Прогресс */}
            <div className="border-b border-line bg-sand/60 px-5 py-5 sm:px-7">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-accent">
                  {status === "sent" ? "Готово" : `Шаг ${step + 1} из 4`}
                </p>
                <p className="text-[13px] font-semibold text-ink">
                  {status === "sent"
                    ? messenger === "phone"
                      ? "Смета сформирована"
                      : "Смета отправлена"
                    : QUIZ_STEP_TITLES[step]}
                </p>
              </div>
              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-accent transition-all duration-500 ease-out" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <div className="p-5 sm:p-7">
              {status === "sent" ? (
                <div className="animate-pop py-4 text-center">
                  <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-accent-soft">
                    <CircleCheck className="h-10 w-10 text-accent" strokeWidth={2} />
                  </div>
                  <h3 className="mt-6 text-3xl">
                    {messenger === "phone" ? "Смета сформирована!" : "Смета сформирована и отправлена!"}
                  </h3>
                  <p className="mx-auto mt-3 max-w-lg text-[15px] leading-relaxed text-muted">
                    {name.trim() || "Друг"},{" "}
                    {messenger === "phone"
                      ? "дизайнер перезвонит на указанный номер в течение 15 минут, уточнит детали и забронирует подарок."
                      : `мы отправили расчёт в ${getMessengerName(messenger)} и продублируем SMS. Дизайнер свяжется с вами в течение 15 минут, уточнит детали и забронирует подарок.`}
                  </p>

                  <div className="mx-auto mt-6 max-w-lg rounded-2xl border border-accent/25 bg-accent-soft p-5 text-left">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-dark">Ваш ориентир «под ключ»</p>
                    <p className="mt-2 font-mono text-[26px] font-bold leading-none text-accent-dark sm:text-[30px]">
                      {formatPrice(result.low)} — {formatPrice(result.high)}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {[result.layout.name, `${formatDecimal(length)} м`, result.height.shortName, result.segment.name].map((item) => (
                        <span key={item} className="rounded-lg border border-accent/20 bg-card/70 px-2.5 py-1 font-mono text-[11.5px] text-accent-dark">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                    <Button variant="secondary" icon={RotateCcw} onClick={reset}>
                      Пройти расчёт заново
                    </Button>
                    <Button
                      variant="ghost"
                      href="mailto:info@forma-kuhni.ru"
                      icon={Mail}
                    >
                      Написать: info@forma-kuhni.ru
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* ---------------------------- Шаг 1 ---------------------------- */}
                  {step === 0 ? (
                    <div key="step-1" className="animate-menu">
                      <p className="text-[14px] text-muted">Выберите форму кухни — от неё зависит количество секций и цена.</p>
                      <div className="mt-5 grid gap-3 sm:grid-cols-2">
                        {LAYOUTS.map((layout) => (
                          <OptionCard key={layout.id} active={layout.id === layoutId} onClick={() => setLayoutId(layout.id)}>
                            <LayoutIcon type={layout.id} className="h-12 w-16 text-accent" />
                            <span className="mt-3 text-[15px] font-bold text-ink">{layout.name}</span>
                            <span className="mt-1 text-[12.5px] leading-snug text-muted">{layout.hint}</span>
                          </OptionCard>
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {/* ---------------------------- Шаг 2 ---------------------------- */}
                  {step === 1 ? (
                    <div key="step-2" className="animate-menu">
                      <p className="text-[14px] text-muted">Примерная длина гарнитура — измерьте самую длинную стену с мебелью.</p>

                      <div className="mt-6 rounded-2xl border border-line bg-sand/50 p-5">
                        <div className="flex items-end justify-between gap-4">
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Длина гарнитура</p>
                            <p className="mt-1 font-mono text-[34px] font-bold leading-none text-ink sm:text-[40px]">
                              {formatDecimal(length)} <span className="text-[20px] text-muted">м</span>
                            </p>
                          </div>
                          <p className="pb-1 text-right font-mono text-[12px] text-muted">
                            {formatDecimal(LENGTH_MIN)} м — {formatDecimal(LENGTH_MAX)} м
                          </p>
                        </div>

                        <input
                          type="range"
                          className="range-input mt-5"
                          min={LENGTH_MIN}
                          max={LENGTH_MAX}
                          step={0.1}
                          value={length}
                          onChange={(event) => setLength(Number(event.target.value))}
                          aria-label="Примерная длина гарнитура в метрах"
                        />
                        <div className="mt-2 flex justify-between font-mono text-[11px] text-muted">
                          <span>2,0 м</span>
                          <span>4,75 м</span>
                          <span>7,5 м</span>
                        </div>
                      </div>

                      <div className="mt-6">
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Высота гарнитура</p>
                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          {HEIGHTS.map((option) => (
                            <OptionCard key={option.id} active={option.id === heightId} onClick={() => setHeightId(option.id)}>
                              <span className="text-[15px] font-bold text-ink">{option.name}</span>
                              <span className="mt-1 text-[12.5px] leading-snug text-muted">{option.hint}</span>
                            </OptionCard>
                          ))}
                        </div>
                      </div>

                      <p className="mt-5 rounded-xl border border-line bg-card px-4 py-3 text-[12.5px] text-muted">
                        Текущий ориентир:{" "}
                        <span className="font-mono font-semibold text-accent">
                          {formatPrice(result.low)} — {formatPrice(result.high)}
                        </span>
                      </p>
                    </div>
                  ) : null}

                  {/* ---------------------------- Шаг 3 ---------------------------- */}
                  {step === 2 ? (
                    <div key="step-3" className="animate-menu">
                      <p className="text-[14px] text-muted">Выберите бюджетный сегмент — материалы можно поменять после замера.</p>
                      <div className="mt-5 space-y-3">
                        {SEGMENTS.map((segment) => (
                          <OptionCard key={segment.id} active={segment.id === segmentId} onClick={() => setSegmentId(segment.id)}>
                            <div className="flex flex-wrap items-center justify-between gap-2 pr-8">
                              <span className="text-[15px] font-bold text-ink">{segment.name}</span>
                              <span className="font-mono text-[13px] font-semibold text-accent">от {formatPrice(segment.pricePerMeter)} / м·п</span>
                            </div>
                            <span className="mt-1.5 font-mono text-[12px] text-muted">{segment.materials}</span>
                            <span className="mt-2 text-[12.5px] leading-relaxed text-muted">{segment.hint}</span>
                          </OptionCard>
                        ))}
                      </div>

                      <p className="mt-5 rounded-xl border border-line bg-card px-4 py-3 text-[12.5px] text-muted">
                        Текущий ориентир:{" "}
                        <span className="font-mono font-semibold text-accent">
                          {formatPrice(result.low)} — {formatPrice(result.high)}
                        </span>
                      </p>
                    </div>
                  ) : null}

                  {/* ---------------------------- Шаг 4 ---------------------------- */}
                  {step === 3 ? (
                    <div key="step-4" className="animate-menu">
                      <div className="rounded-3xl border border-accent/25 bg-accent-soft p-5 sm:p-6">
                        <div className="flex items-center gap-2">
                          <Sparkles className="h-4 w-4 text-accent" aria-hidden="true" />
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-dark">Ориентировочная стоимость «под ключ»</p>
                        </div>
                        <p className="mt-3 font-mono text-[30px] font-bold leading-none text-accent-dark sm:text-[38px]" aria-live="polite">
                          {formatPrice(result.low)}
                          <span className="mx-2 text-accent/50">—</span>
                          {formatPrice(result.high)}
                        </p>
                        <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted">
                          Расчёт для параметров: {result.layout.name.toLowerCase()} кухня, {formatDecimal(length)} м, {result.height.shortName},{" "}
                          {result.segment.materials}. Точная смета — после бесплатного замера, отклонение не более 8%.
                        </p>

                        <div className="mt-4 grid gap-1.5 sm:grid-cols-2">
                          {INCLUDED.map((item) => (
                            <p key={item} className="flex items-center gap-2 text-[12.5px] font-medium text-ink/85">
                              <Check className="h-3.5 w-3.5 shrink-0 text-accent" strokeWidth={3} aria-hidden="true" />
                              {item}
                            </p>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 flex items-start gap-3 rounded-2xl border border-line bg-sand/70 p-4">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-card text-accent">
                          <Gem className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-[13.5px] font-bold text-ink">Мойка из искусственного камня в подарок</p>
                          <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                            При расчёте сегодня закрепим подарок за вами — стоимость мойки с установкой 24 000 ₽.
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 space-y-4">
                        <Field label="Как удобнее получить смету">
                          <MessengerPicker value={messenger} onChange={setMessenger} />
                        </Field>

                        <div className="grid gap-4 sm:grid-cols-2">
                          <Field label="Ваше имя" error={errors.name} htmlFor="quiz-name">
                            <TextInput
                              id="quiz-name"
                              icon={User}
                              value={name}
                              error={errors.name}
                              autoComplete="name"
                              placeholder="Например, Анна"
                              onChange={(event) => {
                                setName(event.target.value);
                                setErrors((prev) => ({ ...prev, name: undefined }));
                              }}
                              data-autofocus=""
                            />
                          </Field>

                          <Field label="Телефон" error={errors.phone} htmlFor="quiz-phone">
                            <PhoneInput
                              id="quiz-phone"
                              value={phone}
                              error={errors.phone}
                              onChange={(value) => {
                                setPhone(value);
                                setErrors((prev) => ({ ...prev, phone: undefined }));
                              }}
                            />
                          </Field>
                        </div>

                        <FormError>{errors.form}</FormError>

                        <Button type="submit" size="lg" className="w-full" icon={status === "sending" ? undefined : Send} disabled={status === "sending"}>
                          {status === "sending" ? (
                            <>
                              <Spinner /> Формируем смету…
                            </>
                          ) : messenger === "phone" ? (
                            "Получить смету по телефону"
                          ) : (
                            "Получить смету в мессенджер"
                          )}
                        </Button>

                        <p className="text-center text-[11.5px] leading-relaxed text-muted">
                          {getContactNote(messenger)}.
                        </p>
                      </div>
                    </div>
                  ) : null}

                  {/* --------------------------- Навигация -------------------------- */}
                  {step < 3 ? (
                    <div className="mt-7 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="button"
                        onClick={() => setStep((prev) => Math.max(0, prev - 1))}
                        disabled={step === 0}
                        className={cn(
                          "inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-[13.5px] font-semibold transition-colors",
                          step === 0 ? "cursor-not-allowed text-muted/50" : "text-ink hover:bg-sand"
                        )}
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Назад
                      </button>

                      <div className="flex items-center gap-3">
                        <span className="hidden font-mono text-[12px] text-muted sm:inline">
                          {step === 0 ? "Форма" : step === 1 ? "Размеры" : "Бюджет"} → {QUIZ_STEP_TITLES[step + 1]}
                        </span>
                        <Button
                          size="md"
                          onClick={() => setStep((prev) => Math.min(3, prev + 1))}
                          iconRight={ArrowRight}
                          className="flex-1 sm:flex-none"
                        >
                          Далее
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-6 border-t border-line pt-5">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-[13.5px] font-semibold text-ink transition-colors hover:bg-sand"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Назад к материалам
                      </button>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-3 text-center">
            <Badge icon={Check}>Средний расчёт занимает 47 секунд</Badge>
            <p className="text-[12.5px] text-muted">Калькулятор считает по реальным ценам производства, а не «средним по рынку».</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
