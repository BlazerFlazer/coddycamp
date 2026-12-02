import type { L } from '../lib/i18n';

export type CourseId = 'web' | 'robotics' | 'design' | 'games' | 'ai';

export type Course = {
  id: CourseId;
  emoji: string;
  hue: string; // accent gradient
  ageMin: number;
  ageMax: number;
  months: number;
  title: L;
  short: L;
  level: L;
  outcome: L;
  modules: L[];
  tools: string[];
};

const l = (uz: string, ru: string, en: string): L => ({ uz, ru, en });

export const COURSES: Course[] = [
  {
    id: 'web', emoji: '</>', hue: 'linear-gradient(135deg,#22d3ee,#3b82f6)', ageMin: 11, ageMax: 17, months: 9,
    title: l('Dasturlash va Web', 'Программирование и Web', 'Programming & Web'),
    short: l('HTML, CSS, JavaScript va Python asoslari. O‘z saytini va kichik ilovalarini noldan yaratadi.', 'Основы HTML, CSS, JavaScript и Python. Создаёт свой сайт и небольшие приложения с нуля.', 'HTML, CSS, JavaScript and Python basics. Builds their own website and small apps from scratch.'),
    level: l('Boshlang‘ich → O‘rta', 'Начальный → Средний', 'Beginner → Intermediate'),
    outcome: l('Internetda ishlaydigan shaxsiy portfolio sayti va 3 ta mini-ilova', 'Личный сайт-портфолио в интернете и 3 мини-приложения', 'A live personal portfolio site and 3 mini apps'),
    modules: [l('Algoritmlar va mantiq', 'Алгоритмы и логика', 'Algorithms & logic'), l('HTML va CSS: birinchi sahifa', 'HTML и CSS: первая страница', 'HTML & CSS: first page'), l('JavaScript: interaktivlik', 'JavaScript: интерактивность', 'JavaScript: interactivity'), l('Python asoslari', 'Основы Python', 'Python basics'), l('Yakuniy loyiha va demo-kun', 'Финальный проект и демо-день', 'Final project & demo day')],
    tools: ['VS Code', 'JavaScript', 'Python', 'GitHub'],
  },
  {
    id: 'robotics', emoji: '⚙', hue: 'linear-gradient(135deg,#f59e0b,#ef4444)', ageMin: 7, ageMax: 14, months: 8,
    title: l('Robototexnika', 'Робототехника', 'Robotics'),
    short: l('Robotlarni yig‘ish, sensorlar bilan ishlash va ularni dasturlash. Muhandislik fikrlashni rivojlantiradi.', 'Сборка роботов, работа с датчиками и их программирование. Развивает инженерное мышление.', 'Building robots, working with sensors and programming them. Develops engineering thinking.'),
    level: l('Boshlang‘ich', 'Начальный', 'Beginner'),
    outcome: l('Mustaqil harakatlanadigan robot va musobaqa uchun loyiha', 'Автономный робот и проект для соревнований', 'An autonomous robot and a competition project'),
    modules: [l('Mexanika: tishli g‘ildiraklar va richaglar', 'Механика: шестерни и рычаги', 'Mechanics: gears & levers'), l('Motorlar va sensorlar', 'Моторы и датчики', 'Motors & sensors'), l('Blokli dasturlash', 'Блочное программирование', 'Block programming'), l('Arduino bilan tanishuv', 'Знакомство с Arduino', 'Intro to Arduino'), l('Robot-musobaqa', 'Робо-соревнование', 'Robot competition')],
    tools: ['LEGO Education', 'Arduino', 'Scratch'],
  },
  {
    id: 'design', emoji: '✦', hue: 'linear-gradient(135deg,#ec4899,#8b5cf6)', ageMin: 9, ageMax: 17, months: 6,
    title: l('Grafik dizayn', 'Графический дизайн', 'Graphic design'),
    short: l('Logotip, banner, poster va ijtimoiy tarmoq dizayni. Kompozitsiya, rang va tipografiya.', 'Логотипы, баннеры, постеры и дизайн для соцсетей. Композиция, цвет и типографика.', 'Logos, banners, posters and social media design. Composition, color and typography.'),
    level: l('Boshlang‘ich → O‘rta', 'Начальный → Средний', 'Beginner → Intermediate'),
    outcome: l('10+ ishdan iborat dizayn portfoliosi va brend-buk', 'Портфолио из 10+ работ и бренд-бук', 'A 10+ piece design portfolio and a brand book'),
    modules: [l('Rang va kompozitsiya', 'Цвет и композиция', 'Color & composition'), l('Tipografiya', 'Типографика', 'Typography'), l('Figma: interfeys dizayni', 'Figma: дизайн интерфейсов', 'Figma: interface design'), l('Logotip va brending', 'Логотип и брендинг', 'Logo & branding'), l('Portfolio himoyasi', 'Защита портфолио', 'Portfolio defense')],
    tools: ['Figma', 'Photoshop', 'Illustrator'],
  },
  {
    id: 'games', emoji: '▶', hue: 'linear-gradient(135deg,#10b981,#22d3ee)', ageMin: 8, ageMax: 15, months: 7,
    title: l('O‘yin yaratish', 'Разработка игр', 'Game development'),
    short: l('Scratch’dan Roblox va Unity’gacha: personajlar, darajalar va o‘yin mexanikasini o‘zi yaratadi.', 'От Scratch до Roblox и Unity: сам создаёт персонажей, уровни и игровую механику.', 'From Scratch to Roblox and Unity: designs characters, levels and game mechanics.'),
    level: l('Boshlang‘ich → O‘rta', 'Начальный → Средний', 'Beginner → Intermediate'),
    outcome: l('Do‘stlar o‘ynay oladigan 2 ta to‘liq o‘yin', '2 полноценные игры, в которые могут играть друзья', '2 complete games friends can play'),
    modules: [l('O‘yin dizayni asoslari', 'Основы геймдизайна', 'Game design basics'), l('Scratch: birinchi o‘yin', 'Scratch: первая игра', 'Scratch: first game'), l('Roblox Studio va Luau', 'Roblox Studio и Luau', 'Roblox Studio & Luau'), l('Unity’ga kirish', 'Введение в Unity', 'Intro to Unity'), l('O‘yin taqdimoti', 'Презентация игры', 'Game showcase')],
    tools: ['Scratch', 'Roblox Studio', 'Unity'],
  },
  {
    id: 'ai', emoji: '◎', hue: 'linear-gradient(135deg,#8b5cf6,#22d3ee)', ageMin: 12, ageMax: 17, months: 6,
    title: l('Sun’iy intellekt va texnologiyalar', 'ИИ и технологии', 'AI & technology'),
    short: l('Sun’iy intellekt qanday ishlaydi, ma’lumotlar bilan ishlash va AI vositalaridan xavfsiz foydalanish.', 'Как работает ИИ, работа с данными и безопасное использование AI-инструментов.', 'How AI works, working with data and using AI tools safely and responsibly.'),
    level: l('O‘rta', 'Средний', 'Intermediate'),
    outcome: l('Rasmlarni taniydigan o‘z AI-modeli va chat-bot', 'Своя AI-модель для распознавания картинок и чат-бот', 'Their own image-recognition model and a chatbot'),
    modules: [l('AI nima va u qanday o‘rganadi', 'Что такое ИИ и как он учится', 'What AI is and how it learns'), l('Ma’lumotlar va statistika', 'Данные и статистика', 'Data & statistics'), l('Python bilan mashinaviy o‘rganish', 'Машинное обучение на Python', 'Machine learning with Python'), l('Chat-bot yaratish', 'Создание чат-бота', 'Building a chatbot'), l('AI etikasi va xavfsizlik', 'Этика ИИ и безопасность', 'AI ethics & safety')],
    tools: ['Python', 'Teachable Machine', 'Jupyter'],
  },
];

