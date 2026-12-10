import { nbsp } from "../lib/typograf.mjs";

/** Mini test: eight TR-YÖS-style tasks. Not an official score and not a level assessment. */
export type Question = { q: string; options: string[]; answer: number; img?: string; alt?: string };

const raw: Question[] = [
  { q: "Продолжите ряд: 2, 6, 18, 54, …", options: ["108", "162", "148", "216"], answer: 1 },
  { q: "Если 3x + 5 = 20, чему равно x?", options: ["3", "4", "5", "6"], answer: 2 },
  { q: "(7⁴\u00A0−\u00A03⁴)\u00A0/ (17²\u00A0−\u00A012²)\u00A0=\u00A0?", options: ["8", "9", "12", "15", "16"], answer: 4 },
  {
    q: "m и n — различные натуральные числа. P(x)\u00A0=\u00A0(x\u00A0−\u00A01)ᵐ\u00A0(x\u00A0+\u00A02)ⁿ, P(2)\u00A0·\u00A0P(−1)\u00A0=\u00A064. Чему равно m + n?",
    options: ["3", "4", "5", "6", "7"],
    answer: 2,
  },
  { q: "(10!\u00A0/\u00A07!)\u00A0· (8!\u00A0/\u00A010!\u00A0+\u00A03!\u00A0/\u00A05!)\u00A0=\u00A0?", options: ["44", "48", "50", "54", "56"], answer: 0 },
  { q: "Какое число лишнее: 4, 9, 16, 20, 25?", options: ["4", "9", "20", "25"], answer: 2 },
  {
    q: "KLMNPR — правильный шестиугольник. Отрезки [KN] и [MP] пересекаются в точке S, |KS|\u00A0=\u00A012. Найдите площадь закрашенной части.",
    options: ["30√3", "36√3", "40√3", "45√3", "48√3"],
    answer: 2,
    img: "assets/q-hexagon.svg",
    alt: "Правильный шестиугольник KLMNPR, диагонали KN и MP пересекаются в S, закрашена часть KSML",
  },
  { q: "a : b = 2 : 3 и a = 8. Чему равно b?", options: ["10", "12", "14", "16"], answer: 1 },
];

// The questions are put on the page by a script, so the build-time typography does not reach them.
export const questions: Question[] = raw.map((q) => ({ ...q, q: nbsp(q.q) }));
