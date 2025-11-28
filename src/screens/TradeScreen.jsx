import React from "react";

export default function TradeScreen() {
  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-3">Live Market Chart</h2>

      <div className="w-full h-52 bg-gradient-to-b from-green-900/40 to-black rounded-lg border border-white/10 flex items-center justify-center">
        <span className="text-white/60">📈 Graph will appear here</span>
      </div>
    </div>
  );
}
