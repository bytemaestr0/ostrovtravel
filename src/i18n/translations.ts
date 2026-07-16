export const SUPPORTED_LANGUAGES = ["en", "ru", "ro"] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

export const LANGUAGE_LABELS: Record<Language, string> = {
  en: "EN",
  ru: "RU",
  ro: "RO",
};

export const LOCALE_TAGS: Record<Language, string> = {
  en: "en-US",
  ru: "ru-RU",
  ro: "ro-RO",
};

export interface OfferDate {
  /** e.g. "Iulie" or "27.07.2026" */
  date: string;
  /** e.g. "2329€" */
  price: string;
}

export interface Offer {
  /** File name only — drop a matching image into public/offers/ to replace it. */
  photo: string;
  emoji: string;
  destination: string;
  hotel: string;
  tagline: string;
  duration: string;
  meal: string;
  includes: string[];
  dates: OfferDate[];
  note?: string;
}

export interface Translation {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    offers: string;
    stats: string;
    why: string;
    contact: string;
    cta: string;
  };
  hero: {
    eyebrow: string;
    headline: [string, string];
    sub: string;
    facts: string[];
    scrollCue: string;
  };
  offers: {
    eyebrow: string;
    headline: [string, string];
    lede: string;
    priceLabel: string;
    items: Offer[];
  };
  stats: {
    eyebrow: string;
    headline: [string, string];
    lede: string;
    labels: {
      experience: string;
      hotels: string;
      sales: string;
    };
  };
  why: {
    eyebrow: string;
    headline: [string, string];
    lede: string;
    items: { title: string; body: string }[];
  };
  contact: {
    eyebrow: string;
    headline: [string, string];
    lede: string;
    footerOperator: string;
    hoursLabel: string;
    openNow: string;
    closedNow: string;
    days: [string, string, string, string, string, string, string];
    closedWord: string;
    addressLabel: string;
    phoneLabel: string;
    emailLabel: string;
    viberLabel: string;
    whatsappLabel: string;
    instagramLabel: string;
  };
  reviews: {
    label: string;
    items: { quote: string; name: string; title: string }[];
  };
}

const OFFER_INCLUDES_EN = [
  "Round-trip flight",
  "Airport – hotel – airport transfer",
  "Medical insurance",
];
const OFFER_INCLUDES_RU = [
  "Перелёт туда-обратно",
  "Трансфер аэропорт – отель – аэропорт",
  "Медицинская страховка",
];
const OFFER_INCLUDES_RO = [
  "Zbor dus-întors",
  "Transfer aeroport – hotel – aeroport",
  "Asigurare medicală",
];

