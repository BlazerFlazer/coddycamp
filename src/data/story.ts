/**
 * STAIRCASE STORY CHAPTERS — edit freely.
 *
 * The official site (coddycamp.uz) does not publish a dated history, founders
 * or a founding year. Chapters therefore describe what the academy states about
 * itself today. Chapter "origin" is a PLACEHOLDER: replace `marker`, `title`
 * and `text` with verified history and set `status: 'verified'`.
 * `marker` is shown above the title — put a real year there once confirmed.
 */
import type { L } from '../lib/i18n';
import type { Status } from './verified';
import { SITE } from './verified';

const l = (uz: string, ru: string, en: string): L => ({ uz, ru, en });

export type Chapter = {
  id: string;
  marker: L;
  title: L;
  short: L;
  text: L;
  image: string;
  imageAlt: L;
  status: Status;
  source: string | null;
};

export const CHAPTERS: Chapter[] = [
  {
    id: 'origin', status: 'needs-verification', source: null,
    marker: l('Yil: tasdiqlanadi', 'Год: уточняется', 'Year: to be confirmed'),
    title: l('Boshlanish', 'Начало', 'The beginning'),
    short: l('CoddyCamp qanday boshlangani — bu bob tasdiqlangan tarix bilan to‘ldiriladi.', 'Как начинался CoddyCamp — глава ждёт проверенной истории.', 'How CoddyCamp began — this chapter awaits verified history.'),
    text: l(
      'Bu bob akademiyaning ilk kunlari uchun ajratilgan: tashkil topgan yil, asoschilar va birinchi filial. Rasmiy saytda bu ma’lumot e’lon qilinmagan, shuning uchun biz uni o‘ylab topmadik. Tasdiqlangan tarixni src/data/story.ts fayliga kiriting.',
      'Эта глава — о первых днях академии: год основания, основатели и первый филиал. На официальном сайте этой информации нет, поэтому мы её не выдумываем. Добавьте проверенную историю в src/data/story.ts.',
      'This chapter is reserved for the academy’s first days: founding year, founders and first branch. The official site doesn’t publish this, so we haven’t invented it. Add the verified history to src/data/story.ts.',
    ),
    image: '/cc/gallery/g9.webp', imageAlt: l('CoddyCamp binosi', 'Здание CoddyCamp', 'CoddyCamp building'),
  },
  {
    id: 'mission', status: 'verified', source: SITE,
    marker: l('Missiya', 'Миссия', 'Mission'),
    title: l('Kelajakka tayyorlash', 'Подготовка к будущему', 'Preparing for the future'),
    short: l('7–17 yoshli bolalarga IT, grafik dizayn va robototexnikani o‘rgatish.', 'Учим детей 7–17 лет IT, графическому дизайну и робототехнике.', 'Teaching IT, graphic design and robotics to kids aged 7–17.'),
    text: l(
      'CoddyCamp — bolalar uchun zamonaviy IT akademiyasi. Akademiya 7 yoshdan 17 yoshgacha bo‘lgan bolalarni IT, grafik dizayn va robototexnika orqali kelajak kasblariga tayyorlaydi.',
      'CoddyCamp — современная IT-академия для детей. Академия готовит детей от 7 до 17 лет к профессиям будущего через IT, графический дизайн и робототехнику.',
      'CoddyCamp is a modern IT academy for children. It prepares kids aged 7 to 17 for the professions of the future through IT, graphic design and robotics.',
    ),
    image: '/cc/gallery/g4.webp', imageAlt: l('Dars jarayoni', 'На занятии', 'In class'),
  },
  {
    id: 'method', status: 'verified', source: `${SITE}dasturlash`,
    marker: l('Yondashuv', 'Подход', 'Approach'),
    title: l('Koddan emas — robotlardan', 'Не с кода — с роботов', 'Not code first — robots first'),
    short: l('Dasturlash kursi robototexnika asoslaridan boshlanadi.', 'Курс программирования начинается с основ робототехники.', 'The programming course starts with robotics basics.'),
    text: l(
      'Dasturlash kursi ikki bosqichdan iborat. Darslar koddan emas, robotlardan boshlanadi — bolalar natijani tez ko‘radi va qiziqish saqlanadi. Ikkinchi bosqichda ular sayt, o‘yin va Telegram bot kabi loyihalar yasaydi.',
      'Курс программирования состоит из двух этапов. Занятия начинаются не с кода, а с роботов — дети быстро видят результат, и интерес сохраняется. На втором этапе они создают сайты, игры и Telegram-ботов.',
      'The programming course has two stages. Lessons start with robots, not code — kids see results quickly and stay interested. In stage two they build websites, games and Telegram bots.',
    ),
    image: '/cc/gallery/g6.webp', imageAlt: l('Dars jarayoni', 'На занятии', 'In class'),
  },
  {
    id: 'mentors', status: 'verified', source: SITE,
    marker: l('Jamoa', 'Команда', 'Team'),
    title: l('60+ malakali ustoz', '60+ педагогов', '60+ qualified mentors'),
    short: l('Har bir ustoz — mutaxassis va bolalarni sevadigan murabbiy.', 'Каждый педагог — специалист и наставник, любящий детей.', 'Every mentor is a specialist who loves working with kids.'),
    text: l(
      'CoddyCampdagi har bir ustoz nafaqat o‘z sohasining mutaxassisi, balki bolalar bilan ishlashni chin dildan yoqtiradigan murabbiydir. Darslarda yordamchi ustozlar va psixolog-metodist ham qatnashadi.',
      'Каждый педагог CoddyCamp — не только специалист, но и наставник, который искренне любит работать с детьми. На занятиях помогают ассистенты, а курсы разрабатывает психолог-методист.',
      'Every CoddyCamp mentor is not only a specialist but a coach who genuinely loves working with children. Assistant mentors and a psychologist-methodologist support the lessons.',
    ),
    image: '/cc/gallery/g5.webp', imageAlt: l('Ustoz dars paytida', 'Педагог на уроке', 'Mentor during a lesson'),
  },
  {
    id: 'coin', status: 'verified', source: SITE,
    marker: l('Motivatsiya', 'Мотивация', 'Motivation'),
    title: l('COIN va har haftalik tadbirlar', 'COIN и еженедельные события', 'COINs and weekly events'),
    short: l('Faollik uchun COIN, har hafta — bepul tadbir.', 'COIN за активность, каждую неделю — бесплатное событие.', 'COINs for being active, a free event every week.'),
    text: l(
      'O‘quvchilar darsdagi faollik va vazifalar uchun COIN olishadi va ularni telefon, noutbuk kabi sovg‘alarga almashtirishadi. Bolalar zerikmasligi uchun har hafta bepul tadbirlar o‘tkaziladi.',
      'Ученики получают COIN за активность и домашние задания и обменивают их на призы — телефоны, ноутбуки. Чтобы детям не было скучно, каждую неделю проходят бесплатные мероприятия.',
      'Students earn COINs for activity and homework and trade them for prizes like phones and laptops. Free events run every week so kids never get bored.',
    ),
    image: '/cc/gallery/g3.webp', imageAlt: l('Dars jarayoni', 'На занятии', 'In class'),
  },
  {
    id: 'branches', status: 'verified', source: SITE,
    marker: l('Bugun', 'Сегодня', 'Today'),
    title: l('6 filial, 2500+ o‘quvchi', '6 филиалов, 2500+ учеников', '6 branches, 2,500+ students'),
    short: l('Toshkent bo‘ylab 6 filial, 5000+ bitiruvchi.', '6 филиалов в Ташкенте, 5000+ выпускников.', '6 branches across Tashkent, 5,000+ graduates.'),
    text: l(
      'Bugun CoddyCamp Toshkent bo‘ylab 6 ta filialda ishlaydi: Ganga, Novza, Sergeli, Yunusobod, Yashnobod va Buyuk Ipak Yo‘li. Rasmiy saytga ko‘ra 2500+ o‘quvchi tahsil oladi, 5000+ bitiruvchi bor va 2000 dan ortiq ota-ona ishonch bildirgan.',
      'Сегодня CoddyCamp работает в 6 филиалах Ташкента: Ганга, Новза, Сергели, Юнусабад, Яшнабад и Буюк Ипак Йули. По данным официального сайта — 2500+ учеников, 5000+ выпускников и более 2000 доверившихся родителей.',
      'Today CoddyCamp runs 6 branches across Tashkent: Ganga, Novza, Sergeli, Yunusobod, Yashnobod and Buyuk Ipak Yo‘li. According to the official site: 2,500+ students, 5,000+ graduates and over 2,000 parents who trust the academy.',
    ),
    image: '/cc/gallery/g1.webp', imageAlt: l('Yunusobod filiali', 'Филиал Юнусабад', 'Yunusobod branch'),
  },
];
