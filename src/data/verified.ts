/**
 * VERIFIED CODDYCAMP CONTENT
 * ---------------------------------------------------------------
 * Everything here was collected on 2026-12-02 from the official site
 * https://coddycamp.uz/ and its course pages. Each record carries its
 * source URL and a verification status:
 *   'verified'   – stated on the official site (text and/or photo)
 *   'from-site-filename' – image is from the official site; caption is
 *                  only what the file name / visible content shows
 *   'needs-verification' – placeholder, must be confirmed before launch
 * Russian/English texts are translations of the official Uzbek text.
 * Images in /public/cc were downloaded from the official site's CDN.
 */
import type { L } from '../lib/i18n';

const l = (uz: string, ru: string, en: string): L => ({ uz, ru, en });

export type Status = 'verified' | 'from-site-filename' | 'needs-verification';

export const SITE = 'https://coddycamp.uz/';

export const CONTACTS = {
  phone: '+998 55 055 07 03',
  phoneHref: 'tel:+998550550703',
  email: 'info@coddycamp.uz',
  instagram: 'https://www.instagram.com/coddycamp_it_akademiya/',
  telegram: 'https://t.me/coddycamp',
  youtube: 'https://www.youtube.com/@CoddyCampITAkademiyasi',
  source: SITE,
};

/** Figures as published on the official site (claims of the academy). */
export const STATS: { value: number; suffix: string; label: L }[] = [
  { value: 60, suffix: '+', label: l('Malakali ustozlar', 'Квалифицированных педагогов', 'Qualified mentors') },
  { value: 5000, suffix: '+', label: l('Bitiruvchilar', 'Выпускников', 'Graduates') },
  { value: 2500, suffix: '+', label: l('O‘quvchilar', 'Учеников', 'Students') },
  { value: 6, suffix: '', label: l('Filial shahar bo‘ylab', 'Филиалов по городу', 'Branches across the city') },
];

export type Mentor = {
  id: string; name: string; role: L; education: string; story: L; superpower: L;
  image: string; source: string; status: Status;
};

