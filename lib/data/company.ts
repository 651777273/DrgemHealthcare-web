import type { RegionalOffice } from "@/lib/types";

export interface CompanyHeroData {
  title: string;
  subtitle: string;
  eyebrow?: string;
  image?: string;
  imageAlt?: string;
}

export interface HistoryTimelineSlide {
  id: string;
  tabLabel: string;
  eraLabel: string;
  headline: string;
  summary: string;
  highlights: {
    period: string;
    title: string;
    details: string[];
  }[];
}

export interface UpcomingExhibitionCard {
  id: string;
  title: string;
  dates: string;
  location: string;
  booth?: string;
  summary: string;
  featuredSystems: string[];
  articleHref: string;
  statusLabel: string;
}

export interface SupportToolCard {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  ctaLabel: string;
  isDownload?: boolean;
  isExternal?: boolean;
}

export interface SupportPillar {
  number: string;
  title: string;
  points: string[];
}

export interface SupportDeskContact {
  title: string;
  phone: string;
  email: string;
  region: string;
}

export interface GlobalNetworkOffice extends RegionalOffice {
  id: string;
  postalCode?: string;
  fax?: string;
  mapEmbedUrl: string;
  mapOpenUrl: string;
  secondaryDepartment?: {
    title: string;
    phone: string;
    email: string;
  };
}

export interface CountryDialOption {
  country: string;
  dialCode: string;
}

export const ABOUT_US_DATA = {
  meta: {
    title: "About Us - DRGEM",
    description:
      "Delivering quality, value, and support in medical imaging worldwide. Learn about DRGEM's X-ray expertise, history, and global network.",
  },
  hero: {
    title: "About Us",
    subtitle: "Delivering quality, value, and support in medical imaging worldwide.",
    image: "/wp-content/uploads/2026/04/Page_About-Us_1.png",
    imageAlt: "DRGEM complete portfolio of diagnostic X-ray and ultrasound systems",
  } satisfies CompanyHeroData,
  overview: {
    heading: "DRGEM is a company specializing in X-ray technology",
    body: "Since its establishment in September 2003, DRGEM has been dedicated exclusively to the field of X-ray imaging, offering a comprehensive range of solutions for general diagnostic X-ray systems. Through continuous research, development, and product innovation, we deliver exceptional X-ray equipment while fulfilling our responsibilities and commitments to our customers, ensuring their utmost satisfaction.",
    backgroundImage: "/wp-content/uploads/2026/08/Main_bn_2.jpg",
    pillars: [
      { label: "Established", value: "September 2003" },
      { label: "Core Principle", value: "Quality, Value, and Support" },
      { label: "Global Reach", value: "120+ Countries & 200+ Partners" },
    ],
  },
  satisfaction: {
    heading: "Dedicated to Customer Satisfaction",
    body: "At DRGEM, we prioritize customer satisfaction by providing reliable, real-time support and service solutions. Our goal is to ensure that your experience with us is smooth, efficient, and hassle-free, no matter where you are in the world.",
    image: "/wp-content/uploads/2025/05/Page_About-Us_3.jpg",
    imageAlt: "DRGEM clinical and technical support team",
    tagline: "Your Best Healthcare",
  },
  history: {
    heading: "DRGEM History",
    intro:
      "DRGEM’s journey is marked by continuous innovation, global expansion, and a commitment to delivering reliable medical imaging solutions. From our early beginnings to our current global presence, each milestone reflects our dedication to quality, growth, and advancing diagnostic excellence. Explore our timeline to see how DRGEM has evolved into a trusted name in medical imaging worldwide.",
    slides: [
      {
        id: "foundation-global-footprint",
        tabLabel: "Phase I · Foundation & Global Footprint",
        eraLabel: "2003 – Expansion",
        headline: "Dedicated to X-ray Innovation & Global Manufacturing",
        summary:
          "Founded in September 2003, DRGEM built a specialized engineering and manufacturing foundation in Korea before expanding worldwide through dedicated subsidiaries and partner networks.",
        highlights: [
          {
            period: "September 2003",
            title: "Company Establishment",
            details: [
              "Founded with an exclusive focus on diagnostic X-ray technology and in-house high-frequency generator engineering.",
              "Established core R&D and corporate headquarters at Gwangmyeong Techno-Park in Gyeonggi-do, Korea.",
            ],
          },
          {
            period: "Manufacturing Scale",
            title: "Gimcheon & Gumi Production Facilities",
            details: [
              "Scaled precision manufacturing across the Gimcheon Factory and Gumi Factory in Gyeongsangbuk-do, Korea.",
              "Built standardized quality assurance and global export capabilities supporting partners worldwide.",
            ],
          },
          {
            period: "Global Network",
            title: "International Subsidiaries & Partner Reach",
            details: [
              "Established DRGEM America Inc. in Farmers Branch, Texas, and DRGEM India in Gurugram, Haryana.",
              "Expanded diagnostic X-ray installations across more than 120 countries with over 200 global partners.",
            ],
          },
        ],
      },
      {
        id: "next-gen-imaging-ai",
        tabLabel: "Phase II · Digital Radiography, AI & Multi-Modality",
        eraLabel: "Portfolio Expansion – 2026",
        headline: "Full-Spectrum Radiography, Software & Diagnostic Expansion",
        summary:
          "Building on trusted stationary and mobile DR platforms, DRGEM continues advancing AI-assisted workflows, software integration, C-arm certification, and ultrasound expansion.",
        highlights: [
          {
            period: "Core X-ray & Software Ecosystem",
            title: "Stationary, Mobile, DR Upgrade & Software",
            details: [
              "Delivered stationary systems (Auto Positioning System, GXR-SD, GXR-S, DIAMOND) and mobile systems (TOPAZ, PROMO, JADE).",
              "Developed RADMAX imaging software, GEMPACS, RadTrainer, AcquiDR retrofit solutions, and VXR-E/EC veterinary systems.",
            ],
          },
          {
            period: "2026 Portfolio Milestones",
            title: "RAYMO, Ultrasound & PROVUE Certification",
            details: [
              "Expanded into ultrasound with DS20 and DS30 diagnostic systems and won MFDS approval for AI Mobile C-arm PROVUE.",
              "Rolled out RAYMO motorized mobile DR with haptic feedback, RFID personalization, and compact mobility.",
            ],
          },
          {
            period: "RSNA 2026 Chicago",
            title: "Four New X-ray Systems Debut",
            details: [
              "Introduced AP CREST (5-axis Auto-Positioning with Power Assist), PODIX (dedicated podiatry X-ray), SlimX (compact straight-arm), and CutyX (5.9 kg battery-powered handheld).",
              "Strengthened global recognition serving healthcare providers across 130+ countries and 300+ partner organizations.",
            ],
          },
        ],
      },
    ] satisfies HistoryTimelineSlide[],
  },
  globalVideo: {
    heading: "DRGEM is a global company",
    body: "DRGEM’s X-ray systems are used for diagnosis and treatment in over 120 countries worldwide, in collaboration with more than 200 global partners.",
    thumbnailImage: "/wp-content/uploads/2025/06/Video_About-Us.jpg",
    thumbnailAlt: "DRGEM corporate overview video thumbnail",
    youtubeId: "FcshkB_Ft1Q",
    youtubeTitle: "DRGEM Global Corporate Overview Video",
  },
};

