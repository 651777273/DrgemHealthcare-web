export type CatalogSlug =
  | "products"
  | "stationary-system"
  | "mobile-system"
  | "ultrasound-system";

export type ProductSlug =
  | "raymo"
  | "auto-positioning-system"
  | "topaz"
  | "gxr-sd-series"
  | "gxr-s-series"
  | "promo"
  | "jade"
  | "gxr-es-ecs-plus-series"
  | "gxr-es-ecs-series"
  | "diamond"
  | "ds20"
  | "ds30"
  | "dr-upgrade-acquidr"
  | "software-radmax"
  | "software-gempacs"
  | "software-radtrainer"
  | "vet-system-vxr-e-ec";

export interface CatalogProductCard {
  name: string;
  href: string;
  image: string;
  description: string;
}

export interface CatalogGroup {
  id: string;
  title: string;
  leadBold?: string;
  description: string;
  cards: CatalogProductCard[];
}

export interface CatalogIntroBullet {
  bold: string;
  text: string;
}

export interface CatalogPageData {
  slug: CatalogSlug;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  introHeading: string;
  introLead: string;
  introBullets?: CatalogIntroBullet[];
  introClosing?: string;
  groups: CatalogGroup[];
}

export interface FeatureCardItem {
  title: string;
  description?: string;
  image?: string;
  video?: string;
  bullets?: string[];
}

export interface ImagePairFeature {
  title: string;
  description: string;
  images: string[];
  labels?: string[];
}

export interface DetectorComparisonCard {
  title: string;
  image: string;
  bullets: string[];
}

export interface InteractiveTabItem {
  id: string;
  label: string;
  subtitle?: string;
  description: string;
  highlights?: string[];
}

export interface JadeHotspotItem {
  id: string;
  number: number;
  title: string;
  description: string;
  xPercent: number;
  yPercent: number;
}

export interface SpecialtySectionItem {
  title: string;
  description: string;
  bannerImage: string;
  cards: FeatureCardItem[];
}

export type DetailSection =
  | {
      type: "feature-grid";
      id?: string;
      heading: string;
      subheading?: string;
      columns?: 2 | 3 | 4;
      background?: "white" | "surface" | "soft" | "navy";
      items: FeatureCardItem[];
    }
  | {
      type: "spotlight";
      id?: string;
      heading: string;
      subheading?: string;
      image?: string;
      secondaryImage?: string;
      useJadeHotspots?: boolean;
    }
  | {
      type: "media-row";
      id?: string;
      heading: string;
      description: string;
      image?: string;
      video?: string;
      imagePosition?: "left" | "right";
      background?: "white" | "surface" | "soft";
      ctaLabel?: string;
      ctaHref?: string;
      bullets?: string[];
    }
  | {
      type: "youtube-video";
      id?: string;
      heading: string;
      videoId: string;
      posterImage: string;
      caption?: string;
    }
  | {
      type: "detector-comparison";
      id?: string;
      heading: string;
      subheading?: string;
      cards: DetectorComparisonCard[];
    }
  | {
      type: "system-types-tabs";
      id?: string;
      heading: string;
      description: string;
      tabs: InteractiveTabItem[];
      background?: "white" | "surface" | "soft";
    }
  | {
      type: "comparison-gallery";
      id?: string;
      heading: string;
      description?: string;
      background?: "white" | "surface" | "soft";
      groups: ImagePairFeature[];
    }
  | {
      type: "specialty-showcase";
      id?: string;
      sections: SpecialtySectionItem[];
    }
  | {
      type: "options-list";
      id?: string;
      heading: string;
      description?: string;
      items: string[];
      background?: "white" | "surface" | "soft";
    };

export interface ProductDetailPageData {
  slug: ProductSlug;
  metaTitle: string;
  metaDescription: string;
  breadcrumbCategory: { label: string; href: string };
  name: string;
  logoImage?: string;
  categoryLabel: string;
  tagline: string;
  heroSummary: string;
  heroImage: string;
  overviewImage: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  sections: DetailSection[];
  relatedSlugs?: ProductSlug[];
}

export const JADE_HOTSPOTS: JadeHotspotItem[] = [
  {
    id: "tube-collimator",
    number: 1,
    title: "Dual Focal Spot Tube & LED Collimator",
    description:
      "Compact 4kW high-frequency X-ray assembly with dual focal spot support and a collimator featuring a 30-second LED lamp timer.",
    xPercent: 28,
    yPercent: 25,
  },
  {
    id: "operator-panel",
    number: 2,
    title: "Built-in Operator Control Panel",
    description:
      "Intuitive on-unit exposure control with user-programmable APR supporting up to 9 saved presets alongside USB and Bluetooth connectivity.",
    xPercent: 45,
    yPercent: 32,
  },
  {
    id: "tube-arm-lock",
    number: 3,
    title: "Automatic Tube Arm Lock",
    description:
      "Smooth articulated arm with automatic tube arm locking at any angle and exposure hand switch for fast bedside positioning.",
    xPercent: 40,
    yPercent: 48,
  },
  {
    id: "foldable-stand",
    number: 4,
    title: "Foldable Two-Step Mobile Stand",
    description:
      "Lightweight 53.5kg total configuration (unit, collimator, and stand) reaching up to 228.6cm maximum height and vehicle-loadable transport.",
    xPercent: 54,
    yPercent: 58,
  },
  {
    id: "detector-storage",
    number: 5,
    title: "Cassette & Detector Storage Space",
    description:
      "Integrated storage compartment engineered to safely carry flat-panel detectors, cassettes, or DR laptop accessories on the move.",
    xPercent: 61,
    yPercent: 72,
  },
  {
    id: "wheel-lock",
    number: 6,
    title: "Smooth Casters with Wheel Lock",
    description:
      "High-mobility wheel base with reliable locking brakes for stable operation in hospital wards, operating rooms, and clinics.",
    xPercent: 53,
    yPercent: 86,
  },
];

export const CATALOG_PAGES: Record<CatalogSlug, CatalogPageData> = {
  products: {
    slug: "products",
    metaTitle: "Products - DRGEM",
    metaDescription:
      "Explore DRGEM's portfolio of high-performance stationary, mobile, digital radiography upgrade, imaging software, veterinary, and ultrasound systems.",
    heroTitle: "Our Products",
    heroSubtitle:
      "Explore DRGEM’s portfolio of high-performance X-ray systems.",
    heroImage: "/wp-content/uploads/2026/03/Page_Products.png",
    introHeading: "Stationary X-ray System",
    introLead:
      "Stationary radiography systems provide reliable, high-quality imaging with fixed installation, ideal for hospitals and clinics. Designed for efficiency and precision, they support a wide range of exams with consistent performance and seamless digital integration.",
    groups: [
      {
        id: "ceiling-suspended",
        title: "Ceiling Suspended Systems",
        leadBold: "Ceiling-Suspended X-ray Systems",
        description:
          "offer flexible, precise positioning for efficient imaging. Ideal for busy radiology settings, they optimize space, enhance workflow, and deliver high-quality diagnostic images.",
        cards: [
          {
            name: "Auto Positioning System",
            href: "/auto-positioning-system",
            image: "/wp-content/uploads/2025/06/Thum_AP-System.jpg",
            description:
              "Fully automated positioning system for fast, accurate, and seamless imaging",
          },
          {
            name: "GXR SD Series",
            href: "/gxr-sd-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-SD_CS.jpg",
            description:
              "Advanced digital radiography system offering flexibility, efficiency, and precision",
          },
          {
            name: "GXR S Series",
            href: "/gxr-s-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-S_CS.jpg",
            description:
              "Powerful, flexible X-ray system designed for accurate diagnostic imaging",
          },
        ],
      },
      {
        id: "floor-mounted",
        title: "Floor Mounted Systems",
        leadBold: "Floor-Mounted X-ray Systems",
        description:
          "provide stable, space-efficient imaging with flexible positioning. They are cost-effective, easy to install, and ideal for versatile diagnostic needs.",
        cards: [
          {
            name: "GXR SD Series",
            href: "/gxr-sd-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-SD_FM.jpg",
            description:
              "Advanced digital radiography system offering flexibility, efficiency, and precision",
          },
          {
            name: "GXR S Series",
            href: "/gxr-s-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-S_FM.jpg",
            description:
              "Powerful, flexible X-ray system designed for accurate diagnostic imaging",
          },
          {
            name: "GXR ES/ECS Plus Series",
            href: "/gxr-es-ecs-plus-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-ESECS-Plus.jpg",
            description:
              "Compact X-ray system offering space-saving design and clinical practicality",
          },
          {
            name: "GXR ES/ECS Series",
            href: "/gxr-es-ecs-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-ESECS.jpg",
            description:
              "Lightweight, space-efficient X-ray system with consistent, high performance",
          },
        ],
      },
      {
        id: "u-arm",
        title: "U-Arm System",
        leadBold: "U-Arm X-ray Systems",
        description:
          "offer versatile, space-saving imaging with automated positioning. Ideal for diverse diagnostic applications, they ensure efficiency and high-quality results.",
        cards: [
          {
            name: "DIAMOND",
            href: "/diamond",
            image: "/wp-content/uploads/2025/06/Thum_DIAMOND.jpg",
            description:
              "Fully automatic digital radiography solution with auto-positioning and advanced image processing.",
          },
        ],
      },
      {
        id: "mobile-x-ray",
        title: "Mobile X-ray System",
        leadBold: "Mobile X-ray systems",
        description:
          "offer flexible, on-the-go imaging ideal for bedside, ICU, and emergency use. Designed for smooth maneuverability and quick setup, they deliver high-quality digital images with minimal patient movement, enhancing workflow and patient care in fast-paced environments.",
        cards: [
          {
            name: "RAYMO",
            href: "/raymo",
            image: "/wp-content/uploads/2025/12/Thum_RAYMO.jpg",
            description:
              "The most compact motorized X-ray system for smooth, clear mobility",
          },
          {
            name: "TOPAZ",
            href: "/topaz",
            image: "/wp-content/uploads/2025/06/Thum_TOPAZ.jpg",
            description:
              "Motorized X-ray system with smooth mobility and clear forward visibility",
          },
          {
            name: "PROMO",
            href: "/promo",
            image: "/wp-content/uploads/2026/01/Thum_PROMO.jpg",
            description:
              "Manual X-ray system offering flexible positioning and efficient imaging",
          },
          {
            name: "JADE",
            href: "/jade",
            image: "/wp-content/uploads/2025/06/Thum_JADE.jpg",
            description:
              "Versatile portable X-ray system for diverse clinical applications",
          },
        ],
      },
      {
        id: "others",
        title: "Others",
        leadBold: "Digital Imaging, Software, Training & Veterinary",
        description:
          "solutions expand clinical capability with seamless DR detector upgrades, intuitive acquisition software, PACS management, radiation-free training, and specialized veterinary systems.",
        cards: [
          {
            name: "AcquiDR",
            href: "/dr-upgrade-acquidr",
            image: "/wp-content/uploads/2026/08/Thum_AcquiDR.jpg",
            description:
              "Delivers accurate diagnostic images through the flat panel detector and imaging workstation",
          },
          {
            name: "RADMAX",
            href: "/software-radmax",
            image: "/wp-content/uploads/2025/06/Thum_RADMAX.jpg",
            description:
              "Advanced imaging software for high-quality, low-dose radiography",
          },
          {
            name: "GEMPACS",
            href: "/software-gempacs",
            image: "/wp-content/uploads/2026/03/Thum_GEMPACS-2.jpg",
            description:
              "Streamlined for efficient and reliable medical imaging management",
          },
          {
            name: "RadTrainer",
            href: "/software-radtrainer",
            image: "/wp-content/uploads/2026/03/Thum_RadTrainer-1.jpg",
            description:
              "A radiography training solution that enables safe learning with no X-ray exposure",
          },
          {
            name: "VXR-E/EC",
            href: "/vet-system-vxr-e-ec",
            image: "/wp-content/uploads/2025/06/Thum_VXR.jpg",
            description:
              "Compact veterinary X-ray system with powerful imaging and easy operation",
          },
        ],
      },
      {
        id: "ultrasound",
        title: "Ultrasound System",
        leadBold: "DRGEM’s ultrasound systems",
        description:
          "provide reliable imaging and efficient workflow across a wide range of clinical applications. Designed with intuitive usability and strong image performance, they support confident diagnosis in diverse medical environments. DS20 is a compact ultrasound system for everyday clinical use in space-limited settings, while DS30 is a premium ultrasound system built for demanding clinical environments.",
        cards: [
          {
            name: "DS20",
            href: "/ds20",
            image: "/wp-content/uploads/2026/03/Thum_DS20.jpg",
            description:
              "Compact Design, Versatile Performance for Everyday Clinical Use",
          },
          {
            name: "DS30",
            href: "/ds30",
            image: "/wp-content/uploads/2026/05/Thum_DS30-1.jpg",
            description:
              "Advanced Imaging Performance for Confident and Efficient Diagnosis",
          },
        ],
      },
    ],
  },
  "stationary-system": {
    slug: "stationary-system",
    metaTitle: "Stationary System - DRGEM",
    metaDescription:
      "DRGEM's stationary X-ray systems provide high quality digital imaging in ceiling suspended, floor mounted, and U-arm configurations.",
    heroTitle: "Stationary Systems",
    heroSubtitle:
      "Advanced stationary solutions built for consistent, high-quality diagnostics.",
    heroImage: "/wp-content/uploads/2025/07/Page_Stationary.png",
    introHeading: "Stationary X-ray System",
    introLead:
      "DRGEM’s stationary X-ray systems provide high quality digital imaging for a wide range of clinical environments. Available in ceiling suspended, floor mounted, and U arm configurations, each system supports flexible positioning, efficient workflow, and enhanced image performance.",
    introBullets: [
      {
        bold: "Ceiling suspended systems",
        text: "deliver fully automated positioning and precise imaging, making them ideal for facilities with high patient volume and demanding workflows.",
      },
      {
        bold: "Floor mounted systems",
        text: "offer easy installation and space efficiency while ensuring reliable image quality across various diagnostic needs.",
      },
      {
        bold: "The U arm system",
        text: ", DIAMOND, combines automatic positioning with advanced image processing in a compact design, offering versatility and convenience for diverse clinical applications.",
      },
    ],
    introClosing:
      "Powered by DRGEM’s in house developed high frequency generator and imaging software, all systems are designed to ensure accurate diagnostics, user friendly operation, and long term reliability.",
    groups: [
      {
        id: "ceiling-suspended",
        title: "Ceiling Suspended Systems",
        leadBold: "Ceiling-Suspended X-ray Systems",
        description:
          "offer flexible, precise positioning for efficient imaging. Ideal for busy X-ray settings, they optimize space, enhance workflow, and deliver high-quality diagnostic images.",
        cards: [
          {
            name: "Auto Positioning System",
            href: "/auto-positioning-system",
            image: "/wp-content/uploads/2025/06/Thum_AP-System.jpg",
            description:
              "Fully automated positioning system for fast, accurate, and seamless imaging",
          },
          {
            name: "GXR SD Series",
            href: "/gxr-sd-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-SD_CS.jpg",
            description:
              "Advanced digital X-ray system offering flexibility, efficiency, and precision",
          },
          {
            name: "GXR S Series",
            href: "/gxr-s-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-S_CS.jpg",
            description:
              "Powerful, flexible X-ray system designed for routine imaging needs",
          },
        ],
      },
      {
        id: "floor-mounted",
        title: "Floor Mounted Systems",
        leadBold: "Floor-Mounted X-ray Systems",
        description:
          "provide stable, space-efficient imaging with flexible positioning. They are cost-effective, easy to install, and ideal for versatile diagnostic needs.",
        cards: [
          {
            name: "GXR SD Series",
            href: "/gxr-sd-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-SD_FM.jpg",
            description:
              "Advanced digital X-ray system offering flexibility, efficiency, and precision",
          },
          {
            name: "GXR S Series",
            href: "/gxr-s-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-S_FM.jpg",
            description:
              "Powerful, flexible X-ray system designed for accurate diagnostic imaging",
          },
          {
            name: "GXR ES/ECS PLUS Series",
            href: "/gxr-es-ecs-plus-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-ESECS-Plus.jpg",
            description:
              "Cost-effective X-ray System based on the GXR ES/ECS Series with essential performance.",
          },
          {
            name: "GXR ES/ECS Series",
            href: "/gxr-es-ecs-series",
            image: "/wp-content/uploads/2025/06/Thum_GXR-ESECS.jpg",
            description:
              "Compact, space-efficient X-ray system with consistent, high performance",
          },
        ],
      },
      {
        id: "u-arm",
        title: "U-Arm System",
        leadBold: "U-Arm DR System",
        description:
          "offers versatile, space-saving imaging with automated positioning. Ideal for diverse diagnostic applications, it ensures efficiency and high-quality results.",
        cards: [
          {
            name: "DIAMOND",
            href: "/diamond",
            image: "/wp-content/uploads/2025/06/Thum_DIAMOND.jpg",
            description:
              "Fully automatic DR solution with auto-positioning and advanced image processing.",
          },
        ],
      },
    ],
  },
  "mobile-system": {
    slug: "mobile-system",
    metaTitle: "Mobile Systems - DRGEM",
    metaDescription:
      "Explore the advantages of mobile x-ray systems for bedside and emergency use, enhancing patient care and workflow efficiency.",
    heroTitle: "Mobile Systems",
    heroSubtitle:
      "Compact, maneuverable systems built for dynamic clinical environments.",
    heroImage: "/wp-content/uploads/2026/01/Page_Mobile.png",
    introHeading: "Mobile X-ray System",
    introLead:
      "DRGEM’s mobile X-ray systems offer flexible, on-the-go imaging ideal for bedside, patient room, and emergency use. Designed for smooth maneuverability and quick setup, they deliver high-quality digital images with minimal patient movement, enhancing workflow and patient care in fast-paced environments.",
    introBullets: [
      {
        bold: "RAYMO",
        text: "is a next-generation mobile X-ray system with a compact frame and lowered body height that enhance forward visibility and maneuverability, making it highly efficient for fast-paced bedside imaging and narrow hospital environments.",
      },
      {
        bold: "TOPAZ",
        text: "is a motorized mobile X-ray system that ensures smooth mobility, forward visibility, and precise control, making it ideal for use in intensive care units and narrow hospital corridors.",
      },
      {
        bold: "PROMO",
        text: "offers a manual mobile X-ray system with flexible positioning and a rotating column that supports efficient bedside X-ray imaging, especially in emergency settings.",
      },
      {
        bold: "JADE",
        text: "provides a compact mobile and portable X-ray system, enabling reliable X-ray performance in operating rooms, home care, and remote locations.",
      },
    ],
    introClosing:
      "All three systems feature advanced digital X-ray technology, intuitive user interfaces, and streamlined operation, allowing medical professionals to obtain diagnostic X-ray images quickly and with minimal patient movement. By combining mobility, usability, and image quality, DRGEM’s mobile X-ray lineup enhances workflow efficiency and supports confident decision-making at the point of care.",
    groups: [
      {
        id: "mobile-lineup",
        title: "Mobile X-ray System",
        leadBold: "Mobile Radiography Solutions",
        description:
          "engineered for agile navigation, effortless positioning, and dependable bedside diagnostic image quality.",
        cards: [
          {
            name: "RAYMO",
            href: "/raymo",
            image: "/wp-content/uploads/2025/12/Thum_RAYMO.jpg",
            description:
              "The most compact motorized X-ray system for smooth, clear mobility",
          },
          {
            name: "TOPAZ",
            href: "/topaz",
            image: "/wp-content/uploads/2025/06/Thum_TOPAZ.jpg",
            description:
              "Motorized mobile X-ray system with smooth mobility and clear view ahead",
          },
          {
            name: "PROMO",
            href: "/promo",
            image: "/wp-content/uploads/2026/01/Thum_PROMO.jpg",
            description:
              "Manual mobile X-ray system offering flexible positioning and efficient imaging",
          },
          {
            name: "JADE",
            href: "/jade",
            image: "/wp-content/uploads/2025/06/Thum_JADE.jpg",
            description:
              "Versatile mobile and portable X-ray system for diverse clinical applications",
          },
        ],
      },
    ],
  },
  "ultrasound-system": {
    slug: "ultrasound-system",
    metaTitle: "Ultrasound Systems - DRGEM",
    metaDescription:
      "DRGEM's ultrasound systems provide reliable imaging and efficient workflow across a wide range of clinical applications.",
    heroTitle: "Ultrasound Systems",
    heroSubtitle:
      "Reliable Imaging, Intuitive Workflow for Everyday Clinical Needs",
    heroImage: "/wp-content/uploads/2026/07/Page_Ultrasound.png",
    introHeading: "Ultrasound System",
    introLead:
      "DRGEM’s ultrasound systems provide reliable imaging and efficient workflow across a wide range of clinical applications. Designed with intuitive usability and strong image performance, they support confident diagnosis in diverse medical environments.",
    introBullets: [
      {
        bold: "DS20",
        text: "is a compact ultrasound system that delivers versatile performance and excellent imaging quality, making it ideal for everyday clinical use in space-limited settings.",
      },
      {
        bold: "DS30",
        text: "is a premium ultrasound system designed for advanced performance and diagnostic confidence, offering enhanced imaging capabilities and efficient workflow for demanding clinical environments.",
      },
    ],
    introClosing:
      "Both systems feature intuitive interfaces and optimized imaging technology, enabling medical professionals to perform examinations efficiently and accurately across various applications.",
    groups: [
      {
        id: "ultrasound-lineup",
        title: "Ultrasound System",
        leadBold: "DS20 & DS30 Ultrasound Platforms",
        description:
          "combining smart automation, high-resolution transducer options, and streamlined clinical ergonomics.",
        cards: [
          {
            name: "DS20",
            href: "/ds20",
            image: "/wp-content/uploads/2026/03/Thum_DS20.jpg",
            description:
              "Compact Design, Versatile Performance for Everyday Clinical Use",
          },
          {
            name: "DS30",
            href: "/ds30",
            image: "/wp-content/uploads/2026/05/Thum_DS30-1.jpg",
            description:
              "Advanced Imaging Performance for Confident and Efficient Diagnosis",
          },
        ],
      },
    ],
  },
};

