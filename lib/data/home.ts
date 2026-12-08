export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  desktopImage: string;
  mobileImage: string;
  alt: string;
}

export interface HomeProductCard {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
}

export interface HomeNewsPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  alt: string;
  slug: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "raymo",
    title: "RAYMO",
    subtitle: "Mobile Digital X-ray System",
    description:
      "DRGEM’s next-generation mobile X-ray combines compact design, intelligent AI-powered features, and a full range of clinical capabilities.",
    ctaLabel: "Learn More",
    ctaHref: "/raymo",
    desktopImage: "/wp-content/uploads/2026/08/Main_bn_9.jpg",
    mobileImage: "/wp-content/uploads/2026/08/Main_bn_m_9.jpg",
    alt: "RAYMO Mobile Digital X-ray System",
  },
  {
    id: "auto-positioning-system",
    title: "Auto Positioning System",
    subtitle: "Premium Digital X-ray System",
    description:
      "Auto Positioning System offers fully automated tracking and positioning for the wall stand and table, enhancing workflow efficiency and patient care.",
    ctaLabel: "Learn More",
    ctaHref: "/auto-positioning-system",
    desktopImage: "/wp-content/uploads/2026/08/Main_bn_4-1.jpg",
    mobileImage: "/wp-content/uploads/2026/08/Main_bn_m_4-1.jpg",
    alt: "Auto Positioning System Premium Digital X-ray System",
  },
  {
    id: "topaz",
    title: "TOPAZ",
    subtitle: "Mobile Digital X-ray System",
    description:
      "TOPAZ is a mobile digital X-ray system designed for smooth maneuverability with clear view ahead while moving, enhancing workflow in any setting.",
    ctaLabel: "Learn More",
    ctaHref: "/topaz",
    desktopImage: "/wp-content/uploads/2026/08/Main_bn_3.jpg",
    mobileImage: "/wp-content/uploads/2026/08/Main_bn_m_3.jpg",
    alt: "TOPAZ Mobile Digital X-ray System",
  },
  {
    id: "gxr-sd-series",
    title: "Premium Ceiling Suspended System",
    subtitle: "GXR-SD Series",
    description:
      "Ceiling-Suspended X-ray Systems offer flexible, precise positioning for efficient imaging. Ideal for busy radiography settings, they optimize space, enhance workflow, and deliver high-quality diagnostic images.",
    ctaLabel: "Learn More",
    ctaHref: "/gxr-sd-series",
    desktopImage: "/wp-content/uploads/2026/08/Main_bn_2.jpg",
    mobileImage: "/wp-content/uploads/2026/08/Main_bn_m_2.jpg",
    alt: "Premium Ceiling Suspended X-ray System GXR-SD Series",
  },
  {
    id: "gxr-s-series",
    title: "Floor Mounted System",
    subtitle: "GXR-S Series",
    description:
      "Floor-Mounted X-ray Systems provide stable, space-efficient imaging with flexible positioning. They are cost-effective, easy to install, and ideal for versatile diagnostic needs.",
    ctaLabel: "Learn More",
    ctaHref: "/gxr-s-series",
    desktopImage: "/wp-content/uploads/2026/08/Main_bn_1.jpg",
    mobileImage: "/wp-content/uploads/2026/08/Main_bn_m_1.jpg",
    alt: "Floor Mounted X-ray System GXR-S Series",
  },
  {
    id: "promo",
    title: "PROMO",
    subtitle: "Manual Mobile X-ray System",
    description:
      "PROMO enables positioning flexibility, stable mobility, and seamless workflow, ensuring high-quality images every time.",
    ctaLabel: "Learn More",
    ctaHref: "/promo",
    desktopImage: "/wp-content/uploads/2026/08/Main_bn_5.jpg",
    mobileImage: "/wp-content/uploads/2026/08/Main_bn_m_5.jpg",
    alt: "PROMO Manual Mobile X-ray System",
  },
  {
    id: "jade",
    title: "JADE",
    subtitle: "Mobile & Portable X-ray System",
    description:
      "JADE is a highly versatile mobile and portable X-ray system, suitable for a wide range of clinical applications.",
    ctaLabel: "Learn More",
    ctaHref: "/jade",
    desktopImage: "/wp-content/uploads/2025/06/Main_bn_6.jpg",
    mobileImage: "/wp-content/uploads/2025/06/Main_bn_m_6.jpg",
    alt: "JADE Mobile and Portable X-ray System",
  },
  {
    id: "vxr-e-ec",
    title: "VXR-E/EC Series",
    subtitle: "Veterinary X-ray System",
    description:
      "VXR-E/EC is a compact, efficient veterinary X-ray system offering powerful imaging, advanced diagnostic tools, and user-friendly design for precise and reliable performance.",
    ctaLabel: "Learn More",
    ctaHref: "/vet-system-vxr-e-ec",
    desktopImage: "/wp-content/uploads/2025/06/Main_bn_7-2.jpg",
    mobileImage: "/wp-content/uploads/2025/06/Main_bn_m_7-2.jpg",
    alt: "VXR-E/EC Series Veterinary X-ray System",
  },
  {
    id: "radmax",
    title: "RADMAX",
    subtitle: "Digital Imaging Software",
    description:
      "Developed by DRGEM, RADMAX provides top imaging quality at reduced doses, offering retrofit compatibility with a variety of X-ray systems.",
    ctaLabel: "Learn More",
    ctaHref: "/software-radmax",
    desktopImage: "/wp-content/uploads/2025/06/Main_bn_8-2.jpg",
    mobileImage: "/wp-content/uploads/2025/06/Main_bn_m_8-2.jpg",
    alt: "RADMAX Digital Imaging Software",
  },
];

