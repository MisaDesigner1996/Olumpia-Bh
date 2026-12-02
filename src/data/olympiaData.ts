export type Department = 'Men' | 'Women' | 'Kids' | 'Fitness Equipment';
export type ProductType = 'Footwear' | 'Apparel' | 'Accessories' | 'Equipment';

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  department: Department;
  productType: ProductType;
  subCategory: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  isNewArrival?: boolean;
  isSpecialOffer?: boolean;
  image: string;
  sizes: string[];
  description: string;
  originalUrl: string;
}

export interface MegaMenuGroup {
  heading: string;
  items: string[];
}

export interface NavDepartment {
  label: string;
  department: Department | 'Offers';
  groups: MegaMenuGroup[];
}

export const EDITORIAL_ASSETS = {
  heroSeasonSale: '/src/assets/images/hero_season_sale_1796213760623.jpg',
  womenTraining: '/src/assets/images/editorial_women_training_1796213760776.jpg',
  menRunning: '/src/assets/images/editorial_men_running_1796213762966.jpg',
  kidsActive: '/src/assets/images/editorial_kids_active_1796213762918.jpg',
  highlightedOffers: '/src/assets/images/editorial_highlighted_offers_1796213763486.jpg',
  fitnessStudio: '/src/assets/images/editorial_fitness_studio_1796213764059.jpg',
};

export const OLYMPIA_ASSETS = {
  logo: '/assets/olympia/logo.png',
  adidasGif: '/assets/olympia/adidas.gif',
  adidasWhite: '/assets/olympia/adidas-white.png',
  appStore: '/assets/olympia/appstore.png',
  googlePlay: '/assets/olympia/gplay.png',
  paymentOption: '/assets/olympia/payment-option.png',
  saleBanner: '/assets/olympia/products/banners_adidasoutlet_Banners_v3-930x600.png',
  adidasMenBanner: '/assets/olympia/products/banners_adidasoutlet_Men_compressed-660x450.jpg',
  adidasWomenBanner: '/assets/olympia/products/banners_adidasoutlet_Women_compressed-660x450.jpg',
  adidasKidsBanner: '/assets/olympia/products/banners_adidasoutlet_Kids-660x450.jpg',
  adidasOffersBanner: '/assets/olympia/products/banners_adidasoutlet_Offers-660x450.png',
};

export const ANNOUNCEMENT_TEXT = 'Free delivery around Bahrain on all orders over BD 50!';

