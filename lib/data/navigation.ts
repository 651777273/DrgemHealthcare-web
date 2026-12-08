import type {
  FooterConfig,
  FooterCtaConfig,
  LanguageOption,
  MegaMenuCard,
  NavMenuItem,
  SocialLink,
} from "@/lib/types";

export const HEADER_LOGO = {
  src: "/wp-content/uploads/2024/11/DRGEM_Logo.png",
  alt: "DRGEM Healthcare",
  href: "/",
};

export const MEGA_MENU_CARDS: MegaMenuCard[] = [
  {
    id: "stationary-systems",
    title: "Stationary Systems",
    href: "/stationary-system",
    image: "/wp-content/uploads/2025/05/Megamenu_1-3.jpg",
    layout: "tall",
    colGroup: 1,
  },
  {
    id: "mobile-systems",
    title: "Mobile Systems",
    href: "/mobile-system",
    image: "/wp-content/uploads/2025/05/Megamenu_2-3.jpg",
    layout: "tall",
    colGroup: 2,
  },
  {
    id: "digital-imaging-system",
    title: "Digital Imaging System",
    href: "/dr-upgrade-acquidr",
    image: "/wp-content/uploads/2025/05/Megamenu_3-3.jpg",
    layout: "tall",
    colGroup: 3,
  },
  {
    id: "imaging-software",
    title: "Imaging Software",
    href: "/software-radmax",
    image: "/wp-content/uploads/2025/05/Megamenu_4-1.jpg",
    layout: "stacked",
    colGroup: 4,
  },
  {
    id: "pacs",
    title: "PACS",
    href: "/software-gempacs",
    image: "/wp-content/uploads/2025/05/Megamenu_5-1.jpg",
    layout: "stacked",
    colGroup: 4,
  },
  {
    id: "x-ray-training",
    title: "X-ray Training",
    href: "/software-radtrainer",
    image: "/wp-content/uploads/2025/05/Megamenu_6-2.jpg",
    layout: "stacked",
    colGroup: 4,
  },
  {
    id: "veterinary-system",
    title: "Veterinary System",
    href: "/vet-system-vxr-e-ec",
    image: "/wp-content/uploads/2025/05/Megamenu_7-1.jpg",
    layout: "stacked",
    colGroup: 4,
  },
  {
    id: "ultrasound-system",
    title: "Ultrasound System",
    href: "/ultrasound-system",
    image: "/wp-content/uploads/2025/05/Megamenu_8-2.jpg",
    layout: "tall",
    colGroup: 5,
  },
];

export const NAV_ITEMS: NavMenuItem[] = [
  {
    id: "products",
    label: "Products",
    href: "/products",
    hasMegaMenu: true,
    children: [
      { label: "All Products", href: "/products" },
      ...MEGA_MENU_CARDS.map((card) => ({
        label: card.title,
        href: card.href,
      })),
    ],
  },
  {
    id: "support",
    label: "Support",
    href: "/technical-support",
    children: [
      { label: "Technical Support", href: "/technical-support" },
      {
        label: "Service Request Form",
        href: "https://drgem2.my.site.com/servicetep/s/contactsupport",
        isExternal: true,
      },
    ],
  },
  {
    id: "news",
    label: "News",
    href: "/news",
    children: [
      { label: "DRGEM News", href: "/category/drgem-news" },
      { label: "Product Updates", href: "/category/product-updates" },
    ],
  },
  {
    id: "contact-us",
    label: "Contact Us",
    href: "/request-a-quote",
    children: [
      { label: "Request a Quote", href: "/request-a-quote" },
      { label: "Global Network", href: "/global-network" },
    ],
  },
  {
    id: "about-us",
    label: "About Us",
    href: "/about-us",
    children: [
      { label: "About Us", href: "/about-us" },
      { label: "Upcoming Events", href: "/upcoming-events" },
      { label: "Our Commitment", href: "/our-commitment" },
    ],
  },
];

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: "en",
    locale: "en_US",
    label: "English",
    nativeLabel: "English",
    flagCode: "us",
    href: "/",
    isDefault: true,
  },
  {
    code: "ko",
    locale: "ko_KR",
    label: "Korean",
    nativeLabel: "한국어",
    flagCode: "kr",
    href: "/ko",
  },
  {
    code: "es",
    locale: "es_ES",
    label: "Spanish",
    nativeLabel: "Español",
    flagCode: "es",
    href: "/es",
  },
  {
    code: "ru",
    locale: "ru_RU",
    label: "Russian",
    nativeLabel: "Русский",
    flagCode: "ru",
    href: "/ru",
  },
  {
    code: "fr",
    locale: "fr_FR",
    label: "French",
    nativeLabel: "Français",
    flagCode: "fr",
    href: "/fr",
  },
  {
    code: "tr",
    locale: "tr_TR",
    label: "Turkish",
    nativeLabel: "Türkçe",
    flagCode: "tr",
    href: "/tr",
  },
  {
    code: "th",
    locale: "th",
    label: "Thai",
    nativeLabel: "ไทย",
    flagCode: "th",
    href: "/th",
  },
  {
    code: "hi",
    locale: "hi_IN",
    label: "Hindi",
    nativeLabel: "हिन्दी",
    flagCode: "in",
    href: "/hi",
  },
  {
    code: "id",
    locale: "id_ID",
    label: "Indonesian",
    nativeLabel: "Bahasa Indonesia",
    flagCode: "id",
    href: "/id",
  },
  {
    code: "ja",
    locale: "ja",
    label: "Japanese",
    nativeLabel: "日本語",
    flagCode: "jp",
    href: "/ja",
  },
  {
    code: "zh",
    locale: "zh_CN",
    label: "Chinese",
    nativeLabel: "中文",
    flagCode: "cn",
    href: "/zh",
  },
  {
    code: "vi",
    locale: "vi",
    label: "Vietnamese",
    nativeLabel: "Tiếng Việt",
    flagCode: "vn",
    href: "/vi",
  },
];

