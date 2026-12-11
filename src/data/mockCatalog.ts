import {
  FAQItem,
  PartnerShop,
  TeamMember,
  Testimonial,
} from '../types/florist';

export const HERO_IMAGE_URL = '/src/assets/images/indian_hero_urli_lotus_1796968436252.jpg';
export const FAMILY_MORNING_IMAGE_URL =
  '/src/assets/images/indian_family_morning_flowers_1796969431134.jpg';
export const ARTISAN_PORTRAIT_URL =
  '/src/assets/images/indian_artisan_florist_woman_1796969430626.jpg';

export interface SubscriptionPlanTier {
  id: string;
  name: string;
  durationLabel: string;
  savingsNote: string;
  description: string;
  presetDaysCount: number;
}

export interface ServiceSpaceCategory {
  id: string;
  title: string;
  subtitle: string;
  description: string;
}

export const SERVICE_SPACES: ServiceSpaceCategory[] = [
  {
    id: 'prayer',
    title: 'Home Pooja & Temples',
    subtitle: 'For daily morning prayers',
    description:
      'Fresh mogra buds, golden genda, tulsi leaves, and lotus buds dropped quietly before 7 AM.',
  },
  {
    id: 'corporate',
    title: 'Offices & Studios',
    subtitle: 'For welcoming receptions',
    description:
      'Brass urli blooms and fragrant rajnigandha stems set out before your team walks in.',
  },
  {
    id: 'restaurant',
    title: 'Restaurants & Cafes',
    subtitle: 'For dining tables & doors',
    description:
      'Fresh mango-leaf torans at the entrance and soft blossoms for every table.',
  },
  {
    id: 'bouquet-flora',
    title: 'Living Rooms & Gifts',
    subtitle: 'For everyday joy at home',
    description:
      'Purple vanda orchids, sonchampa, and handmade garlands arranged for days that matter to you.',
  },
];

export const SUBSCRIPTION_TIERS: SubscriptionPlanTier[] = [
  {
    id: 'plan-1m',
    name: '1-Month Bliss',
    durationLabel: '30-Day Trial',
    savingsNote: 'Standard daily price',
    description: 'Try morning deliveries for your pooja room or living table for just one month.',
    presetDaysCount: 8,
  },
  {
    id: 'plan-3m',
    name: '3-Month Serenity',
    durationLabel: 'One Season',
    savingsNote: 'Save 10% on 10+ mornings',
    description: 'A gentle rhythm for homes, cafes, and offices across the season.',
    presetDaysCount: 12,
  },
  {
    id: 'plan-6m',
    name: '6-Month Splendor',
    durationLabel: 'Half Year',
    savingsNote: 'Save 18% on 20+ mornings',
    description: 'Fresh flowers waiting every morning, with extra care on Ekadashi and festivals.',
    presetDaysCount: 20,
  },
  {
    id: 'plan-12m',
    name: '12-Month Opulence',
    durationLabel: 'Full Year',
    savingsNote: 'Save 18% + Brass Urli care',
    description: 'A full year of dependable dawn flowers for busy households, temples, and hotels.',
    presetDaysCount: 26,
  },
  {
    id: 'plan-custom',
    name: 'Personalized',
    durationLabel: 'Pick Your Own Dates',
    savingsNote: 'Mix any flowers & days',
    description: 'Choose different flowers for Fridays, festivals, or quiet weekday mornings.',
    presetDaysCount: 4,
  },
];