export const PRODUCTS_SECTION = {
  heading: "Our Products",
  intro:
    "DRGEM delivers a diverse product line of stationary and mobile X-ray systems designed for medical and veterinary use. Our solutions combine cutting-edge technology and intuitive software to ensure reliable performance and superior imaging quality in any clinical environment.",
  ctaLabel: "Explore Complete Lineup",
  ctaHref: "/products",
};

export const HOME_PRODUCTS: HomeProductCard[] = [
  {
    id: "stationary-systems",
    title: "Stationary Systems",
    description:
      "Built for fixed use, these systems deliver high quality imaging, smooth workflow, and reliable performance for hospitals and clinics.",
    image: "/wp-content/uploads/2025/06/Sub1_bn_1.jpg",
    alt: "DRGEM Stationary X-ray Systems",
    href: "/stationary-system",
  },
  {
    id: "mobile-systems",
    title: "Mobile Systems",
    description:
      "Perfect for bedside and patient room use, these systems deliver smooth on-site imaging and fast setup for better workflow.",
    image: "/wp-content/uploads/2026/02/Sub1_bn_2.jpg",
    alt: "DRGEM Mobile X-ray Systems",
    href: "/mobile-system",
  },
  {
    id: "digital-imaging-system",
    title: "Digital Imaging System",
    description:
      "AcquiDR provides accurate diagnostic images using a flat panel detector and imaging workstation powered by RADMAX software.",
    image: "/wp-content/uploads/2026/08/Sub1_bn_3.jpg",
    alt: "DRGEM Digital Imaging System AcquiDR",
    href: "/dr-upgrade-acquidr",
  },
  {
    id: "imaging-software",
    title: "Imaging Software",
    description:
      "Enhances diagnostics with advanced processing, AI tools, stitching, and dose management for improved imaging and workflow.",
    image: "/wp-content/uploads/2025/11/Sub1_bn_5.jpg",
    alt: "DRGEM RADMAX Imaging Software",
    href: "/software-radmax",
  },
  {
    id: "pacs",
    title: "PACS",
    description:
      "GEMPACS is the ideal choice for healthcare providers who need a simple, effective, and budget-friendly PACS.",
    image: "/wp-content/uploads/2026/03/Sub1_bn_5.jpg",
    alt: "DRGEM GEMPACS Picture Archiving and Communication System",
    href: "/software-gempacs",
  },
  {
    id: "radtrainer",
    title: "RadTrainer",
    description:
      "A radiography training solution that enables students to learn the full X-ray room workflow safely, without X-ray exposure.",
    image: "/wp-content/uploads/2026/03/Sub1_bn_6.jpg",
    alt: "DRGEM RadTrainer Radiography Training Solution",
    href: "/software-radtrainer",
  },
  {
    id: "veterinary-system",
    title: "Veterinary System",
    description:
      "Designed for veterinary use, the system deliver precise animal imaging, easy operation, and a compact design with tools for various exams.",
    image: "/wp-content/uploads/2025/06/Sub1_bn_3.jpg",
    alt: "DRGEM Veterinary X-ray System",
    href: "/vet-system-vxr-e-ec",
  },
  {
    id: "ultrasound-system",
    title: "Ultrasound System",
    description:
      "DRGEM’s ultrasound systems provide reliable imaging and efficient workflow across a wide range of clinical applications.",
    image: "/wp-content/uploads/2026/05/Sub1_bn_7.jpg",
    alt: "DRGEM Ultrasound System",
    href: "/ultrasound-system",
  },
];

