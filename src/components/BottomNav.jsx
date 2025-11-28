


// import React from "react";
// import { Home, ArrowLeftRight, Clock, User } from "lucide-react";

// export default function BottomNav() {
//   const links = [
//     { label: "Home", icon: Home },
//     { label: "Trade", icon: ArrowLeftRight },
//     { label: "History", icon: Clock },
//     { label: "Profile", icon: User },
//   ];

//   const active = "Home"; // Make Home active (green) like PDF

//   return (
//     <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[393px] bg-black border-t border-gray-800 py-2 flex justify-around z-50">
//       {links.map(({ label, icon: Icon }) => {
//         const isActive = active === label;

//         return (
//           <button
//             key={label}
//             className="flex flex-col items-center"
//           >
//             <Icon
//               size={20}
//               className={isActive ? "text-green-500" : "text-gray-400"}
//             />
//             <span
//               className={`text-[11px] mt-1 ${
//                 isActive ? "text-green-500" : "text-gray-400"
//               }`}
//             >
//               {label}
//             </span>
//           </button>
//         );
//       })}
//     </div>
//   );
// }


// import React, { useState } from "react";
// import { Home, ArrowLeftRight, Clock, User } from "lucide-react";
// import { motion } from "framer-motion";

// export default function BottomNav() {
//   const [active, setActive] = useState("Home");

//   const tabs = [
//     { label: "Home", icon: Home },
//     { label: "Trade", icon: ArrowLeftRight },
//     { label: "History", icon: Clock },
//     { label: "Profile", icon: User },
//   ];

//   return (
//     <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[393px] bg-black border-t border-gray-800 py-2 flex justify-around z-50">
      
//       {tabs.map(({ label, icon: Icon }) => {
//         const isActive = active === label;

//         return (
//           <motion.button
//             key={label}
//             onClick={() => setActive(label)}
//             whileTap={{ scale: 0.85 }}
//             animate={{ scale: isActive ? 1.1 : 1 }}
//             transition={{ duration: 0.2 }}
//             className="flex flex-col items-center relative"
//           >
//             {/* ICON */}
//             <Icon
//               size={20}
//               className={isActive ? "text-green-500" : "text-gray-400"}
//             />

//             {/* TEXT */}
//             <motion.span
//               animate={{ opacity: isActive ? 1 : 0.5 }}
//               className={`text-[11px] mt-1 ${
//                 isActive ? "text-green-500" : "text-gray-400"
//               }`}
//             >
//               {label}
//             </motion.span>

//             {/* UNDERLINE SLIDER (unique & premium) */}
//             {isActive && (
//               <motion.div
//                 layoutId="underline"
//                 className="absolute -bottom-2 w-6 h-[2px] bg-green-500 rounded-full"
//               />
//             )}
//           </motion.button>
//         );
//       })}
//     </div>
//   );
// }

// import React from "react";
// import { Home, ArrowLeftRight, Clock, User } from "lucide-react";
// import { motion } from "framer-motion";

// export default function BottomNav({ activeTab, setActiveTab }) {
//   const tabs = [
//     { label: "Home", icon: Home },
//     { label: "Trade", icon: ArrowLeftRight },
//     { label: "History", icon: Clock },
//     { label: "Profile", icon: User },
//   ];

//   return (
//     <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[393px] bg-black border-t border-gray-800 py-2 flex justify-around z-50">
//       {tabs.map(({ label, icon: Icon }) => {
//         const isActive = activeTab === label;

//         return (
//           <motion.button
//             key={label}
//             onClick={() => setActiveTab(label)}
//             whileTap={{ scale: 0.85 }}
//             animate={{ scale: isActive ? 1.1 : 1 }}
//             transition={{ duration: 0.2 }}
//             className="flex flex-col items-center relative"
//           >
//             <Icon
//               size={20}
//               className={isActive ? "text-green-500" : "text-gray-400"}
//             />
//             {isActive && (
//               <motion.div
//                 layoutId="underline"
//                 className="absolute -bottom-2 w-6 h-[2px] bg-green-500 rounded-full"
//               />
//             )}
//             <span
//               className={`text-[11px] mt-1 ${
//                 isActive ? "text-green-500" : "text-gray-400"
//               }`}
//             >
//               {label}
//             </span>
//           </motion.button>
//         );
//       })}
//     </div>
//   );
// }

import React from "react";
import { Home, ArrowLeftRight, Clock, User } from "lucide-react";
import { motion } from "framer-motion";

export default function BottomNav({ activeTab, setActiveTab }) {
  const tabs = [
    { label: "Home", icon: Home },
    { label: "Trade", icon: ArrowLeftRight },
    { label: "History", icon: Clock },
    { label: "Profile", icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 w-full flex justify-center z-50">

      {/* ⭐ MAIN NAV BAR (same width as screen design) */}
      <div className="w-full max-w-[393px] bg-black border-t border-gray-800 py-3 flex justify-around relative">

        {tabs.map(({ label, icon: Icon }) => {
          const isActive = activeTab === label;

          return (
            <motion.button
              key={label}
              onClick={() => setActiveTab(label)}
              whileTap={{ scale: 0.85 }}
              animate={{ scale: isActive ? 1.1 : 1 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center relative"
            >
              <Icon
                size={20}
                className={isActive ? "text-[#ccff00]" : "text-gray-400"}
              />

              <span
                className={`text-[11px] mt-1 ${
                  isActive ? "text-[#ccff00]" : "text-gray-400"
                }`}
              >
                {label}
              </span>

              {isActive && (
                <motion.div
                  layoutId="underline"
                  className="absolute -bottom-2 w-6 h-[2px] bg-[#ccff00] rounded-full"
                />
              )}
            </motion.button>
          );
        })}

        {/* ⭐ iPhone SAFE AREA BAR (white pill) */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-22px] w-32 h-[5px] bg-white rounded-full opacity-95"></div>

      </div>
    </div>
  );
}
