"use client";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trophy, Medal, Award, Crown, Star, Users, TrendingUp } from "lucide-react";
import { games } from "@/components/gamesAndMyStatsTab/games-page";
import { useRouter } from "next/navigation";
import Image from "next/image";

// Mock leaderboard data - in a real app, this would come from an API
const mockLeaderboardData = {
  1: [ // Connect 4
    { id: 1, name: "Alice Johnson", score: 2850, wins: 15, avatar: "AJ" },
    { id: 2, name: "Bob Smith", score: 2720, wins: 12, avatar: "BS" },
    { id: 3, name: "Carol Davis", score: 2650, wins: 11, avatar: "CD" },
    { id: 4, name: "David Wilson", score: 2580, wins: 10, avatar: "DW" },
    { id: 5, name: "Emma Brown", score: 2450, wins: 8, avatar: "EB" },
  ],
  3: [ // Football
    { id: 1, name: "Mike Torres", score: 3200, wins: 18, avatar: "MT" },
    { id: 2, name: "Sarah Lee", score: 3100, wins: 16, avatar: "SL" },
    { id: 3, name: "James Park", score: 2950, wins: 14, avatar: "JP" },
    { id: 4, name: "Lisa Chen", score: 2800, wins: 12, avatar: "LC" },
    { id: 5, name: "Tom Anderson", score: 2700, wins: 10, avatar: "TA" },
  ],
};

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Crown className="h-6 w-6 text-yellow-500" />;
    case 2:
      return <Medal className="h-6 w-6 text-gray-400" />;
    case 3:
      return <Award className="h-6 w-6 text-amber-600" />;
    default:
      return <Trophy className="h-5 w-5 text-gray-500" />;
  }
};

const getRankColor = (rank: number) => {
  switch (rank) {
    case 1:
      return "bg-gradient-to-r from-yellow-400 to-yellow-600";
    case 2:
      return "bg-gradient-to-r from-gray-300 to-gray-500";
    case 3:
      return "bg-gradient-to-r from-amber-400 to-amber-600";
    default:
      return "bg-gradient-to-r from-blue-400 to-blue-600";
  }
};

export default function LeaderboardPage() {
  const router = useRouter();
  const gamesWithLeaderboard = games.filter(game => game.hasLeaderboard);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            🏆 Leaderboards
          </h1>
          <p className="text-gray-600">See who's leading the pack in our games!</p>
        </div>

        {/* Games with Leaderboards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {gamesWithLeaderboard.map((game) => {
            const leaderboardData = mockLeaderboardData[game.id as keyof typeof mockLeaderboardData] || [];
            
            return (
              <Card key={game.id} className="overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                      <Image
                        src={game.image}
                        alt={game.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="flex items-center gap-2">
                        {game.name}
                        <Trophy className="h-5 w-5 text-yellow-500" />
                      </CardTitle>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Users className="h-4 w-4" />
                          {leaderboardData.length} players
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-4 w-4" />
                          Active
                        </div>
                      </div>
                    </div>
                    <Button
                      onClick={() => router.push(`/leaderboard/${game.id}`)}
                      size="sm"
                      className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                      View Full
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {leaderboardData.slice(0, 3).map((player, index) => {
                      const rank = index + 1;
                      return (
                        <div
                          key={player.id}
                          className={`flex items-center gap-3 p-3 rounded-lg ${
                            rank <= 3 ? 'bg-gradient-to-r from-gray-50 to-gray-100 border border-gray-200' : 'bg-gray-50'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            {getRankIcon(rank)}
                            <span className="font-bold text-lg text-gray-700">#{rank}</span>
                          </div>
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${
                            getRankColor(rank)
                          }`}>
                            {player.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="font-semibold text-gray-800">{player.name}</div>
                            <div className="text-sm text-gray-600">{player.wins} wins</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-lg text-gray-800">{player.score.toLocaleString()}</div>
                            <div className="text-xs text-gray-500">points</div>
                          </div>
                        </div>
                      );
                    })}
                    {leaderboardData.length > 3 && (
                      <div className="text-center pt-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => router.push(`/leaderboard/${game.id}`)}
                          className="text-purple-600 hover:text-purple-700"
                        >
                          View {leaderboardData.length - 3} more players
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Overall Stats */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6 text-center">
              <Trophy className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">156</h3>
              <p className="text-gray-600">Total Players</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Star className="h-12 w-12 text-purple-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">2,847</h3>
              <p className="text-gray-600">Games Played</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">89%</h3>
              <p className="text-gray-600">Active Rate</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}