export const NAV_DEPARTMENTS: NavDepartment[] = [
  {
    label: 'Men',
    department: 'Men',
    groups: [
      {
        heading: 'Footwear',
        items: [
          'Running',
          'Training',
          'Football',
          'Tennis',
          'Basketball',
          'Sandals & Flip Flops',
          'Casual/Fashion',
          'Outdoor',
          'Swimming',
          'View All',
        ],
      },
      {
        heading: 'Apparel',
        items: [
          'Tops and T-shirts',
          'Pants & Shorts',
          'Tights',
          'Hoodies & Sweatshirts',
          'Jackets',
          'Tracksuits',
          'Swimwear',
          'Underwear',
          'View All',
        ],
      },
      {
        heading: 'Accessories',
        items: [
          'Caps & Headwear',
          'Bags & Backpacks',
          'Socks',
          'Gloves',
          'Goggles',
          'Bottles',
          'Others',
          'View All',
        ],
      },
    ],
  },
  {
    label: 'Women',
    department: 'Women',
    groups: [
      {
        heading: 'Footwear',
        items: [
          'Running',
          'Training',
          'Tennis',
          'Sandals & Flip Flops',
          'Casual/Fashion',
          'Outdoor',
          'Swimming',
          'View All',
        ],
      },
      {
        heading: 'Apparel',
        items: [
          'Tops & T-shirts',
          'Dress',
          'Pants & Shorts',
          'Tights',
          'Skirts',
          'Bras',
          'Hoodies & Sweatshirts',
          'Jackets',
          'Tracksuits',
          'Swimwear',
          'Underwear',
          'View All',
        ],
      },
      {
        heading: 'Accessories',
        items: [
          'Caps & Headwear',
          'Bags & Backpacks',
          'Socks',
          'Gloves',
          'Goggles',
          'Bottles',
          'Others',
          'View All',
        ],
      },
    ],
  },
  {
    label: 'Kids',
    department: 'Kids',
    groups: [
      {
        heading: 'Footwear',
        items: [
          'Running',
          'Training',
          'Football',
          'Basketball',
          'Tennis',
          'Sandals & Flip Flops',
          'Casual/Fashion',
          'Outdoor',
          'Swimming',
          'View All',
        ],
      },
      {
        heading: 'Apparel',
        items: [
          'Tops & T-shirts',
          'Tops & Bottoms',
          'Pants & Shorts',
          'Tights',
          'Dress',
          'Bras',
          'Hoodies & Sweatshirts',
          'Jackets',
          'Tracksuits',
          'Swimwear',
          'View All',
        ],
      },
      {
        heading: 'Accessories',
        items: ['Caps & Headwear', 'Bags & Backpacks', 'Socks', 'View All'],
      },
      {
        heading: 'Infants',
        items: ['Footwear', 'Tops & Bottoms', 'Tops & T-shirts', 'Pants & Shorts', 'View All Infant\'s'],
      },
    ],
  },
  {
    label: 'Fitness Equipment',
    department: 'Fitness Equipment',
    groups: [
      {
        heading: 'Accessories Fitness',
        items: [
          'Balls',
          'Gloves & Belts',
          'Handles & Bars',
          'Resistance Bands & Tubes',
          'Straps & Supports',
          'Weighted Items',
          'Steps',
          'Boxing',
          'Martial Arts',
          'Basketball Hoops & Accessories',
          'Yoga',
          'Massage Chair',
        ],
      },
      {
        heading: 'Cardio Machines',
        items: ['Bikes', 'Climbers', 'Rowers', 'Steppers', 'Treadmills'],
      },
      {
        heading: 'Free Weights',
        items: ['Bars', 'Benches', 'Dumbbells', 'Kettlebells', 'Plates', 'Barbells'],
      },
      {
        heading: 'Stations',
        items: [
          'Home Gym',
          'Plate Loaded Machines',
          'Power Racks',
          'Racks, Storage & stands',
          'Smith Machines',
        ],
      },
      {
        heading: 'Tables',
        items: ['Pool', 'Accessories', 'Lamps', 'Cue Sticks', 'Table Tennis'],
      },
    ],
  },
  {
    label: 'Offers',
    department: 'Offers',
    groups: [
      {
        heading: 'Highlighted Offers',
        items: ['Footwear', 'Apparel', 'Accessories', 'View All Offers'],
      },
    ],
  },
];