export const METHOD: { title: L; text: L }[] = [
  { title: l('G‘oya', 'Идея', 'Idea'), text: l('Har dars hayotiy muammo yoki missiyadan boshlanadi.', 'Каждый урок начинается с жизненной задачи или миссии.', 'Each lesson starts with a real problem or mission.') },
  { title: l('Yaratish', 'Создание', 'Build'), text: l('Nazariyaning 70% amaliyot orqali beriladi.', '70% теории даётся через практику.', '70% of theory is taught through practice.') },
  { title: l('Sinov', 'Тест', 'Test'), text: l('Xato — o‘rganishning bir qismi. Mentor yo‘naltiradi.', 'Ошибка — часть обучения. Ментор направляет.', 'Mistakes are part of learning. Mentors guide.') },
  { title: l('Taqdimot', 'Презентация', 'Present'), text: l('Har modul oxirida demo-kun: bola o‘z ishini himoya qiladi.', 'В конце модуля — демо-день: ребёнок защищает работу.', 'Every module ends with a demo day where kids present.') },
];

export type QuizOption = { label: L; scores: Partial<Record<CourseId, number>> };
export const QUIZ: { q: L; options: QuizOption[] }[] = [
  {
    q: l('Bo‘sh vaqtida farzandingiz ko‘proq nima qiladi?', 'Чем ребёнок чаще занят в свободное время?', 'What does your child do most in free time?'),
    options: [
      { label: l('Rasm chizadi yoki narsalarni bezaydi', 'Рисует или что-то украшает', 'Draws or decorates things'), scores: { design: 3 } },
      { label: l('Konstruktor yig‘adi, narsalarni ochib ko‘radi', 'Собирает конструктор, разбирает вещи', 'Builds kits, takes things apart'), scores: { robotics: 3 } },
      { label: l('Kompyuter o‘yinlari o‘ynaydi', 'Играет в компьютерные игры', 'Plays video games'), scores: { games: 3, web: 1 } },
      { label: l('“Bu qanday ishlaydi?” deb so‘raydi', 'Спрашивает «как это работает?»', 'Asks “how does this work?”'), scores: { ai: 2, web: 2 } },
    ],
  },
  {
    q: l('Farzandingiz necha yoshda?', 'Сколько лет ребёнку?', 'How old is your child?'),
    options: [
      { label: l('7–9 yosh', '7–9 лет', '7–9'), scores: { robotics: 3, games: 2 } },
      { label: l('10–12 yosh', '10–12 лет', '10–12'), scores: { games: 2, design: 2, web: 1 } },
      { label: l('13–15 yosh', '13–15 лет', '13–15'), scores: { web: 2, ai: 2, design: 1 } },
      { label: l('16–17 yosh', '16–17 лет', '16–17'), scores: { web: 3, ai: 3 } },
    ],
  },
  {
    q: l('Qaysi fan unga yoqadi?', 'Какой предмет ему нравится?', 'Which school subject do they enjoy?'),
    options: [
      { label: l('Matematika', 'Математика', 'Math'), scores: { web: 2, ai: 2 } },
      { label: l('Fizika / texnologiya', 'Физика / технология', 'Physics / tech class'), scores: { robotics: 3 } },
      { label: l('Tasviriy san’at', 'ИЗО', 'Art'), scores: { design: 3 } },
      { label: l('Adabiyot va hikoyalar', 'Литература и истории', 'Literature & stories'), scores: { games: 2, design: 1 } },
    ],
  },
  {
    q: l('Qanday natija uni ko‘proq ruhlantiradi?', 'Какой результат его больше вдохновит?', 'Which result would excite them most?'),
    options: [
      { label: l('Do‘stlari o‘ynaydigan o‘yin', 'Игра, в которую играют друзья', 'A game friends can play'), scores: { games: 3 } },
      { label: l('Xonada yuradigan robot', 'Робот, который ездит по комнате', 'A robot rolling around the room'), scores: { robotics: 3 } },
      { label: l('Chiroyli logotip yoki poster', 'Красивый логотип или постер', 'A beautiful logo or poster'), scores: { design: 3 } },
      { label: l('Gaplashadigan aqlli bot yoki sayt', 'Умный бот или сайт', 'A smart bot or website'), scores: { ai: 2, web: 2 } },
    ],
  },
  {
    q: l('U qanday ishlashni afzal ko‘radi?', 'Как ему комфортнее работать?', 'How do they prefer to work?'),
    options: [
      { label: l('Qo‘llari bilan, jismoniy narsalar', 'Руками, с физическими предметами', 'Hands-on, with physical objects'), scores: { robotics: 2 } },
      { label: l('Ekranda, vizual tarzda', 'На экране, визуально', 'On screen, visually'), scores: { design: 2, games: 1 } },
      { label: l('Mantiqiy jumboqlar yechib', 'Решая логические задачи', 'Solving logic puzzles'), scores: { web: 2, ai: 1 } },
      { label: l('Jamoada, g‘oya bilan bo‘lishib', 'В команде, делясь идеями', 'In a team, sharing ideas'), scores: { games: 2, ai: 1 } },
    ],
  },
];

