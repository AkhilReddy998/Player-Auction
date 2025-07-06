// LiveBidding.tsx

import React, { useState, useEffect } from "react";
import { io } from "socket.io-client";
import { Button } from "@/components/ui/button";

const socket = io("http://localhost:5001"); // Replace with your server URL

interface Player {
  id: string;
  name: string;
  basePrice: number;
}

const LiveBidding: React.FC = () => {
  const [currentPlayer, setCurrentPlayer] = useState<Player | null>(null);
  const [currentBid, setCurrentBid] = useState<number>(0);
  const [bidAmount, setBidAmount] = useState<number>(0);
  const [isConnected, setIsConnected] = useState<boolean>(false);

  useEffect(() => {
    socket.on("connect", () => {
      setIsConnected(true);
      console.log("Connected to server");
    });

    socket.on("disconnect", () => {
      setIsConnected(false);
      console.log("Disconnected from server");
    });

    socket.on("player", (player: Player) => {
      setCurrentPlayer(player);
      setCurrentBid(player.basePrice);
    });

    socket.on("bid-update", (amount: number) => {
      setCurrentBid(amount);
    });

    socket.on("end-bid", () => {
      setCurrentPlayer(null);
      setCurrentBid(0);
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("player");
      socket.off("bid-update");
      socket.off("end-bid");
    };
  }, []);

  const placeBid = () => {
    if (bidAmount > currentBid) {
      socket.emit("place-bid", bidAmount);
      setBidAmount(0);
    }
  };

  const nextPlayer = () => {
    const newPlayer: Player = {
      id: "1",
      name: "Sample Player",
      basePrice: 1000000,
    };
    socket.emit("next-player", newPlayer);
  };

  const endBid = () => {
    socket.emit("end-bid");
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Live Bidding</h1>

      <div className="mb-4">
        <span
          className={`inline-block px-3 py-1 rounded-full text-sm ${
            isConnected
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {isConnected ? "Connected" : "Disconnected"}
        </span>
      </div>

      {currentPlayer ? (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold mb-4">{currentPlayer.name}</h2>
          <p className="text-lg mb-4">
            Base Price: ₹{currentPlayer.basePrice.toLocaleString()}
          </p>
          <p className="text-xl font-bold text-green-600 mb-6">
            Current Bid: ₹{currentBid.toLocaleString()}
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Your Bid Amount:
              </label>
              <input
                type="number"
                value={bidAmount}
                onChange={(e) => setBidAmount(Number(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter bid amount"
              />
            </div>
            <Button onClick={placeBid} disabled={bidAmount <= currentBid}>
              Place Bid
            </Button>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            No player currently up for auction
          </p>
          <div className="mt-4 space-x-4">
            <Button onClick={nextPlayer}>Start New Player</Button>
          </div>
        </div>
      )}

      <div className="mt-6 space-x-4">
        <Button onClick={nextPlayer} variant="outline">
          Next Player
        </Button>
        <Button onClick={endBid} variant="destructive">
          End Bid
        </Button>
      </div>
    </div>
  );
};

export default LiveBidding;