export const PRODUCTS: Product[] = [
  // New Arrivals (6 exact items from olympiasports.bh)
  {
    id: 'IG3531',
    sku: 'IG3531',
    name: 'RUN 80S SHOES',
    brand: 'adidas',
    department: 'Men',
    productType: 'Footwear',
    subCategory: 'Running',
    price: 14.9,
    originalPrice: 36.5,
    discountPercent: 59,
    isNewArrival: true,
    image: '/assets/olympia/products/IG3531_1-318x318.jpg',
    sizes: ['UK 7', 'UK 8', 'UK 8.5', 'UK 9', 'UK 10', 'UK 11'],
    description:
      'Retro-inspired adidas running sneakers featuring cushioned midsole comfort and classic everyday traction.',
    originalUrl: 'https://www.olympiasports.bh/IG3531-ADIDAS-RUN-80S-SHOES',
  },
  {
    id: 'IW5338',
    sku: 'IW5338',
    name: 'TLRD IMPACT LUXE HIGH-SUPPORT ZIP BRA',
    brand: 'adidas',
    department: 'Women',
    productType: 'Apparel',
    subCategory: 'Bras',
    price: 13.9,
    originalPrice: 34.9,
    discountPercent: 60,
    isNewArrival: true,
    image: '/assets/olympia/products/IW5338_1-318x318.jpg',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description:
      'High-support front-zip training bra engineered for high-impact sessions with breathable moisture-wicking fabric.',
    originalUrl: 'https://www.olympiasports.bh/IW5338-ADIDAS-TLRD-IMPACT-LUXE-HIGH-SUPPORT-ZIP-BRA',
  },
  {
    id: 'IK5020',
    sku: 'IK5020',
    name: 'OWN THE RUN 3-STRIPES TEE',
    brand: 'adidas',
    department: 'Women',
    productType: 'Apparel',
    subCategory: 'Tops & T-shirts',
    price: 9.5,
    originalPrice: 21.9,
    discountPercent: 57,
    isNewArrival: true,
    image: '/assets/olympia/products/IK5020_1-318x318.jpg',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Lightweight women\'s running tee with signature 3-Stripes detailing and breathable AEROREADY comfort.',
    originalUrl: 'https://www.olympiasports.bh/IK5020-ADIDAS-OWN-THE-RUN-3-STRIPES-TEE',
  },
  {
    id: 'IK4990',
    sku: 'IK4990',
    name: 'OWN THE RUN 3-STRIPES TEE',
    brand: 'adidas',
    department: 'Men',
    productType: 'Apparel',
    subCategory: 'Tops and T-shirts',
    price: 9.5,
    originalPrice: 21.9,
    discountPercent: 57,
    isNewArrival: true,
    image: '/assets/olympia/products/IK4990_1-318x318.jpg',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description:
      'Men\'s performance running t-shirt featuring moisture-absorbing AEROREADY knit and reflective details.',
    originalUrl: 'https://www.olympiasports.bh/IK4990-ADIDAS-OWN-THE-RUN-3-STRIPES-TEE',
  },
  {
    id: 'JI4959',
    sku: 'JI4959',
    name: 'LITE RACER 4.0 SHOES',
    brand: 'adidas',
    department: 'Women',
    productType: 'Footwear',
    subCategory: 'Running',
    price: 12.95,
    originalPrice: 25.9,
    discountPercent: 50,
    isNewArrival: true,
    image: '/assets/olympia/products/JI4959_1-318x318.jpg',
    sizes: ['UK 4', 'UK 5', 'UK 5.5', 'UK 6', 'UK 7'],
    description:
      'Featherweight Cloudfoam cushioned running shoes built for effortless stride and all-day athletic wear.',
    originalUrl: 'https://www.olympiasports.bh/JI4959-ADIDAS-LITE-RACER-4.0-SHOES',
  },
  {
    id: 'ID3018',
    sku: 'ID3018',
    name: 'SWIFT RUN 23 SHOES',
    brand: 'adidas',
    department: 'Men',
    productType: 'Footwear',
    subCategory: 'Running',
    price: 14.5,
    originalPrice: 49.9,
    discountPercent: 71,
    isNewArrival: true,
    image: '/assets/olympia/products/ID3018_1-318x318.jpg',
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 10.5'],
    description:
      'Sleek sock-like knit upper paired with Bounce midsole cushioning for responsive street-to-track comfort.',
    originalUrl: 'https://www.olympiasports.bh/ID3018-ADIDAS-SWIFT-RUN-23-SHOES',
  },

  // Special Offers (12 exact items from olympiasports.bh)
  {
    id: 'HK9683',
    sku: 'HK9683',
    name: '3 STRIPES LEGGINGS',
    brand: 'adidas',
    department: 'Women',
    productType: 'Apparel',
    subCategory: 'Tights',
    price: 7.5,
    originalPrice: 17.7,
    discountPercent: 58,
    isSpecialOffer: true,
    image: '/assets/olympia/products/HK9683_HK9683-1-318x318.jpg',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'High-rise training leggings finished with iconic adidas 3-Stripes along the side seams.',
    originalUrl: 'https://www.olympiasports.bh/HK9683-ADIDAS-3-STRIPES-LEGGINGS',
  },
  {
    id: 'HL2010',
    sku: 'HL2010',
    name: '3 STRIPES LEGGINGS',
    brand: 'adidas',
    department: 'Women',
    productType: 'Apparel',
    subCategory: 'Tights',
    price: 7.5,
    originalPrice: 16.9,
    discountPercent: 56,
    isSpecialOffer: true,
    image: '/assets/olympia/products/HL2010_HL2010-1-318x318.jpg',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Supportive stretch training tights designed for studio, gym, and daily athletic movement.',
    originalUrl: 'https://www.olympiasports.bh/HL2010-ADIDAS-3-STRIPES-LEGGINGS',
  },
  {
    id: 'GL0723',
    sku: 'GL0723',
    name: '3 STRIPES LEGGINGS',
    brand: 'adidas',
    department: 'Women',
    productType: 'Apparel',
    subCategory: 'Tights',
    price: 4.9,
    originalPrice: 16.9,
    discountPercent: 71,
    isSpecialOffer: true,
    image: '/assets/olympia/products/GL0723_GL0723-1-318x318.jpg',
    sizes: ['XS', 'S', 'M', 'L'],
    description:
      'Classic cotton-stretch 3-Stripes leggings tailored for comfortable training and everyday layering.',
    originalUrl: 'https://www.olympiasports.bh/GL0723-ADIDAS-3-STRIPES-LEGGINGS',
  },
  {
    id: 'DV2878',
    sku: 'DV2878',
    name: '3-STRIPE LEGGINGS',
    brand: 'adidas',
    department: 'Kids',
    productType: 'Apparel',
    subCategory: 'Tights',
    price: 6.9,
    originalPrice: 14.85,
    discountPercent: 54,
    isSpecialOffer: true,
    image: '/assets/olympia/products/DV2878_DV2878_1-318x318.jpg',
    sizes: ['7-8Y', '9-10Y', '11-12Y', '13-14Y'],
    description:
      'Junior adidas Originals 3-Stripe leggings crafted from soft stretch jersey for active everyday comfort.',
    originalUrl: 'https://www.olympiasports.bh/DV2878-3-STRIPE-LEGGINGS',
  },
  {
    id: 'FM2146',
    sku: 'FM2146',
    name: '3-STRIPES 8-INCH SHORTS',
    brand: 'adidas',
    department: 'Men',
    productType: 'Apparel',
    subCategory: 'Pants & Shorts',
    price: 5.5,
    originalPrice: 18.5,
    discountPercent: 70,
    isSpecialOffer: true,
    image: '/assets/olympia/products/FM2146_FM2146-1-318x318.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      '8-inch men\'s training shorts built with breathable woven fabric and secure zip pockets.',
    originalUrl: 'https://www.olympiasports.bh/FM2146-ADIDAS-3-STRIPES-8-INCH-SHORTS',
  },
  {
    id: 'FM2107',
    sku: 'FM2107',
    name: '3-STRIPES 9-INCH SHORTS',
    brand: 'adidas',
    department: 'Men',
    productType: 'Apparel',
    subCategory: 'Pants & Shorts',
    price: 5.5,
    originalPrice: 15.6,
    discountPercent: 65,
    isSpecialOffer: true,
    image: '/assets/olympia/products/FM2107_FM2107_1-318x318.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      '9-inch athletic training shorts offering unrestricted range of motion and moisture-wicking comfort.',
    originalUrl: 'https://www.olympiasports.bh/FM2107-ADIDAS-3-STRIPES-9-INCH-SHORTS',
  },
  {
    id: 'GM8453',
    sku: 'GM8453',
    name: '3-STRIPES AEROREADY PRIMEBLUE PANTS',
    brand: 'adidas',
    department: 'Kids',
    productType: 'Apparel',
    subCategory: 'Pants & Shorts',
    price: 8.5,
    originalPrice: 20.85,
    discountPercent: 59,
    isSpecialOffer: true,
    image: '/assets/olympia/products/GM8453_GM8453_1-318x318.jpg',
    sizes: ['7-8Y', '9-10Y', '11-12Y', '13-14Y'],
    description:
      'Kids tapered training pants made with recycled Primeblue yarn and sweat-wicking AEROREADY fabric.',
    originalUrl: 'https://www.olympiasports.bh/GM8453-ADIDAS-3-STRIPES-AEROREADY-PRIMEBLUE-PANTS',
  },
  {
    id: 'HE2004',
    sku: 'HE2004',
    name: '3-STRIPES BIKER SHORTS',
    brand: 'adidas',
    department: 'Kids',
    productType: 'Apparel',
    subCategory: 'Pants & Shorts',
    price: 2.9,
    originalPrice: 8.3,
    discountPercent: 65,
    isSpecialOffer: true,
    image: '/assets/olympia/products/HE2004_HE2004_1-318x318.jpg',
    sizes: ['7-8Y', '9-10Y', '11-12Y'],
    description:
      'Junior fitted 3-Stripes biker shorts built for training drills, dance, and playground movement.',
    originalUrl: 'https://www.olympiasports.bh/HE2004-ADIDAS-3-STRIPES-BIKER-SHORTS',
  },
  {
    id: 'HT4364',
    sku: 'HT4364',
    name: '3-STRIPES CLX SWIM SHORTS',
    brand: 'adidas',
    department: 'Men',
    productType: 'Apparel',
    subCategory: 'Swimwear',
    price: 7.5,
    originalPrice: 19.8,
    discountPercent: 62,
    isSpecialOffer: true,
    image: '/assets/olympia/products/HT4364_HT4364-1-318x318.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Quick-drying CLX swim shorts with mesh inner brief and signature 3-Stripes contrast trim.',
    originalUrl: 'https://www.olympiasports.bh/HT4364-ADIDAS-3-STRIPES-CLX-SWIM-SHORTS',
  },
  {
    id: 'IL4010',
    sku: 'IL4010',
    name: '3-STRIPES CLX SWIM SHORTS',
    brand: 'adidas',
    department: 'Men',
    productType: 'Apparel',
    subCategory: 'Swimwear',
    price: 7.5,
    originalPrice: 19.9,
    discountPercent: 62,
    isSpecialOffer: true,
    image: '/assets/olympia/products/IL4010_1-318x318.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Lightweight water-repellent swim shorts engineered for pool laps and beach days in Bahrain.',
    originalUrl: 'https://www.olympiasports.bh/IL4010-ADIDAS-3-STRIPES-CLX-SWIM-SHORTS',
  },
  {
    id: 'HT4358',
    sku: 'HT4358',
    name: '3-STRIPES CLX SWIM SHORTS',
    brand: 'adidas',
    department: 'Men',
    productType: 'Apparel',
    subCategory: 'Swimwear',
    price: 7.5,
    originalPrice: 19.8,
    discountPercent: 62,
    isSpecialOffer: true,
    image: '/assets/olympia/products/HT4358_HT4358-1-318x318.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Classic length adidas CLX swim shorts with elastic drawcord waist and fast-dry woven finish.',
    originalUrl: 'https://www.olympiasports.bh/HT4358-ADIDAS-3-STRIPES-CLX-SWIM-SHORTS',
  },
  {
    id: 'HT4360',
    sku: 'HT4360',
    name: '3-STRIPES CLX SWIM SHORTS',
    brand: 'adidas',
    department: 'Men',
    productType: 'Apparel',
    subCategory: 'Swimwear',
    price: 7.5,
    originalPrice: 19.9,
    discountPercent: 62,
    isSpecialOffer: true,
    image: '/assets/olympia/products/HT4360_HT4360-1-318x318.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
    description:
      'Sport-ready CLX swim shorts combining durable recycled nylon with iconic side-stripe styling.',
    originalUrl: 'https://www.olympiasports.bh/HT4360-ADIDAS-3-STRIPES-CLX-SWIM-SHORTS',
  },

  // Fitness Equipment (6 exact items from olympiasports.bh/Fitness-Equipment)
  {
    id: 'OK1213D',
    sku: 'OK1213D',
    name: 'PEANUT MASSAGE BALL',
    brand: 'OK PRO',
    department: 'Fitness Equipment',
    productType: 'Equipment',
    subCategory: 'Accessories Fitness',
    price: 3.5,
    image: '/assets/olympia/products/fit_OK1213D_OK1213D-575x575.jpg',
    sizes: ['One Size'],
    description:
      'Dual-sphere myofascial release peanut ball for targeted back, neck, and post-workout muscle recovery.',
    originalUrl: 'https://www.olympiasports.bh/Fitness-Equipment/OK1213D-OK-PRO-PEANUT-MASSAGE-BALL',
  },
  {
    id: '8324SPCN',
    sku: '8324SPCN',
    name: '12" DUAL ACTION BALL PUMP WITH ATTACHED HOSE',
    brand: 'Spalding',
    department: 'Fitness Equipment',
    productType: 'Equipment',
    subCategory: 'Accessories Fitness',
    price: 6.9,
    image: '/assets/olympia/products/fit_8324SPCN_1-575x575.jpg',
    sizes: ['12 Inch'],
    description:
      'Dual-action inflation pump that delivers air on both push and pull strokes with integrated flexible hose.',
    originalUrl:
      'https://www.olympiasports.bh/Fitness-Equipment/8324SPCN-SPALDING-12-DUAL-ACTION-BALL-PUMP-WITH-ATTACHED-HOSE',
  },
  {
    id: 'ANVCB-220',
    sku: 'ANVCB-220',
    name: '220CM CHROMED OLYMPIC BAR',
    brand: 'Anvil',
    department: 'Fitness Equipment',
    productType: 'Equipment',
    subCategory: 'Free Weights',
    price: 59.5,
    image: '/assets/olympia/products/fit_ANVCB-220_1-575x575.jpg',
    sizes: ['220 cm · 20 kg'],
    description:
      'Full-length 220cm chromed Olympic barbell with precision knurled grip and rotating sleeve bearings.',
    originalUrl: 'https://www.olympiasports.bh/Fitness-Equipment/ANVCB-220-ANVIL-220CM-CHROMED-OLYMPIC-BAR',
  },
  {
    id: 'OK1100',
    sku: 'OK1100',
    name: '3-FOLD EXERCISE MAT',
    brand: 'OK PRO',
    department: 'Fitness Equipment',
    productType: 'Equipment',
    subCategory: 'Yoga',
    price: 8.5,
    image: '/assets/olympia/products/fit_OK1100_OK1100-575x575.jpg',
    sizes: ['Standard Fold'],
    description:
      'High-density 3-fold cushioned exercise mat with carry handles for core training, stretching, and floor work.',
    originalUrl: 'https://www.olympiasports.bh/Fitness-Equipment/OK1100-OK-PRO-3-FOLD-EXERCISE-MAT',
  },
  {
    id: 'RSCB-13101BK',
    sku: 'RSCB-13101BK',
    name: '3FT PUNCHBAG + BOXING GLOVES SET',
    brand: 'Reebok',
    department: 'Fitness Equipment',
    productType: 'Equipment',
    subCategory: 'Boxing',
    price: 39.9,
    originalPrice: 60.24,
    discountPercent: 34,
    isSpecialOffer: true,
    image: '/assets/olympia/products/fit_RSCB-13101BK_RSCB-13101BK-575x575.jpg',
    sizes: ['3ft Set'],
    description:
      'Complete Reebok 3ft heavy punchbag paired with padded boxing gloves and hanging straps for home combat training.',
    originalUrl: 'https://www.olympiasports.bh/Fitness-Equipment/RSCB-13101BK-REEBOK-3FT-PUNCHBAG-BOXING-GLOVES-SET',
  },
  {
    id: 'RSCB-11280',
    sku: 'RSCB-11280',
    name: '4FT PU COMBAT BAG - 20KG',
    brand: 'Reebok',
    department: 'Fitness Equipment',
    productType: 'Equipment',
    subCategory: 'Boxing',
    price: 24.5,
    originalPrice: 62.335,
    discountPercent: 61,
    isSpecialOffer: true,
    image: '/assets/olympia/products/fit_RSCB-11280_1-575x575.jpg',
    sizes: ['4ft · 20 kg'],
    description:
      'Heavy-duty 4ft 20kg PU combat bag reinforced with triple-stitched seams for boxing and martial arts training.',
    originalUrl: 'https://www.olympiasports.bh/Fitness-Equipment/RSCB-11280-REEBOK-4FT-PU-COMBAT-BAG-20KG',
  },
];

