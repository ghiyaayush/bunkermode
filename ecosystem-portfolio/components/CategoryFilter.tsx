"use client";

import { type Category, ALL_CATEGORIES } from "@/data/projects";

const categoryColors: Record<string, string> = {
  "DeFi": "data-[active=true]:bg-blue-500/20 data-[active=true]:text-blue-300 data-[active=true]:border-blue-500/50 hover:border-blue-500/30 hover:text-blue-400",
  "Gaming & NFTs": "data-[active=true]:bg-purple-500/20 data-[active=true]:text-purple-300 data-[active=true]:border-purple-500/50 hover:border-purple-500/30 hover:text-purple-400",
  "RWA": "data-[active=true]:bg-yellow-500/20 data-[active=true]:text-yellow-300 data-[active=true]:border-yellow-500/50 hover:border-yellow-500/30 hover:text-yellow-400",
  "AI": "data-[active=true]:bg-green-500/20 data-[active=true]:text-green-300 data-[active=true]:border-green-500/50 hover:border-green-500/30 hover:text-green-400",
  "Privacy": "data-[active=true]:bg-orange-500/20 data-[active=true]:text-orange-300 data-[active=true]:border-orange-500/50 hover:border-orange-500/30 hover:text-orange-400",
  "Infrastructure": "data-[active=true]:bg-gray-500/20 data-[active=true]:text-gray-300 data-[active=true]:border-gray-500/50 hover:border-gray-500/30 hover:text-gray-400",
};

interface Props {
  active: Category | "All";
  onChange: (cat: Category | "All") => void;
  counts: Record<string, number>;
}

export function CategoryFilter({ active, onChange, counts }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onChange("All")}
        data-active={active === "All"}
        className="px-4 py-1.5 rounded-full text-sm border border-starknet-border text-slate-400 transition-all duration-150 data-[active=true]:bg-white/10 data-[active=true]:text-white data-[active=true]:border-white/20 hover:text-white hover:border-white/20"
      >
        All <span className="text-xs opacity-60 ml-1">{counts["All"]}</span>
      </button>
      {ALL_CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          data-active={active === cat}
          className={`px-4 py-1.5 rounded-full text-sm border border-starknet-border text-slate-400 transition-all duration-150 ${categoryColors[cat]}`}
        >
          {cat} <span className="text-xs opacity-60 ml-1">{counts[cat] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
