import { Dish, Chef, Review, GalleryItem } from './types';

export const categories = [
  { id: 'all', name: 'Barchasi' },
  { id: 'milliy', name: 'Milliy Taomlar' },
  { id: 'pitsa', name: 'Pitsa' },
  { id: 'burger-lavash', name: 'Burger & Lavash' },
  { id: 'salatlar', name: 'Salatlar' },
  { id: 'shirinliklar', name: 'Shirinliklar' },
  { id: 'ichimliklar', name: 'Ichimliklar' }
];

export const dishes: Dish[] = [
  {
    id: 'd1',
    name: 'Koreyscha qovurilgan lagʻmon (Japchae)',
    description: 'Sabzavotlar, kunjut va maxsus sous bilan qovurilgan yumshoq lagʻmon.',
    price: '95 000 UZS',
    rating: 4.9,
    category: 'milliy',
    image: 'https://images.unsplash.com/photo-1626804475315-9644b37a2fe4?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    tags: ['Xit', 'Anʼanaviy', 'Shoxona']
  },
  {
    id: 'd2',
    name: 'Shashlik assortisi va fri kartoshkasi',
    description: 'Cho‘g‘da pishirilgan xushbo‘y go‘shtli shashliklar, oltinrang fri kartoshkasi, yangi pomidor va piyoz bilan tortiladi',
    price: '145 000 UZS',
    rating: 4.8,
    category: 'milliy',
    image: 'https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    tags: ['Premium', 'Toʻyimli']
  },
  {
    id: 'd3',
    name: 'Xitoycha Dim Sum (Bugʻda pishgan manti)',
    description: 'Bug‘da pishirilgan yumshoq xamir ichida sersuv mol go‘shti va xushbo‘y ziravorlar bilan to‘ldirilgan manti to‘plami.',
    price: '72 000 UZS',
    rating: 4.7,
    category: 'milliy',
    image: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800',
    isFeatured: false,
    tags: ['Xit']
  },
  {
    id: 'd4',
    name: 'Klassik Italiya pitsasi',
    description: 'Yupqa xamir, boy mazali pomidor sousi, eritilgan motsarella pishlog‘i va yangi ko‘katlar bilan tayyorlangan.',
    price: '125 000 UZS',
    rating: 4.9,
    category: 'pitsa',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    tags: ['Truffle', 'Italiya']
  },
  {
    id: 'd5',
    name: 'Motsarella Margerita',
    description: 'Yangi uzilgan pomidorlar, San Marzano sousi, yangi motsarella va rayhon barglari bilan klassik pitsa.',
    price: '85 000 UZS',
    rating: 4.6,
    category: 'pitsa',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&q=80&w=800',
    isFeatured: false,
    tags: ['Vegetarian', 'Klassik']
  },
  {
    id: 'd6',
    name: 'Ikki qavatli Wagyu burgeri',
    description: 'Yumshoq bulochka orasida ikkita sersuv Wagyu mol go‘shtidan tayyorlangan kotlet, eritilgan pishloq, yangi sabzavotlar va maxsus sous.',
    price: '110 000 UZS',
    rating: 4.9,
    category: 'burger-lavash',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    tags: ['Gourmet', 'Wagyu']
  },
  {
    id: 'd7',
    name: 'Lazzat Shoxona Lavashi',
    description: 'Koʻmirda pishirilgan mol goʻshti lahm qismi, pishloq, yangi bodring, pomidor va oʻzimizning maxsus sarmsoqli sous.',
    price: '48 000 UZS',
    rating: 4.8,
    category: 'burger-lavash',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZ30Bs4IbGeJ1LKN1vlKuBypRZKpGObXX7Sz5WfOLBfLSbXtKAFP3KJlo&s=10',
    isFeatured: false,
    tags: ['Tezkor', 'Xalqona']
  },
  {
    id: 'd8',
    name: 'Vitaminli sabzavotlar salati',
    description: 'Yangi ismaloq, qizil karam, sabzi, bodring, turp va boshqa yangi uzilgan sabzavotlardan tayyorlangan sog‘lom salat.',
    price: '38 000 UZS',
    rating: 4.7,
    category: 'salatlar',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800',
    isFeatured: false,
    tags: ['Sogʻlom', 'Kam-kaloriyali']
  },
  {
    id: 'd9',
    name: 'Parxezli salat',
    description: 'Yangi ismaloq barglari, qizil karam, sabzi, bodring, turp va boshqa yangi uzilgan sabzavotlardan tayyorlangan yengil va sog‘lom salat.',
    price: '49 000 UZS',
    rating: 4.8,
    category: 'salatlar',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    tags: ['Elegant', 'Shirin-nordon']
  },
  {
    id: 'd10',
    name: 'Asalli blinchik (kreplar)',
    description: 'Yupqa va mayin blinchiklar, yangi uzilgan apelsin bo‘laklari va shirin asal bilan dasturxonga tortiladi. (Rasmdagi shirinlik paxlava emas, blinchik ko‘rinishida).',
    price: '55 000 UZS',
    rating: 4.9,
    category: 'shirinliklar',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    tags: ['Mashhur', 'Asalli']
  },
  {
    id: 'd11',
    name: 'Royal Shokoladli Fondan',
    description: 'Issiq Belgiya shokoladi oqib chiquvchi keks, yonida Madagaskar vanilidan tayyorlangan muzqaymoq bilan birga.',
    price: '58 000 UZS',
    rating: 4.8,
    category: 'shirinliklar',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800',
    isFeatured: false,
    tags: ['Shokoladli']
  },
  {
    id: 'd13',
    name: 'Zaʼfaronli Sulton Choyi',
    description: 'Eron zaʼfaroni, zanjabil, limon, yangi yalpiz va togʻ asali qoʻshib damlangan tetiklashtiruvchi shoxona choy.',
    price: '28 000 UZS',
    rating: 4.9,
    category: 'ichimliklar',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800',
    isFeatured: true,
    tags: ['Tetiklarcha', 'Sogʻlom']
  }
];

