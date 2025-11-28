import React from "react";
import { useState } from "react";

export default function Tabs() {
  const tabs = ["Favourites", "Forex", "Crypto", "Indices", "Derivatives"];
  const [active, setActive] = useState(1);

  return (
    <div className="px-4">
      <div className="flex gap-6 overflow-x-auto pb-2">
        {tabs.map((t, i) => (
          <button
            key={i}
            className={`text-sm whitespace-nowrap ${
              active === i ? "text-white font-semibold" : "text-white/40"
            }`}
            onClick={() => setActive(i)}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="h-[1px] bg-white/10"></div>
    </div>
  );
}
