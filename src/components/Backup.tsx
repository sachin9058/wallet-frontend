"use client";
import { useState, useEffect, useMemo } from "react";
import { HDNodeWallet, JsonRpcProvider, parseEther, formatEther } from "ethers";
import { QRCodeSVG } from "qrcode.react";
import { motion, AnimatePresence } from "framer-motion";
import { Toaster, toast } from "react-hot-toast";
import { Wallet, Send, ArrowDownToLine, Copy, X, Loader2, ExternalLink } from "lucide-react";


type Transaction = {
  hash: string;
  to: string;
  amount: string;
};

const TABS = [
  { id: "wallet", label: "Wallet", icon: Wallet },
  { id: "send", label: "Send", icon: Send },
  { id: "receive", label: "Receive", icon: ArrowDownToLine },
];

export default function AnimatedWallet() {
  const [wallet, setWallet] = useState<HDNodeWallet | null>(null);
  const [balance, setBalance] = useState<string>("0");
  const [isBalanceLoading, setIsBalanceLoading] = useState(false);
  const [recipient, setRecipient] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeTab, setActiveTab] = useState<"wallet" | "send" | "receive">("wallet");

  const [newMnemonic, setNewMnemonic] = useState<string | null>(null);

  const provider = useMemo(() => new JsonRpcProvider("https://rpc.ankr.com/eth_holesky"), []);
  const truncateAddress = (address: string) => `${address.slice(0, 6)}...${address.slice(-4)}`;
  const createWallet = () => {
    const newWallet = HDNodeWallet.createRandom();
    const mnemonic = newWallet.mnemonic?.phrase;
    if (mnemonic) {
      setNewMnemonic(mnemonic);
    }
    setWallet(newWallet);
    setActiveTab("wallet");
  };
  const importWallet = () => {
    const phrase = prompt("Enter your 12-word mnemonic phrase:");
    if (!phrase) return;
    try {
      const importedWallet = HDNodeWallet.fromPhrase(phrase);
      setWallet(importedWallet);
      setActiveTab("wallet");
      toast.success("Wallet imported successfully!");
    } catch {
      toast.error("Invalid mnemonic phrase!");
    }
  };

  useEffect(() => {
    if (!wallet) return;
    
    const fetchBalance = async () => {
      setIsBalanceLoading(true);
      try {
        const bal = await provider.getBalance(wallet.address);
        setBalance(formatEther(bal));
      } catch (err) {
        console.error("Failed to fetch balance:", err);
        toast.error("Could not fetch balance.");
      } finally {
        setIsBalanceLoading(false);
      }
    };

    fetchBalance();
  }, [wallet, provider]);

  const sendTransaction = async () => {
    if (!wallet) return toast.error("No wallet loaded!");
    if (!recipient || !amount) return toast.error("Recipient and amount are required!");

    setIsLoading(true);

    const txPromise = wallet.connect(provider).sendTransaction({
      to: recipient,
      value: parseEther(amount),
    });

    toast.promise(txPromise, {
      loading: "Sending transaction...",
      success: (tx) => {
        setTransactions([{ hash: tx.hash, to: recipient, amount }, ...transactions]);
        setRecipient("");
        setAmount("");
        return `Transaction sent!`;
      },
      error: (err) => `Error: ${err.message}`,
    }).finally(() => {
      setIsLoading(false);
    });
  };
  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${type} copied to clipboard!`);
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <AnimatePresence>
        {newMnemonic && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full m-4"
            >
              <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-slate-800">Your New Wallet</h2>
                  <button onClick={() => setNewMnemonic(null)} className="text-slate-400 hover:text-slate-600">
                    <X size={24} />
                  </button>
              </div>
              <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6 border border-red-200">
                  <p className="font-bold">Important: Save this phrase!</p>
                  <p className="text-sm">Write it down and store it in a safe place. Anyone with this phrase can access your funds.</p>
              </div>
              <div className="bg-slate-100 p-4 rounded-lg mb-6 font-mono text-slate-700 grid grid-cols-3 gap-2 text-center">
                  {newMnemonic.split(" ").map((word, i) => (
                      <span key={i} className="py-1">{i+1}. {word}</span>
                  ))}
              </div>
              <div className="flex gap-4">
                  <button 
                      onClick={() => copyToClipboard(newMnemonic, "Mnemonic")} 
                      className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
                  >
                      <Copy size={16} /> Copy Phrase
                  </button>
                  <button 
                      onClick={() => setNewMnemonic(null)}
                      className="w-full px-4 py-2 bg-slate-200 text-slate-800 font-semibold rounded-lg hover:bg-slate-300 transition-colors"
                  >
                      I've Saved It
                  </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row h-screen font-sans bg-slate-50 text-slate-800">
        <aside className="w-full md:w-64 bg-white border-b md:border-r border-slate-200 p-6 flex flex-col justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-8 text-indigo-600 text-center md:text-left">CryptoWallet</h1>
            <nav className="space-y-2">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-md font-semibold ${
                    activeTab === tab.id
                      ? "bg-indigo-600 text-white"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  }`}
                >
                  <tab.icon size={20} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
          <div className="space-y-3 mt-6">
            <button onClick={createWallet} className="w-full px-4 py-2 bg-indigo-100 text-indigo-700 font-semibold rounded-lg hover:bg-indigo-200 transition">Create New Wallet</button>
            <button onClick={importWallet} className="w-full px-4 py-2 bg-slate-200 text-slate-700 font-semibold rounded-lg hover:bg-slate-300 transition">Import Wallet</button>
          </div>
        </aside>
        
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <AnimatePresence mode="wait">
            {!wallet ? (
              <motion.div
                key="no-wallet"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center h-full text-center"
              >
                  <Wallet size={64} className="text-slate-300 mb-4" />
                  <h2 className="text-2xl font-bold text-slate-700">Welcome to CryptoWallet</h2>
                  <p className="text-slate-500 mt-2">Create a new wallet or import an existing one to get started.</p>
              </motion.div>
            ) : (
              <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.25 }}
                >
                {activeTab === "wallet" && (
                  <div>
                    <h2 className="text-3xl font-bold mb-6">Overview</h2>
                    <div className="p-6 bg-white rounded-2xl shadow-sm border border-slate-200 mb-8">
                      <p className="text-sm font-medium text-slate-500 mb-1">Wallet Address</p>
                      <div className="flex items-center justify-between gap-4">
                        <p className="font-mono text-slate-700 break-all">{wallet.address}</p>
                        <button onClick={() => copyToClipboard(wallet.address, "Address")} className="flex-shrink-0 p-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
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
                        {transactions.map((tx, i) => (
                          <div key={i} className="p-4 bg-white border border-slate-200 rounded-xl flex justify-between items-center hover:shadow-md transition-shadow">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-indigo-100 rounded-full"><Send size={20} className="text-indigo-600"/></div>
                                <div>
                                    <p className="font-semibold text-slate-800">Sent {tx.amount} ETH</p>
                                    <p className="text-sm text-slate-500">To: {truncateAddress(tx.to)}</p>
                                </div>
                            </div>
                            <a href={`https://holesky.etherscan.io/tx/${tx.hash}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-indigo-600 hover:underline">
                                View <ExternalLink size={16} />
                            </a>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
                
                {activeTab === "send" && (
                  <div>
                    <h2 className="text-3xl font-bold mb-6">Send ETH</h2>
                    <div className="p-8 bg-white rounded-2xl shadow-sm border border-slate-200 max-w-lg">
                      <div className="space-y-5">
                          <div>
                            <label className="text-sm font-medium text-slate-600 mb-1 block">Recipient Address</label>
                            <input
                              type="text"
                              placeholder="0x..."
                              value={recipient}
                              onChange={(e) => setRecipient(e.target.value)}
                              className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            />
                          </div>
                          <div>
                            <label className="text-sm font-medium text-slate-600 mb-1 block">Amount</label>
                            <input
                              type="text"
                              placeholder="0.0 ETH"
                              value={amount}
                              onChange={(e) => setAmount(e.target.value)}
                              className="w-full p-3 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            />
                          </div>
                        <button
                          onClick={sendTransaction}
                          disabled={isLoading}
                          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors disabled:bg-indigo-400 disabled:cursor-not-allowed"
                        >
                          {isLoading && <Loader2 size={20} className="animate-spin" />}
                          {isLoading ? "Sending..." : "Send"}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "receive" && (
                  <div>
                    <h2 className="text-3xl font-bold mb-6">Receive ETH</h2>
                    <div className="p-8 bg-white rounded-2xl shadow-sm border border-slate-200 max-w-sm text-center mx-auto">
                        <p className="text-slate-500 mb-4">Scan the QR code to receive ETH at your address.</p>
                        <div className="p-4 bg-slate-50 inline-block rounded-xl border border-slate-200">
                           <QRCodeSVG value={wallet.address} size={192} />
                        </div>
                        <p className="mt-4 font-mono text-sm break-all bg-slate-100 p-2 rounded-md">{wallet.address}</p>
                        <button onClick={() => copyToClipboard(wallet.address, "Address")} className="mt-4 flex items-center justify-center gap-2 w-full px-4 py-2 bg-slate-200 text-slate-800 font-semibold rounded-lg hover:bg-slate-300 transition-colors">
                          <Copy size={16} /> Copy Address
                        </button>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </>
  );
}