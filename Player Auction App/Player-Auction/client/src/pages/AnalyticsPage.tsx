// pages/AuctionAnalytics.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface TeamData {
  userName: string;
  totalSpent: number;
  playerCount: number;
}

const AuctionAnalytics: React.FC = () => {
  const { auctionId } = useParams();
  const [data, setData] = useState<any>(null);

  const fetchAnalytics = async () => {
    const token = localStorage.getItem("token");
    const res = await axios.get(`/api/analytics/auction/${auctionId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setData(res.data);
  };

  useEffect(() => {
    if (auctionId) fetchAnalytics();
  }, [auctionId]);

  if (!data) return <p className="text-center mt-10">Loading analytics...</p>;

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      <h2 className="text-2xl font-bold">📊 Auction Analytics</h2>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card title="Total Players" value={data.totalPlayers} />
        <Card title="Sold Players" value={data.soldPlayers} />
        <Card title="Unsold Players" value={data.unsoldPlayers} />
        <Card title="Total Revenue" value={`₹${data.totalRevenue}`} />
        <Card title="Avg. Sold Price" value={`₹${data.averageSoldPrice}`} />
      </div>

      {/* Chart */}
      <div className="bg-white rounded shadow p-4">
        <h3 className="text-lg font-semibold mb-2">💰 Top 5 Spending Teams</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data.topTeams}>
            <XAxis dataKey="userName" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="totalSpent" fill="#4F46E5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

const Card = ({ title, value }: { title: string; value: string | number }) => (
  <div className="bg-white shadow rounded p-4">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-2xl font-bold">{value}</p>
  </div>
);

export default AuctionAnalytics;
