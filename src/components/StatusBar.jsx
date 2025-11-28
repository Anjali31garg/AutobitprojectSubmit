import React from "react";
// export default function StatusBar() {
//   return (
//     <div className="w-full flex justify-between items-center px-4 py-2 text-[14px] text-white bg-black">
//       <span>9:41</span>
       

//       <span className="flex items-center gap-1">
//         <span>80%</span>
//         <div className="w-6 h-3 border border-white rounded flex items-center">
//           <div className="w-[70%] h-full bg-white rounded"></div>
//         </div>
//       </span>
//     </div>
//   );
// }
import { Wifi, Battery, Signal } from "lucide-react";

export default function StatusBar() {
  return (
    <div className="flex justify-between items-center px-4 pt-3 pb-1 text-sm text-white/80">
      <span>9:41</span>

      <div className="flex items-center gap-2">
        <span>80%</span>
        <div className="w-5 h-3 border border-white rounded flex items-center">
          <div className="w-[70%] h-full bg-white"></div>
        </div>
      </div>
    </div>
  );
}