export const UPCOMING_EVENTS_DATA = {
  meta: {
    title: "Upcoming Events - DRGEM",
    description:
      "Join DRGEM at major international medical imaging exhibitions and conferences to explore our latest innovations in digital radiography.",
  },
  hero: {
    title: "Upcoming Events",
    subtitle:
      "Join us at major international events to explore our latest innovations in digital radiography.",
    image: "/wp-content/uploads/2026/04/Page_Upcoming_1.png",
    imageAlt: "DRGEM international medical imaging exhibitions and trade shows",
  } satisfies CompanyHeroData,
  calendarSection: {
    heading: "Upcoming Events & Key Dates",
    subtitle:
      "Stay updated with our latest Trade Shows. Discover opportunities to connect, learn, and grow with us.",
    embedUrl:
      "https://calendar.google.com/calendar/embed?src=1bc7140124fc097c2ff0b2a358501d171bc953db8e9279d8bd44f3c4092ecab0%40group.calendar.google.com&ctz=Asia%2FSeoul",
    directUrl:
      "https://calendar.google.com/calendar/u/0?cid=MWJjNzE0MDEyNGZjMDk3YzJmZjBiMmEzNTg1MDFkMTcxYmM5NTNkYjhlOTI3OWQ4YmQ0NGYzYzQwOTJlY2FiMEBncm91cC5jYWxlbmRhci5nb29nbGUuY29t",
  },
  exhibitionsHeading: "Featured 2026 International Exhibitions",
  exhibitionsIntro:
    "Explore DRGEM’s major 2026 exhibition highlights and clinical system showcases.",
  exhibitions: [
    {
      id: "rsna-2026",
      title: "RSNA 2026 Annual Meeting",
      dates: "November 29 – December 2, 2026",
      location: "McCormick Place, Chicago, USA",
      booth: "Booth #4129 | South Hall, Level 3",
      summary:
        "DRGEM debuted four new X-ray systems — AP CREST, PODIX, SlimX, and CutyX — alongside established mobile DR solutions RAYMO and PROMO.",
      featuredSystems: ["AP CREST", "PODIX", "SlimX", "CutyX", "RAYMO", "PROMO"],
      articleHref: "/drgem-wraps-up-rsna-2026-in-chicago",
      statusLabel: "Exhibition Highlight",
    },
    {
      id: "krta-2026",
      title: "61st KRTA Conference",
      dates: "October 31, 2026",
      location: "Songdo Convensia, Incheon, Korea",
      booth: "Grand C Lobby",
      summary:
        "Showcased RAYMO, PROMO, and AP CREST to radiological technologists and received a Plaque of Appreciation from the Korean Radiological Technologists Association.",
      featuredSystems: ["AP CREST", "RAYMO", "PROMO"],
      articleHref: "/drgem-at-krta-conference",
      statusLabel: "Conference Recap",
    },
    {
      id: "kimes-busan-2026",
      title: "KIMES BUSAN 2026",
      dates: "October 23 – 25, 2026",
      location: "BEXCO, Busan, Korea",
      booth: "Booth #G209",
      summary:
        "Unveiled AP CREST via presentation while demonstrating RAYMO motorized mobile DR and PROMO manual mobile X-ray workflows.",
      featuredSystems: ["AP CREST", "RAYMO", "PROMO"],
      articleHref: "/drgem-at-kimes-busan-2026",
      statusLabel: "Regional Trade Show",
    },
    {
      id: "india-health-2026",
      title: "India Health 2026",
      dates: "August 21 – 23, 2026",
      location: "Bharat Mandapam, New Delhi, India",
      summary:
        "Introduced the FDA-approved and CE-certified RAYMO mobile DR system in India alongside PROMO and TOPAZ for South Asian healthcare providers.",
      featuredSystems: ["RAYMO", "PROMO", "TOPAZ"],
      articleHref: "/drgem-wraps-up-india-health-2026",
      statusLabel: "International Expo",
    },
  ] satisfies UpcomingExhibitionCard[],
};

