export interface NavLinkItem {
  label: string;
  href: string;
  isExternal?: boolean;
  description?: string;
}

export interface NavMenuItem {
  id: string;
  label: string;
  href: string;
  hasMegaMenu?: boolean;
  children?: NavLinkItem[];
}

export interface MegaMenuCard {
  id: string;
  title: string;
  subtitle?: string;
  href: string;
  image: string;
  mobileImage?: string;
  layout: "tall" | "stacked";
  colGroup: 1 | 2 | 3 | 4 | 5;
}

export interface LanguageOption {
  code: string;
  locale: string;
  label: string;
  nativeLabel: string;
  flagCode: string;
  href: string;
  isDefault?: boolean;
}

export type SocialPlatformId =
  | "linkedin"
  | "facebook"
  | "instagram"
  | "x"
  | "youtube";

export interface SocialLink {
  id: SocialPlatformId;
  name: string;
  href: string;
  ariaLabel: string;
}

export interface OfficeLocation {
  label: string;
  address: string;
  postalCode?: string;
  phone?: string;
  fax?: string;
  email?: string;
}

export interface DomesticDistributor {
  label: string;
  companyName: string;
  phone: string;
  email: string;
}

export interface FooterConfig {
  logoPath: string;
  tagline: string;
  menuLinks: NavLinkItem[];
  legalLinks: NavLinkItem[];
  hqAddress: OfficeLocation;
  factoryAddress: OfficeLocation;
  contactPhone: string;
  contactEmail: string;
  domesticDistributor: DomesticDistributor;
  copyright: string;
}

export interface FooterCtaConfig {
  heading: string;
  subtitle: string;
  buttonLabel: string;
  buttonHref: string;
  backgroundImage: string;
}

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ProductFeature {
  title: string;
  description: string;
  image?: string;
}

export interface ProductSummary {
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  tagline: string;
  shortDescription: string;
  image: string;
  href: string;
  isNew?: boolean;
  highlights?: string[];
}

export interface ProductDetail extends ProductSummary {
  heroImage?: string;
  gallery?: string[];
  overview: string;
  features: ProductFeature[];
  specifications: ProductSpecItem[];
  brochureUrl?: string;
  videoUrl?: string;
  certifications?: string[];
  relatedSlugs?: string[];
}

export interface ProductCategory {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  image: string;
  href: string;
  products: ProductSummary[];
}

export interface NewsArticle {
  slug: string;
  title: string;
  date: string;
  publishedAt?: string;
  category: string;
  excerpt: string;
  content?: string[];
  thumbnail: string;
  coverImage?: string;
  href: string;
  tags?: string[];
}

export interface HistoryMilestone {
  year: string;
  title?: string;
  events: string[];
  image?: string;
}

export interface CertificationItem {
  name: string;
  issuer?: string;
  description: string;
  badgeImage?: string;
}

export interface CompanyPageSection {
  id?: string;
  heading: string;
  subheading?: string;
  body: string[];
  image?: string;
  bullets?: string[];
}

export interface CompanyPageData {
  slug: string;
  title: string;
  subtitle?: string;
  heroImage?: string;
  description: string;
  sections: CompanyPageSection[];
  milestones?: HistoryMilestone[];
  certifications?: CertificationItem[];
}

export interface RegionalOffice {
  region: string;
  country: string;
  companyName: string;
  address: string;
  phone?: string;
  email?: string;
  website?: string;
  type: "HQ" | "Factory" | "Subsidiary" | "Support Center" | "Partner";
}

export type InquiryType =
  | "product-quote"
  | "general"
  | "technical-support"
  | "partnership"
  | "catalog";

export interface ContactFormPayload {
  inquiryType: InquiryType;
  name: string;
  company: string;
  country: string;
  email: string;
  phone?: string;
  productInterest?: string;
  message: string;
  agreePrivacy: boolean;
}
