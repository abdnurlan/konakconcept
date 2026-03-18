export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  categorySlug: string;
  price: number;
  material: string;
  description: string;
  image: string;
  dimensions?: string;
  colors?: string[];
  mood: string;
  note: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  productCount: number;
  eyebrow: string;
  ambience: string;
  floatingImage: string;
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export interface CraftPillar {
  title: string;
  eyebrow: string;
  description: string;
  metric: string;
}

export interface InspirationFrame {
  title: string;
  caption: string;
  image: string;
  alt: string;
  depth: number;
}

export const categories: Category[] = [
  {
    id: '1',
    name: 'Yumşaq mebel',
    slug: 'yumsaq-mebel',
    description: 'Sakit, dəvətkar və dərin rahatlıq hissi yaradan salon kompozisiyaları.',
    image: '/images/category-soft.png',
    productCount: 24,
    eyebrow: 'Salon atmosferi',
    ambience: 'İşığı yumşaldan formalar və uzun axşamlar üçün səssiz komfort.',
    floatingImage: '/images/product-sofa.png',
  },
  {
    id: '2',
    name: 'Stol və stullar',
    slug: 'stol-stul',
    description: 'Qonaqpərvər süfrələr və redaktə olunmuş yemək zonaları üçün sərt xətlər.',
    image: '/images/category-tables.png',
    productCount: 18,
    eyebrow: 'Yemək ritmi',
    ambience: 'Təbii ağacın zərifliyi ilə hər görüşü mərasimə çevirən siluetlər.',
    floatingImage: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200&q=80',
  },
  {
    id: '3',
    name: 'Dolablar',
    slug: 'dolablar',
    description: 'Arxitektura kimi görünən saxlama həlləri və təmiz səth ritmi.',
    image: '/images/category-wardrobes.png',
    productCount: 15,
    eyebrow: 'Məkan intizamı',
    ambience: 'Vizual sükutu qoruyan, həcmi yığan və işığı balanslaşdıran həllər.',
    floatingImage: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=1200&q=80',
  },
  {
    id: '4',
    name: 'Çarpayılar',
    slug: 'carpayilar',
    description: 'Gecə işığını udan yumşaq başlıqlar və hotel səviyyəli istirahət.',
    image: '/images/category-beds.png',
    productCount: 12,
    eyebrow: 'Yuxu ssenarisi',
    ambience: 'Yataq otağını dinclik ritualına çevirən yumşaq teksturalar.',
    floatingImage: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80',
  },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Artemis divan',
    slug: 'artemis-divan',
    category: 'Yumşaq mebel',
    categorySlug: 'yumsaq-mebel',
    price: 2490,
    material: 'Premium parça, qoz ağacı',
    description:
      'Artemis divan ağır görünmədən möhkəm hiss etdirir. Dərin oturuş, yumşaq radiuslar və təmiz tikiş ritmi ilə sakit lüks atmosfer yaradır.',
    image: '/images/product-sofa.png',
    dimensions: '220 x 95 x 82 sm',
    colors: ['Bej', 'Krem', 'İsti boz'],
    mood: 'Axşam işığında sakit salon',
    note: 'Kurasiya olunan əsas parça teksturası',
  },
  {
    id: '2',
    name: 'Nora kreslo',
    slug: 'nora-kreslo',
    category: 'Yumşaq mebel',
    categorySlug: 'yumsaq-mebel',
    price: 890,
    material: 'Yumşaq bukle, metal baza',
    description:
      'Nora kreslo minimal siluetlə maksimal rahatlıq verir. Oxu küncünə və salonun fokus nöqtəsinə asanlıqla çevrilir.',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200&q=80',
    dimensions: '78 x 82 x 90 sm',
    colors: ['Taupe', 'Zeytun', 'Krem'],
    mood: 'Oxu küncü üçün yumşaq fokus',
    note: 'Tək mebel olaraq da məkanı tamamlayır',
  },
  {
    id: '3',
    name: 'Atlas yemək masası',
    slug: 'atlas-yemek-masasi',
    category: 'Stol və stullar',
    categorySlug: 'stol-stul',
    price: 1890,
    material: 'Massiv qoz ağacı',
    description:
      'Atlas masa təbii damarlı səthi ilə heykəltəraşlıq hissi yaradır. Zərif profili onu həm gündəlik, həm də xüsusi axşamlar üçün uyğun edir.',
    image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=1200&q=80',
    dimensions: '200 x 100 x 76 sm',
    colors: ['Qoz', 'Tünd palıd'],
    mood: 'Süfrədə sakit arxitektura',
    note: 'Yaşlandıqca xarakter qazanan massiv material',
  },
  {
    id: '4',
    name: 'Luna çarpayı',
    slug: 'luna-carpayi',
    category: 'Çarpayılar',
    categorySlug: 'carpayilar',
    price: 3290,
    material: 'Kətan, qoz çərçivə',
    description:
      'Luna çarpayı yüksək başlıq və yumşaq konturlarla yataq otağını boutique-hotel estetikasına yaxınlaşdırır.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80',
    dimensions: '180 x 200 x 110 sm',
    colors: ['Bej kətan', 'Açıq boz'],
    mood: 'Yuxu üçün hotel səviyyəli sakitlik',
    note: 'Yataq otağında işıq və həcmi yumşaldır',
  },
  {
    id: '5',
    name: 'Vega TV stend',
    slug: 'vega-tv-stend',
    category: 'Dolablar',
    categorySlug: 'dolablar',
    price: 1290,
    material: 'Qoz ağacı, metal detallar',
    description:
      'Vega təmiz xətlər və sakit səthlə salonu toparlayır. Açıq və qapalı bölmələrin balansı texnikanı vizual olaraq gizlədir.',
    image: 'https://images.unsplash.com/photo-1588854337236-6889d631faa8?w=1200&q=80',
    dimensions: '180 x 45 x 55 sm',
    colors: ['Qoz', 'Antrasit'],
    mood: 'Səliqəli və arxitektura yönümlü salon',
    note: 'Aşağı profil məkanın nəfəsini açıq saxlayır',
  },
  {
    id: '6',
    name: 'Elara jurnal masası',
    slug: 'elara-jurnal-masasi',
    category: 'Stol və stullar',
    categorySlug: 'stol-stul',
    price: 690,
    material: 'Massiv qoz ağacı, şüşə',
    description:
      'Elara jurnal masası şəffaflıq və ağac toxumasını bir araya gətirir. Salon daxilində yüngül, lakin premium bir qat yaradır.',
    image: 'https://images.unsplash.com/photo-1532372576444-dda954194ad0?w=1200&q=80',
    dimensions: '120 x 60 x 42 sm',
    colors: ['Qoz', 'Açıq meşə'],
    mood: 'Gün işığında parlayan yüngül akcent',
    note: 'Şüşə üst qat işıq oyununu artırır',
  },
];

