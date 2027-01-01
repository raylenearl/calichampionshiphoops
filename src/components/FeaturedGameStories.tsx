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
  Shield,
} from 'lucide-react';
import { TeamBadge } from './TeamBadge';

interface FeaturedGameStoriesProps {
  onNavigateToNews: (articleId: string) => void;
  onSelectTeam?: (teamId: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

interface GamePhoto {
  url: string;
  label: string;
  caption: string;
}

interface GameMetric {
  label: string;
  value: string;
  note: string;
}

interface PlayerLine {
  name: string;
  tag?: string;
  line: string;
}

interface FeaturedGame {
  key: string;
  articleId: string;
  tabLabel: string;
  tabBadge: string;
  heroTag: string;
  heroBadge: string;
  headline: string;
  summary: string;
  youtubeEmbedUrl?: string;
  away: {
    id: string;
    abbr: string;
    name: string;
    record: string;
    score: number;
    won: boolean;
    q: [number, number, number, number];
  };
  home: {
    id: string;
    abbr: string;
    name: string;
    record: string;
    score: number;
    won: boolean;
    q: [number, number, number, number];
  };
  photos: GamePhoto[];
  metrics: GameMetric[];
  leftStandoutsTitle: string;
  leftStandouts: PlayerLine[];
  rightStandoutsTitle: string;
  rightStandouts: PlayerLine[];
}

const FEATURED_GAMES: FeaturedGame[] = [
  {
    key: 'la-sac',
    articleId: 's4-g60-dynamics-rally-past-stallions-4th-quarter-comeback',
    tabLabel: 'LA @ SAC',
    tabBadge: 'DEC 26 • COVER',
    heroTag: 'COVER STORY • DEC 26',
    heroBadge: '21-9 FOURTH-QUARTER SURGE',
    headline: 'Dynamics Stun Stallions 61-56 With 21-9 Fourth-Quarter Blitz Behind R.J. Rush’s 20',
    summary:
      'Trailing 47-40 entering the fourth quarter and outrebounded 44-25, Los Angeles locked Sacramento down to 27% shooting in Q4—turning 17 Stallion turnovers into 24 points and going 18-22 at the line to climb back to #3 overall (8-4).',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/Zslvp8H3HmY?si=1sq0bS6sqP9nmJOG',
    away: {
      id: 'los-angeles-dynamics',
      abbr: 'LA',
      name: 'Los Angeles Dynamics',
      record: '8-4 (W1 • #3 Overall)',
      score: 61,
      won: true,
      q: [12, 16, 12, 21],
    },
    home: {
      id: 'sacramento-stallions',
      abbr: 'SAC',
      name: 'Sacramento Stallions',
      record: '4-7 (L1 • #8 Overall)',
      score: 56,
      won: false,
      q: [22, 11, 14, 9],
    },
    photos: [
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-14-15_0683e46c.png',
        label: 'Rush • 20 PTS, 3 STL',
        caption:
          'R.J. Rush (#6) rises over Gemini Jackson (#34) at the rim. Rush paced Los Angeles with a game-high 20 points (6-14 FG) and 3 steals as the Dynamics erased a 10-point first-quarter hole.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-14-26_dd8c367f.png',
        label: 'McMichael Jr. vs Madsen',
        caption:
          'Jack McMichael Jr. (#14) pulls up at center court against George Madsen (#12) as Los Angeles committed just 2 second-half turnovers while fueling a 33-23 second-half turnaround.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-15-33_cd1156eb.png',
        label: 'LA Rim Defense',
        caption:
          'Mo Alexander (#48) and Jack McMichael Jr. (#14) wall off George Madsen (#12) in the lane as LA held Sacramento to 4-of-15 (27%) shooting and just 9 points in the decisive fourth quarter.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-15-17_3e7c9755.png',
        label: 'Hackett • 14 & 9',
        caption:
          'Frank Hackett (#38) elevates for a close-range bucket in the paint. Hackett led Sacramento with 14 points (7-15 FG), 9 rebounds (3 OREB), 2 assists, 1 steal, and 1 block.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-14-49_147cdcee.png',
        label: 'Pognotti • 9 & 9',
        caption:
          'Adrian Pognotti (#44) hauls in one of Sacramento’s 44 rebounds (44-25 edge over LA), finishing with 9 points (4-8 FG, 1-1 3PT), 9 rebounds, 3 assists, 2 steals, and a block.',
      },
    ],
    metrics: [
      { label: 'Q4 Comeback', value: '21 - 9 LA', note: '54% FG & 7-8 FT vs 27% SAC FG' },
      { label: 'Points Off TOs', value: '24 - 11 LA', note: 'Only 2 LA turnovers in 2nd half (14-1)' },
      { label: 'Free Throw Edge', value: '18-22 vs 8-11', note: '82% FT (+10 pts at the stripe)' },
      { label: 'Glass vs Speed', value: '44-25 SAC REB', note: 'LA countered with 14-6 fast break & 11 STL' },
    ],
    leftStandoutsTitle: 'Los Angeles Dynamics Key Numbers (42% FG • 18-22 FT • 11 STL)',
    leftStandouts: [
      { name: 'R.J. Rush', tag: 'POTG', line: '20 PTS (6-14 FG), 3 STL • Game-High Scorer' },
      { name: '4th Quarter Surge', line: '21-9 Q4 (7-13 FG, 54%, 7-8 FT, 4 Dunks, 1 TO)' },
      { name: '2nd Half Lock-In', line: '33-23 2nd Half • 9-10 FT • Only 2 TO (14-1 Pts Off)' },
      { name: 'Starting Five', line: 'Rush (83), McMichael Jr. (97), Riley (78), Booker (75), Alexander (94)' },
    ],
    rightStandoutsTitle: 'Sacramento Stallions Standouts (41% FG • 44 REB • 17 TO)',
    rightStandouts: [
      { name: 'Frank Hackett', line: '14 PTS (7-15 FG), 9 REB (3 OREB), 2 AST, 1 STL, 1 BLK • 25 MIN' },
      { name: 'Edgar Reynolds', line: '10 PTS (4-9 FG, 1-3 3PT), 4 REB, 5 AST, 1 STL, 1 BLK • 23 MIN' },
      { name: 'Adrian Pognotti', line: '9 PTS (4-8 FG, 1-1 3PT), 9 REB, 3 AST, 2 STL, 1 BLK • 24 MIN' },
      { name: 'George Madsen', line: '9 PTS (3-8 FG), 3 AST, 1 STL • 26 MIN' },
    ],
  },
];

const QUARTERS = ['Q1', 'Q2', 'Q3', 'Q4'];

export const FeaturedGameStories: React.FC<FeaturedGameStoriesProps> = ({
  onNavigateToNews,
  onSelectTeam,
  onNavigateToTab,
}) => {
  const [activeGameIdx, setActiveGameIdx] = useState(0);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  const game = FEATURED_GAMES[activeGameIdx] || FEATURED_GAMES[0];
  const activePhoto = game.photos[Math.min(activePhotoIndex, game.photos.length - 1)];

  const handleSelectGame = (idx: number) => {
    setActiveGameIdx(idx);
    setActivePhotoIndex(0);
    setShowVideo(false);
  };

  return (
    <section className="space-y-4">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="p-1.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Flame size={17} />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Latest Game Result • Dec 26
            </h2>
            <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30">
              COVER STORY • DEC 26
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Los Angeles Dynamics @ Sacramento Stallions — past recaps, galleries, and broadcasts are archived in News Archives.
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

      {/* Latest Game Cover Story Card */}
      <article className="bg-slate-900/95 border border-amber-500/35 ring-1 ring-amber-500/15 rounded-3xl overflow-hidden shadow-2xl">
        {/* Compact Game Tabs Bar (shown only when multiple games share the latest date) */}
        {FEATURED_GAMES.length > 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-slate-950 border-b border-slate-800">
            {FEATURED_GAMES.map((g, idx) => {
              const isActive = idx === activeGameIdx;
              return (
                <button
                  key={g.key}
                  type="button"
                  onClick={() => handleSelectGame(idx)}
                  className={`relative px-4 py-3 text-left transition-all cursor-pointer border-b sm:border-b-0 sm:border-r last:border-r-0 last:border-b-0 border-slate-800 flex items-center justify-between gap-3 ${
                    isActive
                      ? 'bg-amber-500/12 text-white'
                      : 'bg-slate-950/60 text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-400" />
                  )}
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`text-[9px] font-mono font-black uppercase tracking-wider px-1.5 py-0.5 rounded ${
                          isActive
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        #{idx + 1} • {g.tabBadge}
                      </span>
                      {g.youtubeEmbedUrl && (
                        <Play size={10} className={isActive ? 'text-red-400 fill-red-400' : 'text-slate-500'} />
                      )}
                    </div>
                    <div className="text-xs sm:text-sm font-black truncate">
                      {g.away.abbr} {g.away.score} @ {g.home.abbr} {g.home.score}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <TeamBadge teamId={g.away.id} size="sm" />
                    <TeamBadge teamId={g.home.id} size="sm" />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Game Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column: Action Photography / Video */}
          <div className="lg:col-span-7 bg-slate-950 border-b lg:border-b-0 lg:border-r border-slate-800 flex flex-col justify-between">
            {showVideo && game.youtubeEmbedUrl ? (
              <div className="relative aspect-[16/10] w-full bg-black">
                <iframe
                  className="w-full h-full"
                  src={game.youtubeEmbedUrl}
                  title={`${game.away.name} vs ${game.home.name} — YouTube Highlights`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : (
              <div
                onClick={() => onNavigateToNews(game.articleId)}
                className="relative aspect-[16/10] w-full overflow-hidden bg-slate-950 cursor-pointer group"
              >
                <img
                  src={activePhoto.url}
                  alt={activePhoto.caption}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-slate-950/35" />

                {/* Top Overlay Tags */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[10px] font-mono font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 shadow">
                    {game.heroTag}
                  </span>
                  {game.youtubeEmbedUrl ? (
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
                  ) : (
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-950/85 text-amber-300 border border-amber-500/30 shadow flex items-center gap-1">
                      <Shield size={10} />
                      <span>{game.heroBadge}</span>
                    </span>
                  )}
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
                  {game.youtubeEmbedUrl ? 'Game Photography & Full Broadcast' : 'Game Photography'}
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
                    Photos ({activePhotoIndex + 1}/{game.photos.length})
                  </button>
                  {game.youtubeEmbedUrl && (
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
                  )}
                </div>
              </div>
              <div
                className={`grid gap-2 ${
                  game.photos.length >= 5
                    ? 'grid-cols-2 sm:grid-cols-5'
                    : game.photos.length === 4
                      ? 'grid-cols-2 sm:grid-cols-4'
                      : 'grid-cols-3'
                }`}
              >
                {game.photos.map((photo, idx) => (
                  <button
                    key={photo.url}
                    type="button"
                    onClick={() => {
                      setActivePhotoIndex(idx);
                      setShowVideo(false);
                    }}
                    className={`relative rounded-xl overflow-hidden border transition-all cursor-pointer ${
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
                    <div className="px-1.5 py-1 bg-slate-900/95 text-[9px] font-mono font-bold text-slate-200 truncate text-left">
                      {photo.label}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Scoreboard, Linescore & Key Metrics */}
          <div className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-4">
            <div className="space-y-4">
              {/* Matchup Scoreboard */}
              <div className="bg-slate-950/85 border border-slate-800 rounded-2xl p-4 space-y-3">
                {/* Away */}
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectTeam && onSelectTeam(game.away.id)}
                    className="flex items-center gap-2.5 text-left group cursor-pointer min-w-0"
                  >
                    <TeamBadge teamId={game.away.id} size="md" />
                    <div className="min-w-0">
                      <div
                        className={`text-[10px] font-mono font-bold uppercase ${
                          game.away.won ? 'text-amber-400' : 'text-slate-500'
                        }`}
                      >
                        Away • {game.away.record}
                      </div>
                      <div
                        className={`text-xs sm:text-sm font-black group-hover:text-amber-300 transition-colors truncate ${
                          game.away.won ? 'text-white' : 'text-slate-300'
                        }`}
                      >
                        {game.away.name}
                      </div>
                    </div>
                  </button>
                  <span
                    className={`text-2xl sm:text-3xl font-black font-mono shrink-0 ${
                      game.away.won ? 'text-amber-400' : 'text-slate-400'
                    }`}
                  >
                    {game.away.score}
                  </span>
                </div>

                <div className="border-t border-slate-800/80" />

                {/* Home */}
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectTeam && onSelectTeam(game.home.id)}
                    className="flex items-center gap-2.5 text-left group cursor-pointer min-w-0"
                  >
                    <TeamBadge teamId={game.home.id} size="md" />
                    <div className="min-w-0">
                      <div
                        className={`text-[10px] font-mono font-bold uppercase ${
                          game.home.won ? 'text-amber-400' : 'text-slate-500'
                        }`}
                      >
                        Home • {game.home.record}
                      </div>
                      <div
                        className={`text-xs sm:text-sm font-black group-hover:text-amber-300 transition-colors truncate ${
                          game.home.won ? 'text-white' : 'text-slate-300'
                        }`}
                      >
                        {game.home.name}
                      </div>
                    </div>
                  </button>
                  <span
                    className={`text-2xl sm:text-3xl font-black font-mono shrink-0 ${
                      game.home.won ? 'text-amber-400' : 'text-slate-400'
                    }`}
                  >
                    {game.home.score}
                  </span>
                </div>

                {/* Quarter Linescore */}
                <div className="pt-2 border-t border-slate-800/80">
                  <div className="grid grid-cols-6 text-center text-[10px] font-mono font-bold">
                    <span className="text-left text-slate-500">TEAM</span>
                    {QUARTERS.map((q) => (
                      <span key={q} className="text-slate-500">
                        {q}
                      </span>
                    ))}
                    <span className="text-amber-400">T</span>
                  </div>
                  <div className="grid grid-cols-6 text-center text-xs font-mono mt-1">
                    <span
                      className={`text-left font-bold ${
                        game.away.won ? 'text-amber-400 font-black' : 'text-slate-400'
                      }`}
                    >
                      {game.away.abbr}
                    </span>
                    {game.away.q.map((pts, i) => (
                      <span
                        key={`a-${i}`}
                        className={game.away.won ? 'text-white font-bold' : 'text-slate-400'}
                      >
                        {pts}
                      </span>
                    ))}
                    <span
                      className={
                        game.away.won ? 'font-black text-amber-400' : 'font-bold text-slate-300'
                      }
                    >
                      {game.away.score}
                    </span>
                  </div>
                  <div className="grid grid-cols-6 text-center text-xs font-mono mt-0.5">
                    <span
                      className={`text-left font-bold ${
                        game.home.won ? 'text-amber-400 font-black' : 'text-slate-400'
                      }`}
                    >
                      {game.home.abbr}
                    </span>
                    {game.home.q.map((pts, i) => (
                      <span
                        key={`h-${i}`}
                        className={game.home.won ? 'text-white font-bold' : 'text-slate-400'}
                      >
                        {pts}
                      </span>
                    ))}
                    <span
                      className={
                        game.home.won ? 'font-black text-amber-400' : 'font-bold text-slate-300'
                      }
                    >
                      {game.home.score}
                    </span>
                  </div>
                </div>
              </div>

              {/* Headline & Summary */}
              <div className="space-y-1.5">
                <h3
                  onClick={() => onNavigateToNews(game.articleId)}
                  className="text-lg sm:text-xl font-black text-white leading-snug hover:text-amber-400 transition-colors cursor-pointer"
                >
                  {game.headline}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {game.summary}
                </p>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-2">
                {game.metrics.map((item) => (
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
                onClick={() => onNavigateToNews(game.articleId)}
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
          <div className="p-4 sm:p-5 border-b md:border-b-0 md:border-r border-slate-800 space-y-2">
            <span className="text-[11px] font-mono font-black uppercase tracking-wider text-amber-400">
              {game.leftStandoutsTitle}
            </span>
            <div className="space-y-1.5">
              {game.leftStandouts.map((p) => (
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

          <div className="p-4 sm:p-5 space-y-2">
            <span className="text-[11px] font-mono font-black uppercase tracking-wider text-slate-300">
              {game.rightStandoutsTitle}
            </span>
            <div className="space-y-1.5">
              {game.rightStandouts.map((p) => (
                <div key={p.name} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs">
                  <span className="font-bold text-slate-200 flex items-center gap-1.5 shrink-0">
                    {p.name}
                    {p.tag && (
                      <span className="text-[9px] font-mono font-black px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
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
        </div>
      </article>
    </section>
  );
};
