// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

contract BasePollClub {
    struct Poll {
        string title;
        string[] options;
        bool started;
        bool ended;
        uint256 totalVotes;
    }

    address public owner;
    uint256 public pollCount;

    uint256 public constant VOTE_POINTS = 10;
    uint256 public constant REFERRAL_POINTS = 25;

    mapping(uint256 => Poll) private polls;
    mapping(uint256 => mapping(uint256 => uint256)) private optionVotes;
    mapping(uint256 => mapping(address => bool)) public hasVoted;
    mapping(address => uint256) public walletVoteCount;
    mapping(address => uint256) public rewardPoints;
    mapping(address => address) public referralOf;

    event OwnershipTransferred(address indexed previousOwner, address indexed newOwner);
    event PollCreated(uint256 indexed pollId, string title, string[] options);
    event PollClosed(uint256 indexed pollId);
    event VoteCast(
        uint256 indexed pollId,
        address indexed voter,
        uint256 indexed optionIndex,
        address referrer,
        uint256 voterPoints,
        uint256 optionVotes,
        uint256 totalVotes
    );
    event ReferralRecorded(address indexed invited, address indexed referrer);

    modifier onlyOwner() {
        require(msg.sender == owner, "BasePollClub: caller is not owner");
        _;
    }

    constructor() {
        owner = msg.sender;
        emit OwnershipTransferred(address(0), msg.sender);
    }

    function transferOwnership(address newOwner) external onlyOwner {
        require(newOwner != address(0), "BasePollClub: zero owner");
        emit OwnershipTransferred(owner, newOwner);
        owner = newOwner;
    }

    function createPoll(string calldata title, string[] calldata options) external onlyOwner returns (uint256 pollId) {
        require(bytes(title).length > 0, "BasePollClub: empty title");
        require(options.length >= 2, "BasePollClub: need options");

        pollId = pollCount;
        Poll storage poll = polls[pollId];
        poll.title = title;
        poll.started = true;

        for (uint256 i = 0; i < options.length; i++) {
            require(bytes(options[i]).length > 0, "BasePollClub: empty option");
            poll.options.push(options[i]);
        }

        pollCount++;
        emit PollCreated(pollId, title, options);
    }

    function closePoll(uint256 pollId) external onlyOwner {
        Poll storage poll = polls[pollId];
        require(pollId < pollCount, "BasePollClub: poll not found");
        require(!poll.ended, "BasePollClub: already ended");

        poll.ended = true;
        emit PollClosed(pollId);
    }

    function vote(uint256 pollId, uint256 optionIndex, address referrer) external {
        Poll storage poll = polls[pollId];
        require(pollId < pollCount, "BasePollClub: poll not found");
        require(poll.started, "BasePollClub: poll not started");
        require(!poll.ended, "BasePollClub: poll ended");
        require(optionIndex < poll.options.length, "BasePollClub: bad option");
        require(!hasVoted[pollId][msg.sender], "BasePollClub: already voted");

        hasVoted[pollId][msg.sender] = true;
        walletVoteCount[msg.sender] += 1;
        rewardPoints[msg.sender] += VOTE_POINTS;

        address normalizedReferrer = address(0);
        if (
            walletVoteCount[msg.sender] == 1 &&
            referralOf[msg.sender] == address(0) &&
            referrer != address(0) &&
            referrer != msg.sender
        ) {
            referralOf[msg.sender] = referrer;
            rewardPoints[msg.sender] += REFERRAL_POINTS;
            rewardPoints[referrer] += REFERRAL_POINTS;
            normalizedReferrer = referrer;
            emit ReferralRecorded(msg.sender, referrer);
        }

        optionVotes[pollId][optionIndex] += 1;
        poll.totalVotes += 1;

        emit VoteCast(
            pollId,
            msg.sender,
            optionIndex,
            normalizedReferrer,
            rewardPoints[msg.sender],
            optionVotes[pollId][optionIndex],
            poll.totalVotes
        );
    }

    function getPoll(uint256 pollId)
        external
        view
        returns (string memory title, bool started, bool ended, uint256 totalVotes, uint256 optionCount)
    {
        require(pollId < pollCount, "BasePollClub: poll not found");
        Poll storage poll = polls[pollId];
        return (poll.title, poll.started, poll.ended, poll.totalVotes, poll.options.length);
    }

    function getPollOptions(uint256 pollId) external view returns (string[] memory options) {
        require(pollId < pollCount, "BasePollClub: poll not found");
        return polls[pollId].options;
    }

    function getOptionVotes(uint256 pollId, uint256 optionIndex) external view returns (uint256 votes) {
        require(pollId < pollCount, "BasePollClub: poll not found");
        require(optionIndex < polls[pollId].options.length, "BasePollClub: bad option");
        return optionVotes[pollId][optionIndex];
    }

    function getPollResults(uint256 pollId) external view returns (uint256[] memory votes) {
        require(pollId < pollCount, "BasePollClub: poll not found");
        uint256 optionCount = polls[pollId].options.length;
        votes = new uint256[](optionCount);

        for (uint256 i = 0; i < optionCount; i++) {
            votes[i] = optionVotes[pollId][i];
        }
    }

    function getPollSummary(uint256 pollId)
        external
        view
        returns (
            string memory title,
            string[] memory options,
            uint256[] memory votes,
            bool started,
            bool ended,
            uint256 totalVotes
        )
    {
        require(pollId < pollCount, "BasePollClub: poll not found");
        Poll storage poll = polls[pollId];
        uint256 optionCount = poll.options.length;
        votes = new uint256[](optionCount);

        for (uint256 i = 0; i < optionCount; i++) {
            votes[i] = optionVotes[pollId][i];
        }

        return (poll.title, poll.options, votes, poll.started, poll.ended, poll.totalVotes);
    }

    function getVoterProfile(address voter)
        external
        view
        returns (uint256 votesCast, uint256 points, address referrer)
    {
        return (walletVoteCount[voter], rewardPoints[voter], referralOf[voter]);
    }
}
