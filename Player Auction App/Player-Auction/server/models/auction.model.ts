// auction.model.ts

import mongoose from "mongoose";

const AuctionSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    sportType: { type: String, required: true },
    season: { type: String, required: true },
    auctionName: { type: String, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    pointsPerTeam: { type: Number, required: true },
    baseBid: { type: Number, required: true },
    bidIncrement: { type: Number, required: true },
    maxPlayers: { type: Number, required: true },
    minPlayers: { type: Number, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Auction", AuctionSchema);
