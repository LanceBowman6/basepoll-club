import { coinbaseWallet, injected } from "wagmi/connectors";
import { createConfig, http } from "wagmi";
import { base } from "wagmi/chains";
import { dataSuffix } from "./env";
import type { EIP1193Provider } from "viem";
import type { InjectedParameters } from "wagmi/connectors";

type WalletProvider = EIP1193Provider & {
  isMetaMask?: boolean;
  isOkxWallet?: boolean;
  isOKExWallet?: boolean;
  isCoinbaseWallet?: boolean;
  providers?: WalletProvider[];
};

type InjectedTarget = NonNullable<InjectedParameters["target"]>;

const isOkxProvider = (provider: WalletProvider | undefined) =>
  Boolean(provider?.isOkxWallet || provider?.isOKExWallet);

const isMetaMaskProvider = (provider: WalletProvider | undefined) =>
  Boolean(provider?.isMetaMask && !provider?.isCoinbaseWallet && !isOkxProvider(provider));

const okxTarget = (() => {
    return {
      id: "okx",
      name: "OKX Wallet",
      provider(window) {
        const ethereum = window?.ethereum as WalletProvider | undefined;
        return ethereum?.providers?.find(isOkxProvider) ?? (isOkxProvider(ethereum) ? ethereum : undefined);
      }
    };
}) as InjectedTarget;

const metaMaskTarget = (() => {
    return {
      id: "metaMask",
      name: "MetaMask",
      provider(window) {
        const ethereum = window?.ethereum as WalletProvider | undefined;
        return ethereum?.providers?.find(isMetaMaskProvider) ?? (isMetaMaskProvider(ethereum) ? ethereum : undefined);
      }
    };
}) as InjectedTarget;

export const okxConnector = injected({ target: okxTarget });

export const metaMaskConnector = injected({ target: metaMaskTarget });

export const coinbaseConnector = coinbaseWallet({
  appName: "BasePoll Club",
  preference: "eoaOnly"
});

export const wagmiConfig = createConfig({
  chains: [base],
  connectors: [okxConnector, metaMaskConnector, coinbaseConnector],
  transports: {
    [base.id]: http()
  },
  ssr: true
});

export const attributionDataSuffix = dataSuffix;
