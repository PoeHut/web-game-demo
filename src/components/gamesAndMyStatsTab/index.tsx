"use client";

import { useState } from "react";
import GamePage from "./games-page";
import StatsPage from "./stats-page";
import TabButton from "./tab-button";
import { TabType } from "./props.type";

const GamesAndMyStatsTab = () => {
  const [activeTab, setActiveTab] = useState<TabType>("games");
  return (
    <div className="relative mt-4">
      {activeTab === "games" && <GamePage />}
      {activeTab === "stats" && <StatsPage />}

      <TabButton activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default GamesAndMyStatsTab;
