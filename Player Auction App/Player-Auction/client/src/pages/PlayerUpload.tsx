// PlayerUpload.tsx – Upload CSV or JSON player list

import React, { useState } from "react";
import Papa from "papaparse";
import axios from "axios";
import { Button } from "@/components/ui/button";

const PlayerUpload: React.FC = () => {
  const [players, setPlayers] = useState<any[]>([]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: function (results) {
        setPlayers(results.data);
      },
    });
  };

  const handleUpload = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "/api/players/upload",
        { players },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Players uploaded successfully");
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Failed to upload players");
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-xl font-bold mb-4">Upload Player List (CSV)</h2>
      <input
        type="file"
        accept=".csv"
        onChange={handleFileUpload}
        className="mb-4"
      />
      <Button onClick={handleUpload} disabled={players.length === 0}>
        Upload
      </Button>
      {players.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold">Preview:</h4>
          <ul className="text-sm max-h-40 overflow-y-auto border p-2 rounded">
            {players.slice(0, 10).map((p, i) => (
              <li key={i}>
                {p.name} – ₹{p.basePrice}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default PlayerUpload;
