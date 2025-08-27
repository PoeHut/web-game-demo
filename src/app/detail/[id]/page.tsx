"use client";

import { useParams } from "next/navigation";
import { games } from "@/components/gamesAndMyStatsTab/games-page";
import GameWidget from "@/components/gameWidget";

const Detail = () => {
  const param = useParams();
  const game = games.find((game) => game.id === Number(param.id));

  return <GameWidget url={game?.url ?? ""} session_uid="abank123" />;
};

export default Detail;
