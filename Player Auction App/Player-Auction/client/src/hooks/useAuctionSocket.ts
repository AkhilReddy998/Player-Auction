import { useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";

interface AuctionData {
  type: string;
  data: any;
}

const useAuctionSocket = (
  auctionId: string,
  onData: (data: AuctionData) => void
) => {
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // Create socket connection
    socketRef.current = io("http://localhost:5001");

    // Join auction room
    socketRef.current.emit("join-auction", auctionId);

    // Listen for auction updates
    socketRef.current.on("auction-update", (data: AuctionData) => {
      onData(data);
    });

    // Listen for bid updates
    socketRef.current.on("bid-update", (data: AuctionData) => {
      onData({ type: "bid-update", data });
    });

    // Listen for player updates
    socketRef.current.on("player-update", (data: AuctionData) => {
      onData({ type: "player-update", data });
    });

    // Cleanup on unmount
    return () => {
      if (socketRef.current) {
        socketRef.current.emit("leave-auction", auctionId);
        socketRef.current.disconnect();
      }
    };
  }, [auctionId, onData]);

  const placeBid = (amount: number) => {
    if (socketRef.current) {
      socketRef.current.emit("place-bid", { auctionId, amount });
    }
  };

  const joinAuction = (auctionId: string) => {
    if (socketRef.current) {
      socketRef.current.emit("join-auction", auctionId);
    }
  };

  return {
    socket: socketRef.current,
    placeBid,
    joinAuction,
  };
};

export default useAuctionSocket;