export const OUR_COMMITMENT_DATA = {
  meta: {
    title: "Our Commitment - DRGEM",
    description:
      "Dedicated to Imaging Excellence Worldwide. Discover DRGEM's mission, vision, and core values of Integrity, Challenge, and Delight.",
  },
  hero: {
    title: "Our Commitment",
    subtitle: "Dedicated to Imaging Excellence Worldwide",
    image: "/wp-content/uploads/2025/05/Page_Commitment_1.png",
    imageAlt: "DRGEM commitment to medical imaging quality and patient care",
  } satisfies CompanyHeroData,
  mission: {
    heading: "Our Mission",
    body: "At DRGEM, customer satisfaction is our top priority in providing products and services. We are committed to achieving customer satisfaction through high-quality products, excellent service, and competitive pricing. Our customers are our neighbors, and ensuring their satisfaction is our way of creating social value. This is the purpose and essence of our existence.",
    image: "/wp-content/uploads/2025/05/Page_Commitment_2-1.jpg",
    imageAlt: "DRGEM Mission focused on customer satisfaction and quality",
  },
  vision: {
    heading: "Our Vision",
    body: "As the world’s leading X-ray company, we advance the X-ray diagnostic imaging field.",
    image: "/wp-content/uploads/2025/05/Page_Commitment_3.jpg",
    imageAlt: "DRGEM Vision advancing diagnostic X-ray imaging worldwide",
  },
  coreValuesHeading: "Core Values",
  coreValues: [
    {
      id: "integrity",
      title: "Integrity",
      description:
        "At DRGEM, our history reflects a commitment to integrity as we pursue continuous innovation, global growth, and the delivery of reliable medical imaging solutions trusted around the world.",
      image: "/wp-content/uploads/2025/05/Page_Commitment_3_1-1.jpg",
      alt: "Integrity core value at DRGEM",
    },
    {
      id: "challenge",
      title: "Challenge",
      description:
        "At DRGEM, we embrace every challenge with ambition, striving to lead our field through continuous improvement, bold innovation, and a deep understanding of evolving technologies and customer needs.",
      image: "/wp-content/uploads/2025/05/Page_Commitment_3_2-1.jpg",
      alt: "Challenge core value at DRGEM",
    },
    {
      id: "delight",
      title: "Delight",
      description:
        "At DRGEM, we find delight in respecting individuality, prioritizing customer satisfaction, and building a positive workplace that values well-being and contributes to a better society.",
      image: "/wp-content/uploads/2025/05/Page_Commitment_3_3-1.jpg",
      alt: "Delight core value at DRGEM",
    },
  ],
};

export const TECHNICAL_SUPPORT_DATA = {
  meta: {
    title: "Technical Support - DRGEM",
    description:
      "Access DRGEM's Service Community, Technical Web Support, TeamViewer remote assistance, and global technical service centers.",
  },
  hero: {
    title: "Technical Support",
    subtitle:
      "Our dedicated technical support team is here to ensure your DRGEM systems perform at their best.",
    image: "/wp-content/uploads/2025/05/Page_Support_1.png",
    imageAlt: "DRGEM Technical Support team and service resources",
  } satisfies CompanyHeroData,
  toolsSection: {
    heading: "Customer Support Tools",
    intro:
      "Access DRGEM’s trusted support platforms to keep your systems running efficiently. From community assistance to direct technical help, we provide the tools you need for smooth operation.",
    serviceRequestFormUrl:
      "https://drgem2.my.site.com/servicetep/s/contactsupport",
    tools: [
      {
        id: "service-community",
        title: "Service Community",
        description:
          "Find manuals, resources, and support through our Salesforce-based service portal.",
        image: "/wp-content/uploads/2025/05/Page_Support_2_1.png",
        href: "https://drgem2.my.site.com/technicalsupport/login",
        ctaLabel: "Open Service Community",
        isExternal: true,
      },
      {
        id: "technical-web-support",
        title: "Technical Web Support",
        description:
          "Log in to manage service requests, track progress, and receive expert assistance.",
        image: "/wp-content/uploads/2025/05/Page_Support_2_2.png",
        href: "http://technicalsupport.drgem.co.kr/DG/LOGIN.html",
        ctaLabel: "Open Web Support",
        isExternal: true,
      },
      {
        id: "teamviewer-support",
        title: "TeamViewer Support",
        description:
          "Connect with DRGEM support for real time remote assistance and quick issue resolution.",
        image: "/wp-content/uploads/2025/05/Page_Support_2_3.png",
        href: "/wp-content/uploads/2026/01/DRGEM_SUPPORT.zip",
        ctaLabel: "Download Remote Tool",
        isDownload: true,
      },
    ] satisfies SupportToolCard[],
  },
  satisfactionSection: {
    heading: "Dedicated to Customer Satisfaction",
    intro:
      "At DRGEM, we prioritize customer satisfaction by providing reliable, real-time support and service solutions. Our goal is to ensure that your experience with us is smooth, efficient, and hassle-free, no matter where you are in the world.",
    pillars: [
      {
        number: "1",
        title: "Real-Time Global Service",
        points: [
          "DRGEM Service Community (Salesforce Service Cloud) allows service requests to be made from anywhere in the world, ensuring uninterrupted support whenever you need it.",
          "Night and holiday service available at DRGEM HQ, offering continuous assistance outside of regular hours.",
          "A dedicated U.S. service center for North American customers, ensuring quick and localized support.",
          "Provides real-time customer support worldwide, ensuring your needs are met no matter your location.",
        ],
      },
      {
        number: "2",
        title: "Prompt and Efficient Support",
        points: [
          "Troubleshooting guide: Provided within 24 hours of service request submission, ensuring prompt assistance.",
          "Service parts supply: Parts are dispatched within 3 working days from purchase order to shipment, minimizing delays and downtime.",
        ],
      },
      {
        number: "3",
        title: "Comprehensive Service Training",
        points: [
          "Periodic service training held in Korea and the U.S. (Basic & Advanced courses) to equip you with the knowledge and skills to maximize your DRGEM products.",
          "Annual service world tour: Actively listening to customer feedback regarding service and quality.",
          "Offering one-stop service for each distributor to improve product performance and support.",
          "Online and on-site service or clinical training available upon customer request for customized learning experiences.",
          "Access to a self-troubleshooting database through the DRGEM Service Community, providing immediate solutions.",
          "Self-learning videos designed to enhance the skills of distributor engineers, helping to ensure ongoing proficiency.",
        ],
      },
    ] satisfies SupportPillar[],
  },
  directContacts: [
    {
      title: "Support for Global Customers",
      region: "Global Headquarters Service Desk",
      phone: "+82-70-8230-8541",
      email: "cs_global@drgemhealthcare.com",
    },
    {
      title: "Support for North American Customers",
      region: "U.S. Dedicated Service Center",
      phone: "+1 (972) 924-9554",
      email: "service@drgemamerica.com",
    },
  ] satisfies SupportDeskContact[],
};

