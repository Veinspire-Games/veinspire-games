export const services = [
  { id: "full-game", title: "Full Game Development", description: "Take a game from concept and an initial playable build through production. We agree on the scope and milestones up front, then handle the design, engineering, art, audio and QA included in that scope." },
  { id: "playable-builds", title: "Prototypes, Demos & Vertical Slices", description: "Test a core mechanic, demonstrate a gameplay loop, or show how a representative part of the game comes together in a playable build." },
  { id: "co-development", title: "Co-Development", description: "Give us a defined part of an existing game. We build levels, quests or gameplay systems and integrate them into your project." },
] as const;

export type ServiceId = typeof services[number]["id"];
export type PortfolioCase = {
  id: string;
  title: string;
  label: string;
  services: readonly ServiceId[];
  engine: string;
  platform?: string;
  description: string;
  image?: string;
  featured?: boolean;
};

export const portfolio: PortfolioCase[] = [
  {
    id: "stylized-melee-action",
    title: "Stylized Melee Action Game",
    label: "Full Game Development",
    services: ["full-game"],
    engine: "Unreal Engine",
    platform: "PC",
    description: "We took a close-combat action game from a playable slice through full production. Our work covered combat and progression systems, level design, 3D art and animation, UI, audio, QA and localisation.",
    featured: true,
  },
  {
    id: "stylized-2-5d-platformer",
    title: "Stylized 2.5D Platformer Vertical Slice",
    label: "Vertical Slice",
    services: ["playable-builds"],
    engine: "Unreal Engine",
    description: "We built a complete playable slice around responsive platforming, ability-based traversal and branching exploration. The slice brought together level puzzles, original visuals, animation and audio.",
    featured: true,
  },
  {
    id: "open-world-rpg-content",
    title: "Open-World RPG Content Delivery",
    label: "Co-Development",
    services: ["co-development"],
    engine: "Unreal Engine 5",
    platform: "PC",
    description: "We integrated locations, points of interest and quests into an existing RPG, connecting the new content to the client’s scripting, triggers and navigation.",
    image: "/assets/projects/project11.jpg",
    featured: true,
  },
  {
    id: "mobile-match-3",
    title: "Mobile Match-3 Game",
    label: "Full Game Development",
    services: ["full-game"],
    engine: "Unity",
    platform: "Android and iOS",
    description: "We took a match-3 game from its initial playable demo through production. The work included the core puzzle loop, boosters, difficulty progression, an in-app economy and analytics integration.",
  },
  {
    id: "first-person-horror",
    title: "First-Person Horror Production",
    label: "Production Partnership",
    services: ["co-development"],
    engine: "Unity",
    platform: "PC",
    description: "We handled gameplay and narrative design, interactive systems, UI, sound and technical delivery from the vertical slice through production. The client’s team created the art.",
  },
  {
    id: "mobile-tactical-shooter",
    title: "Mobile Tactical Shooter Demo",
    label: "Playable Demo",
    services: ["playable-builds"],
    engine: "Unity",
    platform: "Android and iOS",
    description: "We built a playable mobile PvP demo that combined character abilities, multiplayer maps, touch controls, UI and networked gameplay.",
  },
  {
    id: "competitive-multiplayer-shooter",
    title: "Competitive Multiplayer Shooter Demo",
    label: "Playable Demo & Co-Development",
    services: ["playable-builds", "co-development"],
    engine: "Unreal Engine",
    platform: "PC",
    description: "We delivered a playable PC demo with competitive game modes and a multiplayer map. During co-development, we refined combat and multiplayer rules, added maps and supported performance work.",
  },
  {
    id: "choice-driven-horror-adventure",
    title: "Choice-Driven Horror Adventure Demo",
    label: "Playable Demo",
    services: ["playable-builds"],
    engine: "Unreal Engine",
    description: "We built a playable narrative demo with branching dialogue, cinematic interactions, timed inputs and temporary voice-over.",
  },
  {
    id: "mobile-hero-collector-rpg",
    title: "Mobile Hero-Collector RPG Vertical Slice",
    label: "Vertical Slice",
    services: ["playable-builds"],
    engine: "Unreal Engine",
    platform: "Android",
    description: "We developed a playable slice that brought together turn-based combat, team-building, hero progression and a sample PvE campaign.",
  },
  {
    id: "survival-game-vertical-slice",
    title: "Survival Game Vertical Slice",
    label: "Co-Development & Vertical Slice",
    services: ["co-development", "playable-builds"],
    engine: "Unreal Engine 5",
    description: "We contributed to a playable survival slice covering resource gathering, crafting and survival, with inventory and HUD integration.",
    image: "/assets/projects/project12.jpg",
  },
];

export const ownGame = {
  title: "Untitled Detective Visual Novel",
  stage: "Vertical slice in development",
  description: "An original Veinspire Games project about a homicide detective whose first case leads him into a wider criminal network. The way he investigates shapes the case and the relationships he depends on.",
};
