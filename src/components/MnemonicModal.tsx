import { FC } from "react";

import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import {Copy, X} from "lucide-react";

const copyToClipboard = (text: string, type: string) => {
  navigator.clipboard.writeText(text);
  toast.success(`${type} copied to clipboard!`);
};

const MnemonicModal: FC<{ mnemonic: string; onClose: () => void }> = ({ mnemonic, onClose }) => (
  <motion.div
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center"
  >
    <motion.div
      initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
      className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full m-4"
    >
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-slate-800">Your New Wallet</h2>
        <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={24} /></button>
      </div>
      <div className="bg-red-50 text-red-700 p-4 rounded-lg mb-6 border border-red-200">
        <p className="font-bold">Important: Save this phrase!</p>
        <p className="text-sm">Write it down and store it in a safe place. This is the key to your wallet.</p>
      </div>
      <div className="bg-slate-100 p-4 rounded-lg mb-6 font-mono text-slate-700 grid grid-cols-3 gap-2 text-center">
        {mnemonic.split(" ").map((word, i) => <span key={i}>{i + 1}. {word}</span>)}
      </div>
      <div className="flex gap-4">
        <button onClick={() => copyToClipboard(mnemonic, "Mnemonic")} className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition">
          <Copy size={16} /> Copy Phrase
        </button>
        <button onClick={onClose} className="w-full px-4 py-2 bg-slate-200 text-slate-800 font-semibold rounded-lg hover:bg-slate-300 transition">
          I've Saved It
        </button>
      </div>
    </motion.div>
  </motion.div>
);

export default MnemonicModal