export const NEWS_SECTION = {
  heading: "Latest DRGEM News",
  subtitle:
    "Stay updated with our latest news on events, products, and advancements in digital radiography",
};

export const HOME_NEWS_POSTS: HomeNewsPost[] = [
  {
    id: "rsna-2026-wrap-up",
    title: "DRGEM Wraps Up RSNA 2026 in Chicago",
    date: "December 3, 2026",
    excerpt:
      "DRGEM has concluded its participation in RSNA 2026, held from November 29 to December 2 at McCormick Place in Chicago, connecting with global imaging professionals and partners.",
    image: "/wp-content/uploads/2026/12/1795967352706_보정_정방형.jpg",
    alt: "DRGEM Wraps Up RSNA 2026 in Chicago",
    slug: "drgem-wraps-up-rsna-2026-in-chicago",
  },
  {
    id: "rsna-2026-day-one",
    title: "DRGEM at RSNA 2026: A Look at Day One",
    date: "November 30, 2026",
    excerpt:
      "DRGEM welcomed visitors on the first day of RSNA 2026, offering an opportunity to explore four new X-ray systems and live demonstrations in person.",
    image:
      "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_1_정방형-scaled.jpg",
    alt: "DRGEM at RSNA 2026 Day One",
    slug: "drgem-at-rsna-2026-a-look-at-day-one",
  },
  {
    id: "sneak-peek-cutyx",
    title: "A Sneak Peek at DRGEM’s CutyX",
    date: "November 24, 2026",
    excerpt:
      "Introducing CutyX, a lightweight, battery-powered handheld X-ray system delivering powerful imaging performance in a compact portable design.",
    image: "/wp-content/uploads/2026/11/RSNA_CUTYX_thum.jpg",
    alt: "A Sneak Peek at DRGEM CutyX",
    slug: "a-sneak-peek-at-drgems-cutyx",
  },
  {
    id: "sneak-peek-slimx",
    title: "A Sneak Peek at DRGEM’s SLIMX",
    date: "November 18, 2026",
    excerpt:
      "Discover SLIMX, a compact, simple, and cost-effective straight-arm radiography system engineered for tight clinical spaces and flexible positioning.",
    image: "/wp-content/uploads/2026/11/RSNA_SLIMX_thum.jpg",
    alt: "A Sneak Peek at DRGEM SLIMX",
    slug: "a-sneak-peek-at-drgems-slimx",
  },
  {
    id: "knu-forum-2026",
    title: "DRGEM CEO Highlights Innovation at KNU Forum",
    date: "November 13, 2026",
    excerpt:
      "DRGEM CEO J.B. Park delivered a presentation on technological innovation at Kyungpook National University’s 80th Anniversary Faculty Forum in Daegu.",
    image: "/wp-content/uploads/2026/11/경북대행사_6썸네일.jpg",
    alt: "DRGEM CEO Highlights Innovation at KNU Forum",
    slug: "drgem-ceo-highlights-innovation-at-knu-forum",
  },
  {
    id: "sneak-peek-podix",
    title: "A Sneak Peek at DRGEM’s PODIX",
    date: "November 11, 2026",
    excerpt:
      "Preview PODIX, DRGEM’s dedicated patient-friendly podiatry X-ray system designed with low step-in access for comfortable foot and ankle imaging.",
    image: "/wp-content/uploads/2026/11/RSNA_PODIX_thum.jpg",
    alt: "A Sneak Peek at DRGEM PODIX",
    slug: "a-sneak-peek-at-drgems-podix",
  },
  {
    id: "sneak-peek-ap-crest",
    title: "A Sneak Peek at DRGEM’s AP CREST",
    date: "November 3, 2026",
    excerpt:
      "Meet AP CREST, DRGEM’s advanced auto-positioning X-ray system featuring simultaneous 5-axis movement and Power Assist for effortless workflow.",
    image: "/wp-content/uploads/2026/11/RSNA_APCrest_thum-1.jpg",
    alt: "A Sneak Peek at DRGEM AP CREST",
    slug: "a-sneak-peek-at-drgems-ap-crest",
  },
  {
    id: "krta-61st-recap",
    title: "DRGEM Successfully Participates in the 61st KRTA Conference",
    date: "October 31, 2026",
    excerpt:
      "DRGEM participated in the 61st Korean Radiological Technologists Association conference at Songdo Convensia in Incheon, connecting with radiology specialists.",
    image:
      "/wp-content/uploads/2026/10/KakaoTalk_20261031_135225640_08-e1793425091492.jpg",
    alt: "DRGEM at the 61st KRTA Conference",
    slug: "drgem-at-krta-conference",
  },
  {
    id: "kimes-busan-2026",
    title: "DRGEM at KIMES BUSAN 2026",
    date: "October 24, 2026",
    excerpt:
      "DRGEM showcased its latest diagnostic X-ray solutions at BEXCO in Busan during KIMES BUSAN 2026, engaging healthcare partners and visitors.",
    image:
      "/wp-content/uploads/2026/10/KakaoTalk_20261024_145107922_03-e1792827015100.jpg",
    alt: "DRGEM at KIMES BUSAN 2026",
    slug: "drgem-at-kimes-busan-2026",
  },
  {
    id: "krta-61st-invitation",
    title: "DRGEM to Participate in the 61st KRTA Conference",
    date: "October 22, 2026",
    excerpt:
      "DRGEM announces its participation in the 61st KRTA Conference, presenting innovative digital radiography technologies and clinical workflow solutions.",
    image:
      "/wp-content/uploads/2026/10/2026_대한방사선사학술대회_invitation_thum.jpg",
    alt: "DRGEM Invitation to the 61st KRTA Conference",
    slug: "drgem-to-participate-in-the-61st-krta-conference",
  },
];

