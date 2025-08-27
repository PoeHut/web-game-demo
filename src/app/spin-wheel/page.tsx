"use client";
import React, { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import {
  Trash2,
  Plus,
  Trophy,
  Sparkles,
  CheckCircle,
  Edit2,
  Check,
  X,
  Share2,
  Facebook,
  Twitter,
  MessageCircle,
} from "lucide-react";
import dynamic from "next/dynamic";

const Wheel = dynamic(
  () => import("react-custom-roulette").then((mod) => mod.Wheel),
  {
    ssr: false,
  },
);

interface WheelItem {
  option: string;
  style: {
    backgroundColor?: string;
    textColor?: string;
  };
  image?: any;
}

const defaultColors = [
  "#FF6B6B",
  "#45B7D1",
  "#45B7D1",
  "#96CEB4",
  "#FFEAA7",
  "#DDA0DD",
  "#98D8C8",
  "#F7DC6F",
  "#BB8FCE",
  "#85C1E9",
  "#F8C471",
];

const initialData: WheelItem[] = [
  {
    option: "🎁 Free Gift",
    image: {
      uri: "/APlusLogo.png",
      sizeMultiplier: 0.5,
      offsetY: 80,
      //landscape: true,
    },
    style: { backgroundColor: "#FFF", textColor: "#fff" },
  },
  {
    option: "💫500 Points",
    style: { backgroundColor: "#96CEB4", textColor: "#fff" },
  },
  {
    option: "🎯 Thank You",
    style: { backgroundColor: "#45B7D1", textColor: "#fff" },
  },
  {
    option: "💫500 Points",
    style: { backgroundColor: "#96CEB4", textColor: "#fff" },
  },
  {
    option: "🎯 Thank You",
    style: { backgroundColor: "#45B7D1", textColor: "#fff" },
  },
  {
    option: "💫500 Points",
    style: { backgroundColor: "#96CEB4", textColor: "#fff" },
  },
  {
    option: "🎯 Thank You",
    style: { backgroundColor: "#45B7D1", textColor: "#fff" },
  },
  {
    option: "💫500 Points",
    style: { backgroundColor: "#96CEB4", textColor: "#fff" },
  },
  {
    option: "🎯 Thank You",
    style: { backgroundColor: "#45B7D1", textColor: "#fff" },
  },
  {
    option: "💫500 Points",
    style: { backgroundColor: "#96CEB4", textColor: "#fff" },
  },
  // {
  //   option: "🎯 Thank You",
  //   style: { backgroundColor: "#45B7D1", textColor: "#fff" },
  // },
  // {
  //   option: "💫500 Points",
  //   style: { backgroundColor: "#96CEB4", textColor: "#fff" },
  // },
];

// Mock leaderboard data for spin wheel
const spinWheelLeaderboard = [
  {
    id: 1,
    name: "Alice Johnson",
    spins: 45,
    bigWins: 8,
    avatar: "AJ",
    lastWin: "🏆 Grand Prize",
  },
  {
    id: 2,
    name: "Bob Smith",
    spins: 38,
    bigWins: 6,
    avatar: "BS",
    lastWin: "🎁 Free Gift",
  },
  {
    id: 3,
    name: "Carol Davis",
    spins: 32,
    bigWins: 5,
    avatar: "CD",
    lastWin: "💫 Bonus Points",
  },
  {
    id: 4,
    name: "David Wilson",
    spins: 28,
    bigWins: 4,
    avatar: "DW",
    lastWin: "🏆 Grand Prize",
  },
  {
    id: 5,
    name: "Emma Brown",
    spins: 25,
    bigWins: 3,
    avatar: "EB",
    lastWin: "🎁 Free Gift",
  },
];

export default function SpinWheel() {
  const [wheelData, setWheelData] = useState<WheelItem[]>(initialData);
  const [mustSpin, setMustSpin] = useState(false);
  const [prizeNumber, setPrizeNumber] = useState(0);
  const [newItem, setNewItem] = useState("");
  const [newItemColor, setNewItemColor] = useState(defaultColors[0]);
  const [result, setResult] = useState<string | null>(null);
  const [spinHistory, setSpinHistory] = useState<string[]>([]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");
  const [editingColor, setEditingColor] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  const handleSpinClick = () => {
    if (!mustSpin && wheelData.length > 0) {
      const newPrizeNumber = Math.floor(Math.random() * wheelData.length);
      // console.log(`Spinning to prize number: ${newPrizeNumber}`);
      setPrizeNumber(newPrizeNumber);
      setMustSpin(true);
      setIsSpinning(true);
      setResult(null);
    }
  };

  const handleStopSpinning = () => {
    setMustSpin(false);
    setIsSpinning(false);
    const winner = wheelData[prizeNumber]?.option;
    if (winner) {
      setResult(winner);
      setShowAlert(true);
      setSpinHistory((prev) => [winner, ...prev.slice(0, 9)]); // Keep last 10 results
    }
  };

  const addItem = () => {
    if (newItem.trim() && wheelData.length < 12) {
      const newWheelItem: WheelItem = {
        option: newItem.trim(),
        style: {
          backgroundColor: newItemColor,
          textColor: "#fff",
        },
      };
      setWheelData([...wheelData, newWheelItem]);
      setNewItem("");
      // Cycle to next color for convenience
      const nextColorIndex =
        (defaultColors.indexOf(newItemColor) + 1) % defaultColors.length;
      setNewItemColor(defaultColors[nextColorIndex]);
    }
  };

  const removeItem = (index: number) => {
    if (wheelData.length > 2) {
      // Keep at least 2 items
      setWheelData(wheelData.filter((_, i) => i !== index));
      if (editingIndex === index) {
        setEditingIndex(null);
      }
    }
  };

  const startEditing = (index: number) => {
    setEditingIndex(index);
    setEditingText(wheelData[index].option);
    setEditingColor(wheelData[index].style.backgroundColor ?? "");
  };

  const saveEdit = () => {
    if (editingIndex !== null && editingText.trim()) {
      const updatedData = [...wheelData];
      updatedData[editingIndex] = {
        ...updatedData[editingIndex],
        option: editingText.trim(),
        style: {
          ...updatedData[editingIndex].style,
          backgroundColor: editingColor,
        },
      };
      setWheelData(updatedData);
      setEditingIndex(null);
      setEditingText("");
      setEditingColor("");
    }
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditingText("");
    setEditingColor("");
  };

  const shareToFacebook = () => {
    const text = `🎉 I just won "${result}" on the Spin Wheel! Try your luck too!`;
    const url = window.location.href;
    const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      url,
    )}&quote=${encodeURIComponent(text)}`;
    window.open(facebookUrl, "_blank", "width=600,height=400");
  };

  const shareToTwitter = () => {
    const text = `🎉 I just won "${result}" on the Spin Wheel! Try your luck too!`;
    const url = window.location.href;
    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
      text,
    )}&url=${encodeURIComponent(url)}`;
    window.open(twitterUrl, "_blank", "width=600,height=400");
  };

  const shareToWhatsApp = () => {
    const text = `🎉 I just won "${result}" on the Spin Wheel! Try your luck too! ${window.location.href}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");
  };

  const copyToClipboard = async () => {
    const text = `🎉 I just won "${result}" on the Spin Wheel! Try your luck too! ${window.location.href}`;
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied to clipboard!");
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      addItem();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
            🎡 Spin the Wheel
          </h1>
          <p className="text-gray-600">Add your items and spin to win!</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Wheel Section */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex flex-col items-center">
                {/* Wheel Container */}
                <div className="relative mb-8">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full blur-xl opacity-20 scale-110"></div>
                  <div className="relative bg-white rounded-full p-4 shadow-2xl">
                    {wheelData.length > 0 ? (
                      <Wheel
                        mustStartSpinning={mustSpin}
                        prizeNumber={prizeNumber}
                        data={wheelData}
                        onStopSpinning={handleStopSpinning}
                        backgroundColors={wheelData.map(
                          (item) => item.style.backgroundColor ?? "#FFFFFF",
                        )}
                        textColors={wheelData.map(
                          (item) => item.style.textColor ?? "#000000",
                        )}
                        outerBorderColor="#e2e8f0"
                        radiusLineColor="#cbd5e1"
                        fontSize={14}
                        spinDuration={0.5}
                        textDistance={60}
                      />
                    ) : (
                      <div className="w-80 h-80 rounded-full border-4 border-dashed border-gray-300 flex items-center justify-center">
                        <p className="text-gray-500">
                          Add items to start spinning!
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 items-center">
                  <Button
                    onClick={handleSpinClick}
                    disabled={mustSpin || wheelData.length === 0}
                    size="lg"
                    className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-3 text-lg font-semibold shadow-lg transform transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {isSpinning ? (
                      <>
                        <Sparkles className="mr-2 h-5 w-5 animate-spin" />
                        Spinning...
                      </>
                    ) : (
                      <>
                        <Trophy className="mr-2 h-5 w-5" />
                        SPIN THE WHEEL
                      </>
                    )}
                  </Button>

                  <Button
                    onClick={() => setShowLeaderboard(true)}
                    variant="outline"
                    size="lg"
                    className="border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white px-6 py-3 text-lg font-semibold shadow-lg transform transition-all duration-200 hover:scale-105"
                  >
                    <Trophy className="mr-2 h-5 w-5" />
                    LEADERBOARD
                  </Button>
                </div>

                {/* Result Display */}
                {result && showAlert && (
                  <div className="mt-6 w-full max-w-md">
                    <Alert
                      variant="success"
                      className="border-2 border-green-400 bg-gradient-to-r from-green-50 to-emerald-50 shadow-lg "
                    >
                      <div className="flex justify-between">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5" />
                          <AlertTitle className="text-green-800 font-bold text-lg flex items-center gap-2">
                            Congratulations!
                          </AlertTitle>
                        </div>
                        <X
                          onClick={() => setShowAlert(false)}
                          className="cursor-pointer hover:bg-green-200 rounded p-1"
                        />
                      </div>
                      <AlertDescription className="text-green-700 font-medium text-base mt-2">
                        You won: <span className="font-bold">{result}</span>
                      </AlertDescription>

                      {/* Social Media Share Buttons */}
                      <div className="mt-4 pt-3 border-t border-green-200">
                        <div className="flex items-center gap-2 mb-2">
                          <Share2 className="h-4 w-4 text-green-600" />
                          <span className="text-sm font-medium text-green-700">
                            Share your win:
                          </span>
                        </div>
                        <div className="flex gap-2 flex-wrap">
                          <Button
                            onClick={shareToFacebook}
                            size="sm"
                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 text-xs"
                          >
                            <Facebook className="h-3 w-3 mr-1" />
                            Facebook
                          </Button>
                          <Button
                            onClick={shareToTwitter}
                            size="sm"
                            className="bg-sky-500 hover:bg-sky-600 text-white px-3 py-1 text-xs"
                          >
                            <Twitter className="h-3 w-3 mr-1" />
                            Twitter
                          </Button>
                          <Button
                            onClick={shareToWhatsApp}
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 text-xs"
                          >
                            <MessageCircle className="h-3 w-3 mr-1" />
                            WhatsApp
                          </Button>
                          <Button
                            onClick={copyToClipboard}
                            size="sm"
                            variant="outline"
                            className="border-green-300 text-green-700 hover:bg-green-100 px-3 py-1 text-xs"
                          >
                            <Share2 className="h-3 w-3 mr-1" />
                            Copy Link
                          </Button>
                        </div>
                      </div>
                    </Alert>
                  </div>
                )}

                {/* Leaderboard Display */}
                {showLeaderboard && (
                  <div className="mt-6 w-full max-w-2xl">
                    <Alert className="border-2 border-purple-400 bg-gradient-to-r from-purple-50 to-blue-50 shadow-lg">
                      <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-2">
                          <Trophy className="h-6 w-6 text-purple-600" />
                          <AlertTitle className="text-purple-800 font-bold text-xl">
                            🎡 Spin Wheel Leaderboard
                          </AlertTitle>
                        </div>
                        <X
                          onClick={() => setShowLeaderboard(false)}
                          className="cursor-pointer hover:bg-purple-200 rounded p-1 h-6 w-6"
                        />
                      </div>

                      <div className="space-y-3">
                        {spinWheelLeaderboard.map((player, index) => {
                          const rank = index + 1;
                          const getRankIcon = () => {
                            if (rank === 1) return "👑";
                            if (rank === 2) return "🥈";
                            if (rank === 3) return "🥉";
                            return `#${rank}`;
                          };

                          const getRankColor = () => {
                            if (rank === 1)
                              return "bg-gradient-to-r from-yellow-400 to-yellow-600";
                            if (rank === 2)
                              return "bg-gradient-to-r from-gray-300 to-gray-500";
                            if (rank === 3)
                              return "bg-gradient-to-r from-amber-400 to-amber-600";
                            return "bg-gradient-to-r from-blue-400 to-blue-600";
                          };

                          return (
                            <div
                              key={player.id}
                              className={`flex items-center gap-3 p-3 rounded-lg ${
                                rank <= 3
                                  ? "bg-gradient-to-r from-yellow-50 to-amber-50 border border-yellow-200"
                                  : "bg-white border border-gray-200"
                              }`}
                            >
                              <div className="flex items-center gap-2 min-w-[60px]">
                                <span className="text-lg font-bold">
                                  {getRankIcon()}
                                </span>
                              </div>

                              <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${getRankColor()}`}
                              >
                                {player.avatar}
                              </div>

                              <div className="flex-1">
                                <div className="font-semibold text-gray-800">
                                  {player.name}
                                </div>
                                <div className="text-sm text-gray-600">
                                  {player.spins} spins • {player.bigWins} big
                                  wins
                                </div>
                              </div>

                              <div className="text-right">
                                <div className="text-sm font-medium text-gray-700">
                                  Last Win:
                                </div>
                                <div className="text-xs text-gray-600">
                                  {player.lastWin}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <div className="mt-4 pt-3 border-t border-purple-200 text-center">
                        <p className="text-sm text-purple-700">
                          Keep spinning to climb the leaderboard! 🎯
                        </p>
                      </div>
                    </Alert>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Controls Section */}
          <div className="space-y-6">
            {/* Add Items */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Add Items
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={newItem}
                      onChange={(e) => setNewItem(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Enter item name..."
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      maxLength={20}
                    />
                    <input
                      type="color"
                      value={newItemColor}
                      onChange={(e) => setNewItemColor(e.target.value)}
                      className="w-12 h-10  rounded-md cursor-pointer"
                      title="Choose color"
                    />
                    <Button
                      onClick={addItem}
                      disabled={!newItem.trim() || wheelData.length >= 12}
                      size="sm"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Color Presets */}
                  <div className="flex items-center flex-wrap gap-2">
                    <span className="text-xs text-gray-500 mr-2">
                      Quick colors:
                    </span>
                    {defaultColors.slice(0, 7).map((color, index) => (
                      <button
                        key={index}
                        onClick={() => setNewItemColor(color)}
                        className={`w-6 h-6 rounded-full border-2 hover:scale-110 transition-transform ${
                          newItemColor === color
                            ? "border-gray-800"
                            : "border-gray-300"
                        }`}
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>

                  <p className="text-xs text-gray-500">
                    {wheelData.length}/12 items • Min: 2 items
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Current Items */}
            <Card>
              <CardHeader>
                <CardTitle>Current Items ({wheelData.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {wheelData.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                    >
                      {editingIndex === index ? (
                        // Edit Mode
                        <div className="flex items-center gap-2 flex-1">
                          <input
                            type="color"
                            value={editingColor}
                            onChange={(e) => setEditingColor(e.target.value)}
                            className="w-8 h-8  rounded cursor-pointer"
                          />
                          <input
                            type="text"
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            onKeyPress={(e) => {
                              if (e.key === "Enter") saveEdit();
                              if (e.key === "Escape") cancelEdit();
                            }}
                            className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-purple-500"
                            maxLength={20}
                            autoFocus
                          />
                          <div className="flex gap-1">
                            <Button
                              onClick={saveEdit}
                              size="sm"
                              className="h-6 w-6 p-0 bg-green-500 hover:bg-green-600"
                            >
                              <Check className="h-3 w-3" />
                            </Button>
                            <Button
                              onClick={cancelEdit}
                              size="sm"
                              variant="ghost"
                              className="h-6 w-6 p-0 hover:bg-gray-200"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ) : (
                        // View Mode
                        <>
                          <div className="flex items-center gap-2 flex-1">
                            <div
                              className="w-4 h-4 rounded-full border border-gray-200"
                              style={{
                                backgroundColor: item.style.backgroundColor,
                              }}
                            ></div>
                            <span className="text-sm font-medium truncate">
                              {item.option}
                            </span>
                          </div>
                          <div className="flex gap-1">
                            <Button
                              onClick={() => startEditing(index)}
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0 hover:bg-blue-100 hover:text-blue-600"
                            >
                              <Edit2 className="h-3 w-3" />
                            </Button>
                            <Button
                              onClick={() => removeItem(index)}
                              disabled={wheelData.length <= 2}
                              variant="ghost"
                              size="sm"
                              className="h-6 w-6 p-0 hover:bg-red-100 hover:text-red-600"
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Spin History */}
            {spinHistory.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Recent Results</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {spinHistory.map((item, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="w-full justify-start p-2 text-xs"
                      >
                        <span className="mr-2 text-gray-400">#{index + 1}</span>
                        {item}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
