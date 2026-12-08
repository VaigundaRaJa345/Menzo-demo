import { CollectionCardMeta, OrderRecord, Product, ProductCategory } from '../types';

import heroCampaignImg from '../assets/images/menzo_hero_campaign_1795714024727.jpg';
import brandStoryImg from '../assets/images/menzo_brand_story_1795714025252.jpg';
import graphicTeeImg from '../assets/images/menzo_prod_graphic_tee_1795714025359.jpg';
import cottonTeeImg from '../assets/images/menzo_prod_cotton_tee_1795714026262.jpg';
import linenShirtImg from '../assets/images/menzo_prod_linen_shirt_1795714027472.jpg';
import relaxedOvershirtImg from '../assets/images/menzo_prod_relaxed_overshirt_1795714029163.jpg';
import everydayHoodieImg from '../assets/images/menzo_prod_everyday_hoodie_1795714031546.jpg';
import classicPoloImg from '../assets/images/menzo_prod_classic_polo_1795714031721.jpg';
import casualTrousersImg from '../assets/images/menzo_prod_casual_trousers_1795714031823.jpg';
import streetwearCargoImg from '../assets/images/menzo_prod_streetwear_cargo_1795714031341.jpg';
import campShirtImg from '../assets/images/menzo_prod_camp_shirt_1795714031965.jpg';
import denimJacketImg from '../assets/images/menzo_prod_denim_jacket_1795714039364.jpg';

/**
 * Bundled Editorial Assets for Menzo Clothing Demo
 * Imported as ES modules so Vite bundles and optimizes them cleanly on Vercel.
 * Replace these imports with Menzo Clothing's actual product photography or CDN URLs when launching.
 */
export const EDITORIAL_MEDIA = {
  heroCampaign: heroCampaignImg,
  brandStory: brandStoryImg,
  graphicTee: graphicTeeImg,
  cottonTee: cottonTeeImg,
  linenShirt: linenShirtImg,
  relaxedOvershirt: relaxedOvershirtImg,
  everydayHoodie: everydayHoodieImg,
  classicPolo: classicPoloImg,
  casualTrousers: casualTrousersImg,
  streetwearCargo: streetwearCargoImg,
  campShirt: campShirtImg,
  denimJacket: denimJacketImg,
} as const;

const BUNDLED_IMAGE_LOOKUP: Record<string, string> = {
  menzo_hero_campaign_1795714024727: heroCampaignImg,
  menzo_brand_story_1795714025252: brandStoryImg,
  menzo_prod_graphic_tee_1795714025359: graphicTeeImg,
  menzo_prod_cotton_tee_1795714026262: cottonTeeImg,
  menzo_prod_linen_shirt_1795714027472: linenShirtImg,
  menzo_prod_relaxed_overshirt_1795714029163: relaxedOvershirtImg,
  menzo_prod_everyday_hoodie_1795714031546: everydayHoodieImg,
  menzo_prod_classic_polo_1795714031721: classicPoloImg,
  menzo_prod_casual_trousers_1795714031823: casualTrousersImg,
  menzo_prod_streetwear_cargo_1795714031341: streetwearCargoImg,
  menzo_prod_camp_shirt_1795714031965: campShirtImg,
  menzo_prod_denim_jacket_1795714039364: denimJacketImg,
};

/**
 * Ensures any cached localStorage image URL pointing to a built-in demo asset
 * always resolves to the current Vite-bundled production URL across deploys.
 */
export function resolveBundledImage(url: string): string {
  if (!url || url.startsWith('data:') || url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }
  for (const [key, resolvedUrl] of Object.entries(BUNDLED_IMAGE_LOOKUP)) {
    if (url.includes(key)) {
      return resolvedUrl;
    }
  }
  return url;
}

export const CATEGORIES: ProductCategory[] = [
  'T-Shirts',
  'Shirts',
  'Hoodies & Outerwear',
  'Polos',
  'Bottoms',
];