export const WHY: { icon: string; title: L; text: L }[] = [
  { icon: 'Users', title: l('Mentor va individual yondashuv', 'Ментор и индивидуальный подход', 'Mentors & individual support'), text: l('Kichik guruhlar va har guruhda yordamchi-assistent. Hech kim orqada qolmaydi.', 'Небольшие группы и ассистент в каждой. Никто не отстаёт.', 'Small groups with an assistant in each. Nobody gets left behind.') },
  { icon: 'Rocket', title: l('Amaliy loyihalar', 'Практические проекты', 'Practical projects'), text: l('Har modul real loyiha bilan tugaydi — portfolioga qo‘shiladi.', 'Каждый модуль заканчивается реальным проектом в портфолио.', 'Every module ends with a real portfolio project.') },
  { icon: 'Trophy', title: l('Gamifikatsiya', 'Геймификация', 'Gamified learning'), text: l('Orbita-coin, darajalar va sovrinlar — motivatsiya o‘yindek.', 'Orbita-коины, уровни и призы — мотивация как в игре.', 'Orbita coins, levels and prizes — motivation like a game.') },
  { icon: 'Award', title: l('Sertifikat', 'Сертификат', 'Certificates'), text: l('Kurs yakunida loyiha himoyasidan so‘ng sertifikat beriladi.', 'Сертификат выдаётся после защиты финального проекта.', 'A certificate after defending the final project.') },
  { icon: 'Cpu', title: l('Zamonaviy muhit', 'Современная среда', 'Modern environment'), text: l('Kuchli kompyuterlar, robot to‘plamlari va qulay xonalar.', 'Мощные компьютеры, робо-наборы и уютные классы.', 'Powerful computers, robot kits and comfy classrooms.') },
  { icon: 'MessageCircle', title: l('Ota-onalar bilan aloqa', 'Связь с родителями', 'Parent updates'), text: l('Har oy progress hisobot va ochiq demo-kunlar.', 'Ежемесячный отчёт о прогрессе и открытые демо-дни.', 'Monthly progress reports and open demo days.') },
];

