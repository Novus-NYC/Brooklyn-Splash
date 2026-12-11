export type VehicleSize = "sedan" | "smallSuv" | "xl"

export const vehicleSizes: { id: VehicleSize; label: string; plural: string }[] = [
  { id: "sedan", label: "Sedan", plural: "sedans" },
  { id: "smallSuv", label: "Small SUV", plural: "small SUVs" },
  { id: "xl", label: "X-Large", plural: "X-large vehicles" },
]

export type WashPackage = {
  name: string
  popular?: boolean
  // Starting prices in dollars
  prices: Record<VehicleSize, number>
  // Homepage preview
  highlights: string[]
  // Services page
  interior: string[]
  exterior: string[]
}

// Sedan prices match the price banner at the lot.
// TODO: Small SUV and X-Large prices come from the Instagram menu. Confirm with the owner before launch.
export const packages: WashPackage[] = [
  {
    name: "Minor Splash",
    prices: { sedan: 20, smallSuv: 30, xl: 40 },
    highlights: ["Interior vacuum and carpets", "Exterior hand wash", "Spot-free hand dry"],
    interior: ["Interior vacuum", "Carpet cleaning", "Light interior dust removal", "Interior deodorizing fragrance"],
    exterior: ["Exterior hand wash", "Full body hand dry, spot-free finish"],
  },
  {
    name: "Major Splash",
    popular: true,
    prices: { sedan: 30, smallSuv: 40, xl: 50 },
    highlights: ["Full interior, dressed to shine", "Premium hand wash, wash and wax", "Rims deep cleaned, tire shine"],
    interior: ["Full interior vacuum", "Cup holders and door jambs cleaned", "Interior cleaned and dressed to shine", "Windows cleaned"],
    exterior: ["Premium hand wash, wash and wax shampoo", "Rims deep cleaned", "Tires cleaned and dressed with tire shine"],
  },
  {
    name: "Ultimate Splash",
    prices: { sedan: 150, smallSuv: 200, xl: 250 },
    highlights: ["Shampoo and deep steam cleaning", "Leather conditioning, fogger", "Everything in Major"],
    interior: ["Interior shampooing", "Deep steam cleaning", "Leather treatment and conditioning", "Disinfecting fogger, trunk included"],
    exterior: ["Everything in Major", "Free air freshener"],
  },
]

export const startingPrice = Math.min(...packages.map((p) => p.prices.sedan))

export const mobileServices = [
  "Fleet trucks and buses",
  "Cars and vans",
  "Heavy machinery",
  "Sliding fences",
  "Concrete",
  "Commercial and residential property",
]

export type AddOn = {
  name: string
  // Starting price in dollars
  price: number
}

// TODO: add-on prices come from the Instagram menu. Confirm with the owner before launch.
export const addOns: AddOn[] = [
  { name: "Ceramic shampoo", price: 15 },
  { name: "Tire shine", price: 5 },
  { name: "Trunk cleaning", price: 5 },
  { name: "Underbody spray", price: 25 },
  { name: "Disinfecting fogger", price: 20 },
  { name: "Engine cleaning", price: 75 },
  { name: "Air freshener", price: 2 },
]
