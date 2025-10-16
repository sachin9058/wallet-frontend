import { useState, FC } from "react";
import { HDNodeWallet } from "ethers";
import { Toaster, toast } from "react-hot-toast";
import { Copy } from "lucide-react";
import TransactionItem from "./Transaction";

type Transaction = { hash: string; to: string; amount: string };

const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${type} copied to clipboard!`);
};


const WalletView: FC<{ wallet: HDNodeWallet; balance: string; isBalanceLoading: boolean; transactions: Transaction[] }> = ({ wallet, balance, isBalanceLoading, transactions }) => (
    <div>
        <h2 className="text-3xl font-bold mb-6">Overview</h2>
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-200 mb-8">
            <p className="text-sm font-medium text-slate-500 mb-1">Wallet Address</p>
            <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-slate-700 break-all">{wallet.address}</p>
                <button onClick={() => copyToClipboard(wallet.address, "Address")} className="flex-shrink-0 p-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition">
                    <Copy size={16} className="text-slate-600" />
                </button>
            </div>
            <p className="text-sm font-medium text-slate-500 mt-4 mb-1">Total Balance</p>
            {isBalanceLoading ? (
                <div className="h-8 w-32 bg-slate-200 rounded-md animate-pulse"></div>
            ) : (
                <p className="text-3xl font-bold text-slate-800">{parseFloat(balance).toFixed(5)} ETH</p>
            )}
        </div>
        <h3 className="text-2xl font-bold mb-4">Transaction History</h3>
        {transactions.length === 0 ? (
            <p className="text-slate-500 text-center py-8">No transactions yet.</p>
        ) : (
            <div className="space-y-3">
                {transactions.map((tx) => <TransactionItem key={tx.hash} tx={tx} />)}
            </div>
        )}
    </div>
);

export default WalletView