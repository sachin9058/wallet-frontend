import { useState, useEffect, FC } from "react";
import { Wallet, Send, ArrowDownToLine} from "lucide-react";


type Transaction = { hash: string; to: string; amount: string };
type ActiveTab = "wallet" | "send" | "receive";

const TABS = [
  { id: "wallet", label: "Wallet", icon: Wallet },
  { id: "send", label: "Send", icon: Send },
  { id: "receive", label: "Receive", icon: ArrowDownToLine },
] as const;

const Sidebar: FC<{ activeTab: ActiveTab; setActiveTab: (tab: ActiveTab) => void; onCreateWallet: () => void; onImportWallet: () => void; }> = ({ activeTab, setActiveTab, onCreateWallet, onImportWallet }) => (
  <aside className="w-full md:w-64 bg-white border-b md:border-r border-slate-200 p-6 flex flex-col justify-between">
    <div>
      <h1 className="text-2xl font-bold mb-8 text-indigo-600 text-center md:text-left">CryptoWallet</h1>
      <nav className="space-y-2">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-md font-semibold ${activeTab === tab.id ? "bg-indigo-600 text-white" : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"}`}
          >
            <tab.icon size={20} />
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
    <div className="space-y-3 mt-6">
      <button onClick={onCreateWallet} className="w-full px-4 py-2 bg-indigo-100 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-200 transition">Create New Wallet</button>
      <button onClick={onImportWallet} className="w-full px-4 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition">Import Wallet</button>
    </div>
  </aside>
);

export default Sidebar