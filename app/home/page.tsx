import { Home, DollarSign, ShoppingCart, ChevronRight, Settings, Users, MessageSquare, BarChart } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex bg-white">

      {/* ---- LEVI SIDEBAR ---- */}
      <aside className="w-64 bg-[#0A1B4B] text-white p-4 flex flex-col gap- shadow-2xl">

        {/* NASLOV / LOGO */}
        <h1 className="text-xl font-bold tracking-wide mb-7 pl-17">
          Butik 13
        </h1>

        {/* MENI STAVKE */}
        <SidebarItem icon={<Home size={20} />} label="Pocetna" />
        <SidebarItem icon={<DollarSign size={20} />} label="Prodaja" />
        <SidebarItem icon={<ShoppingCart size={20} />} label="Katalog" />
        <SidebarItem icon={<Users size={20} />} label="Unos robe" />
        <SidebarItem icon={<MessageSquare size={20} />} label="Poruke" />
        <SidebarItem icon={<BarChart size={20} />} label="Analitika" />
        
        {/* DONJI SETTINGS */}
        <div className="mt-auto">
          <SidebarItem icon={<Settings size={20} />} label="Podešavanja" />
        </div>

      </aside>

      {/* ---- GLAVNI SADRŽAJ ---- */}
      <main className="flex-1 p-10">
        <h2 className="text-3xl font-bold text-gray-800">Dobrodošao!</h2>
        <p className="mt-4 text-gray-600">Ovde će ići sadržaj tvoje home stranice...</p>
      </main>

    </div>
  );
}

/* ---- JEDNA KOMPONENTA ZA MENU ITEM ---- */
function SidebarItem({ icon, label }: { icon: any; label: string }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl hover:bg-[#1565C0]/40 cursor-pointer transition">
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-md">{label}</span>
      </div>
      <ChevronRight size={18} className="opacity-70" />
    </div>
  );
}
