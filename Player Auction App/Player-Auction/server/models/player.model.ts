import mongoose, { Document, Schema } from "mongoose";

export interface IPlayer extends Document {
  name: string;
  position: string;
  basePrice: number;
  currentBid: number;
  soldPrice?: number;
  soldTo?: mongoose.Types.ObjectId;
  auctionId: string;
  status: "available" | "bidding" | "sold";
  imageUrl?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const PlayerSchema = new Schema<IPlayer>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    position: {
      type: String,
      required: true,
      enum: ["Batsman", "Bowler", "All-Rounder", "Wicket-Keeper"],
    },
    basePrice: {
      type: Number,
      required: true,
      min: 0,
    },
    currentBid: {
      type: Number,
      default: 0,
    },
    soldPrice: {
      type: Number,
    },
    soldTo: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    auctionId: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["available", "bidding", "sold"],
      default: "available",
    },
    imageUrl: {
      type: String,
    },
    description: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

export const Player = mongoose.model<IPlayer>("Player", PlayerSchema);
