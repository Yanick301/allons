import { Product } from "../types"
import REAL_PRODUCTS from "./realProducts"

export const BRANDS = [
  "Hugo Boss",
  "Max Mara",
  "Bottega Veneta",
  "Loro Piana",
  "Moncler",
  "Maison Margiela",
  "Prada",
  "Saint Laurent",
  "Burberry",
  "The Row",
]

const withTranslations = (de: { name: string; description: string }, en: { name: string; description: string }) => ({
  de,
  en,
  fr: en,
  es: en,
  pt: en,
})

const EXISTING_PRODUCTS: Product[] = [
  {
    id: "prod-hugo-suit",
    sku: "EZ-1001",
    name: "HUGO Tailored Wool Suit",
    description:
      "Signature double-breasted suit in Italian wool with hand-finished pick stitching and a soft shoulder line.",
    price: 1490,
    category: "men",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
    ],
    sizes: ["44", "46", "48", "50", "52", "54"],
    colors: [
      { label: "Schwarz", value: "#111111" },
      { label: "Graphit", value: "#2b2b2b" },
      { label: "Mitternachtsblau", value: "#0f1a3a" },
    ],
    brand: "Hugo Boss",
    rating: 4.9,
    reviews: 61,
    isNew: true,
    tags: ["tailoring", "evening"],
    translations: withTranslations(
      {
        name: "HUGO Maßanzug aus Schurwolle",
        description:
          "Doppelreihiger Anzug aus italienischer Schurwolle mit handgesäumten Kanten und einer weichen Schulterpartie.",
      },
      {
        name: "HUGO Tailored Wool Suit",
        description:
          "Signature double-breasted suit in Italian wool with hand-finished pick stitching and a soft shoulder line.",
      },
    ),
  },
  {
    id: "prod-maxmara-coat",
    sku: "EZ-1010",
    name: "Max Mara Laure Cashmere Coat",
    description:
      "Iconic wrap coat cut from pure cashmere with a tonal belt and sculpted lapels inspired by atelier archives.",
    price: 1890,
    category: "women",
    images: [
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=80",
    ],
    sizes: ["34", "36", "38", "40", "42"],
    colors: [
      { label: "Camel", value: "#c59c6f" },
      { label: "Elfenbein", value: "#f4efe7" },
      { label: "Schwarz", value: "#1c1c1c" },
    ],
    brand: "Max Mara",
    rating: 4.8,
    reviews: 48,
    isNew: true,
    tags: ["outerwear", "icon"],
    translations: withTranslations(
      {
        name: "Max Mara Cashmere-Mantel \"Laure\"",
        description:
          "Ikonischer Wickelmantel aus reinem Kaschmir mit Ton-in-Ton-Gürtel und skulpturalem Revers aus dem Archiv.",
      },
      {
        name: "Max Mara Laure Cashmere Coat",
        description:
          "Iconic wrap coat cut from pure cashmere with a tonal belt and sculpted lapels inspired by atelier archives.",
      },
    ),
  },
  {
    id: "prod-bottega-bag",
    sku: "EZ-1022",
    name: "Bottega Veneta Arco Tote",
    description:
      "Large intrecciato leather tote with hand-painted edges and suede-lined interior for effortless daywear.",
    price: 2650,
    category: "accessories",
    images: [
      "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518544889280-37f4ca38e4d0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80",
    ],
    sizes: ["One Size"],
    colors: [
      { label: "Schilfgrün", value: "#5a6b4d" },
      { label: "Schwarz", value: "#111111" },
      { label: "Terracotta", value: "#c6764f" },
    ],
    brand: "Bottega Veneta",
    rating: 4.7,
    reviews: 37,
    tags: ["bag", "intrecciato"],
    translations: withTranslations(
      {
        name: "Bottega Veneta Arco Tote",
        description:
          "Große Tote aus Intrecciato-Leder mit handbemalten Kanten und Veloursleder-Futter für mühelosen Tagesluxus.",
      },
      {
        name: "Bottega Veneta Arco Tote",
        description:
          "Large intrecciato leather tote with hand-painted edges and suede-lined interior for effortless daywear.",
      },
    ),
  },
  {
    id: "prod-loro-cashmere",
    sku: "EZ-1033",
    name: "Loro Piana Sienna Knit",
    description: "Featherweight cashmere knit featuring a funnel neck and fully fashioned seams.",
    price: 890,
    category: "women",
    images: [
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=1200&q=80",
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { label: "Creme", value: "#f5efe4" },
      { label: "Rosé", value: "#f0d7cf" },
      { label: "Anthrazit", value: "#373737" },
    ],
    brand: "Loro Piana",
    rating: 4.9,
    reviews: 29,
    isNew: true,
    tags: ["knitwear", "cashmere"],
    translations: withTranslations(
      {
        name: "Loro Piana Sienna Strick",
        description: "Federleichter Kaschmirstrick mit Funnel-Neck und vollmodischen Nähten.",
      },
      {
        name: "Loro Piana Sienna Knit",
        description: "Featherweight cashmere knit featuring a funnel neck and fully fashioned seams.",
      },
    ),
  },
  {
    id: "prod-moncler-parka",
    sku: "EZ-1100",
    name: "Moncler Grenoble Parka",
    description: "Technical down parka with recycled nylon shell, snow skirt, and detachable shearling collar.",
    price: 1590,
    category: "winter",
    images: [
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518544889280-37f4ca38e4d0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518544889280-37f4ca38e4d0?auto=format&fit=crop&w=1200&q=80",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { label: "Polarweiß", value: "#f9f9f7" },
      { label: "Eisgrau", value: "#dfe4ea" },
      { label: "Schwarz", value: "#101010" },
    ],
    brand: "Moncler",
    rating: 4.6,
    reviews: 54,
    tags: ["outerwear", "ski"],
    translations: withTranslations(
      {
        name: "Moncler Grenoble Parka",
        description:
          "Technischer Daunenparka mit recycelter Nylonhülle, Schneefang und abnehmbarem Schaffellkragen.",
      },
      {
        name: "Moncler Grenoble Parka",
        description: "Technical down parka with recycled nylon shell, snow skirt, and detachable shearling collar.",
      },
    ),
  },
  {
    id: "prod-saint-laurent-dress",
    sku: "EZ-1112",
    name: "Saint Laurent Lamé Dress",
    description: "Bias-cut lamé dress with asymmetric draping inspired by the Rive Gauche archives.",
    price: 2450,
    category: "christmas",
    images: [
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1518544889280-37f4ca38e4d0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1200&q=80",
    ],
    sizes: ["34", "36", "38", "40"],
    colors: [
      { label: "Platin", value: "#d9d7d2" },
      { label: "Onyx", value: "#0f0f0f" },
    ],
    brand: "Saint Laurent",
    rating: 4.8,
    reviews: 31,
    tags: ["evening", "holiday"],
    translations: withTranslations(
      {
        name: "Saint Laurent Lamé-Kleid",
        description: "Schräg geschnittenes Lamé-Kleid mit asymmetrischem Drapé aus dem Rive-Gauche-Archiv.",
      },
      {
        name: "Saint Laurent Lamé Dress",
        description: "Bias-cut lamé dress with asymmetric draping inspired by the Rive Gauche archives.",
      },
    ),
  },
  {
    id: "prod-prada-loafer",
    sku: "EZ-1120",
    name: "Prada Spazzolato Loafer",
    description: "Brushed leather loafer with enamel triangle logo and hand-stitched apron.",
    price: 820,
    category: "men",
    images: [
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80",
    ],
    sizes: ["40", "41", "42", "43", "44", "45"],
    colors: [
      { label: "Espresso", value: "#2d1c14" },
      { label: "Schwarz", value: "#0f0f0f" },
    ],
    brand: "Prada",
    rating: 4.5,
    reviews: 23,
    tags: ["footwear", "classic"],
    translations: withTranslations(
      {
        name: "Prada Spazzolato Loafer",
        description: "Glattleder-Loafer mit Emaille-Dreieck und handgestepptem Blatt.",
      },
      {
        name: "Prada Spazzolato Loafer",
        description: "Brushed leather loafer with enamel triangle logo and hand-stitched apron.",
      },
    ),
  },
  {
    id: "prod-row-scarf",
    sku: "EZ-1133",
    name: "The Row Cashmere Scarf",
    description: "Oversized brushed cashmere scarf finished with subtle fringe and tonal monogram.",
    price: 520,
    category: "accessories",
    images: [
      "https://images.unsplash.com/photo-1518544889280-37f4ca38e4d0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80",
    ],
    sizes: ["One Size"],
    colors: [
      { label: "Nebelfarbe", value: "#cfd3d4" },
      { label: "Sand", value: "#d7c8ad" },
    ],
    brand: "The Row",
    rating: 4.7,
    reviews: 18,
    tags: ["scarf", "gift"],
    translations: withTranslations(
      {
        name: "The Row Kaschmirschal",
        description: "Übergroßer, gebürsteter Kaschmirschal mit zarter Fransenverarbeitung und tonalem Monogramm.",
      },
      {
        name: "The Row Cashmere Scarf",
        description: "Oversized brushed cashmere scarf finished with subtle fringe and tonal monogram.",
      },
    ),
  },
]

