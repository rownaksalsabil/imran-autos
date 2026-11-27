export type Product = {
  id: number;
  name: string;
  price: number;
  category: "atv" | "scooter";
  tag?: string;
  specs: { power: string; range: string; top: string };
  blurb: string;
};

export const products: Product[] = [
  { id: 1, name: "150cc ATV Beast", price: 165000, category: "atv", tag: "Best seller",
    specs: { power: "150cc", range: "—", top: "75 km/h" },
    blurb: "Trail-ready quad built to shrug off rocks, ruts and river crossings." },
  { id: 2, name: "Electric Scooter Prime", price: 95000, category: "scooter", tag: "New",
    specs: { power: "2 kW", range: "80 km", top: "55 km/h" },
    blurb: "Silent city commuter with swappable battery and app connectivity." },
  { id: 3, name: "250cc ATV Warrior", price: 210000, category: "atv",
    specs: { power: "250cc", range: "—", top: "90 km/h" },
    blurb: "Full-size sport quad with locking diff and heavy-duty suspension." },
  { id: 4, name: "Electric Scooter Lite", price: 85000, category: "scooter",
    specs: { power: "1.5 kW", range: "60 km", top: "45 km/h" },
    blurb: "Lightweight everyday ride, engineered for tight streets." },
  { id: 5, name: "Mini ATV Kidster", price: 88000, category: "atv", tag: "Kids",
    specs: { power: "110cc", range: "—", top: "35 km/h" },
    blurb: "Safety-tuned quad for young riders with speed limiter." },
  { id: 6, name: "Cargo Scooter Express", price: 99000, category: "scooter",
    specs: { power: "2.2 kW", range: "70 km", top: "50 km/h" },
    blurb: "Front and rear cargo racks. Small business workhorse." },
  { id: 7, name: "ATV Typhoon 200cc", price: 185000, category: "atv",
    specs: { power: "200cc", range: "—", top: "82 km/h" },
    blurb: "Balanced mid-size quad — weekend trails and farm work." },
  { id: 8, name: "Foldable E-Scooter", price: 72000, category: "scooter", tag: "Compact",
    specs: { power: "0.5 kW", range: "35 km", top: "30 km/h" },
    blurb: "Folds in seconds. Perfect last-mile companion." },
];

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-BD", { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(n);
