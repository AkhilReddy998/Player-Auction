// AuctionPanel.tsx – Admin view of an auction

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/common";
import { CardContent } from "@/components/ui/card";

interface Auction {
  _id: string;
  auctionName: string;
  participants: { _id: string; name: string; email: string }[];
  sportType: string;
  date: string;
  time: string;
  status: "upcoming" | "ongoing" | "completed";
}

const AuctionPanel: React.FC = () => {
  const { id } = useParams();
  const [auction, setAuction] = useState<Auction | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAuction = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`/api/auctions/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAuction(res.data);
      } catch (err) {
        console.error("Error fetching auction:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAuction();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!auction) return <p className="text-center mt-10">Auction not found</p>;

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">
        Auction Panel: {auction.auctionName}
      </h2>

      <Card className="mb-6">
        <CardContent>
          <p>
            <strong>Sport:</strong> {auction.sportType}
          </p>
          <p>
            <strong>Date:</strong> {auction.date}
          </p>
          <p>
            <strong>Time:</strong> {auction.time}
          </p>
          <p>
            <strong>Status:</strong>{" "}
            <span className="capitalize">{auction.status}</span>
          </p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <h3 className="text-xl font-semibold mb-2">Participants</h3>
          <ul className="bg-white border rounded p-4 shadow">
            {auction.participants.length === 0 ? (
              <li>No participants yet</li>
            ) : (
              auction.participants.map((p) => (
                <li key={p._id} className="border-b py-2">
                  {p.name} <br />{" "}
                  <span className="text-sm text-gray-500">{p.email}</span>
                </li>
              ))
            )}
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-2">Live Controls</h3>
          <div className="flex gap-2 flex-wrap">
            <Button variant="outline">Start Auction</Button>
            <Button variant="outline">Pause</Button>
            <Button variant="destructive">End Auction</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionPanel;
