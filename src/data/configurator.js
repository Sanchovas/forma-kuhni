/**
 * Интерактивный конфигуратор материалов «Соберите сочетание».
 * Каждой текстуре сопоставлен CSS-класс (см. src/index.css) — реальное фото
 * заменяем аккуратной процедурной текстурой, чтобы мудборд собирался мгновенно.
 */

export const FACADES = [
  {
    id: "fenix-white",
    name: "Белый матовый Fenix",
    subtitle: "Fenix NTM, антипалец-эффект",
    texture: "tex-fenix",
    hex: "#F4F3F1",
    tone: "light",
    luminance: 0.95,
    wearScore: 92,
    wear: "Очень высокая",
    water: "Влагостойкий",
    pricePerMeter: 58000,
    care: "Микрофибра + вода, реставрация термо-эффектом",
  },
  {
    id: "cashmere",
    name: "Тёплый кашемир Эмаль",
    subtitle: "МДФ + эмаль матовая, 4 слоя",
    texture: "tex-cashmere",
    hex: "#E3D9C8",
    tone: "light",
    luminance: 0.84,
    wearScore: 84,
    wear: "Высокая",
    water: "Влагостойкий",
    pricePerMeter: 54000,
    care: "Мягкая губка, без абразивов и спирта",
  },
  {
    id: "oak-veneer",
    name: "Натуральный шпон дуба",
    subtitle: "Шпон 0,6 мм, матовый лак",
    texture: "tex-veneer",
    hex: "#C39A6B",
    tone: "mid",
    luminance: 0.6,
    wearScore: 78,
    wear: "Умеренно высокая",
    water: "Умеренная (требует ухода)",
    pricePerMeter: 76000,
    care: "Полироль для массива, избегать долгого контакта с водой",
  },
  {
    id: "graphite-supermat",
    name: "Графит супермат",
    subtitle: "Эмаль суперматовая, soft-touch",
    texture: "tex-graphite",
    hex: "#3A3A3C",
    tone: "dark",
    luminance: 0.22,
    wearScore: 88,
    wear: "Высокая",
    water: "Влагостойкий",
    pricePerMeter: 62000,
    care: "Микрофибра, отпечатки убираются сухим способом",
  },
];

export const COUNTERTOPS = [
  {
    id: "quartz-white",
    name: "Белый кварц с прожилками",
    subtitle: "Кварцевый агломерат, 20 мм",
    texture: "tex-quartz",
    hex: "#F6F5F2",
    tone: "light",
    luminance: 0.94,
    thickness: "20 мм",
    heat: "Термостойкость до 150 °C",
    pricePerMeter: 24000,
    care: "Не требует пропитки, чистится любым средством",
  },
  {
    id: "terrazzo",
    name: "Светлый терраццо",
    subtitle: "Инженерный камень, 12 мм",
    texture: "tex-terrazzo",
    hex: "#EAE4DA",
    tone: "light",
    luminance: 0.88,
    thickness: "12 мм",
    heat: "Термостойкость до 120 °C",
    pricePerMeter: 21000,
    care: "Матовая поверхность, швы герметизируются",
  },
  {
    id: "slate-dark",
    name: "Тёмный сланец HPL",
    subtitle: "HPL 12 мм, влагостойкий",
    texture: "tex-slate",
    hex: "#43474A",
    tone: "dark",
    luminance: 0.26,
    thickness: "12 мм",
    heat: "Термостойкость до 200 °C",
    pricePerMeter: 15000,
    care: "Устойчив к ударам, кромка закрыта профилем",
  },
];

/**
 * Рекомендация дизайнера под выбранную пару материалов.
 * Возвращает { tone: "perfect" | "note" | "warning", title, text }.
 */
export function getRecommendation(facade, countertop) {
  const facadeTone = facade.tone;
  const topTone = countertop.tone;
  const isVeneer = facade.id === "oak-veneer";
  const isDarkTop = countertop.id === "slate-dark";

  if (facadeTone === "dark" && topTone === "dark") {
    return {
      tone: "warning",
      title: "Глубоко, но требует света",
      text: "Тёмный фасад и тёмный сланец дают сильный характер, однако такая кухня визуально «давит» и собирает отпечатки. Обязательно заложите светлый фартук, светлую технику и подсветку рабочей зоны — так композиция заиграет.",
    };
  }

  if (facadeTone !== "dark" && isDarkTop) {
    return {
      tone: "perfect",
      title: "Точное попадание — ваш выбор",
      text: "Светлый фасад и тёмная столешница — самое практичное и «дорогое» сочетание. Тёмная поверхность скрывает следы кофе и масла, а светлые фасады не дают кухне потерять воздух. Это наш хит продаж.",
    };
  }

  if (facadeTone === "dark" && topTone === "light") {
    return {
      tone: "perfect",
      title: "Премиальный контраст",
      text: "Графитовый фасад со светлым кварцем — классика премиальных интерьеров. Верхние секции лучше оставить более светлыми или стеклянными, чтобы кухня в 2,8 м не выглядела слишком массивной.",
    };
  }

  if (isVeneer) {
    return {
      tone: "note",
      title: "Тёплый натуральный акцент",
      text: "Шпон дуба задаёт кухне «живой» тёплый тон и требует поддержки текстурами. Добавьте чёрные матовые ручки, графитовый фартук или тёмные ножки — монохром без деталей выглядит «плоско».",
    };
  }

  return {
    tone: "note",
    title: "Светло и воздушно",
    text: "Максимально лёгкая светлая кухня, идеальная для небольших квартир и тёмных кухонь-ниш. Чтобы не потерять глубину, добавьте ручки в графите, матовый чёрный смеситель и тёплую LED-подсветку под верхним ярусом.",
  };
}
