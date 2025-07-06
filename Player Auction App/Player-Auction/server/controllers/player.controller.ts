// controllers/player.controller.ts

import { Request, Response } from "express";
import { Player } from "../models/player.model";

export const uploadPlayers = async (req: Request, res: Response) => {
  try {
    const { players } = req.body;
    const { auctionId } = req.query;

    if (!auctionId)
      return res.status(400).json({ message: "auctionId is required" });

    const playerDocs = players.map((p: any) => ({
      name: p.name,
      basePrice: p.basePrice,
      auctionId,
    }));

    const saved = await Player.insertMany(playerDocs);
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: "Failed to upload players", err });
  }
};

export const getAuctionPlayers = async (req: Request, res: Response) => {
  try {
    const { auctionId } = req.params;
    const players = await Player.find({ auctionId });
    res.status(200).json(players);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch players", err });
  }
};

export const assignPlayerAfterBid = async (req: Request, res: Response) => {
  try {
    const { playerId, soldTo, soldPrice } = req.body;
    if (!playerId || !soldTo || !soldPrice) {
      return res
        .status(400)
        .json({ message: "playerId, soldTo, and soldPrice are required" });
    }

    const player = await Player.findByIdAndUpdate(
      playerId,
      {
        soldTo,
        soldPrice,
      },
      { new: true }
    );

    if (!player) {
      return res.status(404).json({ message: "Player not found" });
    }

    res.status(200).json({ message: "Player assigned successfully", player });
  } catch (err) {
    res.status(500).json({ message: "Failed to assign player", err });
  }
};

export const getTeamSummary = async (req: Request, res: Response) => {
  try {
    const { auctionId } = req.params;
    const players = await Player.find({
      auctionId,
      soldTo: { $ne: null },
    }).populate("soldTo", "name");

    const teamMap: Record<
      string,
      { userId: string; userName: string; totalSpent: number; players: any[] }
    > = {};

    players.forEach((p: any) => {
      const userId = p?.soldTo?._id?.toString();
      if (!userId) return;

      if (!teamMap[userId]) {
        teamMap[userId] = {
          userId,
          userName: p?.soldTo?.name || "Unknown",
          totalSpent: 0,
          players: [],
        };
      }
      teamMap[userId].players.push({
        _id: p._id,
        name: p.name,
        soldPrice: p.soldPrice,
        soldTo: userId,
      });
      teamMap[userId].totalSpent += p.soldPrice || 0;
    });

    res.status(200).json(Object.values(teamMap));
  } catch (err) {
    res.status(500).json({ message: "Failed to summarize teams", err });
  }
};

export const getAuctionSummary = async (req: Request, res: Response) => {
  try {
    const { auctionId } = req.params;
    const allPlayers = await Player.find({ auctionId });
    const soldPlayers = allPlayers.filter((p: any) => p.soldTo);
    const totalRevenue = soldPlayers.reduce(
      (sum: number, p: any) => sum + (p.soldPrice || 0),
      0
    );

    res.status(200).json({
      totalPlayers: allPlayers.length,
      soldPlayers: soldPlayers.length,
      unsoldPlayers: allPlayers.length - soldPlayers.length,
      totalRevenue,
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch auction summary", err });
  }
};
