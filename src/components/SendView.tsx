"use client"
import { useState, useEffect, FC } from "react";
import { Loader2 } from "lucide-react";

const SendView: FC<{ onSend: (recipient: string, amount: string) => void; isLoading: boolean }> = ({
  onSend,
  isLoading,
}) => {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");

  const handleSend = () => {
    onSend(recipient, amount);
  };

    return (
        <div>
            <h2 className="text-3xl font-bold mb-6">Send ETH</h2>
            <div className="p-8 bg-white rounded-2xl shadow-sm border border-slate-200 max-w-lg">
                <div className="space-y-5">
                    <div>
                        <label className="text-sm font-medium text-slate-600 mb-1 block">Recipient Address</label>
                        <input type="text" placeholder="0x..." value={recipient} onChange={(e) => setRecipient(e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"/>
                    </div>
                    <div>
                        <label className="text-sm font-medium text-slate-600 mb-1 block">Amount</label>
                        <input type="text" placeholder="0.0 ETH" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"/>
                    </div>
                    <button onClick={handleSend} disabled={isLoading} className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition">
                        {isLoading && <Loader2 size={20} className="animate-spin" />}
                        {isLoading ? "Sending..." : "Send"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SendView