// routes/player.routes.ts

import express from "express";
import {
  uploadPlayers,
  getAuctionPlayers,
  assignPlayerAfterBid,
  getTeamSummary,
  getAuctionSummary,
} from "../controllers/player.controller";
import { authMiddleware } from "../middlewares/auth";
import { requireRole } from "../middlewares/role.mw";

const router = express.Router();

router.post("/upload", authMiddleware, requireRole("admin"), uploadPlayers);
router.post(
  "/assign",
  authMiddleware,
  requireRole("admin"),
  assignPlayerAfterBid
);

// routes accessible by all roles
router.get("/:auctionId", authMiddleware, getAuctionPlayers);
router.get("/team-summary/:auctionId", authMiddleware, getTeamSummary);
router.get("/summary/:auctionId", authMiddleware, getAuctionSummary);

export default router;
