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
  Play,
} from 'lucide-react';
import { TeamBadge } from './TeamBadge';

interface FeaturedGameStoriesProps {
  onNavigateToNews: (articleId: string) => void;
  onSelectTeam?: (teamId: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

const LATEST_GAME_ARTICLE_ID = 's4-g56-vipers-outlast-enterprise-dunleavy-daugherty-41';
const YOUTUBE_EMBED_URL = 'https://www.youtube.com/embed/kV19hZf5b_g?si=ydxV1QbERRYf_EUh';

const GAME_PHOTOS = [
  {
    url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_17_47_01ed7517.png',
    label: 'Wilkens • 20 & 9',
    caption:
      'Grok Wilkens (#36) shoots over triple coverage on his way to 20 points (8-13 FG, 2-3 3PT), 9 rebounds, and 3 blocks as Long Beach extends its winning streak to two.',
  },
  {
    url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_21_30_6f68ee29.png',
    label: 'Daugherty • 41 PTS',
    caption:
      'Carlton Daugherty (#28) erupts for a game-high 41 points (15-27 FG, 7-16 3PT) over Maxwell Mayo (#6), but Long Beach rides balanced scoring and 22-26 FT shooting to an 83-78 win.',
  },
  {
    url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_19_24_ef53c418.png',
    label: 'Atgusanas • Debut',
    caption:
      'Newly acquired Tingus Atgusanas (#11) slams it home in his Golden State Enterprise debut, grabbing a team-high 8 rebounds with 3 assists alongside starter Marc Cannady.',
  },
  {
    url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-01_13_49_3fab96cf.png',
    label: 'Starting Lineups',
    caption:
      'Pre-game starting five comparison: Long Beach Vipers (McMahon, Dunleavy, Mayo, McMillian, Wilkens) at Golden State Enterprise (Thompson, Jordan, Daugherty, Atgusanas, Cannady).',
  },
];

const QUARTERS = [
  { period: 'Q1', lb: 25, gse: 19 },
  { period: 'Q2', lb: 20, gse: 18 },
  { period: 'Q3', lb: 15, gse: 22 },
  { period: 'Q4', lb: 23, gse: 19 },
];

const KEY_METRICS = [
  { label: 'Free Throws', value: '22-26 (85%)', note: '10-11 in Q4 vs 14-19 GSE' },
  { label: 'Bench Scoring', value: '21 - 10', note: 'W. Gibson 10 PTS (7 MIN)' },
  { label: 'Vipers Offense', value: '53% FG • 19 AST', note: '9-21 3PT (43%) • 6 TO' },
  { label: 'Biggest Lead', value: 'LB +8', note: 'Held off Q3 22-15 push' },
];

const VIPERS_LEADERS = [
  { name: 'Rickey Dunleavy', tag: 'POTG', line: '26 PTS (6-11 FG, 3-5 3PT), 2 AST, 0 TO • 19 MIN' },
  { name: 'Grok Wilkens', line: '20 PTS (8-13 FG, 2-3 3PT), 9 REB, 3 BLK, 2 AST • 25 MIN' },
  { name: 'W. Gibson', line: '10 PTS (3-4 FG, 2-3 3PT), 1 REB, 1 AST • 7 MIN' },
  { name: 'J.C. McMillian', line: '5 PTS (1-1 3PT), 8 REB, 3 STL, 0 TO • 28 MIN' },
];

const ENTERPRISE_LEADERS = [
  { name: 'Carlton Daugherty', line: '41 PTS (15-27 FG, 7-16 3PT), 1 REB, 1 AST • 28 MIN' },
  { name: 'Jud Thompson', line: '9 PTS (4-10 FG, 1-2 3PT), 2 REB, 3 AST • 24 MIN' },
  { name: 'Marc Cannady', line: '8 PTS (3-4 FG), 4 REB, 2 AST, 1 STL, 1 BLK • 25 MIN' },
  { name: 'Tingus Atgusanas', line: '3 PTS (1-1 FG), 8 REB, 3 AST, 1 STL, 0 TO • 25 MIN' },
];

export const FeaturedGameStories: React.FC<FeaturedGameStoriesProps> = ({
  onNavigateToNews,
  onSelectTeam,
  onNavigateToTab,
}) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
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
              Latest Headline: Dec 23 Long Beach Vipers @ Golden State Enterprise
            </h2>
            <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30">
              FINAL • SEASON 4
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Rickey Dunleavy (26 PTS) and Grok Wilkens (20 PTS, 9 REB, 3 BLK) outlast Carlton Daugherty’s 41-point burst to spoil Enterprise’s new-look frontcourt debuts.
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
          {/* Left Column: Action Photography & YouTube Highlight Showcase */}
          <div className="lg:col-span-7 bg-slate-950 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between">
            {showVideo ? (
              <div className="relative aspect-[16/10] w-full bg-black">
                <iframe
                  className="w-full h-full"
                  src={YOUTUBE_EMBED_URL}
                  title="Long Beach Vipers vs Golden State Enterprise — YouTube Highlights"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : (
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
                    DEC 23 • VIPERS ROAD WIN
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowVideo(true);
                    }}
                    className="text-[10px] font-mono font-black px-2.5 py-1 rounded-full bg-red-600 hover:bg-red-500 text-white shadow flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <Play size={10} className="fill-white" />
                    <span>Watch Game Video</span>
                  </button>
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-3.5 left-4 right-4">
                  <p className="text-xs sm:text-sm text-slate-100 font-semibold leading-snug drop-shadow">
                    {activePhoto.caption}
                  </p>
                </div>
              </div>
            )}