export const GLOBAL_NETWORK_DATA = {
  meta: {
    title: "Global Network - DRGEM",
    description:
      "DRGEM supports partners and healthcare providers across more than 120 countries from its HQ/R&D Center, Korea factories, DRGEM America Inc., and DRGEM India.",
  },
  hero: {
    title: "Global Network",
    subtitle:
      "DRGEM is proud to support partners and healthcare providers across more than 120 countries.",
    image: "/wp-content/uploads/2025/05/Page_Global_1.png",
    imageAlt: "DRGEM global network spanning over 120 countries",
  } satisfies CompanyHeroData,
  offices: [
    {
      id: "hq-rd",
      region: "Asia-Pacific",
      country: "Republic of Korea",
      companyName: "HQ / R&D",
      type: "HQ",
      postalCode: "14322",
      address:
        "7F/13F, E-B/D Gwangmyeong Techno-Park, 60 Haan-ro, Gwangmyeong-si, Gyeonggi-do, Korea (14322)",
      phone: "+82-2-869-8566",
      fax: "+82-2-869-8567",
      email: "drgem@drgemhealthcare.com",
      secondaryDepartment: {
        title: "Global Sales",
        phone: "+82-70-8230-8423",
        email: "sales@drgemhealthcare.com",
      },
      mapEmbedUrl:
        "https://maps.google.com/maps?q=Gwangmyeong%20Techno%20Park%2C%2060%20Haan-ro%2C%20Gwangmyeong-si%2C%20Gyeonggi-do&t=m&z=15&output=embed&iwloc=near",
      mapOpenUrl:
        "https://maps.google.com/maps?q=Gwangmyeong%20Techno%20Park%2C%2060%20Haan-ro%2C%20Gwangmyeong-si%2C%20Gyeonggi-do",
    },
    {
      id: "gimcheon-factory",
      region: "Asia-Pacific",
      country: "Republic of Korea",
      companyName: "Gimcheon Factory",
      type: "Factory",
      postalCode: "39536",
      address:
        "213, Saneopdanji-ro, Eomo-myeon, Gimcheon-si, Gyeongsangbuk-do, Korea (39536)",
      phone: "+82-54-465-8618",
      email: "drgem@drgemhealthcare.com",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=213%2C%20Saneopdanji-ro%2C%20Eomo-myeon%2C%20Gimcheon-si%2C%20Gyeongsangbuk-do&t=m&z=15&output=embed&iwloc=near",
      mapOpenUrl:
        "https://maps.google.com/maps?q=213%2C%20Saneopdanji-ro%2C%20Eomo-myeon%2C%20Gimcheon-si%2C%20Gyeongsangbuk-do",
    },
    {
      id: "gumi-factory",
      region: "Asia-Pacific",
      country: "Republic of Korea",
      companyName: "Gumi Factory",
      type: "Factory",
      postalCode: "39377",
      address:
        "116-59, Sanho-daero, Gumi-si, Gyeongsangbuk-do, Korea (39377)",
      phone: "+82-54-465-8618",
      email: "drgem@drgemhealthcare.com",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=116-59%2C%20Sanho-daero%2C%20Gumi-si%2C%20Gyeongsangbuk-do&t=m&z=15&output=embed&iwloc=near",
      mapOpenUrl:
        "https://maps.google.com/maps?q=116-59%2C%20Sanho-daero%2C%20Gumi-si%2C%20Gyeongsangbuk-do",
    },
    {
      id: "drgem-america",
      region: "North America",
      country: "United States",
      companyName: "DRGEM America Inc.",
      type: "Subsidiary",
      postalCode: "75234",
      address: "13755 Hutton Dr, STE 500, Farmers Branch, TX, USA 75234",
      phone: "+1-972-268-7757",
      email: "admin@drgemamerica.com",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=13755%20Hutton%20Dr%2C%20Farmers%20Branch%2C%20TX%2075234%20USA&t=m&z=15&output=embed&iwloc=near",
      mapOpenUrl:
        "https://maps.google.com/maps?q=13755%20Hutton%20Dr%2C%20Farmers%20Branch%2C%20TX%2075234%20USA",
    },
    {
      id: "drgem-india",
      region: "South Asia",
      country: "India",
      companyName: "DRGEM India",
      type: "Subsidiary",
      postalCode: "122010",
      address:
        "8F, B/D No-8, Tower C, Dlf Cyber City, Phase-2, Sector-24 Gurugram. Haryana-122010, India",
      phone: "+91-0124-4069991, +91 9447903151",
      email: "asia@drgemhealthcare.com, rony@drgemhealthcare.com",
      mapEmbedUrl:
        "https://maps.google.com/maps?q=8th%20Floor%2C%20Building%20No-8%2C%20Tower%20C%2C%20Dlf%20Cyber%20City%2C%20Phase-2%2C%20Sector-24%20Gurugram.%20Haryana-122010%2C%20India&t=m&z=15&output=embed&iwloc=near",
      mapOpenUrl:
        "https://maps.google.com/maps?q=8th%20Floor%2C%20Building%20No-8%2C%20Tower%20C%2C%20Dlf%20Cyber%20City%2C%20Phase-2%2C%20Sector-24%20Gurugram.%20Haryana-122010%2C%20India",
    },
  ] satisfies GlobalNetworkOffice[],
};

