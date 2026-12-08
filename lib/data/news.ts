import type { NewsArticle } from "@/lib/types";

export type NewsCategorySlug = "drgem-news" | "product-updates";

export interface NewsArticleSection {
  heading?: string;
  paragraphs: string[];
  image?: string;
}

export interface NewsArticleTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface NewsArticleComparisonPair {
  title: string;
  withLabel: string;
  withoutLabel: string;
  withImage: string;
  withoutImage: string;
}

export interface NewsArticleSpecItem {
  label: string;
  value: string;
}

export interface NewsArticleDetail extends NewsArticle {
  publishedAt: string;
  categories: string[];
  categorySlugs: NewsCategorySlug[];
  author?: string;
  metaDescription: string;
  coverImage: string;
  subtitle?: string;
  videoUrl?: string;
  sections: NewsArticleSection[];
  galleryImages?: string[];
  tables?: NewsArticleTable[];
  comparisonPairs?: NewsArticleComparisonPair[];
  specs?: NewsArticleSpecItem[];
  eventDetails?: { label: string; value: string }[];
  externalLinks?: { label: string; href: string }[];
  relatedSlugs: string[];
  isSummaryOnly?: boolean;
}

export interface NewsCategoryMeta {
  slug: NewsCategorySlug;
  name: string;
  description: string;
}

export const NEWS_PAGE_SIZE = 9;

export const NEWS_ARCHIVE_BANNER = {
  eyebrow: "Stay informed with DRGEM's recent updates.",
  title: "News",
  backgroundImage: "/wp-content/uploads/2025/05/Page_About-Us_3.jpg",
};

export const NEWS_CATEGORIES: NewsCategoryMeta[] = [
  {
    slug: "drgem-news",
    name: "DRGEM News",
    description:
      "Company milestones, international medical exhibitions, regulatory visits, and global healthcare partnerships.",
  },
  {
    slug: "product-updates",
    name: "Product Updates",
    description:
      "Announcements covering new DRGEM X-ray systems, ultrasound platforms, software features, and hardware accessories.",
  },
];