            {/* Thumbnail Strip */}
            <div className="p-3 sm:p-4 bg-slate-950/90 border-t border-slate-800/80">
              <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Camera size={12} className="text-amber-400" />
                  Game Photography &amp; Full Broadcast
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setShowVideo(false)}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-colors cursor-pointer border ${
                      !showVideo
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                        : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                    }`}
                  >
                    Photos ({activePhotoIndex + 1}/{GAME_PHOTOS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowVideo(true)}
                    className={`px-2 py-0.5 rounded-lg text-[10px] font-mono font-bold transition-colors cursor-pointer border flex items-center gap-1 ${
                      showVideo
                        ? 'bg-red-600 text-white border-red-500'
                        : 'bg-slate-900 text-red-400 border-red-900/60 hover:bg-red-950/60'
                    }`}
                  >
                    <Play size={9} className="fill-current" />
                    <span>Video</span>
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {GAME_PHOTOS.map((photo, idx) => (
                  <button
                    key={photo.url}
                    type="button"
                    onClick={() => {
                      setActivePhotoIndex(idx);
                      setShowVideo(false);
                    }}
                    className={`relative rounded-xl overflow-hidden border transition-all cursor-pointer group ${
                      !showVideo && idx === activePhotoIndex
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
                  {/* Away: Long Beach Vipers */}
                  <button
                    type="button"
                    onClick={() => onSelectTeam && onSelectTeam('long-beach-vipers')}
                    className="flex items-center gap-2.5 text-left group cursor-pointer min-w-0"
                  >
                    <TeamBadge teamId="long-beach-vipers" size="md" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono font-bold uppercase text-amber-400">
                        Away • 2-6 (W2)
                      </div>
                      <div className="text-xs sm:text-sm font-black text-white group-hover:text-amber-300 transition-colors truncate">
                        Long Beach Vipers
                      </div>
                    </div>
                  </button>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-amber-400 shrink-0">
                    83
                  </span>
                </div>

                <div className="border-t border-slate-800/80" />

                <div className="flex items-center justify-between gap-2">
                  {/* Home: Golden State Enterprise */}
                  <button
                    type="button"
                    onClick={() => onSelectTeam && onSelectTeam('golden-state-enterprise')}
                    className="flex items-center gap-2.5 text-left group cursor-pointer min-w-0"
                  >
                    <TeamBadge teamId="golden-state-enterprise" size="md" />
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono font-bold uppercase text-slate-500">
                        Home • 3-5 (L4)
                      </div>
                      <div className="text-xs sm:text-sm font-black text-slate-300 group-hover:text-amber-300 transition-colors truncate">
                        Golden State Enterprise
                      </div>
                    </div>
                  </button>
                  <span className="text-2xl sm:text-3xl font-black font-mono text-slate-400 shrink-0">
                    78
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
                  <div className="grid grid-cols-6 text-center text-xs font-mono text-white mt-1">
                    <span className="text-left font-black text-amber-400">LB</span>
                    {QUARTERS.map((q) => (
                      <span key={`lb-${q.period}`} className="font-bold">
                        {q.lb}
                      </span>
                    ))}
                    <span className="font-black text-amber-400">83</span>
                  </div>
                  <div className="grid grid-cols-6 text-center text-xs font-mono text-slate-400 mt-0.5">
                    <span className="text-left font-bold">GSE</span>
                    {QUARTERS.map((q) => (
                      <span key={`gse-${q.period}`}>{q.gse}</span>
                    ))}
                    <span className="font-bold text-slate-300">78</span>
                  </div>
                </div>
              </div>

              {/* Headline & Summary */}
              <div className="space-y-1.5">
                <h3
                  onClick={() => onNavigateToNews(LATEST_GAME_ARTICLE_ID)}
                  className="text-lg sm:text-xl font-black text-white leading-snug hover:text-amber-400 transition-colors cursor-pointer"
                >
                  Dunleavy (26) &amp; Wilkens (20/9) Spoil Enterprise’s New-Look Debuts in 83-78 Road Win
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Long Beach shot 53% from the field, won the bench battle 21-10, and buried 10-of-11 fourth-quarter free throws to hold off Carlton Daugherty’s 41 points in Tingus Atgusanas and Marc Cannady’s Golden State debuts.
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
                Long Beach Vipers Standouts (53% FG • 22-26 FT • 19 AST)
              </span>
            </div>
            <div className="space-y-1.5">
              {VIPERS_LEADERS.map((p) => (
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
                Golden State Enterprise Standouts (49% FG • 10-25 3PT • 30 Paint)
              </span>
            </div>
            <div className="space-y-1.5">
              {ENTERPRISE_LEADERS.map((p) => (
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