export const REQUEST_QUOTE_DATA = {
  meta: {
    title: "Request a Quote - DRGEM",
    description:
      "Whether you're a hospital, clinic, or distributor, our team is here to help you find the best DRGEM system to meet your needs.",
  },
  hero: {
    title: "Request a Quote",
    subtitle:
      "Whether you're a hospital, clinic, or distributor, our team is here to help you find the best DRGEM system to meet your needs.",
    image: "/wp-content/uploads/2025/05/Page_Contact-Us_1.png",
    imageAlt: "Contact DRGEM Healthcare sales and product specialists",
  } satisfies CompanyHeroData,
  formIntro: "Fill out the form below and we will contact you as soon as possible.",
  productInterestOptions: [
    "Stationary Systems (Ceiling-Suspended, Floor-Mounted, U-Arm)",
    "Mobile Systems",
    "Veterinary System (Animal X-ray)",
    "DR Upgrade Solutions (CR to DR Retrofit)",
    "Ultrasound Systems",
    "Etc",
  ],
  consentText:
    "I consent to having this website store my submitted information so they can respond to my inquiry.",
  dialCodeOptions: [
    { country: "United States / Canada", dialCode: "+1" },
    { country: "Republic of Korea", dialCode: "+82" },
    { country: "India", dialCode: "+91" },
    { country: "United Kingdom", dialCode: "+44" },
    { country: "Germany", dialCode: "+49" },
    { country: "France", dialCode: "+33" },
    { country: "Spain", dialCode: "+34" },
    { country: "Italy", dialCode: "+39" },
    { country: "Netherlands", dialCode: "+31" },
    { country: "Poland", dialCode: "+48" },
    { country: "Turkey", dialCode: "+90" },
    { country: "Russia", dialCode: "+7" },
    { country: "Japan", dialCode: "+81" },
    { country: "China", dialCode: "+86" },
    { country: "Taiwan", dialCode: "+886" },
    { country: "Thailand", dialCode: "+66" },
    { country: "Vietnam", dialCode: "+84" },
    { country: "Indonesia", dialCode: "+62" },
    { country: "Malaysia", dialCode: "+60" },
    { country: "Philippines", dialCode: "+63" },
    { country: "Singapore", dialCode: "+65" },
    { country: "Australia", dialCode: "+61" },
    { country: "New Zealand", dialCode: "+64" },
    { country: "Brazil", dialCode: "+55" },
    { country: "Mexico", dialCode: "+52" },
    { country: "Argentina", dialCode: "+54" },
    { country: "Colombia", dialCode: "+57" },
    { country: "Chile", dialCode: "+56" },
    { country: "Peru", dialCode: "+51" },
    { country: "United Arab Emirates", dialCode: "+971" },
    { country: "Saudi Arabia", dialCode: "+966" },
    { country: "Egypt", dialCode: "+20" },
    { country: "South Africa", dialCode: "+27" },
    { country: "Nigeria", dialCode: "+234" },
    { country: "Kenya", dialCode: "+254" },
  ] satisfies CountryDialOption[],
  countries: [
    "Afghanistan",
    "Albania",
    "Algeria",
    "American Samoa",
    "Andorra",
    "Angola",
    "Anguilla",
    "Antarctica",
    "Antigua and Barbuda",
    "Argentina",
    "Armenia",
    "Aruba",
    "Australia",
    "Austria",
    "Azerbaijan",
    "Bahamas",
    "Bahrain",
    "Bangladesh",
    "Barbados",
    "Belarus",
    "Belgium",
    "Belize",
    "Benin",
    "Bermuda",
    "Bhutan",
    "Bolivia (Plurinational State of)",
    "Bonaire, Saint Eustatius and Saba",
    "Bosnia and Herzegovina",
    "Botswana",
    "Bouvet Island",
    "Brazil",
    "British Indian Ocean Territory",
    "Brunei Darussalam",
    "Bulgaria",
    "Burkina Faso",
    "Burundi",
    "Cabo Verde",
    "Cambodia",
    "Cameroon",
    "Canada",
    "Cayman Islands",
    "Central African Republic",
    "Chad",
    "Chile",
    "China",
    "Colombia",
    "Comoros",
    "Congo",
    "Costa Rica",
    "Croatia",
    "Cuba",
    "Cyprus",
    "Czechia",
    "Denmark",
    "Djibouti",
    "Dominica",
    "Dominican Republic",
    "Ecuador",
    "Egypt",
    "El Salvador",
    "Estonia",
    "Eswatini",
    "Ethiopia",
    "Fiji",
    "Finland",
    "France",
    "Gabon",
    "Gambia",
    "Georgia",
    "Germany",
    "Ghana",
    "Greece",
    "Guatemala",
    "Guinea",
    "Guyana",
    "Haiti",
    "Honduras",
    "Hong Kong",
    "Hungary",
    "Iceland",
    "India",
    "Indonesia",
    "Iran",
    "Iraq",
    "Ireland",
    "Israel",
    "Italy",
    "Jamaica",
    "Japan",
    "Jordan",
    "Kazakhstan",
    "Kenya",
    "Kuwait",
    "Kyrgyzstan",
    "Laos",
    "Latvia",
    "Lebanon",
    "Libya",
    "Lithuania",
    "Luxembourg",
    "Madagascar",
    "Malawi",
    "Malaysia",
    "Maldives",
    "Mali",
    "Malta",
    "Mauritius",
    "Mexico",
    "Moldova",
    "Mongolia",
    "Montenegro",
    "Morocco",
    "Mozambique",
    "Myanmar",
    "Namibia",
    "Nepal",
    "Netherlands",
    "New Zealand",
    "Nicaragua",
    "Niger",
    "Nigeria",
    "North Macedonia",
    "Norway",
    "Oman",
    "Pakistan",
    "Panama",
    "Papua New Guinea",
    "Paraguay",
    "Peru",
    "Philippines",
    "Poland",
    "Portugal",
    "Qatar",
    "Republic of Korea",
    "Romania",
    "Russian Federation",
    "Rwanda",
    "Saudi Arabia",
    "Senegal",
    "Serbia",
    "Singapore",
    "Slovakia",
    "Slovenia",
    "South Africa",
    "Spain",
    "Sri Lanka",
    "Sudan",
    "Sweden",
    "Switzerland",
    "Taiwan",
    "Tajikistan",
    "Tanzania",
    "Thailand",
    "Tunisia",
    "Turkey",
    "Turkmenistan",
    "Uganda",
    "Ukraine",
    "United Arab Emirates",
    "United Kingdom",
    "United States",
    "Uruguay",
    "Uzbekistan",
    "Venezuela",
    "Viet Nam",
    "Yemen",
    "Zambia",
    "Zimbabwe",
  ],
};