export const ALL_SIZES = ['S', 'M', 'L', 'XL', 'XXL', '30', '32', '34', '36'];

export const FEATURED_COLLECTIONS: CollectionCardMeta[] = [
  {
    slug: 'new-arrivals',
    title: 'New Arrivals',
    subtitle: 'Fresh silhouettes cut for effortless everyday presence.',
    image: EDITORIAL_MEDIA.campShirt,
  },
  {
    slug: 'everyday-essentials',
    title: 'Everyday Essentials',
    subtitle: 'Heavyweight cotton basics built to hold their drape.',
    image: EDITORIAL_MEDIA.cottonTee,
  },
  {
    slug: 'trending-styles',
    title: 'Trending Styles',
    subtitle: 'Layered overshirts, relaxed tailoring, and urban utility.',
    image: EDITORIAL_MEDIA.relaxedOvershirt,
  },
  {
    slug: 'best-sellers',
    title: 'Best Sellers',
    subtitle: 'Signature Menzo staples loved across Chennai & beyond.',
    image: EDITORIAL_MEDIA.linenShirt,
  },
];

export interface LookbookPost {
  id: string;
  image: string;
  caption: string;
  productSlug: string;
  productLabel: string;
}

export const INSTAGRAM_GALLERY: LookbookPost[] = [
  {
    id: 'ig-1',
    image: EDITORIAL_MEDIA.linenShirt,
    caption: 'Breathable sand linen for sunlit Chennai afternoons.',
    productSlug: 'sand-breeze-relaxed-linen-shirt',
    productLabel: 'Sand Breeze Linen Shirt',
  },
  {
    id: 'ig-2',
    image: EDITORIAL_MEDIA.graphicTee,
    caption: 'Monochrome architecture in 260 GSM combed cotton.',
    productSlug: 'noir-architectural-oversized-t-shirt',
    productLabel: 'Noir Oversized Graphic Tee',
  },
  {
    id: 'ig-3',
    image: EDITORIAL_MEDIA.denimJacket,
    caption: 'Washed raw denim layering built for evening transitions.',
    productSlug: 'charcoal-raw-denim-chore-jacket',
    productLabel: 'Raw Denim Chore Jacket',
  },
  {
    id: 'ig-4',
    image: EDITORIAL_MEDIA.campShirt,
    caption: 'Textured vertical weave with a relaxed Cuban collar.',
    productSlug: 'ivory-textured-cuban-camp-shirt',
    productLabel: 'Ivory Cuban Camp Shirt',
  },
  {
    id: 'ig-5',
    image: EDITORIAL_MEDIA.everydayHoodie,
    caption: 'Structured 420 GSM French terry — zero drawstrings, pure form.',
    productSlug: 'obsidian-420gsm-everyday-hoodie',
    productLabel: 'Obsidian Everyday Hoodie',
  },
  {
    id: 'ig-6',
    image: EDITORIAL_MEDIA.casualTrousers,
    caption: 'Single-pleat drape designed to pair with crisp sneakers.',
    productSlug: 'slate-pleated-relaxed-trousers',
    productLabel: 'Slate Pleated Trousers',
  },
];

