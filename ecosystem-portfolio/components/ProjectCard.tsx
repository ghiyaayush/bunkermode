"use client";

import { type Project, CATEGORY_HEX } from "@/data/projects";

const categoryBg: Record<string, string> = {
  "DeFi": "bg-blue-500/10 text-blue-400 border-blue-500/30",
  "Gaming & NFTs": "bg-purple-500/10 text-purple-400 border-purple-500/30",
  "RWA": "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
  "AI": "bg-green-500/10 text-green-400 border-green-500/30",
  "Privacy": "bg-orange-500/10 text-orange-400 border-orange-500/30",
  "Infrastructure": "bg-gray-500/10 text-gray-400 border-gray-500/30",
};

export function ProjectCard({ project }: { project: Project }) {
  const accentColor = CATEGORY_HEX[project.category];

  return (
    <div
      className="card-hover rounded-xl border border-starknet-border bg-starknet-card p-5 flex flex-col gap-4"
      style={{ boxShadow: `0 0 0 1px ${accentColor}08` }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-slate-100 text-base leading-tight">{project.name}</h3>
        </div>
        <span className={`category-badge shrink-0 ${categoryBg[project.category]}`}>
          {project.category}
        </span>
      </div>

      {/* Links */}
      <div className="flex flex-wrap gap-2 text-xs">
        {project.xHandle && (
          <a
            href={`https://x.com/${project.xHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors border border-starknet-border"
          >
            <XIcon />
            @{project.xHandle}
          </a>
        )}
        {project.website && (
          <a
            href={project.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors border border-starknet-border"
          >
            <GlobeIcon />
            {new URL(project.website).hostname.replace("www.", "")}
          </a>
        )}
        {!project.xHandle && !project.website && (
          <span className="text-slate-600 italic">No links yet</span>
        )}
      </div>

      {/* Contract Addresses */}
      <div className="mt-auto">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
          Contract Addresses
        </p>
        {project.contractAddresses && project.contractAddresses.length > 0 ? (
          <div className="space-y-1">
            {project.contractAddresses.map((addr) => (
              <div key={addr} className="font-mono text-xs bg-black/40 border border-starknet-border rounded px-3 py-1.5 text-slate-400 break-all">
                {addr}
              </div>
            ))}
          </div>
        ) : (
          <div className="contract-placeholder">
            — to be added —
          </div>
        )}
      </div>

      {/* On-chain Stats */}
      <div>
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">
          On-chain Stats
        </p>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-black/30 border border-starknet-border px-3 py-2 text-center">
            <div className="text-xs text-slate-600 mb-0.5">TVL</div>
            <div className={`text-sm ${project.tvl ? "text-slate-200 font-medium" : "text-slate-600 italic"}`}>
              {project.tvl ?? "—"}
            </div>
          </div>
          <div className="rounded-lg bg-black/30 border border-starknet-border px-3 py-2 text-center">
            <div className="text-xs text-slate-600 mb-0.5">Users</div>
            <div className={`text-sm ${project.numUsers != null ? "text-slate-200 font-medium" : "text-slate-600 italic"}`}>
              {project.numUsers != null ? project.numUsers.toLocaleString() : "—"}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function XIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
