import { Mail, Send, MessageCircle, MessageSquare } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";

export type Project = {
  name: string;
  status: "LIVE" | "SHIPPED" | "BUILDING" | "IN PROGRESS";
  detail: string;
  stack: string[];
  meta: string;
  github: string;
  demo: string;
};

// Drop your links in below — leave "" to hide that link on a row.
export const PROJECTS: Project[] = [
  {
    name: "SuiSend",
    status: "LIVE",
    detail: "Payment links with built-in yield generation via Scallop.",
    stack: ["Sui Move", "Next.js", "Scallop"],
    meta: "Sui Overflow 2026 · mainnet",
    github: "https://github.com/Mofe-Bankole/SuiSend",
    demo: "https://suisend.xyz",
  },
  {
    name: "Nerve Pipeline",
    status: "BUILDING",
    detail:
      "Solana infra combining Yellowstone gRPC, Jito MEV bundles, and an AI retry agent.",
    stack: ["Yellowstone gRPC", "Jito", "AI agent"],
    meta: "Superteam × SOLINFRA × Jito bounty",
    github: "https://github.com/Mofe-Bankole/Nerve",
    demo: "https://x.com/0xcryptooracle/status/2071336561627787391?s=20",
  },
  {
    name: "Tekumi",
    status: "SHIPPED",
    detail:
      "ElizaOS agent for indie game discovery, monetized via affiliate deals.",
    stack: ["ElizaOS", "Next.js", "Docker"],
    meta: "Green Man Gaming · Fanatical · GOG",
    github: "https://github.com/Mofe-Bankole/Tekumi",
    demo: "",
  },
  {
    name: "Arez",
    status: "SHIPPED",
    detail: "Privacy-preserving payroll built on Umbra, Arcium ZK, and Helius.",
    stack: ["Next.js", "Umbra SDK", "Arcium"],
    meta: "Solana Frontier Hackathon",
    github: "https://github.com/Mofe-Bankole/Arez",
    demo: "https://arezonsol.vercel.app/",
  },
  {
    name: "paymoji.sol",
    status: "SHIPPED",
    detail: "A naming and identity dApp for Solana wallets.",
    stack: ["Solana", "Next.js", "Tailwind"],
    meta: "Personal build",
    github: "https://github.com/Mofe-Bankole/Paymoji.sol",
    demo: "https://paymoji-six.vercel.app/",
  },
  {
    name: "Tudor",
    status: "SHIPPED",
    detail:
      "Telegram Mini App for NGN conversion, priced off live FX and crypto rates.",
    stack: ["Next.js", "GrammY", "CoinGecko API"],
    meta: "Hackathon build",
    github: "https://github.com/Mofe-Bankole/Tudor",
    demo: "",
  },
  {
    name: "OKX AI Genesis — agent track",
    status: "IN PROGRESS",
    detail: "A pay-per-call AI agent that scans DeFi protocols across X Layer, Base, and Ethereum and returns ranked, risk-scored yield opportunities with on-chain contract verification.",
    stack: ["Agent Service Provider", "TypeScript"],
    meta: "Deadline · Jul 27, 2026",
    github: "",
    demo: "",
  },
  {
    name: "Finalwhistle",
    status: "SHIPPED",
    detail: "FinalWhistle is a decentralized prediction market platform for the 2026 FIFA World Cup, built on Solana. Users stake SOL on match outcomes (winner, over/under, both teams to score). Match results are resolved via TxLINE’s sports data oracle, and payouts execute trustlessly on-chain.",
    stack: ["Prediction markets", "TypeScript"],
    meta: "Deadline · Jul 29, 2026",
    github: "https://github.com/Mofe-Bankole/FinalWhistle",
    demo: "https://finalwhistle.xyz/",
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
