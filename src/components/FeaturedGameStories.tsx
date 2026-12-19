import React from 'react';
import {
  Flame,
  ChevronRight,
  Sparkles,
  Calendar,
  ExternalLink,
  Newspaper,
  Tv,
  BarChart3,
  BookOpen,
} from 'lucide-react';
import { TeamBadge } from './TeamBadge';
import burksSfVsFreImg from '../assets/images/Burks_SF_vs_FRE_s4.webp';
import mcMillianLbVsLaImg from '../assets/images/McMillian_LB_vs_LA_s4.webp';

interface FeaturedGameStoriesProps {
  onNavigateToNews: (articleId: string) => void;
  onSelectTeam?: (teamId: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

const DOUBLE_HEADER_YOUTUBE_URL = 'https://www.youtube.com/watch?v=NgHN7SXTBLE';
const DOUBLE_HEADER_YOUTUBE_EMBED = 'https://www.youtube.com/embed/NgHN7SXTBLE?si=XZJh2ZMds53HyiQx';

interface FrontPageGameCard {
  id: string;
  articleId: string;
  date: string;
  badgeTag: string;
  accentBorder: string;
  accentBadge: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  awayTeam: { id: string; name: string; score: number; record: string; isWinner: boolean };
  homeTeam: { id: string; name: string; score: number; record: string; isWinner: boolean };
  quarters: { period: string; away: number; home: number }[];
  potg: { name: string; meta: string; line: string; tag: string };
  keyStats: { label: string; value: string }[];
}

const LATEST_TWO_GAMES: FrontPageGameCard[] = [
  {
    id: 's4-52',
    articleId: 's4-g52-knights-snap-skid-mad-dogs',
    date: 'Dec 17 • Season 4',
    badgeTag: 'GAME 2 • FIRST S4 WIN',
    accentBorder: 'border-amber-500/40 ring-1 ring-amber-500/15 hover:border-amber-400/70',
    accentBadge: 'bg-amber-500/90 text-slate-950 border-amber-300/60',
    title: 'Ed Burks Drops 21 (5 Threes) as Knights Beat Mad Dogs 65-54',
    subtitle:
      'San Francisco snaps a 9-game skid behind a 38-26 second half, 22-6 second-half paint edge, and just 4 turnovers. Lloyd Boomer scored 25 in Fresno’s 7th straight loss.',
    image: burksSfVsFreImg,
    imageAlt: 'San Francisco Knights guard Ed Burks shooting a jumper over Fresno',
    awayTeam: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      score: 65,
      record: '1-9 • Won 1',
      isWinner: true,
    },
    homeTeam: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 54,
      record: '4-8 • Lost 7',
      isWinner: false,
    },
    quarters: [
      { period: 'Q1', away: 16, home: 16 },
      { period: 'Q2', away: 11, home: 12 },
      { period: 'Q3', away: 19, home: 12 },
      { period: 'Q4', away: 19, home: 14 },
    ],
    potg: {
      name: 'Ed Burks (#23)',
      meta: 'San Francisco Knights • SG',
      line: '21 PTS (8-19 FG, 5 3PM) • 3 AST • 2 STL • 0 TO',
      tag: 'POTG',
    },
    keyStats: [
      { label: '2nd Half', value: '38-26 SF' },
      { label: '2H Paint', value: '22-6 SF' },
      { label: 'Turnovers', value: '4 vs 8' },
    ],
  },
  {
    id: 's4-51',
    articleId: 's4-g51-vipers-upset-dynamics-first-win',
    date: 'Dec 14 • Season 4',
    badgeTag: 'GAME 1 • ROAD UPSET',
    accentBorder: 'border-emerald-500/40 ring-1 ring-emerald-500/15 hover:border-emerald-400/70',
    accentBadge: 'bg-emerald-500/90 text-slate-950 border-emerald-300/60',
    title: 'Vipers Shoot 69% From Three to Stun Dynamics 79-70',
    subtitle:
      'Long Beach explodes for a 28-13 second quarter and goes 11-of-16 from deep to claim its first win of Season 4. Grok Wilkens leads with 21 points and 6 rebounds.',
    image: mcMillianLbVsLaImg,
    imageAlt: 'Long Beach Vipers forward J.C. McMillian attacking past LA defender Steven Booker',
    awayTeam: {
      id: 'long-beach-vipers',
      name: 'Long Beach Vipers',
      score: 79,
      record: '1-6 • Won 1',
      isWinner: true,
    },
    homeTeam: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 70,
      record: '7-4 • Lost 1',
      isWinner: false,
    },
    quarters: [
      { period: 'Q1', away: 18, home: 21 },
      { period: 'Q2', away: 28, home: 13 },
      { period: 'Q3', away: 16, home: 20 },
      { period: 'Q4', away: 17, home: 16 },
    ],
    potg: {
      name: 'J.C. McMillian (#30)',
      meta: 'Long Beach Vipers • PF • 86 OVR',
      line: '10 PTS (3-3 3PT) • 8 REB • 4 STL • 3 BLK | POTG: Wilkens 21 PTS',
      tag: 'FEATURED',
    },
    keyStats: [
      { label: 'Q2 Blitz', value: '28-13 LB' },
      { label: '3PT Shooting', value: '11/16 (69%)' },
      { label: 'Rebounds', value: '35-28 LB' },
    ],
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
              <Flame size={18} />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Latest Season 4 Results
            </h2>
            <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30 flex items-center gap-1.5">
              <Tv size={11} className="text-amber-300" />
              DOUBLE HEADER • DEC 14 &amp; 17
            </span>
          </div>
        </div>