export const HEADER_CTA = {
  label: "Contact Us",
  href: "/request-a-quote",
};

export const PARTNER_LOGIN_LINK = {
  label: "Partner Login",
  href: "http://partner.drgemhealthcare.com/",
  isExternal: true,
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "linkedin",
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/drgem",
    ariaLabel: "DRGEM Corporation on LinkedIn",
  },
  {
    id: "facebook",
    name: "Facebook",
    href: "https://www.facebook.com/drgemglobal",
    ariaLabel: "DRGEM Corporation on Facebook",
  },
  {
    id: "instagram",
    name: "Instagram",
    href: "https://www.instagram.com/drgem.global",
    ariaLabel: "DRGEM Corporation on Instagram",
  },
  {
    id: "x",
    name: "X",
    href: "https://x.com/drgemhealthcare",
    ariaLabel: "DRGEM Corporation on X",
  },
  {
    id: "youtube",
    name: "YouTube",
    href: "https://www.youtube.com/@drgemhealthcare",
    ariaLabel: "DRGEM Corporation on YouTube",
  },
];

export const FOOTER_CTA_CONFIG: FooterCtaConfig = {
  heading: "Get in Touch with DRGEM",
  subtitle:
    "Interested in our products? Let us help you find the perfect solution for your needs. Connect with us today!",
  buttonLabel: "Contact Us",
  buttonHref: "/request-a-quote",
  backgroundImage: "/wp-content/uploads/2024/11/Main_layout_footer_pc_2560.jpg",
};

export const FOOTER_CONFIG: FooterConfig = {
  logoPath:
    "/wp-content/uploads/elementor/thumbs/DRGEM_Logo_w-r76pu6aatq3i6db6ftoytdn5vjp51em28dzfhal3dq.png",
  tagline:
    "DRGEM is a leading global provider of innovative diagnostic X-ray systems.",
  menuLinks: [
    { label: "Products", href: "/products" },
    { label: "News", href: "/news" },
    { label: "Support", href: "/technical-support" },
    { label: "Contact Us", href: "/request-a-quote" },
    { label: "About Us", href: "/about-us" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Ethics", href: "/ethics" },
  ],
  hqAddress: {
    label: "HQ / R&D",
    postalCode: "14322",
    address:
      "(14322) 7F/13F, E-B/D Gwangmyeong Techno-Park, 60 Haan-ro, Gwangmyeong-si, Gyeonggi-do, Korea",
  },
  factoryAddress: {
    label: "Factory",
    postalCode: "39536",
    address:
      "(39536) 213, Saneopdanji-ro, Eomo-myeon, Gimcheon-si, Gyeongsangbuk-do, Korea",
  },
  contactPhone: "+82-2-869-8566",
  contactEmail: "sales@drgemhealthcare.com",
  domesticDistributor: {
    label: "Domestic Sales Distributor",
    companyName: "Medigem Co., Ltd.",
    phone: "1533-2889",
    email: "domestic@medigem.co.kr",
  },
  copyright: "Copyright© DRGEM Corporation. All Rights Reserved",
};