export const NEWS_ARTICLES: NewsArticleDetail[] = [
  {
    slug: "drgem-wraps-up-rsna-2026-in-chicago",
    title: "DRGEM Wraps Up RSNA 2026 in Chicago",
    date: "December 3, 2026",
    publishedAt: "2026-12-03",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    excerpt:
      "DRGEM has concluded its participation in RSNA 2026, held from November 29 to December 2 at McCormick Place in Chicago, showcasing four new X-ray systems.",
    metaDescription:
      "DRGEM opens RSNA 2026 with four new X-ray systems. Visitors explore AP CREST, PODIX, SlimX, and CutyX in person and connect with the DRGEM team.",
    thumbnail: "/wp-content/uploads/2026/12/1795967352706_보정_정방형.jpg",
    coverImage: "/wp-content/uploads/2026/12/1795967352706_보정-1024x768.jpg",
    href: "/drgem-wraps-up-rsna-2026-in-chicago",
    subtitle: "Reflecting on Four Days at RSNA 2026",
    sections: [
      {
        heading: "Reflecting on Four Days at RSNA 2026",
        paragraphs: [
          "DRGEM has concluded its participation in RSNA 2026, held from November 29 to December 2 at McCormick Place in Chicago.",
          "Over the four-day exhibition, DRGEM had the pleasure of meeting medical imaging professionals, business partners, and visitors from around the world. We sincerely appreciate everyone who took the time to visit our booth, explore our solutions, and share their perspectives with our team.",
          "This year’s RSNA provided a valuable opportunity to strengthen relationships and exchange ideas with the global medical imaging community.",
        ],
        image:
          "/wp-content/uploads/2026/12/DJI_20261129_135808_964_보정-1024x768.jpg",
      },
      {
        heading: "Connecting Through Innovation and Experience",
        paragraphs: [
          "Throughout the exhibition, DRGEM showcased AP CREST, PODIX, SlimX, and CutyX, giving visitors a closer look at the four new X-ray systems. The new systems prompted questions throughout the event, leading to discussions about their features and clinical applications.",
          "Visitors also explored our established mobile X-ray solutions, including RAYMO and PROMO, alongside other products in DRGEM’s portfolio.",
          "Beyond the product demonstrations, conversations covered imaging workflows, equipment operation, and the changing needs of healthcare facilities. These exchanges offered valuable perspectives from professionals working in different clinical environments.",
          "RSNA 2026 was also an opportunity to reconnect with long-standing partners and meet new contacts from across the industry. We value these relationships and the insights shared during the exhibition.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_6.jpg",
      },
      {
        heading: "Thank You for Being Part of RSNA 2026",
        paragraphs: [
          "As RSNA 2026 comes to a close, DRGEM extends its sincere gratitude to everyone who visited our booth and showed interest in our technologies.",
          "We also thank our global partners for their continued trust and support. Their collaboration remains an important part of DRGEM’s efforts to advance medical imaging solutions.",
          "The conversations and connections made in Chicago will continue beyond the exhibition. DRGEM looks forward to building on these relationships and sharing further developments in the future.",
          "Thank you for being part of our RSNA 2026 experience. We look forward to seeing you again at future RSNA exhibitions!",
        ],
        image:
          "/wp-content/uploads/2026/12/20261130_150702_%EB%B3%B4%EC%A0%95-1024x768.jpg",
      },
      {
        heading: "Discover AP CREST in Action",
        paragraphs: [
          "For those who would like to take a closer look at AP CREST, watch our latest video featuring its advanced positioning capabilities.",
        ],
      },
    ],
    galleryImages: [
      "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_7.jpg",
      "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_5.jpg",
      "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_1-1024x768.jpg",
    ],
    relatedSlugs: [
      "drgem-at-rsna-2026-a-look-at-day-one",
      "a-sneak-peek-at-drgems-cutyx",
      "drgem-rsna-2026",
    ],
    content: [
      "DRGEM has concluded its participation in RSNA 2026, held from November 29 to December 2 at McCormick Place in Chicago.",
      "Throughout the exhibition, DRGEM showcased AP CREST, PODIX, SlimX, and CutyX alongside RAYMO and PROMO.",
    ],
  },
  {
    slug: "drgem-at-rsna-2026-a-look-at-day-one",
    title: "DRGEM at RSNA 2026: A Look at Day One",
    date: "November 30, 2026",
    publishedAt: "2026-11-30",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    excerpt:
      "DRGEM welcomed visitors on the first day of RSNA 2026, offering an opportunity to explore four new X-ray systems in person at Booth #4129.",
    metaDescription:
      "DRGEM opens RSNA 2026 with four new X-ray systems. Visitors explore AP CREST, PODIX, SlimX, and CutyX in person and connect with the DRGEM team.",
    thumbnail:
      "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_1_정방형-scaled.jpg",
    coverImage:
      "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_1-1024x768.jpg",
    href: "/drgem-at-rsna-2026-a-look-at-day-one",
    subtitle: "Visitors Explore Four New X-ray Systems in Person",
    sections: [
      {
        heading: "Visitors Explore Four New X-ray Systems in Person",
        paragraphs: [
          "DRGEM welcomed medical imaging professionals and partners to Booth #4129 at McCormick Place in Chicago on November 29, the opening day of the RSNA 2026 Technical Exhibits. Visitors explored the company’s X-ray solutions and spoke with the DRGEM team about equipment features and clinical needs.",
          "Following DRGEM’s online Sneak Peek series, RSNA 2026 marked the first opportunity to see AP CREST, PODIX, SlimX, and CutyX in person. Inquiries about the new systems continued throughout the day as visitors examined the equipment and asked about its practical applications.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_4.jpg",
      },
      {
        heading: "Four New X-ray Systems on Display",
        paragraphs: [
          "Each system addresses different clinical needs and radiography workflows.",
          "AP CREST, DRGEM’s flagship Auto-Positioning X-ray System, features simultaneous 5-axis movement and Power Assist for smooth, intuitive positioning.",
          "PODIX, a dedicated Podiatry X-ray System, supports easier patient access and flexible detector positioning for foot and ankle examinations.",
          "SlimX is a compact straight-arm X-ray system with intuitive manual positioning, designed for clinics with limited examination room space.",
          "CutyX combines a lightweight design with battery-powered operation, allowing convenient transport between imaging locations.",
          "With the actual equipment on display, visitors could explore the systems’ designs, operating features, and intended clinical applications.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_5.jpg",
      },
      {
        heading: "Exploring DRGEM’s Wider X-ray Portfolio",
        paragraphs: [
          "In addition to the four new systems, visitors explored RAYMO, DRGEM’s motorized mobile X-ray system, and PROMO, its manual mobile X-ray system.",
          "The booth provided opportunities to examine the equipment up close and learn about its features through direct conversations with the DRGEM team.",
          "Discussions covered equipment operation, imaging workflows, and the needs of different medical facilities. These exchanges also helped DRGEM connect with international partners and medical imaging professionals.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA2026_day1_단체사진-1024x768.jpg",
      },
      {
        heading: "Visit DRGEM at RSNA 2026",
        paragraphs: [
          "Throughout the opening day, visitors had opportunities to learn how DRGEM’s solutions address practical needs across different clinical environments.",
          "The RSNA 2026 Technical Exhibits continue through December 2. DRGEM welcomes attendees to visit Booth #4129 to experience the four new X-ray systems and explore its wider product portfolio.",
        ],
      },
    ],
    galleryImages: [
      "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_7.jpg",
      "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_8.jpg",
      "/wp-content/uploads/2026/11/RSNA2026_day1_뉴스레터_9.jpg",
    ],
    eventDetails: [
      { label: "Dates", value: "November 29 – December 2, 2026" },
      { label: "Venue", value: "McCormick Place, Chicago" },
      { label: "Booth", value: "#4129 | South Hall, Level 3" },
    ],
    relatedSlugs: [
      "drgem-wraps-up-rsna-2026-in-chicago",
      "a-sneak-peek-at-drgems-cutyx",
      "drgem-rsna-2026",
    ],
    content: [
      "DRGEM welcomed medical imaging professionals and partners to Booth #4129 at McCormick Place in Chicago on November 29, the opening day of the RSNA 2026 Technical Exhibits.",
    ],
  },
  {
    slug: "a-sneak-peek-at-drgems-cutyx",
    title: "A Sneak Peek at DRGEM’s CutyX",
    date: "November 24, 2026",
    publishedAt: "2026-11-24",
    category: "Product Updates",
    categories: ["DRGEM News", "Product Updates"],
    categorySlugs: ["drgem-news", "product-updates"],
    author: "mk21lee",
    excerpt:
      "Powerful Imaging in a Portable Design. Following our sneak peeks at AP CREST, PODIX, and SlimX, DRGEM introduces CutyX, a compact, battery-powered portable X-ray system.",
    metaDescription:
      "Discover DRGEM’s CutyX, a lightweight portable X-ray system featuring 1.8 kW output, fast charging, and 600+ exposures per charge.",
    thumbnail: "/wp-content/uploads/2026/11/RSNA_CUTYX_thum.jpg",
    coverImage: "/wp-content/uploads/2026/11/RSNA_CUTYX_news-1024x712.jpg",
    href: "/a-sneak-peek-at-drgems-cutyx",
    subtitle: "Powerful Imaging in a Portable Design",
    sections: [
      {
        heading: "Powerful Imaging in a Portable Design",
        paragraphs: [
          "Following our sneak peeks at AP CREST, PODIX, and SlimX, DRGEM introduces CutyX, a compact, battery-powered portable X-ray system designed for flexible radiography workflows.",
          "Combining powerful performance with a lightweight design and efficient battery operation, CutyX offers a practical solution for medical professionals who need easy transport and convenient operation. Its compact structure supports a wide range of imaging environments without compromising essential radiography capabilities.",
        ],
      },
      {
        heading: "Quick Charging for Efficient Workflows",
        paragraphs: [
          "CutyX features a fast-charging battery system that fully charges in under one hour, helping minimize downtime between uses.",
          "This quick charging capability keeps CutyX ready for the next examination, providing greater flexibility in daily imaging schedules.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_CUTYX_news_2-1024x617.jpg",
      },
      {
        heading: "Extended Battery Life for Daily Workflows",
        paragraphs: [
          "Designed for extended operation, CutyX supports 600+ X-ray exposures per charge under specified operating conditions.",
          "Its high-capacity battery reduces the need for frequent recharging, allowing operators to focus on examinations throughout the day. In addition, the battery-powered design provides greater flexibility when transporting the system between different imaging locations.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_CUTYX_news_3-1024x617.jpg",
      },
      {
        heading: "Powerful Performance in a Compact System",
        paragraphs: [
          "CutyX delivers up to 1.8 kW of output power, providing the performance needed for various radiography examinations.",
          "This output capability supports different imaging requirements while maintaining consistent control over exposure settings. Furthermore, its intuitive interface allows operators to select imaging parameters and prepare for examinations conveniently.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_CUTYX_news_4-1024x617.jpg",
      },
      {
        heading: "Designed for Easy Transport and Operation",
        paragraphs: [
          "Weighing just 5.9 kg, including the battery and hand switch, CutyX is designed for easy handling and transportation.",
          "Its compact body and optional shoulder strap make it convenient to carry between examination locations. In addition, an optional Bluetooth remote control supports convenient operation when the system is mounted on a stand for X-ray exposure.",
          "CutyX brings imaging performance and mobility together in a compact, battery-powered solution designed to support diverse radiography workflows.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_CUTYX_news_5-1024x617.jpg",
      },
      {
        heading: "Experience CutyX in Person at RSNA 2026",
        paragraphs: [
          "Visit DRGEM at RSNA 2026 to see CutyX in person and explore its portable design and imaging capabilities. We look forward to welcoming you at RSNA 2026!",
        ],
      },
    ],
    galleryImages: [
      "/wp-content/uploads/2026/11/RSNA_CUTYX_social-768x1024.jpg",
    ],
    eventDetails: [
      { label: "Exhibition Dates", value: "November 29 – December 2, 2026" },
      { label: "Venue", value: "McCormick Place, Chicago" },
      { label: "Booth", value: "#4129 | South Hall, Level 3" },
    ],
    relatedSlugs: [
      "a-sneak-peek-at-drgems-slimx",
      "drgem-at-rsna-2026-a-look-at-day-one",
      "a-sneak-peek-at-drgems-podix",
    ],
    content: [
      "DRGEM introduces CutyX, a compact, battery-powered portable X-ray system weighing 5.9 kg with 1.8 kW output, fast under-one-hour charging, and 600+ exposures per charge.",
    ],
  },
  {
    slug: "a-sneak-peek-at-drgems-slimx",
    title: "A Sneak Peek at DRGEM’s SLIMX",
    date: "November 18, 2026",
    publishedAt: "2026-11-18",
    category: "Product Updates",
    categories: ["DRGEM News", "Product Updates"],
    categorySlugs: ["drgem-news", "product-updates"],
    author: "mk21lee",
    excerpt:
      "Compact, Simple & Cost-Effective Radiography. Following our sneak peeks at AP CREST and PODIX, DRGEM introduces SlimX, a compact Straight-Arm X-ray System.",
    metaDescription:
      "Discover SLIMX, the compact Straight-Arm X-ray System designed for efficient and manual general radiography operations.",
    thumbnail: "/wp-content/uploads/2026/11/RSNA_SLIMX_thum.jpg",
    coverImage: "/wp-content/uploads/2026/11/RSNA_SLIMX_news-1024x712.jpg",
    href: "/a-sneak-peek-at-drgems-slimx",
    subtitle: "Compact, Simple & Cost-Effective Radiography",
    sections: [
      {
        heading: "Compact, Simple & Cost-Effective Radiography",
        paragraphs: [
          "Following our sneak peeks at AP CREST and PODIX, DRGEM introduces SlimX. This compact Straight-Arm X-ray System offers a practical, cost-effective option for general radiography.",
          "SlimX combines simple manual controls, a space-saving design, and flexible positioning. As a result, it suits clinics that need a versatile X-ray system but have limited room space.",
        ],
      },
      {
        heading: "Simple & Intuitive Operation",
        paragraphs: [
          "SlimX uses an all-manual positioning mechanism that lets operators move and adjust the system by hand. Its direct controls make it easy to set up the equipment for different exams.",
          "In addition, the system works without complex motorized mechanisms. This helps keep daily positioning simple and gives operators direct control over each adjustment.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_SLIMX_news_2-1024x617.jpg",
      },
      {
        heading: "Making the Most of Limited Space",
        paragraphs: [
          "The compact straight-arm design reduces the space needed for installation. Therefore, SlimX is well suited to clinics with smaller X-ray rooms.",
          "At the same time, its design supports the movements needed for general radiography. Clinics can make better use of their existing space without giving up essential positioning options.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_SLIMX_news_3-1024x617.jpg",
      },
      {
        heading: "Practical Value Through Simplified Design",
        paragraphs: [
          "SlimX uses a simple mechanical structure with fewer parts. This approach reduces system complexity and focuses on the core functions needed for general X-ray exams.",
          "As a result, clinics gain a cost-effective solution built around practical daily needs. The design also focuses on essential functions rather than unnecessary mechanical complexity.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_SLIMX_news_4-1024x617.jpg",
      },
      {
        heading: "Flexible Positioning for Various Examinations",
        paragraphs: [
          "Operators can adjust the Source-to-Image Distance (SID) from 100 to 200 cm to suit different exams. A wide arm rotation range also supports a variety of patient positions and imaging views.",
          "Together, these features help operators adapt the system to everyday X-ray exams. They also make examination setup more flexible without adding complex controls.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_SLIMX_news_5-1024x617.jpg",
      },
      {
        heading: "Designed for Everyday Radiography",
        paragraphs: [
          "Overall, SlimX brings together simple operation, efficient use of space, and flexible positioning. It offers clinics a practical way to meet their general radiography needs while keeping system design straightforward.",
        ],
      },
      {
        heading: "Experience SlimX in Person at RSNA 2026",
        paragraphs: [
          "Visit DRGEM at RSNA 2026 to see SlimX in person. Explore its compact design, manual operation, and flexible positioning features at our booth. We look forward to welcoming you at RSNA 2026!",
        ],
      },
    ],
    galleryImages: [
      "/wp-content/uploads/2026/11/RSNA_SLIMX_social-768x1024.jpg",
    ],
    eventDetails: [
      { label: "Exhibition Dates", value: "November 29 – December 2, 2026" },
      { label: "Venue", value: "McCormick Place, Chicago" },
      { label: "Booth", value: "#4129 | South Hall, Level 3" },
    ],
    relatedSlugs: [
      "a-sneak-peek-at-drgems-cutyx",
      "a-sneak-peek-at-drgems-podix",
      "drgem-ceo-highlights-innovation-at-knu-forum",
    ],
    content: [
      "SlimX is a compact Straight-Arm X-ray System with all-manual positioning, adjustable 100–200 cm SID, and wide arm rotation designed for space-constrained examination rooms.",
    ],
  },
  {
    slug: "drgem-ceo-highlights-innovation-at-knu-forum",
    title: "DRGEM CEO Highlights Innovation at KNU Forum",
    date: "November 13, 2026",
    publishedAt: "2026-11-13",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "mk21lee",
    excerpt:
      "DRGEM CEO J.B. Park delivered a presentation at Kyungpook National University’s 80th Anniversary Faculty Forum in Daegu, South Korea.",
    metaDescription:
      "DRGEM CEO J.B. Park shares the company's growth journey, global expansion, and medical imaging innovations at Kyungpook National University.",
    thumbnail: "/wp-content/uploads/2026/11/경북대행사_6썸네일.jpg",
    coverImage: "/wp-content/uploads/2026/11/경북대행사_3-1024x631.jpg",
    href: "/drgem-ceo-highlights-innovation-at-knu-forum",
    subtitle: "Highlighting DRGEM’s Growth and Technological Innovation",
    sections: [
      {
        heading: "Highlighting DRGEM’s Growth and Technological Innovation",
        paragraphs: [
          "DRGEM CEO J.B. Park delivered a presentation at Kyungpook National University’s 80th Anniversary Faculty Forum. The event took place on November 12, 2026, at Global Plaza in Daegu, South Korea.",
          "Under the theme “Shaping Our Region’s Future Together in the Age of AI,” the forum brought together university representatives, industry leaders, and community members. Participants discussed how technology and cooperation could help shape the region’s future. The event also provided an opportunity to exchange experiences between academia and industry.",
        ],
        image: "/wp-content/uploads/2026/11/경북대행사_6-1024x631.jpg",
      },
      {
        heading: "Sharing DRGEM’s Growth Journey",
        paragraphs: [
          "During his presentation, J.B. Park shared DRGEM’s journey toward becoming a global medical imaging company. He outlined key milestones in the company’s development and its expansion into international markets.",
          "He also introduced DRGEM’s X-ray product portfolio, global business network, and manufacturing capabilities. Together, these areas have supported the company’s growth and its ability to serve healthcare providers worldwide.",
          "In addition, J.B. Park highlighted the importance of technical expertise and consistent quality in medical imaging manufacturing. His presentation offered a practical example of how sustained technological development can support business growth in a competitive global industry.",
        ],
        image: "/wp-content/uploads/2026/11/경북대행사_5-1024x631.jpg",
      },
      {
        heading: "Advancing Medical Imaging Through Innovation",
        paragraphs: [
          "J.B. Park highlighted DRGEM’s ongoing work in X-ray systems, medical imaging software, and AI-based technologies. These developments reflect the company’s efforts to address changing needs in healthcare.",
          "Furthermore, he emphasized the value of continuous research and development alongside manufacturing expertise. These capabilities help DRGEM improve its imaging solutions and strengthen its technological competitiveness.",
          "The presentation also connected DRGEM’s industry experience with the forum’s broader discussion of regional innovation. By sharing its growth journey, the company contributed an industry perspective on the role of technology-driven businesses in future development.",
          "Looking ahead, DRGEM remains committed to advancing medical imaging technology and strengthening its global presence. The company will continue developing practical imaging solutions for healthcare professionals.",
        ],
        image: "/wp-content/uploads/2026/11/경북대행사_4-1024x631.jpg",
      },
    ],
    relatedSlugs: [
      "a-sneak-peek-at-drgems-slimx",
      "a-sneak-peek-at-drgems-podix",
      "drgem-president-j-b-park-featured-in-newsweek",
    ],
    content: [
      "DRGEM CEO J.B. Park delivered a presentation on DRGEM's growth, manufacturing expertise, and medical imaging AI innovations at Kyungpook National University's 80th Anniversary Faculty Forum.",
    ],
  },
  {
    slug: "a-sneak-peek-at-drgems-podix",
    title: "A Sneak Peek at DRGEM’s PODIX",
    date: "November 11, 2026",
    publishedAt: "2026-11-11",
    category: "Product Updates",
    categories: ["DRGEM News", "Product Updates"],
    categorySlugs: ["drgem-news", "product-updates"],
    author: "mk21lee",
    excerpt:
      "Patient-Friendly Podiatry Imaging. Following our sneak peek at AP CREST, DRGEM introduces PODIX, a dedicated Podiatry X-ray System designed to simplify foot and ankle exams.",
    metaDescription:
      "Discover PODIX, the innovative Podiatry X-ray System designed for easier foot and ankle examinations with enhanced patient comfort.",
    thumbnail: "/wp-content/uploads/2026/11/RSNA_PODIX_thum.jpg",
    coverImage: "/wp-content/uploads/2026/11/RSNA_PODIX_news-1024x712.jpg",
    href: "/a-sneak-peek-at-drgems-podix",
    subtitle: "Patient-Friendly Podiatry Imaging",
    sections: [
      {
        heading: "Patient-Friendly Podiatry Imaging",
        paragraphs: [
          "Following our sneak peek at AP CREST, DRGEM introduces PODIX, a dedicated Podiatry X-ray System designed to simplify foot and ankle examinations.",
          "With patient accessibility and operator convenience at its core, PODIX helps reduce unnecessary patient movement and supports efficient daily radiography workflows.",
        ],
      },
      {
        heading: "Easier Access for Patients",
        paragraphs: [
          "PODIX features a low step-in height that allows patients to step onto the imaging area with less effort. This design is especially helpful for patients with limited mobility, including those using crutches.",
          "In addition, the integrated handrails provide extra support during positioning, helping patients maintain stability and comfort throughout the examination.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_PODIX_news_2-1024x617.jpg",
      },
      {
        heading: "Flexible Detector Placement & Simplified Setup",
        paragraphs: [
          "Front and side detector slots allow radiologic technologists to position the detector according to different examination needs.",
          "The side-access design also enables operators to remove the detector without repositioning the patient. As a result, this feature reduces repeated adjustments and supports smoother examination workflows.",
          "This simplifies examination setup, supports different imaging views, and reduces unnecessary movement for both patients and radiologic technologists.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_PODIX_news_3-1024x617.jpg",
      },
      {
        heading: "Convenient Detector Management",
        paragraphs: [
          "PODIX features a built-in charger for compatible wireless detectors, allowing convenient charging directly within the system.",
          "This integrated design reduces the need for separate charging equipment and helps keep the detector ready for daily examinations.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_PODIX_news_4-1024x617.jpg",
      },
      {
        heading: "Designed for Practical Podiatry Imaging",
        paragraphs: [
          "With its patient-friendly design and intuitive operation, PODIX offers a practical solution for efficient foot and ankle imaging.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_PODIX_news_5-1024x617.jpg",
      },
      {
        heading: "Experience PODIX in Person at RSNA 2026",
        paragraphs: [
          "Visit DRGEM at RSNA 2026 to see PODIX in person and explore its patient-friendly design and imaging features up close. We look forward to welcoming you at RSNA 2026!",
        ],
      },
    ],
    galleryImages: [
      "/wp-content/uploads/2026/11/RSNA_PODIX_social-768x1024.jpg",
    ],
    eventDetails: [
      { label: "Exhibition Dates", value: "November 29 – December 2, 2026" },
      { label: "Venue", value: "McCormick Place, Chicago" },
      { label: "Booth", value: "#4129 | South Hall, Level 3" },
    ],
    relatedSlugs: [
      "a-sneak-peek-at-drgems-ap-crest",
      "a-sneak-peek-at-drgems-slimx",
      "drgem-ceo-highlights-innovation-at-knu-forum",
    ],
    content: [
      "PODIX is a dedicated Podiatry X-ray System featuring a low step-in platform, integrated handrails, front and side detector slots, and a built-in wireless detector charger.",
    ],
  },
  {
    slug: "a-sneak-peek-at-drgems-ap-crest",
    title: "A Sneak Peek at DRGEM’s AP CREST",
    date: "November 3, 2026",
    publishedAt: "2026-11-03",
    category: "Product Updates",
    categories: ["DRGEM News", "Product Updates"],
    categorySlugs: ["drgem-news", "product-updates"],
    author: "mk21lee",
    excerpt:
      "Advanced Auto-Positioning X-ray System. DRGEM introduces AP CREST, a premium system featuring simultaneous 5-axis movement, Power Assist, and a 5-stage telescopic column.",
    metaDescription:
      "Explore the innovative AP CREST, a premium Auto-Positioning X-ray System that enhances radiography workflows and reduces effort.",
    thumbnail: "/wp-content/uploads/2026/11/RSNA_APCrest_thum-1.jpg",
    coverImage: "/wp-content/uploads/2026/11/RSNA_APCrest_news-1-1024x711.jpg",
    href: "/a-sneak-peek-at-drgems-ap-crest",
    subtitle: "Advanced Auto-Positioning X-ray System",
    sections: [
      {
        heading: "Advanced Auto-Positioning X-ray System",
        paragraphs: [
          "DRGEM introduces AP CREST, a premium Auto-Positioning X-ray System designed to simplify radiography workflows and reduce operator effort. The system combines advanced motorized movement with easy-to-use controls. As a result, AP CREST supports precise and convenient positioning across a wide range of X-ray examinations.",
        ],
      },
      {
        heading: "Simultaneous 5-Axis Movement",
        paragraphs: [
          "AP CREST features simultaneous 5-axis motorized movement, allowing multiple axes to move together in a coordinated motion.",
          "By optimizing the tube’s travel path, the system enables smooth transitions between Wall Bucky Stand and patient table examinations. This reduces the need for separate positioning adjustments and helps operators prepare for examinations more efficiently.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_APCrest_news_2-1024x616.jpg",
      },
      {
        heading: "Power Assist",
        paragraphs: [
          "Power Assist technology makes manual tube positioning easier by reducing the force required to move the X-ray tube.",
          "With just two fingers, operators can smoothly guide the tube into the desired position. This allows for more comfortable and intuitive control, especially during examinations that require frequent positioning adjustments. As a result, Power Assist helps minimize physical strain and supports a more convenient working environment.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_APCrest_news_3-1024x616.jpg",
      },
      {
        heading: "5-Stage Telescopic Column",
        paragraphs: [
          "The 5-stage telescopic column provides an extended vertical movement range, allowing operators to adjust the tube height for different patient positions and examination needs.",
          "Its flexible design also supports installation in rooms with lower ceiling heights, making AP CREST suitable for a wider range of radiography room configurations. This combination of extended reach and compact installation requirements provides greater flexibility in both system setup and daily operation.",
        ],
        image: "/wp-content/uploads/2026/11/RSNA_APCrest_news_4-1024x616.jpg",
      },
      {
        heading: "Experience AP CREST in Person at RSNA 2026",
        paragraphs: [
          "Visit DRGEM at RSNA 2026 to see AP CREST in person and explore its advanced positioning features up close. We look forward to welcoming you at RSNA 2026!",
        ],
      },
    ],
    galleryImages: [
      "/wp-content/uploads/2026/11/RSNA_APCrest_social_1-1-768x1024.jpg",
    ],
    eventDetails: [
      { label: "Exhibition Dates", value: "November 29 – December 2, 2026" },
      { label: "Venue", value: "McCormick Place, Chicago" },
      { label: "Booth", value: "#4129 | South Hall, Level 3" },
    ],
    relatedSlugs: [
      "a-sneak-peek-at-drgems-podix",
      "drgem-at-krta-conference",
      "drgem-rsna-2026",
    ],
    content: [
      "AP CREST is DRGEM's premium Auto-Positioning X-ray System featuring simultaneous 5-axis motorized movement, two-finger Power Assist control, and a 5-stage telescopic column.",
    ],
  },
  {
    slug: "drgem-at-krta-conference",
    title: "DRGEM Successfully Participates in the 61st KRTA Conference",
    date: "October 31, 2026",
    publishedAt: "2026-10-31",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "mk21lee",
    excerpt:
      "Connecting with radiography professionals at Songdo Convensia in Incheon and receiving a Plaque of Appreciation from the Korean Radiological Technologists Association.",
    metaDescription:
      "Learn about DRGEM at the 61st KRTA Conference where they showcased innovations in radiology and received recognition.",
    thumbnail:
      "/wp-content/uploads/2026/10/KakaoTalk_20261031_135225640_08-e1793425091492.jpg",
    coverImage:
      "/wp-content/uploads/2026/10/KakaoTalk_20261031_135225640_12-1024x577.jpg",
    href: "/drgem-at-krta-conference",
    subtitle:
      "Connecting with Radiography Professionals and Celebrating a Meaningful Recognition",
    sections: [
      {
        heading:
          "Connecting with Radiography Professionals and Celebrating a Meaningful Recognition",
        paragraphs: [
          "DRGEM successfully participated in the 61st KRTA Conference, held on October 31, 2026, at Songdo Convensia in Incheon, Korea.",
          "The event brought together radiological technologists and medical imaging professionals to share knowledge, explore new technologies, and strengthen industry connections.",
          "DRGEM was also honored to receive a Plaque of Appreciation from the Korean Radiological Technologists Association (KRTA), making this occasion especially meaningful. This recognition reinforces DRGEM’s commitment to supporting the radiography community and contributing to the advancement of medical imaging.",
        ],
        image:
          "/wp-content/uploads/2026/10/KakaoTalk_20261031_135225640_08-1024x577.jpg",
      },
      {
        heading: "Strong Interest in DRGEM’s X-ray Solutions",
        paragraphs: [
          "Located in the Grand C Lobby, directly in front of the main conference room, the DRGEM booth attracted strong interest from attendees throughout the event.",
          "Visitors showed particular interest in RAYMO, DRGEM’s next-generation Motorized Mobile X-ray System, exploring its operation, mobility, and user-friendly features.",
          "In addition, the video presentation of AP CREST, DRGEM’s premium Auto-Positioning X-ray System, drew attention from visitors interested in its advanced positioning technology and efficient radiography workflows.",
          "The event provided a valuable opportunity for DRGEM to connect with medical imaging professionals and exchange insights on the evolving needs of clinical environments.",
        ],
        image:
          "/wp-content/uploads/2026/10/KakaoTalk_20261031_135438145_04-1024x577.jpg",
      },
      {
        heading: "Committed to Advancing Radiography Together",
        paragraphs: [
          "DRGEM sincerely thanks everyone who visited the booth and showed interest in its X-ray solutions.",
          "DRGEM is grateful for the recognition from KRTA and the opportunity to connect with radiography professionals. Moving forward, DRGEM will continue to support the development of the KRTA Conference and work alongside radiological technologists to advance medical imaging technology.",
          "Thank you for being part of the 61st KRTA Conference!",
        ],
        image:
          "/wp-content/uploads/2026/10/KakaoTalk_20261031_135438145_07-1024x577.jpg",
      },
    ],
    relatedSlugs: [
      "drgem-at-kimes-busan-2026",
      "a-sneak-peek-at-drgems-ap-crest",
      "drgem-to-participate-in-the-61st-krta-conference",
    ],
    content: [
      "DRGEM successfully participated in the 61st KRTA Conference on October 31, 2026, at Songdo Convensia in Incheon and received a Plaque of Appreciation from KRTA.",
    ],
  },
  {
    slug: "drgem-at-kimes-busan-2026",
    title: "DRGEM at KIMES BUSAN 2026",
    date: "October 24, 2026",
    publishedAt: "2026-10-24",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "mk21lee",
    excerpt:
      "Discover DRGEM’s X-ray solutions at Booth #G209 during KIMES BUSAN 2026 at BEXCO, featuring AP CREST, RAYMO, and PROMO.",
    metaDescription:
      "Discover DRGEM's advanced X-ray solutions at KIMES BUSAN 2026, October 23–25 at BEXCO, Busan. Visit Booth G209 to explore AP CREST and RAYMO.",
    thumbnail:
      "/wp-content/uploads/2026/10/KakaoTalk_20261024_145107922_03-e1792827015100.jpg",
    coverImage:
      "/wp-content/uploads/2026/10/KakaoTalk_20261024_145137462_24-1024x577.jpg",
    href: "/drgem-at-kimes-busan-2026",
    subtitle: "Discover DRGEM’s X-ray Solutions at Booth #G209",
    sections: [
      {
        heading: "Discover DRGEM’s X-ray Solutions at Booth #G209",
        paragraphs: [
          "KIMES BUSAN 2026 is now in its second day at BEXCO in Busan, Korea. Running from October 23 to 25, the exhibition brings together healthcare professionals and industry partners to explore the latest medical technologies.",
          "At Booth #G209, DRGEM is presenting a range of advanced X-ray solutions designed to improve imaging efficiency and support radiography workflows across diverse clinical environments.",
          "This year’s highlights include AP CREST, DRGEM’s new premium Auto-Positioning X-ray System, along with RAYMO and PROMO, two mobile X-ray systems designed to meet different clinical needs.",
        ],
        image:
          "/wp-content/uploads/2026/10/KakaoTalk_20261024_145137462_10-1024x577.jpg",
      },
      {
        heading: "Featured X-ray Solutions",
        paragraphs: [
          "AP CREST | Advanced Auto-Positioning X-ray System: DRGEM is introducing AP CREST through a video presentation, highlighting its advanced positioning technology and user-friendly features. With 5-axis motorized movement, AP CREST enables fast and precise positioning across various examinations. In addition, its Power Assist technology reduces the force required to move the tube, helping minimize operator effort and improve workflow efficiency.",
          "RAYMO | Motorized Mobile X-ray System: RAYMO is a next-generation Motorized Mobile X-ray System designed for enhanced mobility and convenient operation. Its compact design and motorized drive system enable easy maneuverability in clinical environments. In addition, RFID-based user recognition applies personalized settings for monitor angle, handlebar position, and driving sensitivity, enhancing operator convenience.",
          "PROMO | Mobile X-ray System: PROMO is a versatile Mobile X-ray System designed for flexible positioning and convenient mobility. Its 180° rotating column and extended X-ray focal height allow operators to adapt to different patient positions and examination spaces. With its compact design and easy maneuverability, PROMO supports reliable imaging across various clinical environments.",
        ],
        image:
          "/wp-content/uploads/2026/10/KakaoTalk_20261024_145107922-1024x577.jpg",
      },
      {
        heading: "Visit DRGEM at Booth #G209",
        paragraphs: [
          "As KIMES BUSAN 2026 continues through October 25, DRGEM welcomes healthcare professionals and industry partners to discover its X-ray solutions and connect with the DRGEM team.",
          "Visit Booth #G209 to learn more about AP CREST, RAYMO, and PROMO, and explore how DRGEM’s imaging solutions can support diverse clinical needs. We look forward to welcoming you at KIMES BUSAN 2026!",
        ],
      },
    ],
    eventDetails: [
      { label: "Date", value: "October 23–25, 2026" },
      { label: "Venue", value: "BEXCO, Busan, Korea" },
      { label: "Booth", value: "#G209" },
    ],
    relatedSlugs: [
      "visit-drgem-at-kimes-busan-2026",
      "drgem-at-krta-conference",
      "drgem-to-participate-in-the-61st-krta-conference",
    ],
    content: [
      "At KIMES BUSAN 2026 Booth #G209 at BEXCO, Busan, DRGEM showcased AP CREST, RAYMO, and PROMO.",
    ],
  },
  {
    slug: "drgem-to-participate-in-the-61st-krta-conference",
    title: "DRGEM to Participate in the 61st KRTA Conference",
    date: "October 22, 2026",
    publishedAt: "2026-10-22",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "mk21lee",
    excerpt:
      "DRGEM announces its participation in the 61st KRTA Conference on October 31, 2026, at Songdo Convensia in Incheon, highlighting AP CREST, RAYMO, and PROMO.",
    metaDescription:
      "Join DRGEM at the 61st KRTA Conference. Discover advanced X-ray solutions to enhance medical imaging practices.",
    thumbnail:
      "/wp-content/uploads/2026/10/2026_대한방사선사학술대회_invitation_thum.jpg",
    coverImage:
      "/wp-content/uploads/2026/10/2026_대한방사선사학술대회_invitation_news-1024x711.jpg",
    href: "/drgem-to-participate-in-the-61st-krta-conference",
    subtitle: "Discover DRGEM’s Advanced X-ray Solutions",
    sections: [
      {
        heading: "Discover DRGEM’s Advanced X-ray Solutions",
        paragraphs: [
          "DRGEM is pleased to announce its participation in the 61st KRTA Conference, which will take place on October 31, 2026, at Songdo Convensia in Incheon, Korea.",
          "Organized by the Korean Radiological Technologists Association (KRTA), the conference brings together radiological technologists and medical imaging professionals. They will share the latest developments in imaging technology and clinical practice.",
          "At this year’s event, DRGEM will showcase a range of advanced X-ray solutions designed to improve imaging efficiency across diverse clinical environments. In particular, DRGEM will highlight three key systems: AP CREST, RAYMO, and PROMO.",
        ],
      },
      {
        heading: "Featured X-ray Solutions",
        paragraphs: [
          "AP CREST | Advanced Auto-Positioning X-ray System: A premium Auto-Positioning X-ray System featuring simultaneous 5-axis motorized movement for smooth transitions between Wall Bucky Stand and patient table examinations, plus Power Assist two-finger tube guidance.",
          "RAYMO | Motorized Mobile X-ray System: A next-generation Motorized Mobile X-ray System offering compact maneuverability and RFID-based user recognition for monitor angle, handlebar position, and driving sensitivity.",
          "PROMO | Manual Mobile X-ray System: A versatile manual Mobile X-ray System featuring a 180° rotating column, extended X-ray focal height, push-down-and-go operation, a 40 kW capacitor generator, and a 21.5-inch touchscreen.",
        ],
      },
      {
        heading: "Meet DRGEM at the KRTA Conference",
        paragraphs: [
          "DRGEM looks forward to meeting radiological technologists, healthcare professionals, and industry partners at the conference.",
          "Visit the DRGEM booth in the Grand C Lobby to explore AP CREST, RAYMO, and PROMO, and discover how DRGEM’s X-ray solutions support a wide range of clinical needs. We look forward to welcoming you at the 61st KRTA Conference!",
        ],
      },
    ],
    eventDetails: [
      { label: "Date", value: "October 31, 2026 (Sat)" },
      { label: "Venue", value: "Songdo Convensia, Incheon, Korea" },
      { label: "DRGEM Booth", value: "Grand C Lobby" },
    ],
    externalLinks: [
      {
        label: "KRTA Conference Website",
        href: "https://conf.krta.or.kr/conference/page/",
      },
    ],
    relatedSlugs: [
      "drgem-at-krta-conference",
      "visit-drgem-at-kimes-busan-2026",
      "drgem-at-kimes-busan-2026",
    ],
    content: [
      "DRGEM announces its participation in the 61st KRTA Conference at Songdo Convensia, Incheon, highlighting AP CREST, RAYMO, and PROMO.",
    ],
  },
  {
    slug: "visit-drgem-at-kimes-busan-2026",
    title: "Visit DRGEM at KIMES BUSAN 2026",
    date: "October 13, 2026",
    publishedAt: "2026-10-13",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "mk21lee",
    excerpt:
      "Unveiling AP CREST at Booth #G209. DRGEM participates in KIMES BUSAN 2026 from October 23 to 25 at BEXCO in Busan, Korea.",
    metaDescription:
      "Discover DRGEM's advanced X-ray solutions at KIMES BUSAN 2026, October 23–25 at BEXCO, Busan. Visit Booth G209 to explore AP CREST and RAYMO.",
    thumbnail:
      "/wp-content/uploads/2026/10/2026_KIMES-BUSAN_invitation_thum.jpg",
    coverImage:
      "/wp-content/uploads/2026/10/2026_KIMES-BUSAN_invitation_news-1024x711.jpg",
    href: "/visit-drgem-at-kimes-busan-2026",
    subtitle: "Unveiling AP CREST at Booth #G209",
    sections: [
      {
        heading: "Unveiling AP CREST at Booth #G209",
        paragraphs: [
          "DRGEM is pleased to announce its participation in KIMES BUSAN 2026, taking place from October 23 to 25 at BEXCO in Busan, Korea.",
          "At this year’s exhibition, DRGEM will showcase a range of advanced X-ray solutions designed to enhance imaging efficiency and streamline radiography workflows across diverse clinical environments.",
          "Among the featured systems, DRGEM will unveil AP CREST, its new premium Auto-Positioning X-ray System, for the first time. DRGEM will also highlight RAYMO, its next-generation Motorized Mobile X-ray System, featuring enhanced mobility and user-friendly operation.",
        ],
      },
      {
        heading: "Featured X-ray Solutions",
        paragraphs: [
          "AP CREST | Advanced Auto-Positioning X-ray System: Featuring 5-axis motorized movement, AP CREST enables seamless transitions between Wall Bucky Stand and patient table examinations. Simultaneous 3-axis movement shortens the travel path for faster positioning, while Power Assist reduces the force required to move the tube so operators can guide it with just two fingers.",
          "RAYMO | Motorized Mobile X-ray System: Designed for enhanced mobility and convenient operation, RAYMO features a compact design, motorized drive system, and RFID-based user recognition that automatically adjusts the monitor angle, driving handle height, and software settings for individual operators.",
        ],
        image:
          "/wp-content/uploads/2026/10/2026_KIMES-BUSAN_invitation_social_2-768x1024.jpg",
      },
      {
        heading: "Visit DRGEM at Booth #G209",
        paragraphs: [
          "DRGEM looks forward to connecting with healthcare professionals and industry partners to share its latest X-ray technologies and solutions.",
          "Visit Booth #G209 to be among the first to discover AP CREST, explore RAYMO, and experience a wider range of DRGEM X-ray solutions.",
        ],
        image:
          "/wp-content/uploads/2026/10/2026_KIMES-BUSAN_invitation_social_3-768x1024.jpg",
      },
    ],
    eventDetails: [
      { label: "Date", value: "October 23–25, 2026" },
      { label: "Venue", value: "BEXCO, Busan, Korea" },
      { label: "Booth", value: "#G209" },
    ],
    externalLinks: [
      {
        label: "KIMES BUSAN Pre-Registration",
        href: "https://www.kimesbusan.com/en/visitor/pre-registration",
      },
    ],
    relatedSlugs: [
      "drgem-at-kimes-busan-2026",
      "drgem-rsna-2026",
      "drgem-to-participate-in-the-61st-krta-conference",
    ],
    content: [
      "DRGEM invites visitors to Booth #G209 at KIMES BUSAN 2026 at BEXCO, Busan, unveiling AP CREST alongside RAYMO.",
    ],
  },
  {
    slug: "drgem-rsna-2026",
    title: "DRGEM at RSNA 2026 | Four New Systems to Debut",
    date: "September 29, 2026",
    publishedAt: "2026-09-29",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "mk21lee",
    excerpt:
      "DRGEM will participate in RSNA 2026, taking place from November 29 to December 2, 2026, at McCormick Place in Chicago, debuting four new X-ray systems.",
    metaDescription:
      "DRGEM will participate in RSNA 2026 in Chicago and debut four new systems. Visit Booth 4129, South Hall, Level 3, from Nov. 29 to Dec. 2.",
    thumbnail: "/wp-content/uploads/2026/09/FourNewSystems_thum.jpg",
    coverImage: "/wp-content/uploads/2026/09/FourNewSystems_news-1024x711.jpg",
    href: "/drgem-rsna-2026",
    subtitle: "Four New Systems. One Stage.",
    sections: [
      {
        heading: "Four New Systems. One Stage.",
        paragraphs: [
          "DRGEM will participate in RSNA 2026, taking place from November 29 to December 2, 2026, at McCormick Place in Chicago.",
          "At this year’s exhibition, DRGEM will introduce four new systems, expanding its medical imaging portfolio with the latest developments in X-ray technology.",
          "Developed with a focus on clinical workflow, intuitive operation, and imaging performance, the four new systems extend the DRGEM portfolio with new auto-positioning, podiatry, straight arm, and handheld X-ray systems.",
        ],
      },
      {
        heading: "Meet the New Systems",
        paragraphs: [
          "AP CREST | Advanced Auto-Positioning X-ray System: A premium auto-positioning X-ray system featuring Power Assist for smooth, effortless tube positioning and a more efficient radiography workflow.",
          "PODIX | Dedicated Podiatry X-ray System: Designed for foot and ankle imaging with a lightweight tube head, low step-in platform, and side-mounted detector to support flexible positioning and easier patient access.",
          "SLIM X | Compact Straight Arm X-ray System: A space-saving straight arm X-ray system featuring an adjustable SID and interchangeable detector design, making it well suited for compact examination rooms and a variety of radiography needs.",
          "CUTY X | Battery-Powered Handheld X-ray System: A lightweight handheld X-ray system weighing under 6 kg, featuring battery-powered operation, durable construction, and 1.8 kW output for convenient mobile imaging.",
          "Together, the four new systems broaden DRGEM’s range of X-ray solutions for different clinical environments and radiography workflows. See what’s next from DRGEM at RSNA 2026.",
        ],
      },
    ],
    eventDetails: [
      { label: "Date", value: "November 29 – December 2, 2026" },
      { label: "Venue", value: "McCormick Place, Chicago" },
      { label: "Booth", value: "4129 | South Hall, Level 3" },
    ],
    externalLinks: [
      {
        label: "Register for RSNA 2026",
        href: "https://www.rsna.org/annual-meeting/attendee-resources/pricing-and-registration",
      },
    ],
    relatedSlugs: [
      "drgem-at-rsna-2026-a-look-at-day-one",
      "drgem-wraps-up-rsna-2026-in-chicago",
      "a-sneak-peek-at-drgems-ap-crest",
    ],
    content: [
      "DRGEM will debut four new X-ray systems—AP CREST, PODIX, SLIM X, and CUTY X—at RSNA 2026 Booth 4129 in Chicago.",
    ],
  },
  {
    slug: "drgem-president-j-b-park-featured-in-newsweek",
    title: "DRGEM President J.B. Park Featured in Newsweek",
    date: "September 7, 2026",
    publishedAt: "2026-09-07",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "mk21lee",
    excerpt:
      "DRGEM President J.B. Park, Ph.D., was featured in Newsweek and interviewed by The Worldfolio on modernizing medical imaging, global growth, and Quality, Value, and Support.",
    metaDescription:
      "Discover how DRGEM's innovations in medical imaging were featured in Newsweek’s latest article on healthcare advancements.",
    thumbnail: "/wp-content/uploads/2026/09/Social_260903_worldfolio_thum.jpg",
    coverImage: "/wp-content/uploads/2026/09/2609_Worldfolio_news.jpg",
    href: "/drgem-president-j-b-park-featured-in-newsweek",
    subtitle: "Modernizing Medical Imaging for a Changing Health Care Landscape",
    sections: [
      {
        heading: "Global Recognition in Newsweek & The Worldfolio",
        paragraphs: [
          "DRGEM President J.B. Park, Ph.D., was recently featured in Newsweek, one of the world’s leading international news publications, introducing DRGEM’s growth, its response to the changing medical imaging landscape, and the company’s direction for the future.",
          "The feature, “Modernizing Medical Imaging for a Changing Health Care Landscape,” highlights how DRGEM has grown from an X-ray specialist into a global medical imaging company and how it continues to respond to evolving healthcare needs through technology, product expansion, and a strong global network.",
          "J.B. Park’s broader management philosophy and long-term vision were also explored in a separate in-depth interview with The Worldfolio.",
        ],
        image:
          "/wp-content/uploads/2026/09/interviews-twf-6a6fff3adb8a7-1-1024x683.jpg",
      },
      {
        heading: "Key Highlights",
        paragraphs: [
          "Global Recognition through Newsweek: DRGEM’s growth and future direction introduced to an international audience.",
          "Responding to Healthcare Change: Expanding imaging solutions to support mobility, workflow efficiency, and greater access to diagnosis.",
          "Growing Global Presence: Serving more than 130 countries through a network of over 300 partners.",
          "Leadership and Vision: J.B. Park’s perspectives on quality, value, customer support, and sustainable growth.",
        ],
        image: "/wp-content/uploads/2026/09/img-6a6aabd14f8d1-2.jpg",
      },
      {
        heading: "DRGEM’s Vision Featured in Newsweek",
        paragraphs: [
          "The Newsweek feature focuses on how medical imaging is evolving alongside changing healthcare environments. Healthcare providers increasingly require imaging technologies that not only deliver reliable image quality but also improve workflow efficiency, simplify operation, and bring diagnostic capabilities closer to patients.",
          "One example highlighted in the article is the growing importance of mobile X-ray. Once used mainly for critically ill patients who could not be transported to radiology departments, mobile imaging became increasingly essential during the COVID-19 pandemic. Today, its role continues to expand across hospitals and other point-of-care environments.",
          "Against this changing landscape, Newsweek introduces DRGEM as a global medical imaging company with a growing portfolio that includes digital X-ray systems, mobile radiography, PACS, imaging software, and ultrasound.",
          "Founded in 2003 with a focus on X-ray technology, DRGEM has steadily expanded its capabilities and global presence. Today, the company serves more than 130 countries through over 300 partners worldwide.",
          "The article also reflects DRGEM’s broader direction: maintaining its expertise in X-ray while strengthening software, AI, mobile imaging, and new medical imaging solutions to meet the changing needs of healthcare professionals and patients.",
        ],
        image: "/wp-content/uploads/2026/09/스크린샷-2026-09-07-112849.png",
      },
      {
        heading: "A Deeper Look into J.B. Park’s Philosophy and Future Vision",
        paragraphs: [
          "Alongside the Newsweek feature, J.B. Park shared a more detailed perspective on DRGEM’s journey and long-term strategy in an interview with The Worldfolio.",
          "The interview explores how DRGEM built its international business through long-term relationships with partners, continuous product development, and close attention to customer needs.",
          "J.B. Park also discusses the growing importance of software and AI, the expansion of DRGEM’s product portfolio, and the principles that continue to guide the company’s development.",
          "At the center of this philosophy are Quality, Value, and Support—delivering reliable products, providing meaningful value to customers, and maintaining sincere, long-term support for partners around the world.",
          "Together, the Newsweek feature and The Worldfolio interview provide a clear view of DRGEM today: a company building on its X-ray expertise while expanding its role in the global medical imaging market.",
        ],
      },
    ],
    relatedSlugs: [
      "drgem-ceo-highlights-innovation-at-knu-forum",
      "drgem-rsna-2026",
      "drgem-wraps-up-india-health-2026",
    ],
    content: [
      "DRGEM President J.B. Park, Ph.D., was featured in Newsweek and interviewed by The Worldfolio on DRGEM's evolution across 130+ countries and 300+ global partners.",
    ],
  },
  {
    slug: "drgem-wraps-up-india-health-2026",
    title: "DRGEM Wraps Up India Health 2026",
    date: "August 24, 2026",
    publishedAt: "2026-08-24",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "kurtlee",
    excerpt:
      "DRGEM successfully concluded its participation in India Health 2026, held from August 21 to 23 at Bharat Mandapam in New Delhi, showcasing RAYMO, PROMO, and TOPAZ.",
    metaDescription:
      "Explore India Healthcare 2026, showcasing innovative mobile X-ray systems to enhance clinical workflow and imaging performance.",
    thumbnail:
      "/wp-content/uploads/2026/08/2026_indiahealth_retouch-2-e1787548092480.jpg",
    coverImage:
      "/wp-content/uploads/2026/08/2026_indiahealth_retouch-2-1024x768.jpg",
    href: "/drgem-wraps-up-india-health-2026",
    subtitle: "Strong Interest in DRGEM’s Mobile X-ray Solutions at India Health 2026",
    sections: [
      {
        heading: "India Health 2026 Highlights",
        paragraphs: [
          "Mobile X-ray Systems: Showcased RAYMO, PROMO, and TOPAZ mobile DR systems, designed to support diverse clinical environments and workflows.",
          "Strong Interest at the Exhibition: Received significant attention from local healthcare professionals and industry partners in DRGEM’s mobile DR solutions.",
          "Expanding Connections Across South Asia: Strengthened engagement with healthcare professionals and partners across India and the broader South Asian market through India Health 2026.",
        ],
        image:
          "/wp-content/uploads/2026/08/2026_indiahealth_retouch-1-edited.jpg",
      },
      {
        heading:
          "Strong Interest in DRGEM’s Mobile X-ray Solutions at India Health 2026",
        paragraphs: [
          "DRGEM successfully concluded its participation in India Health 2026, held from August 21 to 23 at Bharat Mandapam in New Delhi, India. During the three-day exhibition, DRGEM showcased its next-generation mobile X-ray systems, RAYMO, PROMO, and TOPAZ, attracting strong interest from healthcare professionals and industry representatives.",
          "At India Health 2026, DRGEM presented a comprehensive portfolio of reliable mobile X-ray systems, including RAYMO, each designed to meet the needs of different clinical environments and workflows.",
          "PROMO, a practical and highly durable manual mobile digital X-ray system, drew attention for its flexible positioning, reliable mobility, and user-friendly interface. TOPAZ also stood out among visitors with its flexible positioning capabilities and power-assisted drive, enabling smooth and efficient operation in demanding clinical environments.",
          "In particular, RAYMO attracted significant attention with its compact design, featuring a 20% smaller footprint than TOPAZ and improved forward visibility. Its intelligent features—including haptic feedback, RFID-based user personalization, wireless tablet control, and a real-time driving camera—generated strong interest for their ability to support efficient bedside imaging workflows.",
        ],
        image:
          "/wp-content/uploads/2026/08/2026_indiahealth_retouch-17-edited.jpg",
      },
      {
        heading:
          "Connecting with Healthcare Professionals and Partners at India Health 2026",
        paragraphs: [
          "India Health 2026 provided DRGEM with a valuable opportunity to connect directly with healthcare professionals, distribution partners, and industry representatives from India and neighboring regions. The strong interest and active discussions throughout the exhibition highlighted the growing demand in the Indian healthcare market for mobile X-ray solutions that deliver reliable imaging performance, excellent mobility, and efficient workflows.",
          "Through this exhibition, DRGEM was able to further strengthen its position in the Indian and South Asian healthcare markets while gathering diverse insights into the evolving clinical landscape and customer needs.",
          "DRGEM sincerely thanks everyone who visited our booth at India Health 2026 and showed interest in RAYMO, PROMO, and TOPAZ. Building on the successful conclusion of the exhibition, DRGEM will continue its commitment to delivering reliable and innovative X-ray solutions worldwide, supporting healthcare professionals with more efficient diagnostic workflows and better patient care.",
        ],
        image:
          "/wp-content/uploads/2026/08/2026_indiahealth_retouch-4-e1787547653831-1024x822.jpg",
      },
    ],
    galleryImages: [
      "/wp-content/uploads/2026/08/2026_indiahealth_retouch-12-1024x768.jpg",
      "/wp-content/uploads/2026/08/2026_indiahealth_retouch-13-1024x768.jpg",
      "/wp-content/uploads/2026/08/2026_indiahealth_retouch-16-1024x768.jpg",
      "/wp-content/uploads/2026/08/2026_indiahealth_retouch-11-1024x768.jpg",
      "/wp-content/uploads/2026/08/2026_indiahealth_retouch-10-1024x768.jpg",
      "/wp-content/uploads/2026/08/2026_indiahealth_retouch-14-1024x768.jpg",
      "/wp-content/uploads/2026/08/2026_indiahealth_retouch-15-1024x768.jpg",
    ],
    relatedSlugs: [
      "drgem-at-india-health-2026",
      "drgem-to-participate-in-india-health-2026",
      "drgem-president-j-b-park-featured-in-newsweek",
    ],
    content: [
      "DRGEM concluded India Health 2026 at Bharat Mandapam in New Delhi, showcasing RAYMO, PROMO, and TOPAZ mobile digital X-ray systems.",
    ],
  },
  {
    slug: "drgem-at-india-health-2026",
    title: "DRGEM at India Health 2026",
    date: "August 21, 2026",
    publishedAt: "2026-08-21",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "kurtlee",
    excerpt:
      "DRGEM, a global leader in medical imaging solutions, participates in India Health 2026, presenting RAYMO, PROMO, and TOPAZ mobile X-ray systems.",
    metaDescription:
      "DRGEM participates in India Health 2026 from August 21 to 23, presenting RAYMO, PROMO, and TOPAZ mobile digital radiography systems.",
    thumbnail:
      "/wp-content/uploads/2026/08/2026_India-Health_02-edited-e1787300586378.jpeg",
    coverImage:
      "/wp-content/uploads/2026/08/2026_India-Health_plus_02-1-1024x768.jpeg",
    href: "/drgem-at-india-health-2026",
    subtitle: "Mobile X-ray System Lineup at India Health 2026",
    sections: [
      {
        heading: "DRGEM at India Health 2026",
        paragraphs: [
          "DRGEM, a global leader in medical imaging solutions, participates in India Health 2026, held from August 21 to 23. At this year’s exhibition, DRGEM presents its mobile X-ray system lineup, highlighting enhanced portability, workflow efficiency, and high-performance imaging tailored for diverse clinical environments.",
        ],
        image: "/wp-content/uploads/2026/08/2026_India-Health_02-1024x768.jpeg",
      },
      {
        heading: "Key Product Highlights at India Health 2026",
        paragraphs: [
          "RAYMO: A compact and intelligent mobile X-ray system designed to maximize spatial efficiency. Featuring a 20% smaller footprint than TOPAZ and improved forward visibility, RAYMO enables seamless navigation in narrow ICUs and crowded hospital wards. Equipped with haptic feedback, RFID-based personalization, wireless tablet control, and a real-time driving camera, it supports safe transport and rapid bedside diagnostic workflows.",
          "PROMO: A highly reliable manual mobile X-ray system balancing advanced performance with practical usability. Equipped with a high-power 40kW capacitor generator, Software Grid technology, and a 180-degree rotating column, PROMO delivers fixed-system-level image quality while reducing dose and operator fatigue during high-volume clinical rounds.",
          "TOPAZ: A motorized mobile X-ray system built for demanding clinical conditions. Featuring a robust power-assisted drive, 330-degree column rotation, high-output 40kW generator, and intuitive software, TOPAZ offers effortless mobility and flexible positioning to support fast, high-resolution diagnostic imaging.",
          "Through its presence at India Health 2026, DRGEM continues to strengthen its footprint in the South Asian medical technology market by delivering innovative and dependable mobile diagnostic solutions that enhance patient care and operational efficiency.",
        ],
        image:
          "/wp-content/uploads/2026/08/2026_India-Health_plus_10-1024x768.jpeg",
      },
    ],
    galleryImages: [
      "/wp-content/uploads/2026/08/Social_IndiaHealth_3-768x1024-1.jpg",
      "/wp-content/uploads/2026/08/Social_IndiaHealth_4-768x1024-1.jpg",
      "/wp-content/uploads/2026/08/Social_IndiaHealth_5-768x1024-1.jpg",
    ],
    eventDetails: [
      { label: "Dates", value: "August 21–23, 2026" },
      { label: "Venue", value: "Bharat Mandapam, New Delhi, India" },
    ],
    relatedSlugs: [
      "drgem-wraps-up-india-health-2026",
      "drgem-to-participate-in-india-health-2026",
      "drgem-president-j-b-park-featured-in-newsweek",
    ],
    content: [
      "DRGEM participates in India Health 2026, held from August 21 to 23, showcasing RAYMO, PROMO, and TOPAZ.",
    ],
  },
  {
    slug: "drgem-to-participate-in-india-health-2026",
    title: "DRGEM to Participate in ‘India Health 2026’",
    date: "August 20, 2026",
    publishedAt: "2026-08-20",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "kurtlee",
    excerpt:
      "“RAYMO”, an FDA-approved and CE-certified mobile DR system, makes its debut in India, enhancing imaging convenience and mobility.",
    metaDescription:
      "DRGEM announces its participation in India Health 2026, introducing the FDA-approved and CE-certified RAYMO mobile DR system at Booth B38.",
    thumbnail:
      "/wp-content/uploads/2026/08/News_img_IndiaHealth_RAYMO-e1787116583409.jpg",
    coverImage:
      "/wp-content/uploads/2026/08/News_img_IndiaHealth_RAYMO-1024x550.jpg",
    href: "/drgem-to-participate-in-india-health-2026",
    subtitle: "RAYMO Mobile DR System Makes Its Debut in India",
    sections: [
      {
        heading: "RAYMO Makes Its Debut in India",
        paragraphs: [
          "– “RAYMO”, an FDA-approved and CE-certified mobile DR system, makes its debut in India",
          "– Enhancing imaging convenience and mobility stability with its compact design and user-customizable features",
          "DRGEM (263690, CEO J. B. Park), a global medical imaging solutions company, is set to enter the Indian medical imaging market with its next-generation mobile DR system. DRGEM announced that it will participate in the medical device exhibition “India Health 2026,” taking place from August 21 to 23 at Bharat Mandapam in New Delhi, India, where it will unveil its mobile DR system, “RAYMO,” to the Indian market for the first time.",
          "Through this exhibition, DRGEM plans to expand its network with local medical institutions and partners and strengthen its brand presence in the Indian market. In particular, the company plans to showcase RAYMO, which enhances imaging efficiency in clinical settings, to highlight DRGEM’s capabilities in mobile medical imaging solutions.",
          "RAYMO is a mobile DR system that has received approval from the U.S. Food and Drug Administration (FDA) and CE certification in Europe. Its compact design incorporates RFID-based automatic adjustments for the monitor angle and driving handle height tailored to each user, as well as automatic software settings, maximizing imaging convenience. It also features a smooth ride and a built-in camera, significantly enhancing stability during equipment movement.",
          "J. B. Park, CEO of DRGEM, stated, “This exhibition, which marks the first introduction of RAYMO to the Indian market, is a meaningful opportunity to directly showcase DRGEM’s mobile medical imaging technology to local customers,” adding, “We will continue to expand our presence in the local market based on differentiated solutions that address the diverse needs of the Indian healthcare sector.” India Health 2026 will be held from August 21 to 23 at the Bharat Mandapam in New Delhi, India. DRGEM plans to exhibit RAYMO at Booth B38, where it will conduct product demonstrations and consultations.",
        ],
      },
    ],
    eventDetails: [
      { label: "Dates", value: "August 21–23, 2026" },
      { label: "Venue", value: "Bharat Mandapam, New Delhi, India" },
      { label: "Booth", value: "Booth B38" },
    ],
    relatedSlugs: [
      "drgem-at-india-health-2026",
      "drgem-wraps-up-india-health-2026",
      "drgem-reports-strong-h1-2026-financial-results",
    ],
    content: [
      "DRGEM unveils the FDA-approved and CE-certified RAYMO mobile DR system in India at India Health 2026 Booth B38.",
    ],
  },
  {
    slug: "drgem-reports-strong-h1-2026-financial-results",
    title: "DRGEM Reports Strong H1 2026 Financial Results",
    date: "August 15, 2026",
    publishedAt: "2026-08-15",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "kurtlee",
    excerpt:
      "DRGEM achieved consolidated sales of 57.2 billion KRW (+13.3% YoY) and operating profit of 6.2 billion KRW (+33.9% YoY) in H1 2026.",
    metaDescription:
      "DRGEM reports consolidated H1 2026 financial results of 57.2 billion KRW in sales and 6.2 billion KRW in operating profit.",
    thumbnail: "/wp-content/uploads/2026/08/logo_drgem_cyangr.png",
    coverImage: "/wp-content/uploads/2026/05/DRGEM_logo.png",
    href: "/drgem-reports-strong-h1-2026-financial-results",
    subtitle: "Consolidated H1 2026 Performance & Growth Strategy",
    sections: [
      {
        heading: "H1 2026 Financial Performance",
        paragraphs: [
          "DRGEM announced on the 14th that it achieved consolidated sales of 57.2 billion KRW and an operating profit of 6.2 billion KRW in the first half. These represent a year-on-year growth of 13.3% and 33.9%, respectively. This result was driven by expanded overseas sales and product mix improvements. The operating profit margin rose by approximately 1.7 percentage points to 10.9%. In the second quarter, sales reached 29.9 billion KRW and operating profit reached 3.5 billion KRW. Notably, these increased by 10.0% and 23.4%, respectively.",
        ],
      },
      {
        heading: "Key Drivers of Growth and Global Market Expansion",
        paragraphs: [
          "The improvement in performance was driven by the growth of the digital radiography (DR) market and stable sales of the main General DR products. Increasing overseas demand and an improved product mix, resulting from an expanded revenue share of system products, contributed to enhanced profitability.",
          "DRGEM is maintaining stable sales in major existing markets such as North America and Europe. At the same time, it is strengthening its push into emerging markets including South America and Asia. DRGEM plans to expand sales in regions with high demand for digital X-ray conversion.",
        ],
      },
      {
        heading: "Growth Strategy and Expanded Portfolio for H2",
        paragraphs: [
          "DRGEM plans to continue its earnings growth in the second half of the year. Notably, a 19.3 billion KRW medical equipment supply contract in Turkey will begin impacting 2026 Financial Results H1 from the third quarter. DRGEM is expected to broaden its overseas market share by expanding its product portfolio with RAYMO, a new mobile X-ray system that received FDA clearance and CE certification in the first half. In addition, PROVUE, an AI-based C-Arm X-ray system, is scheduled for release in the second half. Additionally, DRGEM plans to initiate its ultrasound business by leveraging its global partner channel of over 300 distributors across more than 130 countries.",
          "DRGEM plans to expand its business scope in the medium term to include industrial X-ray equipment, other medical devices, and new software, thereby strengthening its competitiveness as a digital medical imaging solutions provider.",
          "“Our first-half performance demonstrates both DRGEM’s product competitiveness and profitability in the global market,” said DRGEM. “We will diversify our revenue structure through new product launches and business initiatives, while establishing sustainable growth momentum through quality competitiveness and cost reduction.”",
        ],
      },
    ],
    tables: [
      {
        caption: "Attachment. Financial Performance Summary: H1 2026 (Unit: KRW)",
        headers: ["Type", "H1 26", "H1 25", "YoY"],
        rows: [
          ["Revenue", "57.2B", "50.5B", "+13.3%"],
          ["Operating Profit", "6.2B", "4.63B", "+33.9%"],
          ["Operating Margin", "10.9%", "9.2%", "+1.7%p"],
          ["Net Profit", "7.6B", "2.07B", "+267.2%"],
        ],
      },
    ],
    relatedSlugs: [
      "daegu-mfds-visit-drgem-gimcheon-factory",
      "drgem-president-j-b-park-featured-in-newsweek",
      "drgem-provue-mobile-c-arm-mfds-approval",
    ],
    content: [
      "DRGEM announced consolidated sales of 57.2 billion KRW (+13.3% YoY), operating profit of 6.2 billion KRW (+33.9% YoY), and net profit of 7.6 billion KRW (+267.2% YoY) in H1 2026.",
    ],
  },
  {
    slug: "daegu-mfds-visit-drgem-gimcheon-factory",
    title: "Daegu MFDS Visits DRGEM Gimcheon Factory to Discuss Export Support",
    date: "August 7, 2026",
    publishedAt: "2026-08-07",
    category: "DRGEM News",
    categories: ["DRGEM News"],
    categorySlugs: ["drgem-news"],
    author: "kurtlee",
    excerpt:
      "On August 6, officials from the Daegu Regional Office of Food and Drug Safety visited DRGEM’s Gimcheon manufacturing facility to inspect production lines and discuss export support.",
    metaDescription:
      "Daegu Regional Office of Food and Drug Safety officials visit DRGEM's Gimcheon factory to discuss medical device export support.",
    thumbnail: "/wp-content/uploads/2026/08/DaeguMFDS_TN.png",
    coverImage: "/wp-content/uploads/2026/08/DaeguMFDS_1-1024x768.jpg",
    href: "/daegu-mfds-visit-drgem-gimcheon-factory",
    subtitle: "Quality Assurance & Global Export Collaboration",
    sections: [
      {
        heading: "Key Highlights",
        paragraphs: [
          "Export Support: Discussions focused on quality assurance and policy support to drive global growth for K-medical devices.",
          "Facility Tour: Daegu Regional MFDS visited DRGEM Gimcheon Factory to overview the diagnostic X-ray system manufacturing site.",
        ],
      },
      {
        heading:
          "Daegu Regional Office of Food and Drug Safety Officials Tour DRGEM’s Gimcheon Factory",
        paragraphs: [
          "On August 6, officials from the Daegu Regional Office of Food and Drug Safety visited our Gimcheon manufacturing facility. The delegation toured our diagnostic X-ray production lines and inspected our manufacturing operations. During the visit, both parties discussed strategies to enhance global competitiveness and expand exports of Korean medical devices.",
          "The visit served to review our quality control capabilities through direct on-site engagement. Additionally, officials from the Daegu Regional Office of Food and Drug Safety discussed policy support measures to support our global market growth.",
        ],
        image: "/wp-content/uploads/2026/08/DaeguMFDS_5-1024x768.jpg",
      },
      {
        heading:
          "Committing to Global Healthcare Quality and Technological Innovation",
        paragraphs: [
          "During the tour, Daegu MFDS officials viewed our active X-ray production lines and test facilities to review our diagnostic X-ray system manufacturing site. The tour provided a broad overview of our quality assurance and operational processes.",
          "Daegu MFDS officials highly praised DRGEM’s dedication to manufacturing excellence and pledged continued support for industry growth. Moving forward, DRGEM will continue to adhere strictly to the safety and quality standards established by the Ministry of Food and Drug Safety. By leveraging continuous technological innovation and maintaining world-class manufacturing standards, we will further solidify our leadership and strong market presence in the global diagnostic X-ray industry.",
        ],
        image: "/wp-content/uploads/2026/08/DaeguMFDS_4-1024x768.jpg",
      },
    ],
    galleryImages: [
      "/wp-content/uploads/2026/08/DaeguMFDS_3-1024x768.jpg",
    ],
    relatedSlugs: [
      "drgem-reports-strong-h1-2026-financial-results",
      "drgem-provue-mobile-c-arm-mfds-approval",
      "drgem-to-participate-in-india-health-2026",
    ],
    content: [
      "Officials from the Daegu Regional Office of Food and Drug Safety visited DRGEM's Gimcheon manufacturing facility on August 6 to review quality control and discuss export support.",
    ],
  },
  {
    slug: "stitching-stand",
    title: "Introducing DRGEM’s Stitching Stand",
    date: "August 1, 2026",
    publishedAt: "2026-08-01",
    category: "Product Updates",
    categories: ["DRGEM News", "Product Updates"],
    categorySlugs: ["drgem-news", "product-updates"],
    excerpt:
      "The Beginning of Unwavering Diagnosis. DRGEM introduces its newly upgraded Stitching Stand with reinforced structural stability for whole spine and long bone examinations.",
    metaDescription:
      "Maximize imaging accuracy with the Stitching Stand, built to reduce micro-vibrations and ensure patient comfort during scans.",
    thumbnail: "/wp-content/uploads/2026/07/NEW-Stitching-Stand_TN.png",
    coverImage:
      "/wp-content/uploads/2026/07/Stitching-Stand_main_BG-scaled.png",
    href: "/stitching-stand",
    subtitle: "The Beginning of Unwavering Diagnosis",
    videoUrl: "/wp-content/uploads/2026/07/Stitching-Stand2.mp4",
    sections: [
      {
        heading: "Stitching Stand Overview",
        paragraphs: [
          "DRGEM's Stitching Stand is an essential diagnostic solution designed for long-length examinations such as whole spine and long bone studies. Moreover, it is created for seamless workflow in busy clinical environments. The standard stitching stand delivers reliable patient positioning, space-saving design, and excellent cost-efficiency for daily radiography needs.",
        ],
      },
      {
        heading: "The Beginning of Unwavering Diagnosis: Enhanced Model",
        paragraphs: [
          "To meet the high clinical demands of advanced radiology, we are proud to introduce our newly upgraded Stitching Stand, now with reinforced structural stability. The key to successful image stitching is seamlessly merging multiple exposures while maintaining high alignment precision.",
        ],
      },
      {
        heading: "Structural Stability & Patient Safety",
        paragraphs: [
          "Built with a reinforced frame, the stand holds the patient vertically aligned and steady across multiple exposures. By eliminating micro-vibrations and supporting patient weight, it provides a sense of stability while ensuring consistent image clarity.",
        ],
        image: "/wp-content/uploads/2026/07/Stitching-Stand_list_01.png",
      },
      {
        heading: "Effortless & Efficient Radiographer Workflow",
        paragraphs: [
          "Designed with a one-touch locking handle and low-friction sliding mechanism, it minimizes physical effort for radiographers. Besides that, it delivers quick, precise positioning.",
        ],
        image: "/wp-content/uploads/2026/07/Stitching-Stand_list_02.png",
      },
      {
        heading: "Space-Saving Flexibility & Accessibility",
        paragraphs: [
          "Featuring a foldable step and adjustable stand width, it maximizes room efficiency. At the same time, it makes positioning effortless for any patient type, even in compact spaces.",
        ],
      },
      {
        heading: "Seamless System Integration",
        paragraphs: [
          "Engineered for seamless integration with DRGEM’s ceiling-suspended and floor-mounted X-ray systems, the stand ensures perfect synchronization through precise tube-to-detector auto-tracking. When combined with RADMAX software’s auto-stitching, it delivers optimal synergy to produce high-resolution, distortion-free full-body images in record time. Ultimately, the Long-Length Examination Stand completes a seamless, integrated diagnostic workflow.",
        ],
        image: "/wp-content/uploads/2026/07/Stitching-Stand_003-1024x492.png",
      },
    ],
    relatedSlugs: [
      "introducing-adjustable-overhead-handgrip",
      "introducing-anr",
      "a-sneak-peek-at-drgems-ap-crest",
    ],
    content: [
      "DRGEM introduces its newly upgraded Stitching Stand with reinforced structural stability, one-touch locking handle, foldable step, and seamless RADMAX auto-stitching integration.",
    ],
  },
  {
    slug: "drgem-provue-mobile-c-arm-mfds-approval",
    title: "AI Mobile C-arm PROVUE Wins MFDS Approval",
    date: "July 7, 2026",
    publishedAt: "2026-07-07",
    category: "Product Updates",
    categories: ["DRGEM News", "Product Updates"],
    categorySlugs: ["drgem-news", "product-updates"],
    excerpt:
      "DRGEM obtained MFDS manufacturing certification for PROVUE-5S, PROVUE-15S, and PROVUE-5A Mobile C-arm systems featuring KAIST joint-research AI low-dose denoising.",
    metaDescription:
      "DRGEM's AI PROVUE Mobile C-arm has achieved MFDS approval, marking a global launch in 2026. Discover our low-dose AI imaging technology today!",
    thumbnail:
      "/wp-content/uploads/2026/07/DRGEM_PROVUE_국내제조인증_TN.png",
    coverImage:
      "/wp-content/uploads/2026/07/DRGEM_보도자료_PROVUE_260706-1024x768.png",
    href: "/drgem-provue-mobile-c-arm-mfds-approval",
    subtitle: "Full-scale Global Launch to Begin in the Second Half of the Year",
    sections: [
      {
        heading: "MFDS Manufacturing Certification for PROVUE Mobile C-arm",
        paragraphs: [
          "– Development of a denoising algorithm based on joint research with KAIST, reducing the radiation exposure burden on medical staff and patients",
          "– Pushing for a global launch in the second half of this year, expanding the mobile diagnostic imaging equipment portfolio",
          "DRGEM recently obtained MFDS manufacturing certification for our new PROVUE Mobile C-arm (X-ray fluoroscopy system). This key approval officially validates our advanced AI-based low-dose imaging technology.",
          "We proudly announce that this certification covers three models: PROVUE-5S, PROVUE-15S, and PROVUE-5A. The medical device fully complies with all regulatory safety and quality requirements. This official recognition lays a solid foundation for our expansion into both domestic and global markets.",
        ],
      },
      {
        heading: "Development of a Denoising Algorithm Based on Joint Research with KAIST",
        paragraphs: [
          "During surgical procedures, a mobile C-arm system uses X-rays in real time. Therefore, the system must minimize radiation exposure while delivering clear images. DRGEM applied a powerful AI-based imaging engine to the PROVUE Mobile C-arm. This engine enables real-time fluoroscopic imaging even in low voltage and low current environments. This technology reduces the radiation burden on medical staff and patients. At the same time, it ensures excellent image quality for accurate diagnosis.",
          "Specifically, we applied a new denoising algorithm developed through joint research with KAIST. This algorithm effectively removes image noise during low-dose imaging. It lowers the total radiation dose while delivering crisp, clear X-ray images. This breakthrough will strengthen our technological leadership in the fluoroscopy market.",
        ],
      },
      {
        heading: "Leaping Forward into the Global Healthcare Market",
        paragraphs: [
          "The domestic manufacturing certification of the PROVUE Mobile C-arm is a meaningful milestone. This achievement proves DRGEM’s advanced image processing technology and strong market competitiveness once again. Building on this success, we are now accelerating mass production preparations to officially showcase the system to the global market in the second half of 2026.",
          "Through continuous research and quality innovation, we will provide safer, more reliable medical imaging solutions worldwide. Starting with the PROVUE Mobile C-arm, we will continuously expand our next-generation diagnostic product portfolio to further enhance our competitiveness in the global market.",
        ],
      },
    ],
    relatedSlugs: [
      "daegu-mfds-visit-drgem-gimcheon-factory",
      "introducing-anr",
      "drgem-enters-ultrasound-business-expanding-diagnostic-imaging-portfolio",
    ],
    content: [
      "DRGEM obtained MFDS manufacturing certification for PROVUE-5S, PROVUE-15S, and PROVUE-5A Mobile C-arm systems with KAIST joint-research AI denoising.",
    ],
  },
  {
    slug: "introducing-anr",
    title: "Introducing ANR™",
    date: "June 26, 2026",
    publishedAt: "2026-06-26",
    category: "Product Updates",
    categories: ["DRGEM News", "Product Updates"],
    categorySlugs: ["drgem-news", "product-updates"],
    author: "kurtlee",
    excerpt:
      "ANR™ (Advanced Noise Reduction) is DRGEM’s advanced image enhancement technology designed to reduce unwanted image noise while preserving natural anatomical detail and sharpness.",
    metaDescription:
      "ANR™ (Advanced Noise Reduction): Superior Noise Reduction in RADMAX Imaging Solutions.",
    thumbnail: "/wp-content/uploads/2026/06/Social_INR_TN_3.png",
    coverImage: "/wp-content/uploads/2026/06/slider_chest_INR.png",
    href: "/introducing-anr",
    subtitle: "Advanced Noise Reduction Technology",
    sections: [
      {
        heading: "Advanced Noise Reduction Technology",
        paragraphs: [
          "Reducing radiation exposure is an important consideration in digital radiography. However, lower dose imaging environments may increase image noise, potentially affecting the visibility of fine anatomical structures and overall image clarity.",
          "ANR™ (Advanced Noise Reduction) is DRGEM’s advanced image enhancement technology designed to reduce unwanted image noise while preserving natural anatomical detail and image sharpness. By optimizing image clarity and contrast balance, ANR™ supports a clearer and more refined digital radiography experience across various clinical imaging environments.",
          "Built on advanced image processing technologies, ANR™ suppresses unnecessary noise while maintaining structural detail and edge definition without excessive blurring. Unlike conventional noise reduction approaches that may compromise image texture or sharpness, ANR™ is designed to preserve the natural appearance of the original X-ray image while enhancing overall visual clarity and contrast perception.",
        ],
      },
      {
        heading: "Integrated into RADMAX Imaging Software",
        paragraphs: [
          "ANR™ is integrated into DRGEM’s imaging software platform, RADMAX, enabling advanced image enhancement within DRGEM’s digital radiography workflow.",
          "This balanced image optimization supports cleaner and more consistent image presentation across clinical environments. ANR™ also reflects DRGEM’s ongoing development efforts in AI-assisted imaging technologies, combining advanced image processing expertise with future imaging innovation.",
        ],
      },
    ],
    comparisonPairs: [
      {
        title: "See the Clarity: Noise Reduction in Action (Chest)",
        withLabel: "With ANR™",
        withoutLabel: "Without ANR™",
        withImage: "/wp-content/uploads/2026/06/slider_chest_INR.png",
        withoutImage: "/wp-content/uploads/2026/06/slider_chest_non-1.png",
      },
      {
        title: "Clinical Images — Lumbar Spine AP",
        withLabel: "With ANR™",
        withoutLabel: "Without ANR™",
        withImage: "/wp-content/uploads/2026/06/I00001-scaled.png",
        withoutImage: "/wp-content/uploads/2026/06/I00002-scaled.png",
      },
      {
        title: "Clinical Images — Pelvis AP",
        withLabel: "With ANR™",
        withoutLabel: "Without ANR™",
        withImage: "/wp-content/uploads/2026/06/I00005_mosaic-scaled.png",
        withoutImage: "/wp-content/uploads/2026/06/I00006_mosaic-scaled.png",
      },
      {
        title: "Clinical Images — Hip Lateral",
        withLabel: "With ANR™",
        withoutLabel: "Without ANR™",
        withImage: "/wp-content/uploads/2026/06/I00007-scaled.png",
        withoutImage: "/wp-content/uploads/2026/06/I00008-scaled.png",
      },
    ],
    relatedSlugs: [
      "stitching-stand",
      "drgem-provue-mobile-c-arm-mfds-approval",
      "introducing-adjustable-overhead-handgrip",
    ],
    content: [
      "ANR™ (Advanced Noise Reduction) is DRGEM's RADMAX-integrated image enhancement technology designed to suppress noise while preserving natural anatomical detail.",
    ],
  },
  {
    slug: "introducing-adjustable-overhead-handgrip",
    title: "Introducing Adjustable Overhead Handgrip",
    date: "May 26, 2026",
    publishedAt: "2026-05-26",
    category: "Product Updates",
    categories: ["DRGEM News", "Product Updates"],
    categorySlugs: ["drgem-news", "product-updates"],
    author: "kurtlee",
    excerpt:
      "Smart Rotational Design. Easier Patient Positioning. DRGEM introduces the Adjustable Overhead Handgrip with horizontal and vertical rotation for Wall Bucky Stand workflows.",
    metaDescription:
      "Smart Rotational Design and Easier Patient Positioning with DRGEM's Adjustable Overhead Handgrip.",
    thumbnail: "/wp-content/uploads/2026/05/News_img_Handgrip_thum.jpg",
    coverImage: "/wp-content/uploads/2026/05/News_img_Handgrip_1.jpg",
    href: "/introducing-adjustable-overhead-handgrip",
    subtitle: "Smart Rotational Design. Easier Patient Positioning.",
    sections: [
      {
        heading: "Smart Rotational Design for Efficient Patient Positioning",
        paragraphs: [
          "DRGEM introduces the Adjustable Overhead Handgrip, an optional feature designed to support efficient patient positioning and workflow during X-ray examinations. With its overhead adjustable handgrip, the system provides enhanced positioning flexibility to improve usability for radiographers and patient support during imaging procedures.",
        ],
      },
      {
        heading: "Horizontal Axis Rotation",
        paragraphs: [
          "Allows precise adjustments to the Adjustable Overhead Handgrip height through seamless horizontal rotation, accommodating a wide range of patient heights and body types effortlessly.",
        ],
        image: "/wp-content/uploads/2026/05/News_img_Handgrip_2_1.png",
      },
      {
        heading: "Vertical Axis Rotation",
        paragraphs: [
          "Adjusts the Adjustable Overhead Handgrip position front-to-back through intuitive vertical rotation, establishing a highly secure and comfortable posture for patients with limited mobility.",
        ],
        image: "/wp-content/uploads/2026/05/News_img_Handgrip_2_2.png",
      },
      {
        heading: "Seamless Compatibility & Cost-Effective Upgrade",
        paragraphs: [
          "Seamless Compatibility: Engineered to facilitate a seamless 1:1 replacement with previously supplied mass-produced fixed overhead handgrips.",
          "Cost-Effective Upgrade: No need to replace the entire Wall Bucky Stand (WBS). Simply swap out the existing fixed handgrip for the new adjustable model.",
        ],
        image: "/wp-content/uploads/2026/05/News_img_Handgrip_3_1.png",
      },
    ],
    specs: [
      {
        label: "Compatible Models (GXR Analog & Digital Series)",
        value: "GXR-S, GXR-CS, GXR-US, GXR-SD, GXR-CSD, GXR-USD",
      },
      {
        label: "Device Support (WBS Full Lineup)",
        value:
          "WBS (Manual), WBS (Motorized), WBS-TM (Manual), WBS-TM (Motorized), WBS-TA (Actuator), WBS-TA (Deluxe)",
      },
    ],
    relatedSlugs: [
      "stitching-stand",
      "introducing-anr",
      "a-sneak-peek-at-drgems-ap-crest",
    ],
    content: [
      "DRGEM introduces the Adjustable Overhead Handgrip featuring horizontal and vertical axis rotation and 1:1 compatibility with GXR series Wall Bucky Stands.",
    ],
  },
  {
    slug: "drgem-enters-ultrasound-business-expanding-diagnostic-imaging-portfolio",
    title:
      "DRGEM Enters Ultrasound Business, Expanding Diagnostic Imaging Portfolio",
    date: "March 16, 2026",
    publishedAt: "2026-03-16",
    category: "Product Updates",
    categories: ["DRGEM News", "Product Updates"],
    categorySlugs: ["drgem-news", "product-updates"],
    author: "kurtlee",
    excerpt:
      "Launch of DS20 and DS30 marks DRGEM’s strategic expansion beyond its existing diagnostic X-ray business into ultrasound imaging across 120 countries.",
    metaDescription:
      "DRGEM enters the ultrasound business with the launch of DS20 and DS30 diagnostic ultrasound systems.",
    thumbnail: "/wp-content/uploads/2026/03/PR_TN.png",
    coverImage: "/wp-content/uploads/2026/03/News_2603_DS3020-1024x597.jpg",
    href: "/drgem-enters-ultrasound-business-expanding-diagnostic-imaging-portfolio",
    subtitle:
      "Launch of DS20 and DS30 Marks Strategic Expansion Beyond Existing X-ray Business",
    sections: [
      {
        heading: "Strategic Expansion Beyond Existing X-ray Business",
        paragraphs: [
          "DRGEM (CEO J. B. Park), a global leader in X-ray solutions, is taking a bold step forward by officially launching the DS20 and DS30 diagnostic ultrasound systems. This launch marks a pivotal moment in our journey to become a comprehensive diagnostic imaging solution provider. Moreover, we are diversifying our portfolio beyond our renowned X-ray technology. This change will help us better serve the evolving needs of the medical community.",
        ],
      },
      {
        heading: "Precision Meets Efficiency: Introducing the DS30 and DS20",
        paragraphs: [
          "Our first ultrasound lineup, the DS30 and DS20, is engineered with high-resolution image processing technology to ensure precise diagnosis and streamlined workflows. The DS30 is specifically designed to maximize clinical efficiency and diagnostic accuracy in demanding environments. In contrast, the DS20 features a compact design, offering exceptional mobility across various clinical settings. Together, they allow us to provide customized solutions. These solutions are tailored to the specific goals of any medical institution.",
        ],
      },
      {
        heading: "Building a Future-Ready Diagnostic Portfolio",
        paragraphs: [
          "Starting with this launch, DRGEM is committed to the full-scale expansion of our ultrasound business. We aim to continuously strengthen our diagnostic imaging portfolio. This will be done with a diversified lineup optimized for complex medical environments. By doing so, we strive to improve diagnostic capabilities for healthcare providers. We also aim to solidify our presence as a trusted partner in the global market.",
          "Furthermore, we will accelerate the global reach of our ultrasound business by utilizing our established network of 250 dealers across 120 countries. Based on the strong partnerships built through our X-ray business, we are confident in our ability to secure a significant presence in the ultrasound market within a short period. As a result, we will deliver quality care to more patients worldwide.",
          "“This entry into the ultrasound market is a significant turning point for DRGEM, allowing us to expand our expertise from X-ray specialization to the broader diagnostic imaging field,” said J.B. Park, CEO of DRGEM. “By strengthening our portfolio to include both X-ray and ultrasound, we are dedicated to providing even greater, more differentiated value to medical institutions around the world.”",
        ],
      },
    ],
    relatedSlugs: [
      "drgem-provue-mobile-c-arm-mfds-approval",
      "drgem-president-j-b-park-featured-in-newsweek",
      "drgem-ceo-highlights-innovation-at-knu-forum",
    ],
    content: [
      "DRGEM launches the DS20 and DS30 diagnostic ultrasound systems, expanding beyond X-ray across its global network of 250 dealers in 120 countries.",
    ],
  },
  {
    slug: "topaz-gets-smarter-introducing-smart-control-features",
    title: "TOPAZ Gets Smarter: Introducing “Smart Control” Features",
    date: "April 24, 2025",
    publishedAt: "2025-04-24",
    category: "Product Updates",
    categories: ["DRGEM News", "Product Updates"],
    categorySlugs: ["drgem-news", "product-updates"],
    excerpt:
      "DRGEM’s TOPAZ takes a step forward with tablet-based Smart Control features including Wi-Fi remote exposure, precision movement, live video/voice streaming, and multilingual guidance.",
    metaDescription:
      "Discover TOPAZ Smart Control features including Wi-Fi remote operation, precision positioning, live video and voice streaming, multilingual guidance, and RADMAX on Tablet.",
    thumbnail: "/wp-content/uploads/2025/05/image-1024x553.png",
    coverImage: "/wp-content/uploads/2025/05/image-1024x553.png",
    href: "/topaz-gets-smarter-introducing-smart-control-features",
    subtitle: "Tablet-Based Smart Control for Greater Safety, Efficiency & Convenience",
    sections: [
      {
        heading: "Smarter Mobile Radiography with Tablet Smart Control",
        paragraphs: [
          "DRGEM’s TOPAZ has taken a step forward with Smart Control functions using a tablet, offering greater safety, efficiency, and convenience.",
          "Operators can now control the system remotely via Wi-Fi, significantly reducing radiation exposure. Fine movement control allows precise positioning even in tight spaces, improving workflow in challenging environments like ICUs or patient rooms.",
          "Real-time video and voice streaming enable clear communication with patients from a distance. Multilingual voice guidance ensures smooth operation across diverse clinical settings. Together, these smart features help deliver faster, more accurate imaging and a better user experience wherever TOPAZ is used.",
        ],
      },
      {
        heading: "Safe Remote Control",
        paragraphs: [
          "Control TOPAZ remotely via Wi-Fi, effectively minimizing radiation exposure by allowing operators to work from separate spaces. Operators can adjust exposure settings either directly on the TOPAZ touchscreen or remotely via the tablet, providing greater flexibility and convenience.",
        ],
        image: "/wp-content/uploads/2025/05/image-1.png",
      },
      {
        heading: "Remote Precision Movement",
        paragraphs: [
          "Enhance handling in narrow spaces with advanced remote control features that allow precise adjustments. Once positioned, operators can use a tablet to make fine-tuned movements of TOPAZ, ensuring optimal placement without manual repositioning.",
        ],
        image: "/wp-content/uploads/2025/05/image-2.png",
      },
      {
        heading: "Live Video Streaming",
        paragraphs: [
          "TOPAZ offers real-time monitoring of patient positioning, seamlessly accessible on both the built-in touch monitor and especially the tablet, bringing precision and safety right to your fingertips wherever you are.",
        ],
        image: "/wp-content/uploads/2025/05/image-3.png",
      },
      {
        heading: "Live Voice Streaming",
        paragraphs: [
          "Speak to patients in real time during procedures through TOPAZ’s Live Voice Streaming feature on the tablet, ensuring clear guidance and supporting confident care.",
        ],
        image: "/wp-content/uploads/2025/05/image-4.png",
      },
      {
        heading: "Multilingual Preset Voice Guidance",
        paragraphs: [
          "Enhance patient cooperation during X-ray exams with the Multilingual Preset Voice Guidance feature on the tablet, with the option to add more languages. Operators can easily instruct patients to hold their breath and more in their native language, ensuring effective communication and improving the exam experience.",
        ],
        image: "/wp-content/uploads/2025/05/image-5.png",
      },
      {
        heading: "RADMAX on Tablet",
        paragraphs: [
          "Operate RADMAX software features directly from the tablet, including worklist access, procedure synchronization, image review, battery monitoring, detector settings, and collimator lamp control for a smoother mobile workflow.",
        ],
        image: "/wp-content/uploads/2025/05/image-6-1024x1024.png",
      },
    ],
    relatedSlugs: [
      "drgem-wraps-up-india-health-2026",
      "drgem-at-india-health-2026",
      "introducing-anr",
    ],
    content: [
      "TOPAZ Smart Control enables Wi-Fi remote exposure, fine movement positioning, live video and voice streaming, multilingual voice guidance, and RADMAX control via tablet.",
    ],
  },
];

export function getAllNewsArticles(): NewsArticleDetail[] {
  return NEWS_ARTICLES;
}

export function getNewsArticleBySlug(
  slug: string
): NewsArticleDetail | undefined {
  const normalized = slug.replace(/^\/|\/$/g, "").toLowerCase();
  return NEWS_ARTICLES.find((article) => article.slug === normalized);
}

export function getNewsCategoryMeta(
  slug: string
): NewsCategoryMeta | undefined {
  const normalized = slug.replace(/^\/|\/$/g, "").toLowerCase();
  return NEWS_CATEGORIES.find((cat) => cat.slug === normalized);
}

export function getPaginatedNews(
  items: NewsArticleDetail[],
  requestedPage: number
) {
  const totalCount = items.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / NEWS_PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const start = (currentPage - 1) * NEWS_PAGE_SIZE;
  return {
    articles: items.slice(start, start + NEWS_PAGE_SIZE),
    currentPage,
    totalPages,
    totalCount,
  };
}

export function getNewsByCategory(
  categorySlug: string,
  page = 1
): ReturnType<typeof getPaginatedNews> & { category: NewsCategoryMeta | undefined } {
  const normalized = categorySlug.replace(/^\/|\/$/g, "").toLowerCase();
  const category = getNewsCategoryMeta(normalized);
  const filtered = NEWS_ARTICLES.filter((article) =>
    article.categorySlugs.includes(normalized as NewsCategorySlug)
  );
  return {
    category,
    ...getPaginatedNews(filtered, page),
  };
}

export function getRelatedNewsArticles(
  article: NewsArticleDetail,
  count = 3
): NewsArticleDetail[] {
  const mapped = article.relatedSlugs
    .map((slug) => getNewsArticleBySlug(slug))
    .filter((item): item is NewsArticleDetail => Boolean(item));

  if (mapped.length >= count) {
    return mapped.slice(0, count);
  }

  const existing = new Set([article.slug, ...mapped.map((m) => m.slug)]);
  for (const candidate of NEWS_ARTICLES) {
    if (!existing.has(candidate.slug)) {
      mapped.push(candidate);
      existing.add(candidate.slug);
    }
    if (mapped.length >= count) break;
  }

  return mapped;
}