const en: Translation = {
  meta: {
    title: "Ostrov Travel Agency — Travel Agency in Chișinău",
    description:
      "Ostrov Travel Agency — a Chișinău travel agency with 7+ years of experience and 1300+ hotels in our offer. Handpicked all-inclusive vacation deals at a fair price.",
  },
  nav: {
    offers: "Offers",
    stats: "About us",
    why: "Why us",
    contact: "Contact",
    cta: "Contact",
  },
  hero: {
    eyebrow: "OSTROV · TRAVEL AGENCY",
    headline: ["Your island of", "good vacations."],
    sub: "Ostrov Travel Agency is a Chișinău travel agency built around one thing: honest advice on a trip that actually fits you. Tell us what you're after, and we'll find the deal that fits — no guesswork, no upselling.",
    facts: [
      "7+ years of experience in tourism",
      "1300+ hotels in our offer",
      "HOT deals at a fair price ❗",
    ],
    scrollCue: "Scroll for offers",
  },
  offers: {
    eyebrow: "CURRENT OFFERS",
    headline: ["A few deals", "worth booking now."],
    lede: "A rolling selection of the vacation packages we're actively booking — swipe through for hotels and highlights.",
    priceLabel: "Price:",
    items: [
      {
        photo: "adam-eva-belek.jpg",
        emoji: "💕",
        destination: "Belek, Turkey",
        hotel: "Adam & Eva 5★",
        tagline:
          "Adults-only (16+) design hotel right on the beach — mirrored rooms, a la carte restaurants from Japanese to Turkish, and a lively nightlife scene. Great for a romantic getaway.",
        duration: "7 nights",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_EN,
        dates: [{ date: "2026 season", price: "Ask us for the price" }],
        note: "Contact us for current dates and pricing.",
      },
      {
        photo: "mylome-alanya.jpg",
        emoji: "🏖️",
        destination: "Alanya, Turkey",
        hotel: "Mylome Luxury Hotel & Resort 5★",
        tagline:
          "An award-winning, newly-built resort (opened 2020) tucked into Alanya's prettiest bay, with rooms that open straight into their own pool.",
        duration: "7 nights",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_EN,
        dates: [{ date: "2026 season", price: "Ask us for the price" }],
        note: "Contact us for current dates and pricing.",
      },
      {
        photo: "akra-didim.jpg",
        emoji: "🌊",
        destination: "Didim, Turkey",
        hotel: "Akra Didim 5★",
        tagline:
          "Brand-new for 2026, set on a Blue Flag stretch of the Aegean — spacious grounds with family zones, adults-only areas, and private apartment-style suites.",
        duration: "7 nights",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_EN,
        dates: [{ date: "2026 season", price: "Ask us for the price" }],
        note: "Contact us for current dates and pricing.",
      },
      {
        photo: "movenpick-kemer.jpg",
        emoji: "🎡",
        destination: "Kemer, Turkey",
        hotel: "Mövenpick Hotel Antalya Tekirova 5★",
        tagline:
          "A beachfront resort freshly renovated in 2024, with a 12-slide waterpark, nightly shows, and a kids' club for every age.",
        duration: "7 nights",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_EN,
        dates: [{ date: "2026 season", price: "Ask us for the price" }],
        note: "Contact us for current dates and pricing.",
      },
    ],
  },
  stats: {
    eyebrow: "ABOUT US",
    headline: ["Numbers that tell", "the story so far."],
    lede: "Approximate, round figures from years of booking trips and building relationships with hotels — not projections, just how the agency has grown.",
    labels: {
      experience: "years of experience",
      hotels: "hotels in our offer",
      sales: "vacations sold",
    },
  },
  why: {
    eyebrow: "WHY US",
    headline: ["The details that", "make the difference."],
    lede: "Booking a vacation should feel simple. Here's what that looks like at Ostrov, offer after offer.",
    items: [
      {
        title: "7+ years of experience",
        body: "Years spent matching real travelers to real hotels, so our recommendations come from experience, not just a catalogue.",
      },
      {
        title: "1300+ hotels in our offer",
        body: "A constantly growing portfolio of vetted hotels across Turkey and beyond, so there's a good fit for every kind of trip.",
      },
      {
        title: "HOT deals, fair prices",
        body: "We're always hunting for the best seasonal and last-minute rates, and we pass them on at an honest, correct price.",
      },
      {
        title: "A real answer on Viber & WhatsApp",
        body: "Message us directly for details, availability, or a custom quote — a person answers, not a bot.",
      },
    ],
  },
  contact: {
    eyebrow: "CONTACT",
    headline: ["Tell us where.", "We'll handle the rest."],
    lede: "Send the basics and we'll follow up with hotel options and dates — no account, no obligation.",

    footerOperator: "Ostrov Travel Agency · Chișinău",
    hoursLabel: "Business hours",
    openNow: "Open now",
    closedNow: "Closed now",
    days: [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    closedWord: "Closed",
    addressLabel: "Address",
    phoneLabel: "Phone",
    emailLabel: "Email",
    viberLabel: "Viber",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",
  },
  reviews: {
    label: "What clients say",
    items: [
      {
        quote: "Always using them for our trips!!!",
        name: "Maria Dodon",
        title: "7 reviews",
      },
      {
        quote:
          "I booked a ticket to Turkey a month ago with extra luggage. Oleg resolved all the issues in 10 minutes.",
        name: "Eugene Geomanna",
        title: "2 reviews",
      },
      {
        quote:
          "A 10-star agency, especially Mr. Alexandru — sincere thanks and special appreciation!",
        name: "Bucur Mihaela",
        title: "1 review",
      },
      {
        quote:
          "A good travel agency, they sent me on a great vacation, very fast and always in touch.",
        name: "Mykola Kraietskyi",
        title: "3 reviews",
      },
      {
        quote:
          "Very friendly and helpful people. They explain everything down to the last detail and are interested in helping me choose the best place for my trip. Thank you.",
        name: "BoS ToN",
        title: "3 reviews",
      },
      {
        quote: "Great company.",
        name: "Сергей Гуцу",
        title: "Local Guide · 12 reviews",
      },
      {
        quote: "Great guys!",
        name: "V V",
        title: "Local Guide · 318 reviews",
      },
    ],
  },
};

const ru: Translation = {
  meta: {
    title: "Ostrov Travel Agency — Туристическое агентство в Кишинёве",
    description:
      "Ostrov Travel Agency — туристическое агентство в Кишинёве с опытом 7+ лет и 1300+ отелями в нашем предложении. Подобранные туры all inclusive по честной цене.",
  },
  nav: {
    offers: "Предложения",
    stats: "О нас",
    why: "Почему мы",
    contact: "Контакты",
    cta: "Контакты",
  },
  hero: {
    eyebrow: "OSTROV · ТУРАГЕНТСТВО",
    headline: ["Ваш остров", "хорошего отдыха."],
    sub: "Ostrov Travel Agency — туристическое агентство в Кишинёве, построенное вокруг одного принципа: честный совет о туре, который действительно вам подходит. Скажите, что вам нужно, и мы подберём подходящий тур — без догадок и без навязывания.",
    facts: [
      "7+ лет опыта в туризме",
      "1300+ отелей в нашем предложении",
      "Горящие предложения по честной цене ❗",
    ],
    scrollCue: "Прокрутите к предложениям",
  },
  offers: {
    eyebrow: "АКТУАЛЬНЫЕ ПРЕДЛОЖЕНИЯ",
    headline: ["Несколько туров,", "которые стоит забронировать сейчас."],
    lede: "Подборка туров, которые мы бронируем прямо сейчас — листайте, чтобы увидеть отели и главные особенности.",
    priceLabel: "Цена:",
    items: [
      {
        photo: "adam-eva-belek.jpg",
        emoji: "💕",
        destination: "Белек, Турция",
        hotel: "Adam & Eva 5★",
        tagline:
          "Стильный пляжный отель только для взрослых (16+) — номера с зеркальными стенами, рестораны a la carte от японской до турецкой кухни и яркая ночная жизнь. Отлично подходит для романтического отдыха.",
        duration: "7 ночей",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_RU,
        dates: [{ date: "Сезон 2026", price: "Уточняйте цену" }],
        note: "Свяжитесь с нами для актуальных дат и цен.",
      },
      {
        photo: "mylome-alanya.jpg",
        emoji: "🏖️",
        destination: "Аланья, Турция",
        hotel: "Mylome Luxury Hotel & Resort 5★",
        tagline:
          "Отель нового поколения с архитектурными наградами (открыт в 2020 году), спрятанный в самой красивой бухте Алании. Есть номера с выходом в собственный бассейн.",
        duration: "7 ночей",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_RU,
        dates: [{ date: "Сезон 2026", price: "Уточняйте цену" }],
        note: "Свяжитесь с нами для актуальных дат и цен.",
      },
      {
        photo: "akra-didim.jpg",
        emoji: "🌊",
        destination: "Дидим, Турция",
        hotel: "Akra Didim 5★",
        tagline:
          "Супер новинка 2026 года на побережье Эгейского моря, отмеченном голубым флагом. Большая территория с зонами для семей, зоной только для взрослых и уникальными частными апартаментами.",
        duration: "7 ночей",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_RU,
        dates: [{ date: "Сезон 2026", price: "Уточняйте цену" }],
        note: "Свяжитесь с нами для актуальных дат и цен.",
      },
      {
        photo: "movenpick-kemer.jpg",
        emoji: "🎡",
        destination: "Кемер, Турция",
        hotel: "Movenpick Hotel Antalya Tekirova 5★",
        tagline:
          "Курортный отель на берегу моря с реновацией 2024 года, аквапарком на 12 горок, вечерними шоу-программами и детским клубом для любого возраста.",
        duration: "7 ночей",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_RU,
        dates: [{ date: "Сезон 2026", price: "Уточняйте цену" }],
        note: "Свяжитесь с нами для актуальных дат и цен.",
      },
    ],
  },
  stats: {
    eyebrow: "О НАС",
    headline: ["Цифры, которые", "говорят сами за себя."],
    lede: "Приблизительные, округлённые цифры за годы бронирований и выстраивания отношений с отелями — не прогноз, а то, как выросло агентство.",
    labels: {
      experience: "лет опыта",
      hotels: "отелей в нашем предложении",
      sales: "проданных туров",
    },
  },
  why: {
    eyebrow: "ПОЧЕМУ МЫ",
    headline: ["Детали, которые", "имеют значение."],
    lede: "Бронирование отпуска должно быть простым. Вот как это выглядит в Ostrov, предложение за предложением.",
    items: [
      {
        title: "7+ лет опыта",
        body: "Годы работы с подбором реальным путешественникам реальных отелей — рекомендации основаны на опыте, а не просто на каталоге.",
      },
      {
        title: "1300+ отелей в нашем предложении",
        body: "Постоянно растущий портфель проверенных отелей в Турции и не только, поэтому найдётся вариант для любой поездки.",
      },
      {
        title: "Горящие предложения, честные цены",
        body: "Мы всегда ищем лучшие сезонные и горящие тарифы и передаём их вам по честной, правильной цене.",
      },
      {
        title: "Реальный ответ в Viber и WhatsApp",
        body: "Пишите нам напрямую для деталей, наличия мест или индивидуального расчёта — отвечает человек, а не бот.",
      },
    ],
  },
  contact: {
    eyebrow: "КОНТАКТЫ",
    headline: ["Скажите куда.", "Остальное сделаем мы."],
    lede: "Отправьте основные детали, и мы свяжемся с вами с вариантами отелей и дат — без регистрации и обязательств.",

    footerOperator: "Ostrov Travel Agency · Кишинёв",
    hoursLabel: "Часы работы",
    openNow: "Открыто сейчас",
    closedNow: "Сейчас закрыто",
    days: [
      "Воскресенье",
      "Понедельник",
      "Вторник",
      "Среда",
      "Четверг",
      "Пятница",
      "Суббота",
    ],
    closedWord: "Закрыто",
    addressLabel: "Адрес",
    phoneLabel: "Телефон",
    emailLabel: "Email",
    viberLabel: "Viber",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",
  },
  reviews: {
    label: "Отзывы клиентов",
    items: [
      {
        quote: "Всегда пользуемся их услугами для наших поездок!!!",
        name: "Maria Dodon",
        title: "7 отзывов",
      },
      {
        quote:
          "Забронировал билет в Турцию месяц назад с дополнительным багажом. Олег решил все вопросы за 10 минут.",
        name: "Eugene Geomanna",
        title: "2 отзыва",
      },
      {
        quote:
          "Агентство на 10 звёзд, особенно благодарю господина Александру — искренняя благодарность и особая признательность!",
        name: "Bucur Mihaela",
        title: "1 отзыв",
      },
      {
        quote:
          "Хорошее турагентство, отправили меня в отличный отпуск, всё быстро и всегда на связи.",
        name: "Mykola Kraietskyi",
        title: "3 отзыва",
      },
      {
        quote:
          "Очень приветливые и отзывчивые люди. Всё объясняют до мельчайших деталей и помогают выбрать лучшее место для поездки. Спасибо.",
        name: "BoS ToN",
        title: "3 отзыва",
      },
      {
        quote: "Отличная компания.",
        name: "Сергей Гуцу",
        title: "Местный гид · 12 отзывов",
      },
      {
        quote: "Отличные ребята!",
        name: "V V",
        title: "Местный гид · 318 отзывов",
      },
    ],
  },
};

const ro: Translation = {
  meta: {
    title: "Ostrov Travel Agency — Agenție de turism Chișinău",
    description:
      "Ostrov Travel Agency — agenție de turism din Chișinău cu 7+ ani experiență și 1300+ hoteluri în ofertă. Oferte de vacanță all inclusive alese cu grijă, la preț corect.",
  },
  nav: {
    offers: "Oferte",
    stats: "Despre noi",
    why: "De ce noi",
    contact: "Contact",
    cta: "Contact",
  },
  hero: {
    eyebrow: "OSTROV · AGENȚIE DE TURISM",
    headline: ["Insula ta de", "vacanțe reușite."],
    sub: "Ostrov Travel Agency este o agenție de turism din Chișinău construită în jurul unui singur lucru: un sfat sincer despre o vacanță care ți se potrivește cu adevărat. Spune-ne ce îți dorești, iar noi găsim oferta potrivită — fără presupuneri, fără presiuni.",
    facts: [
      "7+ ani experiență în turism",
      "1300+ hoteluri în oferta noastră",
      "Oferte fierbinți la preț corect ❗",
    ],
    scrollCue: "Derulează pentru oferte",
  },
  offers: {
    eyebrow: "OFERTE ACTUALE",
    headline: ["Câteva oferte", "care merită rezervate acum."],
    lede: "O selecție de pachete de vacanță pe care le rezervăm chiar acum — derulează pentru hoteluri și puncte forte.",
    priceLabel: "Preț:",
    items: [
      {
        photo: "adam-eva-belek.jpg",
        emoji: "💕",
        destination: "Belek, Turcia",
        hotel: "Adam & Eva 5★",
        tagline:
          "Hotel de design, doar pentru adulți (16+), chiar pe plajă — camere cu pereți oglindă, restaurante a la carte de la bucătărie japoneză la turcească și o viață de noapte animată. Ideal pentru o vacanță romantică.",
        duration: "7 nopți",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_RO,
        dates: [{ date: "Sezonul 2026", price: "Întrebați-ne prețul" }],
        note: "Contactați-ne pentru datele și prețurile actuale.",
      },
      {
        photo: "mylome-alanya.jpg",
        emoji: "🏖️",
        destination: "Alanya, Turcia",
        hotel: "Mylome Luxury Hotel & Resort 5★",
        tagline:
          "Un resort nou, premiat pentru arhitectură (deschis în 2020), ascuns în cel mai frumos golf din Alanya, cu camere ce dau direct în propria piscină.",
        duration: "7 nopți",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_RO,
        dates: [{ date: "Sezonul 2026", price: "Întrebați-ne prețul" }],
        note: "Contactați-ne pentru datele și prețurile actuale.",
      },
      {
        photo: "akra-didim.jpg",
        emoji: "🌊",
        destination: "Didim, Turcia",
        hotel: "Akra Didim 5★",
        tagline:
          "Noutate absolută pentru 2026, pe litoralul Egeei distins cu Steag Albastru — teren generos cu zone pentru familii, zonă doar pentru adulți și apartamente private unic amenajate.",
        duration: "7 nopți",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_RO,
        dates: [{ date: "Sezonul 2026", price: "Întrebați-ne prețul" }],
        note: "Contactați-ne pentru datele și prețurile actuale.",
      },
      {
        photo: "movenpick-kemer.jpg",
        emoji: "🎡",
        destination: "Kemer, Turcia",
        hotel: "Movenpick Hotel Antalya Tekirova 5★",
        tagline:
          "Hotel de vacanță chiar pe malul mării, renovat recent în 2024, cu un acvaparc cu 12 tobogane, spectacole serale și club pentru copii de toate vârstele.",
        duration: "7 nopți",
        meal: "All Inclusive",
        includes: OFFER_INCLUDES_RO,
        dates: [{ date: "Sezonul 2026", price: "Întrebați-ne prețul" }],
        note: "Contactați-ne pentru datele și prețurile actuale.",
      },
    ],
  },
  stats: {
    eyebrow: "DESPRE NOI",
    headline: ["Cifre care spun", "povestea de până acum."],
    lede: "Cifre aproximative, rotunjite, adunate din ani de rezervări și de construire a relațiilor cu hotelurile — nu proiecții, ci felul în care a crescut agenția.",
    labels: {
      experience: "ani experiență",
      hotels: "hoteluri în oferta noastră",
      sales: "vacanțe vândute",
    },
  },
  why: {
    eyebrow: "DE CE NOI",
    headline: ["Detaliile care", "fac diferența."],
    lede: "Rezervarea unei vacanțe ar trebui să fie simplă. Iată cum arată asta la Ostrov, ofertă după ofertă.",
    items: [
      {
        title: "7+ ani experiență",
        body: "Ani întregi petrecuți potrivind călători reali cu hoteluri reale, astfel încât recomandările noastre vin din experiență, nu doar dintr-un catalog.",
      },
      {
        title: "1300+ hoteluri în oferta noastră",
        body: "Un portofoliu în continuă creștere de hoteluri verificate, în Turcia și nu numai, astfel încât găsim varianta potrivită pentru orice tip de vacanță.",
      },
      {
        title: "Oferte fierbinți, prețuri corecte",
        body: "Căutăm mereu cele mai bune tarife sezoniere și de ultim moment și vi le oferim la un preț onest, corect.",
      },
      {
        title: "Răspuns real pe Viber și WhatsApp",
        body: "Scrieți-ne direct pentru detalii, disponibilitate sau o ofertă personalizată — răspunde o persoană, nu un bot.",
      },
    ],
  },
  contact: {
    eyebrow: "CONTACT",
    headline: ["Spune-ne unde.", "Restul îl facem noi."],
    lede: "Trimiteți-ne detaliile de bază și revenim cu variante de hoteluri și date — fără cont, fără obligații.",

    footerOperator: "Ostrov Travel Agency · Chișinău",
    hoursLabel: "Program de lucru",
    openNow: "Deschis acum",
    closedNow: "Închis acum",
    days: [
      "Duminică",
      "Luni",
      "Marți",
      "Miercuri",
      "Joi",
      "Vineri",
      "Sâmbătă",
    ],
    closedWord: "Închis",
    addressLabel: "Adresă",
    phoneLabel: "Telefon",
    emailLabel: "Email",
    viberLabel: "Viber",
    whatsappLabel: "WhatsApp",
    instagramLabel: "Instagram",
  },
  reviews: {
    label: "Ce spun clienții",
    items: [
      {
        quote: "Mereu apelăm la ei pentru călătoriile noastre!!!",
        name: "Maria Dodon",
        title: "7 recenzii",
      },
      {
        quote:
          "Am rezervat un bilet spre Turcia cu o lună în urmă, cu bagaj suplimentar. Oleg a rezolvat toate problemele în 10 minute.",
        name: "Eugene Geomanna",
        title: "2 recenzii",
      },
      {
        quote:
          "O agenție de 10 stele, mai ales domnul Alexandru — mulțumiri sincere și apreciere specială!",
        name: "Bucur Mihaela",
        title: "1 recenzie",
      },
      {
        quote:
          "O agenție de turism bună, m-au trimis într-o vacanță minunată, totul rapid și mereu în legătură.",
        name: "Mykola Kraietskyi",
        title: "3 recenzii",
      },
      {
        quote:
          "Oameni foarte prietenoși și săritori. Explică totul până la ultimul detaliu și sunt interesați să mă ajute să aleg cel mai bun loc pentru vacanță. Mulțumesc.",
        name: "BoS ToN",
        title: "3 recenzii",
      },
      {
        quote: "Companie excelentă.",
        name: "Сергей Гуцу",
        title: "Ghid local · 12 recenzii",
      },
      {
        quote: "Băieți grozavi!",
        name: "V V",
        title: "Ghid local · 318 recenzii",
      },
    ],
  },
};

export const TRANSLATIONS: Record<Language, Translation> = { en, ru, ro };
