"use client";

import React, { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { games } from "@/components/gamesAndMyStatsTab/games-page";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Trophy, 
  Medal, 
  Award, 
  Crown, 
  ArrowLeft, 
  Calendar,
  Target,
  Zap,
  Users,
  Filter
} from "lucide-react";
import Image from "next/image";

// Mock detailed leaderboard data
const mockDetailedLeaderboardData = {
  1: [ // Connect 4
    { id: 1, name: "Alice Johnson", score: 2850, wins: 15, losses: 3, winRate: 83.3, lastPlayed: "2024-01-15", avatar: "AJ", streak: 5 },
    { id: 2, name: "Bob Smith", score: 2720, wins: 12, losses: 4, winRate: 75.0, lastPlayed: "2024-01-14", avatar: "BS", streak: 3 },
    { id: 3, name: "Carol Davis", score: 2650, wins: 11, losses: 5, winRate: 68.8, lastPlayed: "2024-01-13", avatar: "CD", streak: 2 },
    { id: 4, name: "David Wilson", score: 2580, wins: 10, losses: 6, winRate: 62.5, lastPlayed: "2024-01-12", avatar: "DW", streak: 1 },
    { id: 5, name: "Emma Brown", score: 2450, wins: 8, losses: 7, winRate: 53.3, lastPlayed: "2024-01-11", avatar: "EB", streak: 0 },
    { id: 6, name: "Frank Miller", score: 2380, wins: 9, losses: 8, winRate: 52.9, lastPlayed: "2024-01-10", avatar: "FM", streak: 1 },
    { id: 7, name: "Grace Lee", score: 2320, wins: 7, losses: 8, winRate: 46.7, lastPlayed: "2024-01-09", avatar: "GL", streak: 0 },
    { id: 8, name: "Henry Kim", score: 2250, wins: 6, losses: 9, winRate: 40.0, lastPlayed: "2024-01-08", avatar: "HK", streak: 0 },
  ],
  3: [ // Football
    { id: 1, name: "Mike Torres", score: 3200, wins: 18, losses: 2, winRate: 90.0, lastPlayed: "2024-01-15", avatar: "MT", streak: 7 },
    { id: 2, name: "Sarah Lee", score: 3100, wins: 16, losses: 4, winRate: 80.0, lastPlayed: "2024-01-14", avatar: "SL", streak: 4 },
    { id: 3, name: "James Park", score: 2950, wins: 14, losses: 6, winRate: 70.0, lastPlayed: "2024-01-13", avatar: "JP", streak: 2 },
    { id: 4, name: "Lisa Chen", score: 2800, wins: 12, losses: 8, winRate: 60.0, lastPlayed: "2024-01-12", avatar: "LC", streak: 1 },
    { id: 5, name: "Tom Anderson", score: 2700, wins: 10, losses: 10, winRate: 50.0, lastPlayed: "2024-01-11", avatar: "TA", streak: 0 },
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
      return <span className="text-lg font-bold text-gray-600">#{rank}</span>;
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

const Detail = () => {
  const param = useParams();
  const router = useRouter();
  const [filter, setFilter] = useState<'all' | 'top10' | 'active'>('all');
  
  const game = games.find((game) => game.id === Number(param.id));
  const leaderboardData = mockDetailedLeaderboardData[Number(param.id) as keyof typeof mockDetailedLeaderboardData] || [];
  
  const filteredData = () => {
    switch (filter) {
      case 'top10':
        return leaderboardData.slice(0, 10);
      case 'active':
        return leaderboardData.filter(player => 
          new Date(player.lastPlayed) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
        );
      default:
        return leaderboardData;
    }
  };

  if (!game) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Game Not Found</h1>
          <Button onClick={() => router.push('/leaderboard')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Leaderboards
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => router.push('/leaderboard')}
            className="mb-4 hover:bg-white/50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to All Leaderboards
          </Button>
          
          <div className="flex items-center gap-6">
            <div className="relative w-20 h-20 rounded-xl overflow-hidden shadow-lg">
              <Image
                src={game.image}
                alt={game.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                {game.name} Leaderboard
              </h1>
              <p className="text-gray-600 mt-2">{game.description}</p>
              <div className="flex items-center gap-4 mt-3">
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {leaderboardData.length} Players
                </Badge>
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Trophy className="h-3 w-3" />
                  Active Competition
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-600 mr-2">Filter:</span>
            <Button
              variant={filter === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('all')}
            >
              All Players
            </Button>
            <Button
              variant={filter === 'top10' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('top10')}
            >
              Top 10
            </Button>
            <Button
              variant={filter === 'active' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter('active')}
            >
              Active This Week
            </Button>
          </div>
        </div>

        {/* Leaderboard */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-yellow-500" />
              Rankings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredData().map((player, index) => {
                const rank = leaderboardData.findIndex(p => p.id === player.id) + 1;
                return (
                  <div
                    key={player.id}
                    className={`flex items-center gap-4 p-4 rounded-lg border transition-all hover:shadow-md ${
                      rank <= 3 
                        ? 'bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200' 
                        : 'bg-white border-gray-200 hover:border-purple-200'
                    }`}
                  >
                    {/* Rank */}
                    <div className="flex items-center justify-center w-12">
                      {getRankIcon(rank)}
                    </div>

                    {/* Avatar */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                      getRankColor(rank)
                    }`}>
                      {player.avatar}
                    </div>

                    {/* Player Info */}
                    <div className="flex-1">
                      <div className="font-semibold text-lg text-gray-800">{player.name}</div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Target className="h-3 w-3" />
                          {player.wins}W - {player.losses}L
                        </div>
                        <div className="flex items-center gap-1">
                          <Zap className="h-3 w-3" />
                          {player.winRate}% Win Rate
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date(player.lastPlayed).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="text-right">
                      <div className="font-bold text-xl text-gray-800">{player.score.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">points</div>
                      {player.streak > 0 && (
                        <Badge variant="secondary" className="mt-1 text-xs">
                          🔥 {player.streak} streak
                        </Badge>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Game Widget */}
        <div className="mt-8">
          <Card>
            <CardHeader>
              <CardTitle>Play Now</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <p className="text-gray-600 mb-4">Ready to climb the leaderboard?</p>
                <Button 
                  onClick={() => router.push(`/detail/${game.id}`)}
                  size="lg"
                  className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  <Trophy className="h-5 w-5 mr-2" />
                  Play {game.name}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Detail;
