export const basePollClubAbi = [
  {
    type: "constructor",
    inputs: [],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "VOTE_POINTS",
    inputs: [],
    outputs: [{ name: "", type: "uint256", internalType: "uint256" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "REFERRAL_POINTS",
    inputs: [],
    outputs: [{ name: "", type: "uint256", internalType: "uint256" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "closePoll",
    inputs: [{ name: "pollId", type: "uint256", internalType: "uint256" }],
    outputs: [],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "createPoll",
    inputs: [
      { name: "title", type: "string", internalType: "string" },
      { name: "options", type: "string[]", internalType: "string[]" }
    ],
    outputs: [{ name: "pollId", type: "uint256", internalType: "uint256" }],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "getOptionVotes",
    inputs: [
      { name: "pollId", type: "uint256", internalType: "uint256" },
      { name: "optionIndex", type: "uint256", internalType: "uint256" }
    ],
    outputs: [{ name: "votes", type: "uint256", internalType: "uint256" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getPoll",
    inputs: [{ name: "pollId", type: "uint256", internalType: "uint256" }],
    outputs: [
      { name: "title", type: "string", internalType: "string" },
      { name: "started", type: "bool", internalType: "bool" },
      { name: "ended", type: "bool", internalType: "bool" },
      { name: "totalVotes", type: "uint256", internalType: "uint256" },
      { name: "optionCount", type: "uint256", internalType: "uint256" }
    ],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getPollOptions",
    inputs: [{ name: "pollId", type: "uint256", internalType: "uint256" }],
    outputs: [{ name: "options", type: "string[]", internalType: "string[]" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getPollResults",
    inputs: [{ name: "pollId", type: "uint256", internalType: "uint256" }],
    outputs: [{ name: "votes", type: "uint256[]", internalType: "uint256[]" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getPollSummary",
    inputs: [{ name: "pollId", type: "uint256", internalType: "uint256" }],
    outputs: [
      { name: "title", type: "string", internalType: "string" },
      { name: "options", type: "string[]", internalType: "string[]" },
      { name: "votes", type: "uint256[]", internalType: "uint256[]" },
      { name: "started", type: "bool", internalType: "bool" },
      { name: "ended", type: "bool", internalType: "bool" },
      { name: "totalVotes", type: "uint256", internalType: "uint256" }
    ],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "getVoterProfile",
    inputs: [{ name: "voter", type: "address", internalType: "address" }],
    outputs: [
      { name: "votesCast", type: "uint256", internalType: "uint256" },
      { name: "points", type: "uint256", internalType: "uint256" },
      { name: "referrer", type: "address", internalType: "address" }
    ],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "hasVoted",
    inputs: [
      { name: "", type: "uint256", internalType: "uint256" },
      { name: "", type: "address", internalType: "address" }
    ],
    outputs: [{ name: "", type: "bool", internalType: "bool" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "owner",
    inputs: [],
    outputs: [{ name: "", type: "address", internalType: "address" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "pollCount",
    inputs: [],
    outputs: [{ name: "", type: "uint256", internalType: "uint256" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "referralOf",
    inputs: [{ name: "", type: "address", internalType: "address" }],
    outputs: [{ name: "", type: "address", internalType: "address" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "rewardPoints",
    inputs: [{ name: "", type: "address", internalType: "address" }],
    outputs: [{ name: "", type: "uint256", internalType: "uint256" }],
    stateMutability: "view"
  },
  {
    type: "function",
    name: "transferOwnership",
    inputs: [{ name: "newOwner", type: "address", internalType: "address" }],
    outputs: [],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "vote",
    inputs: [
      { name: "pollId", type: "uint256", internalType: "uint256" },
      { name: "optionIndex", type: "uint256", internalType: "uint256" },
      { name: "referrer", type: "address", internalType: "address" }
    ],
    outputs: [],
    stateMutability: "nonpayable"
  },
  {
    type: "function",
    name: "walletVoteCount",
    inputs: [{ name: "", type: "address", internalType: "address" }],
    outputs: [{ name: "", type: "uint256", internalType: "uint256" }],
    stateMutability: "view"
  },
  {
    type: "event",
    name: "OwnershipTransferred",
    inputs: [
      { name: "previousOwner", type: "address", indexed: true, internalType: "address" },
      { name: "newOwner", type: "address", indexed: true, internalType: "address" }
    ],
    anonymous: false
  },
  {
    type: "event",
    name: "PollClosed",
    inputs: [{ name: "pollId", type: "uint256", indexed: true, internalType: "uint256" }],
    anonymous: false
  },
  {
    type: "event",
    name: "PollCreated",
    inputs: [
      { name: "pollId", type: "uint256", indexed: true, internalType: "uint256" },
      { name: "title", type: "string", indexed: false, internalType: "string" },
      { name: "options", type: "string[]", indexed: false, internalType: "string[]" }
    ],
    anonymous: false
  },
  {
    type: "event",
    name: "ReferralRecorded",
    inputs: [
      { name: "invited", type: "address", indexed: true, internalType: "address" },
      { name: "referrer", type: "address", indexed: true, internalType: "address" }
    ],
    anonymous: false
  },
  {
    type: "event",
    name: "VoteCast",
    inputs: [
      { name: "pollId", type: "uint256", indexed: true, internalType: "uint256" },
      { name: "voter", type: "address", indexed: true, internalType: "address" },
      { name: "optionIndex", type: "uint256", indexed: true, internalType: "uint256" },
      { name: "referrer", type: "address", indexed: false, internalType: "address" },
      { name: "voterPoints", type: "uint256", indexed: false, internalType: "uint256" },
      { name: "optionVotes", type: "uint256", indexed: false, internalType: "uint256" },
      { name: "totalVotes", type: "uint256", indexed: false, internalType: "uint256" }
    ],
    anonymous: false
  }
] as const;
