import type { MediaMap } from "@/lib/site-media";

export type MediaItem = {
  title: string;
  src: string;
};

export const companyStats = [
  { value: "1993", label: "Motorcycle sales and service roots" },
  { value: "20+", label: "Sales stores and 4S service experience" },
  { value: "100s", label: "Chinese parts factories visited" },
  { value: "124", label: "Motorcycles and parts now in the site catalog" },
];

export const productLineCards = [
  {
    title: "HONLG Motorcycles",
    label: "Complete motorcycles",
    href: "/motorcycles",
    image: "/site-assets/motorcycles/hl150-5g.jpg",
    text: "110cc, 125cc, 150cc, 200cc and 250cc models for distributors, fleets, retail inquiries, and CKD/OEM cooperation.",
  },
  {
    title: "Motorcycle Parts",
    label: "Wholesale and retail parts",
    href: "/parts",
    image: "/site-assets/parts/transmission-drive/headlight-guard.jpg",
    text: "Engine parts, electrical controls, transmission, frame, drive, general components, accessories, and after-sales stock.",
  },
];

export const capabilityItems = [
  {
    title: "Market-Fit Sourcing",
    text: "Product selection is based on real repair, distributor, and rider needs in CG125, GN125, TVS125, BAJAJ150 and related markets.",
  },
  {
    title: "Factory And Process Checks",
    text: "The team pays attention to material choice, processing, heat treatment, packaging quality, model specification, part codes, carton quantity, and loading quantity.",
  },
  {
    title: "CKD And OEM Cooperation",
    text: "Motorcycles and parts can support CKD package discussion, OEM cooperation, distributor supply, and model-matched spare parts programs.",
  },
  {
    title: "East Africa Experience",
    text: "Company materials include East Africa assembly, warehouse, dealer visit, market activity, and after-sales support experience.",
  },
];

export const supplySteps = [
  "Send target model, market, part code, photos, quantity, and destination.",
  "Walton checks fitment, packaging, carton quantity, and available order mode.",
  "Receive quotation for wholesale supply, mixed container planning, or retail checkout.",
  "Confirm order, shipment plan, and after-sales spare parts support.",
];

export const timelineItems = [
  {
    year: "1993",
    title: "Motorcycle sales and service foundation",
    text: "The founder started in motorcycle sales and maintenance, later representing well-known brands including Honda, Yamaha, Suzuki, and Haojue.",
  },
  {
    year: "2000s",
    title: "Store and 4S repair network",
    text: "More than 20 sales stores and 4S service experience shaped a practical understanding of rider, repair shop, and parts distributor needs.",
  },
  {
    year: "2010s",
    title: "Factory sourcing and quality control",
    text: "Technicians visited hundreds of Chinese motorcycle parts factories and built product selection around model fit, quality, packaging, and shipment efficiency.",
  },
  {
    year: "Now",
    title: "B2B and B2C supply platform",
    text: "Walton combines motorcycle models, spare parts, inquiries, PayPal-ready checkout, and East Africa market experience in one integrated website.",
  },
];

export function isMotorcycleProduct(product: { categories?: { slug: string }[]; formula?: string }) {
  return Boolean(product.categories?.some((category) => category.slug === "motorcycles") || product.formula === "Complete motorcycle");
}

export function parseMediaItems(raw: string | undefined, fallback: MediaItem[] = []): MediaItem[] {
  if (!raw) return fallback;

  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallback;
    return parsed
      .filter((item) => typeof item?.title === "string" && typeof item?.src === "string")
      .map((item) => ({ title: item.title, src: item.src }));
  } catch {
    return fallback;
  }
}

export function getGalleryItems(media: MediaMap): MediaItem[] {
  return parseMediaItems(media.gallery_items, [
    { title: "Factory Yard", src: "/site-assets/company/hongling-yard.jpg" },
    { title: "Assembly Line", src: "/site-assets/company/assembly-1.jpg" },
    { title: "Warehouse", src: "/site-assets/company/warehouse-1.jpg" },
    { title: "Market Development", src: "/site-assets/company/market-team.jpg" },
  ]);
}

export function getVideoItems(media: MediaMap): MediaItem[] {
  return parseMediaItems(media.video_items, [
    { title: "Factory production overview", src: "/site-assets/videos/factory-video.mp4" },
    { title: "Market research and field visit", src: "/site-assets/videos/market-visit.mp4" },
    { title: "Brand promotion film", src: "/site-assets/videos/promo-film.mp4" },
  ]);
}
