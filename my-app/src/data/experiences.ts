export type ExperienceCategory = "Adventure" | "Culture" | "Food" | "Wellness" | "Nature";

export interface Experience {
  id: number;
  title: string;
  description: string;
  category: ExperienceCategory;
  destination: string;
  price: number;
  rating: number;
  imageUrl: string;
  duration?: string;
  groupSize?: string;
  highlights?: string[];
  included?: string[];
  notIncluded?: string[];
}

export const categories: ExperienceCategory[] = ["Adventure", "Culture", "Food", "Wellness", "Nature"];

const baseExperiences: Omit<Experience, "id">[] = [
  {
    title: "Sunrise Hot Air Balloon Over Cappadocia",
    description:
      "Float above the fairy chimneys and ancient cave dwellings of Cappadocia as dawn breaks across this surreal landscape.",
    category: "Adventure",
    destination: "Cappadocia, Turkey",
    price: 250,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1200&q=80",
    duration: "4 hours",
    groupSize: "Up to 16",
    highlights: ["Sunrise flight", "Champagne breakfast", "Hotel pickup"],
    included: ["Transfers", "Flight", "Insurance"],
    notIncluded: ["Gratuities"],
  },
  {
    title: "Traditional Sushi Making Class",
    description: "Learn knife skills and nigiri shaping with a Tokyo chef after touring a local produce market.",
    category: "Food",
    destination: "Tokyo, Japan",
    price: 120,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1200&q=80",
    duration: "3 hours",
    groupSize: "Up to 8",
    highlights: ["Market walk", "Chef coaching", "Recipe booklet"],
    included: ["Ingredients", "Lunch"],
    notIncluded: ["Transport"],
  },
  {
    title: "Machu Picchu Sunrise Trek",
    description: "Reach the ancient citadel at first light and explore Inca history with an expert local guide.",
    category: "Culture",
    destination: "Cusco, Peru",
    price: 180,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=1200&q=80",
    duration: "Full day",
    groupSize: "Up to 12",
    highlights: ["Sunrise entry", "Guided route", "Scenic train"],
    included: ["Entry tickets", "Guide", "Train"],
    notIncluded: ["Optional mountain hike"],
  },
  {
    title: "Bali Wellness Retreat Day",
    description: "Balance body and mind with yoga, spa rituals, and a Balinese healing ceremony in Ubud.",
    category: "Wellness",
    destination: "Ubud, Bali",
    price: 150,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80",
    duration: "8 hours",
    groupSize: "Up to 6",
    highlights: ["Guided yoga", "Spa treatment", "Healthy lunch"],
    included: ["Treatments", "Lunch", "Transfers"],
    notIncluded: ["Extra treatments"],
  },
  {
    title: "Northern Lights Chase",
    description: "Travel beyond city lights to hunt for the Aurora Borealis with an experienced Icelandic guide.",
    category: "Nature",
    destination: "Reykjavik, Iceland",
    price: 130,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=1200&q=80",
    duration: "5 hours",
    groupSize: "Up to 20",
    highlights: ["Aurora forecasting", "Warm drinks", "Photo tips"],
    included: ["Transport", "Guide", "Hot chocolate"],
    notIncluded: ["Dinner"],
  },
  {
    title: "Safari Adventure in the Serengeti",
    description: "Spot the Big Five from open-roof vehicles while learning conservation stories from park rangers.",
    category: "Adventure",
    destination: "Serengeti, Tanzania",
    price: 450,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&q=80",
    duration: "Full day",
    groupSize: "Up to 6",
    highlights: ["Big Five viewing", "Picnic lunch", "Sunset stop"],
    included: ["Park fees", "Guide", "Meals"],
    notIncluded: ["Accommodation"],
  },
  {
    title: "Ancient Rome Walking Tour",
    description: "Walk through the Colosseum, Roman Forum, and Palatine Hill with a historian storyteller.",
    category: "Culture",
    destination: "Rome, Italy",
    price: 75,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&q=80",
    duration: "3 hours",
    groupSize: "Up to 15",
    highlights: ["Skip-the-line entry", "Forum ruins", "Arena floor access"],
    included: ["Tickets", "Headsets"],
    notIncluded: ["Transport", "Food"],
  },
  {
    title: "Thai Cooking Class and Market Tour",
    description: "Source ingredients at a local market and cook five Thai classics in a hands-on class.",
    category: "Food",
    destination: "Bangkok, Thailand",
    price: 65,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=1200&q=80",
    duration: "4 hours",
    groupSize: "Up to 10",
    highlights: ["Market tasting", "5 dishes", "Vegetarian options"],
    included: ["Ingredients", "Instruction", "Lunch"],
    notIncluded: ["Transport"],
  },
  {
    title: "Dead Sea Float and Spa Session",
    description: "Float in mineral-rich waters and enjoy restorative mud treatment at a cliffside spa.",
    category: "Wellness",
    destination: "Dead Sea, Jordan",
    price: 95,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80",
    duration: "6 hours",
    groupSize: "Up to 12",
    highlights: ["Saltwater float", "Mud wrap", "Spa access"],
    included: ["Entry", "Towels", "Lunch"],
    notIncluded: ["Extra treatments"],
  },
  {
    title: "Amazon Rainforest Expedition",
    description: "Canoe through tributaries, track wildlife sounds, and learn from indigenous forest experts.",
    category: "Nature",
    destination: "Manaus, Brazil",
    price: 280,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&q=80",
    duration: "Full day",
    groupSize: "Up to 8",
    highlights: ["Jungle trail", "Wildlife spotting", "River canoe"],
    included: ["Guide", "Meals", "Safety gear"],
    notIncluded: ["Accommodation"],
  },
  {
    title: "Great Barrier Reef Diving Day",
    description: "Dive two reef sites alongside marine biologists and colorful coral ecosystems.",
    category: "Adventure",
    destination: "Cairns, Australia",
    price: 220,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=1200&q=80",
    duration: "8 hours",
    groupSize: "Up to 20",
    highlights: ["Two dive sites", "Boat transfer", "Marine briefing"],
    included: ["Equipment", "Lunch", "Instructor"],
    notIncluded: ["Photo package"],
  },
  {
    title: "Flamenco Show and Tapas Evening",
    description: "Watch an intimate flamenco performance paired with Andalusian tapas and regional wine.",
    category: "Culture",
    destination: "Seville, Spain",
    price: 85,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    duration: "3 hours",
    groupSize: "Up to 50",
    highlights: ["Live performance", "Reserved seating", "Tapas tasting"],
    included: ["Show ticket", "Dinner", "Wine"],
    notIncluded: ["Transport"],
  },
  {
    title: "Tuscan Wine and Olive Oil Route",
    description: "Visit hilltop estates to taste Chianti blends and fresh-pressed oils with local pairings.",
    category: "Food",
    destination: "Florence, Italy",
    price: 145,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=1200&q=80",
    duration: "7 hours",
    groupSize: "Up to 8",
    highlights: ["Estate visits", "Sommelier guide", "Cheese pairing"],
    included: ["Transfers", "Tastings", "Lunch"],
    notIncluded: ["Bottle purchases"],
  },
  {
    title: "Ayurvedic Retreat in Kerala",
    description: "Receive a personalized dosha consultation followed by traditional therapies and yoga.",
    category: "Wellness",
    destination: "Kerala, India",
    price: 175,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=1200&q=80",
    duration: "Full day",
    groupSize: "Up to 4",
    highlights: ["Dosha analysis", "Massage", "Ayurvedic meal"],
    included: ["Treatments", "Consultation", "Meals"],
    notIncluded: ["Overnight stay"],
  },
  {
    title: "Glacier Hiking in Patagonia",
    description: "Strap on crampons and traverse dramatic ice formations with panoramic mountain vistas.",
    category: "Nature",
    destination: "El Calafate, Argentina",
    price: 195,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
    duration: "Full day",
    groupSize: "Up to 10",
    highlights: ["Ice cave views", "Safety briefing", "Guided glacier walk"],
    included: ["Equipment", "Guide", "Transport"],
    notIncluded: ["Park entry"],
  },
  {
    title: "Bungee Jumping in Queenstown",
    description: "Take a legendary jump at the adventure capital of the world with pro-grade safety systems.",
    category: "Adventure",
    destination: "Queenstown, New Zealand",
    price: 175,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1566664541277-38bc30a38f98?w=1200&q=80",
    duration: "3 hours",
    groupSize: "Individual",
    highlights: ["Historic jump site", "Completion certificate", "Scenic transfer"],
    included: ["Jump", "Safety briefing"],
    notIncluded: ["Video package"],
  },
  {
    title: "Pyramids and Sphinx Private Tour",
    description: "Explore Giza's monumental wonders with an Egyptologist in a private small-group format.",
    category: "Culture",
    destination: "Cairo, Egypt",
    price: 110,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=1200&q=80",
    duration: "5 hours",
    groupSize: "Up to 4",
    highlights: ["Private transport", "Photo stops", "Expert guide"],
    included: ["Entry fees", "Guide", "Water"],
    notIncluded: ["Camel ride"],
  },
  {
    title: "Bordeaux Wine Masterclass",
    description: "Tour renowned chateaux and learn professional tasting methods from local sommeliers.",
    category: "Food",
    destination: "Bordeaux, France",
    price: 195,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&q=80",
    duration: "8 hours",
    groupSize: "Up to 8",
    highlights: ["Cellar tours", "Vintage tasting", "Gourmet lunch"],
    included: ["Transport", "Tastings", "Guide"],
    notIncluded: ["Bottle shipping"],
  },
  {
    title: "Swiss Hot Springs and Meditation",
    description: "Recharge in alpine thermal pools and join a mountain mindfulness session.",
    category: "Wellness",
    destination: "Leukerbad, Switzerland",
    price: 135,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&q=80",
    duration: "6 hours",
    groupSize: "Up to 10",
    highlights: ["Thermal pools", "Meditation class", "Spa lunch"],
    included: ["Entry", "Lunch", "Meditation"],
    notIncluded: ["Treatments"],
  },
  {
    title: "Galapagos Islands Snorkeling Tour",
    description: "Snorkel volcanic bays and observe marine iguanas, sea lions, and tropical fish.",
    category: "Nature",
    destination: "Galapagos Islands, Ecuador",
    price: 285,
    rating: 4.9,
    imageUrl: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=1200&q=80",
    duration: "Full day",
    groupSize: "Up to 12",
    highlights: ["Three snorkel sites", "Naturalist guide", "Wildlife briefing"],
    included: ["Equipment", "Boat ride", "Lunch"],
    notIncluded: ["Park fee"],
  },
];

