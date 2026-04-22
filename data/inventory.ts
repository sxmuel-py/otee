export type Vehicle = {
  id: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  transmission: "Automatic" | "Manual";
  fuelType: "Petrol" | "Diesel" | "Hybrid";
  bodyType: "SUV" | "Sedan" | "Luxury" | "Affordable" | "Compact";
  color: string;
  engine: string;
  condition: "Foreign Used" | "Nigerian Used" | "Brand New";
  featured: boolean;
  shortDescription: string;
  longDescription: string;
  images: string[];
  location: string;
};

export const inventory: Vehicle[] = [
  {
    id: "1",
    slug: "2022-toyota-camry-xse",
    brand: "Toyota",
    model: "Camry XSE",
    year: 2022,
    price: 48500000,
    mileage: 22100,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "Sedan",
    color: "Pearl White",
    engine: "2.5L 4-Cylinder",
    condition: "Foreign Used",
    featured: true,
    shortDescription: "Clean, premium midsize sedan with refined comfort and strong fuel economy.",
    longDescription:
      "This 2022 Toyota Camry XSE blends executive comfort with everyday reliability. It features a clean interior, leather seating, advanced driver assist features, and a smooth automatic gearbox that makes city and highway driving effortless.",
    images: [
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Lekki, Lagos",
  },
  {
    id: "2",
    slug: "2021-lexus-rx-350-f-sport",
    brand: "Lexus",
    model: "RX 350 F Sport",
    year: 2021,
    price: 72800000,
    mileage: 28700,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "SUV",
    color: "Obsidian Black",
    engine: "3.5L V6",
    condition: "Foreign Used",
    featured: true,
    shortDescription: "Luxury SUV with commanding road presence, soft ride quality, and premium cabin finish.",
    longDescription:
      "A carefully selected Lexus RX 350 F Sport with upscale trim, panoramic roof, and a cabin built for comfort. This SUV delivers quiet confidence, advanced safety features, and the kind of long-term dependability buyers expect from Lexus.",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Victoria Island, Lagos",
  },
  {
    id: "3",
    slug: "2020-mercedes-benz-c300-amg-line",
    brand: "Mercedes-Benz",
    model: "C300 AMG Line",
    year: 2020,
    price: 69400000,
    mileage: 31200,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "Luxury",
    color: "Iridium Silver",
    engine: "2.0L Turbo",
    condition: "Foreign Used",
    featured: true,
    shortDescription: "Elegant compact luxury sedan with athletic styling and a polished interior.",
    longDescription:
      "The C300 AMG Line offers premium detailing inside and out, from the sculpted exterior to the cabin finishes and digital cockpit. It is the right balance for buyers who want prestige, comfort, and responsive performance.",
    images: [
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502161254066-6c74afbf07aa?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Lekki, Lagos",
  },
  {
    id: "4",
    slug: "2021-honda-accord-touring",
    brand: "Honda",
    model: "Accord Touring",
    year: 2021,
    price: 44200000,
    mileage: 24800,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "Sedan",
    color: "Modern Steel",
    engine: "1.5L Turbo",
    condition: "Foreign Used",
    featured: true,
    shortDescription: "Well-kept executive sedan with spacious comfort, safety technology, and strong value.",
    longDescription:
      "This Honda Accord Touring is ideal for buyers who want comfort and peace of mind. It comes with a roomy cabin, smooth road manners, and the thoughtful details that make everyday driving feel more premium.",
    images: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Lekki, Lagos",
  },
  {
    id: "5",
    slug: "2019-toyota-corolla-le",
    brand: "Toyota",
    model: "Corolla LE",
    year: 2019,
    price: 25800000,
    mileage: 43100,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "Affordable",
    color: "Silver Metallic",
    engine: "1.8L 4-Cylinder",
    condition: "Foreign Used",
    featured: false,
    shortDescription: "Smart everyday sedan known for reliability, low running costs, and tidy presentation.",
    longDescription:
      "A dependable Toyota Corolla LE that has been selected for clean condition and strong mechanical history. It offers a calm ride, efficient fuel use, and a practical cabin that suits first-time buyers and professionals alike.",
    images: [
      "https://images.unsplash.com/photo-1583267746897-2cf415887172?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552519507-88aa2dfa9fdb?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Ajah, Lagos",
  },
  {
    id: "6",
    slug: "2020-lexus-es-350",
    brand: "Lexus",
    model: "ES 350",
    year: 2020,
    price: 57800000,
    mileage: 29500,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "Luxury",
    color: "Atomic Silver",
    engine: "3.5L V6",
    condition: "Foreign Used",
    featured: true,
    shortDescription: "Executive sedan with a whisper-quiet cabin, refined materials, and strong resale value.",
    longDescription:
      "The Lexus ES 350 stands out for comfort and confidence. This example offers premium leather, advanced climate control, and a refined road feel that makes it a compelling choice for buyers who value subtle luxury.",
    images: [
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Victoria Island, Lagos",
  },
  {
    id: "7",
    slug: "2022-bmw-x5-xdrive40i",
    brand: "BMW",
    model: "X5 xDrive40i",
    year: 2022,
    price: 93500000,
    mileage: 18900,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "SUV",
    color: "Alpine White",
    engine: "3.0L Turbo",
    condition: "Foreign Used",
    featured: true,
    shortDescription: "High-spec premium SUV with commanding stance, refined interior, and strong road presence.",
    longDescription:
      "This BMW X5 xDrive40i pairs luxury and versatility with precision handling. It comes with a premium interior layout, digital displays, driver assistance, and the confident performance expected from BMW's flagship SUV line.",
    images: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54d?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Lekki, Lagos",
  },
  {
    id: "8",
    slug: "2021-range-rover-evoque-r-dynamic",
    brand: "Range Rover",
    model: "Evoque R-Dynamic",
    year: 2021,
    price: 81200000,
    mileage: 26300,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "SUV",
    color: "Santorini Black",
    engine: "2.0L Turbo",
    condition: "Foreign Used",
    featured: false,
    shortDescription: "Stylish compact luxury SUV with a bold design language and upscale cabin details.",
    longDescription:
      "A sharply presented Range Rover Evoque R-Dynamic chosen for buyers who want premium appeal and everyday usability. Its upscale cabin, commanding ride height, and signature styling make it a standout option.",
    images: [
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Ikoyi, Lagos",
  },
  {
    id: "9",
    slug: "2020-toyota-highlander-limited",
    brand: "Toyota",
    model: "Highlander Limited",
    year: 2020,
    price: 61500000,
    mileage: 35600,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "SUV",
    color: "Midnight Black",
    engine: "3.5L V6",
    condition: "Foreign Used",
    featured: false,
    shortDescription: "Family-ready SUV with premium trim, generous cabin space, and Toyota dependability.",
    longDescription:
      "This Highlander Limited brings together space, comfort, and reassuring reliability. It is a strong option for families and professionals who want an SUV that feels polished without compromising on practicality.",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Lekki, Lagos",
  },
  {
    id: "10",
    slug: "2018-honda-civic-ex",
    brand: "Honda",
    model: "Civic EX",
    year: 2018,
    price: 22900000,
    mileage: 51700,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "Compact",
    color: "Crystal Black Pearl",
    engine: "2.0L 4-Cylinder",
    condition: "Foreign Used",
    featured: false,
    shortDescription: "Clean compact sedan with sporty looks, practical comfort, and excellent value.",
    longDescription:
      "A carefully sourced Honda Civic EX with a tidy interior, responsive drive, and excellent efficiency. It suits buyers looking for premium feel at a more accessible price point without sacrificing quality.",
    images: [
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1583267746897-2cf415887172?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Ajah, Lagos",
  },
  {
    id: "11",
    slug: "2023-lexus-gx-460-premium",
    brand: "Lexus",
    model: "GX 460 Premium",
    year: 2023,
    price: 118000000,
    mileage: 12200,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "SUV",
    color: "Nebula Gray",
    engine: "4.6L V8",
    condition: "Brand New",
    featured: false,
    shortDescription: "Top-tier premium SUV for buyers who want commanding luxury and proven durability.",
    longDescription:
      "The Lexus GX 460 Premium is built for presence and long-term confidence. This unit pairs luxury finishing, serious road presence, and robust engineering for buyers who want a true premium SUV with dependable ownership appeal.",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1555215695-3004980ad54d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Victoria Island, Lagos",
  },
  {
    id: "12",
    slug: "2021-mercedes-benz-glc-300",
    brand: "Mercedes-Benz",
    model: "GLC 300",
    year: 2021,
    price: 78400000,
    mileage: 20600,
    transmission: "Automatic",
    fuelType: "Petrol",
    bodyType: "Luxury",
    color: "Polar White",
    engine: "2.0L Turbo",
    condition: "Foreign Used",
    featured: false,
    shortDescription: "Upscale crossover with strong comfort, modern styling, and premium road manners.",
    longDescription:
      "A refined Mercedes-Benz GLC 300 selected for discerning buyers who want a luxury crossover that feels composed and contemporary. It offers premium materials, a quiet cabin, and smooth performance for city and highway use.",
    images: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80",
    ],
    location: "Ikoyi, Lagos",
  },
];

export const featuredInventory = inventory.filter((car) => car.featured).slice(0, 6);

export function getVehicleBySlug(slug: string) {
  return inventory.find((car) => car.slug === slug);
}

export function getSimilarVehicles(vehicle: Vehicle) {
  return inventory
    .filter((car) => car.slug !== vehicle.slug && car.bodyType === vehicle.bodyType)
    .slice(0, 3);
}
