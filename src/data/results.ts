// "Результаты и отзывы". Everything here comes from the owner's own screenshots.
// Application numbers and the residence card are blurred in the images themselves.

export type Admission = { program: string; original: string; img: string };

/** Seven different students, final registration approved for 2026–2027 (Kesin Kayıt — ONAYLANDI). */
export const admissions: Admission[] = [
  { program: "Бизнес", original: "İşletme", img: "admit-1.webp" },
  { program: "Турецкий язык и культура", original: "Türk Dili ve Kültürü", img: "admit-2.webp" },
  { program: "Бизнес на английском", original: "İşletme (İngilizce)", img: "admit-3.webp" },
  { program: "Международные отношения", original: "Uluslararası İlişkiler", img: "admit-4.webp" },
  { program: "Международные отношения", original: "Uluslararası İlişkiler", img: "admit-5.webp" },
  { program: "Международная торговля и логистика", original: "Uluslararası Ticaret ve Lojistik", img: "admit-6.webp" },
  { program: "Бизнес на английском", original: "İşletme (İngilizce)", img: "admit-7.webp" },
];

export const admissionsYear = "2026–2027";

export type Review = {
  /** Author's first name and country. A review without them is not shown. */
  name: string;
  country: string;
  topic: "TR-YÖS" | "ВНЖ";
  text: string;
  img: string;
};

// Texts are the students' own; only typos and punctuation are fixed.
// TODO(owner): fill in name and country for each review; empty ones stay hidden.
export const reviews: Review[] = [
  {
    name: "",
    country: "",
    topic: "ВНЖ",
    text: "Хотел бы поблагодарить тебя, брат, за помощь с ВНЖ, медстраховкой и т. д. Сегодня получил своё ВНЖ.",
    img: "ikamet-1.webp",
  },
  {
    name: "",
    country: "",
    topic: "ВНЖ",
    text: "Спасибо вам за медстраховку и подачу на ВНЖ, всё быстро одобрили. Уже вот получил карту.",
    img: "ikamet-2.webp",
  },
  {
    name: "",
    country: "",
    topic: "TR-YÖS",
    text: "Занимаюсь уже два месяца у Фахри, и хочется отзываться только положительно о таком замечательном преподавателе. Темы разъясняются очень понятно и спокойно, без лишней суеты и страха, так что довольно трудное задание кажется на самом деле очень лёгким. На занятиях присутствует исключительно дружелюбная атмосфера, что я очень ценю в преподавателях.",
    img: "review-1.webp",
  },
  {
    name: "",
    country: "",
    topic: "TR-YÖS",
    text: "Занимаюсь математикой с Фахри с мая. Когда я начинал, мой уровень был практически нулевым, я даже не умел делить. Фахри очень сильно мне помогал: например, если я что-то не понимал, он отдельно звонил мне, и мы заново разбирали тему. Занятия проходят в группе из 5 человек, но при этом Фахри уделяет внимание каждому и объясняет индивидуально, если кто-то что-то не понял. Занятия проходят отлично, материал объясняется доступно и понятно. За это время я добился большого прогресса. Кроме того, мы все с Фахри не только отлично занимаемся, но и хорошо подружились. Очень благодарен ему за помощь и терпение. Однозначно рекомендую!",
    img: "review-2.webp",
  },
  {
    name: "",
    country: "",
    topic: "TR-YÖS",
    text: "Удобные занятия, материал разбирается от и до, приятно, что материал собран в книгах. Отзывчивость радует: в любой день отвечает на вопросы, возникшие по задачам.",
    img: "review-3.webp",
  },
  {
    name: "",
    country: "",
    topic: "TR-YÖS",
    text: "Готовлюсь к YÖS с этим репетитором и вижу ощутимый прогресс. Занятия структурированные, много практики и разбора ошибок. Отличный вариант для тех, кто хочет поднять балл.",
    img: "review-4.webp",
  },
  {
    name: "",
    country: "",
    topic: "TR-YÖS",
    text: "Я тут совсем недавно, была на нескольких уроках, но мне всё успело понравиться. Учитель объясняет понятно, без воды и интересно, домашки много, все уроки — практика, атмосфера на занятиях спокойная, по темам в группах идут в темпе! За запись на уроки никто не пожалеет.",
    img: "review-5.webp",
  },
];