const EXPERIENCE_TOTAL = 100;

export const experiences: Experience[] = Array.from({ length: EXPERIENCE_TOTAL }, (_, index) => {
  const base = baseExperiences[index % baseExperiences.length];
  const series = Math.floor(index / baseExperiences.length);
  const adjustedPrice = Math.max(40, base.price + series * 12 - (index % 5) * 3);
  const adjustedRating = Number(Math.min(5, Math.max(4.3, base.rating - series * 0.03)).toFixed(1));

  return {
    ...base,
    id: index + 1,
    title: series === 0 ? base.title : `${base.title} - Edition ${series + 1}`,
    price: adjustedPrice,
    rating: adjustedRating,
  };
});

export const destinations = [...new Set(experiences.map((experience) => experience.destination))].sort(
  (a, b) => a.localeCompare(b),
);

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function getExperienceById(id: number) {
  return experiences.find((experience) => experience.id === id);
}

export function filterExperiences(search?: string, category?: string, destination?: string) {
  return experiences.filter((experience) => {
    const safeSearch = search?.trim();
    const searchMatch = safeSearch
      ? new RegExp(escapeRegex(safeSearch), "i").test(experience.title)
      : true;
    const categoryMatch = category ? experience.category === category : true;
    const destinationMatch = destination ? experience.destination === destination : true;
    return searchMatch && categoryMatch && destinationMatch;
  });
}
