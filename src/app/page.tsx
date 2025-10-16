"use client";

import MnemonicModal from "@/components/MnemonicModal";
import NoWalletView from "@/components/NoWallet";
import ReceiveView from "@/components/RecieveView";
import SendView from "@/components/SendView";
import WalletView from "@/components/WalletView";
import { formatEther, parseEther, TransactionResponse, JsonRpcProvider, HDNodeWallet } from "ethers";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import Sidebar from "@/components/Sidebar"; 

type ActiveTab = "wallet" | "send" | "receive";

export default function AnimatedWallet() {
  const [wallet, setWallet] = useState<HDNodeWallet | null>(null);
  const [balance, setBalance] = useState<string>("0");
  const [isBalanceLoading, setIsBalanceLoading] = useState(false);
  const [isTxLoading, setIsTxLoading] = useState(false);
  const [transactions, setTransactions] = useState<
    { hash: string; to: string; amount: string }[]
  >([]);
  const [activeTab, setActiveTab] = useState<ActiveTab>("wallet");
  const [newMnemonic, setNewMnemonic] = useState<string | null>(null);

  const provider = useMemo(
    () => new JsonRpcProvider("https://rpc.ankr.com/eth_holesky"),
    []
  );
  const createWallet = () => {
    const newWallet = HDNodeWallet.createRandom();
    setNewMnemonic(newWallet.mnemonic?.phrase ?? null);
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

  const sendTransaction = async (recipient: string, amount: string) => {
    if (!wallet) return toast.error("No wallet loaded!");
    if (!recipient || !amount) return toast.error("Recipient and amount are required!");

    setIsTxLoading(true);
    try {
      const txResponse: TransactionResponse = await wallet
        .connect(provider)
        .sendTransaction({
          to: recipient,
          value: parseEther(amount),
        });

      toast.success("Transaction sent!");

      setTransactions((prev) => [
        { hash: txResponse.hash, to: recipient, amount },
        ...prev,
      ]);
    } catch (err: any) {
      toast.error(`Error: ${err.message}`);
    } finally {
      setIsTxLoading(false);
    }
  };

  const renderContent = () => {
    if (!wallet) return <NoWalletView />;

    switch (activeTab) {
      case "wallet":
        return (
          <WalletView
            wallet={wallet}
            balance={balance}
            isBalanceLoading={isBalanceLoading}
            transactions={transactions}
          />
        );
      case "send":
        return <SendView onSend={sendTransaction} isLoading={isTxLoading} />;
      case "receive":
        return <ReceiveView wallet={wallet} />;
      default:
        return null;
    }
  };

  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <AnimatePresence>
        {newMnemonic && (
          <MnemonicModal mnemonic={newMnemonic} onClose={() => setNewMnemonic(null)} />
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row h-screen font-sans bg-slate-50 text-slate-800">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onCreateWallet={createWallet}
          onImportWallet={importWallet}
        />
        <main className="flex-1 p-6 md:p-10 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.25 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </>
  );
}
