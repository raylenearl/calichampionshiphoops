import React from 'react';
import {
  ArrowLeftRight,
  ChevronRight,
  Newspaper,
  Users,
  BookOpen,
  DollarSign,
  Archive,
  Play,
} from 'lucide-react';
import { TeamBadge } from './TeamBadge';

interface FeaturedGameStoriesProps {
  onNavigateToNews: (articleId: string) => void;
  onSelectTeam?: (teamId: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

const TRADE_ARTICLE_ID = 's4-blockbuster-trades-barkley-atgusanas-wingate-may';

interface TradeSide {
  teamId: string;
  teamName: string;
  recordNote: string;
  netSalary: string;
  hardCapRoom: string;
  receives: {
    name: string;
    pos: string;
    number?: string;
    ovr?: number;
    note?: string;
  }[];
}

interface TradeCardData {
  id: string;
  tag: string;
  accentBorder: string;
  accentBadge: string;
  headline: string;
  summary: string;
  image: string;
  imageAlt: string;
  sideA: TradeSide;
  sideB: TradeSide;
  takeaways: { label: string; value: string }[];
}

const LATEST_TRADES: TradeCardData[] = [
  {
    id: 'trade-barkley-atgusanas',
    tag: 'BLOCKBUSTER TRADE',
    accentBorder: 'border-amber-500/45 ring-1 ring-amber-500/20 hover:border-amber-400/75',
    accentBadge: 'bg-amber-500 text-slate-950 border-amber-300/60',
    headline: 'Sabrewolves Acquire Cameron Barkley (88 OVR) from Enterprise',
    summary:
      'San Diego reunites former DPOY Cameron Barkley with 93 OVR stars Andre Creek and Kirk Barnes to create a massive frontcourt pairing. Golden State gains expiring salary flexibility and young size alongside #1 pick Carlton Daugherty.',
    image: '/assets/aistudio/8c751ac2-5f2b-4b77-88e9-f107be880704_37709494.webp',
    imageAlt: 'Trade confirmation showing Cameron Barkley and Ralph Gilyard traded to San Diego Sabrewolves for Tingus Atgusanas and Marc Cannady',
    sideA: {
      teamId: 'san-diego-sabrewolves',
      teamName: 'San Diego Sabrewolves',
      recordNote: '4-3 • Won 3',
      netSalary: '+$2.97M',
      hardCapRoom: '$618.90M',
      receives: [
        { name: 'Cameron Barkley', pos: 'C', number: '#43', ovr: 88, note: '4 YRS • $171.87M ($39.97M/yr)' },
        { name: 'Ralph Gilyard', pos: 'PF', ovr: 75, note: '1-Star Forward Depth' },
      ],
    },
    sideB: {
      teamId: 'golden-state-enterprise',
      teamName: 'Golden State Enterprise',
      recordNote: '3-4 • Lost 3',
      netSalary: '-$2.97M',
      hardCapRoom: '$710.06M',
      receives: [
        { name: 'Tingus Atgusanas', pos: 'PF', number: '#11', ovr: 81, note: '1 YR • $37.00M (Expiring)' },
        { name: 'Marc Cannady', pos: 'C', ovr: 73, note: '2-Star Rookie Center' },
      ],
    },
    takeaways: [
      { label: 'Headline Piece', value: 'Barkley (88 OVR)' },
      { label: 'Cap Savings', value: '$2.97M GS' },
      { label: 'Rosters', value: '14 Each' },
    ],
  },
  {
    id: 'trade-may-wingate',
    tag: 'FOUR-PLAYER SWAP',
    accentBorder: 'border-cyan-500/40 ring-1 ring-cyan-500/15 hover:border-cyan-400/70',
    accentBadge: 'bg-cyan-400 text-slate-950 border-cyan-200/60',
    headline: 'Mad Dogs & Admirals Swap Wings and Frontcourt Depth',
    summary:
      'Mired in a seven-game skid, Fresno shakes up its roster by bringing in Clay May and Steven Henderson Sr. Anaheim reinforces its perimeter rotation around Kirk Tinsley and Stephan Sirven with Donnell Wingate and Dean Paxson.',
    image: '/assets/aistudio/d04aabd4-1d4a-4564-a2c0-e7482b2d52a0_02e8135f.webp',
    imageAlt: 'Trade confirmation showing Clay May and Steven Henderson Sr. traded to Fresno Mad Dogs for Donnell Wingate and Dean Paxson',
    sideA: {
      teamId: 'fresno-mad-dogs',
      teamName: 'Fresno Mad Dogs',
      recordNote: '4-8 • Lost 7',
      netSalary: '-$39.56M',
      hardCapRoom: '$797.36M',
      receives: [
        { name: 'Clay May', pos: 'PF', number: '#17', ovr: 74, note: '1 YR • $1.45M' },
        { name: 'Steven Henderson Sr.', pos: 'SG', ovr: 71, note: '1-Star Guard Depth' },
      ],
    },
    sideB: {
      teamId: 'anaheim-admirals',
      teamName: 'Anaheim Admirals',
      recordNote: '3-5',
      netSalary: '+$39.56M',
      hardCapRoom: '$654.39M',
      receives: [
        { name: 'Donnell Wingate', pos: 'SG', number: '#21', ovr: 73, note: '1 YR • $3.00M' },
        { name: 'Dean Paxson', pos: 'SF', ovr: 75, note: '2-Star Wing Depth' },
      ],
    },
    takeaways: [
      { label: 'Key Forward', value: 'May (74 OVR)' },
      { label: 'Key Guard', value: 'Wingate (73 OVR)' },
      { label: 'Rosters', value: '14 Each' },
    ],
  },
];

const ARCHIVED_STORIES = [
  {
    id: 's4-g52-knights-snap-skid-mad-dogs',
    date: 'Dec 17',
    label: 'Knights 65, Mad Dogs 54',
    detail: 'Ed Burks drops 21 (5 threes) as SF snaps 9-game skid',
  },
  {
    id: 's4-g51-vipers-upset-dynamics-first-win',
    date: 'Dec 14',
    label: 'Vipers 79, Dynamics 70',
    detail: 'LB hits 11/16 from three for first Season 4 win',
  },
  {
    id: 's4-podcast-updates-scores-stats-standings',
    date: 'Dec 15',
    label: 'S4 Updates Podcast',
    detail: 'Scores, stats & standings breakdown through Dec 13',
  },
];

export const FeaturedGameStories: React.FC<FeaturedGameStoriesProps> = ({
  onNavigateToNews,
  onSelectTeam,
  onNavigateToTab,
}) => {
  return (
    <section className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <ArrowLeftRight size={18} />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Breaking Trade News
            </h2>
            <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30">
              SEASON 4 • DEC 21
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Two official trades finalized across the league—four franchises shake up their Season 4 rosters.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={() => onNavigateToTab && onNavigateToTab('transactions')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeftRight size={13} className="text-amber-400" />
            <span>Transactions</span>
          </button>
          <button
            onClick={() => onNavigateToTab && onNavigateToTab('rosters')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Users size={13} className="text-amber-400" />
            <span>S4 Rosters</span>
          </button>
          <button
            onClick={() => onNavigateToTab && onNavigateToTab('news')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Newspaper size={13} className="text-amber-400" />
            <span>News Archives</span>
          </button>
        </div>
      </div>

      {/* Two Completed Trades Side-by-Side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {LATEST_TRADES.map((trade) => (
          <article
            key={trade.id}
            className={`bg-slate-900/95 border rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between transition-all duration-200 ${trade.accentBorder}`}
          >
            {/* Trade Graphic Preview */}
            <div
              onClick={() => onNavigateToNews(TRADE_ARTICLE_ID)}
              className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 border-b border-slate-800 cursor-pointer group"
            >
              <img
                src={trade.image}
                alt={trade.imageAlt}
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30" />
              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className={`text-[10px] font-mono font-black uppercase tracking-wider px-2.5 py-1 rounded-full border shadow ${trade.accentBadge}`}>
                  {trade.tag}
                </span>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-500/90 text-slate-950 shadow">
                  VALID TRADE
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                {/* Headline & Summary */}
                <div className="space-y-1.5">
                  <h3
                    onClick={() => onNavigateToNews(TRADE_ARTICLE_ID)}
                    className="text-lg sm:text-xl font-black text-white leading-snug hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {trade.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {trade.summary}
                  </p>
                </div>

                {/* Team-by-Team Return Boxes */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[trade.sideA, trade.sideB].map((side) => (
                    <div
                      key={side.teamId}
                      onClick={() => onSelectTeam && onSelectTeam(side.teamId)}
                      className="bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-3 space-y-2.5 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2 pb-2 border-b border-slate-800/80">
                        <TeamBadge teamId={side.teamId} size="sm" />
                        <div className="min-w-0">
                          <div className="text-xs font-black text-white truncate">
                            {side.teamName}
                          </div>
                          <div className="text-[9px] font-mono font-bold text-amber-400 uppercase tracking-wider">
                            Receives • {side.recordNote}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {side.receives.map((p) => (
                          <div key={p.name} className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-100 truncate">
                                {p.name}
                              </div>
                              <div className="text-[10px] text-slate-400 font-mono leading-tight">
                                {p.pos}{p.number ? ` • ${p.number}` : ''}{p.note ? ` • ${p.note}` : ''}
                              </div>
                            </div>
                            {p.ovr && (
                              <span className="text-[10px] font-mono font-black px-1.5 py-0.5 rounded-md bg-slate-800 text-amber-400 border border-slate-700 shrink-0">
                                {p.ovr}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="pt-1.5 border-t border-slate-800/60 flex items-center justify-between text-[9px] font-mono text-slate-500">
                        <span className="flex items-center gap-0.5">
                          <DollarSign size={10} />
                          Cap: {side.hardCapRoom}
                        </span>
                        <span className="font-bold text-slate-300">Net {side.netSalary}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Key Takeaways Strip */}
                <div className="grid grid-cols-3 gap-2">
                  {trade.takeaways.map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-950/60 border border-slate-800/80 p-2.5 rounded-xl text-center"
                    >
                      <div className="text-[9px] font-mono text-slate-400 font-bold uppercase leading-tight">
                        {stat.label}
                      </div>
                      <div className="text-xs font-black text-amber-400 font-mono mt-0.5 truncate">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Row */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2.5">
                <button
                  onClick={() => onNavigateToTab && onNavigateToTab('transactions')}
                  className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <ArrowLeftRight size={13} className="text-amber-400" />
                  <span>Full Wire</span>
                </button>
                <button
                  onClick={() => onNavigateToNews(TRADE_ARTICLE_ID)}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/15 transition-all cursor-pointer"
                >
                  <BookOpen size={13} />
                  <span>Full Trade Breakdown</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Moved to News Archives Strip */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-xl bg-slate-800 text-amber-400 border border-slate-700">
              <Archive size={16} />
            </span>
            <div>
              <h3 className="text-sm sm:text-base font-black text-white">
                Moved to News Archives
              </h3>
              <p className="text-[11px] text-slate-400">
                Previous front-page double-header recaps (Dec 14 &amp; Dec 17) and the S4 Updates Podcast are now archived.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateToTab && onNavigateToTab('news')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-amber-400 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
          >
            <Newspaper size={13} />
            <span>Open News Archives</span>
            <ChevronRight size={13} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {ARCHIVED_STORIES.map((story) => (
            <button
              key={story.id}
              onClick={() => onNavigateToNews(story.id)}
              className="text-left bg-slate-950/70 hover:bg-slate-800/70 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-3.5 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-mono font-bold uppercase text-amber-400">
                  {story.date} • Archived
                </span>
                <Play size={12} className="text-slate-500 group-hover:text-amber-400 transition-colors" />
              </div>
              <div className="text-xs sm:text-sm font-black text-white group-hover:text-amber-300 transition-colors">
                {story.label}
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                {story.detail}
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
