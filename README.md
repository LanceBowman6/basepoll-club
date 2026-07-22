# BasePoll Club

BasePoll Club is a mobile-first Base Mini App for single-choice onchain polls.

Users connect one of three supported wallets, vote once per poll, view live public results, earn reward points, and share referral links that reward both inviter and invited voter on the invited user's first vote.

## Stack

- Next.js App Router
- TypeScript
- Wagmi native connectors
- Viem
- Tailwind CSS
- Solidity Voting contract

## Local Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Contract

The Voting contract lives at `contracts/BasePollClub.sol`.

Configured Base contract address:

```text
0x7D54f6D4AB0E766b1b57B9f76E41494552Fa15C0
```

## Attribution

Offchain attribution is hardcoded in `app/layout.tsx`:

```html
<meta name="base:app_id" content="6a607d42426d14cfbad576ad" />
<meta name="base:builder_code" content="bc_hsl01888" />
```

Onchain attribution is wired through the `dataSuffix` value from `lib/env.ts` and passed into the `writeContract` call in `app/page.tsx`.

## Wallets

The app exposes only OKX Wallet, MetaMask, and Coinbase Wallet connection choices.

## Referral Flow

The app reads ?ref= from the URL and sends the validated address to the contract on first vote.
