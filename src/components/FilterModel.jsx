import React from "react";
import { motion } from "framer-motion";

export default function FilterModal({ setOpen, onSelect }) {
  const filters = ["All", "Gainers", "Losers"];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/50 flex justify-center items-end z-50"
      onClick={() => setOpen(false)}
    >
      <motion.div
        initial={{ y: 200 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120 }}
        className="bg-[#111] w-full max-w-md rounded-t-2xl p-5 border-t border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-semibold mb-4">Filter</h2>

        {filters.map((f) => (
          <button
            key={f}
            onClick={() => {
              onSelect(f);
              setOpen(false);
            }}
            className="w-full text-left text-white py-3 border-b border-white/10"
          >
            {f}
          </button>
        ))}
      </motion.div>
    </motion.div>
  );
}
