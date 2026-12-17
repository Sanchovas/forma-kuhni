import { ArrowUpRight, Code2 } from "lucide-react";
import { Button } from "./ui";
import Reveal from "./Reveal";

const PORTFOLIO_URL = "https://t.me/Sanchovaz";

/** Аккуратная авторская плашка-связка с портфолио перед футером. */
export default function PortfolioBanner() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-[1240px] px-4 pb-12 pt-2 sm:px-6 sm:pb-16 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-5 py-6 text-cream shadow-lift sm:px-7 sm:py-7 lg:px-9">
            <div
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-accent/25 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
              <div className="flex items-start gap-4">
                <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-2xl border border-cream/15 bg-cream/5 text-accent sm:grid">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="max-w-2xl">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-accent">
                    Разработка лендингов
                  </p>
                  <p className="mt-2 text-[15px] font-semibold leading-snug text-cream sm:text-[17px]">
                    Это демонстрационный сайт. Хотите такой же лендинг с калькулятором для вашего мебельного производства?
                  </p>
                </div>
              </div>

              <Button
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                iconRight={ArrowUpRight}
                className="shrink-0"
              >
                Заказать разработку
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