        {/* Archives & Navigation Links */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={() => onNavigateToTab && onNavigateToTab('news')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Newspaper size={13} className="text-amber-400" />
            <span>Podcast &amp; News Archives</span>
          </button>
          <button
            onClick={() => onNavigateToTab && onNavigateToTab('standings')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <BarChart3 size={13} className="text-amber-400" />
            <span>Standings</span>
          </button>
          <button
            onClick={() => onNavigateToTab && onNavigateToTab('schedule')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Calendar size={13} className="text-amber-400" />
            <span>Schedule</span>
          </button>
        </div>
      </div>

      {/* Latest Two Games Side-by-Side Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {LATEST_TWO_GAMES.map((game) => (
          <article
            key={game.id}
            className={`bg-slate-900/95 border rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between transition-all duration-200 ${game.accentBorder}`}
          >
            {/* Cover Photo */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950 border-b border-slate-800">
              <img
                src={game.image}
                alt={game.imageAlt}
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                <span className={`text-[10px] font-mono font-black uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-md shadow ${game.accentBadge}`}>
                  {game.badgeTag}
                </span>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-950/80 text-slate-200 border border-slate-700/80 backdrop-blur-md">
                  {game.date}
                </span>
              </div>

              {/* POTG Bottom Overlay */}
              <div className="absolute bottom-3 left-3 right-3 bg-slate-950/90 backdrop-blur-md border border-slate-800/90 rounded-2xl px-3.5 py-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-black text-white truncate">
                      {game.potg.name}
                    </div>
                    <div className="text-[10px] font-mono text-amber-400 font-bold truncate">
                      {game.potg.meta}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-black uppercase text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded-lg shrink-0">
                    {game.potg.tag}
                  </span>
                </div>
                <p className="text-[11px] font-mono text-slate-200 mt-1 truncate">
                  {game.potg.line}
                </p>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                {/* Scoreboard */}
                <div className="grid grid-cols-2 gap-2.5">
                  {[game.awayTeam, game.homeTeam].map((team) => (
                    <div
                      key={team.id}
                      onClick={() => onSelectTeam && onSelectTeam(team.id)}
                      className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-2xl border cursor-pointer transition-colors ${
                        team.isWinner
                          ? 'bg-emerald-950/25 border-emerald-500/35 hover:border-amber-400'
                          : 'bg-slate-950/70 border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <TeamBadge teamId={team.id} size="sm" />
                        <div className="min-w-0">
                          <div className={`text-xs font-black truncate ${team.isWinner ? 'text-white' : 'text-slate-300'}`}>
                            {team.name.split(' ').slice(-1)[0]}
                          </div>
                          <div className={`text-[9px] font-mono font-bold truncate ${team.isWinner ? 'text-emerald-400' : 'text-slate-500'}`}>
                            {team.record}
                          </div>
                        </div>
                      </div>
                      <span className={`font-mono font-black text-lg shrink-0 ${team.isWinner ? 'text-amber-400' : 'text-slate-400'}`}>
                        {team.score}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Quarter Breakdown */}
                <div className="bg-slate-950/70 border border-slate-800/80 rounded-xl px-3 py-2 overflow-x-auto">
                  <div className="grid grid-cols-6 gap-1 text-center font-mono text-[10px] min-w-[260px]">
                    <div className="text-left text-slate-500 font-bold uppercase">Team</div>
                    {game.quarters.map((q) => (
                      <div key={q.period} className="text-slate-500 font-bold">{q.period}</div>
                    ))}
                    <div className="text-amber-400 font-black">F</div>

                    <div className="text-left text-white font-black truncate">{game.awayTeam.name.split(' ')[0]}</div>
                    {game.quarters.map((q) => (
                      <div key={`${q.period}-a`} className="text-slate-200 font-bold">{q.away}</div>
                    ))}
                    <div className="text-amber-400 font-black">{game.awayTeam.score}</div>

                    <div className="text-left text-slate-400 font-bold truncate">{game.homeTeam.name.split(' ')[0]}</div>
                    {game.quarters.map((q) => (
                      <div key={`${q.period}-h`} className="text-slate-400">{q.home}</div>
                    ))}
                    <div className="text-slate-300 font-bold">{game.homeTeam.score}</div>
                  </div>
                </div>

                {/* Headline & Summary */}
                <div className="space-y-1.5">
                  <h3
                    onClick={() => onNavigateToNews(game.articleId)}
                    className="text-lg sm:text-xl font-black text-white leading-snug hover:text-amber-400 transition-colors cursor-pointer"
                  >
                    {game.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {game.subtitle}
                  </p>
                </div>

                {/* Key Stats */}
                <div className="grid grid-cols-3 gap-2">
                  {game.keyStats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-950/60 border border-slate-800/80 p-2.5 rounded-xl text-center"
                    >
                      <div className="text-[9px] font-mono text-slate-400 font-bold uppercase leading-tight">
                        {stat.label}
                      </div>
                      <div className="text-xs sm:text-sm font-black text-amber-400 font-mono mt-0.5">
                        {stat.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Row */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2.5">
                <a
                  href={DOUBLE_HEADER_YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-red-600/90 hover:bg-red-500 text-white font-black text-xs flex items-center gap-1.5 transition-all"
                >
                  <span>Watch</span>
                  <ExternalLink size={13} />
                </a>
                <button
                  onClick={() => onNavigateToNews(game.articleId)}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/15 transition-all cursor-pointer"
                >
                  <BookOpen size={13} />
                  <span>Full Recap &amp; Box Score</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Double Header YouTube Broadcast Strip */}
      <div className="bg-slate-900/95 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5 p-5 sm:p-6 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-500/15 border border-red-500/30 text-red-300 text-[10px] font-mono font-black uppercase tracking-wider">
              <Sparkles size={12} />
              Official Double Header Broadcast
            </div>
            <h3 className="text-lg sm:text-xl font-black text-white leading-tight">
              Watch Both Breakthrough Wins: LB @ LA &amp; SF @ FRE
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Long Beach and San Francisco both captured their first wins of Season 4 in the same double header. Previous coverage—including the December 15 S4 Updates Podcast—is now archived in News Archives.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={DOUBLE_HEADER_YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs flex items-center gap-1.5 shadow-lg shadow-red-600/20 transition-all"
              >
                <span>Open on YouTube</span>
                <ExternalLink size={13} />
              </a>
              <button
                onClick={() => onNavigateToTab && onNavigateToTab('news')}
                className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Newspaper size={13} className="text-amber-400" />
                <span>View News Archives</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 bg-black border-t lg:border-t-0 lg:border-l border-slate-800">
            <div className="relative aspect-video w-full">
              <iframe
                width="560"
                height="315"
                src={DOUBLE_HEADER_YOUTUBE_EMBED}
                title="CCH Season 4 Double Header: LB @ LA and SF @ FRE"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