/**
 * Demo Product Catalog (10 Sample Products)
 * Clearly treated as replaceable demo data for Menzo Clothing.
 */
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'mnz-001',
    sku: 'MNZ-TS-101',
    slug: 'noir-architectural-oversized-t-shirt',
    name: 'Noir Architectural Oversized T-Shirt',
    category: 'T-Shirts',
    collections: ['new-arrivals', 'trending-styles', 'best-sellers'],
    price: 1299,
    originalPrice: 1599,
    color: 'Jet Black',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      EDITORIAL_MEDIA.graphicTee,
      EDITORIAL_MEDIA.brandStory,
      EDITORIAL_MEDIA.streetwearCargo,
    ],
    shortDescription: '260 GSM heavyweight combed cotton oversized tee with tonal matte chest graphic.',
    description:
      'Cut in a clean boxy drop-shoulder silhouette, the Noir Architectural Oversized T-Shirt balances substantial 260 GSM weight with breathable comfort for Indian summers. Finished with a subtle tonal matte geometric print and a reinforced 1-inch ribbed neckline that refuses to lose shape.',
    details: [
      '100% Super-Combed Cotton · 260 GSM French Terry Jersey',
      'Relaxed drop-shoulder oversized fit',
      'High-density tonal matte print on chest',
      'Pre-shrunk bio-washed finish for soft handfeel',
      'Model is 6\'0" and wears size L',
    ],
    careInstructions: [
      'Machine wash cold inside out with similar dark colors',
      'Do not bleach or wring',
      'Line dry in shade to preserve fabric weight',
      'Warm iron on reverse; avoid ironing directly over print',
    ],
    fabric: '100% Combed Cotton (260 GSM)',
    fit: 'Oversized Drop-Shoulder',
    isNewArrival: true,
    isBestSeller: true,
    popularityScore: 98,
    stockStatus: 'In Stock',
    stockCount: 34,
    createdAt: '2026-11-18',
    reviews: [
      {
        id: 'rev-1',
        author: 'Karthik Subramanian',
        city: 'Chennai',
        rating: 5,
        date: '14 Nov 2026',
        title: 'Heavy fabric that still breathes well',
        comment:
          'Wore this out in Anna Nagar heat and it felt great. The neckline stays crisp and the tonal graphic looks much sharper in person.',
        verifiedSize: 'L',
      },
      {
        id: 'rev-2',
        author: 'Rohan Menon',
        city: 'Bengaluru',
        rating: 5,
        date: '09 Nov 2026',
        title: 'Proper boxy drape',
        comment:
          'Finally an oversized tee where the sleeves sit right at the elbow without feeling sloppy. True to size for an oversized look.',
        verifiedSize: 'M',
      },
    ],
  },
  {
    id: 'mnz-002',
    sku: 'MNZ-TS-102',
    slug: 'bone-heavyweight-cotton-essential-tee',
    name: 'Bone Heavyweight Cotton Essential Tee',
    category: 'T-Shirts',
    collections: ['everyday-essentials', 'best-sellers'],
    price: 1099,
    originalPrice: 1299,
    color: 'Bone Ivory',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      EDITORIAL_MEDIA.cottonTee,
      EDITORIAL_MEDIA.casualTrousers,
      EDITORIAL_MEDIA.brandStory,
    ],
    shortDescription: 'Foundational 240 GSM opaque ivory crew-neck tee engineered for daily rotation.',
    description:
      'Designed as the cornerstone of a modern wardrobe, the Bone Heavyweight Essential Tee pairs a refined off-white hue with tightly knitted 240 GSM combed cotton. Completely opaque, softly structured at the collar, and effortless tucked into pleated trousers or worn loose.',
    details: [
      '100% Long-Staple Combed Cotton · 240 GSM',
      'Modern relaxed fit with structured crew neckline',
      'Zero-sheer opacity with matte natural finish',
      'Twin-needle stitched hem and sleeves',
      'Model is 6\'0" and wears size M',
    ],
    careInstructions: [
      'Machine wash cold with mild detergent',
      'Wash separately from dark garments',
      'Dry flat or hang in shade',
      'Steam or warm iron',
    ],
    fabric: '100% Long-Staple Cotton (240 GSM)',
    fit: 'Modern Relaxed',
    isNewArrival: false,
    isBestSeller: true,
    popularityScore: 96,
    stockStatus: 'In Stock',
    stockCount: 52,
    createdAt: '2026-10-22',
    reviews: [
      {
        id: 'rev-3',
        author: 'Arjun Nair',
        city: 'Chennai',
        rating: 5,
        date: '19 Nov 2026',
        title: 'Best off-white tee in my closet',
        comment:
          'Not see-through at all and the bone shade pairs effortlessly with black and olive trousers. Ordered two more.',
        verifiedSize: 'L',
      },
    ],
  },
  {
    id: 'mnz-003',
    sku: 'MNZ-SH-201',
    slug: 'sand-breeze-relaxed-linen-shirt',
    name: 'Sand Breeze Relaxed Linen Shirt',
    category: 'Shirts',
    collections: ['new-arrivals', 'everyday-essentials', 'best-sellers'],
    price: 2199,
    originalPrice: 2599,
    color: 'Warm Sand',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      EDITORIAL_MEDIA.linenShirt,
      EDITORIAL_MEDIA.heroCampaign,
      EDITORIAL_MEDIA.brandStory,
    ],
    shortDescription: 'Airy European-weave cotton-linen casual shirt in warm coastal sand.',
    description:
      'Tailored for warm coastal climates and effortless weekday-to-weekend dressing, our Sand Breeze Relaxed Linen Shirt offers a natural slub texture that softens with every wash. Features matte tonal buttons, a soft spread collar, and a gently curved hem made to be worn untucked.',
    details: [
      '65% Pure Linen, 35% Breathable Organic Cotton',
      'Relaxed tailored drape with roll-friendly cuffs',
      'Matte shell-finish tonal buttons',
      'Clean French seams for all-day skin comfort',
      'Model is 6\'1" and wears size L',
    ],
    careInstructions: [
      'Gentle machine wash cold or hand wash',
      'Do not tumble dry',
      'Hang dry on wide hanger while slightly damp',
      'Steam lightly for an effortless editorial finish',
    ],
    fabric: '65% Linen · 35% Organic Cotton',
    fit: 'Relaxed Tailored',
    isNewArrival: true,
    isBestSeller: true,
    popularityScore: 95,
    stockStatus: 'In Stock',
    stockCount: 28,
    createdAt: '2026-11-20',
    reviews: [
      {
        id: 'rev-4',
        author: 'Siddharth Rao',
        city: 'Hyderabad',
        rating: 5,
        date: '22 Nov 2026',
        title: 'Effortless summer staple',
        comment:
          'The sand shade looks super refined and it barely creases compared to stiffer linen shirts. Fast delivery too.',
        verifiedSize: 'M',
      },
    ],
  },
  {
    id: 'mnz-004',
    sku: 'MNZ-SH-202',
    slug: 'charcoal-twill-utility-overshirt',
    name: 'Charcoal Twill Utility Overshirt',
    category: 'Hoodies & Outerwear',
    collections: ['new-arrivals', 'trending-styles'],
    price: 2699,
    originalPrice: 3199,
    color: 'Charcoal Slate',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      EDITORIAL_MEDIA.relaxedOvershirt,
      EDITORIAL_MEDIA.heroCampaign,
      EDITORIAL_MEDIA.brandStory,
    ],
    shortDescription: 'Structured brushed cotton twill shacket with dual chest pockets and horn buttons.',
    description:
      'A refined layering piece bridging a crisp shirt and lightweight jacket. Crafted from brushed 310 GSM cotton twill in deep charcoal slate, it layers seamlessly over our Bone Essential Tee for studio days, travel, and cool evenings.',
    details: [
      '100% Brushed Cotton Twill · 310 GSM',
      'Boxy structured overshirt cut',
      'Twin buttoned flap chest pockets',
      'Natural-grain dark horn-effect buttons',
      'Model is 6\'0" and wears size L',
    ],
    careInstructions: [
      'Cold gentle wash with similar colors',
      'Reshape and dry flat in shade',
      'Warm iron on reverse',
    ],
    fabric: '100% Brushed Cotton Twill (310 GSM)',
    fit: 'Structured Relaxed',
    isNewArrival: true,
    isBestSeller: false,
    popularityScore: 91,
    stockStatus: 'In Stock',
    stockCount: 19,
    createdAt: '2026-11-16',
    reviews: [
      {
        id: 'rev-5',
        author: 'Vikram Aditya',
        city: 'Chennai',
        rating: 5,
        date: '18 Nov 2026',
        title: 'Instant outfit elevation',
        comment:
          'Throw this over any plain white tee and it looks put-together immediately. Stitching and button quality feel very premium.',
        verifiedSize: 'L',
      },
    ],
  },
  {
    id: 'mnz-005',
    sku: 'MNZ-HD-301',
    slug: 'obsidian-420gsm-everyday-hoodie',
    name: 'Obsidian 420GSM Everyday Hoodie',
    category: 'Hoodies & Outerwear',
    collections: ['everyday-essentials', 'trending-styles', 'best-sellers'],
    price: 2899,
    originalPrice: 3499,
    color: 'Washed Obsidian',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      EDITORIAL_MEDIA.everydayHoodie,
      EDITORIAL_MEDIA.brandStory,
      EDITORIAL_MEDIA.graphicTee,
    ],
    shortDescription: 'Heavyweight 420 GSM washed French terry pullover with clean drawstring-free hood.',
    description:
      'Engineered with architectural proportions, our Obsidian Everyday Hoodie eliminates visual clutter with a double-layered drawstring-free hood, structured kangaroo pocket, and thick 2x2 ribbed cuffs. Enzyme-washed for a rich matte charcoal-black patina.',
    details: [
      '100% Loopback French Terry Cotton · 420 GSM',
      'Double-lined self-standing structured hood (no drawstrings)',
      'Boxy drop-shoulder streetwear silhouette',
      'Garment enzyme-washed for lived-in softness',
      'Model is 6\'0" and wears size L',
    ],
    careInstructions: [
      'Cold machine wash inside out',
      'Do not tumble dry',
      'Dry flat to maintain shoulder structure',
    ],
    fabric: '100% French Terry Cotton (420 GSM)',
    fit: 'Oversized Boxy',
    isNewArrival: false,
    isBestSeller: true,
    popularityScore: 94,
    stockStatus: 'Low Stock',
    stockCount: 7,
    createdAt: '2026-10-30',
    reviews: [
      {
        id: 'rev-6',
        author: 'Pranav Krishnan',
        city: 'Mumbai',
        rating: 5,
        date: '11 Nov 2026',
        title: 'Cleanest hood silhouette ever',
        comment:
          'No floppy strings, heavy substantial feel, and sits right at the waist without bunching. Ideal for travel and flights.',
        verifiedSize: 'XL',
      },
    ],
  },
  {
    id: 'mnz-006',
    sku: 'MNZ-PL-401',
    slug: 'taupe-knit-johnny-collar-polo',
    name: 'Taupe Knit Johnny Collar Polo',
    category: 'Polos',
    collections: ['everyday-essentials', 'best-sellers'],
    price: 1799,
    originalPrice: 2199,
    color: 'Espresso Taupe',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      EDITORIAL_MEDIA.classicPolo,
      EDITORIAL_MEDIA.casualTrousers,
      EDITORIAL_MEDIA.brandStory,
    ],
    shortDescription: 'Fine-gauge cotton knit polo with a clean buttonless open Johnny collar.',
    description:
      'A refined update to the classic polo. Knitted from breathable mercerized cotton yarn in a muted espresso-taupe tone, finished with a clean buttonless open placket and softly ribbed waist and sleeves that sit cleanly without tucking.',
    details: [
      '100% Fine-Gauge Mercerized Cotton Knit',
      'Tailored modern fit with clean ribbed hem',
      'Open buttonless Johnny collar',
      'Breathable interlock structure for evening dinners or smart-casual office days',
      'Model is 6\'0" and wears size M',
    ],
    careInstructions: [
      'Hand wash cold or delicate wool-cycle wash in mesh bag',
      'Dry flat on towel — do not hang wet knits',
      'Cool steam only',
    ],
    fabric: '100% Fine-Gauge Cotton Knit',
    fit: 'Tailored Modern',
    isNewArrival: false,
    isBestSeller: true,
    popularityScore: 90,
    stockStatus: 'In Stock',
    stockCount: 24,
    createdAt: '2026-11-04',
    reviews: [
      {
        id: 'rev-7',
        author: 'Nikhil Varma',
        city: 'Chennai',
        rating: 5,
        date: '15 Nov 2026',
        title: 'Quiet luxury feel at an honest price',
        comment:
          'The color is subtle and pairs wonderfully with charcoal or beige trousers. Fits cleanly around the arms.',
        verifiedSize: 'M',
      },
    ],
  },
  {
    id: 'mnz-007',
    sku: 'MNZ-BT-501',
    slug: 'slate-pleated-relaxed-trousers',
    name: 'Slate Pleated Relaxed Trousers',
    category: 'Bottoms',
    collections: ['new-arrivals', 'everyday-essentials', 'trending-styles'],
    price: 2499,
    originalPrice: 2999,
    color: 'Matte Charcoal',
    sizes: ['30', '32', '34', '36'],
    images: [
      EDITORIAL_MEDIA.casualTrousers,
      EDITORIAL_MEDIA.cottonTee,
      EDITORIAL_MEDIA.heroCampaign,
    ],
    shortDescription: 'Single-pleat tailored relaxed trousers with crisp straight drape.',
    description:
      'Tailoring relaxed for everyday movement. Cut with single front pleats, a clean mid-high rise, and a fluid straight-wide leg that falls cleanly over leather sneakers or loafers. Crafted from wrinkle-resistant matte cotton-viscose twill.',
    details: [
      '72% Combed Cotton, 25% Viscose, 3% Comfort Elastane',
      'Single front pleat with tailored straight-relaxed leg',
      'Hidden hook-and-bar closure with internal stay button',
      'Deep side slant pockets and twin buttoned welt back pockets',
      'Model is 6\'0" and wears size 32',
    ],
    careInstructions: [
      'Cold gentle machine wash or dry clean',
      'Hang dry by the waist',
      'Medium iron along center crease',
    ],
    fabric: 'Cotton-Viscose Matte Twill',
    fit: 'Relaxed Straight Tailored',
    isNewArrival: true,
    isBestSeller: true,
    popularityScore: 93,
    stockStatus: 'In Stock',
    stockCount: 21,
    createdAt: '2026-11-21',
    reviews: [
      {
        id: 'rev-8',
        author: 'Deepak Chandran',
        city: 'Coimbatore',
        rating: 5,
        date: '23 Nov 2026',
        title: 'Perfect fall and drape',
        comment:
          'Hard to find trousers that look tailored without feeling tight. Wore these all day at work and then out for dinner.',
        verifiedSize: '32',
      },
    ],
  },
  {
    id: 'mnz-008',
    sku: 'MNZ-BT-502',
    slug: 'olive-slate-minimal-utility-cargo',
    name: 'Olive Slate Minimal Utility Cargo',
    category: 'Bottoms',
    collections: ['trending-styles'],
    price: 2399,
    color: 'Muted Olive Slate',
    sizes: ['30', '32', '34', '36'],
    images: [
      EDITORIAL_MEDIA.streetwearCargo,
      EDITORIAL_MEDIA.graphicTee,
      EDITORIAL_MEDIA.denimJacket,
    ],
    shortDescription: 'Architectural straight-fit cotton ripstop cargo trousers with flush flat pockets.',
    description:
      'Streetwear utility distilled to its cleanest form. Our Olive Slate Cargo replaces bulky bellows pockets with flush architectural side pockets and crisp matte cotton-twill construction, delivering a streamlined silhouette that pairs with boxy tees or hoodies.',
    details: [
      '98% Heavyweight Cotton Twill, 2% Elastane',
      'Clean straight-relaxed fit',
      'Streamlined flush side cargo pockets with hidden snap closures',
      'Reinforced tonal belt loops and matte YKK zip fly',
      'Model is 6\'0" and wears size 32',
    ],
    careInstructions: [
      'Machine wash cold with like colors',
      'Line dry in shade',
      'Warm iron if needed',
    ],
    fabric: '98% Cotton Twill · 2% Elastane',
    fit: 'Straight Relaxed Utility',
    isNewArrival: false,
    isBestSeller: false,
    popularityScore: 86,
    stockStatus: 'In Stock',
    stockCount: 16,
    createdAt: '2026-11-08',
    reviews: [
      {
        id: 'rev-9',
        author: 'Harish Kumar',
        city: 'Chennai',
        rating: 4,
        date: '16 Nov 2026',
        title: 'Cleanest cargo fit',
        comment:
          'Really appreciate that the side pockets stay flat instead of sticking out. Muted olive color matches black and ivory tops nicely.',
        verifiedSize: '34',
      },
    ],
  },
  {
    id: 'mnz-009',
    sku: 'MNZ-SH-203',
    slug: 'ivory-textured-cuban-camp-shirt',
    name: 'Ivory Textured Cuban Camp Shirt',
    category: 'Shirts',
    collections: ['new-arrivals', 'trending-styles'],
    price: 1899,
    originalPrice: 2299,
    color: 'Warm Ivory',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      EDITORIAL_MEDIA.campShirt,
      EDITORIAL_MEDIA.linenShirt,
      EDITORIAL_MEDIA.brandStory,
    ],
    shortDescription: 'Vertical-textured cotton-blend resort camp collar shirt with relaxed hem.',
    description:
      'Built for effortless weekend dressing and coastal evenings, the Ivory Textured Cuban Camp Shirt showcases a tactile vertical ribbed weave, an open one-piece camp collar, and a straight split hem. Lightweight, breathable, and naturally crease-forgiving.',
    details: [
      '85% Breathable Textured Cotton, 15% Linen',
      'Relaxed boxy resort fit with straight hem',
      'One-piece open Cuban camp collar',
      'Subtle chest pocket and matte pearl-tone buttons',
      'Model is 6\'0" and wears size M',
    ],
    careInstructions: [
      'Gentle cold machine wash',
      'Hang dry in shade',
      'Light steam to restore texture',
    ],
    fabric: 'Textured Cotton-Linen Blend',
    fit: 'Relaxed Boxy Resort',
    isNewArrival: true,
    isBestSeller: false,
    popularityScore: 89,
    stockStatus: 'In Stock',
    stockCount: 30,
    createdAt: '2026-11-24',
    reviews: [
      {
        id: 'rev-10',
        author: 'Aakash Raj',
        city: 'Kochi',
        rating: 5,
        date: '25 Nov 2026',
        title: 'Great texture and breathable',
        comment:
          'The vertical texture makes a simple cream shirt feel very elevated. Wore it with charcoal trousers and white sneakers.',
        verifiedSize: 'L',
      },
    ],
  },
  {
    id: 'mnz-010',
    sku: 'MNZ-JK-302',
    slug: 'charcoal-raw-denim-chore-jacket',
    name: 'Charcoal Raw Denim Chore Jacket',
    category: 'Hoodies & Outerwear',
    collections: ['new-arrivals', 'trending-styles'],
    price: 3499,
    originalPrice: 3999,
    color: 'Washed Charcoal Denim',
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      EDITORIAL_MEDIA.denimJacket,
      EDITORIAL_MEDIA.relaxedOvershirt,
      EDITORIAL_MEDIA.brandStory,
    ],
    shortDescription: '13oz washed black-charcoal selvedge-inspired boxy chore jacket with four utility pockets.',
    description:
      'A structured outerwear anchor crafted from 13oz washed charcoal cotton denim. Designed with clean boxy proportions, four patch utility pockets, and tonal matte metallic shank buttons that develop character with every wear.',
    details: [
      '100% Cotton 13oz Washed Charcoal Denim',
      'Boxy structured chore jacket cut',
      'Four exterior patch pockets + one interior chest pocket',
      'Matte blackened metal hardware with tonal topstitching',
      'Model is 6\'0" and wears size L',
    ],
    careInstructions: [
      'Spot clean or cold wash infrequently to preserve denim character',
      'Wash inside out separately',
      'Hang dry away from direct sunlight',
    ],
    fabric: '100% Cotton 13oz Washed Denim',
    fit: 'Boxy Structured Outerwear',
    isNewArrival: true,
    isBestSeller: false,
    popularityScore: 92,
    stockStatus: 'Low Stock',
    stockCount: 5,
    createdAt: '2026-11-22',
    reviews: [
      {
        id: 'rev-11',
        author: 'Meenakshi Sundaram',
        city: 'Chennai',
        rating: 5,
        date: '24 Nov 2026',
        title: 'Substantial denim with great wash',
        comment:
          'Bought this as a gift — the charcoal fade is spot on and the boxy silhouette layers cleanly over tees and hoodies.',
        verifiedSize: 'L',
      },
    ],
  },
];

