/** Данные и логика квиза расчёта стоимости. */

export const LAYOUTS = [
  {
    id: "straight",
    name: "Прямая",
    hint: "Компактно, для небольших кухонь и студий",
    coefficient: 1,
  },
  {
    id: "corner",
    name: "Угловая",
    hint: "Максимум хранения, рабочий треугольник",
    coefficient: 1.08,
  },
  {
    id: "u-shape",
    name: "П-образная",
    hint: "Просторно, идеально для квадратных кухонь",
    coefficient: 1.14,
  },
  {
    id: "island",
    name: "С островом",
    hint: "Барная зона и место под техникой",
    coefficient: 1.22,
  },
];

export const HEIGHTS = [
  { id: "standard", name: "Стандарт 2,2 м", shortName: "высота 2,2 м", hint: "Традиционные верхние ярусы", coefficient: 1 },
  { id: "ceiling", name: "В потолок 2,8 м", shortName: "высота 2,8 м", hint: "Антресоли, максимум хранения", coefficient: 1.12 },
];

export const SEGMENTS = [
  {
    id: "practical",
    name: "Практичный",
    materials: "ЛДСП Egger + HPL",
    hint: "Влагостойкие корпуса, покрытие с прочной кромкой МДФ, фурнитура по зонам нагрузки",
    pricePerMeter: 48000,
  },
  {
    id: "optimal",
    name: "Оптимальный",
    materials: "МДФ Эмаль + Blum",
    hint: "Матовая эмаль без стыков, австрийская фурнитура Blum, доводчики и подъёмники",
    pricePerMeter: 63000,
  },
  {
    id: "premium",
    name: "Премиум",
    materials: "Шпон / Fenix + Кварц",
    hint: "Натуральный шпон или Fenix NTM, кварцевая столешница, интеграция техники",
    pricePerMeter: 90000,
  },
];

export const LENGTH_MIN = 2;
export const LENGTH_MAX = 7.5;

export function getLayout(id) {
  return LAYOUTS.find((item) => item.id === id) ?? LAYOUTS[0];
}

export function getHeight(id) {
  return HEIGHTS.find((item) => item.id === id) ?? HEIGHTS[0];
}

export function getSegment(id) {
  return SEGMENTS.find((item) => item.id === id) ?? SEGMENTS[1];
}

/**
 * Ориентировочная вилка стоимости «под ключ».
 * Учитывает форму, длину, высоту и ценовой сегмент.
 */
export function calculatePrice({ layoutId, length, heightId, segmentId }) {
  const layout = getLayout(layoutId);
  const height = getHeight(heightId);
  const segment = getSegment(segmentId);

  const base = Number(length) * segment.pricePerMeter * layout.coefficient * height.coefficient;

  const roundTo = (value) => Math.round(value / 1000) * 1000;
  const low = roundTo(base * 0.93);
  const high = roundTo(base * 1.11);

  return {
    low,
    high,
    base: roundTo(base),
    perMeter: Math.round(base / Number(length) / 100) * 100,
    layout,
    height,
    segment,
  };
}

export const QUIZ_STEP_TITLES = [
  "Форма кухни",
  "Размеры и высота",
  "Материалы и бюджет",
  "Готовая смета",
];