export const MENTORS: Mentor[] = [
  {
    id: 'muhammad-bobur', name: 'Muhammad Bobur', image: '/cc/mentors/muhammad-bobur.png', source: SITE, status: 'verified',
    role: l('Veb-dasturlash bo‘yicha mentor', 'Ментор по веб-программированию', 'Web development mentor'),
    education: 'Toshkent Axborot Texnologiyalari Universiteti (TATU)',
    story: l('Bobur bolalarga kodlashni shunchaki o‘rgatmaydi — u saytni shaxsiy mini-olamga aylantirish mumkinligini ko‘rsatadi. Har bir dars — kichik ijodiy loyiha.', 'Бобур не просто учит кодить — он показывает, что сайт можно превратить в собственный мини-мир. Каждый урок — небольшой творческий проект.', 'Bobur doesn’t just teach coding — he shows kids a website can become their own mini-world. Every lesson is a small creative project.'),
    superpower: l('Oddiy mashqni ham ilhomlantiruvchi mini musobaqaga aylantira oladi.', 'Превращает обычное упражнение во вдохновляющее мини-соревнование.', 'Turns a plain exercise into an inspiring mini-competition.'),
  },
  {
    id: 'asadbek', name: 'Asadbek', image: '/cc/mentors/asadbek.png', source: SITE, status: 'verified',
    role: l('Grafik dizayn bo‘yicha mentor', 'Ментор по графическому дизайну', 'Graphic design mentor'),
    education: 'Toshkent Singapur Menejmentni rivojlantirish instituti',
    story: l('Hamkasblari Asadbekda “did skaneri” bor deyishadi: u ishni 10 soniyada ko‘rib, qaysi detallarni o‘zgartirish kerakligini aytadi.', 'Коллеги шутят, что у Асадбека «сканер вкуса»: за 10 секунд он видит, какие детали стоит изменить.', 'Colleagues joke Asadbek has a “taste scanner”: in 10 seconds he sees which details to change.'),
    superpower: l('Tanqidni shunchalik muloyim aytadiki, bola ishini yanada yaxshilagisi keladi.', 'Критикует так мягко, что ребёнку хочется сделать работу ещё лучше.', 'Gives feedback so gently that kids want to make their work even better.'),
  },
  {
    id: 'ahmad', name: 'Ahmad', image: '/cc/mentors/ahmad.png', source: SITE, status: 'verified',
    role: l('Veb-dasturlash bo‘yicha mentor', 'Ментор по веб-программированию', 'Web development mentor'),
    education: 'Buxoro Muhandislik-texnologiya instituti',
    story: l('O‘qish paytida imtihonlar oldidan guruhdoshlariga mavzuni tushuntirib berardi — shunda eng kuchli tomoni boshqalarga tushuntirish ekanini angladi.', 'Во время учёбы объяснял темы одногруппникам перед экзаменами — так понял, что его сила в умении объяснять.', 'At university he explained topics to classmates before exams — and realised his strength is explaining.'),
    superpower: l('Shunday tushuntiradiki, bola boshqasiga ham quvonch bilan tushuntirib bera oladi.', 'Объясняет так, что ребёнок с радостью может объяснить это другому.', 'Explains so well that kids happily explain it to someone else.'),
  },
  {
    id: 'gulnoza', name: 'Gulnoza', image: '/cc/mentors/gulnoza.png', source: SITE, status: 'verified',
    role: l('Veb-dasturlash bo‘yicha mentor', 'Ментор по веб-программированию', 'Web development mentor'),
    education: 'UzGUMYA — Chet tili va adabiyoti',
    story: l('Bir darsda bahslashayotgan ikki o‘quvchidan mavzuni bir-biriga tushuntirishni so‘radi — bahs tugadi, ikkalasi ham darsdagi yordamchiga aylandi.', 'Попросила двух спорящих учеников объяснить тему друг другу — спор закончился, и оба стали помощниками на уроке.', 'She asked two arguing students to explain the topic to each other — the dispute ended and both became class helpers.'),
    superpower: l('Chegaralarni muloyim, lekin ta’sirli qo‘yadi — ovozini ko‘tarmasdan hurmat qozonadi.', 'Мягко, но убедительно ставит границы — без повышения голоса.', 'Sets boundaries gently yet firmly — earning respect without raising her voice.'),
  },
  {
    id: 'kamoliddin', name: 'Kamoliddin', image: '/cc/mentors/kamoliddin.png', source: SITE, status: 'verified',
    role: l('Robototexnika bo‘yicha mentor', 'Ментор по робототехнике', 'Robotics mentor'),
    education: 'TATU, ASU fakulteti — Mexatronika va robototexnika',
    story: l('Ustozining “Muhandis adashib qolmaydi, muhandis sababni izlaydi” degan gapi uning hayotiy qoidasiga aylangan.', 'Фраза наставника «Инженер не теряется — инженер ищет причину» стала его жизненным правилом.', 'A mentor’s line — “An engineer doesn’t get lost, an engineer looks for the cause” — became his rule for life.'),
    superpower: l('“Ishlamayapti” — bu yakun emas, yechim qidirishning boshlanishi ekanini o‘rgatadi.', 'Учит: «не работает» — это не конец, а начало поиска решения.', 'Teaches that “it doesn’t work” is the start of finding a solution, not the end.'),
  },
];

export type Branch = { id: string; name: string; address: string; landmark: L; map: string; status: Status };
export const BRANCHES: Branch[] = [
  { id: 'yunusobod', name: 'Yunusobod', address: 'Toshkent shahar, Axmad Donish 47', landmark: l('Mo‘ljal: Yunusobod metro', 'Ориентир: метро Юнусабад', 'Landmark: Yunusobod metro'), map: 'https://yandex.uz/maps/-/CLtBA21D', status: 'verified' },
  { id: 'yashnobod', name: 'Yashnobod', address: 'Toshkent shahar, Qorasuv ko‘chasi 35', landmark: l('Mo‘ljal: Eski Lisunova kinoteatri', 'Ориентир: бывший кинотеатр Лисунова', 'Landmark: former Lisunova cinema'), map: 'https://yandex.uz/maps/-/CLtBADMQ', status: 'verified' },
  { id: 'sergeli', name: 'Sergeli', address: 'Mirza Tursunzoda ko‘chasi 24', landmark: l('Mo‘ljal: Yangi Hayot metro bekati yaqinida', 'Ориентир: рядом с метро Янги Хаёт', 'Landmark: near Yangi Hayot metro'), map: 'https://yandex.uz/maps/-/CLtBEZ1C', status: 'verified' },
  { id: 'buyuk-ipak', name: 'Buyuk Ipak Yo‘li', address: 'Toshkent shahar, Sayohat 2', landmark: l('Mo‘ljal: “Bon” kafe', 'Ориентир: кафе «Bon»', 'Landmark: “Bon” café'), map: 'https://yandex.uz/maps/-/CLtBAGiV', status: 'verified' },
  { id: 'novza', name: 'Novza', address: 'Toshkent shahar, Bunyodkor 7G', landmark: l('Mo‘ljal: Novza masjidi', 'Ориентир: мечеть Новза', 'Landmark: Novza mosque'), map: 'https://yandex.uz/maps/-/CLtBANJ4', status: 'verified' },
  { id: 'ganga', name: 'Ganga', address: 'Toshkent shahar, Sebzor 4B', landmark: l('Mo‘ljal: Korzinka mahalla', 'Ориентир: Korzinka Mahalla', 'Landmark: Korzinka Mahalla'), map: 'https://yandex.uz/maps/-/CLtBAAyu', status: 'verified' },
];

