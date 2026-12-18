import { useId } from "react";
import { Check } from "lucide-react";
import { cn, formatPhone } from "../lib/utils";
import { MESSENGERS } from "./BrandIcons";

export function Field({ label, hint, error, children, htmlFor }) {
  return (
    <div className="space-y-1.5">
      {label ? (
        <label htmlFor={htmlFor} className="block text-[13px] font-semibold text-ink">
          {label}
        </label>
      ) : null}
      {children}
      {error ? (
        <p className="text-[12px] font-medium text-red-600" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-[12px] text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

const inputBase =
  "w-full rounded-xl border bg-card px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-muted/55 focus:ring-4 focus:ring-accent/12";

export function TextInput({ icon: Icon, error, className, ...rest }) {
  return (
    <div className="relative">
      {Icon ? (
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted" aria-hidden="true" />
      ) : null}
      <input
        {...rest}
        className={cn(inputBase, Icon && "pl-11", error ? "border-red-400 focus:border-red-400" : "border-line focus:border-accent", className)}
      />
    </div>
  );
}

export function TextArea({ error, className, ...rest }) {
  return (
    <textarea
      {...rest}
      className={cn(inputBase, "min-h-[92px] resize-none", error ? "border-red-400 focus:border-red-400" : "border-line focus:border-accent", className)}
    />
  );
}

/** Телефон с маской +7 (999) 999-99-99. */
export function PhoneInput({ value, onChange, error, autoFocus, ...rest }) {
  const id = useId();
  return (
    <TextInput
      id={id}
      error={error}
      value={value}
      inputMode="tel"
      autoComplete="tel"
      placeholder="+7 (___) ___-__-__"
      onChange={(event) => onChange(formatPhone(event.target.value))}
      data-autofocus={autoFocus ? "" : undefined}
      {...rest}
    />
  );
}

/** Единый выбор способа связи для всех форм заявки. */
export function MessengerPicker({ value, onChange, className }) {
  return (
    <div className={cn("grid grid-cols-3 gap-2 sm:gap-2.5", className)} role="radiogroup" aria-label="Способ связи">
      {MESSENGERS.map((messenger) => {
        const active = value === messenger.id;
        return (
          <button
            key={messenger.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(messenger.id)}
            className={cn(
              "flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl border px-1.5 py-2.5 text-center transition-all duration-200 focus-visible:ring-4 focus-visible:ring-accent/20 sm:flex-row sm:justify-start sm:gap-2.5 sm:px-3 sm:py-3 sm:text-left",
              active ? messenger.ring : "border-line bg-card hover:border-ink/20"
            )}
          >
            <messenger.Icon className={cn("h-[18px] w-[18px] shrink-0", active ? messenger.accent : "text-[#6B655E]")} />
            <span
              className={cn(
                "min-w-0 text-[11px] font-semibold leading-[1.15] sm:flex-1 sm:truncate sm:text-[13px] sm:leading-none",
                active ? "text-ink" : "text-muted"
              )}
            >
              {messenger.name}
            </span>
            <span
              className={cn(
                "hidden h-5 w-5 shrink-0 place-items-center rounded-full border transition sm:grid",
                active ? "border-accent bg-accent text-white" : "border-line"
              )}
            >
              {active ? <Check className="h-3 w-3" strokeWidth={3} /> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Ошибка отправки/валидации — единый стиль. */
export function FormError({ children }) {
  if (!children) return null;
  return (
    <p className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-700" role="alert">
      {children}
    </p>
  );
}
