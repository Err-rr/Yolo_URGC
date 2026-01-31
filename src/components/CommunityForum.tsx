import { useState } from 'react';
import {
  ThumbsUp,
  ThumbsDown,
  X,
  CheckCircle,
  AlertTriangle,
  XCircle,
} from 'lucide-react';
import { mockProposals } from '../mockData';
import { Proposal } from '../types';
import ProposalCard from './ProposalCard';

type VoteFlash = {
  proposalId: string;
  type: 'up' | 'down';
} | null;

type OfficialVote = 'approve' | 'modify' | 'reject';

export default function CommunityForum() {
  const [proposals, setProposals] = useState<Proposal[]>(mockProposals);
  const [voteFlash, setVoteFlash] = useState<VoteFlash>(null);
  const [officialVotes, setOfficialVotes] = useState<Record<string, OfficialVote>>({});
  const [activeProposalId, setActiveProposalId] = useState<string | null>(null);
  const [officialChoice, setOfficialChoice] = useState<OfficialVote | null>(null);

  const handleCommunityVote = (proposalId: string, vote: 'up' | 'down') => {
    setVoteFlash({ proposalId, type: vote });
    setTimeout(() => setVoteFlash(null), 900);

    setProposals((prev) =>
      prev.map((p) => {
        if (p.id !== proposalId) return p;

        let net = p.netApproval;
        let userVote: 'up' | 'down' | null = vote;

        if (p.userVote === vote) {
          userVote = null;
          net += vote === 'up' ? -1 : 1;
        } else if (p.userVote === null) {
          net += vote === 'up' ? 1 : -1;
        } else {
          net += vote === 'up' ? 2 : -2;
        }

        return { ...p, userVote, netApproval: net };
      })
    );
  };

  const openOfficialVote = (proposalId: string) => {
    if (officialVotes[proposalId]) return;
    setActiveProposalId(proposalId);
  };

  const submitOfficialVote = () => {
    if (!activeProposalId || !officialChoice) return;

    setOfficialVotes((prev) => ({
      ...prev,
      [activeProposalId]: officialChoice,
    }));

    setActiveProposalId(null);
    setOfficialChoice(null);
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-full w-[40%] bg-[radial-gradient(circle_at_left,rgba(0,180,200,0.12),transparent_60%)]" />
      </div>

      <div className="relative z-10 grid min-h-screen grid-cols-12 gap-4 px-4 py-6 md:gap-6 lg:px-8">
        <main className="col-span-12 lg:col-span-9 lg:col-start-3">
          <div className="mb-8 md:mb-10">
            <h1 className="text-2xl md:text-3xl font-semibold text-white">
              Community Governance
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-white/60">
              Community sentiment and official votes are recorded separately.
              Official votes are final.
            </p>
          </div>

          <div className="space-y-4 md:space-y-6">
            {proposals.map((proposal) => (
              <div
                key={proposal.id}
                className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl transition hover:border-teal-400/40"
              >
                {voteFlash?.proposalId === proposal.id && (
                  <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                    <div
                      className={`flex items-center gap-3 rounded-full px-5 py-2.5 text-base md:text-lg font-semibold backdrop-blur-md animate-fadeScale ${
                        voteFlash.type === 'up'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-red-500/20 text-red-300'
                      }`}
                    >
                      {voteFlash.type === 'up' ? (
                        <>
                          <ThumbsUp size={24} />
                          <span>+1</span>
                        </>
                      ) : (
                        <>
                          <ThumbsDown size={24} />
                          <span>-1</span>
                        </>
                      )}
                    </div>
                  </div>
                )}

                <ProposalCard
                  proposal={proposal}
                  onVote={handleCommunityVote}
                  onOfficialVote={() => openOfficialVote(proposal.id)}
                  officialVoted={Boolean(officialVotes[proposal.id])}
                />
              </div>
            ))}
          </div>
        </main>
      </div>

      {activeProposalId && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
          <div
            onClick={() => setActiveProposalId(null)}
            className="absolute inset-0 bg-black/70"
          />

          <div className="relative w-full md:max-w-md rounded-t-xl md:rounded-xl border border-white/10 bg-[#0b0f14] p-6 shadow-2xl">
            <button
              onClick={() => setActiveProposalId(null)}
              className="absolute right-4 top-4 text-white/60 hover:text-white"
            >
              <X />
            </button>

            <h2 className="mb-4 text-lg font-semibold text-white">
              Submit Official Vote
            </h2>

            <div className="space-y-3">
              <VoteOption
                icon={<CheckCircle />}
                label="Approve Proposal"
                active={officialChoice === 'approve'}
                onClick={() => setOfficialChoice('approve')}
              />
              <VoteOption
                icon={<AlertTriangle />}
                label="Approve with Modifications"
                active={officialChoice === 'modify'}
                onClick={() => setOfficialChoice('modify')}
              />
              <VoteOption
                icon={<XCircle />}
                label="Reject Proposal"
                active={officialChoice === 'reject'}
                onClick={() => setOfficialChoice('reject')}
              />
            </div>

            <button
              disabled={!officialChoice}
              onClick={submitOfficialVote}
              className="mt-6 w-full rounded-lg bg-teal-400 py-3 text-sm font-semibold text-black disabled:opacity-40"
            >
              Confirm Vote
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function VoteOption({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-sm transition ${
        active
          ? 'border-teal-400 bg-teal-400/10 text-teal-300'
          : 'border-white/10 text-white/70 hover:border-teal-400/30'
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
