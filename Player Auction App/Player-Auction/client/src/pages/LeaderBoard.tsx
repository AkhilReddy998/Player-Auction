// Leaderboard.tsx – Real-time Leaderboard with Toast Notifications

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Card } from "@/components/common";
import { CardContent } from "@/components/ui/card";
import { useUserRole } from "@/hooks/useUserRole";
import useAuctionSocket from "@/hooks/useAuctionSocket";

interface TeamStats {
  userId: string;
  userName: string;
  totalSpent: number;
  playerCount: number;
}

interface AuctionData {
  type: string;
  data: any;
  soldTo?: string;
  soldPrice?: number;
}

const Leaderboard: React.FC = () => {
  const { auctionId } = useParams();
  const { role } = useUserRole();
  const [teams, setTeams] = useState<TeamStats[]>([]);

  const fetchLeaderboard = async () => {
    if (!auctionId) return;

    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`/api/players/team-summary/${auctionId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const sorted = res.data
        .map((team: any) => ({
          userId: team.userId,
          userName: team.userName,
          totalSpent: team.totalSpent,
          playerCount: team.players.length,
        }))
        .sort((a: TeamStats, b: TeamStats) => b.totalSpent - a.totalSpent);
      setTeams(sorted);
    } catch (err) {
      console.error("Failed to load leaderboard", err);
    }
  };

  useEffect(() => {
    fetchLeaderboard();
  }, [auctionId]);

  useAuctionSocket(auctionId || "", (data: AuctionData) => {
    fetchLeaderboard();
    if (data.soldTo && data.soldPrice) {
      toast.success(`🎉 ${data.soldTo} bought a player for ₹${data.soldPrice}`);
    }
  });

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-6">Leaderboard</h2>
      {role === "admin" && (
        <button className="px-4 py-2 bg-blue-600 text-white rounded shadow">
          Export CSV
        </button>
      )}
      <div className="space-y-4">
        {teams.map((team, index) => (
          <Card key={team.userId} className="shadow">
            <CardContent className="p-4">
              <div className="flex justify-between">
                <div>
                  <h3 className="text-lg font-semibold">
                    #{index + 1} – {team.userName}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Players: {team.playerCount}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">Total Spent</p>
                  <p className="text-xl font-bold">₹{team.totalSpent}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
