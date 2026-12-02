import type { L } from '../lib/i18n';
import { SITE } from './verified';

export type CourseId = 'robotics' | 'design' | 'web';

/** Courses as published on coddycamp.uz (course pages). */
export type Course = {
  id: CourseId;
  emoji: string;
  hue: string;
  ageMin: number;
  ageMax: number;
  /** false when the course page doesn't state an age range (academy-wide 7–17 used) */
  ageVerified: boolean;
  months: number;
  lessons: string;
  title: L;
  short: L;
  modules: L[];
  tools: string[];
  source: string;
};

const l = (uz: string, ru: string, en: string): L => ({ uz, ru, en });

export const COURSES: Course[] = [
  {
    id: 'robotics', emoji: '⚙', hue: 'linear-gradient(135deg,#FF4F28,#FF8562)', ageMin: 7, ageMax: 17, ageVerified: false, months: 19, lessons: '222', source: `${SITE}robototexnika`,
    title: l('Robototexnika', 'Робототехника', 'Robotics'),
    short: l('Farzandingiz robotlar, aqlli uy va mashinalar yasashni hamda ularni harakatga keltirishni o‘rganadi. Mantiqiy fikrlash, sabr va qat’iyat rivojlanadi.', 'Ребёнок учится собирать роботов, умный дом и машины и приводить их в движение. Развиваются логика, терпение и упорство.', 'Kids learn to build robots, smart homes and cars and bring them to life — developing logic, patience and persistence.'),
    modules: [l('1-modul: WeDo, Scratch Junior, Znatok — 15 ta dars', '1 модуль: WeDo, Scratch Junior, «Знаток» — 15 уроков', 'Module 1: WeDo, Scratch Junior, Znatok — 15 lessons'), l('2–4-modullar — o‘quv rejasi rasmiy sahifada', 'Модули 2–4 — программа на официальной странице', 'Modules 2–4 — see the official course page')],
    tools: ['WeDo', 'Scratch Junior', 'Znatok'],
  },
  {
    id: 'design', emoji: '✦', hue: 'linear-gradient(135deg,#FF4F28,#D3FF74)', ageMin: 11, ageMax: 17, ageVerified: true, months: 13, lessons: '155', source: `${SITE}grafik-dizayn`,
    title: l('Grafik dizayn', 'Графический дизайн', 'Graphic design'),
    short: l('Banner, logotip, poster yasash hamda rang, shrift va kompozitsiya bilan ishlash. Did, tartib va mantiqiy fikrlash rivojlanadi.', 'Баннеры, логотипы, постеры, работа с цветом, шрифтом и композицией. Развиваются вкус, порядок и логика.', 'Banners, logos and posters; working with colour, type and composition — building taste, order and logical thinking.'),
    modules: [l('Canva va Figma', 'Canva и Figma', 'Canva & Figma'), l('MagicaVoxel va 3D printer', 'MagicaVoxel и 3D-принтер', 'MagicaVoxel & 3D printing'), l('Photoshop va Illustrator', 'Photoshop и Illustrator', 'Photoshop & Illustrator'), l('Mobilografiya', 'Мобилография', 'Mobile photography'), l('Blender va After Effects', 'Blender и After Effects', 'Blender & After Effects')],
    tools: ['Canva', 'Figma', 'Photoshop', 'Illustrator', 'Blender', 'After Effects'],
  },
  {
    id: 'web', emoji: '</>', hue: 'linear-gradient(135deg,#0D2237,#2b4d73)', ageMin: 9, ageMax: 17, ageVerified: true, months: 32, lessons: '365', source: `${SITE}dasturlash`,
    title: l('Dasturlash', 'Программирование', 'Programming'),
    short: l('Ikki bosqich: avval robototexnika asoslari, keyin sayt, o‘yin va Telegram bot yaratish. Mantiqiy fikrlash va muammo yechish ko‘nikmasi rivojlanadi.', 'Два этапа: сначала основы робототехники, затем сайты, игры и Telegram-боты. Развиваются логика и умение решать задачи.', 'Two stages: robotics basics first, then websites, games and Telegram bots — building logic and problem-solving.'),
    modules: [l('Junior (9–12 yosh): WeDo, Scratch Junior, Znatok…', 'Junior (9–12 лет): WeDo, Scratch Junior, «Знаток»…', 'Junior (9–12): WeDo, Scratch Junior, Znatok…'), l('Senior (12–17): Foundation — 20 dars', 'Senior (12–17): Foundation — 20 уроков', 'Senior (12–17): Foundation — 20 lessons'), l('HTML / CSS / Tailwind — 30 dars', 'HTML / CSS / Tailwind — 30 уроков', 'HTML / CSS / Tailwind — 30 lessons'), l('JavaScript / Leaflet — 30 dars', 'JavaScript / Leaflet — 30 уроков', 'JavaScript / Leaflet — 30 lessons'), l('React / GitHub — 35 dars, Next.js — 20 dars', 'React / GitHub — 35 уроков, Next.js — 20 уроков', 'React / GitHub — 35 lessons, Next.js — 20 lessons')],
    tools: ['Scratch', 'HTML/CSS', 'JavaScript', 'React', 'Next.js', 'GitHub'],
  },
];

