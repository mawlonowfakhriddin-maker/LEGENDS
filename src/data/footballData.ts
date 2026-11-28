export interface BookChapter {
  id: string;
  chapterNumber: string;
  romanNumeral: string;
  title: string;
  subtitle: string;
  era: string;
  readingTime: string;
  leadParagraph: string;
  paragraphs: string[];
  pullQuote: string;
  quoteAttribution: string;
  marginNoteTitle: string;
  marginNoteBody: string;
  figureImage?: string;
  figureCaption?: string;
  timelineEvents: { year: string; label: string }[];
}

export interface ClubOrNation {
  id: 'barcelona' | 'realmadrid' | 'spain' | 'france';
  category: 'Klub' | 'Terma jamoa';
  name: string;
  officialName: string;
  founded: string;
  cityOrCountry: string;
  stadium: string;
  capacity: string;
  nickname: string;
  anthemOrMotto: string;
  colors: string[];
  accentHex: string;
  image: string;
  imageCaption: string;
  summary: string;
  highlights: { label: string; value: string }[];
  storyParagraphs: string[];
  trophies: { name: string; count: string }[];
}

export interface LegendPlayer {
  id: 'messi' | 'ronaldo' | 'yamal' | 'mbappe';
  name: string;
  fullName: string;
  birthDate: string;
  nationality: string;
  currentClub: string;
  jerseyNumber: string;
  position: string;
  eraLabel: string;
  accentHex: string;
  headlineStat: string;
  headlineLabel: string;
  bio: string;
  milestones: string[];
  metrics: { label: string; value: string }[];
}

export interface StadiumHotspot {
  id: string;
  title: string;
  zoneLabel: string;
  description: string;
  factMetric: string;
  position: [number, number, number];
  cameraPos: [number, number, number];
  cameraTarget: [number, number, number];
}