export type Photo = { src: string; caption: L; status: Status; source: string };
const P = (n: number, caption: L, status: Status = 'from-site-filename'): Photo => ({ src: `/cc/gallery/g${n}.webp`, caption, status, source: SITE });
const space = l('Akademiya muhiti', 'Пространство академии', 'Academy space');
const lesson = l('Dars jarayoni', 'На занятии', 'In class');
export const GALLERY: Photo[] = [
  P(4, lesson), P(5, lesson), P(1, l('Yunusobod filiali', 'Филиал Юнусабад', 'Yunusobod branch')), P(3, lesson),
  P(6, lesson), P(2, l('Sergeli filiali', 'Филиал Сергели', 'Sergeli branch')), P(10, lesson), P(7, space),
  P(8, l('Qabulxona', 'Ресепшн', 'Reception')), P(13, space), P(14, l('CoddyCamp binosi', 'Здание CoddyCamp', 'CoddyCamp building')), P(12, space),
  P(11, space), P(15, l('Sinfxona', 'Класс', 'Classroom')), P(9, l('CoddyCamp binosi', 'Здание CoddyCamp', 'CoddyCamp building')),
];

/** Parent quotes published (anonymously) on the official site. */
export const PARENT_QUOTES: { text: L; status: Status; source: string }[] = [
  { status: 'verified', source: SITE, text: l('Farzandim CoddyCamp IT akademiyasiga o‘zi qiziqib keladi. Akademiya menga yoqdi, sharoitlari ham yaxshi ekan.', 'Ребёнок сам с интересом ходит в CoddyCamp. Академия мне понравилась, условия хорошие.', 'My child comes to CoddyCamp out of genuine interest. I liked the academy — the conditions are good.') },
  { status: 'verified', source: SITE, text: l('Bola o‘z qiziqishiga qarab chuqur kirib ketarkan. Bitta to‘garakka berasiz-u, bola u yerda 3 xil yo‘nalishdan o‘ziga yoqqanini tanlar ekan.', 'Ребёнок углубляется в то, что ему интересно. Отдаёте в один кружок — а он выбирает из трёх направлений.', 'Kids dive deep into what interests them. You enrol in one club, and they choose from three tracks.') },
  { status: 'verified', source: SITE, text: l('Ustozlarining yordami bilan uyalishlari ham yo‘qoldi. Oldin o‘z fikrini aytolmas edi, hozir esa ancha ochilib, fikrini bemalol aytishadi.', 'С помощью педагогов ушла стеснительность. Раньше не мог высказаться, а теперь свободно говорит своё мнение.', 'With the mentors’ help the shyness went away. Before, they couldn’t speak up — now they share their opinion freely.') },
  { status: 'verified', source: SITE, text: l('Kelgandan beri unda qiziqishlar paydo bo‘ldi. Boshqa ota-onalarga ham tavsiya qilgan bo‘lardim.', 'С тех пор как пришёл, появились интересы. Я бы рекомендовал(а) другим родителям.', 'Since joining, new interests have appeared. I’d recommend it to other parents.') },
  { status: 'verified', source: SITE, text: l('Haqiqatdan ham bu yerda muhit juda yaxshi ekan. Ularning qiladigan ishlariga kafolat berishlari yoqdi.', 'Здесь действительно очень хорошая атмосфера. Понравилось, что они дают гарантию на свою работу.', 'The atmosphere here really is great. I liked that they stand behind their work.') },
];

