import { Button } from "../ui/button";
import { GamesAndMyStatsTabProps } from "./props.type";

const TabButton = ({ activeTab, setActiveTab }: GamesAndMyStatsTabProps) => {
  return (
    <>
      <div className="fixed bottom-0 left-0 right-0  bg-gradient-to-t from-background to-background/0" />
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center bg-background/50 backdrop-blur-lg border rounded-full z-10">
        <Button
          variant={"link"}
          className={`cursor-pointer w-[140px] sm:w-[250px] md:w-[300px] ${
            activeTab === "stats" ? "opacity-30" : ""
          }`}
          onClick={() => setActiveTab("games")}
        >
          Games
        </Button>
        <span>|</span>
        <Button
          variant={"link"}
          className={`cursor-pointer w-[140px] sm:w-[250px] md:w-[300px] ${
            activeTab === "games" ? "opacity-30" : ""
          }`}
          onClick={() => setActiveTab("stats")}
        >
          My Stats
        </Button>
      </div>
    </>
  );
};

export default TabButton;
