import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import Image from "next/image";
import { Button } from "../ui/button";
import { Play, Star, Timer, Trophy, View } from "lucide-react";
import { GamesProps } from "./props.type";
import { useRouter } from "next/navigation";

export const games: GamesProps[] = [
  {
    id: 1,
    url: "https://apps.drimify.com/nDNexshn/",
    name: "Spin Wheel",
    description: "This is a spin wheel game",
    content: "This is a spin wheel game.",
    image: "/spin-wheel.jpg",
    time: 10,
    views: 2,
    rating: 4.5,
    hasLeaderboard: true,
  },
];

const GamePage = () => {
  const router = useRouter();
  return (
    <>
      <span className="text-md sm:text-lg md:text-xl font-semibold">
        All Games
      </span>
      <div className="my-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {games.length > 0 ? (
          games.map((game) => {
            return (
              <Card
                key={game.id}
                className="overflow-hidden cursor-pointer hover:shadow-lg transition-shadow pt-0"
              >
                <div className="relative w-full h-50 ">
                  <Image
                    src={game.image}
                    alt="game"
                    fill
                    className=" object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{game.name}</CardTitle>
                  <CardDescription>{game.description}</CardDescription>
                  <CardAction>
                    {/* <Badge>Badge</Badge> */}
                    <div className="flex flex-row gap-2">
                      <Button
                        size={"sm"}
                        className="cursor-pointer"
                        onClick={() => router.push(`/detail/${game.id}`)}
                      >
                        <Play className=" w-4 h-4" />
                      </Button>
                      {game.hasLeaderboard && (
                        <Button
                          size={"sm"}
                          className="cursor-pointer"
                          onClick={() => router.push(`/leaderboard/${game.id}`)}
                        >
                          <Trophy className=" w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <p>{game.content}</p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mt-6">
                    <div className="flex items-center gap-1">
                      <Timer className="w-4 h-4" />
                      {game.time} mins
                    </div>
                    <div className="flex items-center gap-1">
                      <View className="w-4 h-4" />
                      {game.views} views
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      {game.rating}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <p className="text-muted-foreground">No games available.</p>
        )}
      </div>
    </>
  );
};

export default GamePage;
