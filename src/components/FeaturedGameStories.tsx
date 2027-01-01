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
    key: 'sd-oak',
    articleId: 's4-g59-sabrewolves-end-renegades-unbeaten-streak',
    tabLabel: 'SD @ OAK',
    tabBadge: 'DEC 25 • COVER',
    heroTag: 'COVER STORY • DEC 25',
    heroBadge: 'ENDS OAK UNBEATEN RUN',
    headline: 'Sabrewolves Hand Renegades First Loss 72-58 Behind Creek’s 21/11 Statement',
    summary:
      'San Diego never trailed in Oakland—shooting 51% FG, owning the glass 36-26, and blitzing Q3 24-17—to stretch its winning streak to five and jump to #3 overall.',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/rB_OoIF_KRM?si=A0ac1QYfMiWqVaLR',
    away: {
      id: 'san-diego-sabrewolves',
      abbr: 'SD',
      name: 'San Diego Sabrewolves',
      record: '6-3 (W5 • #3 Overall)',
      score: 72,
      won: true,
      q: [16, 17, 24, 15],
    },
    home: {
      id: 'oakland-renegades',
      abbr: 'OAK',
      name: 'Oakland Renegades',
      record: '9-1 (L1 • #2 Overall)',
      score: 58,
      won: false,
      q: [16, 13, 17, 12],
    },
    photos: [
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-31_23-38-44_3983913c.png',
        label: 'Creek • 21 & 11',
        caption:
          'Andre Creek (#45) throws down a thunderous slam over Jamar Dean (#10) and Joshua Bowen (#29) during a 21-point (9-10 FG, 2-3 3PT), 11-rebound showcase.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-31_23-39-05_1dd73d56.png',
        label: 'Creek • 9-10 FG',
        caption:
          'Andre Creek (#45) rises for a three-pointer in Oakland Arena (2-3 3PT) as San Diego shot 51% from the floor and won the second half 39-29.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-31_23-39-35_4f64b8ee.png',
        label: 'SD • 5th Straight',
        caption:
          'Creek celebrates past Zaire Thompson (#7) as the Sabrewolves rolled to their fifth consecutive victory and jumped past LA to #3 overall.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-31_23-38-03_ad29073d.png',
        label: 'Dean • 17 PTS',
        caption:
          'Jamar Dean (#10) attacks the basket against Wes Taylor (#19) and Cameron Barkley (#43). Dean led Oakland with 17 points and 3 assists.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-31_23-37-53_fc16273e.png',
        label: '38% OAK Defense',
        caption:
          'Jamar Dean (#10) shoots over Andre Creek (#45) as San Diego’s defense held previously unbeaten Oakland to 38% FG (6-21 3PT) and zero leads.',
      },
    ],
    metrics: [
      { label: 'Wire-to-Wire', value: 'SD +14 • OAK 0', note: 'Oakland never held a lead all game' },
      { label: 'Shooting & Paint', value: '51% • 38-26', note: '11-3 dunks & 17-8 fast break' },
      { label: 'Q3 Explosion', value: '24 - 17 SD', note: '59% FG • 16-6 paint • 9-0 bench' },
      { label: 'Glass & Passing', value: '36-26 • 20 AST', note: '6-6 FT (100%) vs 38% OAK FG' },
    ],
    leftStandoutsTitle: 'San Diego Sabrewolves Standouts (51% FG • 36 REB • 20 AST)',
    leftStandouts: [
      { name: 'Andre Creek', tag: 'POTG', line: '21 PTS (9-10 FG, 2-3 3PT), 11 REB, 1 AST • 28 MIN' },
      { name: 'Kirk Barnes', line: '16 PTS (5-15 FG, 4-9 3PT), 5 AST, 3 REB, 2 STL • 25 MIN' },
      { name: 'Cameron Barkley', line: '6 PTS (3-5 FG), 6 REB, 2 AST, 2 BLK • 20 MIN' },
      { name: 'Wes Taylor', line: '5 PTS (1-4 3PT), 5 AST, 4 REB, 3 STL, 1 BLK • 19 MIN' },
    ],
    rightStandoutsTitle: 'Oakland Renegades Standouts (38% FG • 6-21 3PT • 12-13 FT)',
    rightStandouts: [
      { name: 'Jamar Dean', line: '17 PTS (5-13 FG, 0-5 3PT), 3 AST, 1 REB, 1 STL • 25 MIN' },
      { name: 'Alonzo Reece', line: '16 PTS (5-14 FG, 3-7 3PT), 5 AST, 3 REB, 1 BLK • 31 MIN' },
      { name: 'Kenneth McLeod', line: '5 PTS (1-1 3PT), 4 REB, 1 STL, 1 BLK • 19 MIN' },
      { name: 'Joshua Bowen', line: '4 PTS (2-3 FG), 5 REB, 1 AST, 1 STL, 1 BLK • 22 MIN' },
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
              Latest Game Result • Dec 25
            </h2>
            <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30">
              COVER STORY • DEC 25
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            San Diego Sabrewolves @ Oakland Renegades — all Dec 23 recaps, galleries, and video are archived in News Archives.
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
