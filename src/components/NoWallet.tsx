import { FC } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Wallet } from "lucide-react";

const NoWalletView: FC = () => (
    <motion.div
        key="no-wallet"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center h-full text-center"
    >
        <Wallet size={64} className="text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-700">Welcome to CryptoWallet</h2>
        <p className="text-slate-500 mt-2">Create or import a wallet to get started.</p>
    </motion.div>
);

export default NoWalletView