export interface StadiumCameraPreset {
  id: string;
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

export interface StadiumTourConfig {
  id: 'bernabeu' | 'campnou' | 'stadefrance';
  name: string;
  clubOrNation: string;
  city: string;
  opened: string;
  capacity: string;
  dimensions: string;
  architecturalSummary: string;
  primaryColor: string;
  secondaryColor: string;
  ribbonText: string;
  cameraPresets: StadiumCameraPreset[];
  hotspots: StadiumHotspot[];
}

export const UPLOADED_ASSETS = {
  spainFlag: '/assets/aistudio/image_4e062917.png',
  legendsCollage: '/assets/aistudio/image_20afce48.png',
  realMadridCrest: '/assets/aistudio/image_1f424b1b.png',
  franceFlag: '/assets/aistudio/image_ffcf5ac8.png',
};

export const BOOK_CHAPTERS: BookChapter[] = [
  {
    id: 'ch-1',
    chapterNumber: '01',
    romanNumeral: 'I Bob',
    title: 'Futbolning Tugʻilishi va Dastlabki Qoidalar',
    subtitle: 'XIX asr Angliya maydonlaridan Yevropa qitʼasiga yoyilgan buyuk oʻyin',
    era: '1863 – 1904',
    readingTime: '4 daqiqa mutolaa',
    leadParagraph:
      'Zamonaviy futbolning rasmiy solnomasi 1863-yil 26-oktabrda Londonda Futbol Assotsiatsiyasi (FA) tashkil etilgan kundan boshlanadi. Oʻsha kuni toʻpni faqat oyoq bilan oʻynash qoidalari qogʻozga muhrlandi va bu oddiy sport oʻyinini butun bashariyatni birlashtiruvchi madaniy hodisaga aylantirdi.',
    paragraphs: [
      'Asr oxiriga kelib ingliz savdogarlari, talabalari va muhandislari bu oʻyinni Yevropaning port shaharlariga olib kirdi. 1899-yilda Joan Gamper Barselonada "FC Barcelona" klubiga asos soldi, uch yil oʻtib 1902-yilda esa Madridda "Madrid Football Club" dunyoga keldi.',
      'Xuddi shu davrda milliy terma jamoalar davri ham boshlandi. Fransiya milliy futbol terma jamoasi 1904-yilda oʻzining ilk rasmiy xalqaro uchrashuvini oʻtkazdi va tez orada Parijdagi mashhur stadionlar Yevropa futbolining markaziga aylandi.',
    ],
    pullQuote:
      '«Futbol — bu shunchaki yashil maydondagi toʻqson daqiqa emas, balki millatlar va shaharlar xotirasida yashaydigan tirik tarixdir.»',
    quoteAttribution: 'Futbol Atlasi Xronikasi, I Jild',
    marginNoteTitle: 'Arxiv Qaydi · 1899–1904',
    marginNoteBody:
      '1899-yilda Barselona klubining ilk eʼlonini shveytsariyalik Joan Gamper "Los Deportes" gazetasida chop ettirgan. 1904-yilda esa Parijda FIFA tashkil topdi.',
    figureImage: UPLOADED_ASSETS.realMadridCrest,
    figureCaption: 'Fig. 1 — 1920-yilda Qirol Alfonso XIII tomonidan "Real" unvoni berilgan Madrid klubining tarixiy ramzi.',
    timelineEvents: [
      { year: '1863', label: 'Londonda FA tashkil topishi' },
      { year: '1899', label: 'FC Barcelona asos solinishi' },
      { year: '1902', label: 'Real Madrid tashkil topishi' },
      { year: '1904', label: 'Fransiya ilk rasmiy oʻyini' },
    ],
  },
  {
    id: 'ch-2',
    chapterNumber: '02',
    romanNumeral: 'II Bob',
    title: '1950-yilgi Jahon Chempionati va Ispaniya Yoʻli',
    subtitle: 'Braziliya maydonlaridagi sinov va "La Roja"ning tarixiy 4-oʻrni',
    era: '1950 – 1962',
    readingTime: '5 daqiqa mutolaa',
    leadParagraph:
      'Ispaniya fuqarolar urushi va Ikkinchi jahon urushidan soʻng, 1950-yilgi Jahon chempionati Ispaniya terma jamoasi uchun katta qaytish maydoni boʻldi. Jamoa saralash va guruh bosqichlarida yorqin gʻalabalar qozonib, Urugvay, Braziliya va Shvetsiya bilan birga final guruhiga yoʻl oldi.',
    paragraphs: [
      '1950-yilgi musobaqa qoidalariga koʻra, final pley-off oʻrniga toʻrt jamoa oʻrtasida yakuniy guruh oʻyinlari oʻtkazildi: birinchi oʻrin egasiga oltin, ikkinchi va uchinchi oʻrinlarga esa kumush va bronza medallari topshirilar edi. Oʻshanda Urugvay terma jamoasi oʻz tarixida ikkinchi bor oltin medalni qoʻlga kiritdi.',
      'Ispaniya final guruhida Urugvay bilan jangovar 2:2 hisobida durang oʻynadi, biroq mezbon Braziliya (1:6) va Shvetsiyaga (1:3) imkoniyatni boy berib, musobaqani 4-oʻrinda yakunladi. Bu natija 2010-yilgi zafarli Jahon chempionatigacha Ispaniyaning mundialdagi eng yuqori koʻrsatkichi boʻlib qoldi. Shundan soʻng uzoq tanaffus yuz berdi va jamoa faqat 1962-yildagina yana Jahon chempionatida ishtirok etish huquqini qoʻlga kiritdi.',
    ],
    pullQuote:
      '«1950-yilgi Marakana va Pakaembu maydonlaridagi toʻqnashuvlar Ispaniya futbolining jahon sahnasidagi matonatini namoyon etgan edi.»',
    quoteAttribution: 'Xalqaro Futbol Solnomasi · 1950',
    marginNoteTitle: '1950-yil Final Guruhi',
    marginNoteBody:
      'Urugvay (5 ochko), Braziliya (4 ochko), Shvetsiya (2 ochko) va Ispaniya (1 ochko). Zarra va Basora oʻsha tarkibning yetakchilari boʻlgan.',
    figureImage: UPLOADED_ASSETS.spainFlag,
    figureCaption: 'Fig. 2 — Ispaniya bayrogʻi: 1950-yilgi Jahon chempionati 4-oʻrinidan 2010-yilgi Jahon chempionligigacha boʻlgan shonli yoʻl.',
    timelineEvents: [
      { year: '1950', label: 'Ispaniya JCh final guruhida 4-oʻrin' },
      { year: '1950', label: 'Ispaniya 2:2 Urugvay' },
      { year: '1962', label: '12 yillik tanaffusdan soʻng JChga qaytish' },
      { year: '2010', label: 'Ispaniya ilk bor Jahon chempioni' },
    ],
  },
  {
    id: 'ch-3',
    chapterNumber: '03',
    romanNumeral: 'III Bob',
    title: 'Klubdan-da Ortiq va Qirollik Toji',
    subtitle: 'FC Barcelona va Real Madrid oʻrtasidagi asrlik falsafa va iqtisodiy qudrat',
    era: '1920 – 2025',
    readingTime: '6 daqiqa mutolaa',
    leadParagraph:
      'Ispaniya La Ligasining ikki buyuk ustuni — FC Barcelona va Real Madrid nafaqat sport maydonida, balki madaniy va boshqaruv falsafasida ham betakror maktab yaratgan. Har ikki klubning eng noyob jihati shundaki, ular xususiy oligarxlarga emas, balki minglab klub aʼzolari — "socios"larga tegishlidir.',
    paragraphs: [
      'Barselona 1899-yilda Joan Gamper boshchiligida shveytsariyalik, kataloniyalik, nemis va ingliz futbolchilari tomonidan tashkil etilib, Katalon madaniyati ramziga aylandi. Uning "Més que un club" ("Klubdan-da ortiq") shiori va "Cant del Barça" madhiyasi Blaugrana muxlislari qalbida yashaydi. Klub qiymati 5,6 milliard dollarga, yillik daromadi esa 800,1 million yevroga yetgan.',
      'Real Madrid esa 1902-yildan beri anʼanaviy oq libosda toʻp suradi. 1920-yilda qirol Alfonso XIII tomonidan berilgan "Real" ("qirollik") unvoni va toji gerbda abadiylashtirilgan. 1947-yildan beri Madrid markazidagi 85 000 tomoshabinni sigʻdiruvchi "Santyago Bernabeu" stadionida oʻynab kelayotgan klub 6,07 milliard dollar bahosi va 831,4 million yevro yillik daromadi bilan dunyoning eng qimmat va eng serdaromad futbol klubiga aylandi.',
    ],
    pullQuote:
      '«Hala Madrid y nada más va Cant del Barça sadolari ostida yuz yildan ziyod davom etayotgan El Clásico — jahon sportining eng yorqin spektaklidir.»',
    quoteAttribution: 'Yevropa Klublari Ensiklopediyasi',
    marginNoteTitle: 'Moliyaviy va Muxlislar Rekordi',
    marginNoteBody:
      'CIES Football Observatory maʼlumotlariga koʻra Real Madrid ijtimoiy tarmoqlarda eng koʻp kuzatuvchiga ega; Barcelona esa jahonda qiymati boʻyicha kuchli uchlikda.',
    figureImage: UPLOADED_ASSETS.realMadridCrest,
    figureCaption: 'Fig. 3 — Real Madrid Qirollik klubi gerbi va "Los Blancos" merosi.',
    timelineEvents: [
      { year: '1920', label: 'Alfonso XIII Madridga "Real" unvonini berdi' },
      { year: '1947', label: 'Santyago Bernabeu stadioni ochildi' },
      { year: '1957', label: 'Barselonada Camp Nou foydalanishga topshirildi' },
      { year: '2024', label: 'Real Madrid 831,4 mln yevro daromad bilan №1' },
    ],
  },
  {
    id: 'ch-4',
    chapterNumber: '04',
    romanNumeral: 'IV Bob',
    title: 'Les Bleus — Fransiya Futbol Maktabi',
    subtitle: 'Uch rangli bayroq, Gall xoʻrozi va "Stade de France" afsonasi',
    era: '1904 – 2025',
    readingTime: '4 daqiqa mutolaa',
    leadParagraph:
      'Fransiya milliy futbol terma jamoasi (Équipe de France de football) 1904-yildan beri xalqaro maydonda oʻziga xos nafis va qudratli uslubni namoyish etib kelmoqda. Fransiya Futbol Federatsiyasi (FFF) tomonidan boshqariladigan jamoa UEFAning yetakchi aʼzolaridan biridir.',
    paragraphs: [
      'Jamoaning koʻk, oq va qizil rangli liboslari Fransiya bayrogʻi ("drapeau tricolore") ranglaridan olingan boʻlib, terma jamoa ramzida anʼanaviy Gall xoʻrozi (coq gaulois) tasvirlangan. Shu bois muxlislar va jahon matbuoti jamoani mehr bilan "Les Bleus" ("Koʻklar") deb ataydi.',
      'Uy uchrashuvlarini Parij yaqinidagi Saint-Denis shaharchasida joylashgan muhtasham "Stade de France" stadionida oʻtkazadigan Fransiya oʻz tarixida ikki marta FIFA Jahon chempionligini (1998, 2018), ikki marta UEFA Yevropa chempionligini (1984, 2000), Olimpiya oltin medalini, ikki marta Konfederatsiyalar kubogini hamda UEFA Millatlar Ligasi bosh sovrinini qoʻlga kiritgan.',
    ],
    pullQuote:
      '«1998-yilning yozida Saint-Denis osmoni ostida koʻtarilgan oltin kubok Fransiyani abadiy futbol superdavlatiga aylantirdi.»',
    quoteAttribution: 'Parij Sport Arxivi · 1998',
    marginNoteTitle: 'Saint-Denis Qalʼasi',
    marginNoteBody:
      'Stade de France 1998-yilgi Jahon chempionati uchun maxsus bunyod etilgan va 81 338 tomoshabinni qabul qila oladi.',
    figureImage: UPLOADED_ASSETS.franceFlag,
    figureCaption: 'Fig. 4 — Drapeau Tricolore: Fransiya milliy terma jamoasi "Les Bleus" ranglari.',
    timelineEvents: [
      { year: '1904', label: 'Fransiyaning ilk rasmiy oʻyini' },
      { year: '1984', label: 'Mishel Platini davri — ilk Yevro gʻalabasi' },
      { year: '1998', label: 'Stade de Franceʼda Jahon chempionligi' },
      { year: '2018', label: 'Ikkinchi Jahon kubogi va Mbappé porlashi' },
    ],
  },
  {
    id: 'ch-5',
    chapterNumber: '05',
    romanNumeral: 'V Bob',
    title: 'Ikki Davr Yulduzlari: Messi, Ronaldo, Yamal va Mbappé',
    subtitle: 'Afsonalar estafetasi — №19 va №9 liboslardagi buyuk meros',
    era: '2005 – 2026',
    readingTime: '6 daqiqa mutolaa',
    leadParagraph:
      'XXI asr futboli avval Lionel Messi va Cristiano Ronaldoning mislsiz raqobati bilan tarixga kirdi, endi esa ularning merosini Lamine Yamal va Kylian Mbappé kabi yangi avlod daholari davom ettirmoqda. Biri Barselonaning №19 raqamli sehrgari boʻlsa, ikkinchisi Real Madridning №9 raqamli tezkor yetakchisidir.',
    paragraphs: [
      'Lionel Messi sakkizta "Oltin toʻp", 45 ta jamoaviy kubok, Yevropaning 6 ta "Oltin butsasi" va faoliyati davomida 850 dan ortiq gol bilan futbol tarixidagi eng sermahsul va eng koʻp sovrindor oʻyinchi maqomini egalladi. Cristiano Ronaldo esa 2009-yilda 83 million funt sterling evaziga Real Madridga oʻtib, 2011-yilda bir mavsumda 53 ta gol urdi va ikki xil chempionatda "Oltin butsa" yutgan ilk sportchiga aylandi.',
      'Bugun yangi sahifa ochildi: 2007-yil 13-iyulda tugʻilgan va La Masia akademiyasida voyaga yetgan Lamine Yamal 17 yoshida "Ballon d’Or" nomzodiga aylandi, 2024 va 2025-yillarda dunyoning eng yaxshi yosh futbolchisi sifatida Kopa kubogini qoʻlga kiritdi hamda Hansi Flick qoʻl ostida Barselona bilan 2024–25-yilgi ichki treblni (La Liga, Copa del Rey, Supercopa) yutdi. Madrid tomonida esa 1998-yil 20-dekabrda tugʻilgan Fransiya sardori Kylian Mbappé — Monakoda porlab, PSJda 180 million yevrolik rekord bilan tarix yozganidan soʻng 2024-yil 1-iyulda Real Madrid safiga qoʻshildi.',
    ],
    pullQuote:
      '«Bir suratda toʻrt taqdir: Barselona koʻk-anorrangida №19 Messi va Yamal, Madrid oq libosida №9 Ronaldo va Mbappé.»',
    quoteAttribution: 'Zamonaviy Futbol Galereyasi · 2025',
    marginNoteTitle: 'Yangi Davr Solishtiruvi',
    marginNoteBody:
      'Lamine Yamal 18 yoshida 2025-yilgi Ballon d’Or reytingida 2-oʻrinni egalladi va 2025–26-yilgi La Liga mavsumining eng yaxshi futbolchisi deb topildi.',
    figureImage: UPLOADED_ASSETS.legendsCollage,
    figureCaption: 'Fig. 5 — Avlodlar almashinuvi: Messi (№19) va Lamine Yamal (№19) hamda Cristiano Ronaldo (№9) va Kylian Mbappé (№9).',
    timelineEvents: [
      { year: '2009', label: 'Cristiano Ronaldo Real Madridga rekord transferi' },
      { year: '2011', label: 'Ronaldo bir mavsumda 53 gol urdi' },
      { year: '2022', label: 'Messi Jahon chempioni va 8-Oltin toʻp sari' },
      { year: '2024–26', label: 'Mbappé Madridga keldi, Yamal Kopa va La Liga yulduzi' },
    ],
  },
];

export const CLUBS_AND_NATIONS: ClubOrNation[] = [
  {
    id: 'barcelona',
    category: 'Klub',
    name: 'FC Barcelona',
    officialName: 'Futbol Club Barcelona (Barça)',
    founded: '1899-yil 29-noyabr',
    cityOrCountry: 'Barselona, Kataloniya (Ispaniya)',
    stadium: 'Spotify Camp Nou',
    capacity: '99 354 / 105 000 tomoshabin',
    nickname: 'Blaugrana (Koʻk-anorranglar)',
    anthemOrMotto: '«Més que un club» · Madhiya: «Cant del Barça»',
    colors: ['#004D98', '#A50044', '#EDBB00'],
    accentHex: '#A50044',
    image: UPLOADED_ASSETS.legendsCollage,
    imageCaption: 'La Masia va Camp Nou ruhiyati: Messidan Lamine Yamalgacha №19 anʼanasi',
    summary:
      'Joan Gamper boshchiligida shveytsariyalik, kataloniyalik, nemis va ingliz futbolchilari tomonidan tashkil etilgan klub. Koʻplab klublardan farqli oʻlaroq, Barcelona muxlislar (socios) tomonidan egalik qilinadi va boshqariladi.',
    highlights: [
      { label: 'Klub qiymati', value: '$5.6 mlrd' },
      { label: 'Yillik aylanmasi', value: '€800.1 mln' },
      { label: 'Madhiya mualliflari', value: 'Picas va Espinàs' },
      { label: 'Liga', value: 'La Liga' },
    ],
    storyParagraphs: [
      'FC Barcelona (kataloncha talaffuzi: [fudˈbɔl ˈklub bəɾsəˈlonə]), xalq orasida qisqacha Barça nomi bilan tanilgan boʻlib, Ispaniya futbolining eng oliy ligasi — La Ligada muntazam ishtirok etadi.',
      'Katalon madaniyati va oʻzligining ramziga aylangan jamoa anʼanaviy ravishda koʻk va anorrang chiziqli liboslarda maydonga tushadi. Dunyoning eng qimmat uchinchi futbol klubi va daromad boʻyicha toʻrtinchi oʻrinda turadi.',
    ],
    trophies: [
      { name: 'UEFA Chempionlar Ligasi', count: '5×' },
      { name: 'La Liga chempionligi', count: '28×' },
      { name: 'Copa del Rey', count: '32×' },
      { name: 'Klublar oʻrtasida JCh', count: '3×' },
    ],
  },
  {
    id: 'realmadrid',
    category: 'Klub',
    name: 'Real Madrid FC',
    officialName: 'Real Madrid Club de Fútbol',
    founded: '1902-yil 6-mart',
    cityOrCountry: 'Madrid, Ispaniya',
    stadium: 'Santyago Bernabeu',
    capacity: '85 000 tomoshabin',
    nickname: 'Los Blancos (Oqlar) / Galácticos',
    anthemOrMotto: 'Madhiya: «Hala Madrid y nada más» (RedOne va Manuel Jabois)',
    colors: ['#FFFFFF', '#00529F', '#FEBE10'],
    accentHex: '#1E3A8A',
    image: UPLOADED_ASSETS.realMadridCrest,
    imageCaption: 'Real Madrid FC gerbi — 1920-yilda qirol Alfonso XIII inʼom etgan qirollik toji',
    summary:
      'Madrid shahrida joylashgan va tashkil topgan kundan boshlab La Liganing eng yuqori pogʻonasida ishtirok etib kelayotgan klub. 2023–2024-yillarda dunyodagi eng qimmat va eng serdaromad futbol klubi deb eʼtirof etildi.',
    highlights: [
      { label: 'Klub qiymati', value: '$6.07 mlrd' },
      { label: '2024-yil daromadi', value: '€831.4 mln' },
      { label: 'Uy stadioni', value: '1947-yildan beri' },
      { label: 'Boshqaruv shakli', value: 'Socios (muxlislar)' },
    ],
    storyParagraphs: [
      '1902-yilda Madrid futbol klubi sifatida tuzilgan jamoa ilk kunlardanoq anʼanaviy oq uy libosini kiyadi. 1920-yilda qirol Alfonso XIII klubga "Real" ("qirollik") unvonini va gerb ustidagi qirollik tojini topshirdi.',
      '1947-yildan beri Madrid markazidagi 85 000 oʻrinli "Santyago Bernabeu" stadionida toʻp suruvchi Real Madrid CIES Football Observatory maʼlumotlariga koʻra ijtimoiy tarmoqlarda dunyoning eng koʻp kuzatiladigan klubidir.',
    ],
    trophies: [
      { name: 'UEFA Chempionlar Ligasi', count: '15×' },
      { name: 'La Liga chempionligi', count: '36×' },
      { name: 'Copa del Rey', count: '20×' },
      { name: 'FIFA Asrning eng yaxshi klubi', count: 'XX asr' },
    ],
  },
  {
    id: 'spain',
    category: 'Terma jamoa',
    name: 'Ispaniya',
    officialName: 'Selección Española de Fútbol (La Roja)',
    founded: '1920-yil (ilk rasmiy oʻyin)',
    cityOrCountry: 'Ispaniya Qirollik Futbol Federatsiyasi',
    stadium: 'Santiago Bernabéu / La Cartuja',
    capacity: '85 000 / 57 619',
    nickname: 'La Roja (Qizil furiya)',
    anthemOrMotto: '1950-yilgi Jahon chempionati 4-oʻrnidan 2010-yilgi Oltin avlodgacha',
    colors: ['#AA151B', '#F1BF00', '#1E3A8A'],
    accentHex: '#9A3412',
    image: UPLOADED_ASSETS.spainFlag,
    imageCaption: 'Ispaniya milliy bayrogʻi — "La Roja" sharafi va Yevropa chempionlari ruhi',
    summary:
      'Urushdan keyingi murakkab yillardan soʻng 1950-yilgi Jahon chempionatida final guruhiga chiqib, 4-oʻrinni egallagan va XXI asrda "Tiki-taka" hamda yangi avlod yulduzlari bilan dunyoni zabt etgan terma jamoa.',
    highlights: [
      { label: '1950 JCh natijasi', value: '4-oʻrin' },
      { label: 'Urugvay bilan oʻyin', value: '2 : 2 durang' },
      { label: 'JChga qaytish', value: '1962-yil' },
      { label: 'UEFA Yevro kuboklari', value: '4 marta' },
    ],
    storyParagraphs: [
      'Ispaniya fuqarolar urushi va Ikkinchi jahon urushidan soʻng, 1950-yilgi Jahon chempionatida jamoa saralash va guruh bosqichlaridan muvaffaqiyatli oʻtib, Urugvay, Braziliya va Shvetsiya bilan final guruhiga kirdi.',
      'Final guruhida Urugvay bilan 2:2 durang qayd etilib, Braziliya (1:6) va Shvetsiyaga (1:3) boy berilgan uchrashuvlardan keyin 4-oʻrin egallandi. Bu koʻrsatkich 2010-yilgi chempionlikka qadar Ispaniyaning eng yaxshi natijasi boʻlib qoldi; jamoa 1962-yilda yana mundial sahnasiga qaytdi.',
    ],
    trophies: [
      { name: 'FIFA Jahon Chempionati', count: '1× (2010)' },
      { name: 'UEFA Yevropa Chempionati', count: '4×' },
      { name: 'UEFA Millatlar Ligasi', count: '1× (2023)' },
      { name: 'Olimpiya oltin medali', count: '2×' },
    ],
  },
  {
    id: 'france',
    category: 'Terma jamoa',
    name: 'Fransiya',
    officialName: 'Équipe de France de football (Les Bleus)',
    founded: '1904-yil (ilk rasmiy oʻyin)',
    cityOrCountry: 'Fransiya Futbol Federatsiyasi (FFF)',
    stadium: 'Stade de France (Saint-Denis)',
    capacity: '81 338 tomoshabin',
    nickname: 'Les Bleus (Koʻklar)',
    anthemOrMotto: 'Ramz: Coq Gaulois · Ranglar: Drapeau Tricolore',
    colors: ['#002395', '#FFFFFF', '#ED2939'],
    accentHex: '#002395',
    image: UPLOADED_ASSETS.franceFlag,
    imageCaption: 'Fransiya uch rangli bayrogʻi (Drapeau Tricolore) — Les Bleus gʻalabalari timsoli',
    summary:
      '1904-yilda ilk rasmiy uchrashuvini oʻtkazgan, UEFA aʼzosi boʻlgan va Italiya, Angliya, Germaniya, Ispaniya, Braziliya, Argentina bilan bir qatorda jahon futbolining eng qudratli terma jamoalaridan biri.',
    highlights: [
      { label: 'Ilk rasmiy oʻyin', value: '1904-yil' },
      { label: 'Uy stadioni', value: 'Stade de France' },
      { label: 'Jahon chempionligi', value: '2 marta' },
      { label: 'Yevropa chempionligi', value: '2 marta' },
    ],
    storyParagraphs: [
      'Fransiya milliy terma jamoasi libosi mamlakat bayrogʻidagi koʻk, oq va qizil ("drapeau tricolore") ranglardan ilhomlangan, koʻkragida esa magʻrur Gall xoʻrozi ("coq gaulois") tasvirlangan.',
      'Parij atrofidagi Saint-Denis shaharchasidagi "Stade de France" stadionida oʻynovchi Les Bleus ikki karra Jahon chempioni, ikki karra Yevropa chempioni, Olimpiya oʻyinlari gʻolibi, ikki karra Konfederatsiyalar kubogi va Yevropa Millatlar Ligasi sohibidir.',
    ],
    trophies: [
      { name: 'FIFA Jahon Chempionati', count: '2× (1998, 2018)' },
      { name: 'UEFA Yevropa Chempionati', count: '2× (1984, 2000)' },
      { name: 'UEFA Millatlar Ligasi', count: '1× (2021)' },
      { name: 'Konfederatsiyalar kubogi', count: '2× (2001, 2003)' },
    ],
  },
];

export const LEGEND_PLAYERS: LegendPlayer[] = [
  {
    id: 'messi',
    name: 'Lionel Messi',
    fullName: 'Lionel Andrés «Leo» Messi',
    birthDate: '1987-yil 24-iyun',
    nationality: 'Argentina',
    currentClub: 'Inter Miami CF (MLS)',
    jerseyNumber: '19 / 10',
    position: 'Hujumchi / Pleymeyker',
    eraLabel: 'Afsonalar davri · Blaugrana',
    accentHex: '#A50044',
    headlineStat: '8×',
    headlineLabel: 'Oltin toʻp (Ballon d’Or)',
    bio: 'Futbol tarixidagi eng koʻp sovrindor va barcha davrlarning eng buyuk oʻyinchilaridan biri. Sakkiz marta «Oltin toʻp» va sakkiz marta FIFAning eng yaxshi futbolchisi mukofotini qoʻlga kiritgan.',
    milestones: [
      '45 ta jamoaviy kubok — professional futbol tarixidagi mutlaq rekord',
      'Bitta klub (FC Barcelona) tarkibida 672 ta gol bilan jahon rekordi',
      'La Ligada eng koʻp gol (474), xet-trik (36) va golli uzatma (192)',
      'Klub va terma jamoa safida jami 850 dan ortiq rasmiy gol',
    ],
    metrics: [
      { label: 'Oltin butsa (Yevropa)', value: '6' },
      { label: 'La Liga gollari', value: '474' },
      { label: 'JCh oʻyinlari', value: '26' },
      { label: 'Terma jamoa gollari', value: '112' },
    ],
  },
  {
    id: 'ronaldo',
    name: 'Cristiano Ronaldo',
    fullName: 'Cristiano Ronaldo dos Santos Aveiro',
    birthDate: '1985-yil 5-fevral',
    nationality: 'Portugaliya',
    currentClub: 'Al-Nassr FK',
    jerseyNumber: '9 / 7',
    position: 'Hujumchi',
    eraLabel: 'Afsonalar davri · Los Blancos',
    accentHex: '#1E3A8A',
    headlineStat: '53',
    headlineLabel: 'Bir mavsumdagi gol (2011)',
    bio: 'Manchester Uniteddan Real Madridga 83 million funt sterling evaziga oʻtib, futbol tarixidagi eng qimmat transferlardan birini amalga oshirgan portugaliyalik superyulduz.',
    milestones: [
      '2011-yilda Real Madrid tarkibida mavsumni 53 ta gol bilan yakunlab, klub tarixida rekord oʻrnatdi',
      'Ikki xil chempionatda (Angliya va Ispaniya) «Oltin butsa» yutgan birinchi sportchi',
      'Real Madridning barcha davrlardagi eng yaxshi toʻpurari',
      'Portugaliya terma jamoasi sardori va Yevropa chempioni (2016)',
    ],
    metrics: [
      { label: 'Madrid transferi', value: '£83 mln' },
      { label: '2011-yil gollari', value: '53' },
      { label: 'Oltin toʻp', value: '5×' },
      { label: 'UCL kuboklari', value: '5×' },
    ],
  },
  {
    id: 'yamal',
    name: 'Lamine Yamal',
    fullName: 'Lamine Yamal Nasraoui Ebana',
    birthDate: '2007-yil 13-iyul',
    nationality: 'Ispaniya',
    currentClub: 'FC Barcelona',
    jerseyNumber: '19',
    position: 'Oʻng qanot hujumchisi',
    eraLabel: 'Yangi avlod · La Masia',
    accentHex: '#A50044',
    headlineStat: '2×',
    headlineLabel: 'Kopa Trophy (2024, 2025)',
    bio: 'La Masia akademiyasi tarbiyalanuvchisi, 2023–24-yilgi mavsumda Barcelona asosiy jamoasida debyut qilgan va noyob driblingi hamda oʻyin koʻrish qobiliyati bilan jahonning eng sara futbolchilaridan biriga aylangan ispan vunderkindi.',
    milestones: [
      '17 yoshida «Ballon d’Or» mukofotiga nomzod boʻlgan eng yosh futbolchi',
      '2024 va 2025-yillarda dunyoning eng yaxshi yosh oʻyinchisi sifatida Trofi Kopa sohibi',
      'Murabbiy Hansi Flick qoʻl ostida 2024–25 mavsumida ichki trebl (La Liga, Copa del Rey, Supercopa)',
      '18 yoshida 2025-yilgi Ballon d’Orʼda 2-oʻrin va 2025–26 La Liga mavsumining eng yaxshi oʻyinchisi',
    ],
    metrics: [
      { label: 'Debyut mavsumi', value: '2023–24' },
      { label: 'Kopa Trophy', value: '2024, 2025' },
      { label: '2025 Ballon d’Or', value: '2-oʻrin' },
      { label: '2024–25 Sovrinlar', value: 'Trebl' },
    ],
  },
  {
    id: 'mbappe',
    name: 'Kylian Mbappé',
    fullName: 'Kylian Mbappé Lottin',
    birthDate: '1998-yil 20-dekabr',
    nationality: 'Fransiya',
    currentClub: 'Real Madrid FC',
    jerseyNumber: '9',
    position: 'Hujumchi · Fransiya sardori',
    eraLabel: 'Yangi avlod · Madrid & Les Bleus',
    accentHex: '#002395',
    headlineStat: '€180M',
    headlineLabel: 'Tarixiy PSJ transferi',
    bio: 'Oʻz avlodining eng buyuk futbolchilaridan biri, chaqmoqdek tezligi, oʻtkir driblingi va hujumlarni aniq yakunlashi bilan mashhur. Fransiya terma jamoasi sardori, 2024-yil 1-iyuldan Real Madrid hujumchisi.',
    milestones: [
      '2015-yilda 16 yoshida «Monako» safida debyut qilib, Liga 1 chempioni va Golden Boy mukofotini yutdi',
      '2018-yilda €180 mln evaziga PSJga oʻtib, eng qimmat oʻsmir futbolchiga aylandi',
      'PSJ tarkibida 4× Liga 1, 3× Coupe de France yutdi va klub tarixidagi ikkinchi eng yaxshi toʻpurarga aylandi',
      '2024-yil 1-iyulda «Real Madrid» klubiga koʻchib oʻtdi',
    ],
    metrics: [
      { label: 'Madridga oʻtishi', value: '2024.07.01' },
      { label: 'Debyut yoshi', value: '16 yosh' },
      { label: 'PSJ toʻpurari', value: '№2 tarixda' },
      { label: 'Jahon kubogi', value: '2018 chempion' },
    ],
  },
];

export const STADIUM_TOURS: StadiumTourConfig[] = [
  {
    id: 'bernabeu',
    name: 'Estadio Santiago Bernabéu',
    clubOrNation: 'Real Madrid FC',
    city: 'Madrid, Ispaniya',
    opened: '1947-yil 14-dekabr',
    capacity: '85 000 tomoshabin',
    dimensions: '105 × 68 metr gibrid chim',
    architecturalSummary:
      'XXI asr muhandislik moʻjizasi: zanglamaydigan poʻlatdan yasalgan egri lamel fasad, 15 daqiqada yopiladigan harakatlanuvchi tom va yerosti avtomatlashtirilgan maysa saqlash tizimi.',
    primaryColor: '#FFFFFF',
    secondaryColor: '#1E3A8A',
    ribbonText: 'HALA MADRID Y NADA MÁS  ·  ESTADIO SANTIAGO BERNABÉU  ·  1947  ·  85 000  ·  ',
    cameraPresets: [
      { id: 'overview', label: 'Umumiy koʻrinish', position: [68, 46, 74], target: [0, 4, 0] },
      { id: 'pitch', label: 'Markaziy maydon', position: [0, 14, 24], target: [0, 1, 0] },
      { id: 'tribune', label: 'Qirollik tribunasi', position: [-42, 22, 0], target: [8, 2, 0] },
      { id: 'roof', label: 'Tom va Fasad', position: [54, 52, -48], target: [0, 10, 0] },
      { id: 'goal', label: 'Janubiy darvoza', position: [0, 8, -46], target: [0, 2, 10] },
    ],
    hotspots: [
      {
        id: 'pitch-zone',
        title: 'Gibrid Markaziy Maydon',
        zoneLabel: '01 / MAYDON',
        description:
          'Yangi Santyago Bernabéu maydoni maxsus yerosti gidravlik gipogeumga tushiriladigan maysazor panellaridan iborat boʻlib, har doim mukammal chim sifatini saqlaydi.',
        factMetric: '105 × 68 m · 6 ta harakatlanuvchi maysa palubasi',
        position: [0, 2.2, 0],
        cameraPos: [0, 14, 24],
        cameraTarget: [0, 1, 0],
      },
      {
        id: 'facade-zone',
        title: 'Futuristik Poʻlat Fasad',
        zoneLabel: '02 / ARXITEKTURA',
        description:
          'Stadionni oʻrab turuvchi kumushrang egri lamel qoplamasi kunduzi quyosh nurini aks ettiradi, kechasi esa Madrid osmonini bezaydigan proyeksiya ekraniga aylanadi.',
        factMetric: 'Balandligi: 57 m · Poʻlat lamel qoplamasi',
        position: [44, 15, 0],
        cameraPos: [74, 26, 36],
        cameraTarget: [16, 10, 0],
      },
      {
        id: 'roof-zone',
        title: 'Harakatlanuvchi Tom va Skywalk',
        zoneLabel: '03 / TOM TIZIMI',
        description:
          '360 gradusli osma LED tablo halqasi va 15 daqiqada toʻliq yopiluvchi tom tizimi har qanday ob-havoda ideal akustikani taʼminlaydi.',
        factMetric: '15 daqiqada yopiladi · 360° osma LED halqa',
        position: [0, 22, -18],
        cameraPos: [36, 48, -44],
        cameraTarget: [0, 14, 0],
      },
      {
        id: 'vip-zone',
        title: 'Prezident Lojasi va 15 UCL Kubogi',
        zoneLabel: '04 / TRIBUNA',
        description:
          'Gʻarbiy tribunada joylashgan Qirollik lojasi qarshisida Real Madridning 15 ta Chempionlar Ligasi kubogi saqlanuvchi muzey galereyasi joylashgan.',
        factMetric: '85 000 oʻrin · 4 qavatli tik tribuna',
        position: [-34, 12, 0],
        cameraPos: [-20, 22, 34],
        cameraTarget: [-26, 8, 0],
      },
    ],
  },
  {
    id: 'campnou',
    name: 'Spotify Camp Nou',
    clubOrNation: 'FC Barcelona',
    city: 'Barselona, Kataloniya',
    opened: '1957-yil 24-sentabr',
    capacity: '105 000 tomoshabin (rekonstruksiya)',
    dimensions: '105 × 68 metr tabiiy chim',
    architecturalSummary:
      'Yevropadagi eng katta futbol arenasi: Blaugrana ranglaridagi uch yarusli ulkan kosa, Oʻrtayer dengizi iqlimiga mos ochiq kolonnada va yangi tortilgan kabelli tom halqasi.',
    primaryColor: '#004D98',
    secondaryColor: '#A50044',
    ribbonText: 'MÉS QUE UN CLUB  ·  FC BARCELONA  ·  CANT DEL BARÇA  ·  CAMP NOU  ·  ',
    cameraPresets: [
      { id: 'overview', label: 'Umumiy koʻrinish', position: [-68, 46, 72], target: [0, 4, 0] },
      { id: 'pitch', label: 'Markaziy maydon', position: [0, 13, 22], target: [0, 1, 0] },
      { id: 'tribune', label: 'Gol Nord tribunasi', position: [40, 24, 10], target: [-6, 4, 0] },
      { id: 'roof', label: 'Kabelli tom halqasi', position: [-48, 52, -46], target: [0, 12, 0] },
      { id: 'goal', label: 'Darvoza ortidan', position: [0, 9, 46], target: [0, 2, -8] },
    ],
    hotspots: [
      {
        id: 'pitch-zone',
        title: 'Tiki-Taka Chim Maydoni',
        zoneLabel: '01 / MAYDON',
        description:
          'Bu maydonda Johan Cruyff, Ronaldinho, Lionel Messi va bugun Lamine Yamal kabi futbol daholari Kataloniya futbol sanʼatini namoyish etgan.',
        factMetric: '105 × 68 m · Yevropaning eng keng arenasi',
        position: [0, 2.2, 0],
        cameraPos: [0, 13, 22],
        cameraTarget: [0, 1, 0],
      },
      {
        id: 'tribune-zone',
        title: 'Blaugrana Uch Yarusli Kosa',
        zoneLabel: '02 / TRIBUNA',
        description:
          'Koʻk va anorrang oʻrindiqlardan tashkil topgan uch qavatli tribuna "Cant del Barça" madhiyasi yangraganda ulkan mozaikaga aylanadi.',
        factMetric: '105 000 sigʻim · Yevropa №1',
        position: [-34, 12, 0],
        cameraPos: [28, 22, 32],
        cameraTarget: [-24, 8, 0],
      },
      {
        id: 'roof-zone',
        title: 'Ochiq Osma Tom Halqasi',
        zoneLabel: '03 / TOM HALQASI',
        description:
          'Yangi Camp Nou loyihasida quyosh panellari bilan qoplangan kabelli osma tom barcha tomoshabinlarni yomgʻir va quyoshdan himoya qiladi.',
        factMetric: '48 000 m² quyosh energiyali tom',
        position: [0, 21, 18],
        cameraPos: [-38, 46, 44],
        cameraTarget: [0, 12, 0],
      },
    ],
  },
  {
    id: 'stadefrance',
    name: 'Stade de France',
    clubOrNation: 'Fransiya Terma Jamoasi (Les Bleus)',
    city: 'Saint-Denis, Parij',
    opened: '1998-yil 28-yanvar',
    capacity: '81 338 tomoshabin',
    dimensions: '105 × 68 metr + atletika yoʻlagi',
    architecturalSummary:
      'Parij osmonida muallaq turgandek koʻrinuvchi ellipssimon poʻlat tom halqasi: 18 ta ingichka ustundan tortilgan troslar yordamida koʻtarilgan Fransiyaning milliy sport qalʼasi.',
    primaryColor: '#002395',
    secondaryColor: '#ED2939',
    ribbonText: 'ALLEZ LES BLEUS  ·  STADE DE FRANCE  ·  SAINT-DENIS 1998  ·  CHAMPIONS DU MONDE  ·  ',
    cameraPresets: [
      { id: 'overview', label: 'Umumiy koʻrinish', position: [66, 44, -70], target: [0, 4, 0] },
      { id: 'pitch', label: 'Markaziy maydon', position: [0, 14, 24], target: [0, 1, 0] },
      { id: 'tribune', label: 'Tricolore tribunasi', position: [-38, 22, 16], target: [6, 3, 0] },
      { id: 'roof', label: 'Muallaq Ellips Tom', position: [48, 50, 50], target: [0, 14, 0] },
      { id: 'goal', label: 'Shimoliy darvoza', position: [0, 9, -46], target: [0, 2, 10] },
    ],
    hotspots: [
      {
        id: 'pitch-zone',
        title: '1998-yil Final Maydoni',
        zoneLabel: '01 / MAYDON',
        description:
          'Aynan shu maydonda 1998-yil 12-iyulda Fransiya terma jamoasi Braziliyani 3:0 hisobida magʻlub etib, tarixdagi ilk Jahon kubogini boshi uzra koʻtargan.',
        factMetric: '1998 JCh Finali · 2016 Yevro Finali',
        position: [0, 2.2, 0],
        cameraPos: [0, 14, 24],
        cameraTarget: [0, 1, 0],
      },
      {
        id: 'roof-zone',
        title: 'Muallaq Ellips Tom (Halo)',
        zoneLabel: '02 / MUHANDISLIK',
        description:
          '13 000 tonnalik ellips shaklidagi tom maydon markazida hech qanday ustunsiz havoda muallaq turadi va barcha 81 338 oʻrindiqqa toʻsiqsiz koʻrinish beradi.',
        factMetric: '13 000 tonna poʻlat · 18 ta trosli ustun',
        position: [36, 22, 0],
        cameraPos: [56, 42, 46],
        cameraTarget: [0, 14, 0],
      },
      {
        id: 'tribune-zone',
        title: 'Drapeau Tricolore Sektorlari',
        zoneLabel: '03 / TRIBUNA',
        description:
          'Koʻk, oq va qizil ranglarda bezatilgan tribunalar har bir uchrashuvda "La Marseillaise" madhiyasi sadolari ostida jonlanadi.',
        factMetric: '81 338 tomoshabin · 3 qavatli tribuna',
        position: [-34, 12, 0],
        cameraPos: [22, 22, -32],
        cameraTarget: [-24, 8, 0],
      },
    ],
  },
];