export interface InfoPageContent {
  id: string;
  title: string;
  subtitle: string;
  sections: { heading?: string; body: string }[];
}

export const STORE_LOCATIONS = [
  {
    name: 'Olympia Sports — Seef Mall',
    district: 'Seef District, Manama, Kingdom of Bahrain',
    details: 'Shop numbers 1106, 1190, 1192, 1108 (First Floor), Seef Mall',
    phone: '+973 1758 2344',
    whatsapp: '+973 3213 5751',
    hours: 'Everyday: 10:00 AM – 10:00 PM',
  },
  {
    name: 'Olympia Sports — Saar Mall',
    district: 'Saar, Kingdom of Bahrain',
    details: 'Saar Mall Retail Outlet — Footwear, Apparel & Accessories',
    phone: '+973 3213 5751',
    whatsapp: '+973 3353 5151',
    hours: 'Saturday – Thursday: 10:00 AM – 10:00 PM',
  },
  {
    name: 'Customer Support & WhatsApp Desk',
    district: 'Kingdom of Bahrain Online Store',
    details: 'info@olympiasports.bh · Official online support & order inquiries',
    phone: '+973 32135751',
    whatsapp: '+973 3353 5151',
    hours: 'Saturday to Thursday, 10:00 AM – 7:00 PM',
  },
];

