import { Mail, Send, MessageCircle, MessageSquare } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";

export type ProjectCategory = "AI & Agents" | "Payments" | "Onchain" | "Infra & Data" | "Games";

export const PROJECT_CATEGORIES: ProjectCategory[] = ["AI & Agents", "Payments", "Onchain", "Infra & Data", "Games"];

export type Project = {
  name: string;
  status: "LIVE" | "SHIPPED" | "BUILDING";
  category: ProjectCategory;
  year: number;
  /** one line, shown on every card */
  tagline: string;
  /** longer pitch, shown on featured cards */
  detail: string;
  stack: string[];
  /** where it was built: hackathon, bounty, or "Personal build" */
  context: string;
  hackathon?: boolean;
  featured?: boolean;
  /** screenshot in /public/projects — leave out to get a generated cover */
  image?: string;
  github: string;
  demo: string;
};

// One pool for every project on the site. Order = order on the page
// (featured cards span two columns). Leave github/demo "" to hide a link.
export const PROJECTS: Project[] = [
  {
    name: "Longcon",
    status: "LIVE",
    category: "AI & Agents",
    year: 2026,
    tagline: "Catches the scams that take weeks — without your chats leaving your device.",
    detail:
      "Romance, crypto and fake-job scams build up over weeks. Longcon reads that long game on-device with Gemini Nano via Firebase AI Logic, falls back to the cloud only with consent, and warns the person in plain words before the money goes.",
    stack: ["Firebase AI Logic", "Gemini Nano", "TypeScript", "Kotlin"],
    context: "Firebase #BuildHybridAI 2026",
    hackathon: true,
    featured: true,
    image: "/projects/longcon.webp",
    github: "https://github.com/Mofe-Bankole/Longcon",
    demo: "https://longcon.web.app",
  },
  {
    name: "Garnet",
    status: "LIVE",
    category: "AI & Agents",
    year: 2026,
    tagline: "A buyer agent that hires seller agents — and proves every outcome on-chain.",
    detail:
      "Garnet hires a specialist agent within a budget, independently verifies the delivered work against Base Sepolia, then settles, refunds or escalates based on the evidence.",
    stack: ["Claude", "viem", "Zod", "SQLite"],
    context: "neatHack 2026",
    hackathon: true,
    image: "/projects/garnet.webp",
    github: "https://github.com/Mofe-Bankole/garnet",
    demo: "https://garnet-one.vercel.app",
  },
  {
    name: "Worlds.fm",
    status: "LIVE",
    category: "AI & Agents",
    year: 2026,
    tagline: "Every song opens a world — the places, people and culture around an artist.",
    detail:
      "Search an artist and step into the places, genres and stories around them. Qloo picks the connections; an agent cites a source for each one or declines.",
    stack: ["Qloo", "Spotify", "TypeScript"],
    context: "Qloo hackathon",
    hackathon: true,
    image: "/projects/worldsfm.webp",
    github: "https://github.com/Mofe-Bankole/worlds.fm",
    demo: "https://worlds-fm.vercel.app",
  },
  {
    name: "FlowRail",
    status: "LIVE",
    category: "Payments",
    year: 2026,
    tagline: "40 payees, one signature. Payout operations for agencies on Tempo.",
    detail:
      "The customer approves a payout run once. FlowRail turns that approval into per-recipient access keys — one payee, one capped amount, a short expiry — reconciles inbound payments via memos, and links every payout to on-chain proof.",
    stack: ["Tempo", "TypeScript", "Next.js"],
    context: "Crypto World's Fair",
    hackathon: true,
    featured: true,
    image: "/projects/flowrail.webp",
    github: "https://github.com/Mofe-Bankole/Flowrail",
    demo: "https://flowrail.vercel.app",
  },
  {
    name: "Necrocell",
    status: "LIVE",
    category: "Games",
    year: 2026,
    tagline: "A Kiro-native skeleton for PS3 homebrew on the Cell processor, and the apps raised from it.",
    detail:
      "A C app loop with two drawing backends (real PS3 / RPCS3 and an SDL desktop window), a pinned PSL1GHT toolchain, an MCP server that builds, deploys and reads logs, and a console-style site you can drive with a controller.",
    stack: ["C", "PSL1GHT", "MCP", "Astro"],
    context: "Kiroween 2026 · Skeleton Crew",
    hackathon: true,
    featured: true,
    image: "/projects/necrocell.webp",
    github: "https://github.com/Mofe-Bankole/necrocell",
    demo: "https://mofe-bankole.github.io/necrocell/",
  },
  {
    name: "OpsGraph",
    status: "LIVE",
    category: "Infra & Data",
    year: 2026,
    tagline: "Delivery-ops accountability, answered as graph traversals.",
    detail:
      "An embedded Relate graph of a real logistics operation's agents, closers, orders, flags and suspensions — who is about to break a rule, why, and who is allowed to fix it.",
    stack: ["Relate", "Cypher", "MCP", "TypeScript"],
    context: "Relate by Neo4j Hackathon",
    hackathon: true,
    image: "/projects/opsgraph.webp",
    github: "https://github.com/Mofe-Bankole/opsgraph",
    demo: "https://mofe-bankole.github.io/opsgraph/",
  },
  {
    name: "Attestly",
    status: "LIVE",
    category: "Onchain",
    year: 2026,
    tagline: "Parametric insurance that pays out on proof, not promises.",
    detail:
      "Payouts triggered by FDC-attested real-world data and a risk model run inside a TEE, priced with FTSO feeds.",
    stack: ["Solidity", "Flare FDC", "TEE", "Python"],
    context: "Built on Flare",
    image: "/projects/attestly.webp",
    github: "https://github.com/Mofe-Bankole/Attestly",
    demo: "https://attestly-beige.vercel.app",
  },
  {
    name: "SuiSend",
    status: "LIVE",
    category: "Payments",
    year: 2026,
    tagline: "Send money. It earns while they wait.",
    detail:
      "Payment links that deposit into a real DeFi lending pool. The recipient claims the original amount plus the interest it earned along the way — live on Sui mainnet.",
    stack: ["Sui Move", "Next.js", "Scallop"],
    context: "Sui Overflow 2026",
    hackathon: true,
    featured: true,
    image: "/projects/suisend.webp",
    github: "https://github.com/Mofe-Bankole/SuiSend",
    demo: "https://suisend.xyz",
  },
  {
    name: "Noxmarkets",
    status: "LIVE",
    category: "Onchain",
    year: 2026,
    tagline: "A confidential prediction market — no one sees your bet until you do.",
    detail: "Sealed positions on iExec Nox so nobody can copy your pick or front-run your size.",
    stack: ["Solidity", "iExec Nox", "wagmi"],
    context: "Sepolia testnet",
    image: "/projects/noxmarkets.webp",
    github: "https://github.com/Mofe-Bankole/Noxmarkets",
    demo: "https://noxmarkets.vercel.app",
  },
  {
    name: "FinalWhistle",
    status: "LIVE",
    category: "Onchain",
    year: 2026,
    tagline: "Stake SOL on World Cup matches; an oracle settles it on-chain.",
    detail:
      "A prediction market for the 2026 World Cup. TxLINE's sports oracle resolves results and a Solana program pays out — no manual scoring.",
    stack: ["Solana", "Rust", "TypeScript"],
    context: "TxODDS World Cup Hackathon",
    hackathon: true,
    image: "/projects/finalwhistle.webp",
    github: "",
    demo: "https://finalwhistle.xyz",
  },
  {
    name: "Arez",
    status: "LIVE",
    category: "Payments",
    year: 2026,
    tagline: "Send salaries privately on Solana.",
    detail: "Privacy-preserving payroll built on Umbra, Arcium ZK and Helius.",
    stack: ["Next.js", "Umbra SDK", "Arcium"],
    context: "Solana Frontier Hackathon",
    hackathon: true,
    image: "/projects/arez.webp",
    github: "https://github.com/Mofe-Bankole/Arez",
    demo: "https://arezonsol.vercel.app",
  },
  {
    name: "Paymoji.sol",
    status: "LIVE",
    category: "Onchain",
    year: 2026,
    tagline: "Send crypto to 🦊🐬🦚, not 7xK9…mR3q.",
    detail: "Emoji-native identities on Solana, powered by SNS. Claim yours in 30 seconds.",
    stack: ["Solana", "SNS", "Next.js"],
    context: "Personal build",
    image: "/projects/paymoji.webp",
    github: "https://github.com/Mofe-Bankole/Paymoji.sol",
    demo: "https://paymoji-six.vercel.app",
  },
  {
    name: "Dotneet",
    status: "LIVE",
    category: "Onchain",
    year: 2026,
    tagline: "Get paid, keep the proof — the reputation layer for Nimiq contributors.",
    detail: "Wallet-bound .neet profiles and signed acknowledgements, served to Nimiq Pay mini apps.",
    stack: ["Nimiq", "Express", "Next.js"],
    context: "Nimiq Pay mini app",
    image: "/projects/dotneet.webp",
    github: "https://github.com/Mofe-Bankole/neet",
    demo: "https://dotneet.vercel.app",
  },
  {
    name: "Kuroscan",
    status: "LIVE",
    category: "Infra & Data",
    year: 2026,
    tagline: "A Telegram operator that reclaims idle Solana rent.",
    detail:
      "Provisions sponsored accounts, tracks them in Supabase, surfaces Kora fee-payer config and sweeps only lamports above the rent-exempt minimum.",
    stack: ["grammY", "Solana", "Kora", "Supabase"],
    context: "Personal build",
    image: "/projects/kuroscan.webp",
    github: "https://github.com/Mofe-Bankole/kuroscan",
    demo: "https://kuroscan-landing.vercel.app",
  },
  {
    name: "Lazit",
    status: "LIVE",
    category: "Onchain",
    year: 2026,
    tagline: "Learn LazorKit by using it — passkey wallets, gasless sends, swaps.",
    detail: "A hands-on playground for the LazorKit passkey SDK on Solana, with the code behind every step.",
    stack: ["LazorKit", "Solana", "Raydium"],
    context: "Personal build",
    image: "/projects/lazit.webp",
    github: "https://github.com/Mofe-Bankole/lazit",
    demo: "https://lazit.vercel.app",
  },
  {
    name: "Avax.exe",
    status: "LIVE",
    category: "Games",
    year: 2026,
    tagline: "A social command center for Avalanche gaming.",
    detail: "One profile, cross-game leaderboards, squads and tournaments across Avalanche L1s.",
    stack: ["Avalanche", "Next.js", "TypeScript"],
    context: "Avalanche ecosystem",
    image: "/projects/avaxexe.webp",
    github: "https://github.com/Mofe-Bankole/avax.exe",
    demo: "https://avax-exe.vercel.app",
  },
  {
    name: "Fempay",
    status: "LIVE",
    category: "Payments",
    year: 2026,
    tagline: "Campus money, built different. Waitlist open, launching first at LASU.",
    detail: "A campus financial companion: pay merchants, track allowance, earn rewards. three.js scenes, Supabase waitlist.",
    stack: ["Next.js", "three.js", "Supabase"],
    context: "Startup · waitlist",
    image: "/projects/fempay.webp",
    github: "https://github.com/Mofe-Bankole/fempay-waitlist",
    demo: "https://fempay-waitlist.vercel.app",
  },
  {
    name: "Demeter",
    status: "SHIPPED",
    category: "AI & Agents",
    year: 2026,
    tagline: "Pay-per-call agent that ranks DeFi yields and verifies every pool on-chain.",
    detail:
      "Scans X Layer, Base and Ethereum, scores risk on a 5-tier model, and checks every pool contract with eth_getCode before an agent moves capital.",
    stack: ["TypeScript", "A2A", "EVM"],
    context: "OKX AI Genesis Hackathon",
    hackathon: true,
    github: "https://github.com/Mofe-Bankole/GOAT",
    demo: "",
  },
  {
    name: "Nerve Pipeline",
    status: "BUILDING",
    category: "Infra & Data",
    year: 2026,
    tagline: "Yellowstone gRPC, Jito bundles and an AI retry agent.",
    detail:
      "Watches Solana in real time, builds and submits Jito bundles with dynamic tips, tracks each bundle's lifecycle and lets an LLM agent decide retries.",
    stack: ["Yellowstone gRPC", "Jito", "Fastify"],
    context: "Superteam × SOLINFRA × Jito bounty",
    hackathon: true,
    github: "https://github.com/Mofe-Bankole/Nerve",
    demo: "https://x.com/0xcryptooracle/status/2071336561627787391?s=20",
  },
  {
    name: "Nerve4j",
    status: "SHIPPED",
    category: "Infra & Data",
    year: 2026,
    tagline: "Finds the customers your brands share and who to sell to next.",
    detail: "Links every brand's orders into one Relate graph and turns it into a daily call list with the chain of records behind each lead.",
    stack: ["Relate", "Cypher", "Astro"],
    context: "Relate by Neo4j Hackathon",
    hackathon: true,
    github: "https://github.com/Mofe-Bankole/nerve4j",
    demo: "",
  },
  {
    name: "Tekumi",
    status: "SHIPPED",
    category: "AI & Agents",
    year: 2026,
    tagline: "An ElizaOS agent for indie game discovery.",
    detail: "Recommends indie games and monetizes through affiliate deals with Green Man Gaming, Fanatical and GOG.",
    stack: ["ElizaOS", "Next.js", "Docker"],
    context: "Personal build",
    github: "https://github.com/Mofe-Bankole/Tekumi",
    demo: "https://t.me/tekumi_test_bot",
  },
  {
    name: "Tudor",
    status: "SHIPPED",
    category: "Payments",
    year: 2026,
    tagline: "Telegram Mini App for P2P payment requests, priced off live FX.",
    detail: "Crypto payment requests, transaction tracking and NGN conversion inside Telegram.",
    stack: ["Python", "Telegram", "CoinGecko"],
    context: "SwiftyEx Hackfest",
    hackathon: true,
    github: "https://github.com/Mofe-Bankole/Tudor",
    demo: "",
  },
  {
    name: "Kagehama",
    status: "BUILDING",
    category: "Games",
    year: 2026,
    tagline: "A katana action game in Godot — guards, crescents and a fallen estate.",
    detail: "Original melee combat with an attack-sheet moveset and hand-built levels.",
    stack: ["Godot", "GDScript", "Shaders"],
    context: "Personal build",
    github: "https://github.com/Mofe-Bankole/Kagehama",
    demo: "",
  },
  {
    name: "Nightfall",
    status: "SHIPPED",
    category: "Onchain",
    year: 2025,
    tagline: "A private, offline-first Zcash wallet.",
    detail: "Keeps data on-device, shields funds automatically and swaps via NEAR. Testnet.",
    stack: ["Rust", "Zcash", "NEAR"],
    context: "Personal build",
    github: "https://github.com/Mofe-Bankole/nightfall",
    demo: "",
  },
  {
    name: "Sekiro",
    status: "BUILDING",
    category: "Infra & Data",
    year: 2025,
    tagline: "A BitTorrent client written from scratch in Rust.",
    detail: "Bencode parsing, a tracker client and a piece manager — networking learned from the bottom up.",
    stack: ["Rust", "Networking"],
    context: "Systems practice",
    github: "https://github.com/Mofe-Bankole/Sekiro_bittorrent",
    demo: "",
  },
  {
    name: "Task Queue",
    status: "SHIPPED",
    category: "Infra & Data",
    year: 2025,
    tagline: "A mini distributed task queue in Rust.",
    detail: "Producers, tasks and workers — the core of a job system, small enough to read in one sitting.",
    stack: ["Rust", "Concurrency"],
    context: "Systems practice",
    github: "https://github.com/Mofe-Bankole/mini_distributed_task_queue",
    demo: "",
  },
];

