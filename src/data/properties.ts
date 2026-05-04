export type Amenity = {
  name: string;
  icon:
    | "fireplace"
    | "hottub"
    | "ski"
    | "wifi"
    | "kitchen"
    | "sauna"
    | "garage"
    | "view"
    | "deck"
    | "pets"
    | "gym"
    | "tv"
    | "elevator"
    | "forest"
    | "linens";
};

export type SeasonalRate = {
  label: string;
  range: string;
  nightly: string;
};

export type Bedroom = {
  name: string;
  bed: string;
  features?: string[];
};

export type Proximity = {
  label: string;
  detail: string;
  primary?: string;
};

export type Hospitality = {
  linens?: string;
  cleaning?: string;
  toiletries?: string;
  concierge?: string;
  furnishings?: string;
  extras?: string;
};

export type RatingBreakdown = {
  cleanliness: number;
  accuracy: number;
  checkin: number;
  communication: number;
  location: number;
  value: number;
};

export type GuestRating = {
  overall: number;
  reviewCount: number;
  fiveStarPercent: number;
  breakdown: RatingBreakdown;
  airbnbUrl?: string;
  vrboUrl?: string;
};

export type Testimonial = {
  quote: string;
  attribution: string;
  source?: "Airbnb" | "Vrbo" | "Direct";
};

export type Property = {
  slug: string;
  name: string;
  enclave?: string;
  tagline: string;
  highlight: string;
  shortDescription: string;
  longDescription: string;
  bedrooms: number;
  bathrooms: number;
  maxOccupancy: number;
  squareFeet: number;
  basePrice: number;
  pricePrefix?: string;
  hero: {
    video: string;
    poster: string;
  };
  gallery: {
    videos: { src: string; poster: string; label: string }[];
    images: { src: string; alt: string }[];
  };
  amenities: Amenity[];
  bedroomLayout?: Bedroom[];
  proximity?: Proximity[];
  parking?: { garage: string; driveway: string };
  hospitality?: Hospitality;
  signatures?: string[];
  skiAccess: string;
  seasonalRates: SeasonalRate[];
  rating?: GuestRating;
  testimonials?: Testimonial[];
  coordinates: { lat: number; lng: number };
};

const STOCK_VIDEO_1 =
  "https://cdn.pixabay.com/video/2020/02/18/32434-393817104_large.mp4";
const STOCK_VIDEO_2 =
  "https://cdn.pixabay.com/video/2024/03/09/202993-922675807_large.mp4";

// Airbnb-CDN URLs for each property's official photography (cover image excluded).
// These are streamed via next/image with AVIF/WebP optimization.
const overlookPhotos = {
  hero: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/9fc65fb1-d1d2-4a62-a4be-a8f7663b8473.jpeg",
  // Curated cross-section of the listing's 80-photo gallery
  gallery: [
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/98f3a50a-e44e-4f38-9c07-ec6f76d166fd.jpeg",
      alt: "Overlook Ridge, exterior at last light",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/03b37698-026d-45a5-b207-dcf2a1795471.jpeg",
      alt: "Vaulted great room with floor-to-ceiling stone fireplace",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/eba6e650-a912-438d-af88-d846e13ea516.jpeg",
      alt: "Top-floor great room with steel accents",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/990e391d-a216-499f-b270-47d38c8c2689.jpeg",
      alt: "Designer dining for ten with mountain views",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/b74fec1b-e49e-40a1-a068-73164b4b67e8.jpeg",
      alt: "Chef's kitchen with quartz island seating seven",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/ed30e32f-4036-4860-858d-fa9d960b02a2.jpeg",
      alt: "Open-concept kitchen and dining",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/7c3d915d-0b94-4857-8ae9-1d9f71aec0f7.jpeg",
      alt: "Living room with snow-capped views",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/65068985-4146-4aaa-afa0-db2c9715e5d0.jpeg",
      alt: "Mid-level primary king suite",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/bd200456-21d7-418f-b422-1f13375ff409.jpeg",
      alt: "Primary suite fireplace and seating",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/58149790-c62f-454c-945d-d5b6fc0d97fe.jpeg",
      alt: "Five-piece primary ensuite bath",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/838bf77e-354a-4266-909c-69f45164171a.jpeg",
      alt: "Mid-level king suite",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/65139a15-2441-43ea-8717-986288d3795b.jpeg",
      alt: "Bunk room with queen-over-queen",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/1f1144d0-ff59-42cc-a31b-c9cc593e0c2d.jpeg",
      alt: "Den with media space and queen pull-out",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/9a0d47f9-1af2-4f78-9691-adf5b3fba61e.jpeg",
      alt: "Spa-style guest bath",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/5ed058e3-038b-44c4-9160-d2177c066612.jpeg",
      alt: "Private outdoor hot tub at dusk",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1539102113846206720/original/d6129d62-93cc-4e60-8aa9-4d91f4a66eb8.jpeg",
      alt: "Expansive deck with resort views",
    },
  ],
};

