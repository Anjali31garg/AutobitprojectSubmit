


import React from "react";
import ReactCountryFlag from "react-country-flag";
import { motion } from "framer-motion";

export default function PriceCard({ time, pair, change, percent, price, low, high }) {
  return (

    
    <div className="w-full py-3 pr-4 border-b border-white/10 flex justify-between">

      {/* LEFT — FLAGS with WHITE BORDER + OVERLAP */}
      <div className="flex items-center ml-2">
        
        {/* FLAG 1 */}
        <div className="w-7 h-7 rounded-full overflow-hidden border-1 border-white">
          <ReactCountryFlag
            countryCode="US"
            svg
            style={{ width: "100%", height: "100%" }}
          />
        </div>

        {/* FLAG 2 (Overlap) */}
        <div className="w-7 h-7 rounded-full overflow-hidden border-2 border-white -ml-3">
          <ReactCountryFlag
            countryCode="BE"
            svg
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      </div>

      {/* CENTER — TIME + PAIR + CHANGE */}
      <div className="flex flex-col ml-1">
        <div className="text-[11px] text-white/60 leading-none">{time}</div>

        <div className="text-[15px] font-semibold mt-1 leading-none">
          {pair}
        </div>

        <div className="text-green-500 text-[12px] mt-1 leading-none">
          {change} <span className="text-white/40">{percent}</span>
        </div>
      </div>

      {/* RIGHT — PRICES */}
      <div className="flex gap-10 items-center">

        {/* LEFT PRICE (RED) */}
        <div className="text-right">
          <div className="text-red-500 text-[15px] font-semibold leading-none">
            {price}
          </div>
          <div className="text-[11px] text-white/50 mt-[2px] leading-none">
            {low}
          </div>
        </div>

        {/* RIGHT PRICE (GREEN) */}
        <div className="text-right">
          <div className="text-green-500 text-[15px] font-semibold leading-none">
            {price}
          </div>
          <div className="text-[11px] text-white/50 mt-[2px] leading-none">
            {high}
          </div>
        </div>
      </div>

    </div>
  );
}