export const INITIAL_DEMO_ORDERS: OrderRecord[] = [
  {
    id: 'ord-demo-1041',
    orderNumber: 'MNZ-1041',
    createdAt: '2026-11-25T14:22:00.000Z',
    customer: {
      fullName: 'Karthik Subramanian',
      phone: '+91 98401 11223',
      email: 'karthik.demo@example.com',
      address: '42 Second Main Road, Anna Nagar East',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pinCode: '600102',
    },
    items: [
      {
        id: 'mnz-001__L',
        productId: 'mnz-001',
        slug: 'noir-architectural-oversized-t-shirt',
        name: 'Noir Architectural Oversized T-Shirt',
        price: 1299,
        image: EDITORIAL_MEDIA.graphicTee,
        color: 'Jet Black',
        size: 'L',
        availableSizes: ['S', 'M', 'L', 'XL', 'XXL'],
        quantity: 1,
      },
      {
        id: 'mnz-007__32',
        productId: 'mnz-007',
        slug: 'slate-pleated-relaxed-trousers',
        name: 'Slate Pleated Relaxed Trousers',
        price: 2499,
        image: EDITORIAL_MEDIA.casualTrousers,
        color: 'Matte Charcoal',
        size: '32',
        availableSizes: ['30', '32', '34', '36'],
        quantity: 1,
      },
    ],
    subtotal: 3798,
    deliveryCharge: 0,
    total: 3798,
    paymentMethod: 'COD (Demo)',
    status: 'Packed',
  },
  {
    id: 'ord-demo-1042',
    orderNumber: 'MNZ-1042',
    createdAt: '2026-11-26T09:10:00.000Z',
    customer: {
      fullName: 'Siddharth Rao',
      phone: '+91 98409 44556',
      email: 'siddharth.demo@example.com',
      address: '18 Khader Nawaz Khan Road, Nungambakkam',
      city: 'Chennai',
      state: 'Tamil Nadu',
      pinCode: '600006',
    },
    items: [
      {
        id: 'mnz-003__M',
        productId: 'mnz-003',
        slug: 'sand-breeze-relaxed-linen-shirt',
        name: 'Sand Breeze Relaxed Linen Shirt',
        price: 2199,
        image: EDITORIAL_MEDIA.linenShirt,
        color: 'Warm Sand',
        size: 'M',
        availableSizes: ['S', 'M', 'L', 'XL'],
        quantity: 1,
      },
    ],
    subtotal: 2199,
    deliveryCharge: 0,
    total: 2199,
    paymentMethod: 'Razorpay (Demo Placeholder)',
    status: 'Confirmed',
  },
];
