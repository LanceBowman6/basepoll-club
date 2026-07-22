"use client";

import { Wallet, X } from "lucide-react";
import { useConnect } from "wagmi";
import { coinbaseConnector, metaMaskConnector, okxConnector } from "@/lib/wagmi";

type WalletChooserProps = {
  open: boolean;
  onClose: () => void;
};

const walletOptions = [
  { id: "okx", label: "OKX Wallet", connector: okxConnector },
  { id: "metaMask", label: "MetaMask", connector: metaMaskConnector },
  { id: "coinbaseWalletSDK", label: "Coinbase Wallet", connector: coinbaseConnector }
];

export function WalletChooser({ open, onClose }: WalletChooserProps) {
  const { connect, isPending, variables } = useConnect({
    mutation: {
      onSuccess: onClose
    }
  });

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end bg-black/70 p-4 backdrop-blur-sm sm:items-center sm:justify-center">
      <div className="w-full max-w-md rounded-lg border border-line bg-panel p-4 shadow-glow">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm text-white/55">Choose wallet</p>
            <h2 className="text-xl font-semibold text-white">Connect Wallet</h2>
          </div>
          <button
            type="button"
            aria-label="Close wallet selector"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-md border border-line text-white/70 transition hover:border-white/30 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="grid gap-3">
          {walletOptions.map((wallet) => (
            <button
              key={wallet.label}
              type="button"
              onClick={() => connect({ connector: wallet.connector })}
              className="flex h-14 items-center justify-between rounded-md border border-line bg-white/[0.03] px-4 text-left text-base font-semibold text-white transition hover:border-baseblue hover:bg-baseblue/10"
            >
              <span className="flex items-center gap-3">
                <Wallet size={18} className="text-mint" />
                {wallet.label}
              </span>
              <span className="text-xs font-medium text-white/45">
                {isPending && variables?.connector === wallet.connector ? "Opening" : "Select"}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