export type Interest = {
  ticker: string;
  name: string;
  sector: string;
  why: string;
  href: string;
};

// Companies I'm aiming for. Edit the `why` lines / links freely.
export const INTERESTS: Interest[] = [
  {
    ticker: "GROK",
    name: "Grok",
    sector: "AI",
    why: "Lauren Tan's work is the bar. I want to be part of something that great.",
    href: "https://x.ai/careers",
  },
  {
    ticker: "NVDA",
    name: "NVIDIA",
    sector: "Compute",
    why: "The one I'm grinding hardest for.",
    href: "https://www.nvidia.com/en-us/about-nvidia/careers/",
  },
  {
    ticker: "MSFT",
    name: "Microsoft",
    sector: "Big Tech",
    why: "Linux user, still. A junior SE seat, remote or onsite, would be heaven.",
    href: "https://careers.microsoft.com",
  },
  {
    ticker: "X",
    name: "X",
    sector: "Social",
    why: "My favourite platform. I basically live there.",
    href: "https://careers.x.com",
  },
  {
    ticker: "LMMA",
    name: "Lemma",
    sector: "Agents",
    why: "Agents rule.",
    href: "https://uselemma.ai",
  },
  {
    ticker: "SPOT",
    name: "Spotify",
    sector: "Streaming",
    why: "I could help with a few performance issues :)",
    href: "https://www.lifeatspotify.com",
  },
  {
    ticker: "CNN",
    name: "CNN",
    sector: "Media",
    why: "Telecommunication matters. News at that scale is infrastructure.",
    href: "https://www.cnn.com",
  },
  {
    ticker: "PS",
    name: "PlayStation",
    sector: "Gaming",
    why: "Building for players at the highest level.",
    href: "https://careers.playstation.com",
  },
];