export type QuizOption = { label: L; scores: Partial<Record<CourseId, number>> };
export const QUIZ: { q: L; options: QuizOption[] }[] = [
  {
    q: l('Bo‘sh vaqtida farzandingiz ko‘proq nima qiladi?', 'Чем ребёнок чаще занят в свободное время?', 'What does your child do most in free time?'),
    options: [
      { label: l('Rasm chizadi yoki narsalarni bezaydi', 'Рисует или что-то украшает', 'Draws or decorates things'), scores: { design: 3 } },
      { label: l('Konstruktor yig‘adi, narsalarni ochib ko‘radi', 'Собирает конструктор, разбирает вещи', 'Builds kits, takes things apart'), scores: { robotics: 3 } },
      { label: l('Kompyuter o‘yinlari o‘ynaydi', 'Играет в компьютерные игры', 'Plays video games'), scores: { web: 3 } },
      { label: l('“Bu qanday ishlaydi?” deb so‘raydi', 'Спрашивает «как это работает?»', 'Asks “how does this work?”'), scores: { web: 2, robotics: 2 } },
    ],
  },
  {
    q: l('Farzandingiz necha yoshda?', 'Сколько лет ребёнку?', 'How old is your child?'),
    options: [
      { label: l('7–8 yosh', '7–8 лет', '7–8'), scores: { robotics: 4 } },
      { label: l('9–10 yosh', '9–10 лет', '9–10'), scores: { robotics: 2, web: 2 } },
      { label: l('11–13 yosh', '11–13 лет', '11–13'), scores: { web: 2, design: 2, robotics: 1 } },
      { label: l('14–17 yosh', '14–17 лет', '14–17'), scores: { web: 3, design: 2 } },
    ],
  },
  {
    q: l('Qaysi fan unga yoqadi?', 'Какой предмет ему нравится?', 'Which school subject do they enjoy?'),
    options: [
      { label: l('Matematika', 'Математика', 'Math'), scores: { web: 3 } },
      { label: l('Fizika / texnologiya', 'Физика / технология', 'Physics / tech class'), scores: { robotics: 3 } },
      { label: l('Tasviriy san’at', 'ИЗО', 'Art'), scores: { design: 3 } },
      { label: l('Adabiyot va hikoyalar', 'Литература и истории', 'Literature & stories'), scores: { design: 2, web: 1 } },
    ],
  },
  {
    q: l('Qanday natija uni ko‘proq ruhlantiradi?', 'Какой результат его больше вдохновит?', 'Which result would excite them most?'),
    options: [
      { label: l('O‘zi yasagan o‘yin yoki Telegram bot', 'Своя игра или Telegram-бот', 'Their own game or Telegram bot'), scores: { web: 3 } },
      { label: l('Xonada yuradigan robot', 'Робот, который ездит по комнате', 'A robot rolling around the room'), scores: { robotics: 3 } },
      { label: l('Chiroyli logotip yoki poster', 'Красивый логотип или постер', 'A beautiful logo or poster'), scores: { design: 3 } },
      { label: l('3D model yoki animatsiya', '3D-модель или анимация', 'A 3D model or animation'), scores: { design: 2, robotics: 1 } },
    ],
  },
  {
    q: l('U qanday ishlashni afzal ko‘radi?', 'Как ему комфортнее работать?', 'How do they prefer to work?'),
    options: [
      { label: l('Qo‘llari bilan, jismoniy narsalar', 'Руками, с физическими предметами', 'Hands-on, with physical objects'), scores: { robotics: 2 } },
      { label: l('Ekranda, vizual tarzda', 'На экране, визуально', 'On screen, visually'), scores: { design: 2 } },
      { label: l('Mantiqiy jumboqlar yechib', 'Решая логические задачи', 'Solving logic puzzles'), scores: { web: 2 } },
      { label: l('Jamoada, g‘oya bilan bo‘lishib', 'В команде, делясь идеями', 'In a team, sharing ideas'), scores: { web: 1, design: 1, robotics: 1 } },
    ],
  },
];

