import React from "react";

export default function HistoryScreen() {
  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-3">Trade History</h2>

      <div className="text-white/60 text-sm">
        <p>No trades found yet.</p>
        <p className="mt-2">Your past transactions will appear here.</p>
      </div>
    </div>
  );
}