export const ABOUT_FACTS = [
  { label: "Based in", value: "Ibadan, Nigeria" },
  { label: "Focus", value: "Solana · Sui · multi-chain agents" },
  { label: "Currently", value: "OKX AI Genesis + TxODDS hackathons" },
];

export const PRINCIPLES = [
  {
    title: "Ship first, tune later",
    body: "Working software on mainnet beats a polished deck every time. I default to shipping something real, then iterating in public.",
  },
  {
    title: "Compete on purpose",
    body: "Hackathons are a repeated game. Reputation and skill compound faster than any single prize, so I treat every entry as proof of work, not a lottery ticket.",
  },
  {
    title: "One builder, full stack",
    body: "Contracts, backend, frontend — I own the whole chain myself. Nothing gets lost in translation between people who don't talk to each other.",
  },
];

export const STACK_GROUPS = [
  {
    label: "Chains",
    items: ["Solana", "Sui", "Ethereum", "Avalanche", "Monad", "Starknet"],
  },
  {
    label: "Languages",
    items: ["TypeScript", "Rust", "Golang", "JavaScript"],
  },
  { label: "Contracts", items: ["Anchor", "Sui Move", "Polkadot"] },
  {
    label: "Backend",
    items: ["Fastify", "Node.js", "Hono.js", "Express", "Deno"],
  },
  { label: "Frontend", items: ["Next.js", "React", "Tailwind CSS"] },
  { label: "Agents", items: ["ElizaOS", "OpenRouter", "OpenCode" , "Glaze"] },
  { label: "Auth", items: ["Privy", "zkLogin", "WalletConnect"] },
];