export const heroMetrics = [
  { value: '32+', label: 'kurasiya olunan model' },
  { value: '08', label: 'fərqli məkan ssenarisi' },
  { value: '2 il', label: 'zəmanət və servis qayğısı' },
];

export const philosophyPillars: PhilosophyPillar[] = [
  {
    index: '01',
    title: 'Məkan dramaturgiyası',
    description:
      'Hər kolleksiya boş otağı doldurmaq üçün deyil, otağın emosional ritmini qurmaq üçün seçilir.',
  },
  {
    index: '02',
    title: 'Sakit lüks dili',
    description:
      'Parlaqlıq yerinə tekstura, gur səs yerinə dərinlik. Konak üçün lüks hissdir, nümayiş yox.',
  },
  {
    index: '03',
    title: 'İşıqla işləyən formalar',
    description:
      'Konturlar gün işığında yumşalır, axşamda kölgə ilə dərinləşir. Məhsullar gün boyu fərqli ovqat yaradır.',
  },
];

export const craftsmanshipPillars: CraftPillar[] = [
  {
    eyebrow: 'Material seçimi',
    title: 'Təbii teksturalar, uzunömürlü səthlər',
    description:
      'Qoz ağacı, yumşaq kətan və toxunulası səthlər məkanı zamanla daha da dərinləşdirən xarakter yaradır.',
    metric: 'Qoz, kül, kətan, bukle',
  },
  {
    eyebrow: 'Dəqiq işləmə',
    title: 'Sakit tikiş, gizli texniki həllər',
    description:
      'Gözə görünən hər detal qədər görünməyən konstruksiya da komfortu və dayanıqlılığı formalaşdırır.',
    metric: 'Əllə yoxlanan son mərhələ',
  },
  {
    eyebrow: 'Məkan uyğunluğu',
    title: 'Kurasiya olunan ölçü və kompozisiya',
    description:
      'Hər məhsul təkbaşına gözəl görünməkdən çox, salon və otaq kompozisiyasına necə daxil olduğuna görə seçilir.',
    metric: 'Kiçik mənzildən villaya qədər',
  },
];

