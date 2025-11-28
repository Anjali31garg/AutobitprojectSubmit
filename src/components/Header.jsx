import React from "react";
import { Menu, Filter } from "lucide-react";

export default function Header({onOpenFilter, onOpenMenu}) {
  return (
    <div className="w-full flex items-center justify-between px-4 py-3 bg-black text-white">

      {/* Left hamburger */}
 <button onClick={onOpenMenu}>
        <Menu size={26} strokeWidth={2} className="text-white" />
      </button>

      {/* (Center title optional — PDF me nahi tha) */}

      {/* Right filter */}
      <button onClick={onOpenFilter}>
        <Filter size={24} strokeWidth={2} className="text-white" />
      </button>

    </div>
  );
}