const summitPhotos = {
  hero: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/b99f408b-fd10-43b1-a790-6fc6d56de9b1.jpeg",
  gallery: [
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/0e5b152b-bcb3-4351-8678-7bcfeb898595.jpeg",
      alt: "Summit Haus, exterior with snow",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/64361d72-5f5c-4d84-b4c6-1cdfdd485622.jpeg",
      alt: "Top-floor great room with vaulted ceilings",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/3efbc828-c9de-4dbd-b638-5f6962cd12ff.jpeg",
      alt: "Exposed steel beams and stone fireplace",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/fb2e5a7c-7d89-4a75-9ff0-b354881fd022.jpeg",
      alt: "Open-concept living and dining",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/4a542306-0a91-4ec4-bb32-573eff40f0ca.jpeg",
      alt: "Chef's kitchen with quartz island",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/62fb60e0-bff3-450b-99c5-98023b56a21b.jpeg",
      alt: "Cooking and entertaining space",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/90f17063-bef9-4240-9440-3386562b7b40.jpeg",
      alt: "Top-floor king suite with elevator access",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/44923ad8-b9c8-4590-a26e-3af93f17dcac.jpeg",
      alt: "Mid-level primary king suite",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/08452f3a-3728-4c7d-ae0c-a51e273d56d4.jpeg",
      alt: "Primary suite fireplace and private deck",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/62c55a7e-c745-4ba3-a901-b6c1393cd941.jpeg",
      alt: "Five-piece primary ensuite",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/a795cf27-d8ea-4757-ae9c-7b2a24a29478.jpeg",
      alt: "Mid-level king suite",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/d5c6d592-2df1-48d9-886c-114acbd1bdee.jpeg",
      alt: "Bunk room with queen-over-queen",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/20996b3e-edcf-4e3a-899b-d56ee31578c9.jpeg",
      alt: "Mid-level den and media space",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/4c21499e-87c2-4f40-a2f1-936cd6874071.jpeg",
      alt: "Spa-style bathroom",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/14356023-bedd-4f8e-a875-7b656ace64bf.jpeg",
      alt: "Private outdoor hot tub",
    },
    {
      url: "https://a0.muscache.com/im/pictures/prohost-api/Hosting-1534475143700466473/original/d5b0575c-0342-4a42-a695-d804d6e8ef3a.jpeg",
      alt: "Oversized deck with Continental Divide views",
    },
  ],
};

