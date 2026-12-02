import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'uz' | 'ru' | 'en';
export type L = Record<Lang, string>;
export const LANGS: { code: Lang; label: string }[] = [
  { code: 'uz', label: 'Uz' },
  { code: 'ru', label: 'Ru' },
  { code: 'en', label: 'En' },
];

const ui = {
  'nav.story': { uz: 'Tarix', ru: 'История', en: 'Story' },
  'nav.about': { uz: 'Biz haqimizda', ru: 'О нас', en: 'About' },
  'nav.courses': { uz: 'Kurslar', ru: 'Курсы', en: 'Courses' },
  'nav.quiz': { uz: 'Test', ru: 'Тест', en: 'Quiz' },
  'nav.mentors': { uz: 'Ustozlar', ru: 'Педагоги', en: 'Mentors' },
  'nav.gallery': { uz: 'Akademiya hayoti', ru: 'Жизнь академии', en: 'Academy life' },
  'nav.branches': { uz: 'Filiallar', ru: 'Филиалы', en: 'Branches' },
  'nav.faq': { uz: 'Savollar', ru: 'Вопросы', en: 'FAQ' },
  'nav.projects': { uz: 'Loyihalar', ru: 'Проекты', en: 'Student projects' },
  'nav.contact': { uz: 'Aloqa', ru: 'Контакты', en: 'Contact' },
  'nav.explore': { uz: 'Akademiya 3D', ru: 'Академия 3D', en: 'Academy 3D' },
  'loader.label': { uz: 'Akademiya yuklanmoqda', ru: 'Загружаем академию', en: 'Loading the academy' },
  'intro.kicker': { uz: 'Yosh dasturchilar IT akademiyasi', ru: 'IT-академия юных программистов', en: 'IT academy for young programmers' },
  'intro.sub': { uz: 'Binoga yaqinlashing, ichkariga kiring va CoddyCamp hikoyasi bo‘ylab yuqoriga ko‘tariling.', ru: 'Подойдите к зданию, войдите внутрь и поднимитесь по истории CoddyCamp.', en: 'Approach the building, step inside and climb through the CoddyCamp story.' },
  'intro.start': { uz: 'Sayohatni boshlash', ru: 'Начать путешествие', en: 'Start the journey' },
  'intro.skip': { uz: 'Kirishni o‘tkazib yuborish', ru: 'Пропустить интро', en: 'Skip intro' },
  'intro.recon': { uz: '3D rekonstruksiya — coddycamp.uz’dagi rasmiy surat asosida, o‘lchamlar taxminiy', ru: '3D-реконструкция по официальному фото с coddycamp.uz, пропорции примерные', en: '3D reconstruction from an official coddycamp.uz photo — proportions estimated' },
  'intro.headline': { uz: 'Farzandingizga kelajak kasblarini o‘rgatamiz!', ru: 'Учим вашего ребёнка профессиям будущего!', en: 'We teach your child the professions of the future!' },
  'intro.welcome': { uz: 'Xush kelibsiz', ru: 'Добро пожаловать', en: 'Welcome' },
  'intro.concept': { uz: 'Ichki makon — rasmiy suratlardan ilhomlangan konseptual vizualizatsiya', ru: 'Интерьер — концептуальная визуализация по мотивам официальных фото', en: 'Interior — a conceptual visualisation inspired by official photos' },
  'intro.r0': { uz: 'Yetib kelish', ru: 'Прибытие', en: 'Arrival' },
  'intro.r1': { uz: 'Bino', ru: 'Здание', en: 'Building' },
  'intro.r2': { uz: 'Kirish', ru: 'Вход', en: 'Entrance' },
  'intro.r3': { uz: 'Qabulxona', ru: 'Холл', en: 'Lobby' },
  'explore.kicker': { uz: 'Interaktiv 3D', ru: 'Интерактивное 3D', en: 'Interactive 3D' },
  'explore.title': { uz: 'Akademiyani kashf eting', ru: 'Исследуйте академию', en: 'Explore the academy' },
  'explore.hint': { uz: 'Joyni tanlang yoki 3D sahnadagi nuqtani bosing', ru: 'Выберите место или нажмите на точку в 3D-сцене', en: 'Pick a place or tap a marker in the 3D scene' },
  'explore.documented': { uz: 'Hujjatlangan: rasmiy suratlar', ru: 'Документально: официальные фото', en: 'Documented: official photos' },
  'explore.conceptual': { uz: 'Konseptual vizualizatsiya', ru: 'Концептуальная визуализация', en: 'Conceptual visualisation' },
  'explore.real': { uz: 'Haqiqiy suratlar (coddycamp.uz)', ru: 'Реальные фото (coddycamp.uz)', en: 'Real photos (coddycamp.uz)' },
  'hack.kicker': { uz: 'O‘quvchilar loyihalari', ru: 'Проекты учеников', en: 'Student projects' },
  'hack.title': { uz: 'CoddyCamp Hackathon 2026 g‘oliblari', ru: 'Победители CoddyCamp Hackathon 2026', en: 'CoddyCamp Hackathon 2026 winners' },
  'hack.place': { uz: '-o‘rin', ru: '-е место', en: ' place' },
  'hack.team': { uz: 'Jamoa', ru: 'Команда', en: 'Team' },
  'events.title': { uz: 'Tadbirlar', ru: 'Мероприятия', en: 'Events' },
  'events.source': { uz: 'Manba: rasmiy Telegram kanal', ru: 'Источник: официальный Telegram-канал', en: 'Source: official Telegram channel' },
  'marquee': { uz: 'IT · GRAFIK DIZAYN · ROBOTOTEXNIKA · 7–17 YOSH · ', ru: 'IT · ГРАФИЧЕСКИЙ ДИЗАЙН · РОБОТОТЕХНИКА · 7–17 ЛЕТ · ', en: 'IT · GRAPHIC DESIGN · ROBOTICS · AGES 7–17 · ' },
  'cta.consult': { uz: 'Bepul konsultatsiya', ru: 'Бесплатная консультация', en: 'Free consultation' },
  'cta.courses': { uz: 'Kurslarni ko‘rish', ru: 'Смотреть курсы', en: 'View courses' },
  'cta.more': { uz: 'Batafsil', ru: 'Подробнее', en: 'Details' },
  'cta.enroll': { uz: 'Shu kursga yozilish', ru: 'Записаться на курс', en: 'Enroll in this course' },
  'cta.contact': { uz: 'Aloqa uchun', ru: 'Для связи', en: 'Contact us' },

  'stair.intro.kicker': { uz: 'CoddyCamp IT akademiyasi', ru: 'IT-академия CoddyCamp', en: 'CoddyCamp IT Academy' },
  'stair.intro.title': { uz: 'Hikoya zinapoyasi', ru: 'Лестница историй', en: 'The story staircase' },
  'stair.intro.sub': { uz: '6 bob — akademiya haqida. Har bir maydonchada bitta bob: yuqoriga ko‘tariling.', ru: '6 глав об академии — по одной на каждой площадке. Поднимайтесь.', en: '6 chapters about the academy — one on every landing. Climb on.' },
  'stair.hint': { uz: 'Yuqoriga chiqish uchun aylantiring', ru: 'Листайте, чтобы подняться', en: 'Scroll to climb' },
  'stair.hint.drag': { uz: 'Atrofni ko‘rish uchun sichqoncha yoki barmoqni suring', ru: 'Двигайте мышью или пальцем, чтобы осмотреться', en: 'Move the mouse or drag to look around' },
  'stair.skip': { uz: 'O‘tkazib yuborish', ru: 'Пропустить', en: 'Skip' },
  'stair.read': { uz: 'Hikoyani ochish', ru: 'Открыть историю', en: 'Open story' },
  'stair.prev': { uz: 'Oldingi bob', ru: 'Предыдущая глава', en: 'Previous chapter' },
  'stair.next': { uz: 'Keyingi bob', ru: 'Следующая глава', en: 'Next chapter' },
  'stair.chapter': { uz: 'Bob', ru: 'Глава', en: 'Chapter' },
  'stair.summit': { uz: 'Cho‘qqi', ru: 'Вершина', en: 'Summit' },
  'stair.start': { uz: 'Boshlanish', ru: 'Старт', en: 'Start' },
  'stair.clickStation': { uz: 'Stendni bosing yoki “Hikoyani ochish”', ru: 'Нажмите на стенд или «Открыть историю»', en: 'Tap the station or “Open story”' },
  'stair.continue': { uz: 'Davom etish uchun aylantiring', ru: 'Листайте дальше', en: 'Keep scrolling to continue' },
  'status.verified': { uz: 'Rasmiy saytdan', ru: 'С официального сайта', en: 'From the official site' },
  'status.needs': { uz: 'Tasdiqlanishi kerak', ru: 'Требует проверки', en: 'Needs verification' },
  'status.file': { uz: 'Rasmiy sayt surati', ru: 'Фото с официального сайта', en: 'Photo from the official site' },
  'status.source': { uz: 'Manba', ru: 'Источник', en: 'Source' },

  'summit.kicker': { uz: 'Siz cho‘qqiga yetdingiz', ru: 'Вы на вершине', en: 'You’ve reached the summit' },
  'summit.title': { uz: 'Farzandingiz kelajagini bugundan yarating', ru: 'Создайте будущее ребёнка уже сегодня', en: 'Build your child’s future, starting today' },
  'summit.sub': { uz: 'CoddyCamp — bolalar uchun zamonaviy IT akademiyasi. Biz 7 yoshdan 17 yoshgacha bo‘lgan bolalarni IT, grafik dizayn va robototexnika orqali kelajakka tayyorlaymiz.', ru: 'CoddyCamp — современная IT-академия для детей. Мы готовим детей от 7 до 17 лет к будущему через IT, графический дизайн и робототехнику.', en: 'CoddyCamp is a modern IT academy for children. We prepare kids aged 7 to 17 for the future through IT, graphic design and robotics.' },
  'summit.enter': { uz: 'Saytga kirish', ru: 'Перейти на сайт', en: 'Enter the site' },

  'about.kicker': { uz: 'Biz haqimizda', ru: 'О нас', en: 'About us' },
  'about.title': { uz: 'Farzandingizda kelajak ko‘nikmalarini rivojlantiramiz', ru: 'Развиваем навыки будущего у вашего ребёнка', en: 'We grow future skills in your child' },
  'about.text': { uz: 'Biz 7 yoshdan 17 yoshgacha bo‘lgan bolalarga IT, grafik dizayn va robototexnika sohalarini o‘rgatish orqali kelajakka tayyorlaymiz. Darslar haftada 3 kun, 1,5 soatdan, oflayn formatda o‘tadi.', ru: 'Мы готовим детей от 7 до 17 лет к будущему, обучая IT, графическому дизайну и робототехнике. Занятия — 3 раза в неделю по 1,5 часа, офлайн.', en: 'We prepare kids aged 7 to 17 for the future by teaching IT, graphic design and robotics. Lessons run offline, 3 days a week, 1.5 hours each.' },
  'about.diploma': { uz: 'CoddyCamp diplomi', ru: 'Диплом CoddyCamp', en: 'CoddyCamp diploma' },
  'about.diploma.text': { uz: 'Ichki sertifikat — farzandingiz mehnati va bilimining tan olinishi.', ru: 'Внутренний сертификат — признание труда и знаний ребёнка.', en: 'An internal certificate recognising your child’s work and knowledge.' },
  'about.diploma.1': { uz: 'Universitetga kirishda ustunlik', ru: 'Преимущество при поступлении в вуз', en: 'An edge in university admission' },
  'about.diploma.2': { uz: 'Ishga joylashishda afzallik', ru: 'Преимущество при трудоустройстве', en: 'An advantage when job hunting' },
  'about.statsNote': { uz: 'Raqamlar coddycamp.uz saytidan olingan', ru: 'Цифры взяты с сайта coddycamp.uz', en: 'Figures as published on coddycamp.uz' },

  'courses.kicker': { uz: 'Kurslarimiz', ru: 'Наши курсы', en: 'Our courses' },
  'courses.title': { uz: 'Kurslarimiz bilan tanishing', ru: 'Познакомьтесь с нашими курсами', en: 'Meet our courses' },
  'courses.all': { uz: 'Barchasi', ru: 'Все', en: 'All' },
  'courses.age': { uz: 'Yosh', ru: 'Возраст', en: 'Age' },
  'courses.duration': { uz: 'Davomiyligi', ru: 'Длительность', en: 'Duration' },
  'courses.lessons': { uz: 'Darslar soni', ru: 'Уроков', en: 'Lessons' },
  'courses.format': { uz: 'Oflayn · 1,5 soat', ru: 'Офлайн · 1,5 часа', en: 'Offline · 1.5 h' },
  'courses.curriculum': { uz: 'O‘quv rejasi', ru: 'Программа', en: 'Curriculum' },
  'courses.official': { uz: 'Rasmiy o‘quv rejasini ko‘rish', ru: 'Официальная программа', en: 'Official curriculum page' },
  'courses.empty': { uz: 'Bu yosh uchun kurs topilmadi', ru: 'Для этого возраста курсов нет', en: 'No courses for this age' },
  'courses.forAge': { uz: 'Yosh bo‘yicha', ru: 'По возрасту', en: 'By age' },
  'courses.ageNote': { uz: 'Kurs sahifasida yosh ko‘rsatilmagan — akademiya bo‘yicha 7–17', ru: 'На странице курса возраст не указан — по академии 7–17', en: 'Age not stated on the course page — academy-wide 7–17' },

  'quiz.kicker': { uz: 'Interaktiv test', ru: 'Интерактивный тест', en: 'Interactive quiz' },
  'quiz.title': { uz: 'Qaysi yo‘nalish farzandingizga mos?', ru: 'Какое направление подходит ребёнку?', en: 'Which track suits your child?' },
  'quiz.sub': { uz: '5 ta savol — 1 daqiqa. Javoblar brauzeringizda saqlanadi.', ru: '5 вопросов — 1 минута. Ответы сохраняются в браузере.', en: '5 questions — 1 minute. Answers are saved in your browser.' },
  'quiz.q': { uz: 'Savol', ru: 'Вопрос', en: 'Question' },
  'quiz.back': { uz: 'Orqaga', ru: 'Назад', en: 'Back' },
  'quiz.result': { uz: 'Sizga tavsiya etamiz', ru: 'Мы рекомендуем', en: 'We recommend' },
  'quiz.match': { uz: 'moslik', ru: 'совпадение', en: 'match' },
  'quiz.restart': { uz: 'Qaytadan', ru: 'Пройти заново', en: 'Retake' },
  'quiz.signup': { uz: 'Shu kursga konsultatsiya', ru: 'Консультация по курсу', en: 'Consult about this course' },

  'why.kicker': { uz: 'Nega CoddyCamp', ru: 'Почему CoddyCamp', en: 'Why CoddyCamp' },
  'why.title': { uz: 'Nega ota-onalar aynan CoddyCampni tanlashmoqda?', ru: 'Почему родители выбирают именно CoddyCamp?', en: 'Why do parents choose CoddyCamp?' },
  'mentors.kicker': { uz: 'Jamoa', ru: 'Команда', en: 'Team' },
  'mentors.title': { uz: 'Malakali ustozlarimiz', ru: 'Наши педагоги', en: 'Our mentors' },
  'mentors.sub': { uz: 'Har bir ustoz — o‘z sohasining mutaxassisi va bolalar bilan ishlashni chin dildan yoqtiradigan murabbiy.', ru: 'Каждый педагог — специалист и наставник, который искренне любит работать с детьми.', en: 'Every mentor is a specialist who genuinely loves working with children.' },
  'mentors.more': { uz: 'Ustoz haqida', ru: 'О педагоге', en: 'About the mentor' },
  'mentors.power': { uz: 'Super kuchi', ru: 'Суперсила', en: 'Superpower' },
  'mentors.edu': { uz: 'Ta’lim', ru: 'Образование', en: 'Education' },
  'gallery.kicker': { uz: 'Akademiya hayoti', ru: 'Жизнь академии', en: 'Academy life' },
  'gallery.title': { uz: 'Darslar, filiallar va muhit', ru: 'Уроки, филиалы и атмосфера', en: 'Lessons, branches and atmosphere' },
  'gallery.note': { uz: 'Suratlar coddycamp.uz saytidan. Tadbirlar sanasi va nomi tasdiqlangach qo‘shiladi.', ru: 'Фото с coddycamp.uz. Названия и даты мероприятий будут добавлены после проверки.', en: 'Photos from coddycamp.uz. Event names and dates will be added once verified.' },
  'projects.kicker': { uz: 'O‘quvchilar loyihalari', ru: 'Проекты учеников', en: 'Student projects' },
  'projects.title': { uz: 'Loyihalar vitrinasi', ru: 'Витрина проектов', en: 'Project showcase' },
  'projects.note': { uz: 'Namuna kartalar: rasmiy saytda o‘quvchi loyihalari e’lon qilinmagan. Tasdiqlangan (va ota-ona roziligi bilan) ishlar bilan almashtiring.', ru: 'Карточки-примеры: на официальном сайте проекты учеников не опубликованы. Замените подтверждёнными работами (с согласия родителей).', en: 'Sample cards: the official site doesn’t publish student projects. Replace with verified work (with parental consent).' },
  'projects.by': { uz: 'Muallif', ru: 'Автор', en: 'By' },
  'projects.tools': { uz: 'Vositalar', ru: 'Инструменты', en: 'Tools' },
  'reviews.kicker': { uz: 'Fikrlar', ru: 'Отзывы', en: 'Reviews' },
  'reviews.title': { uz: '2000 dan ortiq ota-onalar ishonch bildirgan', ru: 'Более 2000 родителей доверяют нам', en: 'Over 2,000 parents trust us' },
  'reviews.who': { uz: 'Ota-ona fikri · coddycamp.uz', ru: 'Отзыв родителя · coddycamp.uz', en: 'Parent review · coddycamp.uz' },
  'reviews.prev': { uz: 'Oldingi fikr', ru: 'Предыдущий отзыв', en: 'Previous review' },
  'reviews.next': { uz: 'Keyingi fikr', ru: 'Следующий отзыв', en: 'Next review' },
  'branches.kicker': { uz: 'Filiallar', ru: 'Филиалы', en: 'Branches' },
  'branches.title': { uz: 'O‘zingizga qulay filialni tanlang', ru: 'Выберите удобный филиал', en: 'Choose a branch near you' },
  'branches.map': { uz: 'Manzilni ko‘rish', ru: 'Открыть на карте', en: 'Open in maps' },
  'faq.kicker': { uz: 'Savollar', ru: 'Вопросы', en: 'Questions' },
  'faq.title': { uz: 'Ko‘p beriladigan savollar', ru: 'Частые вопросы', en: 'Frequently asked questions' },

  'form.kicker': { uz: 'Birinchi qadam', ru: 'Первый шаг', en: 'First step' },
  'form.title': { uz: 'Bepul konsultatsiyaga ro‘yxatdan o‘ting', ru: 'Запишитесь на бесплатную консультацию', en: 'Sign up for a free consultation' },
  'form.text': { uz: 'Ma’lumotlaringizni qoldiring — farzandingizga mos yo‘nalish va filialni birga tanlaymiz.', ru: 'Оставьте данные — вместе подберём направление и филиал для ребёнка.', en: 'Leave your details — together we’ll pick the right track and branch.' },
  'form.name': { uz: 'Ismingiz', ru: 'Ваше имя', en: 'Your name' },
  'form.phone': { uz: 'Telefon raqam', ru: 'Номер телефона', en: 'Phone number' },
  'form.age': { uz: 'Bolaning yoshi', ru: 'Возраст ребёнка', en: 'Child’s age' },
  'form.course': { uz: 'Qiziqtirgan kurs', ru: 'Интересующий курс', en: 'Preferred course' },
  'form.notsure': { uz: 'Hali bilmayman', ru: 'Пока не знаю', en: 'Not sure yet' },
  'form.submit': { uz: 'Ro‘yxatdan o‘tish', ru: 'Записаться', en: 'Sign up' },
  'form.sending': { uz: 'Yuborilmoqda…', ru: 'Отправка…', en: 'Sending…' },
  'form.err.name': { uz: 'Ismni kiriting (kamida 2 harf)', ru: 'Введите имя (минимум 2 буквы)', en: 'Enter a name (at least 2 letters)' },
  'form.err.phone': { uz: 'To‘liq raqam kiriting: +998 XX XXX XX XX', ru: 'Введите полный номер: +998 XX XXX XX XX', en: 'Enter a full number: +998 XX XXX XX XX' },
  'form.err.age': { uz: 'Yosh 7 dan 17 gacha bo‘lishi kerak', ru: 'Возраст должен быть от 7 до 17', en: 'Age must be between 7 and 17' },
  'form.err.server': { uz: 'Xatolik yuz berdi. Qayta urinib ko‘ring.', ru: 'Произошла ошибка. Попробуйте снова.', en: 'Something went wrong. Please try again.' },
  'form.ok.title': { uz: 'Ariza qabul qilindi!', ru: 'Заявка принята!', en: 'Request received!' },
  'form.ok.text': { uz: 'Demo rejim: ma’lumot serverga yuborilmadi, faqat shu brauzerda saqlandi. API ulangach, menejer siz bilan bog‘lanadi.', ru: 'Демо-режим: данные не отправлены на сервер, а сохранены только в этом браузере. После подключения API менеджер свяжется с вами.', en: 'Demo mode: nothing was sent to a server — the request is stored only in this browser. Once an API is connected, a manager will contact you.' },
  'form.again': { uz: 'Yana ariza', ru: 'Ещё заявка', en: 'Another request' },
  'form.privacy': { uz: 'Ma’lumotlaringiz faqat aloqa uchun ishlatiladi.', ru: 'Данные используются только для связи.', en: 'Your data is used only to contact you.' },
  'footer.about': { uz: 'Bolalar uchun zamonaviy IT akademiyasi: IT, grafik dizayn va robototexnika (7–17 yosh).', ru: 'Современная IT-академия для детей: IT, графический дизайн и робототехника (7–17 лет).', en: 'A modern IT academy for kids: IT, graphic design and robotics (ages 7–17).' },
  'footer.nav': { uz: 'Bo‘limlar', ru: 'Разделы', en: 'Sections' },
  'footer.contact': { uz: 'Kontaktlar', ru: 'Контакты', en: 'Contacts' },
  'footer.social': { uz: 'Ijtimoiy tarmoqlar', ru: 'Соцсети', en: 'Social' },
  'footer.credit': { uz: 'Norasmiy konsept-dizayn. Matn va suratlar manbasi: coddycamp.uz', ru: 'Неофициальный концепт-дизайн. Тексты и фото: coddycamp.uz', en: 'Unofficial concept redesign. Text and photos: coddycamp.uz' },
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
    const saved = localStorage.getItem('coddycamp.lang');
    return saved === 'ru' || saved === 'en' || saved === 'uz' ? saved : 'uz';
  });
  useEffect(() => {
    localStorage.setItem('coddycamp.lang', lang);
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
