import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'uz' | 'ru' | 'en';
export type L = Record<Lang, string>;
export const LANGS: { code: Lang; label: string }[] = [
  { code: 'uz', label: 'O‘zb' },
  { code: 'ru', label: 'Рус' },
  { code: 'en', label: 'Eng' },
];

const ui = {
  'nav.about': { uz: 'Akademiya', ru: 'Академия', en: 'Academy' },
  'nav.courses': { uz: 'Kurslar', ru: 'Курсы', en: 'Courses' },
  'nav.quiz': { uz: 'Test', ru: 'Тест', en: 'Quiz' },
  'nav.projects': { uz: 'Loyihalar', ru: 'Проекты', en: 'Projects' },
  'nav.mentors': { uz: 'Mentorlar', ru: 'Менторы', en: 'Mentors' },
  'nav.branches': { uz: 'Filiallar', ru: 'Филиалы', en: 'Branches' },
  'nav.faq': { uz: 'FAQ', ru: 'FAQ', en: 'FAQ' },
  'cta.consult': { uz: 'Bepul konsultatsiya', ru: 'Бесплатная консультация', en: 'Free consultation' },
  'cta.courses': { uz: 'Kurslarni ko‘rish', ru: 'Смотреть курсы', en: 'View courses' },
  'cta.more': { uz: 'Batafsil', ru: 'Подробнее', en: 'Details' },
  'cta.enroll': { uz: 'Shu kursga yozilish', ru: 'Записаться на курс', en: 'Enroll in this course' },
  'hero.badge': { uz: '7–17 yoshli bolalar uchun IT akademiya', ru: 'IT-академия для детей 7–17 лет', en: 'IT academy for kids aged 7–17' },
  'hero.title': { uz: 'Farzandingiz kelajagini bugundan yarating', ru: 'Создайте будущее ребёнка уже сегодня', en: 'Build your child’s future, starting today' },
  'hero.sub': {
    uz: 'Dasturlash, robototexnika va grafik dizayn — o‘yin orqali, real loyihalar bilan va tajribali mentorlar yonida. Bola iste’mol qilishdan yaratishga o‘tadi.',
    ru: 'Программирование, робототехника и графический дизайн — через игру, на реальных проектах и рядом с опытными менторами. Ребёнок переходит от потребления к созиданию.',
    en: 'Programming, robotics and graphic design — through play, real projects and experienced mentors. Kids move from consuming technology to creating it.',
  },
  'hero.scroll': { uz: 'Pastga aylantiring', ru: 'Листайте вниз', en: 'Scroll down' },
  'stat.ages': { uz: 'yosh oralig‘i', ru: 'возраст учеников', en: 'age range' },
  'stat.tracks': { uz: 'yo‘nalish', ru: 'направлений', en: 'tracks' },
  'stat.group': { uz: 'o‘quvchi guruhda', ru: 'учеников в группе', en: 'students per group' },
  'stat.lesson': { uz: 'daqiqalik dars', ru: 'минут урок', en: 'minute lessons' },
  'demo': { uz: 'Demo kontent — haqiqiy ma’lumot bilan almashtiring', ru: 'Демо-контент — замените реальными данными', en: 'Demo content — replace with real data' },
  'about.kicker': { uz: 'Akademiya haqida', ru: 'Об академии', en: 'About the academy' },
  'about.title': { uz: 'Biz bolalarga texnologiyani tushunish emas, yaratishni o‘rgatamiz', ru: 'Мы учим детей не просто понимать технологии, а создавать их', en: 'We teach kids not only to understand technology, but to build it' },
  'about.text': {
    uz: 'Orbita — bu har bir dars kichik missiyaga aylanadigan o‘quv muhiti. Bola g‘oyadan boshlaydi, prototip yasaydi, sinab ko‘radi va natijani himoya qiladi.',
    ru: 'Orbita — учебная среда, где каждый урок превращается в небольшую миссию. Ребёнок начинает с идеи, делает прототип, тестирует и защищает результат.',
    en: 'Orbita is a learning environment where every lesson becomes a small mission. Kids start from an idea, prototype, test, and present the result.',
  },
  'method.title': { uz: 'Orbita metodikasi: 4 bosqich', ru: 'Методика Orbita: 4 этапа', en: 'The Orbita method: 4 stages' },
  'courses.kicker': { uz: 'Yo‘nalishlar', ru: 'Направления', en: 'Tracks' },
  'courses.title': { uz: 'Qiziqishga mos kursni tanlang', ru: 'Выберите курс по интересам', en: 'Pick a course that fits their interests' },
  'courses.all': { uz: 'Barchasi', ru: 'Все', en: 'All' },
  'courses.age': { uz: 'Yosh', ru: 'Возраст', en: 'Age' },
  'courses.duration': { uz: 'Davomiylik', ru: 'Длительность', en: 'Duration' },
  'courses.level': { uz: 'Daraja', ru: 'Уровень', en: 'Level' },
  'courses.curriculum': { uz: 'O‘quv dasturi (namuna)', ru: 'Программа (пример)', en: 'Curriculum preview' },
  'courses.outcome': { uz: 'Kurs yakunida', ru: 'По итогам курса', en: 'By the end' },
  'courses.empty': { uz: 'Bu yosh uchun kurs topilmadi', ru: 'Для этого возраста курсов нет', en: 'No courses for this age' },
  'courses.forAge': { uz: 'Yosh bo‘yicha', ru: 'По возрасту', en: 'By age' },
  'quiz.kicker': { uz: 'Interaktiv test', ru: 'Интерактивный тест', en: 'Interactive quiz' },
  'quiz.title': { uz: 'Qaysi IT yo‘nalish farzandingizga mos?', ru: 'Какое IT-направление подходит ребёнку?', en: 'Which IT track suits your child?' },
  'quiz.sub': { uz: '5 ta savol — 1 daqiqa. Javoblar brauzeringizda saqlanadi.', ru: '5 вопросов — 1 минута. Ответы сохраняются в браузере.', en: '5 questions — 1 minute. Answers are saved in your browser.' },
  'quiz.q': { uz: 'Savol', ru: 'Вопрос', en: 'Question' },
  'quiz.back': { uz: 'Orqaga', ru: 'Назад', en: 'Back' },
  'quiz.result': { uz: 'Sizga tavsiya etamiz', ru: 'Мы рекомендуем', en: 'We recommend' },
  'quiz.match': { uz: 'moslik', ru: 'совпадение', en: 'match' },
  'quiz.restart': { uz: 'Qaytadan', ru: 'Пройти заново', en: 'Retake' },
  'quiz.signup': { uz: 'Shu kursga konsultatsiya', ru: 'Консультация по курсу', en: 'Consult about this course' },
  'why.kicker': { uz: 'Nega Orbita', ru: 'Почему Orbita', en: 'Why Orbita' },
  'why.title': { uz: 'O‘qish — sarguzashtga aylanganda', ru: 'Когда учёба становится приключением', en: 'When learning becomes an adventure' },
  'projects.kicker': { uz: 'O‘quvchilar loyihalari', ru: 'Проекты учеников', en: 'Student projects' },
  'projects.title': { uz: 'Darsda yaratilgan ishlar', ru: 'Работы, созданные на уроках', en: 'Work built in class' },
  'projects.by': { uz: 'Muallif', ru: 'Автор', en: 'By' },
  'projects.tools': { uz: 'Vositalar', ru: 'Инструменты', en: 'Tools' },
  'mentors.kicker': { uz: 'Jamoa', ru: 'Команда', en: 'Team' },
  'mentors.title': { uz: 'Har bir o‘quvchi yonida — mentor', ru: 'Рядом с каждым учеником — ментор', en: 'A mentor beside every student' },
  'mentors.power': { uz: 'Super kuchi', ru: 'Суперсила', en: 'Superpower' },
  'reviews.kicker': { uz: 'Fikrlar', ru: 'Отзывы', en: 'Reviews' },
  'reviews.title': { uz: 'Ota-onalar va o‘quvchilar nima deydi', ru: 'Что говорят родители и ученики', en: 'What parents and students say' },
  'reviews.prev': { uz: 'Oldingi fikr', ru: 'Предыдущий отзыв', en: 'Previous review' },
  'reviews.next': { uz: 'Keyingi fikr', ru: 'Следующий отзыв', en: 'Next review' },
  'branches.kicker': { uz: 'Filiallar', ru: 'Филиалы', en: 'Branches' },
  'branches.title': { uz: 'Uyingizga yaqin filial', ru: 'Филиал рядом с домом', en: 'A branch near your home' },
  'branches.map': { uz: 'Xaritada ochish', ru: 'Открыть на карте', en: 'Open in maps' },
  'faq.kicker': { uz: 'Savollar', ru: 'Вопросы', en: 'Questions' },
  'faq.title': { uz: 'Ko‘p beriladigan savollar', ru: 'Частые вопросы', en: 'Frequently asked questions' },
  'form.kicker': { uz: 'Birinchi qadam', ru: 'Первый шаг', en: 'First step' },
  'form.title': { uz: 'Bepul konsultatsiya va sinov darsiga yoziling', ru: 'Запишитесь на бесплатную консультацию и пробный урок', en: 'Book a free consultation and trial lesson' },
  'form.text': { uz: 'Menejer qo‘ng‘iroq qilib, bolaning qiziqishlarini aniqlaydi va mos guruhni taklif qiladi.', ru: 'Менеджер позвонит, уточнит интересы ребёнка и подберёт группу.', en: 'A manager will call, learn about your child’s interests and suggest a group.' },
  'form.name': { uz: 'Ota-ona yoki o‘quvchi ismi', ru: 'Имя родителя или ученика', en: 'Parent or student name' },
  'form.phone': { uz: 'Telefon raqam', ru: 'Номер телефона', en: 'Phone number' },
  'form.age': { uz: 'Bolaning yoshi', ru: 'Возраст ребёнка', en: 'Child’s age' },
  'form.course': { uz: 'Qiziqtirgan kurs', ru: 'Интересующий курс', en: 'Preferred course' },
  'form.notsure': { uz: 'Hali bilmayman', ru: 'Пока не знаю', en: 'Not sure yet' },
  'form.submit': { uz: 'Ariza yuborish', ru: 'Отправить заявку', en: 'Send request' },
  'form.sending': { uz: 'Yuborilmoqda…', ru: 'Отправка…', en: 'Sending…' },
  'form.err.name': { uz: 'Ismni kiriting (kamida 2 harf)', ru: 'Введите имя (минимум 2 буквы)', en: 'Enter a name (at least 2 letters)' },
  'form.err.phone': { uz: 'To‘liq raqam kiriting: +998 XX XXX XX XX', ru: 'Введите полный номер: +998 XX XXX XX XX', en: 'Enter a full number: +998 XX XXX XX XX' },
  'form.err.age': { uz: 'Yosh 7 dan 17 gacha bo‘lishi kerak', ru: 'Возраст должен быть от 7 до 17', en: 'Age must be between 7 and 17' },
  'form.err.server': { uz: 'Xatolik yuz berdi. Qayta urinib ko‘ring.', ru: 'Произошла ошибка. Попробуйте снова.', en: 'Something went wrong. Please try again.' },
  'form.ok.title': { uz: 'Ariza qabul qilindi!', ru: 'Заявка принята!', en: 'Request received!' },
  'form.ok.text': { uz: 'Demo rejim: ma’lumot serverga yuborilmadi, faqat shu brauzerda saqlandi. API ulangach, menejer siz bilan bog‘lanadi.', ru: 'Демо-режим: данные не отправлены на сервер, а сохранены только в этом браузере. После подключения API менеджер свяжется с вами.', en: 'Demo mode: nothing was sent to a server — the request is stored only in this browser. Once an API is connected, a manager will contact you.' },
  'form.again': { uz: 'Yana ariza', ru: 'Ещё заявка', en: 'Another request' },
  'form.privacy': { uz: 'Ma’lumotlaringiz faqat aloqa uchun ishlatiladi.', ru: 'Данные используются только для связи.', en: 'Your data is used only to contact you.' },
  'footer.about': { uz: '7–17 yoshli bolalar uchun zamonaviy IT akademiya konsepti. Saytdagi raqamlar va manzillar namunaviy.', ru: 'Концепт современной IT-академии для детей 7–17 лет. Цифры и адреса на сайте — примерные.', en: 'A modern IT academy concept for kids aged 7–17. Figures and addresses on this site are samples.' },
  'footer.nav': { uz: 'Bo‘limlar', ru: 'Разделы', en: 'Sections' },
  'footer.contact': { uz: 'Aloqa', ru: 'Контакты', en: 'Contact' },
  'footer.rights': { uz: 'Barcha huquqlar himoyalangan.', ru: 'Все права защищены.', en: 'All rights reserved.' },
  'a11y.top': { uz: 'Yuqoriga', ru: 'Наверх', en: 'Back to top' },
  'a11y.menu': { uz: 'Menyu', ru: 'Меню', en: 'Menu' },
  'a11y.close': { uz: 'Yopish', ru: 'Закрыть', en: 'Close' },
  'a11y.skip': { uz: 'Asosiy kontentga o‘tish', ru: 'Перейти к содержимому', en: 'Skip to content' },
} satisfies Record<string, L>;

export type UIKey = keyof typeof ui;

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: UIKey) => string; tr: (v: L) => string };
const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('orbita.lang');
    return saved === 'ru' || saved === 'en' || saved === 'uz' ? saved : 'uz';
  });
  useEffect(() => {
    localStorage.setItem('orbita.lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);
  const value: Ctx = { lang, setLang, t: (k) => ui[k][lang], tr: (v) => v[lang] };
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  const c = useContext(I18nCtx);
  if (!c) throw new Error('useI18n outside provider');
  return c;
}