export const chefs: Chef[] = [
  {
    id: 'c1',
    name: 'Julien Moreau',
    position: 'Bosh Shef-Oshpaz',
    experience: '18 Yillik Tajriba',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&q=80&w=800',
    description: 'Fransiya va Turkiyaning Mishel yulduzli restoranlarida malaka oshirgan. Milliy va zamonaviy taomlarni uygʻunlashtirish ustasi.',
    specialty: 'Gurme Milliy Taomlar va Goʻshtli Delikateslar'
  },
  {
    id: 'c2',
    name: 'Luca Santoro',
    position: 'Katta Milliy Taomlar Ustasi',
    experience: '15 Yillik Tajriba',
    image: 'https://production.elevify-cdn.com/images/2026-05/b315f49f-f370-4e3f-876e-d3ed77056683.jpg',
    description: 'Avloddan-avlodga oʻtib kelayotgan oshpazlik sulolasining vakili. Bizning mashhur shoxona palovimiz va tandir taomlarining ijodkori.',
    specialty: 'Oʻchoq va Tandir Taomlari'
  },
  {
    id: 'c3',
    name: 'Maya Chen',
    position: 'Bosh Shokoladye va Qandolatchi',
    experience: '10 Yillik Tajriba',
    image: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?auto=format&fit=crop&q=80&w=800',
    description: 'Vena va Parijda shirinliklar tayyorlash sanʼatini oʻrgangan. Bizning nafis va betakror desertlarimiz muallifi.',
    specialty: 'Yevropa va Sharq Shoxona Shirinliklari'
  }
];

export const reviews: Review[] = [
  {
    id: 'r1',
    name: 'Diyorbek Karimov',
    role: 'Tadbirkor',
    comment: 'Lazzat restoranida oʻtkazgan oqshomimiz unutilmas boʻldi. Shoxona palovning taʼmi shunchaki mukammal, goʻshti ogʻizda eriydi. Muhit va xizmat darajasi xalqaro standartlarga toʻliq javob beradi. Albatta yana kelamiz!',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    date: '2026-06-15'
  },
  {
    id: 'r2',
    name: 'Madina Ahrorova',
    role: 'Food Blogger',
    comment: 'Toshkentdagi eng shinam va goʻzal restoranlardan biri! Oltin Truffle pitsasini tatib koʻrdim – shunchaki moʻjiza! Har bir burchagi suratga tushish uchun ideal. Professional xizmat uchun tashakkur.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
    date: '2026-06-28'
  },
  {
    id: 'r3',
    name: 'Jasur Halimov',
    role: 'Moliyaviy Maslahatchi',
    comment: 'Hamkorlar bilan biznes tushlik uchun joy qidirayotgan edik va Lazzatni tanladik. Barcha mehmonlar hayratda qolishdi. Stol band qilish tizimi juda qulay ishladi. Xodimlar juda xushmuomala.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    date: '2026-06-30'
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Hashamatli Ichki Muhit',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g2',
    title: 'Koreyscha qovurilgan lagʻmon',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1626804475315-9644b37a2fe4?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g3',
    title: 'VIP Mehmonlar uchun Zal',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g4',
    title: 'Olovli Oshpazlik Shousi',
    category: 'service',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g5',
    title: 'Nafis Stol Bezatilishi',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'g6',
    title: 'Tandirda Pishirilgan Maxsus Goʻsht',
    category: 'food',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800'
  }
];
