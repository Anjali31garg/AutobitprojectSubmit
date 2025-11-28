


// import React, {useState} from "react";
// import StatusBar from "./components/StatusBar";
// import Header from "./components/Header";
// import Tabs from "./components/Tabs";
// import PriceCard from "./components/PriceCard";
// import BottomNav from "./components/BottomNav";

// import TradeScreen from "./screens/TradeScreen";

// export default function App() {

//    const [activeTab, setActiveTab] = useState("Home");

//   const renderScreen = () => {
//     switch (activeTab) {
//       case "Trade":
//         return <TradeScreen />;
    
//     }
//   };

//   const items = Array.from({ length: 10 }).map(() => ({
//     time: "15:00:00",
//     pair: "EUR/GBP",
//     change: "+30",
//     percent: "(+23.2%)",
//     price: "1478.256369",
//     low: "L:235698",
//     high: "H:25.3659",
//   }));

//   return (
//     <div className="min-h-screen bg-black text-white">
//       <div className="max-w-md mx-auto w-full relative">
        
//         {/* Top area */}
//         <StatusBar />
//         <Header />
//         <Tabs />

//         {/* Scrollable content */}
//         <div className="mt-3 pb-28">
//           {items.map((it, idx) => (
//             <PriceCard key={idx} {...it} />
//           ))}
//         </div>

//           {renderScreen()}
//         {/* Bottom nav */}
//          <BottomNav setActiveTab={setActiveTab} activeTab={activeTab} />

//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import StatusBar from "./components/StatusBar";
import Header from "./components/Header";
import Tabs from "./components/Tabs";
import PriceCard from "./components/PriceCard";
import BottomNav from "./components/BottomNav";

import TradeScreen from "./screens/TradeScreen";
import ProfileScreen from "./screens/ProfileScreen";

import HistoryScreen from "./screens/HistoryScreen";
import FilterModal from "./components/FilterModel";
import SideMenu from "./components/SideMenu";
export default function App() {
  const [activeTab, setActiveTab] = useState("Home");
 const [openFilter, setOpenFilter] = useState(false);
  const [filterType, setFilterType] = useState("All");
const [openMenu, setOpenMenu] = useState(false);



  const items = Array.from({ length: 10 }).map(() => ({
    time: "15:00:00",
    pair: "EUR/GBP",
    change: "+30",
    percent: "(+23.2%)",
    price: "1478.256369",
    low: "L:235698",
    high: "H:25.3659",
  }));

  const filteredItems = items.filter((it) => {
    if (filterType === "Gainers") return it.change.includes("+");
    if (filterType === "Losers") return it.change.includes("-");
    return true;
  });
  const renderScreen = () => {
    if (activeTab === "Home") {
      return (
        <div className="mt-3 pb-28">
          {items.map((it, idx) => (
            <PriceCard key={idx} {...it} />
          ))}
        </div>
      );
    }

    if (activeTab === "Trade") return <TradeScreen />;
        if (activeTab === "History") return <HistoryScreen />;
            if (activeTab === "Profile") return <ProfileScreen />;
   
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-md mx-auto w-full relative pb-20">

        <StatusBar />
       <Header
  onOpenFilter={() => setOpenFilter(true)}
  onOpenMenu={() => setOpenMenu(true)}
/>

        <Tabs />

        {renderScreen()}

        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
{openFilter && (
          <FilterModal
            setOpen={setOpenFilter}
            onSelect={(val) => setFilterType(val)}
          />
        )}

        {openMenu && <SideMenu setOpen={setOpenMenu} />}
      </div>
    </div>
  );
}
