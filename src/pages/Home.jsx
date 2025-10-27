// // I designed a responsive analytics dashboard with a clean and consistent layout.
// // The sidebar provides clear, icon-based navigation and collapses into a mobile drawer with an overlay for focused interaction.
// // The top navbar remains sticky, ensuring constant access to search and notifications.
// // The dashboard’s stats and charts are arranged in a visual hierarchy for quick insights, with date filters to enhance user control.
// // The overall design follows modern UI principles — accessibility, minimalism, and responsiveness across devices

import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import StatsCard from "@/components/cards/StatsCard";
import CountrySalesChart from "@/components/charts/CountrySalesChart";
import CustomerProfileChart from "@/components/charts/CustomerProfileChart";
import CustomerGrowthChart from "@/components/charts/CustomerGrowthChart";
import SummaryCard from "@/components/cards/SummaryCard";
import { useState } from "react";

export default function Dashboard() {
  const [period, setPeriod] = useState("daily");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const stats = [
    {
      title: "New Customers",
      value: 1,
      sub: "2 total active customers",
      accent: "from-[#06b6d4] to-[#3b82f6]",
    },
    {
      title: "Orders",
      value: 1,
      sub: "Orders created in this period",
      accent: "from-[#f59e0b] to-[#f97316]",
    },
    {
      title: "Sales",
      value: 1,
      sub: "Sales completed in this period",
      accent: "from-[#10b981] to-[#06b6d4]",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-inter flex">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

        {/* Filters */}
        <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b bg-white">
          <div className="flex items-center gap-2 flex-wrap">
            {["daily", "weekly", "monthly", "yearly"].map((p) => (
              <button
                key={p}
                className={`px-3 py-1.5 rounded-md text-sm transition ${
                  period === p
                    ? "bg-emerald-500 text-white font-medium"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
                onClick={() => setPeriod(p)}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-3 py-2 border border-slate-300 rounded-md text-sm bg-white focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>

        {/* Dashboard Main */}
        <main className="px-6 py-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((s) => (
              <StatsCard
                key={s.title}
                title={s.title}
                value={s.value}
                subtext={s.sub}
                accent={s.accent}
              />
            ))}
          </div>

          <CountrySalesChart />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <CustomerProfileChart />
            <CustomerGrowthChart />
          </div>

          <SummaryCard />
        </main>
      </div>
    </div>
  );
}


// You can mention these UX highlights:
// Font: “Inter” improves legibility and modern look.
// Consistent spacing & rounded corners: gives a soft, approachable visual flow.
// Subtle shadows: create depth and separation without clutter.
// Neutral background (slate-50) reduces visual strain and highlights data cards.
// Accent gradients: build hierarchy and energy in stats visualization.
// Sidebar overlay: enhances focus and accessibility on mobile.
// Sticky Navbar: improves usability and quick access to navigation.