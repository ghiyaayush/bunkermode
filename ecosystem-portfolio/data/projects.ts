// Synced from Notion via Claude MCP connector — 2026-11-27
export type Category =
  | "DeFi"
  | "Gaming & NFTs"
  | "RWA"
  | "AI"
  | "Privacy"
  | "Infrastructure"
  | "Developer Tools"
  | "Social & Identity";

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

export const projects: Project[] = [
  {
    name: "OffMarket",
    category: "DeFi",
    xHandle: "OffMarketcx",
    contractAddresses: [
      "0x040337b1af3c663e86e333bab5a4b28da8d4652a15a69beee2b677776ffe812a",
      "0x009067f35d2cab3cb933f3d78793660402026f8fa31e041ca2cab4a8e9a49092",
      "0x03a7e7f34e530f8ec00b1ff7eaca90a136311d9da7cb17a73203f813b56c86cb",
    ],
  },
  { name: "SuperVega", category: "DeFi", xHandle: "SuperVegaXYZ" },
  { name: "Ekubo", category: "DeFi", xHandle: "EkuboProtocol" },
  { name: "DeFa by InvoiceMate", category: "DeFi", xHandle: "defaprimitive" },
  { name: "Endur", category: "DeFi", xHandle: "endurfi", website: "https://www.endur.fi" },
  { name: "DashX", category: "DeFi" },
  { name: "STRKFarm", category: "DeFi" },
  { name: "Arcx", category: "DeFi" },
  { name: "Haven", category: "DeFi" },
  { name: "Loot Survivor", category: "Gaming & NFTs", xHandle: "LootSurvivor", website: "https://survivor.realms.world" },
  { name: "CorsAir", category: "Gaming & NFTs", website: "https://playcorsair.xyz" },
  { name: "Medieval Tech", category: "Gaming & NFTs" },
  {
    name: "Spiko",
    category: "RWA",
    website: "https://spiko.io",
    tvl: "~$2.9B AUM (T-Bills MMFs: USTBL, EUTBL, SPKCC)",
  },
  { name: "Effisend", category: "AI", xHandle: "Effisend_" },
  { name: "Chance.cc", category: "AI", xHandle: "Chance_", website: "https://chance.cc" },
  { name: "Zylith", category: "Privacy", xHandle: "ZylithFi", website: "https://app.zylith.fi" },
  { name: "Aegis (Prism & Reach)", category: "Infrastructure", xHandle: "Aegis_fyi" },
];