export const properties: Property[] = [
  {
    slug: "overlook-ridge",
    name: "Overlook Ridge",
    enclave: "Lakota Northwoods · Winter Park, CO",
    tagline: "A modern mountain escape above Winter Park.",
    highlight: "Private elevator · Backs to Arapahoe National Forest",
    shortDescription:
      "A newly built mountain-contemporary residence in Lakota Northwoods: 4 bedrooms, 4.5 baths, 4,000+ sq ft, sleeps 15, with sweeping winter views of Winter Park Resort, Mary Jane, and the Continental Divide.",
    longDescription:
      "Welcome to Overlook Ridge, where refined design, elevated comfort, and winter indulgence come together seamlessly. In winter, this home becomes a cocoon of warmth and style. Professionally furnished with designer pieces from Room & Board, it blends modern sophistication with the soft, inviting textures of a true alpine retreat. A polished haven that still feels deeply cozy, perfect for ski trips, family gatherings, and fireside evenings while the snowfall drifts quietly outside. Set within the prestigious Lakota Northwoods enclave, Overlook Ridge is a newly built, mountain-contemporary masterpiece offering 4 bedrooms, 4.5 bathrooms, and over 4,000 sq ft of thoughtfully designed living space. Backing directly to the Arapahoe National Forest, it provides serene privacy and sweeping winter views of Winter Park Resort, Mary Jane, and the Continental Divide.",
    bedrooms: 4,
    bathrooms: 4.5,
    maxOccupancy: 15,
    squareFeet: 4000,
    basePrice: 1950,
    pricePrefix: "from",
    hero: {
      video: STOCK_VIDEO_1,
      poster: overlookPhotos.hero,
    },
    gallery: {
      videos: [
        {
          src: STOCK_VIDEO_1,
          poster: overlookPhotos.hero,
          label: "Cinematic walkthrough",
        },
        {
          src: STOCK_VIDEO_2,
          poster: overlookPhotos.gallery[14].url,
          label: "Hot tub at last light",
        },
      ],
      images: overlookPhotos.gallery.map((g) => ({ src: g.url, alt: g.alt })),
    },
    amenities: [
      { name: "Private elevator · 3 floors", icon: "elevator" },
      { name: "Floor-to-ceiling stone fireplace", icon: "fireplace" },
      { name: "Private outdoor hot tub", icon: "hottub" },
      { name: "12 ski grabbers in garage", icon: "ski" },
      { name: "Chef's kitchen · quartz island for 7", icon: "kitchen" },
      { name: "Mountain & resort view decks", icon: "view" },
      { name: "Backs to Arapahoe National Forest", icon: "forest" },
      { name: "Designer interiors by Room & Board", icon: "deck" },
      { name: "Ritz-Carlton linens", icon: "linens" },
      { name: "Oversized garage · 4 vehicles", icon: "garage" },
      { name: "Gigabit Wi-Fi throughout", icon: "wifi" },
      { name: "Media den with pull-out", icon: "tv" },
    ],
    bedroomLayout: [
      {
        name: "Mid-Level Primary King Suite",
        bed: "1 King",
        features: [
          "Private fireplace",
          "Five-piece ensuite bath",
          "Walk-in closet",
          "Private deck",
        ],
      },
      {
        name: "Mid-Level King Suite",
        bed: "1 King",
        features: ["Ensuite bath"],
      },
      {
        name: "Mid-Level Den",
        bed: "Queen Pull-Out Couch",
        features: ["Media space"],
      },
      {
        name: "Mid-Level Bunk Room 1",
        bed: "Queen-over-Queen Bunk",
      },
      {
        name: "Mid-Level Bunk Room 2",
        bed: "Queen-over-Queen Bunk",
      },
    ],
    proximity: [
      {
        label: "Winter Park Resort",
        primary: "2 min",
        detail: "Drive · on resort shuttle route",
      },
      {
        label: "Arapahoe National Forest",
        primary: "Direct",
        detail: "Backyard access",
      },
      {
        label: "Free Shuttle Stop",
        primary: "2 min",
        detail: "Walk",
      },
      {
        label: "Downtown Winter Park",
        primary: "5 min",
        detail: "Drive",
      },
      {
        label: "Hideaway Park",
        primary: "5 min",
        detail: "Drive · concerts & festivals",
      },
    ],
    parking: {
      garage: "Oversized garage · fits up to 4 vehicles",
      driveway: "Additional 2 spaces in the driveway",
    },
    hospitality: {
      linens: "Ritz-Carlton linens",
      cleaning: "67-point cleaning inspection between every stay",
      toiletries: "Spa-grade toiletries",
      concierge: "Dedicated local concierge for every detail of your stay",
      furnishings: "Professionally furnished by Room & Board",
      extras:
        "Curated welcome gifts and exclusive partner discounts on snowmobiling, lift tickets, and rentals",
    },
    signatures: [
      "Private elevator with seamless access to all three floors",
      "Top-floor great room with vaulted ceilings, steel accents, and a floor-to-ceiling stone fireplace",
      "Chef's kitchen with quartz island seating for seven",
      "Twelve dedicated ski grabbers in the garage",
      "Outdoor hot tub set against the Continental Divide",
      "Newly built mountain-contemporary architecture in Lakota Northwoods",
    ],
    skiAccess:
      "2-minute drive to Winter Park Resort · on the resort shuttle route · 2-minute walk to free shuttle stop",
    seasonalRates: [
      { label: "Holiday Peak", range: "Dec 20 – Jan 4", nightly: "$3,450" },
      { label: "Ski Season", range: "Dec 5 – Apr 15", nightly: "$2,250" },
      { label: "Summer Alpine", range: "Jun 1 – Sep 15", nightly: "$1,950" },
      {
        label: "Shoulder",
        range: "Apr 16 – May 31, Sep 16 – Dec 4",
        nightly: "$1,650",
      },
    ],
    rating: {
      overall: 5.0,
      reviewCount: 5,
      fiveStarPercent: 100,
      breakdown: {
        cleanliness: 4.8,
        accuracy: 5.0,
        checkin: 5.0,
        communication: 5.0,
        location: 5.0,
        value: 5.0,
      },
      airbnbUrl: "https://www.airbnb.com/rooms/1539102113846206720",
    },
    testimonials: [
      // Drop in real guest quotes here as they come in.
      // Each: { quote, attribution, source: 'Airbnb' | 'Vrbo' | 'Direct' }
    ],
    coordinates: { lat: 39.8868, lng: -105.7625 },
  },
  {
    slug: "summit-haus",
    name: "Summit Haus",
    enclave: "Lakota Northwoods · Winter Park, CO",
    tagline: "Your Winter Park ski escape, perched above the Divide.",
    highlight: "Ski-in proximity · Panoramic Continental Divide views",
    shortDescription:
      "A brand-new 5BR / 5.5BA luxury retreat in Lakota Northwoods with private elevator, ski-in proximity, oversized decks, and 4,500+ sq ft of mountain-contemporary living.",
    longDescription:
      "Welcome to Summit Haus, a Winter Park ski escape where luxury isn't just promised, it's the standard. The home was professionally designed and outfitted throughout with beautiful, modern furnishings from Room & Board, ensuring every space is a haven of sophisticated comfort. Perched high in Winter Park's most coveted Lakota Northwoods enclave, Summit Haus is a brand-new mountain-contemporary retreat featuring a private elevator with access to all three floors, panoramic views, and unbeatable ski-in proximity. This expansive 4,500+ sq ft home offers 5 bedrooms and 5.5 bathrooms, backing directly to the Arapahoe National Forest. From its decks and oversized windows, you'll enjoy sweeping vistas of Winter Park Resort, Mary Jane, and the stunning Continental Divide.",
    bedrooms: 5,
    bathrooms: 5.5,
    maxOccupancy: 16,
    squareFeet: 4500,
    basePrice: 2150,
    pricePrefix: "from",
    hero: {
      video: STOCK_VIDEO_2,
      poster: summitPhotos.hero,
    },
    gallery: {
      videos: [
        {
          src: STOCK_VIDEO_2,
          poster: summitPhotos.hero,
          label: "Cinematic walkthrough",
        },
        {
          src: STOCK_VIDEO_1,
          poster: summitPhotos.gallery[14].url,
          label: "Last light on the Divide",
        },
      ],
      images: summitPhotos.gallery.map((g) => ({ src: g.url, alt: g.alt })),
    },
    amenities: [
      { name: "Private elevator · 3 floors", icon: "elevator" },
      { name: "Massive stone fireplace", icon: "fireplace" },
      { name: "Private outdoor hot tub", icon: "hottub" },
      { name: "12 ski grabbers in garage", icon: "ski" },
      { name: "Chef's kitchen · quartz island", icon: "kitchen" },
      { name: "Continental Divide views", icon: "view" },
      { name: "Backs to Arapahoe National Forest", icon: "forest" },
      { name: "Designer Room & Board furnishings", icon: "deck" },
      { name: "Ritz-Carlton linens", icon: "linens" },
      { name: "Oversized garage · 4 vehicles", icon: "garage" },
      { name: "Spa-inspired bathrooms", icon: "sauna" },
      { name: "Gigabit Wi-Fi throughout", icon: "wifi" },
    ],
    bedroomLayout: [
      {
        name: "Top-Floor King Suite",
        bed: "1 King",
        features: ["Floor 3 · elevator access", "Ensuite bath", "Private deck"],
      },
      {
        name: "Mid-Level Primary King Suite",
        bed: "1 King",
        features: [
          "Private fireplace",
          "Five-piece ensuite bath",
          "Walk-in closet",
          "Private deck",
        ],
      },
      {
        name: "Mid-Level King Suite",
        bed: "1 King",
        features: ["Ensuite bath"],
      },
      {
        name: "Mid-Level Den",
        bed: "Queen Pull-Out Couch",
        features: ["Media space"],
      },
      {
        name: "Mid-Level Bunk Room 1",
        bed: "Queen-over-Queen Bunk",
      },
      {
        name: "Mid-Level Bunk Room 2",
        bed: "Queen-over-Queen Bunk",
      },
    ],
    proximity: [
      {
        label: "Winter Park Resort",
        primary: "2 min",
        detail: "Drive · on resort shuttle route",
      },
      {
        label: "Arapahoe National Forest",
        primary: "Direct",
        detail: "Backyard access",
      },
      {
        label: "Free Shuttle Stop",
        primary: "2 min",
        detail: "Walk",
      },
      {
        label: "Downtown Winter Park",
        primary: "5 min",
        detail: "Drive",
      },
      {
        label: "Hideaway Park",
        primary: "5 min",
        detail: "Drive · concerts & festivals",
      },
    ],
    parking: {
      garage: "Oversized garage · fits up to 4 vehicles",
      driveway: "Additional 2 spaces in the driveway",
    },
    hospitality: {
      linens: "Premium Ritz-Carlton linens & bath amenities",
      cleaning: "Meticulous cleaning inspection between every stay",
      toiletries: "Luxury spa-style toiletries",
      concierge: "Dedicated local concierge service",
      furnishings: "Professionally furnished by Room & Board",
      extras:
        "Curated welcome gifts and exclusive partner discounts on snowmobiling and other activities",
    },
    signatures: [
      "Private elevator with access to all three floors",
      "Top-floor great room with vaulted ceilings, exposed steel beams, and a massive fireplace",
      "Open-concept professional chef's kitchen with quartz island seating",
      "Twelve dedicated ski grabbers in the garage",
      "Private outdoor hot tub with mountain views",
      "Spa-inspired bathrooms throughout",
    ],
    skiAccess:
      "Ski-in proximity to Winter Park Resort · 2-minute drive · on resort shuttle route",
    seasonalRates: [
      { label: "Holiday Peak", range: "Dec 20 – Jan 4", nightly: "$3,750" },
      { label: "Ski Season", range: "Dec 5 – Apr 15", nightly: "$2,450" },
      { label: "Summer Alpine", range: "Jun 1 – Sep 15", nightly: "$2,150" },
      {
        label: "Shoulder",
        range: "Apr 16 – May 31, Sep 16 – Dec 4",
        nightly: "$1,750",
      },
    ],
    rating: {
      overall: 5.0,
      reviewCount: 6,
      fiveStarPercent: 100,
      breakdown: {
        cleanliness: 5.0,
        accuracy: 5.0,
        checkin: 5.0,
        communication: 5.0,
        location: 5.0,
        value: 4.8,
      },
      airbnbUrl: "https://www.airbnb.com/rooms/1534475143700466473",
    },
    testimonials: [],
    coordinates: { lat: 39.8842, lng: -105.7681 },
  },
];

export const getProperty = (slug: string) =>
  properties.find((p) => p.slug === slug);