export type ProjectCat = 'games' | 'web' | 'robotics' | 'design';
export const PROJECTS: { id: string; cat: ProjectCat; title: L; author: L; text: L; tools: string[]; hue: string; glyph: string }[] = [
  { id: 'p1', cat: 'games', glyph: '🚀', hue: 'linear-gradient(135deg,#0ea5e9,#6366f1)', title: l('Kosmik qochish', 'Космический побег', 'Space Escape'), author: l('Namuna o‘quvchi, 11 yosh', 'Пример ученика, 11 лет', 'Sample student, 11'), text: l('Asteroidlar orasidan uchib, yulduz yig‘adigan platformer. 5 ta daraja va rekordlar jadvali.', 'Платформер: лети среди астероидов и собирай звёзды. 5 уровней и таблица рекордов.', 'A platformer: fly through asteroids collecting stars. 5 levels and a leaderboard.'), tools: ['Scratch'] },
  { id: 'p2', cat: 'web', glyph: '🌿', hue: 'linear-gradient(135deg,#10b981,#0ea5e9)', title: l('Eko-maktab sayti', 'Сайт «Эко-школа»', 'Eco-School site'), author: l('Namuna o‘quvchi, 14 yosh', 'Пример ученика, 14 лет', 'Sample student, 14'), text: l('Maktabdagi chiqindilarni saralash bo‘yicha interaktiv sayt va viktorina.', 'Интерактивный сайт о сортировке мусора в школе с викториной.', 'An interactive site about school recycling, with a quiz.'), tools: ['HTML', 'CSS', 'JavaScript'] },
  { id: 'p3', cat: 'robotics', glyph: '🤖', hue: 'linear-gradient(135deg,#f59e0b,#ef4444)', title: l('Chiziq bo‘ylab robot', 'Робот по линии', 'Line-follower bot'), author: l('Namuna o‘quvchi, 9 yosh', 'Пример ученика, 9 лет', 'Sample student, 9'), text: l('Qora chiziq bo‘ylab yuradigan va to‘siqni aylanib o‘tadigan robot.', 'Робот, который едет по чёрной линии и объезжает препятствия.', 'A robot that follows a black line and avoids obstacles.'), tools: ['LEGO', 'Sensors'] },
  { id: 'p4', cat: 'design', glyph: '🎨', hue: 'linear-gradient(135deg,#ec4899,#f59e0b)', title: l('Choyxona brendi', 'Бренд чайханы', 'Teahouse brand'), author: l('Namuna o‘quvchi, 15 yosh', 'Пример ученика, 15 лет', 'Sample student, 15'), text: l('Milliy naqshlardan ilhomlangan logotip, menyu va ijtimoiy tarmoq postlari.', 'Логотип, меню и посты для соцсетей по мотивам национальных узоров.', 'Logo, menu and social posts inspired by national patterns.'), tools: ['Figma', 'Illustrator'] },
  { id: 'p5', cat: 'games', glyph: '🏰', hue: 'linear-gradient(135deg,#8b5cf6,#ec4899)', title: l('Qal’a himoyasi', 'Защита крепости', 'Castle Defense'), author: l('Namuna o‘quvchi, 13 yosh', 'Пример ученика, 13 лет', 'Sample student, 13'), text: l('Roblox’dagi tower-defense o‘yini: minoralar, to‘lqinlar va do‘kon.', 'Tower-defense в Roblox: башни, волны и магазин.', 'A Roblox tower-defense: towers, waves and a shop.'), tools: ['Roblox Studio', 'Luau'] },
  { id: 'p6', cat: 'web', glyph: '📚', hue: 'linear-gradient(135deg,#22d3ee,#8b5cf6)', title: l('Kitob tavsiyachi', 'Советник книг', 'Book Recommender'), author: l('Namuna o‘quvchi, 16 yosh', 'Пример ученика, 16 лет', 'Sample student, 16'), text: l('Kayfiyatingizga qarab kitob tavsiya qiladigan veb-ilova.', 'Веб-приложение, которое советует книги по настроению.', 'A web app that recommends books based on your mood.'), tools: ['Python', 'Flask'] },
  { id: 'p7', cat: 'robotics', glyph: '🌱', hue: 'linear-gradient(135deg,#84cc16,#10b981)', title: l('Aqlli tuvak', 'Умный горшок', 'Smart Plant Pot'), author: l('Namuna o‘quvchi, 12 yosh', 'Пример ученика, 12 лет', 'Sample student, 12'), text: l('Tuproq namligini o‘lchab, o‘zi sug‘oradigan Arduino tizimi.', 'Система на Arduino: измеряет влажность и сама поливает.', 'An Arduino system that measures soil moisture and waters itself.'), tools: ['Arduino', 'C++'] },
  { id: 'p8', cat: 'design', glyph: '🦊', hue: 'linear-gradient(135deg,#f97316,#ec4899)', title: l('Maskot personaj', 'Персонаж-маскот', 'Mascot character'), author: l('Namuna o‘quvchi, 10 yosh', 'Пример ученика, 10 лет', 'Sample student, 10'), text: l('Maktab olimpiadasi uchun maskot va stikerlar to‘plami.', 'Маскот и набор стикеров для школьной олимпиады.', 'A mascot and sticker pack for a school olympiad.'), tools: ['Procreate', 'Figma'] },
];

