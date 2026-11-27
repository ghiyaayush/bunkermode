export type CategoryColor = 'yellow' | 'green' | 'blue' | 'purple'

export interface RevealCard {
  period: string
  headline: string
  description: string
}

export interface Category {
  id: string
  name: string
  color: CategoryColor
  tiles: readonly [string, string, string, string]
  reveal: RevealCard
}

export interface Room {
  id: string
  title: string
  categories: readonly [Category, Category, Category, Category]
}

// DRAFT CONTENT — needs SNF team review for accuracy
export const ROOMS: readonly Room[] = [
  {
    id: 'protocol',
    title: 'Protocol upgrades',
    categories: [
      {
        id: 'versions',
        name: 'Network releases',
        color: 'yellow',
        tiles: ['v0.14 launch', 'v0.15 release', 'Mainnet v1.0', 'Goerli sunset'],
        reveal: {
          period: 'Q1–Q4 2026',
          headline: 'Starknet shipped 3 major versions in 2026',
          description:
            `The network progressed from v0.14 through to Mainnet v1.0, with Goerli testnet retiring as the network reached production maturity.`,
        },
      },
      {
        id: 'cairo',
        name: 'Cairo language',
        color: 'green',
        tiles: ['Cairo 2.8', 'Cairo native runner', 'Sierra stability', 'Cairo hints removed'],
        reveal: {
          period: 'Q1–Q3 2026',
          headline: 'Cairo 2.x became the most capable ZK-native language',
          description:
            `Cairo 2.8 landed traits improvements and the native runner reduced proving overhead significantly. Sierra hit a stable long-term ABI.`,
        },
      },
      {
        id: 'throughput',
        name: 'Network throughput',
        color: 'blue',
        tiles: ['Parallel execution', 'Volition storage', '5,000 TPS peak', '2s block time'],
        reveal: {
          period: 'Q2–Q4 2026',
          headline: 'Parallel execution made Starknet the fastest ZK-rollup by TPS',
          description:
            `Parallel transaction execution and Volition's hybrid on-chain/off-chain storage unlocked a 3–5× throughput increase. Block time dropped to 2 seconds.`,
        },
      },
      {
        id: 'proving',
        name: 'Proving cryptography',
        color: 'purple',
        tiles: ['Stwo prover GA', 'Circle STARKs', 'SNARK recursion', 'FRI protocol update'],
        reveal: {
          period: 'Q2–Q3 2026',
          headline: 'Stwo prover went GA, cutting proof generation time by 10×',
          description:
            `The Stwo prover with Circle STARKs geometry replaced Stone. SNARK recursion enabled proof aggregation across multiple blocks into a single L1 verification.`,
        },
      },
    ],
  },

  {
    id: 'btcfi',
    title: 'BTCFI & assets',
    categories: [
      {
        id: 'btc-bridges',
        name: 'Bitcoin bridges',
        color: 'yellow',
        tiles: ['strkBTC launch', 'WBTC on Starknet', 'Lombard BTC', 'eBTC collateral'],
        reveal: {
          period: 'Q1–Q3 2026',
          headline: 'Four distinct Bitcoin representations landed on Starknet in 2026',
          description:
            `strkBTC led the way as a native ZK-verified BTC wrapper. WBTC, Lombard's liquid BTC, and eBTC as a collateral asset followed across the year.`,
        },
      },
      {
        id: 'btc-yield',
        name: 'BTC yield products',
        color: 'green',
        tiles: ['BTC staking vaults', 'Bitcoin lending', 'BTC options live', 'BTC yield >5% APY'],
        reveal: {
          period: 'Q2–Q4 2026',
          headline: 'Starknet became the destination for Bitcoin DeFi yield',
          description:
            `Native BTC staking vaults and lending markets opened up non-custodial BTC yield. Options protocols launched and sustainable >5% APY products emerged.`,
        },
      },
      {
        id: 'defi-protocols',
        name: 'DeFi protocol upgrades',
        color: 'blue',
        tiles: ['Ekubo v3', 'Nostra upgrade', 'Vesu money market', 'Haiko AMM'],
        reveal: {
          period: 'Q1–Q4 2026',
          headline: 'The Starknet DeFi stack matured with major v2/v3 upgrades across all protocols',
          description:
            `Ekubo v3 introduced concentrated liquidity with dynamic fees. Nostra, Vesu, and Haiko each shipped major upgrades that deepened liquidity and capital efficiency.`,
        },
      },
      {
        id: 'tvl',
        name: 'TVL milestones',
        color: 'purple',
        tiles: ['$500M TVL', '$1B TVL crossed', 'Top L2 by DeFi', '30-day volume record'],
        reveal: {
          period: 'Q3–Q4 2026',
          headline: 'Starknet crossed $1B TVL and became the leading ZK-rollup by DeFi activity',
          description:
            `Driven by BTCFI inflows and native yield products, TVL reached $500M in Q3 and crossed $1B in Q4. Monthly volume records broke three times in the final quarter.`,
        },
      },
    ],
  },

  {
    id: 'ecosystem',
    title: 'Ecosystem & apps',
    categories: [
      {
        id: 'wallets',
        name: 'Wallet upgrades',
        color: 'yellow',
        tiles: ['Argent X v5', 'Braavos passkey', 'Argent mobile v2', 'Metamask Snap'],
        reveal: {
          period: 'Q1–Q2 2026',
          headline: 'Starknet wallets shipped passkey and biometric login — the first L2 to do so natively',
          description:
            `Argent X v5 and Braavos both launched passkey-based authentication, eliminating seed phrases. Argent mobile v2 added swaps in-app. Metamask Snap reached 1M installs.`,
        },
      },
      {
        id: 'gaming',
        name: 'On-chain gaming',
        color: 'green',
        tiles: ['Realms Eternum', 'Loot Survivor S2', 'Pistols at Dawn', 'LORDS staking'],
        reveal: {
          period: 'Q1–Q3 2026',
          headline: 'Starknet became the dominant chain for fully on-chain games',
          description:
            `Realms: Eternum launched its open world. Loot Survivor Season 2 brought leaderboard competition. Pistols at Dawn shipped PvP duelling. LORDS staking reached 60M tokens.`,
        },
      },
      {
        id: 'devtools',
        name: 'Developer tooling',
        color: 'blue',
        tiles: ['Starknet Foundry 1.0', 'Dojo v1.0', 'Starknet.js v7', 'OZ Contracts v3'],
        reveal: {
          period: 'Q1–Q4 2026',
          headline: 'The Starknet dev stack hit v1.0 across all major tools',
          description:
            `Starknet Foundry 1.0 and Dojo v1.0 gave developers production-grade testing and game engine frameworks. Starknet.js v7 and OpenZeppelin Contracts v3 completed the stack.`,
        },
      },
      {
        id: 'evm',
        name: 'EVM compatibility',
        color: 'purple',
        tiles: ['Kakarot EVM GA', 'Solidity on Starknet', 'EVM RPC endpoint', 'EVM contract deploy'],
        reveal: {
          period: 'Q2–Q4 2026',
          headline: 'Kakarot went GA — Starknet became the only L2 running both Cairo and EVM natively',
          description:
            `Kakarot's general availability let Solidity contracts deploy on Starknet with full EVM semantics. The EVM RPC endpoint made existing tooling (Hardhat, Foundry-EVM) work without changes.`,
        },
      },
    ],
  },

  {
    id: 'infra',
    title: 'Infrastructure & community',
    categories: [
      {
        id: 'community',
        name: 'Community milestones',
        color: 'yellow',
        tiles: ['10M wallets', '1M daily TXs', 'StarkWare Sessions', 'Governance v2'],
        reveal: {
          period: 'Q1–Q4 2026',
          headline: 'Starknet crossed 10M wallets and rewrote how L2 governance works',
          description:
            `The network hit 10M wallets in Q2 and 1M daily transactions by Q4. StarkWare Sessions drew 3,000 builders. Governance v2 introduced on-chain voting for protocol upgrades.`,
        },
      },
      {
        id: 'sequencers',
        name: 'Sequencer market',
        color: 'green',
        tiles: ['Madara GA', 'Lambda sequencer', 'Sequencer PBS', 'Block builder market'],
        reveal: {
          period: 'Q2–Q4 2026',
          headline: 'The sequencer market opened up — multiple independent sequencers went live',
          description:
            `Madara reached general availability as an open-source sequencer. Lambda deployed a competing implementation. Proposer-builder separation landed, enabling a competitive block builder market.`,
        },
      },
      {
        id: 'appchains',
        name: 'L3 & app chains',
        color: 'blue',
        tiles: ['Fractal L3 testnet', 'AppChain SDK beta', 'L3 on mainnet', 'Shared sequencer'],
        reveal: {
          period: 'Q3–Q4 2026',
          headline: 'Fractal brought L3 app chains to Starknet — ZK proofs settling to L2',
          description:
            `Fractal's testnet launched in Q3, letting teams deploy ZK app chains that settle on Starknet. The shared sequencer enabled multiple L3s to share ordering. First L3 hit mainnet in Q4.`,
        },
      },
      {
        id: 'research',
        name: 'Research milestones',
        color: 'purple',
        tiles: ['SHARP upgrade', 'Stone deprecation', 'Verkle tree research', 'Starknet Pi paper'],
        reveal: {
          period: 'Q1–Q4 2026',
          headline: 'StarkWare published Starknet Pi — a roadmap for recursive ZK verification on L1',
          description:
            `SHARP (the shared prover) upgraded to Stwo. The legacy Stone prover was deprecated. Verkle tree research began for future state compression. The Starknet Pi paper outlined the path to L1 ZK recursion.`,
        },
      },
    ],
  },
] as const
