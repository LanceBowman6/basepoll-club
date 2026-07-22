import { isAddress, zeroAddress } from "viem";

export const chainId = Number(process.env.NEXT_PUBLIC_CHAIN_ID ?? "8453");

export const contractAddress = (
  isAddress(process.env.NEXT_PUBLIC_CONTRACT_ADDRESS ?? "")
    ? process.env.NEXT_PUBLIC_CONTRACT_ADDRESS
    : "0x7D54f6D4AB0E766b1b57B9f76E41494552Fa15C0"
) as `0x${string}`;

export const builderCode = process.env.NEXT_PUBLIC_BUILDER_CODE ?? "bc_hsl01888";

export const baseAppId = process.env.NEXT_PUBLIC_BASE_APP_ID ?? "[这里填 base.dev Verify token]";

const configuredSuffix = process.env.NEXT_PUBLIC_DATA_SUFFIX;

export const dataSuffix = (
  configuredSuffix && /^0x[0-9a-fA-F]*$/.test(configuredSuffix)
    ? configuredSuffix
    : "0x"
) as `0x${string}`;

export const hasContractAddress = contractAddress !== zeroAddress;
