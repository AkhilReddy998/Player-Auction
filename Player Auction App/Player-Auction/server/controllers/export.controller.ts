// controllers/export.controller.ts

import { Request, Response } from "express";
import archiver from "archiver";
import fs from "fs";
import path from "path";
import PDFDocument from "pdfkit";
import { Parser } from "json2csv";
import { Player } from "../models/player.model";

interface TeamData {
  user: any;
  players: any[];
}

interface TeamsMap {
  [key: string]: TeamData;
}

export const exportAuctionZip = async (req: Request, res: Response) => {
  const { auctionId } = req.params;

  try {
    const players = await Player.find({ auctionId }).populate("soldTo");
    const teamsMap: TeamsMap = {};

    for (const p of players) {
      const id = p.soldTo?._id?.toString();
      if (!id) continue;
      if (!teamsMap[id]) teamsMap[id] = { user: p.soldTo, players: [] };
      teamsMap[id].players.push(p);
    }

    const archive = archiver("zip");
    res.setHeader("Content-Type", "application/zip");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename=auction_${auctionId}_summary.zip`
    );
    archive.pipe(res);

    // Generate Team PDFs
    for (const teamId in teamsMap) {
      const { user, players } = teamsMap[teamId];
      const doc = new PDFDocument();
      const chunks: Buffer[] = [];
      doc.on("data", (chunk: Buffer) => chunks.push(chunk));
      doc.on("end", () => {
        const buffer = Buffer.concat(chunks);
        archive.append(buffer, { name: `Team_${user.name}.pdf` });
      });

      doc.fontSize(18).text(`${user.name}'s Team Summary`, { underline: true });
      doc.moveDown();
      players.forEach((p: any) =>
        doc.fontSize(12).text(`${p.name} – ₹${p.soldPrice}`)
      );
      doc.end();
    }

    // Generate CSV summary
    const parser = new Parser();
    const csv = parser.parse(
      players.map((p: any) => ({
        name: p.name,
        basePrice: p.basePrice,
        soldPrice: p.soldPrice,
        soldTo: p.soldTo?.name || "-",
      }))
    );

    archive.append(csv, { name: "summary.csv" });

    archive.finalize();
  } catch (err) {
    console.error("Failed to generate ZIP export", err);
    res.status(500).json({ message: "Failed to generate ZIP" });
  }
};
