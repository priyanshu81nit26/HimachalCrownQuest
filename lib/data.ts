export type ActivityId = "marathon" | "modelling" | "debate";

export type Activity = {
  id: ActivityId;
  name: string;
  shortName: string;
  image: string;
  time: string;
  duration: string;
  summary: string;
  criteria: string[];
};

export type District = {
  name: string;
  slug: string;
  venue: string;
  date: string;
  finaleSeats: number;
  lat: number;
  lon: number;
  image: string;
  imagePosition: string;
  championTitle: string;
  championPrize: string;
  description: string;
};

export const activities: Activity[] = [
  {
    id: "marathon",
    name: "Marathon",
    shortName: "Run",
    image: "/media/himachal-mountain.jpg",
    time: "6:00 AM",
    duration: "10K route",
    summary:
      "A certified district route with hydration points, timing checkpoints, and medical support.",
    criteria: ["Verified finish time", "Route completion", "Discipline", "Medical clearance"],
  },
  {
    id: "modelling",
    name: "Modelling",
    shortName: "Stage",
    image: "/media/himachal-people.jpg",
    time: "2:00 PM",
    duration: "3 stage rounds",
    summary:
      "Runway walk, introduction, styling presence, and a short jury interaction.",
    criteria: ["Walk and posture", "Stage confidence", "Styling", "Jury response"],
  },
  {
    id: "debate",
    name: "Intellect Debate",
    shortName: "Debate",
    image: "/media/himachal-debate.jpg",
    time: "5:00 PM",
    duration: "2 debate rounds",
    summary:
      "Structured debates on Himachal, youth leadership, culture, and public problem-solving.",
    criteria: ["Argument clarity", "Evidence", "Rebuttal", "Audience impact"],
  },
];

export const districts: District[] = [
  {
    name: "Bilaspur",
    slug: "bilaspur",
    venue: "Luhnu Ground, Bilaspur",
    date: "July 12, 2026",
    finaleSeats: 10,
    lat: 31.3303,
    lon: 76.7566,
    image: "/media/hero-himachal.png",
    imagePosition: "42% 48%",
    championTitle: "Bilaspur Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A lakeside qualifier built around speed, stage discipline, and sharp public speaking.",
  },
  {
    name: "Chamba",
    slug: "chamba",
    venue: "Chaugan Ground, Chamba",
    date: "July 15, 2026",
    finaleSeats: 10,
    lat: 32.5534,
    lon: 76.1258,
    image: "/media/hero-himachal.png",
    imagePosition: "52% 42%",
    championTitle: "Chamba Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A heritage-ground qualifier designed to spotlight endurance and cultural confidence.",
  },
  {
    name: "Hamirpur",
    slug: "hamirpur",
    venue: "Government College Ground, Hamirpur",
    date: "July 18, 2026",
    finaleSeats: 10,
    lat: 31.6862,
    lon: 76.5213,
    image: "/media/himachal-mountain.jpg",
    imagePosition: "48% 54%",
    championTitle: "Hamirpur Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A compact, high-energy qualifier with a strong student and youth leadership audience.",
  },
  {
    name: "Kangra",
    slug: "kangra",
    venue: "Police Ground, Dharamshala",
    date: "July 21, 2026",
    finaleSeats: 10,
    lat: 32.219,
    lon: 76.3234,
    image: "/media/hero-himachal.png",
    imagePosition: "60% 50%",
    championTitle: "Kangra Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A flagship mountain qualifier with strong media appeal and finale-level energy.",
  },
  {
    name: "Kinnaur",
    slug: "kinnaur",
    venue: "Reckong Peo Sports Ground",
    date: "July 24, 2026",
    finaleSeats: 10,
    lat: 31.539,
    lon: 78.2756,
    image: "/media/himachal-debate.jpg",
    imagePosition: "46% 48%",
    championTitle: "Kinnaur Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A high-altitude qualifier focused on grit, poise, and thoughtful representation.",
  },
  {
    name: "Kullu",
    slug: "kullu",
    venue: "Dhalpur Ground, Kullu",
    date: "July 27, 2026",
    finaleSeats: 10,
    lat: 31.9579,
    lon: 77.1095,
    image: "/media/himachal-people.jpg",
    imagePosition: "50% 45%",
    championTitle: "Kullu Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A valley-stage qualifier where performance, presence, and endurance meet.",
  },
  {
    name: "Lahaul & Spiti",
    slug: "lahaul-spiti",
    venue: "Keylong Sports Ground",
    date: "July 30, 2026",
    finaleSeats: 10,
    lat: 32.571,
    lon: 77.0242,
    image: "/media/hero-himachal.png",
    imagePosition: "72% 44%",
    championTitle: "Lahaul & Spiti Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A rare high-mountain qualifier made for resilient candidates and strong stories.",
  },
  {
    name: "Mandi",
    slug: "mandi",
    venue: "Paddal Ground, Mandi",
    date: "August 2, 2026",
    finaleSeats: 10,
    lat: 31.7087,
    lon: 76.932,
    image: "/media/himachal-mountain.jpg",
    imagePosition: "60% 42%",
    championTitle: "Mandi Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A central qualifier with balanced judging, broad participation, and strong venue access.",
  },
  {
    name: "Shimla",
    slug: "shimla",
    venue: "The Ridge, Shimla",
    date: "August 5, 2026",
    finaleSeats: 10,
    lat: 31.1048,
    lon: 77.1734,
    image: "/media/hero-himachal.png",
    imagePosition: "38% 46%",
    championTitle: "Shimla Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A capital-city qualifier built for visibility, polished production, and public attention.",
  },
  {
    name: "Sirmaur",
    slug: "sirmaur",
    venue: "Nahan Chaugan",
    date: "August 8, 2026",
    finaleSeats: 10,
    lat: 30.5603,
    lon: 77.2955,
    image: "/media/himachal-debate.jpg",
    imagePosition: "52% 48%",
    championTitle: "Sirmaur Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A debate-forward qualifier with equal emphasis on athletic and stage performance.",
  },
  {
    name: "Solan",
    slug: "solan",
    venue: "Thodo Ground, Solan",
    date: "August 11, 2026",
    finaleSeats: 10,
    lat: 30.9045,
    lon: 77.0967,
    image: "/media/himachal-people.jpg",
    imagePosition: "55% 44%",
    championTitle: "Solan Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A polished qualifier for stage-ready candidates with strong crowd engagement.",
  },
  {
    name: "Una",
    slug: "una",
    venue: "Indira Stadium, Una",
    date: "August 14, 2026",
    finaleSeats: 10,
    lat: 31.4685,
    lon: 76.2708,
    image: "/media/himachal-mountain.jpg",
    imagePosition: "44% 52%",
    championTitle: "Una Champion",
    championPrize: "Trophy + Rs 50,000",
    description:
      "A fast, accessible qualifier designed for high turnout and clear performance scoring.",
  },
];

