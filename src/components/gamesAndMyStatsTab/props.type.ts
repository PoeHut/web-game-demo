export type TabType = "games" | "stats";

export interface GamesAndMyStatsTabProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export interface GamesProps {
  id: number;
  url?: string;
  name: string;
  description: string;
  content: string;
  image: string;
  time: number;
  views: number;
  rating: number;
  hasLeaderboard: boolean;
}
