export type User = {
  id: string;
  username: string;
  email: string;
  avatar: string;
  level: number;
  xp: number;
  rank: string;
  rating: number;
  createdAt: Date;
};

export type PlayerStats = {
  matchesPlayed: number;
  wins: number;
  losses: number;
  kills: number;
  deaths: number;
  assists: number;
  headshots: number;
  accuracy: number;
  winRate: number;
  headshotPercentage: number;
  kdRatio: number;
};

export type Achievement = {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  unlockedAt?: Date;
  xpReward: number;
};

export type Challenge = {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  xpReward: number;
  completed: boolean;
  claimed: boolean;
};

export type Match = {
  id: string;
  mode: GameMode;
  map: string;
  date: Date;
  duration: number;
  result: "win" | "loss" | "draw";
  kills: number;
  deaths: number;
  assists: number;
  score: number;
  xpEarned: number;
};

export type Friend = {
  id: string;
  username: string;
  avatar: string;
  level: number;
  rank: string;
  status: "online" | "in-game" | "offline";
  lastSeen?: Date;
};

export type Message = {
  id: string;
  senderId: string;
  senderUsername: string;
  senderAvatar: string;
  content: string;
  timestamp: Date;
  type: "global" | "party" | "private";
  receiverId?: string;
};

export type PartyMember = {
  userId: string;
  username: string;
  avatar: string;
  level: number;
  ready: boolean;
  isLeader: boolean;
};

export type Party = {
  id: string;
  leaderId: string;
  members: PartyMember[];
  createdAt: Date;
};

export type StoreItem = {
  id: string;
  name: string;
  description: string;
  type: "skin" | "weapon" | "emote" | "bundle";
  category: string;
  price: number;
  currency: "coins" | "premium";
  image: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
  owned: boolean;
  equipped: boolean;
};

export type Rank =
  | "Bronze"
  | "Silver"
  | "Gold"
  | "Platinum"
  | "Diamond"
  | "Master"
  | "Champion";

export type GameMode =
  | "Deathmatch"
  | "Team Deathmatch"
  | "Capture The Flag"
  | "Domination"
  | "Free For All";

export type LeaderboardEntry = {
  rank: number;
  userId: string;
  username: string;
  avatar: string;
  level: number;
  rankBadge: Rank;
  rating: number;
  wins: number;
  kills: number;
  kdRatio: number;
};

export type Notification = {
  id: string;
  type: "friend_request" | "match_invite" | "achievement" | "reward" | "info";
  title: string;
  description: string;
  read: boolean;
  timestamp: Date;
  actionUrl?: string;
};

export type GameSettings = {
  graphics: {
    quality: "Low" | "Medium" | "High" | "Ultra";
    resolution: string;
    shadows: boolean;
    effects: boolean;
    vsync: boolean;
    fpsLimit: number;
  };
  audio: {
    masterVolume: number;
    musicVolume: number;
    effectsVolume: number;
    voiceVolume: number;
  };
  controls: {
    mouseSensitivity: number;
    invertY: boolean;
    keyBindings: Record<string, string>;
  };
  accessibility: {
    colorblindMode: "None" | "Protanopia" | "Deuteranopia" | "Tritanopia";
    subtitles: boolean;
    uiScale: number;
  };
};

export type DashboardStats = {
  totalPlayers: number;
  activePlayers: number;
  matchesPlayed: number;
  totalKills: number;
};