export const PRIVACY_POLICY_DATA = {
  meta: {
    title: "Privacy Policy - DRGEM",
    description:
      "DRGEM Co., Ltd. Privacy Policy under the Personal Information Protection Act.",
  },
  hero: {
    eyebrow: "World No.1 X-ray Company",
    title: "Privacy Policy",
    subtitle: "DRGEM Co., Ltd. Privacy Policy",
  } satisfies CompanyHeroData,
  effectiveDate: "November 29, 2024",
  intro:
    "DRGEM Co., Ltd. (hereinafter referred to as the “Company”) has established and disclosed this privacy policy in accordance with Article 30 of the Personal Information Protection Act to protect the personal information of data subjects and handle related complaints promptly and efficiently. The Company provides a procedure for users to click the “Agree” button regarding the contents of the “Privacy Policy” on this website. Clicking the button will be considered as agreement to the collection of personal information.",
  article1: {
    heading: "Article 1 (Purpose of Personal Information Processing)",
    intro:
      "The Company processes personal information for the following purposes. The personal information being processed will not be used for purposes other than the following. If the purpose of use changes, necessary measures such as obtaining separate consent will be taken in accordance with Article 18 of the Personal Information Protection Act.",
    sections: [
      {
        title: "1. Provision and Improvement of Goods or Services",
        items: [
          "1) The Company processes personal information for the purpose of providing content and existing services, conducting statistical analysis, analyzing service visit and usage records, discovering new service elements, and improving existing services.",
          "2) Personal information is processed for the purpose of analyzing service usage records and access frequency, providing statistics on service usage, and providing personalized information based on service analysis and statistics.",
        ],
      },
      {
        title: "2. Establishment of a Secure Internet Environment",
        items: [
          "Personal information is processed to build a service environment in which users can safely and securely use services with confidence, focusing on security, privacy, and safety.",
        ],
      },
    ],
  },
  article2: {
    heading: "Article 2 (Personal Information Processing and Retention Period)",
    intro:
      "The Company processes and retains personal information within the retention and usage period specified by law or the period of retention and usage agreed upon by the data subject at the time of collection. The specific processing and retention periods for each type of personal information are as follows:",
    generalRule:
      "1) Provision of goods or services: Until the completion of goods/services delivery and payment/settlement. However, in the following cases, the information will be retained until the end of the specified period:",
    schedules: [
      {
        heading:
          "① Records related to transactions under Article 6 of the “Act on Consumer Protection in Electronic Commerce, etc.”",
        rows: [
          { record: "Display and advertising records", period: "6 months" },
          {
            record:
              "Records of contract or withdrawal, payment, and supply of goods",
            period: "5 years",
          },
          {
            record: "Records of customer complaints or dispute resolution",
            period: "3 years",
          },
        ],
      },
      {
        heading:
          "② Retention Period of Communication Confirmation Data under Article 15-2 of the Protection of Communications Secrets Act",
        rows: [
          {
            record:
              "Subscriber telecommunications date and time, start and end time of telecommunications, counterparty subscriber number, usage frequency, originating base station location data",
            period: "12 months",
          },
          {
            record:
              "Computer communication, internet log records, access location tracking data",
            period: "3 months",
          },
        ],
      },
    ],
  },
  article3: {
    heading:
      "Article 3 (Rights and Obligations of Data Subjects and Methods of Exercise)",
    intro:
      "Data subjects may exercise the following privacy-related rights at any time against the Company:",
    rights: [
      "1) Request for access to personal information",
      "2) Request for correction if there are errors",
      "3) Request for deletion",
      "4) Request for suspension of processing",
    ],
    paragraphs: [
      "The rights under Paragraph 1 may be exercised through written, telephone, email, or fax communication with the Company, and the Company will take prompt action accordingly.",
      "3. The rights under Paragraph 1 may also be exercised through a legal representative or authorized agent of the data subject. In this case, a power of attorney form in accordance with the “Notice on Personal Information Processing Methods” (Form No. 11) must be submitted.",
      "4. The right of the data subject to request access to and suspension of processing of personal information may be limited under Article 35, Paragraph 4 and Article 37, Paragraph 2 of the “Personal Information Protection Act.”",
      "5. If personal information is explicitly specified as required for collection under other laws, the data subject cannot request the deletion of such information.",
    ],
  },
  article4: {
    heading: "Article 4 (Personal Information Items Processed)",
    intro: "The Company processes the following personal information items:",
    items: [
      {
        title: "1. Provision of goods or services",
        details: [
          "1) Mandatory items: Name, email, affiliation, phone number, country",
          "2) Optional items: Job title",
        ],
      },
      {
        title:
          "2. Automatically generated and collected items during internet service use",
        details: [
          "IP address, cookies, MAC address, service usage records, visit history, misuse records, address, phone number, device information, location information, etc.",
        ],
      },
    ],
  },
  article5: {
    heading: "Article 5 (Destruction of Personal Information)",
    clauses: [
      "1. The Company will promptly destroy personal information when the retention period expires, the purpose of processing has been achieved, or the information is no longer necessary.",
      "2. If the retention period of personal information agreed upon by the data subject has expired or the purpose of processing has been achieved, but the information must be retained according to other laws, the Company will transfer the relevant personal information to a separate database (DB) or store it in another location.",
      "3. The procedure and method for destroying personal information are as follows:",
    ],
    methods: [
      {
        label: "1) Destruction procedure",
        text: "The Company selects the personal information to be destroyed based on the occurrence of the destruction reason and destroys the personal information with the approval of the Company’s personal information protection officer.",
      },
      {
        label: "2) Destruction method",
        text: "The Company will destroy personal information stored in electronic file formats so that the records cannot be recovered, and personal information stored on paper documents will be shredded or incinerated to destroy it.",
      },
    ],
  },
  article6: {
    heading: "Article 6 (Provision of Personal Information to Third Parties)",
    paragraphs: [
      "The Company processes the personal information of data subjects only within the scope specified for the purpose of processing. The Company will only provide personal information to third parties in cases where the data subject has consented, or in accordance with the special provisions of law, as outlined in Article 17 and Article 18 of the “Personal Information Protection Act.” Except in these cases, the Company will not provide personal information to third parties.",
      "If the data subject has consented, the Company will provide the personal information of the data subject to third parties only within the minimum necessary scope as described below.",
    ],
    tableHeaders: [
      "Recipient",
      "Purpose of Provision",
      "Provided Items",
      "Retention and Usage Period",
    ],
    tableRows: [
      [
        "MEDIGEM Co., Ltd.",
        "Provision of related services",
        "Collected personal information such as name, email, organization, phone number, country, title, etc.",
        "Until the purpose of use is achieved",
      ],
    ],
  },
  article7: {
    heading: "Article 7 (Outsourcing of Personal Information Processing)",
    intro:
      "The Company outsources personal information processing tasks as follows to ensure smooth processing of personal information.",
    tableHeaders: ["Trustee (Service Provider)", "Entrusted Task"],
    tableRows: [
      ["Amazon Web Services Inc.", "Physical management of database servers"],
    ],
    paragraphs: [
      "When entering into an outsourcing contract, the Company specifies the following in the contract or other written documents in accordance with Article 26 of the “Personal Information Protection Act”: the prohibition of personal information processing for purposes other than the outsourced task, technical and managerial protective measures, restrictions on subcontracting, management and supervision of the subcontractor, and liability for damages. The Company also supervises whether the subcontractor processes personal information securely.",
      "In accordance with Article 26, Paragraph 6 of the “Personal Information Protection Act,” if the subcontractor outsources the Company’s personal information processing tasks, the subcontractor must obtain the Company’s consent.",
      "If the content of the outsourced tasks or the subcontractor changes, the Company will promptly disclose the changes through this personal information processing policy.",
    ],
  },
  article8: {
    heading:
      "Article 8 (Measures to Ensure the Safety of Personal Information)",
    intro:
      "The Company takes the following measures to ensure the safety of personal information:",
    measures: [
      {
        title: "Administrative Measures",
        text: "Establishment and implementation of internal management plans, regular staff training, etc.",
      },
      {
        title: "Technical Measures",
        text: "Management of access rights to personal information processing systems, installation of access control systems, encryption of sensitive personal information such as unique identifiers, installation of security programs.",
      },
      {
        title: "Physical Measures",
        text: "Access control to computer rooms, data storage rooms, etc.",
      },
    ],
  },
  article9: {
    heading: "Article 9 (Personal Information Protection Officer)",
    intro:
      "The Company has designated a Personal Information Protection Officer to oversee and be responsible for all tasks related to the processing of personal information, including handling complaints and providing remedies for data subjects. The Personal Information Protection Officer’s contact details are as follows:",
    officer: {
      name: "Jong Kyu Park",
      title: "Team Manager / Senior Manager",
      contact: "02-869-8566, drgem@drgemhealthcare.com",
      note: "This will connect to the Personal Information Protection Department.",
    },
    closing:
      "Data subjects may contact the Personal Information Protection Officer or the department in charge for any inquiries, complaints, or requests for remedies related to personal information protection arising from the use of the Company’s services (or business). The Company will promptly respond and handle such inquiries.",
  },
  article10: {
    heading: "Article 10 (Request for Access to Personal Information)",
    intro:
      "Data subjects may request access to their personal information under Article 35 of the “Personal Information Protection Act” by contacting the department below. The Company will strive to process the request for access to personal information promptly.",
    department: {
      name: "Sales Planning",
      personInCharge: "Jong Kyu Park",
      contact: "02-869-8566, drgem@drgemhealthcare.com",
    },
  },
  article11: {
    heading: "Article 11 (Remedies for Infringement of Rights)",
    intro:
      "Data subjects may apply for dispute resolution or consultation to the Personal Information Dispute Mediation Committee or the Korea Internet & Security Agency Personal Information Infringement Reporting Center for remedies regarding personal information infringement. For other reports or consultations regarding personal information infringements, please contact the following agencies:",
    agencies: [
      {
        label: "Personal Information Dispute Mediation Committee",
        phone: "(Toll-Free) 1833-6972",
        url: "http://www.kopico.go.kr/",
        domain: "www.kopico.go.kr",
      },
      {
        label: "Personal Information Infringement Reporting Center",
        phone: "(Toll-Free) 118",
        url: "https://privacy.kisa.or.kr/",
        domain: "privacy.kisa.or.kr",
      },
      {
        label: "Supreme Prosecutors’ Office Cybercrime Investigation Division",
        phone: "02-3480-3573",
        url: "http://www.spo.go.kr/",
        domain: "www.spo.go.kr",
      },
      {
        label: "National Police Agency Cyber Terror Response Center",
        phone: "1566-0112",
        url: "http://www.netan.go.kr/",
        domain: "www.netan.go.kr",
      },
    ],
  },
  article12: {
    heading: "Article 12 (Changes to the Privacy Policy)",
    text: "This privacy policy will be effective from the date of implementation and may be updated, deleted, or modified due to changes in laws or internal policies. Any changes to the privacy policy will be notified through the website.",
  },
};