export const MENTORS: { initials: string; name: L; role: L; bio: L; power: L; hue: string }[] = [
  { initials: 'DM', hue: 'linear-gradient(135deg,#22d3ee,#3b82f6)', name: l('Mentor (demo) — Web', 'Ментор (демо) — Web', 'Mentor (demo) — Web'), role: l('Frontend dasturchi', 'Frontend-разработчик', 'Frontend developer'), bio: l('Real loyihalarda ishlagan tajribasini bolalarga sodda tilda yetkazadi.', 'Передаёт опыт реальных проектов простым языком.', 'Explains real project experience in simple language.'), power: l('Har qanday xatoni 30 soniyada topadi', 'Находит любую ошибку за 30 секунд', 'Finds any bug in 30 seconds') },
  { initials: 'RB', hue: 'linear-gradient(135deg,#f59e0b,#ef4444)', name: l('Mentor (demo) — Robototexnika', 'Ментор (демо) — Робототехника', 'Mentor (demo) — Robotics'), role: l('Muhandis-robototexnik', 'Инженер-робототехник', 'Robotics engineer'), bio: l('Robot musobaqalariga jamoalarni tayyorlaydi.', 'Готовит команды к робо-соревнованиям.', 'Prepares teams for robotics competitions.'), power: l('Ikki dona detaldan robot yasaydi', 'Собирает робота из двух деталей', 'Builds a robot from two parts') },
  { initials: 'GD', hue: 'linear-gradient(135deg,#ec4899,#8b5cf6)', name: l('Mentor (demo) — Dizayn', 'Ментор (демо) — Дизайн', 'Mentor (demo) — Design'), role: l('Grafik dizayner', 'Графический дизайнер', 'Graphic designer'), bio: l('Brending va illyustratsiya bo‘yicha amaliyotchi.', 'Практик в брендинге и иллюстрации.', 'A practitioner in branding and illustration.'), power: l('Rangni ko‘z bilan HEX’da aytadi', 'Называет цвет в HEX на глаз', 'Names any color’s HEX by eye') },
  { initials: 'AI', hue: 'linear-gradient(135deg,#8b5cf6,#22d3ee)', name: l('Mentor (demo) — AI', 'Ментор (демо) — ИИ', 'Mentor (demo) — AI'), role: l('Data scientist', 'Data scientist', 'Data scientist'), bio: l('Murakkab AI g‘oyalarini o‘yinlar orqali tushuntiradi.', 'Объясняет сложные идеи ИИ через игры.', 'Explains complex AI ideas through games.'), power: l('Neyron tarmoqni qog‘ozda chizib beradi', 'Рисует нейросеть на салфетке', 'Draws a neural net on a napkin') },
];