export const PRODUCT_PAGES: Record<ProductSlug, ProductDetailPageData> = {
  raymo: {
    slug: "raymo",
    metaTitle: "RAYMO - DRGEM",
    metaDescription:
      "DRGEM's next-generation mobile X-ray RAYMO combines compact design, intelligent AI-powered features, and effortless bedside imaging.",
    breadcrumbCategory: { label: "Mobile Systems", href: "/mobile-system" },
    name: "RAYMO",
    logoImage: "/wp-content/uploads/2025/12/Logo_RAYMO-1.png",
    categoryLabel: "Mobile DR System",
    tagline: "Compact, Intelligent & Full-Featured Mobile X-ray",
    heroSummary:
      "DRGEM’s next-generation mobile X-ray combines compact design, intelligent AI-powered features, and a full range of clinical capabilities.",
    heroImage: "/wp-content/uploads/2026/08/Main_RAYMO.png",
    overviewImage: "/wp-content/uploads/2025/12/Sub_RAYMO.png",
    overviewHeading: "Now Lighter. Even Smaller.",
    overviewParagraphs: [
      "RAYMO features a compact design with 20 percent less volume compared to previous mobile systems, making it easier to move through tight clinical spaces.",
      "Its reduced size and optimized balance support smoother navigation and faster positioning while maintaining the full performance needed for precise, high-quality imaging.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Designed for Effortless Control",
        columns: 3,
        background: "white",
        items: [
          {
            title: "Haptic Feedback for SID Positioning",
            description:
              "RAYMO alerts the operator with gentle haptic feedback as the system approaches the user-defined SID target. This tactile guidance helps ensure precise alignment without relying solely on the display, enabling faster and more confident bedside positioning.",
            video: "/wp-content/uploads/2025/12/RAYMO_00.mp4",
          },
          {
            title: "Parking Unlock Assist",
            description:
              "When the tube is released from its parked position, RAYMO provides automatic upward assistance against gravity. This support reduces lifting effort, allowing operators to raise the tube smoothly and comfortably during setup for imaging.",
            video: "/wp-content/uploads/2025/12/RAYMO_000.mp4",
          },
          {
            title: "Easy Tube Rotation",
            description:
              "RAYMO’s tube rotation system unlocks only while the operator presses the side buttons on the collimator handles, allowing the tube to move freely and smoothly for precise positioning. When the operator releases the buttons, the brake engages automatically.",
            video: "/wp-content/uploads/2025/12/RAYMO_02_1.mp4",
          },
          {
            title: "Built-in Camera for Safe Driving",
            description:
              "RAYMO’s built-in driving camera provides a clear forward view during movement, even in dim or low-visibility environments thanks to its Day/Night Vision support. The live feed on the monitor helps operators navigate safely, avoid obstacles, and drive confidently through narrow or crowded clinical spaces.",
            video: "/wp-content/uploads/2025/12/RAYMO_3_1.mp4",
          },
          {
            title: "Tilting Touchscreen on Tube",
            description:
              "The tube-mounted touchscreen tilts manually for a better viewing angle, enabling quick checks and adjustments during bedside imaging.",
            video: "/wp-content/uploads/2025/12/RAYMO_04.mp4",
          },
          {
            title: "Anti-theft Secured Detector Tray",
            description:
              "The detector tray features an integrated anti-theft locking system that securely holds the flat-panel detector in place. This mechanism prevents accidental removal and protects the detector during daily clinical workflows.",
            video: "/wp-content/uploads/2025/12/RAYMO_07.mp4",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "Now Lighter. Even Smaller.",
        image: "/wp-content/uploads/2025/12/Point_RAYMO-1.png",
        secondaryImage: "/wp-content/uploads/2025/12/Etc_RAYMO_1.png",
      },
      {
        type: "feature-grid",
        heading: "RFID-Based User Recognition",
        subheading:
          "Each operator taps an RFID badge to automatically recall ergonomic monitor height, handlebar posture, and preferred driving sensitivity.",
        columns: 2,
        background: "surface",
        items: [
          {
            title: "Personalized Automatic Tilting Monitor",
            description:
              "RAYMO’s monitor automatically tilts to match each operator’s preferred viewing angle, ensuring comfortable operation in any shooting position. The system remembers individual user settings, allowing seamless personalization and consistent visibility during mobile imaging workflows.",
            video: "/wp-content/uploads/2025/12/RAYMO_05.mp4",
          },
          {
            title: "Personalized Automatic Handlebar Positioning",
            description:
              "RAYMO automatically adjusts the handlebar height and angle to each operator’s saved preference. This personalized setup provides a more comfortable driving posture, reduces strain during long shifts, and ensures consistent control and maneuverability in busy clinical environments.",
            video: "/wp-content/uploads/2025/12/RAYMO_06.mp4",
          },
          {
            title: "Personalized Automatic Driving Sensitivity",
            description:
              "RAYMO automatically adapts its driving sensitivity to each operator’s preferred control style, offering smoother acceleration, responsive handling, and a more intuitive driving experience. With personalized settings applied instantly, users can navigate tight spaces with confidence and consistency.",
            image: "/wp-content/uploads/2025/12/Etc_RAYMO_4.jpg",
          },
          {
            title: "Smart Control Features",
            description:
              "DRGEM’s RAYMO features Smart Control via tablet, enhancing safety, efficiency, and ease of use. Smart Control allows operators to manage the system wirelessly from a safe distance, reducing radiation exposure and enabling precise positioning in tight spaces. Real-time video, voice streaming, and multilingual guidance improve communication and workflow in any clinical setting.",
            image: "/wp-content/uploads/2025/12/Etc_RAYMO_5.jpg",
          },
        ],
      },
    ],
    relatedSlugs: ["topaz", "promo", "jade"],
  },

  "auto-positioning-system": {
    slug: "auto-positioning-system",
    metaTitle: "Auto Positioning System - DRGEM",
    metaDescription:
      "Auto Positioning System, based on the GXR-SD Digital X-ray System, offers fully automated tracking and positioning for wall stand and table.",
    breadcrumbCategory: {
      label: "Stationary Systems",
      href: "/stationary-system",
    },
    name: "Auto Positioning System",
    categoryLabel: "Premium Digital X-ray System",
    tagline: "Experience Optimized Workflow",
    heroSummary:
      "Auto Positioning System, based on the GXR-SD Digital X-ray System, offers fully automated tracking and positioning for the wall stand and table, enhancing workflow efficiency and patient care.",
    heroImage: "/wp-content/uploads/2026/08/Main_AP-System.png",
    overviewImage: "/wp-content/uploads/2025/04/Sub_AP-System.png",
    overviewHeading: "Maximize Your Performance",
    overviewParagraphs: [
      "The Auto Positioning System, based on the GXR-SD Digital X-ray System, streamlines workflows with fully automated tracking and positioning features, enhancing throughput and improving the experience for both patients and operators by allowing greater focus on patient care.",
      "This motorized system ensures precise and effortless positioning for both the wall stand and table, delivering fast and accurate movements integrated with the pre-programmed RADMAX imaging console.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Key Features",
        columns: 2,
        background: "white",
        items: [
          {
            title: "Fully Automated Motor-driven System",
            description:
              "Motorized movements across all axes enable fast, accurate positioning with minimal manual input. Predefined positions ensure consistent imaging and streamlined workflow.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_AP-System_1.jpg",
          },
          {
            title: "Wider Screen, Better Control",
            description:
              "A large touchscreen console provides clear visuals and intuitive operation, allowing faster adjustments and improved workflow control.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_AP-System_2.jpg",
          },
          {
            title: "Easy Access & Patient Positioning",
            description:
              "Ergonomic design and wide-range movement offer easy access to patients from multiple angles, improving comfort and positioning efficiency.",
            image: "/wp-content/uploads/2025/06/KeyFeatures_AP-System_3.jpg",
          },
          {
            title: "Designed with Patient Safety In Mind",
            description:
              "Integrated collision sensors and strategically positioned emergency stop switches protect patients and staff throughout automated movements.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_TOPAZ_7.jpg",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "It’s all about Automation.",
        subheading:
          "Auto Rotating Touch Screen Console — enhances flexibility and usability by allowing effortless screen rotation, enabling operators to access and control key system functions from various angles, ensuring a seamless workflow.",
        image: "/wp-content/uploads/2025/04/Point_AP-System.png",
      },
      {
        type: "feature-grid",
        heading: "Multiple Control Options for Convenience and Efficiency",
        subheading:
          "Auto Positioning System offers versatile control options, including the RADMAX workstation, 15.6-inch tube stand touchscreen, remote controls, wall Bucky stand panels, WBS-TA Deluxe LCD, handgrip, and wired/wireless foot switches.",
        columns: 4,
        background: "white",
        items: [
          {
            title: "RADMAX Workstation",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_2_1.jpg",
          },
          {
            title: "Remote Control & Mini Remote Control",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_2_5.jpg",
          },
          {
            title: "Tube Stand 15.6″ Touchscreen",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_2_2.jpg",
          },
          {
            title: "Control Panel of Wall Bucky Stand",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_2_6.jpg",
          },
          {
            title: "WBS-TA Deluxe 10.1″ LCD",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_2_3.jpg",
          },
          {
            title: "Wireless Foot Switch",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_2_7.jpg",
          },
          {
            title: "Handgrip Switch",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_2_4.jpg",
          },
          {
            title: "Wired Foot Switch",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_2_8.jpg",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "45° Bucky Rotating",
        subheading:
          "The 45° Bucky Rotating feature increases the diagonal imaging length by 1.4 times when rotated, enabling better X-ray imaging for tall patients’ arms and leg bones. Available with WBS-TA (Deluxe) and PBT-6 (Deluxe).",
        columns: 2,
        background: "surface",
        items: [
          {
            title: "WBS-TA (Deluxe)",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_3_1.jpg",
          },
          {
            title: "PBT-6 (Deluxe)",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_3_2.jpg",
          },
        ],
      },
      {
        type: "media-row",
        heading: "Auto Positioning for Wall Bucky Stand",
        description:
          "Wall Bucky Stand offers precise and efficient positioning with one-touch operation. It allows chest X-ray at SID 180cm (S2) and abdomen imaging at SID 100cm (S1). Vertical synchronization between the wall Bucky and the X-ray tube ensures accurate alignment, streamlining workflow and improving imaging efficiency.",
        image: "/wp-content/uploads/2025/04/Etc_AP-System_4.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "media-row",
        heading: "Wall Bucky Centering",
        description:
          "Wall Bucky Centering (Tilted Wall Bucky Synchro) ensures precise alignment by automatically tracking the center of the wall Bucky during vertical movements. Simultaneously, the X-ray tube rotates to align perpendicularly with the tilted Bucky, enhancing efficiency and imaging accuracy.",
        image: "/wp-content/uploads/2025/04/Etc_AP-System_5.jpg",
        imagePosition: "left",
        background: "soft",
      },
      {
        type: "feature-grid",
        heading: "Auto Stitching for Wall Bucky Stand and Patient Table",
        subheading:
          "The Auto Stitching feature seamlessly combines multiple images into a single comprehensive view, such as full-spine or long-bone studies, paired with Table Bucky Tracking and Vertical Synchronization.",
        columns: 2,
        background: "white",
        items: [
          {
            title: "Wall Bucky Stand",
            description:
              "Automated vertical sequence acquisition with synchronized source tilting for upright full-spine and long-leg exams.",
            image: "/wp-content/uploads/2025/05/Etc_AP-System_7_1.jpg",
          },
          {
            title: "Patient Table",
            description:
              "Table Bucky Tracking automatically follows the tube along the table axis while Vertical Synchronization maintains precise alignment.",
            image: "/wp-content/uploads/2025/05/Etc_AP-System_7_2.jpg",
          },
        ],
      },
      {
        type: "media-row",
        heading: "It’s all about Precision — Precision Movement Control",
        description:
          "The Precision Movement Control feature allows operators to precisely adjust the tube stand position (longitudinal direction), tube angle, and Wall Bucky Stand height remotely via the RADMAX control panel. This intuitive functionality eliminates unnecessary walking between room and console, enhancing workflow efficiency and ease of use.",
        image: "/wp-content/uploads/2025/04/Etc_AP-System_8.jpg",
        imagePosition: "right",
        background: "surface",
      },
      {
        type: "feature-grid",
        heading: "Precise Alignment with Automated Synchronization",
        subheading:
          "Automated synchronization keeps the tube stand, table Bucky, and wall Bucky aligned through every exam adjustment.",
        columns: 4,
        background: "white",
        items: [
          {
            title: "When the tube stand moves, the table Bucky tracks and follows.",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_9_1.jpg",
          },
          {
            title: "When the tube angle rotates, the table Bucky tracks and follows.",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_9_2.jpg",
          },
          {
            title: "When the wall Bucky moves, the tube stand tracks and follows.",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_9_3.jpg",
          },
          {
            title:
              "Tube stand moves up/down in sync with wall Bucky stand as tube angle rotates.",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_9_4.jpg",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Collision Sensors & Emergency Stops",
        subheading:
          "Safety sensors detect obstructions around the wall Bucky stand, tube stand, and patient table, while emergency stop switches provide immediate halting across all work zones.",
        columns: 3,
        background: "surface",
        items: [
          {
            title: "Emergency Stop Switches",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_10_1.jpg",
          },
          {
            title: "Wall Bucky Stand",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_10_2.jpg",
          },
          {
            title: "Tube Stand",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_10_3.jpg",
          },
          {
            title: "Patient Table",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_10_4.jpg",
          },
          {
            title: "Control Room",
            image: "/wp-content/uploads/2025/04/Etc_AP-System_10_5.jpg",
          },
        ],
      },
      {
        type: "options-list",
        heading: "Comprehensive Patient Dose Management",
        description:
          "The Patient Dose Management suite safeguards radiation safety while preserving diagnostic image quality.",
        background: "soft",
        items: [
          "AEC (Automatic Exposure Control): Automatically adjusts exposure to minimize patient X-ray dose",
          "DAP (Dose Area Product): Measures radiation dose during procedures to monitor patient safety",
          "RDSR (Radiation Dose Structured Reports): Provides DICOM-compliant dose reporting for accurate tracking and documentation",
          "Carbon Fiber Tabletop: Enhances X-ray transmission to support lower-dose clinical imaging",
        ],
      },
    ],
    relatedSlugs: ["gxr-sd-series", "gxr-s-series", "diamond"],
  },

  topaz: {
    slug: "topaz",
    metaTitle: "TOPAZ - DRGEM",
    metaDescription:
      "TOPAZ Motorized Mobile X-ray System combines collapsible maneuverability, 21.5-inch touch console, 40kW generator, and Smart Control.",
    breadcrumbCategory: { label: "Mobile Systems", href: "/mobile-system" },
    name: "TOPAZ",
    logoImage: "/wp-content/uploads/2025/04/Logo_TOPAZ.png",
    categoryLabel: "Motorized Mobile X-ray System",
    tagline: "Elevate Your Imaging Mobility",
    heroSummary:
      "TOPAZ Collapsible is a mobile digital X-ray system designed for smooth maneuverability with clear view ahead while moving, enhancing workflow in any setting.",
    heroImage: "/wp-content/uploads/2026/01/Main_TOPAZ.png",
    overviewImage: "/wp-content/uploads/2025/06/Sub_TOPAZ.png",
    overviewHeading: "Your Path to Effortless Imaging",
    overviewParagraphs: [
      "TOPAZ Motorized Mobile X-ray System combines superior performance with user-friendly design. Offering effortless, stable mobility, it allows medical professionals to operate with confidence and ease, even in tight spaces like hospital rooms and ICUs (Intensive Care Units).",
      "Its collapsible structure, 21.5-inch touch console, powerful 40kW generator, wider coverage, incline navigation, live streaming camera, and software grid ensure precision, safety, and high-quality imaging in diverse clinical settings.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Key Features",
        columns: 4,
        background: "white",
        items: [
          {
            title: "Superior Driving Experience",
            description:
              "The TOPAZ system provides a superior driving experience, ensuring smooth maneuverability in busy hospital settings, intensive care units, and patient rooms.",
            video: "/wp-content/uploads/2026/05/TOPAZ_1.mp4",
          },
          {
            title: "Clear View Ahead While Traveling",
            description:
              "Designed with a collapsible column structure, TOPAZ provides operators with an unobstructed forward view while traveling, enhancing safety in corridors.",
            image: "/wp-content/uploads/2025/06/KeyFeatures_TOPAZ_2.jpg",
          },
          {
            title: "21.5-inch Wide Touch Console",
            description:
              "The 21.5-inch wide touch console offers a clear and intuitive interface, enabling medical professionals to access critical imaging functions quickly.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_TOPAZ_3.jpg",
          },
          {
            title: "40kW Generator For Superior Quality",
            description:
              "Equipped with a powerful 40kW generator, TOPAZ delivers crisp diagnostic X-ray images across chest, orthopedic, and ICU examinations.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_TOPAZ_4.jpg",
          },
          {
            title: "Better Positioning with Extended Reach",
            description:
              "With an extended arm stroke and tall column, TOPAZ offers wide coverage for easier patient positioning in tight bedside setups.",
            video: "/wp-content/uploads/2026/05/TOPAZ_2.mp4",
          },
          {
            title: "Mobility on 10° Inclines",
            description:
              "TOPAZ excels in mobility with the power to navigate hospital ramps and inclines of up to 10 degrees with stable control.",
            image: "/wp-content/uploads/2025/06/KeyFeatures_TOPAZ_5.jpg",
          },
          {
            title: "Live Video Streaming",
            description:
              "The integrated live streaming camera provides real-time visualization of the patient area during positioning to maintain optimal alignment.",
            video: "/wp-content/uploads/2026/05/TOPAZ_5.mp4",
          },
          {
            title: "Software Grid",
            description:
              "Software grid scatter reduction improves contrast and image clarity without requiring a physical anti-scatter grid at the bedside.",
            video: "/wp-content/uploads/2026/01/Promo_Software-Grid.mp4",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "Keep Moving with TOPAZ",
        image: "/wp-content/uploads/2025/06/Point_TOPAZ.png",
      },
      {
        type: "media-row",
        heading: "Smart Control Features",
        description:
          "DRGEM’s TOPAZ features Smart Control via tablet, enhancing safety, efficiency, and ease of use. Operators can control the system remotely over Wi-Fi, reducing exposure and enabling precise positioning in tight spaces. Real-time video, voice streaming, and multilingual guidance improve communication and workflow in any clinical setting.",
        image: "/wp-content/uploads/2025/05/Etc_TOPAZ_2-1.jpg",
        imagePosition: "left",
        background: "white",
        ctaLabel: "Learn More",
        ctaHref: "/topaz-gets-smarter-introducing-smart-control-features",
      },
      {
        type: "media-row",
        heading: "Non-Collapsible Model",
        description:
          "The TOPAZ Non-collapsible model features a fixed upper structure that delivers enhanced rigidity and consistent stability during frequent daily use. With no folding mechanism, the system is always ready for imaging, offering reduced vibration and more secure positioning throughout long operating hours.",
        image: "/wp-content/uploads/2025/12/Etc_TOPAZ_5.jpg",
        imagePosition: "right",
        background: "surface",
      },
      {
        type: "media-row",
        heading: "Built-in Detector Charger",
        description:
          "Convenient on-device charging port allows quick connection of the detector using an interchangeable charging cable. This feature ensures the detector stays powered between exams without the need for separate charging equipment, supporting seamless workflow and reducing downtime.",
        video: "/wp-content/uploads/2026/05/TOPAZ_6.mp4",
        imagePosition: "left",
        background: "white",
      },
      {
        type: "media-row",
        heading: "Live Streaming Camera",
        description:
          "Enhances precision and workflow by providing a real-time visual of the collimated field during positioning. The integrated live-streaming camera allows radiographers to verify alignment directly on the console screen, improving accuracy, reducing retakes, and enhancing patient safety.",
        image: "/wp-content/uploads/2025/05/Etc_TOPAZ_3.jpg",
        imagePosition: "right",
        background: "soft",
      },
      {
        type: "feature-grid",
        heading: "Exceptional Flexibility for Precise Imaging",
        subheading:
          "TOPAZ Motorized Mobile X-ray System offers unmatched flexibility with ±330° column rotation, -30° to +90° tube tilt, ±120° collimator rotation, and ±180° transverse arm movement.",
        columns: 4,
        background: "white",
        items: [
          {
            title: "Column Rotation (±330°)",
            image: "/wp-content/uploads/2025/04/Etc_TOPAZ_1.jpg",
          },
          {
            title: "Tube Axis (-30° to +90°)",
            image: "/wp-content/uploads/2025/04/Etc_TOPAZ_2.jpg",
          },
          {
            title: "Collimator Rotation (±120°)",
            image: "/wp-content/uploads/2025/04/Etc_TOPAZ_3.jpg",
          },
          {
            title: "Transverse Arm Axis (±180°)",
            image: "/wp-content/uploads/2025/04/Etc_TOPAZ_4.jpg",
          },
        ],
      },
      {
        type: "options-list",
        heading: "Options",
        background: "surface",
        items: [
          "DAP (Dose Area Product) Meter",
          "Easily Detachable High Resolution Grid and Holder",
        ],
      },
    ],
    relatedSlugs: ["raymo", "promo", "jade"],
  },

  "gxr-sd-series": {
    slug: "gxr-sd-series",
    metaTitle: "GXR-SD Series - DRGEM",
    metaDescription:
      "GXR-SD Series is a digital diagnostic X-ray system delivering high-quality images at reduced doses with AcquiDR integration and auto stitching.",
    breadcrumbCategory: {
      label: "Stationary Systems",
      href: "/stationary-system",
    },
    name: "GXR-SD Series",
    categoryLabel: "Digital X-ray System",
    tagline: "High Performance & Reliability",
    heroSummary:
      "GXR-SD Series is a digital diagnostic X-ray system delivering high-quality images at reduced doses, ensuring excellent performance and improved workflow efficiency.",
    heroImage: "/wp-content/uploads/2026/08/Main_GXR-SD.png",
    overviewImage: "/wp-content/uploads/2025/04/Sub_GXR-S_CS.png",
    overviewHeading: "Optimal Digital X-ray System",
    overviewParagraphs: [
      "GXR-SD Series is a cutting-edge digital X-ray system designed to enhance diagnostic accuracy and efficiency. It features the AcquiDR digital imaging system, supporting both stationary and portable flat-panel detectors for high-quality imaging with reduced doses.",
      "Its quick automatic calibration ensures optimal performance with minimal effort, while versatile detector options and customizable components provide flexibility for diverse clinical needs.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Key Features",
        columns: 3,
        background: "white",
        items: [
          {
            title: "In-House Developed Generator and Tube",
            description:
              "DRGEM develops both the X-ray generator and tube internally, ensuring superior quality, seamless functionality, and complete control over precision and reliability.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-SD_1.jpg",
          },
          {
            title: "Comprehensive Digital Solutions",
            description:
              "Powered by AcquiDR flat-panel detectors and RADMAX software, delivering streamlined digital acquisition, automatic calibration, and clear diagnostic visualization.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-SD_2.jpg",
          },
          {
            title: "Quick and Easy Automatic Calibration",
            description:
              "Rapid automatic calibration maintains consistent generator accuracy and optimal output with minimal setup time and simplified maintenance.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-SD_3.jpg",
          },
          {
            title: "Mobile Van Imaging System",
            description:
              "Floor-ceiling suspended configurations optimize space inside mobile medical vans, bringing reliable digital X-ray screening to outreach locations.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-SD_4.jpg",
          },
          {
            title: "Auto Stitching Capability",
            description:
              "Automated source-tilting image stitching merges consecutive exposures into seamless full-spine or long-bone diagnostic views.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-SD_5.jpg",
          },
          {
            title: "Versatile Detector Options",
            description:
              "Supports single, dual, or wireless portable flat-panel detectors tailored to hospital volume and multi-room workflow needs.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-SD_6.jpg",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "High Performance & Reliability",
      },
      {
        type: "system-types-tabs",
        heading: "Choose Your Ideal GXR-SD Type",
        description:
          "GXR-SD Series offers four types—Floor Mounted, Floor-Ceiling Suspended, Premium Floor Mounted, and Premium Ceiling—allowing users to choose the best option based on their clinical environment.",
        background: "white",
        tabs: [
          {
            id: "floor-mounted",
            label: "Floor Mounted",
            subtitle: "TS-FM / Cost-Effective Room Installation",
            description:
              "Compact floor-rail tube stand engineered for rooms with lower ceiling height or strict installation budgets, offering smooth manual counterbalanced positioning.",
            highlights: [
              "No ceiling reinforcement required",
              "Compatible with floating tabletop and wall Bucky stand",
              "Optional electromagnetic rotation locks",
            ],
          },
          {
            id: "floor-ceiling",
            label: "Floor-Ceiling Suspended",
            subtitle: "TS-FC / Space-Saving & Van-Ready",
            description:
              "Combines floor and overhead guide rails for stable longitudinal and vertical travel, making it ideal for standard rooms and mobile X-ray vans.",
            highlights: [
              "Supports Wall Rail option for TS-FC4 and TS-FC6",
              "Ideal for compact rooms and mobile screening vans",
              "Smooth vertical tracking and optional synchronization",
            ],
          },
          {
            id: "premium-floor",
            label: "Premium Floor Mounted",
            subtitle: "Enhanced Ergonomics & Console Control",
            description:
              "Upgraded floor-mounted tube stand offering touchscreen exposure display on the tube head, electromagnetic locks, and optional Bucky synchronization.",
            highlights: [
              "Touchscreen console on tube assembly",
              "Optional motorized vertical tube synchronization",
              "Full AcquiDR dual-detector compatibility",
            ],
          },
          {
            id: "premium-ceiling",
            label: "Premium Ceiling Suspended",
            subtitle: "Overhead Bridge Flexibility & High Throughput",
            description:
              "Overhead ceiling-suspended bridge delivering full room coverage, unobstructed floor access around stretcher or wheelchair patients, and automatic stitching.",
            highlights: [
              "Full 3-axis overhead room coverage",
              "Supports auto-stitching for full-spine & long-bone exams",
              "Table Bucky auto-tracking & vertical synchronization options",
            ],
          },
        ],
      },
      {
        type: "media-row",
        heading: "Combine Multiple Images into One",
        description:
          "GXR-SD series offers Automatic Stitching, which seamlessly combines multiple images into a single, full-spine or long-bone view using a source tilting method.",
        image: "/wp-content/uploads/2025/04/Etc_GXR-SD_2-1024x461.jpg",
        imagePosition: "right",
        background: "surface",
      },
      {
        type: "feature-grid",
        heading: "Optional Functions of Synchronization",
        subheading:
          "These optional functions make X-ray exams easier and faster. Motorized vertical synchronization keeps the X-ray tube aligned with the wall stand or table, while Table Bucky Tracking follows lateral and tilted table movements.",
        columns: 4,
        background: "white",
        items: [
          {
            title: "Motorized Vertical Synchronization with stand",
            image: "/wp-content/uploads/2025/04/Etc_GXR-SD_3_1.jpg",
          },
          {
            title: "Motorized Vertical Synchronization with table",
            image: "/wp-content/uploads/2025/04/Etc_GXR-SD_3_2.jpg",
          },
          {
            title: "Motorized Table Bucky Tracking I",
            image: "/wp-content/uploads/2025/04/Etc_GXR-SD_3_3.jpg",
          },
          {
            title: "Motorized Table Bucky Tracking II",
            image: "/wp-content/uploads/2025/04/Etc_GXR-SD_3_4.jpg",
          },
        ],
      },
      {
        type: "options-list",
        heading: "Options",
        background: "soft",
        items: [
          "AEC (Automatic Exposure Control)",
          "DAP (Dose Area Product) Meter",
          "Vertical Tube Synchronization",
          "Table Bucky Auto Tracking",
          "Lateral Cassette Holder",
          "WBS External Cassette Holder",
          "Line Laser",
          "Handgrips (Tabletop, WBS – Chest, Overhead, Adjustable Overhead)",
          "Electromagnetic Switch for Tube Stand Rotation (FC or FM)",
          "Touch Screen Console",
          "Wall Rail Option for TS-FC4 and TS-FC6",
        ],
      },
    ],
    relatedSlugs: ["auto-positioning-system", "gxr-s-series", "diamond"],
  },

  "gxr-s-series": {
    slug: "gxr-s-series",
    metaTitle: "GXR-S Series - DRGEM",
    metaDescription:
      "GXR-S Series is a powerful, flexible diagnostic X-ray system upgradeable to digital with AcquiDR support, available in four configurations.",
    breadcrumbCategory: {
      label: "Stationary Systems",
      href: "/stationary-system",
    },
    name: "GXR-S Series",
    categoryLabel: "Diagnostic X-ray System",
    tagline: "Basic to Premium",
    heroSummary:
      "GXR-S Series is a powerful and accurate diagnostic X-ray system that offers flexibility to fit your needs, from basic to premium.",
    heroImage: "/wp-content/uploads/2025/04/Main_GXR-S_FM.png",
    overviewImage: "/wp-content/uploads/2025/04/Sub_GXR-SD_CS.png",
    overviewHeading: "High Performance, Proven Reliability",
    overviewParagraphs: [
      "GXR diagnostic X-ray system fits effortlessly into any X-ray room and can be upgraded to digital with AcquiDR support. Featuring a high-frequency generator for stable, high-quality imaging, it ensures ease of use and patient comfort. With in-house developed generators and tubes, DRGEM delivers exceptional reliability and global service excellence.",
      "GXR-S model adds ergonomic design for smooth handling, fast calibration for easy maintenance, and mobile van compatibility—making it a versatile choice for both clinical and remote environments.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Key Features",
        columns: 2,
        background: "white",
        items: [
          {
            title: "In-House Developed Generator and Tube",
            description:
              "One of the major strengths of DRGEM’s solution is the in-house development of the X-ray generator and selected tube models. This integrated design ensures superior quality, seamless functionality, and reliable performance across the system.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-SD_1.jpg",
          },
          {
            title: "Reliable and Smooth Manual Handling",
            description:
              "GXR-S system is designed for smooth and reliable manual handling. Its intuitive design allows for easy, precise adjustments, ensuring accuracy during positioning while reducing operator strain and enhancing workflow efficiency.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-S_2-1.jpg",
          },
          {
            title: "Quick and Easy Automatic Calibration",
            description:
              "GXR-S system simplifies calibration with its quick and straightforward automatic process. This feature ensures optimal system performance with minimal input, saving time and reducing the complexity of setup and maintenance.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-SD_3.jpg",
          },
          {
            title: "Mobile Van Imaging System",
            description:
              "The floor-ceiling suspended design optimizes space within mobile healthcare vans, ensuring smooth operation and patient comfort even in remote or underserved areas.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-SD_4.jpg",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "High Performance & Proven Reliability",
      },
      {
        type: "system-types-tabs",
        heading: "Choose Your Ideal GXR-S System Type",
        description:
          "GXR-S Series offers four types—Floor Mounted, Floor-Ceiling Suspended, Premium Floor Mounted, and Premium Ceiling—allowing users to choose the best option based on their environment.",
        background: "white",
        tabs: [
          {
            id: "floor-mounted",
            label: "Floor Mounted",
            subtitle: "Practical General Radiography Configuration",
            description:
              "Stable, counterbalanced floor-mounted tube stand delivering reliable radiographic performance for clinics and diagnostic centers.",
            highlights: [
              "Straightforward room installation",
              "Easy future upgrade to DR with AcquiDR",
              "Smooth mechanical lock release and handgrips",
            ],
          },
          {
            id: "floor-ceiling",
            label: "Floor-Ceiling Suspended",
            subtitle: "Compact & Mobile Van Compatible",
            description:
              "Space-efficient dual-rail support suited for compact hospital rooms and outreach screening vans.",
            highlights: [
              "Wall Rail option for TS-FC4 and TS-FC6",
              "Stable travel even in narrow clinical footprints",
              "Quick automatic generator calibration",
            ],
          },
          {
            id: "premium-floor",
            label: "Premium Floor Mounted",
            subtitle: "Enhanced Control & Optional Sync",
            description:
              "Adds touchscreen tube-head interface and optional motorized synchronization for busier outpatient departments.",
            highlights: [
              "Touch Screen Console support",
              "Optional vertical sync with wall stand or table",
              "Electromagnetic rotation switch option",
            ],
          },
          {
            id: "premium-ceiling",
            label: "Premium Ceiling",
            subtitle: "Unobstructed Floor Access",
            description:
              "Overhead ceiling-mounted tube stand maximizing patient room accessibility for stretcher and trauma exams.",
            highlights: [
              "Clear floor space around patient table",
              "Supports full synchronization and Bucky tracking options",
              "High-frequency DRGEM generator reliability",
            ],
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Optional Functions of Synchronization",
        subheading:
          "DRGEM’s optional synchronization features ensure fast, accurate alignment between the X-ray tube and detector. Motorized vertical sync with the wall stand or table, along with table Bucky tracking, streamlines positioning and improves workflow.",
        columns: 4,
        background: "surface",
        items: [
          {
            title: "Motorized Vertical Sync with wall stand",
            image: "/wp-content/uploads/2025/04/Etc_GXR-S_2_3-1.jpg",
          },
          {
            title: "Motorized Vertical Synchronization with table",
            image: "/wp-content/uploads/2025/04/Etc_GXR-S_2_4-1.jpg",
          },
          {
            title: "Motorized Table Bucky Tracking I",
            image: "/wp-content/uploads/2025/04/Etc_GXR-S_2_1-1.jpg",
          },
          {
            title: "Motorized Table Bucky Tracking II",
            image: "/wp-content/uploads/2025/04/Etc_GXR-S_2_2-1.jpg",
          },
        ],
      },
      {
        type: "options-list",
        heading: "Options",
        description:
          "GXR-S Series options offer substantial benefits that significantly improve both the efficiency and quality of imaging procedures, making them essential components for any advanced X-ray system.",
        background: "white",
        items: [
          "AEC (Automatic Exposure Control)",
          "DAP (Dose Area Product) Meter",
          "Vertical Tube Synchronization",
          "Table Bucky Auto Tracking",
          "Lateral Cassette Holder",
          "WBS External Cassette Holder",
          "Line Laser",
          "Handgrips (Tabletop, WBS – Chest, Overhead, Adjustable Overhead)",
          "Electromagnetic switch for Tube Stand Rotation (FC or FM)",
          "Touch Screen Console",
          "Wall Rail Option for TS-FC4 and TS-FC6",
        ],
      },
    ],
    relatedSlugs: ["gxr-sd-series", "gxr-es-ecs-plus-series", "gxr-es-ecs-series"],
  },

  promo: {
    slug: "promo",
    metaTitle: "PROMO - DRGEM",
    metaDescription:
      "PROMO manual mobile X-ray system enables 180° rotating column flexibility, highest focal spot, and 40kW capacitor generator.",
    breadcrumbCategory: { label: "Mobile Systems", href: "/mobile-system" },
    name: "PROMO",
    logoImage: "/wp-content/uploads/2025/04/Logo_PROMO.png",
    categoryLabel: "Manual Mobile X-ray System",
    tagline: "Experience Positioning Flexibility, Superior Performance",
    heroSummary:
      "PROMO enables positioning flexibility, stable mobility, and seamless workflow, ensuring high-quality images every time.",
    heroImage: "/wp-content/uploads/2026/01/Main_PROMO.png",
    overviewImage: "/wp-content/uploads/2025/09/Sub_PROMO.png",
    overviewHeading: "Positioning Flexibility & Seamless Workflow",
    overviewParagraphs: [
      "PROMO combines advanced imaging technology with user-friendly design to deliver exceptional performance in mobile X-ray imaging. Featuring a 180° rotating column and highest focal spot, it ensures precise alignment and superior imaging quality in diverse clinical settings.",
      "With its intuitive interface, powerful 40kW capacitor generator, and seamless connectivity to RIS and PACS, PROMO enhances workflow efficiency and provides reliable bedside imaging.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Key Features",
        columns: 3,
        background: "white",
        items: [
          {
            title: "180° Rotating Column",
            description:
              "PROMO’s 180° rotating column enhances positioning flexibility, making it easy to align the X-ray system in confined spaces such as patient rooms and intensive care units.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_PROMO_1-2.jpg",
          },
          {
            title: "Highest Focal Spot",
            description:
              "PROMO’s highest X-ray focal spot extends vertical reach to capture clear and detailed upright or elevated bedside images with ease.",
            video: "/wp-content/uploads/2026/01/Promo_Highest-Focal-Spot.mp4",
          },
          {
            title: "40kW Capacitor Generator",
            description:
              "High-output 40kW capacitor-assisted generator supports rapid exposure times from standard hospital wall outlets.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_PROMO_3.jpg",
          },
          {
            title: "Dual-Focal Spot",
            description:
              "Dual focal spot X-ray tube provides high spatial detail for extremity studies and high output for thicker anatomical regions.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_PROMO_4-2.jpg",
          },
          {
            title: "Live Streaming Camera",
            description:
              "Integrated camera streams live alignment visuals directly to the operator console to minimize positioning errors and retakes.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_PROMO_8.jpg",
          },
          {
            title: "Software Grid",
            description:
              "Virtual anti-scatter grid algorithm suppresses scatter radiation digitally for sharper portable contrast without physical grid weight.",
            video: "/wp-content/uploads/2026/01/Promo_Software-Grid.mp4",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "Experience Positioning Flexibility & Superior Performance",
        image: "/wp-content/uploads/2026/01/Point_PROMO.png",
      },
      {
        type: "media-row",
        heading: "Push-Down-and-Go for Easy Driving",
        description:
          "The innovative push-down-and-go driving system enhances mobility, making the PROMO effortless to maneuver in tight spaces. This feature ensures quick deployment and minimal effort in busy hospital settings like emergency rooms and intensive care units.",
        video: "/wp-content/uploads/2026/01/Promo_Push-Down.mp4",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "media-row",
        heading: "Secure and Efficient Detector Storage",
        description:
          "PROMO features an innovative Detector Storage Bin designed for convenience and security. It includes an anti-theft lock function to safeguard detectors, a dedicated battery box for organized power management, and a built-in charger with an easy magnetic connector for fast, contamination-free charging.",
        video: "/wp-content/uploads/2026/01/Promo_SecureStorage.mp4",
        imagePosition: "left",
        background: "surface",
      },
      {
        type: "media-row",
        heading: "Versatile Analog Solution with Intuitive Control",
        description:
          "PROMO offers an analog option tailored for CR (Computed Radiography) or film users, ensuring compatibility with traditional imaging workflows. Its 10.1-inch touch screen control console provides an intuitive interface for effortless operation, allowing users to adjust settings with precision and ease.",
        video: "/wp-content/uploads/2026/01/Promo_controlconsole.mp4",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "options-list",
        heading: "Options",
        background: "soft",
        items: [
          "Fixed Column",
          "DAP (Dose Area Product) Meter",
          "AI Assisted Diagnostic Imaging",
          "Scatter Reduction",
          "Bone Suppression",
        ],
      },
    ],
    relatedSlugs: ["raymo", "topaz", "jade"],
  },

  jade: {
    slug: "jade",
    metaTitle: "JADE - DRGEM",
    metaDescription:
      "JADE is a versatile 4kW mobile and portable X-ray system suitable for bedside, OR, home care, and veterinary applications.",
    breadcrumbCategory: { label: "Mobile Systems", href: "/mobile-system" },
    name: "JADE",
    categoryLabel: "Mobile & Portable X-ray System",
    tagline: "Expand Your Imaging Capabilities",
    heroSummary:
      "JADE is a highly versatile mobile and portable X-ray system, suitable for a wide range of clinical applications.",
    heroImage: "/wp-content/uploads/2025/04/Main_JADE.png",
    overviewImage: "/wp-content/uploads/2025/04/Sub_JADE.png",
    overviewHeading: "Lightweight & Easy-to-Move",
    overviewParagraphs: [
      "JADE is a versatile mobile and portable X-ray system designed for various clinical applications, including bedside, operating rooms, wards, and home healthcare.",
      "Combining DRGEM’s renowned X-ray generator technology with a compact 4kW output, JADE enhances efficiency and workflow. Its high-quality tube assembly, advanced collimator, and high-frequency generator ensure exceptional performance, durability, and stability.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Key Features",
        columns: 4,
        background: "white",
        items: [
          {
            title: "Bluetooth Operation",
            description:
              "JADE supports Bluetooth operation, enabling wireless connectivity for enhanced flexibility and convenience and smooth integration across clinical workflows.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_JADE_1-1.jpg",
          },
          {
            title: "Dual Focal Spot",
            description:
              "Equipped with a dual focal spot X-ray tube, JADE provides versatility in imaging by offering high precision for detailed diagnostics across exam types.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_JADE_2-1.jpg",
          },
          {
            title: "4kW Performance in a Portable Design",
            description:
              "Powered by a 4kW high-frequency generator with 100mA output, JADE delivers consistent imaging energy while maintaining compact portability.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_JADE_3.jpg",
          },
          {
            title: "For Medical & Veterinary Use",
            description:
              "JADE is designed for both human medical and veterinary applications, adapting effortlessly to hospitals, clinics, field visits, and animal practices.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_JADE_4.jpg",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "Versatile mobile and portable X-ray system",
        subheading:
          "Click any numbered marker on JADE to inspect its portable imaging architecture.",
        useJadeHotspots: true,
      },
      {
        type: "youtube-video",
        heading: "Video",
        videoId: "9W-ClC65OVM",
        posterImage: "/wp-content/uploads/2025/06/Video_JADE.jpg",
        caption: "JADE Mobile & Portable X-ray System Overview",
      },
      {
        type: "feature-grid",
        heading: "Providing Four-way Control",
        subheading:
          "JADE offers flexible and intuitive control with four different interfaces to suit various user preferences and environments, including built-in and external operator panels, remote controller, and PC USB/Bluetooth control.",
        columns: 4,
        background: "white",
        items: [
          {
            title: "Operator Control Panel",
            image: "/wp-content/uploads/2025/04/Etc_JADE_1.png",
          },
          {
            title: "External Operator Control Panel",
            image: "/wp-content/uploads/2025/04/Etc_JADE_2.png",
          },
          {
            title: "Remote Controller",
            image: "/wp-content/uploads/2025/04/Etc_JADE_3.png",
          },
          {
            title: "Control Application USB Interface & Bluetooth",
            image: "/wp-content/uploads/2025/04/Etc_JADE_4.png",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Portable X-ray for Veterinary Use",
        subheading:
          "JADE supports versatile stand options including the mobile JMS stand, foldable JPS-1 for easy transport, and tabletop JPS-2 for stable positioning in both clinical and field environments.",
        columns: 3,
        background: "surface",
        items: [
          {
            title: "Mobile Stand (JMS)",
            image: "/wp-content/uploads/2025/04/Etc_JADE_2_1.jpg",
          },
          {
            title: "Portable Stand (JPS-1)",
            image: "/wp-content/uploads/2025/04/Etc_JADE_2_2.jpg",
          },
          {
            title: "Portable Stand (JPS-2)",
            image: "/wp-content/uploads/2025/04/Etc_JADE_2_3.jpg",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Digital X-ray Options",
        columns: 2,
        background: "white",
        items: [
          {
            title: "DR Option 1",
            description:
              "This setup includes a laptop stand and a built-in storage compartment designed to hold the flat panel detector (FPD), laptop, and other accessories. It offers a clean and functional layout ideal for standard clinical use.",
            image: "/wp-content/uploads/2025/05/Etc_JADE_3_1.jpg",
          },
          {
            title: "DR Option 2",
            description:
              "This option includes all the features of Option 1, plus enhancements for mobility and protection: a compartment cover for added safety during transport along with wheels on the handlebar for easier movement between locations.",
            image: "/wp-content/uploads/2025/05/Etc_JADE_3_2.jpg",
          },
        ],
      },
      {
        type: "options-list",
        heading: "Features",
        background: "soft",
        items: [
          "4kW, 100kHz, high frequency X-ray Generator",
          "Maximum 120kVp / 0.1~250mAs",
          "330~2,000mm FD",
          "53.5kg including X-ray unit, collimator and stand",
          "Maximum height of 228.6cm",
          "Collimator with 30 seconds LED lamp timer",
          "Exposure Hand Switch",
          "Foldable, two-step stand",
          "DR option: Laptop, detector, imaging software",
          "USB interface & Bluetooth",
          "Vehicle loadable",
          "Wheel lock",
          "Automatic tube arm lock at any angle",
          "Storage space for cassettes or detectors",
          "User Programmable APR, save up to 9 APR presets",
          "Three way X-ray exposure",
          "Remote control (Option)",
        ],
      },
    ],
    relatedSlugs: ["raymo", "topaz", "promo"],
  },

  "gxr-es-ecs-plus-series": {
    slug: "gxr-es-ecs-plus-series",
    metaTitle: "GXR-ES/ECS Plus Series - DRGEM",
    metaDescription:
      "GXR-E40S/EC40S/EC50S PLUS is a compact X-ray system maximizing space efficiency with an integrated under-table generator and up to 50kW power.",
    breadcrumbCategory: {
      label: "Stationary Systems",
      href: "/stationary-system",
    },
    name: "GXR-ES/ECS PLUS Series",
    categoryLabel: "Diagnostic X-ray System",
    tagline: "Space-saving, Competitively Priced, and High-quality",
    heroSummary:
      "GXR-E40S/EC40S/EC50S PLUS is a compact X-ray system that maximizes space efficiency, providing a practical solution suitable for even small clinics.",
    heroImage: "/wp-content/uploads/2025/04/Main_GXR-ESECS-PLUS-1.png",
    overviewImage: "/wp-content/uploads/2025/04/Sub_GXR-ESECS-PLUS-1.png",
    overviewHeading: "Practical and Compact Design",
    overviewParagraphs: [
      "The generator, located beneath the patient table, seamlessly integrates into the X-ray setup, optimizing workflow and enhancing operational efficiency.",
      "Available in both standard line-powered (GXR-ES) and capacitor-assisted (GXR-ECS) variants up to 50kW, the PLUS series delivers essential radiographic capabilities in compact room layouts.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Key Features",
        columns: 4,
        background: "white",
        items: [
          {
            title: "Effective Room Layout",
            description:
              "GXR-ES/ECS PLUS Series supports an effective room layout by integrating the generator beneath the patient table, minimizing footprint for flexible installation.",
            image:
              "/wp-content/uploads/2025/04/KeyFeatures_GXR-ESECS-PLUS_1.jpg",
          },
          {
            title: "Focused on Essentials",
            description:
              "Built with a focus on core imaging functionality, delivering reliable diagnostic performance without unnecessary operational complexity.",
            image:
              "/wp-content/uploads/2025/04/KeyFeatures_GXR-ESECS-PLUS_2.jpg",
          },
          {
            title: "Competitive Price",
            description:
              "Streamlined architecture lowers installation and infrastructure costs, making digital or analog radiography accessible for clinics.",
            image:
              "/wp-content/uploads/2025/04/KeyFeatures_GXR-ESECS-PLUS_3.jpg",
          },
          {
            title: "Capacitor-powered Up to 50kW",
            description:
              "Capacitor-assisted generator options provide up to 50kW radiographic output even in facilities with limited single-phase electrical capacity.",
            image:
              "/wp-content/uploads/2025/04/KeyFeatures_GXR-ESECS-PLUS_4.jpg",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "Practical & Compact Design",
      },
      {
        type: "system-types-tabs",
        heading: "Choose Your Ideal Type",
        description:
          "Select between GXR-E40S PLUS, GXR-EC40S PLUS, and GXR-EC50S PLUS configurations based on facility power infrastructure and clinical throughput.",
        background: "white",
        tabs: [
          {
            id: "gxr-e40s-plus",
            label: "GXR-E40S PLUS",
            subtitle: "40kW High-Frequency Line-Powered System",
            description:
              "Standard 40kW radiographic generator integrated beneath the patient table for clinics with standard 3-phase power infrastructure.",
          },
          {
            id: "gxr-ec40s-plus",
            label: "GXR-EC40S PLUS",
            subtitle: "40kW Capacitor-Powered System",
            description:
              "Stores energy in high-capacity internal capacitors to output 40kW from single-phase mains without expensive electrical upgrades.",
          },
          {
            id: "gxr-ec50s-plus",
            label: "GXR-EC50S PLUS",
            subtitle: "50kW Capacitor-Powered System",
            description:
              "Higher 50kW peak power output for faster exposure times and clearer imaging of denser anatomical structures on constrained power lines.",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Control & Installation Flexibility",
        columns: 3,
        background: "surface",
        items: [
          {
            title: "Control Console Options",
            description:
              "Intuitive membrane or touchscreen console configurations tailored for fast exam parameter adjustments.",
            image: "/wp-content/uploads/2025/04/Etc_GXR-ESECS-PLUS_2-1.jpg",
          },
          {
            title: "User-friendly APR",
            description:
              "Anatomically Programmed Radiography presets simplify technique selection by body part and patient size.",
            image: "/wp-content/uploads/2025/04/Etc_GXR-ESECS-PLUS_3.jpg",
          },
          {
            title: "Wall Rail Option",
            description:
              "Optional wall rail support adapts the tube stand effortlessly to tight room geometries.",
            image: "/wp-content/uploads/2025/08/Etc_GXR-ESECS-PLUS_4-1.jpg",
          },
        ],
      },
      {
        type: "options-list",
        heading: "Options",
        background: "white",
        items: [
          "AEC (Automatic Exposure Control) ion chamber for table & wall stand",
          "DAP (Dose Area Product) meter",
          "Console Stand",
          "Handgrips (Chest Handgrip, Overhead Handgrip, Table Handgrip)",
          "Wall Rail Option for compact installations",
          "AcquiDR Digital Radiography upgrade compatibility",
        ],
      },
    ],
    relatedSlugs: ["gxr-es-ecs-series", "gxr-s-series", "gxr-sd-series"],
  },

  "gxr-es-ecs-series": {
    slug: "gxr-es-ecs-series",
    metaTitle: "GXR-ES/ECS Series - DRGEM",
    metaDescription:
      "Lightweight and space-efficient, the GXR-ES/ECS Series delivers compact X-ray performance in a minimum floor area of 2.7m × 1.8m.",
    breadcrumbCategory: {
      label: "Stationary Systems",
      href: "/stationary-system",
    },
    name: "GXR-ES/ECS Series",
    categoryLabel: "Compact X-ray System",
    tagline: "Fit for Your Space, Workflow and Budget",
    heroSummary:
      "Lightweight and space-efficient, the GXR-ES/ECS Series delivers exceptional performance throughout its operation.",
    heroImage: "/wp-content/uploads/2026/09/Main_GXR-ESECS.png",
    overviewImage: "/wp-content/uploads/2025/04/Sub_GXR-ESECS-1.png",
    overviewHeading: "Compact, Effective and Affordable",
    overviewParagraphs: [
      "DRGEM’s Compact Digital X-ray System features a space-saving design with the generator located beneath the patient table, requiring no wall or ceiling supports. With a minimum floor area of just 2.7m × 1.8m, it is ideal for facilities with limited space.",
      "This compact design optimizes space, simplifies installation, lowers infrastructure costs, and delivers full functionality for efficient, reliable digital X-ray.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Key Features",
        columns: 4,
        background: "white",
        items: [
          {
            title: "Compact Size",
            description:
              "GXR-ES/ECS Series features a compact design with the generator seamlessly built into the patient table, allowing flexible installation without additional floor space, clean cable organization, and simplified maintenance.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-ESECS_1-1.jpg",
          },
          {
            title: "Bucky Auto Tracking",
            description:
              "Includes Table Bucky Auto Tracking, automatically synchronizing the X-ray tube with the table Bucky’s movements for precise alignment and faster examinations.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_GXR-ESECS_2.jpg",
          },
          {
            title: "Cost-effective",
            description:
              "Minimizes installation requirements and optimizes space usage, significantly reducing infrastructure costs for facilities seeking high-quality digital X-ray within budget.",
            image:
              "/wp-content/uploads/2025/04/KeyFeatures_GXR-ESECS-PLUS_3.jpg",
          },
          {
            title: "Capacitor-powered Up to 50kW",
            description:
              "Offers a capacitor-powered generator up to 50kW, delivering high output for faster exposure times even in facilities with limited power infrastructure.",
            image:
              "/wp-content/uploads/2025/04/KeyFeatures_GXR-ESECS-PLUS_4.jpg",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "Compact X-ray System",
      },
      {
        type: "media-row",
        heading: "Various Patient Positioning",
        description:
          "The Various Patient Positioning feature offers flexibility for diverse imaging needs, supporting standing, supine, and angled views for precise and efficient imaging across patient conditions.",
        image: "/wp-content/uploads/2025/04/Etc_GXR-ESECS_2.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "media-row",
        heading: "Wide Coverage for Orthopedic Diagnosis",
        description:
          "Uses transverse tube movement to expand the positioning range, enabling precise imaging of large or complex areas without frequent patient repositioning, reducing discomfort and improving orthopedic workflow.",
        image: "/wp-content/uploads/2025/04/Etc_GXR-ESECS_3.jpg",
        imagePosition: "left",
        background: "surface",
      },
      {
        type: "media-row",
        heading: "Bucky Auto Tracking",
        description:
          "The table Bucky is always centered on the X-ray tube focus through the mechanical linkage, ensuring accurate imaging. Bucky Tracking can be easily enabled or released for oblique examinations.",
        image: "/wp-content/uploads/2025/04/Etc_GXR-ESECS_4.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "media-row",
        heading: "Wall Stand with Counter Balance & Removable Grid",
        description:
          "Counterbalanced detector holder and control handle enable smooth vertical positioning. The Removable Grid attaches and detaches easily for low-dose or pediatric exams, while the operator console is intuitively designed for generator control.",
        image: "/wp-content/uploads/2025/04/Etc_GXR-ESECS_5.jpg",
        imagePosition: "left",
        background: "soft",
      },
      {
        type: "media-row",
        heading: "Generator Control",
        description:
          "The operator control console is intuitively designed for user-friendly operation with clear exposure indicators and anatomical presets.",
        image: "/wp-content/uploads/2025/04/Etc_GXR-ESECS-PLUS_2-1.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "spotlight",
        heading: "Fit for Your Space",
      },
      {
        type: "feature-grid",
        heading: "Wall Stand Options",
        subheading:
          "Versatile wall stand options including compact Wall Support, stable WBS-E Floor-Wall Mounted, freestanding WBS-E Floor Base, and advanced WBS (Wall Bucky Stand).",
        columns: 4,
        background: "white",
        items: [
          {
            title: "Wall Support",
            image: "/wp-content/uploads/2025/06/Etc_GXR-ESECS_7_1.jpg",
          },
          {
            title: "WBS-E (Floor-Wall Mounted)",
            image: "/wp-content/uploads/2025/06/Etc_GXR-ESECS_7_2.jpg",
          },
          {
            title: "WBS-E (Floor Base)",
            image: "/wp-content/uploads/2025/06/Etc_GXR-ESECS_7_3.jpg",
          },
          {
            title: "WBS (Wall Bucky Stand)",
            image: "/wp-content/uploads/2025/06/Etc_GXR-ESECS_7_4.jpg",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Tube Stand Options",
        subheading:
          "Flexible tube stand options including TS-FT4 and TS-FT6 for compact setups, plus an Extended Floor Rail option for greater positioning versatility.",
        columns: 3,
        background: "surface",
        items: [
          {
            title: "TS-FT4",
            image: "/wp-content/uploads/2025/04/Etc_GXR-ESECS_8_1.jpg",
          },
          {
            title: "TS-FT6",
            image: "/wp-content/uploads/2025/04/Etc_GXR-ESECS_8_2.jpg",
          },
          {
            title: "Extended Floor Rail",
            image: "/wp-content/uploads/2025/04/Etc_GXR-ESECS_8_3.jpg",
          },
        ],
      },
      {
        type: "media-row",
        heading: "Table Options",
        description:
          "Flexible table options include Acrylic Tabletops with Side Covers and height-adjustable configurations. The PBT-E Laminate Tabletop provides height options of 550mm, 660mm, and 700mm, while the PBT-E Acrylic Tabletop is available at a fixed height of 552mm.",
        image: "/wp-content/uploads/2025/04/Etc_GXR-ESECS_9.jpg",
        imagePosition: "left",
        background: "white",
      },
      {
        type: "options-list",
        heading: "Other Options",
        description:
          "GXR-ES/ECS Series options improve both efficiency and diagnostic imaging versatility.",
        background: "soft",
        items: [
          "AEC ion chamber for table & WBS",
          "DAP (Dose Area Product) meter",
          "Console Stand",
          "Chest Handgrip",
          "Overhead Handgrip",
          "Lateral cassette holder for the table",
          "Handgrip for table",
          "Patient compression belt for table",
          "Protective apron/thyroid/goggle/gloves, and gonad protector",
        ],
      },
    ],
    relatedSlugs: ["gxr-es-ecs-plus-series", "gxr-s-series", "gxr-sd-series"],
  },

  diamond: {
    slug: "diamond",
    metaTitle: "DIAMOND - DRGEM",
    metaDescription:
      "DIAMOND is a fully automatic all-in-one U-arm digital radiography solution with auto-positioning and advanced image processing.",
    breadcrumbCategory: {
      label: "Stationary Systems",
      href: "/stationary-system",
    },
    name: "DIAMOND",
    logoImage: "/wp-content/uploads/2025/04/Logo_DIAMOND.png",
    categoryLabel: "All-In-One Digital X-ray System",
    tagline: "Fully Automatic Operation",
    heroSummary:
      "DIAMOND is a fully automatic digital X-ray solution with auto-positioning and advanced image processing.",
    heroImage: "/wp-content/uploads/2026/07/Main_DIAMOND-1.png",
    overviewImage: "/wp-content/uploads/2025/04/Sub_DIAMOND-1.png",
    overviewHeading: "Automated Precision in X-ray Imaging",
    overviewParagraphs: [
      "With a wide selection of anatomical studies on the imaging software, DIAMOND automatically sets pre-programmed parameters of the X-ray generator, adjusting the position of the motorized radiographic stand, X-ray collimation, and post-processing of the selected studies to enhance user efficiency and performance.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Key Features",
        columns: 4,
        background: "white",
        items: [
          {
            title: "Automatic Collimation",
            description:
              "Provides motorized control of the X-ray field size, automatically adjusting to correspond with different Source-to-Image Distances (SIDs), with an adjustable lamp timer.",
            image: "/wp-content/uploads/2025/05/KeyFeatures_DIAMOND_1.jpg",
          },
          {
            title: "Automatic Positioning",
            description:
              "Includes motorized U-arm movements and pre-programmed positions that can be easily customized by the operator for consistent, fast imaging procedures.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_DIAMOND_2.jpg",
          },
          {
            title: "Automatic Stitching",
            description:
              "Uses source tilting to seamlessly combine multiple images into a single composite full-spine or long-bone diagnostic view.",
            image: "/wp-content/uploads/2026/07/KeyFeatures_DIAMOND_3.jpg",
          },
          {
            title: "Outstanding Image Quality",
            description:
              "High-resolution digital flat-panel acquisition paired with RADMAX processing delivers sharp contrast and diagnostic clarity at optimized dose.",
            image: "/wp-content/uploads/2025/05/KeyFeatures_DIAMOND_4.png",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "Fully Automatic Operation",
        image: "/wp-content/uploads/2025/04/Point_DIAMOND.png",
      },
      {
        type: "media-row",
        heading: "Automatic Stitching",
        description:
          "Automatic Stitching in the DIAMOND system uses source tilting to seamlessly combine multiple images into one long composite image. This advanced feature simplifies the process of capturing full-spine or long-bone views, enhancing workflow efficiency and ensuring high-quality, consistent imaging results.",
        image: "/wp-content/uploads/2026/07/Etc_DIAMOND_1.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "media-row",
        heading: "DIAMOND Positioning Guide",
        description:
          "DIAMOND’s U-arm rotation ranges from +120° to +30° with SID movements from 100cm to 180cm. The mobile patient table can also be used to take patient images in a variety of positions, for a total of over 15 different positions. With effortless, fully-motorized positioning using the user-friendly touch console or remote control, DIAMOND is a truly versatile digital system.",
        image: "/wp-content/uploads/2025/04/Sub_DIAMOND-1.png",
        imagePosition: "left",
        background: "surface",
        ctaLabel: "Request DIAMOND Specification",
        ctaHref: "/request-a-quote",
      },
    ],
    relatedSlugs: ["auto-positioning-system", "gxr-sd-series", "gxr-s-series"],
  },

  ds20: {
    slug: "ds20",
    metaTitle: "DS20 - DRGEM",
    metaDescription:
      "DS20 is a compact ultrasound system designed for flexibility and everyday clinical use with M-Tuning, Auto IMT, Auto Trace, μ-Scan, and Vis-Needle.",
    breadcrumbCategory: {
      label: "Ultrasound Systems",
      href: "/ultrasound-system",
    },
    name: "DS20",
    logoImage: "/wp-content/uploads/2026/03/Logo_DS20.png",
    categoryLabel: "Ultrasound",
    tagline: "Compact Size, Clear Clinical Vision",
    heroSummary:
      "DS20 is a compact ultrasound system designed for flexibility and everyday clinical use. With reliable image quality and a user-friendly interface, it supports efficient workflow across a wide range of clinical environments.",
    heroImage: "/wp-content/uploads/2026/08/Main_DS20.png",
    overviewImage: "/wp-content/uploads/2026/03/Sub_DS20-1.png",
    overviewHeading: "Confident Diagnosis in General Imaging",
    overviewParagraphs: [
      "DS20 is a preferred compact ultrasound platform for today’s general imaging challenges. It delivers advanced solutions across a wide range of clinical applications, providing excellent image quality for both routine examinations and detailed evaluations in daily practice.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Confidence in Every Scan",
        columns: 3,
        background: "white",
        items: [
          {
            title: "M-Tuning",
            description:
              "One-touch automatic optimization that simultaneously enhances B-mode, Color Flow, and PW Doppler images for consistent, high-quality results.",
            image: "/wp-content/uploads/2026/03/Etc_DS20_1_1.jpg",
          },
          {
            title: "Auto IMT",
            description:
              "Automatically calculates intima-media thickness for fast, consistent vascular assessment.",
            image: "/wp-content/uploads/2026/03/Etc_DS20_1_2-1.jpg",
          },
          {
            title: "Auto Trace",
            description:
              "Automatically traces Doppler waveforms to enable fast and accurate hemodynamic measurements.",
            image: "/wp-content/uploads/2026/03/Etc_DS20_1_3.jpg",
          },
          {
            title: "μ–Scan",
            description:
              "Advanced imaging filtering technology that reduces noise and artifacts for clearer, more detailed images.",
            image: "/wp-content/uploads/2026/03/Etc_DS20_1_4.jpg",
          },
          {
            title: "Vis-Needle",
            description:
              "Enhances needle visibility in real time to clearly identify needle position during interventional procedures.",
            image: "/wp-content/uploads/2026/03/Etc_DS20_1_5.jpg",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "Compact Size, Clear Clinical Vision",
        subheading:
          "Convenient & Smooth Workflow — Designed with a space-efficient 15-inch monitor, DS20 fits perfectly in outpatient clinics and examination rooms.",
        image: "/wp-content/uploads/2026/03/Point_DS20-1.png",
      },
      {
        type: "media-row",
        heading: "Panoramic Imaging",
        description:
          "Allows continuous scanning across large anatomical areas to create a single panoramic image, enabling visualization beyond a single frame and supporting vascular and musculoskeletal evaluation.",
        image: "/wp-content/uploads/2026/03/Etc_DS20_2_1-1.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "media-row",
        heading: "High-Quality Imaging Across Applications",
        description:
          "Provides reliable diagnostic imaging across a wide range of clinical fields including abdomen, cardiology, thyroid, vascular, breast, and musculoskeletal examinations.",
        image: "/wp-content/uploads/2026/03/Etc_DS20_2_2-1.jpg",
        imagePosition: "left",
        background: "surface",
      },
      {
        type: "media-row",
        heading: "Advanced Data Management",
        description:
          "Supports DICOM 3.0 connectivity for seamless integration with PACS systems. Various storage options including USB, HDD, and DVD allow convenient data storage, reporting, and patient data management.",
        image: "/wp-content/uploads/2026/03/Etc_DS20_2_3-1.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "feature-grid",
        heading: "Probe Guide",
        columns: 4,
        background: "soft",
        items: [
          {
            title: "Convex Probe",
            image: "/wp-content/uploads/2026/05/Etc_DS20_3_1.jpg",
          },
          {
            title: "Linear Probe",
            image: "/wp-content/uploads/2026/08/Etc_DS20_3_2.jpg",
          },
          {
            title: "Hockey Stick",
            image: "/wp-content/uploads/2026/03/Etc_DS20_2_3.jpg",
          },
          {
            title: "Sector Probe",
            image: "/wp-content/uploads/2026/03/Etc_DS20_2_4.jpg",
          },
        ],
      },
    ],
    relatedSlugs: ["ds30", "software-gempacs"],
  },

  ds30: {
    slug: "ds30",
    metaTitle: "DS30 - DRGEM",
    metaDescription:
      "DS30 enhances diagnosis with strong image quality and intuitive usability, smart OB/general/MSK automation, and comprehensive probes.",
    breadcrumbCategory: {
      label: "Ultrasound Systems",
      href: "/ultrasound-system",
    },
    name: "DS30",
    logoImage: "/wp-content/uploads/2026/03/Logo_DS30.png",
    categoryLabel: "Ultrasound",
    tagline: "Streamlined Care, Confident Diagnosis",
    heroSummary:
      "DS30 is a premium ultrasound system designed to support confident diagnosis and efficient workflow. With strong image quality and intuitive usability, it helps meet the needs of diverse clinical environments.",
    heroImage: "/wp-content/uploads/2026/07/Main_DS30-2.png",
    overviewImage: "/wp-content/uploads/2026/07/Sub_DS30.png",
    overviewHeading: "Smart Examination Powered by Advanced Imaging",
    overviewParagraphs: [
      "Equipped with smart measurement tools and optimized transducers, DS30 ensures efficiency, accuracy, and consistency for every clinical decision.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Advanced Imaging Technologies",
        columns: 4,
        background: "white",
        items: [
          {
            title: "μ–Scan",
            description:
              "Greatly improves the visibility of organs and lesions by suppressing speckle artifacts while maintaining real tissue architecture.",
            image: "/wp-content/uploads/2026/03/KeyFeatures_DS30_1.jpg",
          },
          {
            title: "SR Flow",
            description:
              "Improves the capability of detecting low-velocity flow signals, presenting real hemodynamic information with high spatial resolution.",
            image: "/wp-content/uploads/2026/03/KeyFeatures_DS30_2.jpg",
          },
          {
            title: "Wide Scan",
            description:
              "Enlarges the ultrasound image when performing a real-time scan with linear or convex probes, providing a complete view of large lesions or anatomic structures.",
            image: "/wp-content/uploads/2026/03/KeyFeatures_DS30_3.jpg",
          },
          {
            title: "Real-time Color Panoramic",
            description:
              "Provides real-time panoramic imaging of long vascular segments for clear visualization of flow continuity. B-mode and color Doppler are displayed together.",
            image: "/wp-content/uploads/2026/03/KeyFeatures_DS30_4.jpg",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "Streamlined Care, Confident Diagnosis",
        subheading: "User-Centric Design",
        image: "/wp-content/uploads/2026/07/Point_DS30-1.png",
      },
      {
        type: "media-row",
        heading: "One-button Optimization",
        description:
          "“Auto” works as a shortcut key that helps to adjust important imaging parameters and optimize image display automatically (B / CFM / PW mode).",
        image: "/wp-content/uploads/2026/03/Etc_DS30_1_1.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "media-row",
        heading: "Sono Assistant",
        description:
          "Customizable scan protocols automatically transition imaging modes and on-screen elements based on the examination sequence, reducing manual steps and improving workflow efficiency.",
        image: "/wp-content/uploads/2026/03/Etc_DS30_1_2.jpg",
        imagePosition: "left",
        background: "surface",
      },
      {
        type: "media-row",
        heading: "Sono-Help",
        description:
          "Provides real-time scan guidance by displaying probe position, anatomical references, and live ultrasound images simultaneously.",
        image: "/wp-content/uploads/2026/03/Etc_DS30_1_3.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "specialty-showcase",
        sections: [
          {
            title: "Women’s Health & Obstetrics",
            description:
              "Designed for obstetric and gynecological examinations, our systems deliver clear images and efficient workflows, ensuring dependable results for clinical practice.",
            bannerImage: "/wp-content/uploads/2026/07/Etc_DS30_5_1-2.jpg",
            cards: [
              {
                title: "S-Fetus",
                description:
                  "Powered by deep learning, S-Fetus automates standard plane acquisition to provide accurate fetal biometry results with a single click.",
                image: "/wp-content/uploads/2026/06/Etc_DS30_5_2.jpg",
              },
              {
                title: "Auto OB",
                description:
                  "Minimize keystrokes while achieving precise, automated measurements for common fetal biometry.",
                image: "/wp-content/uploads/2026/06/Etc_DS30_5_3.jpg",
              },
              {
                title: "Auto NT",
                description:
                  "Auto NT delivers precise nuchal translucency calculations automatically, ensuring superior accuracy and speed over manual methods.",
                image: "/wp-content/uploads/2026/06/Etc_DS30_5_4.jpg",
              },
            ],
          },
          {
            title: "General Imaging & Internal Medicine",
            description:
              "Designed for general imaging and internal medicine, DS30 supports accurate and efficient ultrasound examinations across abdominal, vascular, urologic, and cardiac applications.",
            bannerImage: "/wp-content/uploads/2026/07/Etc_DS30_2_1-2.jpg",
            cards: [
              {
                title: "Auto Bladder",
                description:
                  "One-key tracing and volume measurement provides accurate results efficiently, independent of bladder shape and size.",
                image: "/wp-content/uploads/2026/03/Etc_DS30_2_2.jpg",
              },
              {
                title: "Auto IMT",
                description:
                  "Automatically measures carotid intima-media thickness for fast cardiovascular risk assessment and high diagnostic efficiency.",
                image: "/wp-content/uploads/2026/03/Etc_DS30_2_3.jpg",
              },
              {
                title: "Auto EF",
                description:
                  "Recognizes myocardial intima during diastolic and systolic periods to calculate the ejection fraction automatically.",
                image: "/wp-content/uploads/2026/03/Etc_DS30_2_4.jpg",
              },
            ],
          },
          {
            title: "Musculoskeletal & Orthopedics",
            description:
              "Designed for orthopedics, DS30 supports accurate MSK evaluation and ultrasound-guided procedures for the shoulder, knee, wrist, ankle, and elbow.",
            bannerImage: "/wp-content/uploads/2026/07/Etc_DS30_3_1-2.jpg",
            cards: [
              {
                title: "One-button Optimization",
                description:
                  "“Auto” works as a shortcut key that helps adjust imaging parameters and optimize image display automatically (B / CFM / PW mode).",
                image: "/wp-content/uploads/2026/03/Etc_DS30_3_2.jpg",
              },
              {
                title: "Vis-Needle",
                description:
                  "Enhances needle visualization during guided musculoskeletal injections and interventional procedures.",
                image: "/wp-content/uploads/2026/03/Etc_DS30_3_3.jpg",
              },
              {
                title: "Sono-Help",
                description:
                  "Provides comprehensive MSK scan guidance across multiple joints and anatomical regions.",
                image: "/wp-content/uploads/2026/03/Etc_DS30_3_4.jpg",
              },
            ],
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Probe Guide",
        columns: 3,
        background: "white",
        items: [
          {
            title: "Convex Probe",
            image: "/wp-content/uploads/2026/06/Etc_DS30_4_1-1.jpg",
          },
          {
            title: "Linear Probe",
            image: "/wp-content/uploads/2026/06/Etc_DS30_4_2-1.jpg",
          },
          {
            title: "Sector Probe",
            image: "/wp-content/uploads/2026/06/Etc_DS30_4_3.jpg",
          },
          {
            title: "3D/4D Probe",
            image: "/wp-content/uploads/2026/06/Etc_DS30_4_4-1.jpg",
          },
          {
            title: "Endocavity Probe",
            image: "/wp-content/uploads/2026/06/Etc_DS30_4_5-1.jpg",
          },
        ],
      },
    ],
    relatedSlugs: ["ds20", "software-gempacs"],
  },

  "dr-upgrade-acquidr": {
    slug: "dr-upgrade-acquidr",
    metaTitle: "DR Upgrade: AcquiDR - DRGEM",
    metaDescription:
      "AcquiDR delivers accurate diagnostic images through flat panel detectors and RADMAX software for seamless DR upgrades.",
    breadcrumbCategory: { label: "All Products", href: "/products" },
    name: "AcquiDR",
    categoryLabel: "Digital Imaging System",
    tagline: "Discover Your Perfect Match",
    heroSummary:
      "AcquiDR, a digital imaging system, delivers accurate diagnostic images through the flat panel detector and imaging workstation, powered by the RADMAX software.",
    heroImage: "/wp-content/uploads/2026/08/Main_AcquiDR.png",
    overviewImage: "/wp-content/uploads/2026/08/Sub_AcquiDR.png",
    overviewHeading: "Comprehensive Solutions for Your Needs",
    overviewParagraphs: [
      "The digital FPD (Flat Panel Detector) and full-featured imaging software with excellent digital image processing will satisfy all your needs in the diagnostic digital X-ray field.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Key Features",
        columns: 2,
        background: "white",
        items: [
          {
            title: "Cost-effective Digital Imaging Solution",
            description:
              "AcquiDR provides a cost-effective digital imaging solution with a lightweight, durable design featuring IP56 protection and a shock sensor for event logging. Its 100 µm pixel pitch and excellent DQE ensure outstanding image quality for accurate diagnostics.",
            image: "/wp-content/uploads/2026/04/KeyFeatures_AcquiDR_1.jpg",
          },
          {
            title: "Designed For Reliability",
            description:
              "AcquiDR is built for reliability with industry-leading IP68 ingress protection and a durable polycarbonate housing. It features inductive charging, hot-swappable batteries, and short cycle times for efficient patient throughput. Integrated shock sensors and a gyro ensure stability and performance in demanding environments.",
            image: "/wp-content/uploads/2026/04/KeyFeatures_AcquiDR_3.jpg",
          },
        ],
      },
      {
        type: "detector-comparison",
        heading: "Discover Your Perfect Match",
        subheading:
          "Compare DRGEM flat-panel detector options engineered for effortless analog-to-digital retrofit or heavy-duty clinical reliability.",
        cards: [
          {
            title: "Most Affordable Ways to Digital Imaging System",
            image: "/wp-content/uploads/2026/08/Detector_Mano2-1024x493.png",
            bullets: [
              "Shock sensor with timestamped event logs for accidental drops",
              "Lightweight design with IP56 protection",
              "Best-in-class pixel pitch and high DQE for optimized image quality",
            ],
          },
          {
            title: "Designed For Reliability",
            image: "/wp-content/uploads/2026/08/Detector_Varex-1024x493.png",
            bullets: [
              "IP68-rated for industry-leading ingress protection",
              "Rugged polycarbonate housing for enhanced reliability",
              "Inductive charging, battery hot-swap, short cycle time for fast workflow",
              "Integrated shock sensor and gyro",
            ],
          },
        ],
      },
      {
        type: "media-row",
        heading: "RADMAX (Digital Imaging Software)",
        description:
          "With an intuitive interface, RADMAX simplifies workflows by minimizing exam steps and providing high-resolution images with a full suite of diagnostic tools.",
        image: "/wp-content/uploads/2025/04/Etc_AcquiDR_5_1.jpg",
        imagePosition: "right",
        background: "white",
        ctaLabel: "Explore RADMAX Software",
        ctaHref: "/software-radmax",
      },
      {
        type: "feature-grid",
        heading: "RADMAX Advanced Imaging Capabilities",
        columns: 3,
        background: "surface",
        items: [
          {
            title: "9 Image Presets",
            description:
              "Nine tuned presets generated from a single exposure to suit radiologist reading preferences immediately.",
            image: "/wp-content/uploads/2025/12/Etc_AcquiDR_5_2.jpg",
          },
          {
            title: "AI Diagnostic Assistance",
            description:
              "Embedded AI screening highlights suspected findings to help prioritize review and bolster diagnostic confidence.",
            image: "/wp-content/uploads/2025/12/Etc_AcquiDR_5_3.jpg",
          },
          {
            title: "Grid Line Suppression",
            description:
              "Automatically removes stationary grid lines for clean, artifact-free clinical visualization.",
            image: "/wp-content/uploads/2025/12/Etc_AcquiDR_5_4.jpg",
          },
          {
            title: "Bone Suppression",
            description:
              "Suppresses rib and clavicle overlay in chest radiography to enhance soft-tissue inspection.",
            image: "/wp-content/uploads/2025/12/Etc_AcquiDR_5_5.jpg",
          },
          {
            title: "Scatter Reduction",
            description:
              "Software scatter correction sharpens contrast and diagnostic detail without physical grid constraints.",
            image: "/wp-content/uploads/2025/12/Etc_AcquiDR_5_6.jpg",
          },
        ],
      },
      {
        type: "media-row",
        heading: "Fully Optimized DR System Integration",
        description:
          "AcquiDR seamlessly integrates DRGEM’s products into a fully optimized DR system. Utilizing RADMAX software to control the X-ray generator, it eliminates the need for a membrane console. Additionally, it generates complete DICOM files by embedding X-ray exposure parameters (kV, mAs) in the DICOM header, streamlining workflows and enhancing efficiency.",
        image: "/wp-content/uploads/2025/12/Etc_AcquiDR_6-1.jpg",
        imagePosition: "left",
        background: "white",
      },
    ],
    relatedSlugs: ["software-radmax", "software-gempacs", "gxr-sd-series"],
  },

  "software-radmax": {
    slug: "software-radmax",
    metaTitle: "Software: RADMAX - DRGEM",
    metaDescription:
      "Developed by DRGEM, RADMAX provides top imaging quality at reduced doses with touch-friendly UI, AI diagnostics, and retrofit compatibility.",
    breadcrumbCategory: { label: "All Products", href: "/products" },
    name: "RADMAX",
    categoryLabel: "Digital Imaging Software",
    tagline: "Smart Diagnostics at Your Fingertips",
    heroSummary:
      "Developed by DRGEM, RADMAX provides top imaging quality at reduced doses, offering retrofit compatibility with a variety of X-ray systems.",
    heroImage: "/wp-content/uploads/2025/06/Main_RADMAX-2.png",
    overviewImage: "/wp-content/uploads/2025/04/Sub_RADMAX-1.png",
    overviewHeading: "Digital Imaging Software",
    overviewParagraphs: [
      "With an intuitive interface, RADMAX simplifies workflows by minimizing exam steps and providing high-resolution images with a full suite of diagnostic tools.",
    ],
    sections: [
      {
        type: "media-row",
        heading: "Innovative and Adaptive Digital Imaging Software",
        description:
          "RADMAX offers unmatched flexibility and adaptability, powered by in-house development. Its intuitive, touch-friendly interface streamlines workflows and enhances usability. The software features embedded AI diagnosis, significantly reducing radiologist reading time and improving diagnostic confidence. With compatibility across third-party systems and self-diagnosis capabilities, RADMAX ensures seamless integration and reliable performance in any clinical setting.",
        image: "/wp-content/uploads/2025/04/Etc_RADMAX_1.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "spotlight",
        heading: "Smart Diagnostics at Your Fingertips",
      },
      {
        type: "media-row",
        heading: "Intuitive Touch-Friendly Interface",
        description:
          "RADMAX offers a seamless touch-enabled UI/UX with optimized screen layouts, maximizing the imaging viewer area and enhancing workflow efficiency for effortless navigation.",
        image: "/wp-content/uploads/2025/04/Etc_RADMAX_2.jpg",
        imagePosition: "left",
        background: "white",
      },
      {
        type: "comparison-gallery",
        heading: "Grid Line Suppression for Enhanced Clarity",
        description:
          "RADMAX minimizes or eliminates grid lines in X-ray images, enhancing overall clarity and sharpness. This advanced feature improves diagnostic accuracy by delivering high-quality, unobstructed imaging for precise evaluations.",
        background: "surface",
        groups: [
          {
            title: "Grid Line Suppression",
            description:
              "Before and after comparison demonstrating clean removal of stationary grid artifacts.",
            images: [
              "/wp-content/uploads/2025/05/Etc_RADMAX_3_1.jpg",
              "/wp-content/uploads/2025/05/Etc_RADMAX_3_2-1.jpg",
            ],
            labels: ["Original Grid Artifact", "With Grid Line Suppression"],
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Enhanced Convenience",
        columns: 4,
        background: "white",
        items: [
          {
            title: "Positioning Guide for Accurate Imaging",
            description:
              "The positioning guide assists operators in aligning patients and the X-ray system with precision, ensuring optimal imaging results. By minimizing retakes and reducing patient radiation exposure, it enhances workflow efficiency and patient safety.",
            image: "/wp-content/uploads/2025/04/Etc_RADMAX_4.jpg",
          },
          {
            title: "Patient Movement Detection",
            description:
              "RADMAX includes patient movement detection that alerts operators before X-ray exposure. This feature prevents retakes and ensures the acquisition of high-quality images, enhancing workflow efficiency and diagnostic precision.",
            image: "/wp-content/uploads/2025/04/Etc_RADMAX_6.jpg",
          },
          {
            title: "Live Streaming for Enhanced Accuracy",
            description:
              "RADMAX supports real-time live streaming via an optional camera, allowing operators to monitor patient status in real time. This feature provides immediate feedback, optimizing the imaging process, improving diagnostic accuracy, and reducing the need for retakes.",
            image: "/wp-content/uploads/2025/04/Etc_RADMAX_5.jpg",
          },
          {
            title: "Virtual AEC Field Alignment",
            description:
              "RADMAX enables precise alignment of the AEC (Automatic Exposure Control) field with the patient’s body during positioning. This feature ensures accurate exposure, optimizing image quality and improving diagnostic outcomes.",
            image: "/wp-content/uploads/2025/04/Etc_RADMAX_7.jpg",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Advanced Diagnostic Tools",
        columns: 2,
        background: "surface",
        items: [
          {
            title: "AI-Based Diagnostic Assistance",
            description:
              "RADMAX integrates AI-based diagnostic assistance to enable precise and immediate detection of suspected abnormalities. This advanced feature enhances diagnostic accuracy and supports faster decision-making in clinical workflows.",
            image: "/wp-content/uploads/2025/04/Etc_RADMAX_8.jpg",
          },
          {
            title: "Image Stitching for Comprehensive Visualization",
            description:
              "The image stitching feature merges up to five images into a single seamless view, enabling comprehensive visualization and supporting accurate diagnostic evaluations.",
            image: "/wp-content/uploads/2025/06/Etc_RADMAX_5_4.jpg",
          },
        ],
      },
      {
        type: "comparison-gallery",
        heading: "Scatter Reduction & Bone Suppression",
        description:
          "Compare advanced software processing modules built directly into RADMAX.",
        background: "white",
        groups: [
          {
            title: "Scatter Reduction for Clearer Imaging",
            description:
              "The scatter reduction feature uses a software-generated grid to minimize image noise and enhance contrast, improving diagnostic image clarity without the need for physical grids.",
            images: [
              "/wp-content/uploads/2025/05/Etc_RADMAX_5_3_1.jpg",
              "/wp-content/uploads/2025/05/Etc_RADMAX_5_3_2.jpg",
            ],
            labels: ["Standard Acquisition", "With Scatter Reduction"],
          },
          {
            title: "Bone Suppression for Enhanced Clarity",
            description:
              "The bone suppression feature improves the visibility of soft tissues by reducing the prominence of bones in X-ray images. This enhances image clarity and aids in more accurate diagnoses.",
            images: [
              "/wp-content/uploads/2025/05/Etc_RADMAX_5_2_1.jpg",
              "/wp-content/uploads/2025/05/Etc_RADMAX_5_2_2.jpg",
            ],
            labels: ["Standard Chest X-ray", "With Bone Suppression"],
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Administrative Tools",
        columns: 3,
        background: "soft",
        items: [
          {
            title: "Exposure Index",
            description:
              "Monitors Exposure Index (EI) and Deviation Index (DI) to ensure optimal radiation exposure for high-quality images and enhanced patient safety.",
            image: "/wp-content/uploads/2025/04/Etc_RADMAX_12.jpg",
          },
          {
            title: "Radiation Dose Structured Reports (RDSR)",
            description:
              "Generates structured reports on patient radiation exposure to support dose management and enhance patient safety.",
            image: "/wp-content/uploads/2025/06/Etc_RADMAX_6_4.jpg",
          },
          {
            title: "Reject Analysis",
            description:
              "Analyzes rejected images to identify patterns and reduce imaging errors, helping to improve workflow efficiency and minimize waste.",
            image: "/wp-content/uploads/2025/04/Etc_RADMAX_13.jpg",
          },
          {
            title: "DICOM Transport Layer Security (TLS)",
            description:
              "Secures the transfer of sensitive imaging data across networks, ensuring confidentiality and compliance with industry standards.",
            image: "/wp-content/uploads/2025/04/Etc_RADMAX_16.jpg",
          },
          {
            title: "Audit Trail",
            description:
              "Tracks all system activities to provide detailed logs, ensuring accountability and maintaining compliance with clinical and regulatory standards.",
            image: "/wp-content/uploads/2025/04/Etc_RADMAX_14.jpg",
          },
        ],
      },
    ],
    relatedSlugs: ["dr-upgrade-acquidr", "software-gempacs", "software-radtrainer"],
  },

  "software-gempacs": {
    slug: "software-gempacs",
    metaTitle: "Software: GEMPACS - DRGEM",
    metaDescription:
      "GEMPACS is a practical, budget-friendly PACS designed for efficient and reliable multi-modality medical image management.",
    breadcrumbCategory: { label: "All Products", href: "/products" },
    name: "GEMPACS",
    categoryLabel: "PACS Software",
    tagline: "A Practical PACS for Essential Medical Imaging Needs",
    heroSummary:
      "GEMPACS is the ideal choice for healthcare providers who need a simple, effective, and budget-friendly PACS.",
    heroImage: "/wp-content/uploads/2025/11/Main_GEMPACS.png",
    overviewImage: "/wp-content/uploads/2025/11/Sub_GEMPACS.png",
    overviewHeading: "Efficient and Reliable Medical Image Management",
    overviewParagraphs: [
      "GEMPACS is a streamlined PACS (Picture Archiving and Communication System) designed for efficient and reliable medical imaging management. Focused on core functionalities, GEMPACS offers a simple, cost-effective solution without unnecessary complexity.",
      "It is ideal for clinics, hospitals, and imaging centers that require a dependable and easy-to-use PACS for storing, retrieving, and viewing medical images.",
    ],
    sections: [
      {
        type: "media-row",
        heading: "Experience Advanced Imaging with GEMPACS & RADMAX Software",
        description:
          "GEMPACS is a streamlined digital imaging solution, perfectly integrated with DRGEM’s RADMAX software. This setup offers flexibility, whether on a single workstation for compact areas or a dedicated server for extensive operational demands, ensuring an efficient and intuitive imaging management system suitable for any medical environment.",
        image: "/wp-content/uploads/2025/11/Etc_GEMPACS_1.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "spotlight",
        heading: "A Practical PACS for Essential Medical Imaging Needs",
      },
      {
        type: "media-row",
        heading: "GEMPACS Configuration",
        description:
          "GEMPACS configuration effectively integrates with a range of imaging modalities, including X-ray, MRI, CT, and Ultrasound. This versatile setup operates seamlessly across both dedicated workstations and robust servers, ensuring efficient data management and accessibility for multiple users via GEMPACS viewers.",
        image: "/wp-content/uploads/2025/11/Etc_GEMPACS_3.jpg",
        imagePosition: "left",
        background: "white",
      },
      {
        type: "feature-grid",
        heading: "Image Display",
        columns: 4,
        background: "surface",
        items: [
          {
            title: "User-Friendly Interface",
            description:
              "Intuitive design ensures ease of use, even for first-time users.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_4_1.jpg",
          },
          {
            title: "Flexible Layout Options",
            description:
              "Customize display configurations to view one or multiple images simultaneously.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_4_3.jpg",
          },
          {
            title: "Multi-Modality Support",
            description:
              "Seamlessly view CT, MR, US, CR, DX, and other medical imaging types.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_4_2.jpg",
          },
          {
            title: "Multi-Frame Support",
            description:
              "View a series of images as a continuous video for smooth and intuitive playback.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_4_4.jpg",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Worklist Display & Reporting",
        columns: 2,
        background: "white",
        items: [
          {
            title: "Streamlined Worklist",
            description:
              "Easily manage patient studies with a streamlined interface designed for fast, efficient workflow.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_5_1.jpg",
          },
          {
            title: "Reporting Tools",
            description: "Generate reports quickly and accurately.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_5_2.jpg",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Image Manipulation",
        columns: 3,
        background: "soft",
        items: [
          {
            title: "Intuitive Measurement Tools",
            description:
              "Quickly measure size, angle, or distance using built-in tools designed for precision and ease of use.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_6_1.jpg",
          },
          {
            title: "Advanced Image Functions",
            description:
              "Perform image stitching and crop specific regions as needed.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_6_2.jpg",
          },
          {
            title: "Annotation",
            description:
              "Draw custom lines and shapes freely for annotations and visual markers.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_6_3.jpg",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Flexible View Modes for Optimized Image Review",
        subheading:
          "GEMPACS offers three intuitive view modes to enhance diagnostic efficiency and user preference:",
        columns: 3,
        background: "white",
        items: [
          {
            title: "Exam View",
            description:
              "Displays the entire examination in a layout optimized for comprehensive review.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_7_1.jpg",
          },
          {
            title: "Stack View",
            description:
              "Organizes images by series, enabling focused analysis of each anatomical set.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_7_2.jpg",
          },
          {
            title: "Series View",
            description:
              "Arranges all images horizontally by series for streamlined comparison and interpretation.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_7_3.jpg",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "Useful Tools for Confident Diagnosis",
        columns: 4,
        background: "surface",
        items: [
          {
            title: "Hounsfield Unit (HU) Display",
            description:
              "Instantly shows the HU value of a selected point in CT scans, supporting precise tissue characterization.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_8_1.jpg",
          },
          {
            title: "US Multi-Frame Playback",
            description:
              "Enables uninterrupted and fluid review of ultrasound sequences with multiple frames.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_8_2.jpg",
          },
          {
            title: "Cobb’s Angle Measurement",
            description:
              "Automatically calculate spinal curvature for scoliosis assessment.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_8_3.jpg",
          },
          {
            title: "Inverse",
            description:
              "Instantly invert black and white areas to improve contrast and enhance diagnostic clarity.",
            image: "/wp-content/uploads/2025/11/Etc_GEMPACS_8_4.jpg",
          },
        ],
      },
      {
        type: "media-row",
        heading: "Chest X-ray Workflow",
        description:
          "Streamlined end-to-end chest radiography viewing, annotation, side-by-side comparison, and structured reporting built directly into GEMPACS.",
        image: "/wp-content/uploads/2025/11/Etc_GEMPACS_9.jpg",
        imagePosition: "right",
        background: "white",
      },
    ],
    relatedSlugs: ["software-radmax", "dr-upgrade-acquidr", "ds30"],
  },

  "software-radtrainer": {
    slug: "software-radtrainer",
    metaTitle: "Software: RadTrainer - DRGEM",
    metaDescription:
      "RadTrainer is a clinical radiography training solution enabling students to master 23 body parts and 337 positions safely without radiation exposure.",
    breadcrumbCategory: { label: "All Products", href: "/products" },
    name: "RadTrainer",
    categoryLabel: "Training Radiographers the Safe Way",
    tagline: "Clinical X-ray Training without Radiation Exposure",
    heroSummary:
      "RadTrainer is a radiography training solution that allows students to learn the full X-ray room workflow safely without X-ray exposure.",
    heroImage: "/wp-content/uploads/2026/07/Main_RadTrainer.png",
    overviewImage: "/wp-content/uploads/2026/07/Sub_RadTrainer.png",
    overviewHeading:
      "A pre-clinical training platform designed for students before real hospital practice",
    overviewParagraphs: [
      "RadTrainer uses real clinical images from general hospitals to provide an immersive training environment in which students can learn to position 23 major body parts accurately, including the chest, abdomen, spine and extremities.",
      "With access to 337 diverse scenarios based on specific patient conditions and diseases, the platform enables unlimited, radiation-free practice on complex cases that are challenging to understand from textbooks alone.",
    ],
    sections: [
      {
        type: "media-row",
        heading: "Providing 23 Body Parts & 337 Positionings",
        description:
          "RadTrainer enables users to master 337 positioning techniques across 23 body parts, precisely reflecting the protocols used in general hospitals.",
        image: "/wp-content/uploads/2026/02/Etc_RadTrainer_1.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "feature-grid",
        heading: "Why RadTrainer is the Professional Choice",
        columns: 4,
        background: "surface",
        items: [
          {
            title: "Efficient X-ray learning with real workflows",
            description:
              "Monitors Exposure Index (EI) and Deviation Index (DI) to ensure optimal radiation exposure for high-quality images and enhanced patient safety.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_2_1-1.jpg",
          },
          {
            title: "Full library of images across all body parts",
            description:
              "Analyzes rejected images to identify patterns and reduce imaging errors, helping to improve workflow efficiency and minimize waste.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_2_2-1.jpg",
          },
          {
            title: "Flexible training in non-hospital environment",
            description:
              "Tracks all system activities to provide detailed logs, ensuring accountability and maintaining compliance with clinical and regulatory standards.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_2_3-1.jpg",
          },
          {
            title: "Safe practice with no X-ray exposure",
            description:
              "Provides hands-on simulation across positioning, exposure parameters, and image evaluation completely free of ionizing radiation.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_2_4-1.jpg",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "Training Radiographers the Safe Way",
      },
      {
        type: "feature-grid",
        heading: "Patient Registration & X-ray Preparation",
        columns: 2,
        background: "white",
        items: [
          {
            title: "Seamless Patient Setup",
            description:
              "Register a new patient or select an existing case directly from the worklist to begin the training workflow smoothly and efficiently.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_3_1.jpg",
          },
          {
            title: "Guided Positioning and Exposure Setup",
            description:
              "RadTrainer supports real clinical preparation by guiding patient positioning and exposure setup. It uses an extensive high-resolution image library covering 23 body parts and 337 positioning scenarios, based on real images used in general hospitals for realistic training and image review.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_3_2.jpg",
          },
        ],
      },
      {
        type: "feature-grid",
        heading: "X-ray Exposure & Image Processing",
        columns: 3,
        background: "surface",
        items: [
          {
            title: "Clinical Exposure Control and Image Review",
            description:
              "Perform X-ray exposure within the simulation environment and immediately review the acquired images.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_4_1.jpg",
          },
          {
            title: "9 Image Presets",
            description:
              "Nine image presets are generated from a single exposure, allowing users to select the most appropriate image without retaking X-rays.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_4_3.jpg",
          },
          {
            title: "Bone Suppression",
            description:
              "Enhances soft tissue visualization for superior chest X-ray training.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_4_5.jpg",
          },
          {
            title: "Image Processing",
            description:
              "Post-digital image optimization that enhances clarity, contrast, and consistency for reliable diagnostic interpretation.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_4_2.jpg",
          },
          {
            title: "Scatter Reduction",
            description:
              "Scatter reduction processing simulates clinical image quality by minimizing scatter effects and enhancing contrast.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_4_4.jpg",
          },
          {
            title: "Image Stitching",
            description:
              "RadTrainer provides a training environment for whole-spine stitching and long-bone stitching.",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_4_6.jpg",
          },
        ],
      },
      {
        type: "media-row",
        heading: "PACS Connectivity",
        description:
          "RadTrainer transmits simulated X-ray images to a PACS, enabling image review, training evaluation, and workflow validation on a single workstation.",
        image: "/wp-content/uploads/2026/02/Etc_RadTrainer_5.png",
        imagePosition: "left",
        background: "white",
      },
      {
        type: "media-row",
        heading: "AI-Based Diagnostic Reference",
        description:
          "RadTrainer includes AI-generated reference images that help trainees learn how AI-based analysis results are presented in clinical environments.",
        image: "/wp-content/uploads/2026/02/Etc_RadTrainer_6.jpg",
        imagePosition: "right",
        background: "soft",
      },
      {
        type: "feature-grid",
        heading: "Configuration Options",
        columns: 3,
        background: "white",
        items: [
          {
            title: "Standalone Software Setup",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_7_1-1.jpg",
            bullets: [
              "Runs directly on a PC or laptop",
              "Ideal for classroom learning and theory-based practice",
              "Full access to positioning guidance, simulated workflow, and image viewing",
              "No additional hardware required",
            ],
          },
          {
            title: "RadTrainer + X-ray Simulator",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_7_2-1.jpg",
            bullets: [
              "Connects RadTrainer to X-ray Simulator",
              "Enables hands-on operation with physical buttons and knobs",
              "Delivers a more real workflow experience",
              "Suitable for skill-based practical training environments",
            ],
          },
          {
            title: "Full DRGEM System Integration",
            image: "/wp-content/uploads/2026/02/Etc_RadTrainer_7_3-1.jpg",
            bullets: [
              "Complete setup with RadTrainer and DRGEM X-ray Systems",
              "True-to-life workflow from positioning to exposure",
              "Ideal for advanced clinical and skill-based training environments",
              "Full control features are available when integrated with our system",
            ],
          },
        ],
      },
    ],
    relatedSlugs: ["software-radmax", "software-gempacs", "dr-upgrade-acquidr"],
  },

  "vet-system-vxr-e-ec": {
    slug: "vet-system-vxr-e-ec",
    metaTitle: "VET System: VXR-E/EC - DRGEM",
    metaDescription:
      "VXR-E/EC is a compact, efficient veterinary X-ray system offering 20–40 kW power, 4-way floating tabletop, VHS and TPLO measurement tools.",
    breadcrumbCategory: { label: "All Products", href: "/products" },
    name: "VXR-E/EC Series",
    categoryLabel: "Veterinary X-ray System",
    tagline: "Compact & Powerful Vet System",
    heroSummary:
      "VXR-E/EC is a compact, efficient veterinary X-ray system offering powerful imaging, advanced diagnostic tools, and user-friendly design for precise and reliable performance.",
    heroImage: "/wp-content/uploads/2025/06/Main_VXR.png",
    overviewImage: "/wp-content/uploads/2025/04/Sub_VXR-1.png",
    overviewHeading:
      "Escalate Your Imaging Experience with Various Measurement Tools",
    overviewParagraphs: [
      "VXR-E/EC is a compact and efficient veterinary X-ray system designed for seamless integration into any clinic. With powerful imaging capabilities, advanced diagnostic tools like VHS and TPLO, and a user-friendly design, it ensures precise and reliable performance while enhancing workflow efficiency and operator comfort.",
    ],
    sections: [
      {
        type: "feature-grid",
        heading: "Key Features",
        columns: 3,
        background: "white",
        items: [
          {
            title: "20 to 40 kW, 250 to 500mA",
            description:
              "VXR-E/EC offers a range of power outputs, from 20 to 40 kW and 250 to 500mA, ensuring optimal performance across diverse veterinary imaging needs. This flexibility allows for precise adjustments, accommodating a wide variety of animal sizes and imaging requirements while maintaining exceptional image quality.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_VXR_1.jpg",
          },
          {
            title: "Space-saving Design",
            description:
              "Designed with compactness in mind, VXR-E/EC features a generator integrated into the table, making it ideal for clinics with limited space. This innovative design maximizes functionality without compromising on performance, ensuring seamless integration into any veterinary practice.",
            image: "/wp-content/uploads/2025/06/KeyFeatures_VXR_2.jpg",
          },
          {
            title: "4-way Floating Tabletop",
            description:
              "The 4-way floating tabletop enhances ease of use and positioning during imaging procedures. Its smooth, multi-directional movement allows veterinarians to effortlessly adjust the table for optimal animal positioning, ensuring accuracy and comfort for both operator and animal.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_VXR_3.jpg",
          },
          {
            title: "Enhanced Usability",
            description:
              "With an intuitive touch screen control console, graphical user APR, and touch-friendly GUI design, VXR-E/EC prioritizes usability. These features simplify workflow, reduce training time, and ensure a smooth imaging process, even for complex veterinary diagnostic tasks.",
            image: "/wp-content/uploads/2025/06/KeyFeatures_VXR_4.jpg",
          },
          {
            title: "Capacitor Powered Generator",
            description:
              "VXR-EC model includes a capacitor-powered generator, offering stable performance in environments with unreliable electricity supply. This technology provides consistent energy output, ensuring dependable operation and high-quality imaging in any setting.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_VXR_5.jpg",
          },
          {
            title: "Various Measurement Tools",
            description:
              "Equipped with specialized tools like the Vertebral Heart Scale (VHS) and Tibial Plateau Angle (TPLO), VXR-E/EC aids veterinarians in diagnosing heart conditions and joint issues. These advanced measurement features provide precision and reliability in orthopedic and cardiac evaluations.",
            image: "/wp-content/uploads/2025/04/KeyFeatures_VXR_6.jpg",
          },
        ],
      },
      {
        type: "spotlight",
        heading: "Compact & Powerful Vet System",
        image: "/wp-content/uploads/2025/06/Point_VXR.png",
      },
      {
        type: "media-row",
        heading: "Powerful DR System with AcquiDR",
        description:
          "VXR-E/EC features a fully integrated DR system with seamless workflow, DICOM 3.0 compatibility, and advanced tools like VHS and Animal Positioning Guide, ensuring precision and efficiency in veterinary diagnostics.",
        image: "/wp-content/uploads/2025/04/Etc_VXR_1.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "media-row",
        heading: "Animal Positioning Guide",
        description:
          "VXR-E/EC includes an Animal Positioning Guide, offering detailed instructions in both graphical and textual formats. This feature serves as a valuable learning tool and reference, helping veterinarians position animals accurately for optimal imaging results and improved diagnostic precision.",
        image: "/wp-content/uploads/2025/04/Etc_VXR_2.jpg",
        imagePosition: "left",
        background: "surface",
      },
      {
        type: "media-row",
        heading: "Intuitive Touch Screen Control Console",
        description:
          "VXR-E/EC features a user-friendly control console with an adjustable angle for easy viewing. Its touch-friendly GUI, simple knob controls for exposure settings, and Graphical User APR streamline workflows, ensuring precision and efficiency in veterinary imaging.",
        image: "/wp-content/uploads/2025/04/Etc_VXR_3.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "media-row",
        heading: "Support Specialized Measurement",
        description:
          "VXR-E/EC supports advanced diagnostic capabilities with specialized measurement tools such as the Vertebral Heart Scale (VHS) for detecting potential heart issues and the Tibial Plateau Angle (TPLO) for evaluating joint conditions.",
        image: "/wp-content/uploads/2025/04/Etc_VXR_4.jpg",
        imagePosition: "left",
        background: "soft",
      },
      {
        type: "media-row",
        heading: "Compact Design for Any Space",
        description:
          "With its generator integrated into the table, VXR-E/EC fits seamlessly into clinics with minimal space, offering efficiency and flexibility without compromising performance.",
        image: "/wp-content/uploads/2025/06/Etc_VXR_5.jpg",
        imagePosition: "right",
        background: "white",
      },
      {
        type: "feature-grid",
        heading: "Options",
        subheading:
          "VXR-E/EC offers customizable options, including multiple tabletop sizes, flexible monitor configurations, an exposure foot switch cover, removable X-ray grid, and casters for mobility.",
        columns: 3,
        background: "surface",
        items: [
          {
            title: "Tabletop Size (WxDxH)",
            image: "/wp-content/uploads/2025/06/Etc_VXR_6_1-1.jpg",
          },
          {
            title: "X-ray Removable Grid",
            image: "/wp-content/uploads/2025/04/Etc_VXR_6_4.jpg",
          },
          {
            title: "Monitor Arm",
            image: "/wp-content/uploads/2025/04/Etc_VXR_6_2.jpg",
          },
          {
            title: "Compression Belt, Urine Trap, Handle",
            image: "/wp-content/uploads/2025/06/Etc_VXR_6_5.jpg",
          },
          {
            title: "Exposure Foot Switch Cover",
            image: "/wp-content/uploads/2025/04/Etc_VXR_6_3.jpg",
          },
          {
            title: "Caster",
            image: "/wp-content/uploads/2025/04/Etc_VXR_6_6.jpg",
          },
        ],
      },
    ],
    relatedSlugs: ["jade", "dr-upgrade-acquidr", "software-radmax"],
  },
};