export const TRACK_RECORD = [
  { org: "Superteam Nigeria", role: "Member" },
  { org: "Sui Overflow 2026", role: "Shipped SuiSend" },
  { org: "Solana Frontier Hackathon", role: "Entered with ECM & Arez" },
  { org: "SOLINFRA × Jito bounty", role: "Building Nerve Pipeline" },
  { org: "OKX AI Genesis Hackathon", role: "In progress — agent track" },
  { org: "FinalWhistle built for the TxODDS World Cup Hackathon", role: "Shipped" },
  { org: "Build for the Glaze App Awards", role: "In Progress" },

];

// Drop your real handles/links in below.
export const CONTACTS = [
  {
    platform: "Email",
    value: "bankoleadedotun16@gmail.com",
    href: "mailto:bankoleadedotun16@gmail.com",
    Icon: Mail,
  },
  {
    platform: "X",
    value: "@Mofe_bnks",
    href: "https://x.com/Mofe_bnks",
    Icon: FaTwitter,
  },
  {
    platform: "GitHub",
    value: "Mofe-Bankole",
    href: "https://github.com/Mofe-Bankole",
    Icon: FaGithub,
  },
  {
    platform: "Telegram",
    value: "@Mofe_banks",
    href: "https://t.me/@Mofe_banks",
    Icon: Send,
  },
  {
    platform: "WhatsApp",
    value: "Message me",
    href: "https://wa.me/2348158214901",
    Icon: MessageCircle,
  },
  {
    platform: "Discord",
    value: "lmn_3x",
    href: "https://discord.com/users/lmn_3x",
    Icon: MessageSquare,
  },
];