export const ETHICS_DATA = {
  meta: {
    title: "Ethics - DRGEM",
    description:
      "DRGEM's Ethical Management principles and Code of Ethics toward employees, customers, the nation, and society.",
  },
  hero: {
    eyebrow: "World No.1 X-ray Company",
    title: "Ethics",
    subtitle: "Ethical Management & Code of Ethics",
  } satisfies CompanyHeroData,
  management: {
    heading: "Ethical Management",
    paragraphs: [
      "DRGEM upholds transparency, equal opportunity, and customer-centered values as its highest corporate principles, providing customers with the best products and services through continuous innovation.",
      "DRGEM respects autonomy and creativity, pursuing values of today and tomorrow through fair and transparent management practices. Based on engineering technology that leads global innovation, DRGEM strives to be the leading company in digital X-ray.",
    ],
  },
  codeOfEthicsHeading: "Code of Ethics",
  codeSections: [
    {
      number: "1",
      title: "1. Basic Ethics for DRGEM Employees",
      clauses: [
        "DRGEM employees share the company’s management philosophy and vision, resonate with its goals and values, and fulfill their responsibilities with creativity and integrity. In alignment with the era of globalization and openness, DRGEM employees strive for continuous self-development to meet these demands.",
        "DRGEM employees must not engage in unethical or illegal acts that could hinder fair job performance, such as improper instructions, pressure, bribery, or favoritism.",
        "DRGEM employees are required to acquire and manage all information fairly and transparently, ensuring that it is accurately recorded and maintained.",
      ],
    },
    {
      number: "2",
      title: "2. Ethics Toward Customers",
      clauses: [
        "DRGEM employees recognize that customers are the foundation of our existence and goals, and they always treat customers with respect and think from their perspective.",
        "DRGEM employees listen to customers’ opinions and suggestions with humility and respond promptly and sincerely to customer complaints.",
        "DRGEM employees protect customers’ assets, intellectual property, trade secrets, and personal information, ensuring that they do not infringe on customers’ interests through unethical behavior.",
      ],
    },
    {
      number: "3",
      title: "3. Ethics Toward the Nation and Society",
      clauses: [
        "DRGEM employees contribute to economic development by responsibly managing the company for sustainable growth and by researching and developing new technologies that benefit society.",
        "DRGEM employees adhere to international agreements, such as the OECD Anti-Bribery Convention, and respect local cultures while contributing to the economic development of host countries in international transactions.",
        "DRGEM employees must be well-versed in and comply with domestic and international environmental regulations, striving to protect the environment and prevent pollution.",
        "DRGEM employees are committed to adhering to all laws and standards related to workplace safety, making every effort to manage disaster and risk prevention.",
      ],
    },
    {
      number: "4",
      title: "4. Ethics Toward Employees",
      clauses: [
        "The company treats employees with trust and care, recognizing each individual as a dignified person and respecting their personal will and privacy.",
        "The company provides equal opportunities in education and promotion, evaluating and rewarding performance and achievements fairly, without discrimination based on gender, education, or place of origin.",
        "The company actively supports employees’ professional development to cultivate them into skilled and creative talents, creating an environment where all employees can freely propose ideas and express their opinions.",
        "The company establishes systems that enable employees to perform their duties in a legitimate manner and makes every effort to ensure that employees achieve pride and fulfillment through their work. The company fosters a pleasant and safe working environment for employees.",
      ],
    },
  ],
};