export const PARTNER_SHOPS: PartnerShop[] = [
  {
    id: 'shop-indiranagar-atelier',
    name: 'Kaveri Flower House',
    neighborhood: 'Indiranagar, Bengaluru',
    address: '418, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    specialty: 'Brass Urli Bowls, Lotus & Mogra Garlands',
    description:
      'Run by the Rao family since 1998—known across Indiranagar for plump dawn-picked lotuses and fragrant brass urli mixes.',
    hours: 'Daily · 5:30 AM – 4:00 PM',
    mapX: 66,
    mapY: 36,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=100+Feet+Road+Indiranagar+Bengaluru+560038',
    imageUrl: '/src/assets/images/indian_hero_urli_lotus_1796968436252.jpg',
    visualTone: 'plum',
  },
  {
    id: 'shop-sadashivanagar',
    name: 'Mallige & Mandara Florists',
    neighborhood: 'Sadashivanagar, Bengaluru',
    address: '72, Sankey Tank Road, Sadashivanagar, Bengaluru 560080',
    specialty: 'Pooja Dalia Baskets & Madurai Mogra',
    description:
      'A warm neighborhood guild weaving fresh mogra gajras, tulsi bundles, and morning pooja baskets before 6:00 AM.',
    hours: 'Daily · 5:15 AM – 3:30 PM',
    mapX: 28,
    mapY: 26,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Sankey+Tank+Road+Sadashivanagar+Bengaluru+560080',
    imageUrl: '/src/assets/images/indian_pooja_dalia_basket_1796968437047.jpg',
    visualTone: 'lavender',
  },
  {
    id: 'shop-koramangala',
    name: 'Champa & Clay Floral Studio',
    neighborhood: 'Koramangala 4th Block',
    address: '19, 80 Feet Road, Koramangala 4th Block, Bengaluru 560034',
    specialty: 'Rajnigandha, Sonchampa & Purple Orchids',
    description:
      'Crafts calm, sweet-smelling terracotta and brass arrangements for homes, studios, and neighborhood cafes.',
    hours: 'Mon–Sat · 6:00 AM – 5:00 PM',
    mapX: 54,
    mapY: 70,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=80+Feet+Road+Koramangala+Bengaluru+560034',
    imageUrl: '/src/assets/images/indian_rajnigandha_purple_orchids_1796969432299.jpg',
    visualTone: 'rice',
  },
  {
    id: 'shop-jayanagar',
    name: 'Shubha Toran & Haar Guild',
    neighborhood: 'Jayanagar 3rd Block',
    address: '204, 11th Main Road, Jayanagar 3rd Block, Bengaluru 560011',
    specialty: 'Mango-Leaf Door Torans & Temple Haars',
    description:
      'Third-generation flower weavers braiding mango leaves, bright genda marigolds, and rose-mogra haars every morning.',
    hours: 'Daily · 5:00 AM – 4:30 PM',
    mapX: 30,
    mapY: 74,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=11th+Main+Road+Jayanagar+Bengaluru+560011',
    imageUrl: '/src/assets/images/indian_toran_haar_garland_1796968437404.jpg',
    visualTone: 'plum',
  },
  {
    id: 'shop-whitefield',
    name: 'Nandi Morning Growers',
    neighborhood: 'Whitefield Main Road',
    address: '88, ITPL Main Road, Brookefield, Bengaluru 560037',
    specialty: 'Sacred Lotus, Mogra & Office Flora',
    description:
      'Family-run nursery bringing chemical-free lotuses, purple gomphrena, and banana-leaf baskets straight from farm to gate.',
    hours: 'Daily · 5:00 AM – 2:30 PM',
    mapX: 84,
    mapY: 48,
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=ITPL+Main+Road+Whitefield+Bengaluru+560037',
    imageUrl: '/src/assets/images/indian_artisan_florist_woman_1796969430626.jpg',
    visualTone: 'lavender',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-lakshmi',
    name: 'Meera Nair & Lakshmi Amma',
    role: 'Founders & Head Garland Weavers',
    bio: 'Started Phlowers with a simple thought: families shouldn’t have to rush to noisy markets at 6 AM just to find fresh, plastic-free mogra and lotus.',
    initials: 'MN',
    imageUrl: '/src/assets/images/indian_artisan_florist_woman_1796969430626.jpg',
  },
  {
    id: 'team-rohan',
    name: 'Rohan Kulkarni',
    role: 'Morning Routes & Farm Pickups',
    bio: 'Meets flower growers from Devanahalli and Hosur before sunrise so every basket reaches your gate while the morning dew is still cool.',
    initials: 'RK',
  },
  {
    id: 'team-kavita',
    name: 'Kavita Iyer',
    role: 'Neighborhood Shop Coordinator',
    bio: 'Works closely with local family-owned flower stalls to keep weaving traditions thriving with steady monthly household orders.',
    initials: 'KI',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    author: 'Vikram Deshmukh',
    role: 'Architect',
    companyOrCity: 'Indiranagar, Bengaluru',
    quote:
      'Earlier, someone from our studio had to drive out every second morning for flowers. Now our brass urli at the entrance and the rajnigandha vase on the meeting table are always fresh before we unlock the door.',
    scheduleSummary: '16 mornings/month · Office & Entrance Urli',
  },
  {
    id: 'test-2',
    author: 'Priya Subramanian',
    role: 'Restaurant Owner',
    companyOrCity: 'Saffron & Stone Bistro, Koramangala',
    quote:
      'Having a fresh mango-leaf toran every Friday and sweet-smelling champa on our dining tables at 6:30 AM makes the restaurant feel alive before the first guest walks in.',
    scheduleSummary: '24 mornings/month · Doorway Toran & Tables',
  },
  {
    id: 'test-3',
    author: 'Lakshmi Narayanan',
    role: 'Home Subscriber',
    companyOrCity: 'Jayanagar, Bengaluru',
    quote:
      'Ekadashi and Purnima are already marked on the Phlowers calendar, so I never forget to order lotus and tulsi in time. Every morning basket arrives wrapped in banana leaf right outside our verandah.',
    scheduleSummary: '14 mornings/month · Home Pooja & Fridays',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-del-1',
    topic: 'Delivery',
    question: 'How early do the flowers arrive at my gate?',
    answer:
      'You can pick our Early Dawn slot (6:30 AM – 8:00 AM) if you need blooms ready for morning pooja, or the Morning slot (8:00 AM – 10:00 AM) for offices and cafes. Everything comes tucked in cool banana leaf and damp cotton muslin so it stays fresh even if you pick it up an hour later.',
  },
  {
    id: 'faq-del-2',
    topic: 'Delivery',
    question: 'Can I ask for pooja flowers on some days and home bouquets on others?',
    answer:
      'Yes, of course. Each item in your bag has its own multi-month calendar—so you can ask for a Pooja Dalia on Mondays and Ekadashi, a Mango-Leaf Toran on Fridays, and Rajnigandha & Purple Orchids on Sunday mornings across up to 6 months.',
  },
  {
    id: 'faq-ref-1',
    topic: 'Refunds',
    question: 'What if we are out of town and need to skip a morning?',
    answer:
      'Just let us know or pause any date up to 24 hours ahead, and we will move it or credit it right back. If flowers ever arrive tired or bruised, send a quick photo on WhatsApp and we will replace them the next morning or refund that day in full.',
  },
  {
    id: 'faq-ref-2',
    topic: 'Refunds',
    question: 'Do I lose my multi-day savings if I cancel remaining mornings?',
    answer:
      'Never. Any unused future mornings are refunded straight back to your UPI or card, counting only the mornings already delivered.',
  },
  {
    id: 'faq-pay-1',
    topic: 'Payment',
    question: 'How do the monthly plans and savings work?',
    answer:
      'Whether you pick 1-Month Bliss, 3-Month Serenity, 6-Month Splendor, 12-Month Opulence, or your own dates, you only pay for the mornings you choose. Booking 10–19 mornings gives you 10% off, and 20+ mornings gives you 18% off automatically.',
  },
  {
    id: 'faq-pay-2',
    topic: 'Payment',
    question: 'How can I pay for my monthly schedule?',
    answer:
      'We accept UPI (GPay, PhonePe, Paytm, BHIM), RuPay/Visa/Mastercard, NetBanking, and monthly GST invoices for offices and restaurants.',
  },
];
