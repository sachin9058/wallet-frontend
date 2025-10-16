import { FC } from "react";
import { HDNodeWallet } from "ethers";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "react-hot-toast";
import { Copy } from "lucide-react";

const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${type} copied to clipboard!`);
};


const ReceiveView: FC<{ wallet: HDNodeWallet }> = ({ wallet }) => (
    <div>
        <h2 className="text-3xl font-bold mb-6">Receive ETH</h2>
        <div className="p-8 bg-white rounded-2xl shadow-sm border border-slate-200 max-w-sm text-center mx-auto">
            <p className="text-slate-500 mb-4">Scan the QR code to receive ETH at your address.</p>
            <div className="p-4 bg-slate-50 inline-block rounded-xl border border-slate-200">
                <QRCodeSVG value={wallet.address} size={192} />
            </div>
            <p className="mt-4 font-mono text-sm break-all bg-slate-100 p-2 rounded-md">{wallet.address}</p>
            <button onClick={() => copyToClipboard(wallet.address, "Address")} className="mt-4 flex items-center justify-center gap-2 w-full px-4 py-2 bg-slate-200 text-slate-800 font-semibold rounded-lg hover:bg-slate-300 transition">
                <Copy size={16} /> Copy Address
            </button>
        </div>
    </div>
);

export default ReceiveView