/**
 * SAMPLE student projects — NOT from CoddyCamp. The official site doesn't publish
 * student projects. Replace with consented, officially featured work.
 */
export type ProjectCat = 'games' | 'web' | 'robotics' | 'design';
export const PROJECTS: { id: string; cat: ProjectCat; title: L; author: L; text: L; tools: string[]; hue: string; glyph: string }[] = [
  { id: 'p1', cat: 'games', glyph: '🚀', hue: 'linear-gradient(135deg,#0D2237,#2b4d73)', title: l('O‘yin loyihasi (namuna)', 'Игровой проект (пример)', 'Game project (sample)'), author: l('Tasdiqlangan muallif kerak', 'Нужен подтверждённый автор', 'Verified author needed'), text: l('Scratch yoki Roblox’da yaratilgan o‘quvchi o‘yini uchun joy.', 'Место для игры ученика в Scratch или Roblox.', 'Placeholder for a student game built in Scratch or Roblox.'), tools: ['Scratch'] },
  { id: 'p2', cat: 'web', glyph: '🌐', hue: 'linear-gradient(135deg,#FF4F28,#FF8562)', title: l('Veb-sayt (namuna)', 'Веб-сайт (пример)', 'Website (sample)'), author: l('Tasdiqlangan muallif kerak', 'Нужен подтверждённый автор', 'Verified author needed'), text: l('HTML/CSS/JavaScript bilan yasalgan sayt uchun joy.', 'Место для сайта на HTML/CSS/JavaScript.', 'Placeholder for a site built with HTML/CSS/JavaScript.'), tools: ['HTML', 'CSS', 'JavaScript'] },
  { id: 'p3', cat: 'robotics', glyph: '🤖', hue: 'linear-gradient(135deg,#FF4F28,#D3FF74)', title: l('Robot (namuna)', 'Робот (пример)', 'Robot (sample)'), author: l('Tasdiqlangan muallif kerak', 'Нужен подтверждённый автор', 'Verified author needed'), text: l('WeDo yoki Znatok bilan yig‘ilgan robot uchun joy.', 'Место для робота на WeDo или «Знаток».', 'Placeholder for a WeDo or Znatok robot.'), tools: ['WeDo'] },
  { id: 'p4', cat: 'design', glyph: '🎨', hue: 'linear-gradient(135deg,#2b4d73,#87A5C4)', title: l('Dizayn ishi (namuna)', 'Дизайн-работа (пример)', 'Design work (sample)'), author: l('Tasdiqlangan muallif kerak', 'Нужен подтверждённый автор', 'Verified author needed'), text: l('Figma yoki Photoshop’da yaratilgan poster/logotip uchun joy.', 'Место для постера/логотипа в Figma или Photoshop.', 'Placeholder for a poster or logo made in Figma or Photoshop.'), tools: ['Figma'] },
];