export const WHY_CHOOSE_SECTION = {
  heading: "Why Choose DRGEM?",
};

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    id: "innovative-technology",
    title: "Innovative Technology",
    description:
      "Pioneering advancements in X-ray technology for enhanced diagnostic accuracy.",
    image: "/wp-content/uploads/2025/06/Sub2_bn_1-1.jpg",
    alt: "DRGEM Innovative X-ray Technology",
  },
  {
    id: "high-quality-imaging",
    title: "High-Quality Imaging",
    description:
      "Exceptional imaging quality with reduced radiation exposure.",
    image: "/wp-content/uploads/2025/11/Sub2_bn_2.jpg",
    alt: "High-Quality Diagnostic Imaging with Reduced Radiation Exposure",
  },
  {
    id: "proven-reliability",
    title: "Proven Reliability",
    description:
      "Globally trusted systems with unparalleled durability and performance.",
    image: "/wp-content/uploads/2025/06/Sub2_bn_3-1.jpg",
    alt: "Proven Reliability Across Global Healthcare Facilities",
  },
  {
    id: "comprehensive-solutions",
    title: "Comprehensive Solutions",
    description:
      "Tailored imaging solutions to meet diverse clinical and diagnostic needs.",
    image: "/wp-content/uploads/2025/06/Sub2_bn_4-1.jpg",
    alt: "Comprehensive Tailored Diagnostic Imaging Solutions",
  },
];
