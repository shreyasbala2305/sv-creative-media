// data/portfolioItems.ts

export type PortfolioCategory =
  | "all"
  | "logo"
  | "brochure"
  | "menu"
  | "packaging"
  | "social"
  | "visiting-card";

export type PortfolioItem = {
  id: string;
  brand: string;
  category: Exclude<PortfolioCategory, "all">;
  images: string[]; // multiple images per brand
};

export const portfolioItems: PortfolioItem[] = [
  {
    id: "natural-icecream",
    brand: "Natural Icecream",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (2).jpg",
      "/assets/images/portfolio/Social media/Post (3).jpg",
      "/assets/images/portfolio/Social media/Post (4).jpg",
      "/assets/images/portfolio/Social media/Post (5).jpg",
      "/assets/images/portfolio/Social media/Post (6).jpg",
      "/assets/images/portfolio/Social media/Post (7).jpg",
      "/assets/images/portfolio/Social media/Post (8).jpg",
      "/assets/images/portfolio/Social media/Post (9).jpg",
      "/assets/images/portfolio/Social media/Post (10).jpg",
    ],
  },
  {
    id: "brand-logo-1",
    brand: "Coffe Secret",
    category: "logo",
    images: ["/assets/images/portfolio/Logo/Logo-2.jpg"],
  },
  {
    id: "restaurant-menu-1",
    brand: "High Bar",
    category: "menu",
    images: [
      "/assets/images/portfolio/Menu/1.jpg",
      "/assets/images/portfolio/Menu/2.jpg",
      "/assets/images/portfolio/Menu/3.jpg",
      "/assets/images/portfolio/Menu/4.jpg",
      "/assets/images/portfolio/Menu/5.jpg"
    ],
  },
  {
    id: "race-academy",
    brand: "RACE Academy",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (112).jpg",
      "/assets/images/portfolio/Social media/Post (136).jpg",
      "/assets/images/portfolio/Social media/Post (179).jpg",
      "/assets/images/portfolio/Social media/Post (187).jpg",
      "/assets/images/portfolio/Social media/Post (224).jpg",
    ],
  },
  {
    id: "zero-zhanzhat",
    brand: "Zero Zhanjat",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (93).jpg"
    ],
  },
  {
    id: "brand-logo-1",
    brand: "Anisha Resort and Restaurent",
    category: "logo",
    images: ["/assets/images/portfolio/Logo/Logo-1.jpg"],
  },
  {
    id: "highview-restaurent",
    brand: "Highview Restaurent",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (75).jpg",
      "/assets/images/portfolio/Social media/Post (81).jpg",
      "/assets/images/portfolio/Social media/Post (130).jpg",
      "/assets/images/portfolio/Social media/Post (146).jpg",
      "/assets/images/portfolio/Social media/Post (158).jpg",
    ],
  },
  {
    id: "restaurant-menu-2",
    brand: "S'Cube Restuarent",
    category: "menu",
    images: [
      "/assets/images/portfolio/Menu/Banquet menu cover.jpg",
      "/assets/images/portfolio/Menu/Banquet menu 1.jpg",
      "/assets/images/portfolio/Menu/Banquet menu 2.jpg",
    ],
  },
  {
    id: "little-escape",
    brand: "Little Escape",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (55).jpg",
      "/assets/images/portfolio/Social media/Post (56).jpg",
      "/assets/images/portfolio/Social media/Post (72).jpg",
      "/assets/images/portfolio/Social media/Post (73).jpg",
      "/assets/images/portfolio/Social media/Post (81).jpg",
      "/assets/images/portfolio/Social media/Post (92).jpg",
      "/assets/images/portfolio/Social media/Post (116).jpg",
    ],
  },
  {
    id: "brochure-ews",
    brand: "EWS",
    category: "brochure",
    images: [
      "/assets/images/portfolio/Brochure/Broucher-1.jpg",
      "/assets/images/portfolio/Brochure/Broucher-2.jpg",
      "/assets/images/portfolio/Brochure/Broucher-3.jpg",
      "/assets/images/portfolio/Brochure/Broucher-4.jpg",
      "/assets/images/portfolio/Brochure/Broucher-5.jpg",
      "/assets/images/portfolio/Brochure/Broucher-6.jpg",
    ],
  },
  {
    id: "packaging-1",
    brand: "Ilac",
    category: "packaging",
    images: [
      "/assets/images/portfolio/Packging/Mockup-1.jpg",
      "/assets/images/portfolio/Packging/Mockup-2.jpg",
      "/assets/images/portfolio/Packging/Mockup-3.jpg",
    ],
  },
  {
    id: "coffee-secrets",
    brand: "Coffee Secrets",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (95).jpg",
      "/assets/images/portfolio/Social media/Post (110).jpg",
      "/assets/images/portfolio/Social media/Post (160).jpg",
    ],
  },
  {
    id: "brand-logo-3",
    brand: "Ilac Naurals",
    category: "logo",
    images: ["/assets/images/portfolio/Logo/Logo-3.jpg"],
  },
  {
    id: "visting-card-1",
    brand: "VK Bullions",
    category: "visiting-card",
    images: ["/assets/images/portfolio/Visting Card/Card 1.jpg"],
  },
  {
    id: "restaurant-menu-3",
    brand: "Coffee Secrets",
    category: "menu",
    images: [
      "/assets/images/portfolio/Menu/Coffee Menu 1.jpg",
      "/assets/images/portfolio/Menu/Coffee Menu 2.jpg",
    ],
  },
  {
    id: "ilac-naturals",
    brand: "Ilac Naturals",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (89).jpg",
      "/assets/images/portfolio/Social media/Post (97).jpg",
      "/assets/images/portfolio/Social media/Post (106).jpg",
      "/assets/images/portfolio/Social media/Post (115).jpg",
      "/assets/images/portfolio/Social media/Post (132).jpg",
      "/assets/images/portfolio/Social media/Post (164).jpg",
      "/assets/images/portfolio/Social media/Post (169).jpg",
      "/assets/images/portfolio/Social media/Post (241).jpg",
      "/assets/images/portfolio/Social media/Post (242).jpg",
      // "/assets/images/portfolio/Social media/Post (243).jpg",
    ],
  },
  {
    id: "brochure-zero-jhanjhat",
    brand: "Zero Jhanjhat",
    category: "brochure",
    images: [
      "/assets/images/portfolio/Brochure/Broucher-7.jpg",
      "/assets/images/portfolio/Brochure/Broucher-10.jpg",
      "/assets/images/portfolio/Brochure/Broucher-15.jpg",
      "/assets/images/portfolio/Brochure/Broucher-16.jpg",
    ],
  },
  {
    id: "packaging-2",
    brand: "Sphurti",
    category: "packaging",
    images: [
      "/assets/images/portfolio/Packging/Packet 1 - Lemon tea.jpg",
      "/assets/images/portfolio/Packging/Packet 2 -Healthy Tea.jpg",
      "/assets/images/portfolio/Packging/Packet 3 -Immunity Booster Tea.jpg",
      "/assets/images/portfolio/Packging/Packet 4 -Rose Tea.jpg",
    ],
  },
  {
    id: "restaurant-menu-4",
    brand: "Shivvba Idli",
    category: "menu",
    images: [
      "/assets/images/portfolio/Menu/Edili menu page 1.jpg",
      "/assets/images/portfolio/Menu/Edili menu page 2.jpg",
      "/assets/images/portfolio/Menu/Edili menu page 3.jpg",
    ],
  },
  {
    id: "flora-inn-hotel",
    brand: "Flora Inn Hotel",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (11).jpg",
      "/assets/images/portfolio/Social media/Post (13).jpg",
      "/assets/images/portfolio/Social media/Post (15).jpg",
      "/assets/images/portfolio/Social media/Post (17).jpg",
      "/assets/images/portfolio/Social media/Post (24).jpg",
      "/assets/images/portfolio/Social media/Post (33).jpg",
      "/assets/images/portfolio/Social media/Post (42).jpg",
      "/assets/images/portfolio/Social media/Post (48).jpg",
    ],
  },
  {
    id: "brand-logo-4",
    brand: "Investments 99",
    category: "logo",
    images: ["/assets/images/portfolio/Logo/Logo-4.jpg"],
  },
  {
    id: "restaurant-menu-5",
    brand: "The Eggwich Story",
    category: "menu",
    images: [
      "/assets/images/portfolio/Menu/Menu 1.jpg",
      "/assets/images/portfolio/Menu/Menu page 2.jpg",
    ],
  },
  {
    id: "brochure-bkc",
    brand: "BKC",
    category: "brochure",
    images: [
      "/assets/images/portfolio/Brochure/Broucher-9.jpg",
      "/assets/images/portfolio/Brochure/Broucher-17.jpg",
      "/assets/images/portfolio/Brochure/Broucher-18.jpg",
      "/assets/images/portfolio/Brochure/Broucher-19.jpg",
      "/assets/images/portfolio/Brochure/Broucher-20.jpg",
      "/assets/images/portfolio/Brochure/Broucher-21.jpg",
    ],
  },
  {
    id: "kathane-jwellers",
    brand: "Kathane Jwellers",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (80).jpg",
      "/assets/images/portfolio/Social media/Post (91).jpg",
      "/assets/images/portfolio/Social media/Post (98).jpg",
    ],
  },
  {
    id: "packaging-3",
    brand: "Sphurti",
    category: "packaging",
    images: [
      "/assets/images/portfolio/Packging/Products_Mockup_.jpg",
      "/assets/images/portfolio/Packging/Products_Mockup_1.jpg",
      "/assets/images/portfolio/Packging/Products_Mockup_2.jpg",
    ],
  },
  {
    id: "brand-logo-5",
    brand: "FOWS",
    category: "logo",
    images: ["/assets/images/portfolio/Logo/Logo-5.jpg"],
  },
  {
    id: "restaurant-menu-6",
    brand: "Naruto Cafe",
    category: "menu",
    images: [
      "/assets/images/portfolio/Menu/Naruto cafe menu mockup.jpg",
      "/assets/images/portfolio/Menu/Naruto cafe menu mockup-1.jpg",
      "/assets/images/portfolio/Menu/Naruto cafe menu mockup-2.jpg",
      "/assets/images/portfolio/Menu/Naruto cafe menu mockup-3.jpg",
      "/assets/images/portfolio/Menu/Naruto cafe menu mockup-4.jpg",
      "/assets/images/portfolio/Menu/Naruto cafe menu mockup-5.jpg",
      "/assets/images/portfolio/Menu/Naruto cafe menu mockup-6.jpg",
      "/assets/images/portfolio/Menu/Naruto cafe menu mockup-7.jpg",
    ],
  },
  {
    id: "scube-restaurent",
    brand: "Scube Restaurent",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (83).jpg",
      "/assets/images/portfolio/Social media/Post (102).jpg",
      "/assets/images/portfolio/Social media/Post (144).jpg",
      "/assets/images/portfolio/Social media/Post (145).jpg",
      "/assets/images/portfolio/Social media/Post (157).jpg",
      "/assets/images/portfolio/Social media/Post (206).jpg",
    ],
  },
  {
    id: "restaurant-menu-7",
    brand: "The Sandwich Shop",
    category: "menu",
    images: [
      "/assets/images/portfolio/Menu/Sandwich new logo mockup_.jpg",
      "/assets/images/portfolio/Menu/Sandwich new logo mockup_ 2.jpg",
    ],
  },
  {
    id: "the-indian-eatery",
    brand: "The Indian Eatery",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (57).jpg",
      "/assets/images/portfolio/Social media/Post (56).jpg",
      "/assets/images/portfolio/Social media/Post (72).jpg",
      "/assets/images/portfolio/Social media/Post (73).jpg",
      "/assets/images/portfolio/Social media/Post (81).jpg",
      "/assets/images/portfolio/Social media/Post (92).jpg",
      "/assets/images/portfolio/Social media/Post (116).jpg",
    ],
  },
  {
    id: "brand-logo-6",
    brand: "VK Bullions",
    category: "logo",
    images: ["/assets/images/portfolio/Logo/Logo-6.jpg"],
  },
  {
    id: "vagbhatt",
    brand: "Vaghbhatt",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (12).jpg",
      "/assets/images/portfolio/Social media/Post (16).jpg",
      "/assets/images/portfolio/Social media/Post (18).jpg",
      "/assets/images/portfolio/Social media/Post (21).jpg",
      "/assets/images/portfolio/Social media/Post (23).jpg",
      "/assets/images/portfolio/Social media/Post (29).jpg",
      "/assets/images/portfolio/Social media/Post (35).jpg",
      "/assets/images/portfolio/Social media/Post (44).jpg",
      "/assets/images/portfolio/Social media/Post (43).jpg",
    ],
  },
  {
    id: "packaging-4",
    brand: "TSI",
    category: "packaging",
    images: [
      "/assets/images/portfolio/Packging/Packaging.jpg",
      "/assets/images/portfolio/Packging/Packaging.jpg",
      "/assets/images/portfolio/Packging/packaging mockup 2 of Traditional soul of india.jpg",
      "/assets/images/portfolio/Packging/packaging mockup 3of Traditional soul of india.jpg",
    ],
  },
  {
    id: "brand-logo-7",
    brand: "DLS",
    category: "logo",
    images: ["/assets/images/portfolio/Logo/Logo-7.jpg"],
  },
  {
    id: "visting-card-2",
    brand: "The Fit Chase",
    category: "visiting-card",
    images: ["/assets/images/portfolio/Visting Card/Card 2.jpg"],
  },
  {
    id: "brochure-pride",
    brand: "Pride",
    category: "brochure",
    images: [
      "/assets/images/portfolio/Brochure/Broucher-13.jpg",
      "/assets/images/portfolio/Brochure/Broucher-14.jpg",
      "/assets/images/portfolio/Brochure/Broucher-22.jpg",
    ],
  },
  {
    id: "brand-logo-8",
    brand: "The Burger Guys",
    category: "logo",
    images: ["/assets/images/portfolio/Logo/Logo-8.jpg"],
  },
  {
    id: "magnum-pathology",
    brand: "Magnum Pathology",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (104).jpg",
      "/assets/images/portfolio/Social media/Post (113).jpg",
      "/assets/images/portfolio/Social media/Post (119).jpg",
      "/assets/images/portfolio/Social media/Post (165).jpg",
      "/assets/images/portfolio/Social media/Post (220).jpg",
    ],
  },
  {
    id: "brand-logo-11",
    brand: "Anukrupa Venture",
    category: "logo",
    images: ["/assets/images/portfolio/Logo/Logo-11.jpg"],
  },
  {
    id: "brochure-zeo-jhanjhat-flyer",
    brand: "Zero Jhanjhat",
    category: "brochure",
    images: [
      "/assets/images/portfolio/Brochure/Flyer-3.jpg",
      "/assets/images/portfolio/Brochure/Flyer-3(2).jpg",
    ],
  },
  {
    id: "packaging-5",
    brand: "Shivaba Idli",
    category: "packaging",
    images: [
      "/assets/images/portfolio/Packging/Banner 10x10.jpg",
    ],
  },
  {
    id: "naruto-cafe",
    brand: "Naruto Cafe",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (60).jpg",
      "/assets/images/portfolio/Social media/Post (61).jpg",
      "/assets/images/portfolio/Social media/Post (63).jpg",
      "/assets/images/portfolio/Social media/Post (65).jpg",
      "/assets/images/portfolio/Social media/Post (66).jpg",
      "/assets/images/portfolio/Social media/Post (67).jpg",
      "/assets/images/portfolio/Social media/Post (68).jpg",
      "/assets/images/portfolio/Social media/Post (69).jpg",
    ],
  },
  {
    id: "brand-logo-12",
    brand: "Donjo Cafe and Restaurent",
    category: "logo",
    images: ["/assets/images/portfolio/Logo/Logo-12.jpg"],
  },
  {
    id: "jharana",
    brand: "Jharana",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (79).jpg",
      "/assets/images/portfolio/Social media/Post (90).jpg",
      "/assets/images/portfolio/Social media/Post (99).jpg",
      "/assets/images/portfolio/Social media/Post (107).jpg",
      "/assets/images/portfolio/Social media/Post (114).jpg",
    ],
  },
  {
    id: "brochure-aristo",
    brand: "Aristo Ventures",
    category: "brochure",
    images: [
      "/assets/images/portfolio/Brochure/Broucher-12.jpg",
    ],
  },
  {
    id: "restaurant-menu-7",
    brand: "S'Cube Restaurent",
    category: "menu",
    images: [
      "/assets/images/portfolio/Menu/Table mat mockup 1080.jpg",
    ],
  },
  {
    id: "hotel-darshan-towers",
    brand: "Hotel Darshan Towers",
    category: "social",
    images: [
      "/assets/images/portfolio/Social media/Post (14).jpg",
      "/assets/images/portfolio/Social media/Post (20).jpg",
      "/assets/images/portfolio/Social media/Post (22).jpg",
      "/assets/images/portfolio/Social media/Post (25).jpg",
      "/assets/images/portfolio/Social media/Post (28).jpg",
      "/assets/images/portfolio/Social media/Post (31).jpg",
      "/assets/images/portfolio/Social media/Post (76).jpg",
    ],
  },
  {
    id: "brochure-aristo-flyer",
    brand: "Aristo Ventures",
    category: "brochure",
    images: [
      "/assets/images/portfolio/Brochure/Flyer-1.jpg",
      "/assets/images/portfolio/Brochure/Flyer-2.jpg",
    ],
  },
  {
    id: "brand-logo-13",
    brand: "Baid Enterprises",
    category: "logo",
    images: ["/assets/images/portfolio/Logo/Logo-13.jpg"],
  },
];
