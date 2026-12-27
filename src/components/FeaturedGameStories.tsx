import React, { useState } from 'react';
import {
  Flame,
  ChevronRight,
  Newspaper,
  Calendar,
  BookOpen,
  Trophy,
  Camera,
  Activity,
} from 'lucide-react';
import { TeamBadge } from './TeamBadge';

interface FeaturedGameStoriesProps {
  onNavigateToNews: (articleId: string) => void;
  onSelectTeam?: (teamId: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

const LATEST_GAME_ARTICLE_ID = 's4-g58-strykers-dominate-knights-hinton-23';

const GAME_PHOTOS = [
  {
    url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_03_00_6488c67b.png',
    label: 'A.J. Hinton • 23 PTS',
    caption:
      'A.J. Hinton (#21) rises for a three-pointer in camo alternates—finishing with 23 points (8-10 FG, 3-3 3PT) in just 18 minutes.',
  },
  {
    url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_03_56_93a770fb.png',
    label: 'Ray Gamble • 16 PTS',
    caption:
      'Ray Gamble (#34) fires over San Francisco’s Damian Gilmore (#11), hitting 4-of-8 from deep with 4 assists and 0 turnovers.',
  },
  {
    url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_04_27_46b92f7f.png',
    label: 'Strykers • 10-0 Start',
    caption:
      'San Diego unveiled its orange-and-black camo alternates on its home floor, cruising wire-to-wire to a perfect 10-0 record.',
  },
];

const QUARTERS = [
  { period: 'Q1', sf: 12, sds: 24 },
  { period: 'Q2', sf: 11, sds: 21 },
  { period: 'Q3', sf: 16, sds: 18 },
  { period: 'Q4', sf: 14, sds: 11 },
];

const KEY_METRICS = [
  { label: 'Fast Break Pts', value: '19 - 0', note: 'SDS transition blitz' },
  { label: '1st Half Shooting', value: '61% FG', note: '45-23 halftime lead' },
  { label: 'Biggest Lead', value: '28 - 0', note: 'Wire-to-wire win' },
  { label: 'Turnovers / Blocks', value: '5 TO • 7 BLK', note: 'Forced 10 SF TOs' },
];

const STRYKERS_LEADERS = [
  { name: 'A.J. Hinton', tag: 'POTG', line: '23 PTS (8-10 FG, 3-3 3PT), 4 REB, 1 AST, 1 STL, 1 BLK • 18 MIN' },
  { name: 'Ray Gamble', line: '16 PTS (6-12 FG, 4-8 3PT), 4 AST, 3 REB, 1 STL, 0 TO • 24 MIN' },
  { name: 'DeAnte Gray', line: '14 PTS (6-11 FG), 6 REB, 6 AST, 2 BLK • 26 MIN' },
  { name: 'J. Grantham', line: '7 PTS (3-4 FG), 4 AST, 3 STL, 2 BLK • 16 MIN' },
];

const KNIGHTS_LEADERS = [
  { name: 'Damian Gilmore', line: '13 PTS (6-11 FG, 1-2 3PT), 3 AST, 2 BLK, 1 STL • 27 MIN' },
  { name: 'Erik Higgins', line: '9 PTS (4-4 FG, 1-1 3PT), 4 REB, 2 AST, 1 STL, 0 TO • 22 MIN' },
  { name: 'Marty Dunn', line: '9 PTS (2-6 FG), 8 REB, 2 BLK, 1 STL • 23 MIN' },
  { name: 'Gheorghe Stefan', line: '6 PTS (3-8 FG), 2 AST, 1 REB • 18 MIN' },
];

export const FeaturedGameStories: React.FC<FeaturedGameStoriesProps> = ({
  onNavigateToNews,
  onSelectTeam,
  onNavigateToTab,
}) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const activePhoto = GAME_PHOTOS[activePhotoIndex];

  return (
    <section className="space-y-5">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Flame size={18} />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Latest Game: Dec 23 San Francisco Knights @ San Diego Strykers
            </h2>
            <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30">
              FINAL • SEASON 4
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Unbeaten San Diego rolls wire-to-wire to 10-0 behind A.J. Hinton’s 23 points in 18 minutes and a 19-0 fast-break showcase.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            onClick={() => onNavigateToTab && onNavigateToTab('schedule')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Calendar size={13} className="text-amber-400" />
            <span>Schedule</span>
          </button>
          <button
            onClick={() => onNavigateToTab && onNavigateToTab('standings')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Activity size={13} className="text-amber-400" />
            <span>S4 Standings</span>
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

      {/* Lead Game Card */}
      <article className="bg-slate-900/95 border border-amber-500/35 ring-1 ring-amber-500/15 rounded-3xl overflow-hidden shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Action Photography Showcase */}
          <div className="lg:col-span-7 bg-slate-950 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between">
            <div
              onClick={() => onNavigateToNews(LATEST_GAME_ARTICLE_ID)}
              className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 cursor-pointer group"
            >
              <img
                src={activePhoto.url}
                alt={activePhoto.caption}
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-slate-950/35" />

              {/* Top Overlay Tags */}
              <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 shadow">
                  DEC 23 • SAN DIEGO HOME WIN
                </span>
                <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-950/85 text-amber-300 border border-amber-500/40 shadow">
                  STRYKERS 10-0
                </span>
              </div>

              {/* Bottom Caption */}
              <div className="absolute bottom-3.5 left-4 right-4">
                <p className="text-xs sm:text-sm text-slate-100 font-semibold leading-snug drop-shadow">
                  {activePhoto.caption}
                </p>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="p-3 sm:p-4 bg-slate-950/90 border-t border-slate-800/80">
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Camera size={12} className="text-amber-400" />
                  Game Photography (Camo Alternates)
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  {activePhotoIndex + 1} / {GAME_PHOTOS.length}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {GAME_PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.url}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative rounded-xl overflow-hidden border transition-all cursor-pointer group ${
                      idx === activePhotoIndex
                        ? 'border-amber-400 ring-2 ring-amber-400/30'
                        : 'border-slate-800 hover:border-slate-600 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <div className="aspect-[16/9] w-full bg-slate-900">
                      <img
                        src={photo.url}
                        alt={photo.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-2 py-1 bg-slate-900/95 text-[10px] font-mono font-bold text-slate-200 truncate text-left">
                      {photo.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Scoreboard, Linescore & Box Highlights */}
          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-5">
              {/* Matchup Scoreboard */}
              <div className="bg-slate-950/85 border border-slate-800 rounded-2xl p-4 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  {/* Away: San Francisco Knights */}
                  <button
                    type="button"
                    onClick={() => onSelectTeam && onSelectTeam('san-francisco-knights')}
                    className="flex items-center gap-2.5 text-left group cursor-pointer min-w-0"
                  >
                    <TeamBadge teamId="san-francisco-knights" size="md" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono font-bold uppercase text-slate-500">
                        Away • 1-10
                      </div>
                      <div className="text-xs sm:text-sm font-black text-slate-300 group-hover:text-amber-300 transition-colors truncate">
                        San Francisco Knights
                      </div>
                    </div>
                  </button>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-slate-400 shrink-0">
                    53
                  </span>
                </div>

                <div className="border-t border-slate-800/80" />

                <div className="flex items-center justify-between gap-2">
                  {/* Home: San Diego Strykers */}
                  <button
                    type="button"
                    onClick={() => onSelectTeam && onSelectTeam('san-diego-strykers')}
                    className="flex items-center gap-2.5 text-left group cursor-pointer min-w-0"
                  >
                    <TeamBadge teamId="san-diego-strykers" size="md" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono font-bold uppercase text-amber-400">
                        Home • 10-0 (#1)
                      </div>
                      <div className="text-xs sm:text-sm font-black text-white group-hover:text-amber-300 transition-colors truncate">
                        San Diego Strykers
                      </div>
                    </div>
                  </button>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-amber-400 shrink-0">
                    74
                  </span>
                </div>

                {/* Quarter Linescore */}
                <div className="pt-2 border-t border-slate-800/80">
                  <div className="grid grid-cols-6 text-center text-[10px] font-mono font-bold">
                    <span className="text-left text-slate-500">TEAM</span>
                    {QUARTERS.map((q) => (
                      <span key={q.period} className="text-slate-500">
                        {q.period}
                      </span>
                    ))}
                    <span className="text-amber-400">T</span>
                  </div>
                  <div className="grid grid-cols-6 text-center text-xs font-mono text-slate-400 mt-1">
                    <span className="text-left font-bold">SF</span>
                    {QUARTERS.map((q) => (
                      <span key={`sf-${q.period}`}>{q.sf}</span>
                    ))}
                    <span className="font-bold text-slate-300">53</span>
                  </div>
                  <div className="grid grid-cols-6 text-center text-xs font-mono text-white mt-0.5">
                    <span className="text-left font-black text-amber-400">SDS</span>
                    {QUARTERS.map((q) => (
                      <span key={`sds-${q.period}`} className="font-bold">
                        {q.sds}
                      </span>
                    ))}
                    <span className="font-black text-amber-400">74</span>
                  </div>
                </div>
              </div>

              {/* Headline & Summary */}
              <div className="space-y-1.5">
                <h3
                  onClick={() => onNavigateToNews(LATEST_GAME_ARTICLE_ID)}
                  className="text-lg sm:text-xl font-black text-white leading-snug hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Hinton Drops 23 in 18 Minutes as Strykers Roll to 10-0 Over Knights 74-53
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  San Diego blitzed San Francisco 45-23 in the first half on 61% shooting, never trailed once, and dominated transition 19-0 behind A.J. Hinton (8-10 FG, 3-3 3PT), Ray Gamble (16 PTS, 4 3PM), and DeAnte Gray (14/6/6).
                </p>
              </div>

              {/* Key Game Metrics */}
              <div className="grid grid-cols-2 gap-2.5">
                {KEY_METRICS.map((item) => (
                  <div
                    key={item.label}
                    className="bg-slate-950/70 border border-slate-800/80 rounded-xl p-2.5"
                  >
                    <div className="text-[9px] font-mono font-bold uppercase text-slate-400">
                      {item.label}
                    </div>
                    <div className="text-sm font-black font-mono text-amber-400 mt-0.5">
                      {item.value}
                    </div>
                    <div className="text-[10px] text-slate-500 leading-tight">
                      {item.note}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Row */}
            <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
              <button
                onClick={() => onNavigateToTab && onNavigateToTab('statleaders')}
                className="px-3.5 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-700 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <Trophy size={13} className="text-amber-400" />
                <span>S4 Stat Leaders</span>
              </button>
              <button
                onClick={() => onNavigateToNews(LATEST_GAME_ARTICLE_ID)}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-amber-500/15 transition-all cursor-pointer"
              >
                <BookOpen size={13} />
                <span>Full Recap &amp; Box Score</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Box-Score Leaders Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-slate-800 bg-slate-950/60">
          <div className="p-4 sm:p-5 border-b md:border-b-0 md:border-r border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-amber-400">
                San Diego Strykers Standouts (50% FG • 18 AST • 5 TO)
              </span>
            </div>
            <div className="space-y-1.5">
              {STRYKERS_LEADERS.map((p) => (
                <div key={p.name} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                  <span className="font-bold text-white flex items-center gap-1.5 shrink-0">
                    {p.name}
                    {p.tag && (
                      <span className="text-[9px] font-mono font-black px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {p.tag}
                      </span>
                    )}
                  </span>
                  <span className="text-[11px] font-mono text-slate-400 sm:text-right">
                    {p.line}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-slate-300">
                San Francisco Knights Standouts (42% FG • 34 REB • 32 Paint)
              </span>
            </div>
            <div className="space-y-1.5">
              {KNIGHTS_LEADERS.map((p) => (
                <div key={p.name} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                  <span className="font-bold text-slate-200 shrink-0">{p.name}</span>
                  <span className="text-[11px] font-mono text-slate-400 sm:text-right">
                    {p.line}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </article>
    </section>
  );
};
