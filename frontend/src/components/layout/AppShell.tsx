/*
1. Controla a estrutura global da tela
2. Orquestra layout (sidebar + workspace)
*/



import Sidebar from "../../components/layout/Sidebar";
import MainLayout from "../../components/layout/MainLayout";

export default function AppShell() {
  return (
    <div className="h-screen w-screen bg-black text-white overflow-hidden">
      <div className="flex h-full">
        {/* =========================
         * SIDEBAR FIXA
         * ========================= */}
        <div className="flex-shrink-0 relative z-10">
          <Sidebar />
        </div>

        {/* =========================
         * WORKSPACE (CHAT + CANVAS)
         * ========================= */}
        <div className="flex-1 relative">
          <MainLayout />
        </div>
      </div>
    </div>
  );
}
