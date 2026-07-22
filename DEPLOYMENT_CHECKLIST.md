# Deployment Checklist

- Confirm `NEXT_PUBLIC_CONTRACT_ADDRESS` points to the deployed Base contract.
- Confirm `base:app_id` is visible in the rendered page source.
- Confirm only OKX Wallet, MetaMask, and Coinbase Wallet are shown in the wallet selector.
- Confirm wallet connect and disconnect flows work.
- Confirm `Submit Vote` opens a transaction.
- Confirm vote totals, user vote status, and points refresh after confirmation.
- Confirm referral links include `?ref=`.
- Confirm referral address is passed to the contract on first vote.
- Confirm transaction input data ends with the configured ERC-8021 `dataSuffix`.
- Confirm Vercel Deployment Protection is disabled.

## Verified Locally

- TypeScript typecheck passes.
- Production build passes.

## Live URL

Production deployments should use the asepoll-club Vercel project name.