export const prizeLadder = [
  ["1st", "District Champion Trophy + Rs 50,000"],
  ["2nd", "Rs 25,000 + silver medal"],
  ["3rd", "Rs 15,000 + bronze medal"],
  ["4th-10th", "Finale qualification + district kit"],
  ["11th-30th", "Modelling round certificate"],
  ["31st-100th", "Debate ranking certificate"],
] as const;

export const finalePrizes = [
  ["State Champion", "Rs 2,00,000 + crown trophy"],
  ["2nd Place", "Rs 1,00,000 + silver trophy"],
  ["3rd Place", "Rs 75,000 + bronze trophy"],
] as const;

export const qualificationStages = [
  {
    step: "01",
    title: "District Marathon",
    count: "Open entry",
    detail: "All verified candidates can participate in the marathon round in their own district.",
  },
  {
    step: "02",
    title: "Debate Groups",
    count: "Top 100",
    detail: "The top 100 marathon performers enter debate groups of five for judged discussion rounds.",
  },
  {
    step: "03",
    title: "Modelling Round",
    count: "Top 30",
    detail: "The top 30 candidates move into the modelling and stage-presence round.",
  },
  {
    step: "04",
    title: "District Finalists",
    count: "Top 10",
    detail: "Each district selects 10 finalists, creating 120 total candidates for the finale.",
  },
  {
    step: "05",
    title: "Grand Finale",
    count: "Top 3 awarded",
    detail: "The 120 finalists compete for the state title, with the top three awarded.",
  },
] as const;

const names = [
  "Aarav Rana",
  "Meera Thakur",
  "Ishan Verma",
  "Naina Chauhan",
  "Kabir Sharma",
  "Tara Negi",
  "Vivaan Sood",
  "Anika Kapoor",
  "Reyansh Sen",
  "Kiara Parmar",
  "Arjun Dogra",
  "Riya Kashyap",
  "Devansh Vaid",
  "Sanya Mehta",
  "Pranav Gautam",
  "Aditi Bhandari",
  "Yash Rawat",
  "Misha Bansal",
];

export function districtBySlug(slug: string) {
  return districts.find((district) => district.slug === slug);
}

export function districtLeaderboard(slug: string) {
  const district = districtBySlug(slug) ?? districts[0];
  const districtIndex = districts.findIndex((item) => item.slug === district.slug);

  return Array.from({ length: 10 }, (_, index) => ({
    rank: index + 1,
    candidate: names[(districtIndex * 2 + index) % names.length],
    district: district.name,
    activity: activities[(districtIndex + index) % activities.length].name,
    score: Number((98.8 - index * 1.42 - districtIndex * 0.18).toFixed(1)),
    status: index === 0 ? district.championTitle : "Finalist",
  }));
}

export function finaleLeaderboard() {
  return districts
    .flatMap((district) => districtLeaderboard(district.slug))
    .map((entry, index) => ({
      ...entry,
      score: Number((entry.score + ((index % 7) - 3) * 0.27).toFixed(1)),
    }))
    .sort((a, b) => b.score - a.score)
    .map((entry, index) => ({
      ...entry,
      rank: index + 1,
      status: index === 0 ? "State Champion" : index < 3 ? "Awarded" : "Qualified",
    }));
}

export function mapEmbedUrl(lat: number, lon: number) {
  const spread = 0.08;
  const bbox = [lon - spread, lat - spread, lon + spread, lat + spread].join("%2C");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
}
