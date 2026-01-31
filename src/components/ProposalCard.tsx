import { useState } from 'react';
import {
  ThumbsUp,
  ThumbsDown,
  MessageSquare,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { Proposal } from '../types';

interface ProposalCardProps {
  proposal: Proposal;
  onVote: (proposalId: string, vote: 'up' | 'down') => void;
  onOfficialVote: () => void;
  officialVoted: boolean;
}

export default function ProposalCard({
  proposal,
  onVote,
  onOfficialVote,
  officialVoted,
}: ProposalCardProps) {
  const [showReplies, setShowReplies] = useState(false);

  const handleVote = (vote: 'up' | 'down') => {
    onVote(proposal.id, vote);
  };

  return (
    <div className="bg-zinc-900/50 backdrop-blur-sm rounded-lg border border-zinc-800/50 overflow-hidden hover:border-zinc-700/50 transition-colors">
      <div className="flex">
        <div className="flex flex-col items-center gap-2 p-4 bg-zinc-950/50 border-r border-zinc-800/50">
          <button
            onClick={() => handleVote('up')}
            className={`p-2 rounded-lg transition-all duration-200 ${
              proposal.userVote === 'up'
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'text-zinc-500 hover:text-emerald-400 hover:bg-emerald-500/10'
            }`}
          >
            <ThumbsUp size={18} />
          </button>

          <div className="text-center">
            <div
              className={`text-lg font-bold font-mono ${
                proposal.netApproval > 0
                  ? 'text-emerald-400'
                  : proposal.netApproval < 0
                  ? 'text-red-400'
                  : 'text-zinc-400'
              }`}
            >
              {proposal.netApproval > 0 ? '+' : ''}
              {proposal.netApproval}
            </div>
            <div className="text-[10px] text-zinc-600 uppercase tracking-wider">
              Net
            </div>
          </div>

          <button
            onClick={() => handleVote('down')}
            className={`p-2 rounded-lg transition-all duration-200 ${
              proposal.userVote === 'down'
                ? 'bg-red-500/20 text-red-400'
                : 'text-zinc-500 hover:text-red-400 hover:bg-red-500/10'
            }`}
          >
            <ThumbsDown size={18} />
          </button>
        </div>

        <div className="flex-1 p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded text-xs text-cyan-400 font-mono">
                  {proposal.location}
                </span>
                <span className="text-xs text-zinc-500">
                  by {proposal.author}
                </span>
              </div>
              <p className="text-sm text-zinc-300 leading-relaxed">
                {proposal.summary}
              </p>
            </div>
          </div>

          <div className="mb-4">
            <img
              src={proposal.imageUrl}
              alt={proposal.location}
              className="w-full h-48 object-cover rounded-lg border border-zinc-800/50"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-xs text-zinc-400 font-mono">
                  ΔT: -{proposal.tempReduction}°C
                </span>
              </div>

              <button
                onClick={() => setShowReplies(!showReplies)}
                className="flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
              >
                <MessageSquare size={14} />
                <span>
                  {proposal.replies.length} Discussion
                  {proposal.replies.length !== 1 ? 's' : ''}
                </span>
                {showReplies ? (
                  <ChevronUp size={14} />
                ) : (
                  <ChevronDown size={14} />
                )}
              </button>
            </div>

            <button
              onClick={onOfficialVote}
              disabled={officialVoted}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                officialVoted
                  ? 'bg-white/10 text-white/40 cursor-not-allowed'
                  : 'border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20'
              }`}
            >
              {officialVoted ? 'Already Voted' : 'Submit Official Vote'}
            </button>
          </div>

          {showReplies && proposal.replies.length > 0 && (
            <div className="mt-4 pt-4 border-t border-zinc-800/50 space-y-3">
              {proposal.replies.map((reply) => (
                <div
                  key={reply.id}
                  className="bg-zinc-950/50 rounded-lg p-4 border border-zinc-800/30"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-zinc-400">
                      {reply.author}
                    </span>
                    <span className="text-xs text-zinc-600">
                      {reply.timestamp}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {reply.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
