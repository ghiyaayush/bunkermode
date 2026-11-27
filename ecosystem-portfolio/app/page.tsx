import { EcosystemGrid } from "@/components/EcosystemGrid";
import { projects, ALL_CATEGORIES } from "@/data/projects";

export default function Home() {
  const statsByCategory = ALL_CATEGORIES
    .map((cat) => ({ cat, count: projects.filter((p) => p.category === cat).length }))
    .filter(({ count }) => count > 0);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b border-starknet-border bg-starknet-bg/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
              S
            </div>
            <span className="font-semibold text-slate-100">Starknet Ecosystem</span>
          </div>
          <span className="text-xs text-slate-500 hidden sm:block">
            {projects.length} active projects · Starknet Foundation
          </span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-10">
        {/* Hero */}
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-100 leading-tight">
            Starknet Ecosystem Portfolio
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            {projects.length} active projects building across DeFi, Gaming & NFTs, RWA, AI, Privacy, and Infrastructure on Starknet.
          </p>
        </div>

        {/* Category Summary */}
        <div className="flex flex-wrap gap-3">
          {statsByCategory.map(({ cat, count }) => (
            <div
              key={cat}
              className="rounded-xl border border-starknet-border bg-starknet-card px-4 py-3 text-center min-w-[80px]"
            >
              <div className="text-xl font-bold text-slate-100">{count}</div>
              <div className="text-xs text-slate-500 mt-0.5">{cat}</div>
            </div>
          ))}
        </div>

        {/* Grid */}
        <EcosystemGrid projects={projects} />

        {/* Footer */}
        <footer className="border-t border-starknet-border pt-6 text-center text-xs text-slate-600">
          Data synced from Notion every 4 days via GitHub Actions.
          Built by Starknet Foundation.
        </footer>
      </div>
    </main>
  );
}
