/**
 * Каталог реализованных проектов.
 * Итоговая цена считается как сумма позиций сметы — цифры всегда сходятся.
 */

const rawProjects = [
  {
    id: "serdce-stolicy",
    object: "ЖК «Сердце Столицы»",
    style: "Минимализм",
    layout: "Прямая",
    length: "4,2 м",
    duration: "14 рабочих дней",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
    materials: {
      facades: "МДФ, эмаль матовая, влагостойкая",
      countertop: "Кварцевый агломерат, 20 мм",
      hardware: "Blum: Clip Top, TandemBox",
    },
    solves: [
      "Кухня встроена в нишу с точностью до миллиметра",
      "Скрытая LED-подсветка рабочей зоны",
      "Вытяжка и СВЧ убраны в закрытый пенал",
    ],
    estimate: [
      { name: "Фасады МДФ, эмаль матовая", note: "4,2 м·п, влагостойкое покрытие", price: 128000 },
      { name: "Столешница, кварцевый агломерат", note: "4,2 м·п, интегрированный плинтус", price: 62000 },
      { name: "Корпуса ЛДСП Egger E1", note: "Кромка ABS 2 мм, влагостойкая", price: 34000 },
      { name: "Фурнитура Blum", note: "Петли Clip Top Blumotion, направляющие TandemBox", price: 29000 },
      { name: "Мойка из искусственного камня + смеситель", note: "Подарок по акции «Замер сегодня»", price: 0 },
      { name: "Доставка, подъём и монтаж под ключ", note: "Монтаж за 1 день, вывоз упаковки", price: 32000 },
    ],
  },
  {
    id: "presnya-city",
    object: "ЖК «Пресня Сити»",
    style: "Неоклассика",
    layout: "Угловая",
    length: "5,6 м",
    duration: "18 рабочих дней",
    image: "https://images.unsplash.com/photo-1588854337221-4cf9fa96059c?auto=format&fit=crop&w=1200&q=80",
    materials: {
      facades: "МДФ, эмаль с фрезеровкой «рамка»",
      countertop: "Керамогранит 6 мм по подложке",
      hardware: "Blum + доводчики, подъёмники Aventos",
    },
    solves: [
      "Стеклянные витрины с внутренней подсветкой",
      "Портал под встроенный холодильник Side-by-Side",
      "Колонна-пенал под технику высотой 2,8 м",
    ],
    estimate: [
      { name: "Фасады МДФ, эмаль + фрезеровка", note: "5,6 м·п, 2 цвета по эскизу", price: 186000 },
      { name: "Столешница, керамогранит", note: "6 мм, подложка, обработка кромки", price: 78000 },
      { name: "Корпуса + фурнитура Blum", note: "ЛДСП Egger, петли Blumotion", price: 71000 },
      { name: "Интеграция встроенной техники", note: "4 прибора, подключение и гарантия", price: 21000 },
      { name: "Стеклянные витрины с LED", note: "2 секции, алюминиевый профиль", price: 24000 },
      { name: "Доставка, сборка, монтаж", note: "Монтаж за 1 день", price: 32000 },
    ],
  },
  {
    id: "zilart",
    object: "ЖК «Зиларт»",
    style: "Лофт",
    layout: "П-образная",
    length: "6,1 м",
    duration: "21 рабочий день",
    image: "https://images.unsplash.com/photo-1622372738946-62e02505feb3?auto=format&fit=crop&w=1200&q=80",
    materials: {
      facades: "Fenix NTM супермат + HPL-вставки",
      countertop: "Тёмный сланец HPL, 12 мм",
      hardware: "Blum Legrabox, Aventos HF",
    },
    solves: [
      "Открытые ниши под кухонную утварь",
      "Нержавеющая фартук-панель под фартук",
      "Рабочий треугольник «мойка — плита — холодильник»",
    ],
    estimate: [
      { name: "Фасады Fenix NTM супермат + HPL", note: "6,1 м·п, антивандальная поверхность", price: 214000 },
      { name: "Столешница, сланец HPL 12 мм", note: "Влагостойкая, термостойкая", price: 84000 },
      { name: "Корпуса влагостойкий МДФ", note: "Алюминиевый профиль-ручка", price: 76000 },
      { name: "Фурнитура Blum Legrabox", note: "Подъёмники Aventos, SERVO-DRIVE", price: 58000 },
      { name: "LED-подсветка + розетки в столешницу", note: "Тёплый свет 3000К", price: 22000 },
      { name: "Доставка и монтаж", note: "Монтаж за 1 день", price: 32000 },
    ],
  },
  {
    id: "leningradka-58",
    object: "ЖК «Ленинградка 58»",
    style: "Минимализм",
    layout: "С островом",
    length: "6,8 м",
    duration: "24 рабочих дня",
    image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
    materials: {
      facades: "Натуральный шпон дуба, лак",
      countertop: "Кварцевый агломерат, 20 мм",
      hardware: "Blum SERVO-DRIVE, Legrabox",
    },
    solves: [
      "Остров с барной стойкой на 3 посадочных места",
      "Скрытая вытяжка, встроенная в остров",
      "Винный шкаф с климат-контролем",
    ],
    estimate: [
      { name: "Фасады, натуральный шпон дуба", note: "6,8 м·п, матовый лак, 3 слоя", price: 268000 },
      { name: "Остров с барной стойкой", note: "2,1 м, кварц + консоль под стулья", price: 148000 },
      { name: "Столешницы, кварцевый агломерат", note: "Основная зона 4,7 м·п", price: 96000 },
      { name: "Корпуса МДФ + фурнитура Blum", note: "SERVO-DRIVE, Legrabox", price: 74000 },
      { name: "Встроенная техника и мойка из камня", note: "Интеграция, подключение", price: 20000 },
      { name: "Доставка, монтаж, настройка", note: "Монтаж за 1 день", price: 32000 },
    ],
  },
  {
    id: "city-bay",
    object: "ЖК «Сити Бэй»",
    style: "Неоклассика",
    layout: "Прямая",
    length: "3,6 м",
    duration: "16 рабочих дней",
    image: "https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1200&q=80",
    materials: {
      facades: "МДФ, эмаль, филёнка «неоклассика»",
      countertop: "Кварц светлый, 20 мм",
      hardware: "Blum Clip Top, доводчики",
    },
    solves: [
      "Компактная кухня для студии 32 м²",
      "Фрезерованный карниз и декоративные ножки",
      "Полностью скрытая подсветка витрин",
    ],
    estimate: [
      { name: "Фасады МДФ, эмаль + филёнка", note: "3,6 м·п, ручная патинировка", price: 148000 },
      { name: "Столешница, светлый кварц", note: "3,6 м·п, обработка кромки", price: 62000 },
      { name: "Корпуса ЛДСП Egger", note: "Фрезерованный карниз, цоколь", price: 52000 },
      { name: "Фурнитура Blum + доводчики", note: "Петли Clip Top Blumotion", price: 34000 },
      { name: "Декор: карниз, ножки, колонны", note: "Под стиль интерьера", price: 14000 },
      { name: "Доставка и монтаж", note: "Монтаж за 1 день", price: 32000 },
    ],
  },
  {
    id: "metropolia",
    object: "ЖК «Метрополия»",
    style: "Лофт",
    layout: "Угловая",
    length: "4,9 м",
    duration: "14 рабочих дней",
    image: "https://images.unsplash.com/photo-1571843439991-dd2b8e051966?auto=format&fit=crop&w=1200&q=80",
    materials: {
      facades: "ЛДСП Egger, кромка МДФ",
      countertop: "HPL тёмная, 38 мм",
      hardware: "Blum / Boyard (по зонам нагрузки)",
    },
    solves: [
      "Практичный бюджетный лофт под сдачу квартиры",
      "Дополнительная антресоль до потолка",
      "Открытая барная полка с подсветкой",
    ],
    estimate: [
      { name: "Фасады ЛДСП Egger", note: "4,9 м·п, кромка МДФ 2 мм", price: 112000 },
      { name: "Столешница, HPL 38 мм", note: "Влагостойкая, тёмный декор", price: 46000 },
      { name: "Корпуса ЛДСП Egger E1", note: "Класс эмиссии E1", price: 42000 },
      { name: "Фурнитура микс", note: "Blum на петлях, Boyard на ящиках", price: 28000 },
      { name: "Барная полка + LED", note: "Тёплый свет, скрытая проводка", price: 8000 },
      { name: "Доставка и монтаж", note: "Монтаж за 1 день", price: 32000 },
    ],
  },
];

export const PROJECT_FILTERS = ["Все проекты", "Минимализм", "Неоклассика", "Лофт"];

export const PROJECTS = rawProjects.map((project) => ({
  ...project,
  price: project.estimate.reduce((sum, item) => sum + item.price, 0),
  paidTotal: project.estimate.reduce((sum, item) => sum + item.price, 0),
}));

export function getProjectById(id) {
  return PROJECTS.find((project) => project.id === id) ?? null;
}
