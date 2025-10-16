import { FC } from "react";
import { Wallet, Send, ExternalLink } from "lucide-react";



type Transaction = { hash: string; to: string; amount: string };

const truncateAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;


const TransactionItem: FC<{ tx: Transaction }> = ({ tx }) => (
  <div className="p-4 bg-white border border-slate-200 rounded-xl flex justify-between items-center hover:shadow-md transition-shadow">
    <div className="flex items-center gap-4">
      <div className="p-3 bg-indigo-100 rounded-full"><Send size={20} className="text-indigo-600" /></div>
      <div>
        <p className="font-semibold text-slate-800">Sent {tx.amount} ETH</p>
        <p className="text-sm text-slate-500">To: {truncateAddress(tx.to)}</p>
      </div>
    </div>
    <a href={`https://holesky.etherscan.io/tx/${tx.hash}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-indigo-600 hover:underline">
      View <ExternalLink size={16} />
    </a>
  </div>
);

export default TransactionItem