export const inspirationFrames: InspirationFrame[] = [
  {
    title: 'Səhər işığında yüngül salon',
    caption: 'Yumşaq kölgələr, təmiz səthlər və nəfəs alan kompozisiya.',
    image: '/images/hero.png',
    alt: 'Səhər işığında premium interyer',
    depth: 18,
  },
  {
    title: 'Yataq otağında hotel sakitliyi',
    caption: 'Yuxunu ritm kimi düşünən yumşaq tekstura qatları.',
    image: '/images/category-beds.png',
    alt: 'Çarpayı kolleksiyası üçün yataq otağı',
    depth: 12,
  },
  {
    title: 'Makro tekstura',
    caption: 'Parça, ağac və işığın yaxın planda yaratdığı dəbdəbə.',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=1200&q=80',
    alt: 'Premium tekstura makro görüntüsü',
    depth: 20,
  },
  {
    title: 'Süfrə ətrafında arxitektura',
    caption: 'Yemək masasının məkanı necə yönləndirdiyini hiss etdirən kompozisiya.',
    image: '/images/category-tables.png',
    alt: 'Müasir yemək otağı',
    depth: 10,
  },
];

export const brandPhrases = {
  hero: 'Məkanla danışan lüks.',
  heroSub:
    'Konak Concept üçün mebel məhsul deyil, işıq, tekstura və sakitliklə qurulan interyer təcrübəsidir.',
  cta: 'Kolleksiyanı izləyin',
  secondaryCta: 'Showroom görüşü',
  categories: 'Kolleksiyalar deyil, atmosfer ssenariləri',
  categoriesSub:
    'Hər bölmə fərqli otaq hissi yaradır: salon, süfrə, yuxu və səliqə. Desktop, tablet və mobil üçün ayrıca ritm qurulub.',
  featured: 'Seçilmiş kompozisiyalar',
  featuredSub:
    'Kurasiya olunmuş mebel kompozisiyaları şüşə kimi yüngül kartlar və dərin işıq qatları ilə təqdim olunur.',
  philosophy: 'Sakit dəbdəbə, məkan miqyasında.',
  philosophySub:
    'Konak evi doldurmur. Otağın tonunu, axışını və nəfəsini tənzimləyir.',
  craftsmanship: 'Material, işıq və toxunuş balansı',
  craftsmanshipSub:
    'Təbii səthlər, dəqiq tikiş ritmi və arxitektura yönümlü proporsiyalar premium hissi səssiz şəkildə qurur.',
  inspiration: 'İnteryer ilhamı',
  inspirationSub:
    'Məkan öz hekayəsini işıq, səth və boşluq vasitəsilə danışır. Biz həmin hekayəyə sakit, dəqiq bir ritm əlavə edirik.',
  quote:
    'Evin dəyəri yalnız içindəki əşyalarla deyil, onun necə hiss etdirməsi ilə ölçülür.',
  showroom: 'Showroom təcrübəsi',
  showroomSub:
    'Bakıda canlı olaraq teksturanı hiss edin, ölçünü görün və məkanınız üçün uyğun kompozisiyanı birlikdə quraq.',
  showroomAddress: 'Bakı şəhəri, Nəsimi rayonu, premium interyer studiyası',
  footer: 'Məkanla danışan mebel, səssiz lüks və kurasiya olunan rahatlıq.',
};
