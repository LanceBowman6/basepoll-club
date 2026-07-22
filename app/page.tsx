"use client";

import { BarChart3, Check, Copy, Gift, Link2, Power, RefreshCcw, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { formatUnits, isAddress, zeroAddress } from "viem";
import {
  useAccount,
  useDisconnect,
  useReadContract,
  useSwitchChain,
  useWaitForTransactionReceipt,
  useWriteContract
} from "wagmi";
import { basePollClubAbi } from "@/lib/basePollClubAbi";
import { contractAddress, dataSuffix, hasContractAddress } from "@/lib/env";
import { Providers } from "./providers";
import { WalletChooser } from "@/components/WalletChooser";

const POLL_ID = 0n;
const BASE_CHAIN_ID = 8453;
const DEFAULT_POLL_TITLE = "What should BasePoll Club focus on next?";
const DEFAULT_POLL_OPTIONS = ["Better rewards", "More polls", "Referral contests"];

function shortAddress(address?: `0x${string}`) {
  if (!address) return "Not connected";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function percent(votes: bigint, totalVotes: bigint) {
  if (totalVotes === 0n) return 0;
  return Number((votes * 100n) / totalVotes);
}

function BasePollApp() {
  const { address, isConnected, chainId } = useAccount();
  const { disconnect } = useDisconnect();
  const { switchChain } = useSwitchChain();
  const [walletOpen, setWalletOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"vote" | "results" | "invite">("vote");
  const [copied, setCopied] = useState(false);

  const referrer = useMemo(() => {
    if (typeof window === "undefined") return zeroAddress;
    const value = new URLSearchParams(window.location.search).get("ref");
    return value && isAddress(value) ? value : zeroAddress;
  }, []);

  const pollQuery = useReadContract({
    address: contractAddress,
    abi: basePollClubAbi,
    functionName: "getPollSummary",
    args: [POLL_ID],
    query: {
      enabled: hasContractAddress
    }
  });

  const ownerQuery = useReadContract({
    address: contractAddress,
    abi: basePollClubAbi,
    functionName: "owner",
    query: {
      enabled: hasContractAddress
    }
  });

  const votedQuery = useReadContract({
    address: contractAddress,
    abi: basePollClubAbi,
    functionName: "hasVoted",
    args: [POLL_ID, address ?? zeroAddress],
    query: {
      enabled: hasContractAddress && Boolean(address)
    }
  });

  const profileQuery = useReadContract({
    address: contractAddress,
    abi: basePollClubAbi,
    functionName: "getVoterProfile",
    args: [address ?? zeroAddress],
    query: {
      enabled: hasContractAddress && Boolean(address)
    }
  });

  const { data: voteHash, isPending: isSubmitting, writeContract, error: writeError } = useWriteContract();
  const receiptQuery = useWaitForTransactionReceipt({ hash: voteHash });

  useEffect(() => {
    if (receiptQuery.isSuccess) {
      pollQuery.refetch();
      ownerQuery.refetch();
      votedQuery.refetch();
      profileQuery.refetch();
    }
  }, [receiptQuery.isSuccess, ownerQuery, pollQuery, profileQuery, votedQuery]);

  const pollData = pollQuery.data;
  const hasActivePoll = Boolean(pollData && pollData[1].length > 0);
  const title = pollData?.[0] ?? "Poll not initialized";
  const options = pollData?.[1] ?? [];
  const votes = pollData?.[2] ?? [];
  const displayOptions = hasActivePoll ? options : DEFAULT_POLL_OPTIONS;
  const ended = pollData?.[4] ?? false;
  const totalVotes = pollData?.[5] ?? 0n;
  const hasVoted = votedQuery.data ?? false;
  const points = profileQuery.data?.[1] ?? 0n;
  const savedReferrer = profileQuery.data?.[2] ?? zeroAddress;
  const isBaseChain = chainId === BASE_CHAIN_ID;
  const isOwner = Boolean(address && ownerQuery.data && address.toLowerCase() === ownerQuery.data.toLowerCase());
  const inviteLink =
    typeof window === "undefined" || !address
      ? "Connect to generate your link"
      : `${window.location.origin}${window.location.pathname}?ref=${address}`;

  const primaryLabel = !isConnected
    ? "Connect Wallet"
    : !isBaseChain
      ? "Switch to Base"
      : !hasActivePoll && isOwner
        ? "Initialize Poll"
        : !hasActivePoll
          ? "Poll Not Ready"
    : hasVoted
      ? "Voted"
      : selectedOption === null
        ? "Select an Option"
        : "Submit Vote";

  const canInitializePoll = isConnected && isBaseChain && isOwner && !hasActivePoll && hasContractAddress;
  const canSubmit =
    isConnected && isBaseChain && selectedOption !== null && !hasVoted && hasContractAddress && hasActivePoll && !ended;

  const handlePrimary = () => {
    if (!isConnected) {
      setWalletOpen(true);
      return;
    }

    if (!isBaseChain) {
      switchChain({ chainId: BASE_CHAIN_ID });
      return;
    }

    if (canInitializePoll) {
      writeContract({
        address: contractAddress,
        abi: basePollClubAbi,
        functionName: "createPoll",
        args: [DEFAULT_POLL_TITLE, DEFAULT_POLL_OPTIONS],
        dataSuffix
      });
      return;
    }

    if (!canSubmit || selectedOption === null) return;

    writeContract({
      address: contractAddress,
      abi: basePollClubAbi,
      functionName: "vote",
      args: [POLL_ID, BigInt(selectedOption), referrer],
      dataSuffix
    });
  };

  const copyInvite = async () => {
    if (!address || typeof navigator === "undefined") return;
    await navigator.clipboard.writeText(inviteLink);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 pb-24 pt-5 sm:px-6 lg:px-8">
      <header className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-mint">BasePoll Club</p>
          <h1 className="mt-2 max-w-xl text-3xl font-semibold tracking-normal text-white sm:text-5xl">
            Vote once. See the crowd. Earn points.
          </h1>
        </div>
        {isConnected ? (
          <button
            type="button"
            aria-label="Disconnect wallet"
            onClick={() => disconnect()}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-line bg-white/[0.03] text-white/70 transition hover:border-coral hover:text-coral"
          >
            <Power size={18} />
          </button>
        ) : null}
      </header>

      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <div id="vote" className="rounded-lg border border-line bg-panel/90 p-4 shadow-glow sm:p-5">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-white/40">Active poll</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">{title}</h2>
            </div>
            <div className="rounded-md border border-line px-3 py-2 text-sm text-white/65">
              {ended ? "Closed" : "Live"}
            </div>
          </div>

          {!hasContractAddress ? (
            <div className="mb-4 rounded-md border border-coral/40 bg-coral/10 p-3 text-sm text-coral">
              Add NEXT_PUBLIC_CONTRACT_ADDRESS after deploying the contract.
            </div>
          ) : null}

          {hasContractAddress && pollQuery.isError ? (
            <div className="mb-4 rounded-md border border-coral/40 bg-coral/10 p-3 text-sm text-coral">
              No poll exists on this contract yet. Connect the owner wallet to initialize the first poll.
            </div>
          ) : null}

          <div className="grid gap-3">
            {displayOptions.map((option, index) => {
              const optionVotes = votes[index] ?? 0n;
              const share = percent(optionVotes, totalVotes);
              const selected = selectedOption === index;

              return (
                <button
                  key={`${option}-${index}`}
                  type="button"
                  disabled={!isConnected || !hasActivePoll || hasVoted || ended}
                  onClick={() => setSelectedOption(index)}
                  className={`relative min-h-[72px] overflow-hidden rounded-md border p-4 text-left transition ${
                    selected
                      ? "border-baseblue bg-baseblue/15"
                      : "border-line bg-white/[0.025] hover:border-white/25"
                  } ${!isConnected || !hasActivePoll || hasVoted || ended ? "opacity-80" : ""}`}
                >
                  <div
                    className="absolute inset-y-0 left-0 bg-baseblue/20 transition-all"
                    style={{ width: `${share}%` }}
                  />
                  <div className="relative flex items-center justify-between gap-4">
                    <span className="font-semibold text-white">{option}</span>
                    <span className="flex shrink-0 items-center gap-2 text-sm text-white/60">
                      {selected ? <Check size={16} className="text-mint" /> : null}
                      {formatUnits(optionVotes, 0)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            disabled={
              (isConnected && isBaseChain && !canSubmit && !canInitializePoll) || isSubmitting || receiptQuery.isLoading
            }
            onClick={handlePrimary}
            className="mt-5 h-14 w-full rounded-md bg-baseblue text-base font-semibold text-white transition hover:bg-[#1a66ff] disabled:bg-white/10 disabled:text-white/45"
          >
            {isSubmitting || receiptQuery.isLoading ? "Submitting" : primaryLabel}
          </button>

          {writeError ? <p className="mt-3 text-sm text-coral">{writeError.message}</p> : null}
          {receiptQuery.isSuccess ? <p className="mt-3 text-sm text-mint">Vote confirmed.</p> : null}
        </div>

        <aside className="grid gap-4">
          <div className="rounded-lg border border-line bg-panel/90 p-4">
            <p className="mb-3 text-xs uppercase tracking-[0.16em] text-white/40">Wallet</p>
            <div className="flex items-center justify-between gap-3">
              <span className="break-all text-lg font-semibold text-white">{shortAddress(address)}</span>
              {isConnected ? (
                <span className="rounded-md bg-mint/10 px-2 py-1 text-xs font-semibold text-mint">Connected</span>
              ) : (
                <span className="rounded-md bg-white/10 px-2 py-1 text-xs font-semibold text-white/50">Offline</span>
              )}
            </div>
            <p className="mt-3 text-sm text-white/45">Chain ID: {chainId ?? "Not connected"}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div id="results" className="rounded-lg border border-line bg-panel/90 p-4">
              <Users size={18} className="mb-3 text-mint" />
              <p className="text-sm text-white/50">Total votes</p>
              <p className="mt-1 text-3xl font-semibold text-white">{formatUnits(totalVotes, 0)}</p>
            </div>
            <div className="rounded-lg border border-line bg-panel/90 p-4">
              <Gift size={18} className="mb-3 text-mint" />
              <p className="text-sm text-white/50">Reward points</p>
              <p className="mt-1 text-3xl font-semibold text-white">{formatUnits(points, 0)}</p>
            </div>
          </div>

          <div id="invite" className="rounded-lg border border-line bg-panel/90 p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.16em] text-white/40">Referral link</p>
              <Link2 size={16} className="text-white/40" />
            </div>
            <p className="break-all rounded-md border border-line bg-black/20 p-3 text-sm text-white/70">{inviteLink}</p>
            <button
              type="button"
              disabled={!address}
              onClick={copyInvite}
              className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded-md border border-line text-sm font-semibold text-white/80 transition hover:border-mint hover:text-mint disabled:text-white/35"
            >
              <Copy size={15} />
              {copied ? "Copied" : "Copy Link"}
            </button>
            <p className="mt-3 text-sm text-white/45">Current referrer: {shortAddress(referrer)}</p>
            <p className="mt-1 text-sm text-white/45">Saved referrer: {shortAddress(savedReferrer as `0x${string}`)}</p>
          </div>
        </aside>
      </section>

      <nav className="fixed inset-x-0 bottom-0 border-t border-line bg-ink/95 px-4 py-3 backdrop-blur sm:hidden">
        <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
          {[
            { id: "vote", label: "Vote", icon: RefreshCcw },
            { id: "results", label: "Results", icon: BarChart3 },
            { id: "invite", label: "Invite", icon: Gift }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id as "vote" | "results" | "invite");
                  document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className={`flex h-11 items-center justify-center gap-2 rounded-md text-sm font-semibold ${
                  activeTab === item.id ? "bg-white/10 text-white" : "text-white/45"
                }`}
              >
                <Icon size={16} />
                {item.label}
              </button>
            );
          })}
        </div>
      </nav>

      <WalletChooser open={walletOpen} onClose={() => setWalletOpen(false)} />
    </main>
  );
}

export default function Page() {
  return (
    <Providers>
      <BasePollApp />
    </Providers>
  );
}