export const PRODUCTS: Product[] = [...EXISTING_PRODUCTS, ...REAL_PRODUCTS]

const createPlaceholder = (category: string, index: number) => ({
  id: `placeholder-${category}-${index}`,
  sku: `PL-${category.slice(0,3).toUpperCase()}-${index}`,
  name: `Placeholder ${category} item ${index}`,
  description: `Description du produit placeholder pour la catégorie ${category}. À remplacer par la vraie description.`,
  price: 99 + (index % 10) * 5,
  category,
  images: [`/product-images/placeholder-${category}-${index}.svg`, "/placeholder.svg"],
  sizes: ["One Size"],
  colors: [{ label: "Default", value: "#2b2b2b" }],
  brand: "EZCENTIALS",
  rating: 4.0,
  reviews: 0,
})

export const getProductsByCategory = (category: string) => {
  const items = PRODUCTS.filter((p) => p.category === category)
  if (items.length >= 50) return items.slice(0, 50)

  const placeholders: any[] = []
  const needed = 50 - items.length
  for (let i = 1; i <= needed; i++) {
    placeholders.push(createPlaceholder(category, i))
  }

  return [...items, ...placeholders]
}
export const getFeaturedProducts = () => PRODUCTS.filter((p) => p.isNew).slice(0, 8)
export const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id)