export const REVIEWS: { who: L; text: L; role: 'parent' | 'student' }[] = [
  { role: 'parent', who: l('Namuna sharh — ota-ona', 'Пример отзыва — родитель', 'Sample review — parent'), text: l('O‘g‘lim endi telefonda faqat o‘yin o‘ynamaydi — o‘zi o‘yin yasashga harakat qilyapti. Har oy hisobot olib turamiz.', 'Сын теперь не просто играет в телефоне — пытается сам делать игры. Каждый месяц получаем отчёт.', 'My son no longer just plays on his phone — he tries to build games himself. We get a report every month.') },
  { role: 'student', who: l('Namuna sharh — o‘quvchi, 13 yosh', 'Пример отзыва — ученик, 13 лет', 'Sample review — student, 13'), text: l('Eng zo‘ri — demo-kun. O‘z saytimni hammaga ko‘rsatdim va mentor menga yangi g‘oya berdi.', 'Самое классное — демо-день. Я показал свой сайт всем, а ментор подкинул новую идею.', 'The best part is demo day. I showed my site to everyone and my mentor gave me a new idea.') },
  { role: 'parent', who: l('Namuna sharh — ona', 'Пример отзыва — мама', 'Sample review — mother'), text: l('Qizim dizaynga qiziqardi, lekin qayerdan boshlashni bilmasdik. Hozir u maktab tadbirlariga poster chizyapti.', 'Дочь интересовалась дизайном, но мы не знали, с чего начать. Сейчас она рисует постеры для школьных событий.', 'My daughter liked design but we didn’t know where to start. Now she makes posters for school events.') },
  { role: 'student', who: l('Namuna sharh — o‘quvchi, 9 yosh', 'Пример отзыва — ученик, 9 лет', 'Sample review — student, 9'), text: l('Robotim chiziq bo‘ylab yuradi! Coin yig‘ib, sovg‘a oldim.', 'Мой робот ездит по линии! Я собрал коины и получил приз.', 'My robot follows the line! I collected coins and won a prize.') },
];

