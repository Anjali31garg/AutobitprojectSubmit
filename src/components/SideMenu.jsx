

import React from "react";
import { motion } from "framer-motion";
import { X, Home, User, Settings, HelpCircle, LogOut } from "lucide-react";

export default function SideMenu({ setOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex justify-center"
      onClick={() => setOpen(false)}
    >
      {/* ⭐ CENTER CONTAINER (same width as card) ⭐ */}
      <div className="w-full max-w-[393px] h-full relative" onClick={(e) => e.stopPropagation()}>

        {/* ⭐ LEFT SLIDE DRAWER ONLY INSIDE CARD WIDTH ⭐ */}
        <motion.div
          initial={{ x: -260 }}
          animate={{ x: 0 }}
          exit={{ x: -260 }}
          transition={{ type: "spring", stiffness: 140 }}
          className="absolute left-0 top-0 w-[260px] h-full bg-[#111] border-r border-white/10 p-6"
        >
          {/* HEADER */}
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold">Menu</h2>
            <button onClick={() => setOpen(false)}>
              <X size={22} className="text-white" />
            </button>
          </div>

          {/* MENU ITEMS */}
          <div className="space-y-5 text-white/80">

            <button className="w-full flex items-center gap-3 text-left hover:text-white transition">
              <Home size={20} /> Home
            </button>

            <button className="w-full flex items-center gap-3 text-left hover:text-white transition">
              <User size={20} /> Account
            </button>

            <button className="w-full flex items-center gap-3 text-left hover:text-white transition">
              <Settings size={20} /> Settings
            </button>

            <button className="w-full flex items-center gap-3 text-left hover:text-white transition">
              <HelpCircle size={20} /> Support
            </button>

            <button className="w-full flex items-center gap-3 text-left text-red-400 hover:text-red-300 transition mt-4">
              <LogOut size={20} /> Logout
            </button>

          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