export const INFO_PAGES: Record<string, InfoPageContent> = {
  'about-us': {
    id: 'about-us',
    title: 'About Us',
    subtitle: 'Olympia Sports Bahrain · Established 1987',
    sections: [
      {
        heading: 'Our Heritage in the Kingdom of Bahrain',
        body: 'Olympia Sports was established in 1987, as a chain of multi-brand retailing outlets. For over 30 years, Olympia Sports is one of the oldest, well-known and respected name in the Sports industry in the Kingdom of Bahrain.',
      },
      {
        heading: 'Official Apparel, Footwear & Fitness Equipment',
        body: 'Shop for adidas shoes, clothing and view new collections for adidas Originals, running, football, soccer, training, swimwear, and specialized home & commercial fitness equipment across our Bahrain branches and online store.',
      },
    ],
  },
  'store-finder': {
    id: 'store-finder',
    title: 'Store Finder',
    subtitle: 'Kingdom of Bahrain Flagship Outlets',
    sections: STORE_LOCATIONS.map((s) => ({
      heading: s.name,
      body: `${s.details} · ${s.district}. Telephone: ${s.phone} · WhatsApp: ${s.whatsapp} · Opening Times: ${s.hours}.`,
    })),
  },
  'delivery-and-return-information': {
    id: 'delivery-and-return-information',
    title: 'Delivery and Return Information',
    subtitle: 'Free delivery around Bahrain on all orders over BD 50!',
    sections: [
      {
        heading: 'Delivery Terms & Rates',
        body: 'All items in your order must be sent to a single "deliver to" address. A delivery fee of BHD 2.000 per delivery applies for orders below BHD 50.000, and orders above BHD 50.000 are eligible for free delivery. The estimated day of delivery is a maximum of 48 business hours, not including public holidays and weekends.',
      },
      {
        heading: 'Return Time Frame & Conditions',
        body: '15 days from the date of receipt. The returned items must have the original receipt, in a re-saleable condition with original packaging, unused/not washed. We don\'t offer exchanges or refunds where products are not defective (no change-of-mind returns).',
      },
      {
        heading: 'Large Equipment & Assembly',
        body: 'Large Equipment & Accessories items: No returns unless faulty. For defects, the item can be repaired or replaced; if not, a refund/exchange is given. Assembled items are not taken back unless a manufacturing defect is present.',
      },
    ],
  },
  'exchange-and-return-policy': {
    id: 'exchange-and-return-policy',
    title: 'Exchange and Return Policy',
    subtitle: '15-Day Standard Return Window',
    sections: [
      {
        heading: 'Eligibility',
        body: 'To qualify within 15 days from the date of receipt, items must be unused, unwashed, have all original tags attached, and be accompanied by the original receipt. In-store purchases must be returned in-store.',
      },
      {
        heading: 'Refund Method & Administrative Fees',
        body: 'Once an approved return is processed, a refund will be issued to the original payment method. A 2% Administrative Fee will be imposed for all approved returned items. Customers requesting a return delivery service will incur an additional BHD 2.000 fee.',
      },
    ],
  },
  'faq': {
    id: 'faq',
    title: "FAQ's",
    subtitle: 'Frequently Asked Questions',
    sections: [
      {
        heading: 'What is your delivery charge?',
        body: 'We charge a flat fee of 2.000 BHD per delivery, and orders above 50 BHD are eligible for free delivery across Bahrain within 48 business hours.',
      },
      {
        heading: 'What is your return policy?',
        body: 'The standard return window is 15 days from the date of receipt. Items must be unused, unwashed, with all original tags attached and accompanied by the original receipt. We strictly do not accept returns or exchanges for non-defective items.',
      },
      {
        heading: 'How can I contact customer support?',
        body: 'Reach our WhatsApp & Customer Support desk at +973 32135751 / +973 3353 5151 or email info@olympiasports.bh (Saturday to Thursday, 10:00 AM – 7:00 PM).',
      },
    ],
  },
  'payment-methods': {
    id: 'payment-methods',
    title: 'Payment Methods',
    subtitle: 'Secure Online & Delivery Checkout',
    sections: [
      {
        heading: 'Accepted Payment Options',
        body: 'Olympia Sports Bahrain supports Debit & Credit Cards (Visa / Mastercard), BenefitPay, and Cash on Delivery (COD) across the Kingdom of Bahrain.',
      },
    ],
  },
  'privacy-policy': {
    id: 'privacy-policy',
    title: 'Privacy Policy',
    subtitle: 'Olympia Sports Bahrain',
    sections: [
      {
        heading: 'Customer Data Protection',
        body: 'Olympia Sports respects your privacy and processes contact, shipping, and order details solely to fulfill purchases, coordinate Bahrain delivery, and provide customer support.',
      },
    ],
  },
  'terms-and-conditions': {
    id: 'terms-and-conditions',
    title: 'Terms & Conditions',
    subtitle: 'Olympia Sports Bahrain',
    sections: [
      {
        heading: 'General Terms',
        body: 'All prices are listed in Bahraini Dinars (BD). Promotional offers and Season Sale discounts apply while stocks last across selected styles.',
      },
    ],
  },
};

export function formatBD(amount: number): string {
  return `BD ${amount.toFixed(3)}`;
}
