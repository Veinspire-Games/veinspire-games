export const services = [
  { id: "full-game", title: "Full game development", description: "Take a game from concept and an initial playable build through production, with clear milestones and deliverables." },
  { id: "playable-builds", title: "Prototypes, demos & vertical slices", description: "Test a mechanic, show a playable loop, or bring a representative fragment to the quality you want for the game." },
  { id: "co-development", title: "Co-development", description: "Build and integrate a defined part of your game, such as levels, quests or gameplay systems." },
] as const;

export type ServiceId = typeof services[number]["id"];
export type WorkFilter = ServiceId | "studio-rd";
export type PortfolioCase = {
  id: string;
  title: string;
  label: string;
  services: readonly WorkFilter[];
  engine: string;
  platform?: string;
  description: string;
  image: string;
  details?: readonly string[];
};

export const portfolio: PortfolioCase[] = [
  {
    id: "stylized-melee-action",
    title: "Stylized Melee Action Game",
    label: "Full game development",
    services: ["full-game"],
    engine: "Unreal Engine",
    platform: "PC",
    description: "We took a close-combat action game from a playable slice through full production. Our work covered combat and progression systems, level design, 3D art and animation, UI, audio, QA and localisation.",
    image: "/assets/design/melee.webp",
  },
  {
    id: "stylized-2-5d-platformer",
    title: "Stylized 2.5D Platformer Vertical Slice",
    label: "Vertical slice",
    services: ["playable-builds"],
    engine: "Unreal Engine",
    description: "We built a complete playable slice around responsive platforming, ability-based traversal and branching exploration. The slice brought together level puzzles, original visuals, animation and audio.",
    image: "/assets/design/platformer.webp",
  },
  {
    id: "open-world-rpg-content",
    title: "Open-World RPG Content Delivery",
    label: "Co-development",
    services: ["co-development"],
    engine: "Unreal Engine 5",
    platform: "PC",
    description: "We integrated locations, points of interest and quests into an existing RPG, connecting the new content to the client’s scripting, triggers and navigation.",
    image: "/assets/design/open-world-rpg.webp",
  },
  {
    id: "mobile-match-3",
    title: "Mobile Match-3 Game",
    label: "Full game development",
    services: ["full-game"],
    engine: "Unity",
    platform: "Android and iOS",
    description: "We took a match-3 game from its initial playable demo through production. The work included the core puzzle loop, boosters, difficulty progression, an in-app economy and analytics integration.",
    image: "/assets/design/match-3.webp",
  },
  {
    id: "first-person-horror",
    title: "First-Person Horror Production",
    label: "Production partnership",
    services: ["co-development"],
    engine: "Unity",
    platform: "PC",
    description: "We handled gameplay and narrative design, interactive systems, UI, sound and technical delivery from the vertical slice through production. The client’s team created the art.",
    image: "/assets/design/first-person-horror.webp",
  },
  {
    id: "mobile-tactical-shooter",
    title: "Mobile Tactical Shooter Demo",
    label: "Playable demo",
    services: ["playable-builds"],
    engine: "Unity",
    platform: "Android and iOS",
    description: "We built a playable mobile PvP demo that combined character abilities, multiplayer maps, touch controls, UI and networked gameplay.",
    image: "/assets/design/mobile-tactical.webp",
  },
  {
    id: "competitive-multiplayer-shooter",
    title: "Competitive Multiplayer Shooter Demo",
    label: "Playable demo & co-development",
    services: ["playable-builds", "co-development"],
    engine: "Unreal Engine",
    platform: "PC",
    description: "We delivered a playable PC demo with competitive game modes and a multiplayer map. During co-development, we refined combat and multiplayer rules, added maps and supported performance work.",
    image: "/assets/design/competitive-shooter.webp",
  },
  {
    id: "choice-driven-horror-adventure",
    title: "Choice-Driven Horror Adventure Demo",
    label: "Playable demo",
    services: ["playable-builds"],
    engine: "Unreal Engine",
    description: "We built a playable narrative demo with branching dialogue, cinematic interactions, timed inputs and temporary voice-over.",
    image: "/assets/design/choice-horror.webp",
  },
  {
    id: "mobile-hero-collector-rpg",
    title: "Mobile Hero-Collector RPG Vertical Slice",
    label: "Vertical slice",
    services: ["playable-builds"],
    engine: "Unreal Engine",
    platform: "Android",
    description: "We developed a playable slice that brought together turn-based combat, team-building, hero progression and a sample PvE campaign.",
    image: "/assets/design/hero-collector.webp",
  },
  {
    id: "survival-game-vertical-slice",
    title: "Survival Game Vertical Slice",
    label: "Co-development & vertical slice",
    services: ["co-development", "playable-builds"],
    engine: "Unreal Engine 5",
    description: "We contributed to a playable survival slice covering resource gathering, crafting and survival, with inventory and HUD integration.",
    image: "/assets/design/survival.webp",
  },
];

export const ownGame = {
  title: "Untitled Detective Visual Novel",
  stage: "Vertical slice in development",
  image: "/assets/design/detective.webp",
  logline: "A homicide detective’s first case leads him into a wider criminal network. The way he investigates shapes the case and the relationships he depends on.",
  description: "An original Veinspire Games project about a homicide detective whose first case leads him into a wider criminal network. The way he investigates shapes the case and the relationships he depends on.",
};