export const WHY: { icon: string; title: L; text: L; status: Status }[] = [
  { icon: 'PartyPopper', status: 'verified', title: l('Bepul tadbirlar', 'Бесплатные мероприятия', 'Free events'), text: l('Bolalar faqat dars qilib zerikib qolmasliklari uchun har hafta qiziqarli tadbirlar uyushtiriladi.', 'Каждую неделю проходят интересные мероприятия, чтобы детям не было скучно.', 'Fun events every week so kids never get bored with lessons alone.') },
  { icon: 'Users', status: 'verified', title: l('Yordamchi ustozlar', 'Ассистенты педагогов', 'Assistant mentors'), text: l('Bolalar tushunmagan mavzularini yordamchi ustozlar bilan o‘rganib, bilimlarini mustahkamlashadi.', 'Непонятные темы дети разбирают с ассистентами и закрепляют знания.', 'Kids review tricky topics with assistant mentors and reinforce what they learn.') },
  { icon: 'Coins', status: 'verified', title: l('COIN tizimi', 'Система COIN', 'COIN system'), text: l('Darsdagi faollik uchun COIN olishadi va ularni telefon, noutbuk kabi qimmatbaho sovg‘alarga almashtirishadi.', 'За активность на уроках получают COIN и обменивают их на ценные призы — телефоны, ноутбуки.', 'Active students earn COINs and trade them for valuable prizes like phones and laptops.') },
  { icon: 'Brain', status: 'verified', title: l('Psixolog-metodist', 'Психолог-методист', 'Psychologist-methodologist'), text: l('Kurslar metodist tomonidan tushunarli va qiziqarli tarzda ishlab chiqilgan.', 'Курсы разработаны методистом — понятно и интересно.', 'Courses are designed by a methodologist to be clear and engaging.') },
  { icon: 'Award', status: 'verified', title: l('CoddyCamp diplomi', 'Диплом CoddyCamp', 'CoddyCamp diploma'), text: l('Universitetga kirishda ustunlik va ishga joylashishda afzallik beradigan ichki sertifikat.', 'Внутренний сертификат — преимущество при поступлении и трудоустройстве.', 'An internal certificate that helps with university admission and employment.') },
  { icon: 'GraduationCap', status: 'verified', title: l('60+ malakali ustoz', '60+ педагогов', '60+ qualified mentors'), text: l('Har bir ustoz — o‘z sohasining mutaxassisi va bolalar bilan ishlashni chin dildan yoqtiradigan murabbiy.', 'Каждый педагог — специалист и наставник, который искренне любит работать с детьми.', 'Every mentor is a specialist who genuinely loves working with children.') },
];

export const FAQ: { q: L; a: L }[] = [
  { q: l('Necha yoshdan olasizlar?', 'С какого возраста принимаете?', 'From what age do you accept students?'), a: l('Akademiyamizda 7 yoshdan 17 yoshgacha bo‘lgan bolalar IT, Grafik dizayn va Robototexnika sohalarini o‘rganishlari mumkin.', 'В академии дети от 7 до 17 лет изучают IT, графический дизайн и робототехнику.', 'Children aged 7 to 17 can study IT, graphic design and robotics at the academy.') },
  { q: l('Manzillaringiz qayerda?', 'Где вы находитесь?', 'Where are you located?'), a: l('Toshkent shahri bo‘ylab 6 ta filialimiz mavjud: Ganga, Novza, Sergeli, Yunusobod, Yashnobod hamda Buyuk Ipak Yo‘li.', 'В Ташкенте 6 филиалов: Ганга, Новза, Сергели, Юнусабад, Яшнабад и Буюк Ипак Йули.', 'We have 6 branches in Tashkent: Ganga, Novza, Sergeli, Yunusobod, Yashnobod and Buyuk Ipak Yo‘li.') },
  { q: l('Darslar necha soat davom etadi?', 'Сколько длятся занятия?', 'How long are the lessons?'), a: l('Darslarimiz haftada 3 kun, 1,5 soatdan bo‘lib o‘tadi.', 'Занятия проходят 3 раза в неделю по 1,5 часа.', 'Lessons run 3 days a week, 1.5 hours each.') },
  { q: l('Farzandim IT o‘rganishga qiynalmaydimi?', 'Не будет ли ребёнку сложно?', 'Will my child struggle to learn IT?'), a: l('Kurslar psixolog-metodist tomonidan 7–17 yoshdagi bolalarga tushunarli va qiziqarli tarzda ishlab chiqilgan. COIN tizimi esa qiziqish uchun motivatsiya bo‘ladi.', 'Курсы разработаны психологом-методистом понятно и интересно для детей 7–17 лет, а система COIN мотивирует.', 'Courses are designed by a psychologist-methodologist for ages 7–17, and the COIN system keeps kids motivated.') },
  { q: l('COIN nima?', 'Что такое COIN?', 'What is COIN?'), a: l('O‘quvchilar darslardagi faollik uchun COIN olishadi va ularni telefon, noutbuk kabi qimmatbaho sovg‘alarga almashtirishlari mumkin.', 'Ученики получают COIN за активность и обменивают их на ценные призы — телефоны, ноутбуки.', 'Students earn COINs for being active in class and can trade them for valuable prizes like phones and laptops.') },
];

/** Content the site does NOT publish — keep as editable placeholders. */
export const STILL_NEEDED = [
  'Founding year, founders and early history of CoddyCamp',
  'Publicly featured student projects (with consent for minors)',
  'Student competition results / achievements',
  'Dated academy events (names, dates, photos)',
];
