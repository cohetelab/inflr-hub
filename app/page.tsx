import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import StatsBar from "@/components/StatsBar";
import SearchSection from "@/components/SearchSection";
import CampaignSection from "@/components/CampaignSection";

export default function Dashboard() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-[220px] overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-6">
          <StatsBar />
          <div className="grid grid-cols-[1fr_380px] gap-6">
            <SearchSection />
            <CampaignSection />
          </div>
        </main>
      </div>
    </div>
  );
}
