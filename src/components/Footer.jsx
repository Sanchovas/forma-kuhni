import { Clock, Mail, MapPin, Ruler } from "lucide-react";
import { LogoMark } from "./LayoutIcons";
import { TelegramIcon } from "./BrandIcons";

const NAV = [
  { label: "Каталог проектов", href: "#catalog" },
  { label: "Материалы", href: "#materials" },
  { label: "Калькулятор", href: "#calculator" },
  { label: "Этапы работы", href: "#steps" },
];

const CONTACTS = [
  { icon: TelegramIcon, label: "@Sanchovaz (Демо-контакт)", href: "https://t.me", mono: true, external: true },
  { icon: Mail, label: "demo@example.com", href: "mailto:demo@example.com" },
  { icon: MapPin, label: "Шоурум: Москва и МО (демо-адрес шоурума)" },
  { icon: Ruler, label: "Производственный цех: Московская обл. (демо)" },
  { icon: Clock, label: "Ежедневно 09:00–21:00, замер по Москве и МО" },
];

const LEGAL = [
  ["Юридическое лицо", "ООО «ФОРМА МЕБЕЛЬ» (Демо-проект)"],
  ["Налоговые реквизиты", "ИНН 0000000000 / КПП 000000000"],
  ["Регистрационный номер", "ОГРН 0000000000000"],
  ["Юр. адрес", "Москва и МО (демо-адрес шоурума)"],
];

export default function Footer() {
  return (
    <footer id="contacts" className="bg-ink text-cream">
      <div className="mx-auto max-w-[1240px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-10 w-10 shrink-0" />
              <span className="text-[15.5px] font-extrabold tracking-tight">
                FORMA <span className="text-accent">//</span> КУХНИ
              </span>
            </div>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed text-cream/60">
              Собственное производство кухонь на заказ в Москве и МО. Проектируем, изготавливаем и монтируем сами — без наценок
              салонов и посредников.
            </p>
            <p className="mt-5 font-mono text-[12px] text-cream/45">Работаем с 2014 года • 1 200+ реализованных кухонь</p>
          </div>

          <nav aria-label="Навигация в подвале">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-cream/50">Навигация</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-[13.5px] text-cream/80 transition-colors hover:text-accent">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-cream/50">Контакты и адреса</h2>
            <ul className="mt-4 space-y-3">
              {CONTACTS.map((contact) => (
                <li key={contact.label} className="flex items-start gap-2.5">
                  <contact.icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {contact.href ? (
                    <a
                      href={contact.href}
                      target={contact.external ? "_blank" : undefined}
                      rel={contact.external ? "noopener noreferrer" : undefined}
                      className={`text-[13.5px] text-cream/85 transition-colors hover:text-accent ${contact.mono ? "font-mono" : ""}`}
                    >
                      {contact.label}
                    </a>
                  ) : (
                    <span className="text-[13px] leading-snug text-cream/70">{contact.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[11px] font-bold uppercase tracking-[0.16em] text-cream/50">Реквизиты</h2>
            <dl className="mt-4 space-y-3">
              {LEGAL.map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[11.5px] text-cream/45">{label}</dt>
                  <dd className="font-mono text-[12.5px] text-cream/80">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-cream/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-cream/50">
            © {new Date().getFullYear()} FORMA // КУХНИ. Цены на сайте не являются публичной офертой.
          </p>
          <p className="text-[12px] text-cream/50">
            Демо-проект разработан Александром{" "}
            <a
              href="https://t.me"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline-offset-4 transition hover:underline"
            >
              (@Sanchovaz)
            </a>{" "}
            •{" "}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-accent underline-offset-4 transition hover:underline"
            >
              GitHub: Sanchovas
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
