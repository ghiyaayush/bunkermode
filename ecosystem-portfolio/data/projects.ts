export type Category = "DeFi" | "Gaming & NFTs" | "RWA" | "AI" | "Privacy" | "Infrastructure" | "Developer Tools" | "Social & Identity";

export interface Project {
  name: string;
  category: Category;
  xHandle?: string;
  website?: string;
  contractAddresses?: string[];
  tvl?: string;
  numUsers?: number;
}

export const CATEGORY_COLORS: Record<Category, string> = {
  "DeFi": "defi",
  "Gaming & NFTs": "gaming",
  "RWA": "rwa",
  "AI": "ai",
  "Privacy": "privacy",
  "Infrastructure": "infra",
  "Developer Tools": "infra",
  "Social & Identity": "gaming",
};

export const CATEGORY_HEX: Record<Category, string> = {
  "DeFi": "#3b82f6",
  "Gaming & NFTs": "#a855f7",
  "RWA": "#eab308",
  "AI": "#22c55e",
  "Privacy": "#f97316",
  "Infrastructure": "#6b7280",
  "Developer Tools": "#6b7280",
  "Social & Identity": "#a855f7",
};

export const ALL_CATEGORIES: Category[] = [
  "DeFi",
  "Gaming & NFTs",
  "RWA",
  "AI",
  "Privacy",
  "Infrastructure",
  "Developer Tools",
  "Social & Identity",
];

// Seeded manually — overwritten by scripts/sync-notion.mjs on each GitHub Actions run
export const projects: Project[] = [
  { name: "DashX", category: "DeFi" },
  { name: "STRKFarm", category: "DeFi" },
  { name: "Endur", category: "DeFi", website: "https://endur.fi" },
  { name: "arcx", category: "DeFi" },
  { name: "haven", category: "DeFi" },
  { name: "DeFa by InvoiceMate", category: "DeFi", xHandle: "defaprimitive" },
  { name: "Ekubo", category: "DeFi", xHandle: "EkuboProtocol" },
  { name: "Loot Survivor", category: "Gaming & NFTs", website: "https://survivor.realms.world" },
  { name: "CorsAir", category: "Gaming & NFTs", website: "https://playcorsair.xyz" },
  { name: "Medieval Tech", category: "Gaming & NFTs" },
  { name: "Spiko", category: "RWA" },
  { name: "Effisend", category: "AI", xHandle: "Effisend_" },
  { name: "Chance.cc", category: "AI", xHandle: "Chance_", website: "https://chance.cc" },
  { name: "Zylith", category: "Privacy", xHandle: "ZylithFi", website: "https://app.zylith.fi" },
  { name: "Aegis (Prism & Reach)", category: "Infrastructure", xHandle: "Aegis_fyi" },
];
