// auction.controller.ts

import { Request, Response } from "express";
import Auction from "../models/auction.model";

interface AuthRequest extends Request {
  user?: any;
}

export const createAuction = async (req: AuthRequest, res: Response) => {
  try {
    const {
      sportType,
      season,
      auctionName,
      date,
      time,
      pointsPerTeam,
      baseBid,
      bidIncrement,
      maxPlayers,
      minPlayers,
    } = req.body;

    const newAuction = new Auction({
      createdBy: req.user?.id,
      sportType,
      season,
      auctionName,
      date,
      time,
      pointsPerTeam,
      baseBid,
      bidIncrement,
      maxPlayers,
      minPlayers,
    });

    const saved = await newAuction.save();
    return res.status(201).json(saved);
  } catch (error) {
    return res.status(500).json({ message: "Failed to create auction", error });
  }
};
