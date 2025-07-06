// routes/export.routes.ts

import express from "express";
import { exportAuctionZip } from "../controllers/export.controller";
import { authMiddleware } from "../middlewares/auth";

const router = express.Router();

router.get("/players/:auctionId", authMiddleware, exportAuctionZip);

export default router;