export const BRANCHES: { name: L; addr: L; hours: L; query: string }[] = [
  { name: l('Chilonzor filiali (namuna)', 'Филиал Чиланзар (пример)', 'Chilonzor branch (sample)'), addr: l('Toshkent, Chilonzor tumani — aniq manzil kiritiladi', 'Ташкент, Чиланзарский район — точный адрес уточняется', 'Tashkent, Chilonzor district — exact address TBD'), hours: l('Du–Sha, 9:00–20:00', 'Пн–Сб, 9:00–20:00', 'Mon–Sat, 9:00–20:00'), query: 'Chilonzor, Tashkent' },
  { name: l('Yunusobod filiali (namuna)', 'Филиал Юнусабад (пример)', 'Yunusobod branch (sample)'), addr: l('Toshkent, Yunusobod tumani — aniq manzil kiritiladi', 'Ташкент, Юнусабадский район — точный адрес уточняется', 'Tashkent, Yunusobod district — exact address TBD'), hours: l('Du–Sha, 9:00–20:00', 'Пн–Сб, 9:00–20:00', 'Mon–Sat, 9:00–20:00'), query: 'Yunusobod, Tashkent' },
  { name: l('Mirzo Ulug‘bek filiali (namuna)', 'Филиал Мирзо-Улугбек (пример)', 'Mirzo Ulugbek branch (sample)'), addr: l('Toshkent, Mirzo Ulug‘bek tumani — aniq manzil kiritiladi', 'Ташкент, Мирзо-Улугбекский район — точный адрес уточняется', 'Tashkent, Mirzo Ulugbek district — exact address TBD'), hours: l('Du–Sha, 9:00–20:00', 'Пн–Сб, 9:00–20:00', 'Mon–Sat, 9:00–20:00'), query: 'Mirzo Ulugbek, Tashkent' },
];

export const FAQ: { q: L; a: L }[] = [
  { q: l('Farzandim hech qachon dasturlash o‘rganmagan. Bu muammo emasmi?', 'Ребёнок никогда не программировал. Это проблема?', 'My child has never coded. Is that a problem?'), a: l('Yo‘q. Barcha kurslar noldan boshlanadi. Birinchi konsultatsiyada bolaning darajasini aniqlab, mos guruhga joylashtiramiz.', 'Нет. Все курсы начинаются с нуля. На консультации определяем уровень и подбираем группу.', 'No. All courses start from zero. During the consultation we assess the level and choose the right group.') },
  { q: l('Darslar qanchalik tez-tez o‘tadi?', 'Как часто проходят занятия?', 'How often are lessons?'), a: l('Haftasiga 2–3 marta, har biri 90 daqiqa. Jadval filial va guruhga qarab tanlanadi.', '2–3 раза в неделю по 90 минут. Расписание зависит от филиала и группы.', '2–3 times a week, 90 minutes each. The schedule depends on the branch and group.') },
  { q: l('Kompyuter yoki noutbuk olib kelish kerakmi?', 'Нужно ли приносить ноутбук?', 'Do we need to bring a laptop?'), a: l('Shart emas. Sinflar kompyuter va robot to‘plamlari bilan jihozlangan.', 'Не обязательно. Классы оборудованы компьютерами и робо-наборами.', 'Not required. Classrooms are equipped with computers and robot kits.') },
  { q: l('Sinov darsi pullikmi?', 'Пробный урок платный?', 'Is the trial lesson paid?'), a: l('Konsultatsiya va birinchi sinov darsi bepul. Narxlar haqida menejer batafsil aytib beradi.', 'Консультация и первый пробный урок бесплатны. О ценах подробно расскажет менеджер.', 'The consultation and first trial lesson are free. A manager will explain pricing in detail.') },
  { q: l('Bolaning rivojini qanday kuzataman?', 'Как отслеживать прогресс ребёнка?', 'How can I track my child’s progress?'), a: l('Har oy mentor hisobot yuboradi, modul oxirida esa ota-onalar demo-kunga taklif qilinadi.', 'Ментор ежемесячно присылает отчёт, а в конце модуля родители приглашаются на демо-день.', 'Mentors send a monthly report, and parents are invited to demo day at the end of each module.') },
];
