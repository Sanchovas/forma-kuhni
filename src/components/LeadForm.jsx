import { useEffect, useState } from "react";
import { Check, CircleCheck, Send, User } from "lucide-react";
import { Button, Spinner } from "./ui";
import { getContactNote, getMessengerName } from "./BrandIcons";
import { Field, FormError, MessengerPicker, PhoneInput, TextArea, TextInput } from "./fields";
import { cn, isValidName, isValidPhone, submitLead } from "../lib/utils";

const EMPTY = { name: "", phone: "", messenger: "telegram", comment: "" };

/**
 * Универсальная форма заявки: используется и в модалке, и в секции «Этапы».
 * После отправки показывает экран подтверждения.
 */
export default function LeadForm({ presetProject = null, submitLabel = "Отправить заявку", source = "Лендинг", onSuccess, className }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (presetProject) {
      setValues((prev) => ({ ...prev, comment: `Интересует проект: ${presetProject.title ?? presetProject.object}` }));
    }
  }, [presetProject]);

  const update = (key) => (event) => {
    const value = event?.target ? event.target.value : event;
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!isValidName(values.name)) nextErrors.name = "Укажите имя, чтобы дизайнер знал, как к вам обращаться";
    if (!isValidPhone(values.phone)) nextErrors.phone = "Введите номер полностью: +7 (___) ___-__-__";

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setStatus("sending");
    try {
      await submitLead({
        source,
        name: values.name.trim(),
        phone: values.phone,
        messenger: values.messenger,
        comment: values.comment.trim(),
        project: presetProject ? presetProject.object ?? presetProject.title : null,
      });
      setStatus("sent");
      onSuccess?.({ ...values });
    } catch (error) {
      setStatus("idle");
      setErrors({ form: "Не удалось отправить заявку. Напишите нам: info@forma-kuhni.ru" });
    }
  };

  const reset = () => {
    setValues(presetProject ? { ...EMPTY, comment: `Интересует проект: ${presetProject.title ?? presetProject.object}` } : EMPTY);
    setErrors({});
    setStatus("idle");
  };

  if (status === "sent") {
    return (
      <div className={cn("animate-pop text-center", className)}>
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent-soft">
          <CircleCheck className="h-8 w-8 text-accent" strokeWidth={2} />
        </div>
        <h3 className="mt-5 text-2xl">Заявка принята!</h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-muted">
          Спасибо, {values.name.trim() || "друг"}! Дизайнер FORMA свяжется с вами в течение 15 минут в рабочее время и уточнит
          детали.{" "}
          {values.messenger === "phone"
            ? "Мы перезвоним на указанный вами номер."
            : "Ответ придёт в мессенджер, который вы выбрали."}
        </p>

        <dl className="mx-auto mt-6 max-w-md space-y-2 rounded-2xl border border-line bg-sand/70 p-4 text-left">
          {[
            ["Имя", values.name.trim() || "—"],
            ["Телефон", values.phone],
            ["Способ связи", getMessengerName(values.messenger)],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-4 text-[13px]">
              <dt className="text-muted">{label}</dt>
              <dd className="font-mono font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <button
          type="button"
          onClick={reset}
          className="mt-5 text-[13px] font-semibold text-accent underline-offset-4 transition hover:underline"
        >
          Отправить ещё одну заявку
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-4", className)} noValidate>
      {presetProject ? (
        <div className="flex items-center gap-3 rounded-2xl border border-accent/25 bg-accent-soft px-4 py-3">
          <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={3} />
          <p className="text-[13px] font-semibold text-accent-dark">
            Проект уже подставлен: <span className="font-mono">{presetProject.title ?? presetProject.object}</span>
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Ваше имя" error={errors.name} htmlFor="lead-name">
          <TextInput
            id="lead-name"
            icon={User}
            value={values.name}
            error={errors.name}
            autoComplete="name"
            placeholder="Например, Анна"
            onChange={update("name")}
            data-autofocus=""
          />
        </Field>

        <Field label="Телефон" error={errors.phone} htmlFor="lead-phone">
          <PhoneInput id="lead-phone" value={values.phone} error={errors.phone} onChange={update("phone")} />
        </Field>
      </div>

      <Field label="Как удобнее получить ответ">
        <MessengerPicker value={values.messenger} onChange={update("messenger")} />
      </Field>

      <Field label="Комментарий" hint="Необязательно: удобное время звонка, адрес, особенности помещения">
        <TextArea
          value={values.comment}
          placeholder="Например: удобно после 18:00, ЖК «Зиларт», корпус 3"
          onChange={update("comment")}
          maxLength={400}
        />
      </Field>

      <FormError>{errors.form}</FormError>

      <Button type="submit" size="md" className="w-full" icon={status === "sending" ? undefined : Send} disabled={status === "sending"}>
        {status === "sending" ? (
          <>
            <Spinner /> Отправляем…
          </>
        ) : (
          submitLabel
        )}
      </Button>

      <p className="text-center text-[11.5px] leading-relaxed text-muted">
        Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных. {getContactNote(values.messenger)}.
      </p>
    </form>
  );
}
