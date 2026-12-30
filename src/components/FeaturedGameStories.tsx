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

interface Dec23Game {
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

const DEC_23_GAMES: Dec23Game[] = [
  {
    key: 'cal-sd',
    articleId: 's4-g57-sabrewolves-stifle-reds-creek-barkley-debut',
    tabLabel: 'CAL @ SD',
    tabBadge: 'COVER • LATEST',
    heroTag: 'COVER STORY • DEC 23',
    heroBadge: '4TH STRAIGHT WIN',
    headline: 'Creek (19/12/4/4) & Barkley’s Debut Lift Sabrewolves Past Reds 62-45',
    summary:
      'San Diego never trailed, pairing Andre Creek’s dominant two-way night with Cameron Barkley’s 12-rebound debut to beat California wire-to-wire and surge into #4 overall.',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/9Z15SHDkTig?si=SN8XshcmHJxnrXSJ',
    away: {
      id: 'california-reds',
      abbr: 'CAL',
      name: 'California Reds',
      record: '8-6 (L1)',
      score: 45,
      won: false,
      q: [10, 10, 14, 11],
    },
    home: {
      id: 'san-diego-sabrewolves',
      abbr: 'SD',
      name: 'San Diego Sabrewolves',
      record: '5-3 (W4 • #4 Overall)',
      score: 62,
      won: true,
      q: [14, 15, 18, 15],
    },
    photos: [
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_10_24_1de66171.png',
        label: 'Creek • 19/12/4/4',
        caption:
          'Andre Creek (#45) finishes around Andor Marai (#44) on his way to 19 points (8-10 FG), 12 rebounds, 4 steals, and 4 blocks as San Diego extends its winning streak to four.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_12_26_74414589.png',
        label: 'Barkley • Debut',
        caption:
          'Cameron Barkley (#43) throws down a slam in his Sabrewolves debut, hauling in 12 rebounds alongside 6 points (2-3 FG), 2 assists, and 1 block.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_11_14_335ff675.png',
        label: 'Barnes • 94 OVR',
        caption:
          'Kirk Barnes (#5) rises over Casey Gibson (#42). Barnes dished 4 assists with 7 points as San Diego assisted on 22 of its 26 field goals.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_09_16_198be393.png',
        label: '34-28 Paint',
        caption:
          'Andre Creek (#45) jams home a two-handed dunk as San Diego commanded the paint 34-28 and led by as many as 19 points.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-08_17_39_b73b625a.png',
        label: 'Starting Lineups',
        caption:
          'Pre-game starting lineups: California Reds (Gibson, Roberts, Holman, Rodman, Marai) at San Diego Sabrewolves (Barnes, Taylor, Iverson, Barkley, Creek).',
      },
    ],
    metrics: [
      { label: 'Twin Towers', value: '24 REB • 5 BLK', note: 'Creek 12 & Barkley 12 boards' },
      { label: 'Shooting Gap', value: '49% vs 35%', note: 'Reds held to 1-11 3PT (9%)' },
      { label: 'Bench & Passing', value: '27-14 • 22 AST', note: 'Washington Jr. 9 PTS (4-6 FG)' },
      { label: 'Wire-to-Wire', value: 'SD +19 Peak', note: '0 California Reds leads' },
    ],
    leftStandoutsTitle: 'San Diego Sabrewolves Standouts (49% FG • 37 REB • 22 AST)',
    leftStandouts: [
      { name: 'Andre Creek', tag: 'POTG', line: '19 PTS (8-10 FG), 12 REB, 4 STL, 4 BLK, 2 AST • 27 MIN' },
      { name: 'Lynwood Washington Jr.', line: '9 PTS (4-6 FG, 1-1 3PT), 1 REB, 2 AST • 15 MIN' },
      { name: 'Kirk Barnes', line: '7 PTS (3-10 FG, 1-5 3PT), 4 AST, 1 STL • 21 MIN' },
      { name: 'Cameron Barkley', tag: 'DEBUT', line: '6 PTS (2-3 FG), 12 REB, 2 AST, 1 BLK • 21 MIN' },
    ],
    rightStandoutsTitle: 'California Reds Standouts (35% FG • 1-11 3PT • 8-10 FT)',
    rightStandouts: [
      { name: 'Andor Marai', line: '20 PTS (8-21 FG), 10 REB, 1 AST, 4 BLK • 28 MIN' },
      { name: 'Kyle Robinson', line: '10 PTS (3-6 FG), 1 REB, 1 AST, 1 STL • 13 MIN' },
      { name: 'Donald Rodman', line: '6 PTS (3-6 FG), 10 REB, 1 AST, 1 STL • 23 MIN' },
      { name: 'Casey Gibson', line: '5 PTS (2-2 FG, 1-1 3PT), 2 STL, 1 AST • 20 MIN' },
    ],
  },
  {
    key: 'lb-gse',
    articleId: 's4-g56-vipers-outlast-enterprise-dunleavy-daugherty-41',
    tabLabel: 'LB @ GSE',
    tabBadge: 'VIDEO • W2',
    heroTag: 'DEC 23 • VIPERS ROAD WIN',
    heroBadge: '2ND STRAIGHT WIN',
    headline: 'Dunleavy (26) & Wilkens (20/9) Spoil Enterprise’s New-Look Debuts 83-78',
    summary:
      'Long Beach shot 53% from the field, won the bench battle 21-10, and buried 10-of-11 fourth-quarter free throws to hold off Carlton Daugherty’s 41 points in Atgusanas and Cannady’s debuts.',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/kV19hZf5b_g?si=ydxV1QbERRYf_EUh',
    away: {
      id: 'long-beach-vipers',
      abbr: 'LB',
      name: 'Long Beach Vipers',
      record: '2-6 (W2)',
      score: 83,
      won: true,
      q: [25, 20, 15, 23],
    },
    home: {
      id: 'golden-state-enterprise',
      abbr: 'GSE',
      name: 'Golden State Enterprise',
      record: '3-5 (L4)',
      score: 78,
      won: false,
      q: [19, 18, 22, 19],
    },
    photos: [
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_17_47_01ed7517.png',
        label: 'Wilkens • 20 & 9',
        caption:
          'Grok Wilkens (#36) shoots over triple coverage on his way to 20 points (8-13 FG, 2-3 3PT), 9 rebounds, and 3 blocks as Long Beach extends its winning streak to two.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_21_30_6f68ee29.png',
        label: 'Daugherty • 41',
        caption:
          'Carlton Daugherty (#28) erupts for a game-high 41 points (15-27 FG, 7-16 3PT) over Maxwell Mayo (#6), but Long Beach rides 22-26 FT shooting to an 83-78 win.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_19_24_ef53c418.png',
        label: 'Atgusanas • Debut',
        caption:
          'Newly acquired Tingus Atgusanas (#11) slams it home in his Golden State Enterprise debut, grabbing a team-high 8 rebounds with 3 assists alongside Marc Cannady.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-01_13_49_3fab96cf.png',
        label: 'Starting Lineups',
        caption:
          'Pre-game starting five comparison: Long Beach Vipers at Golden State Enterprise, featuring debuts for Tingus Atgusanas (81 PF) and Marc Cannady (73 C).',
      },
    ],
    metrics: [
      { label: 'Free Throws', value: '22-26 (85%)', note: '10-11 in Q4 vs 14-19 GSE' },
      { label: 'Bench Scoring', value: '21 - 10', note: 'W. Gibson 10 PTS (7 MIN)' },
      { label: 'Vipers Offense', value: '53% FG • 19 AST', note: '9-21 3PT (43%) • 6 TO' },
      { label: 'Biggest Lead', value: 'LB +8', note: 'Held off Q3 22-15 push' },
    ],
    leftStandoutsTitle: 'Long Beach Vipers Standouts (53% FG • 22-26 FT • 19 AST)',
    leftStandouts: [
      { name: 'Rickey Dunleavy', tag: 'POTG', line: '26 PTS (6-11 FG, 3-5 3PT), 2 AST, 0 TO • 19 MIN' },
      { name: 'Grok Wilkens', line: '20 PTS (8-13 FG, 2-3 3PT), 9 REB, 3 BLK, 2 AST • 25 MIN' },
      { name: 'W. Gibson', line: '10 PTS (3-4 FG, 2-3 3PT), 1 REB, 1 AST • 7 MIN' },
      { name: 'J.C. McMillian', line: '5 PTS (1-1 3PT), 8 REB, 3 STL, 0 TO • 28 MIN' },
    ],
    rightStandoutsTitle: 'Golden State Enterprise Standouts (49% FG • 10-25 3PT • 30 Paint)',
    rightStandouts: [
      { name: 'Carlton Daugherty', line: '41 PTS (15-27 FG, 7-16 3PT), 1 REB, 1 AST • 28 MIN' },
      { name: 'Jud Thompson', line: '9 PTS (4-10 FG, 1-2 3PT), 2 REB, 3 AST • 24 MIN' },
      { name: 'Marc Cannady', tag: 'DEBUT', line: '8 PTS (3-4 FG), 4 REB, 2 AST, 1 STL, 1 BLK • 25 MIN' },
      { name: 'Tingus Atgusanas', tag: 'DEBUT', line: '3 PTS (1-1 FG), 8 REB, 3 AST, 1 STL, 0 TO • 25 MIN' },
    ],
  },
  {
    key: 'sf-sds',
    articleId: 's4-g58-strykers-dominate-knights-hinton-23',
    tabLabel: 'SF @ SDS',
    tabBadge: '10-0 RECORD',
    heroTag: 'DEC 23 • CAMO ALTERNATES',
    heroBadge: 'LEAGUE-RECORD 10-0',
    headline: 'Hinton Drops 23 in 18 Min as Strykers Roll to Record 10-0 Start 74-53',
    summary:
      'San Diego blitzed San Francisco 45-23 by halftime on 61% shooting with a 19-0 fast-break edge and just 5 turnovers to extend the longest winning streak in CCH history.',
    away: {
      id: 'san-francisco-knights',
      abbr: 'SF',
      name: 'San Francisco Knights',
      record: '1-10 (L1)',
      score: 53,
      won: false,
      q: [12, 11, 16, 14],
    },
    home: {
      id: 'san-diego-strykers',
      abbr: 'SDS',
      name: 'San Diego Strykers',
      record: '10-0 (W10 • #1 Overall)',
      score: 74,
      won: true,
      q: [24, 21, 18, 11],
    },
    photos: [
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_03_00_6488c67b.png',
        label: 'Hinton • 23 PTS',
        caption:
          'A.J. Hinton (#21) rises for a triple in camo alternates, erupting for 23 points (8-10 FG, 3-3 3PT) in just 18 minutes as San Diego moved to a record 10-0.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_03_56_93a770fb.png',
        label: 'Gamble • 16 PTS',
        caption:
          'Ray Gamble (#34) connects over Damian Gilmore (#11) en route to 16 points (4-8 3PT), 4 assists, and zero turnovers.',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_04_27_46b92f7f.png',
        label: '10-0 Camo Night',
        caption:
          'San Diego showcased its orange-and-black camo alternates in a wire-to-wire victory to set the all-time CCH winning-streak record.',
      },
    ],
    metrics: [
      { label: 'Fast Break', value: '19 - 0 SDS', note: '13-0 in opening half' },
      { label: '1st Half Blitz', value: '45 - 23 SDS', note: '61% FG • +28 peak lead' },
      { label: 'Ball Security', value: '5 TO • 18 AST', note: 'Forced 10 SF turnovers' },
      { label: 'Win Streak', value: '10 - 0', note: 'All-time CCH league record' },
    ],
    leftStandoutsTitle: 'San Diego Strykers Standouts (50% FG • 18 AST • 5 TO)',
    leftStandouts: [
      { name: 'A.J. Hinton', tag: 'POTG', line: '23 PTS (8-10 FG, 3-3 3PT), 4 REB, 1 STL, 1 BLK • 18 MIN' },
      { name: 'Ray Gamble', line: '16 PTS (6-12 FG, 4-8 3PT), 4 AST, 3 REB, 0 TO • 24 MIN' },
      { name: 'DeAnte Gray', line: '14 PTS (6-11 FG), 6 REB, 6 AST, 2 BLK • 26 MIN' },
      { name: 'J. Grantham', line: '7 PTS (3-4 FG), 4 AST, 3 STL, 2 BLK • 16 MIN' },
    ],
    rightStandoutsTitle: 'San Francisco Knights Standouts (42% FG • 34 REB • 32 Paint)',
    rightStandouts: [
      { name: 'Damian Gilmore', line: '13 PTS (6-11 FG, 1-2 3PT), 3 AST, 2 BLK • 27 MIN' },
      { name: 'Erik Higgins', line: '9 PTS (4-4 FG, 1-1 3PT), 4 REB, 2 AST, 0 TO • 22 MIN' },
      { name: 'Marty Dunn', line: '9 PTS (2-6 FG), 8 REB, 2 BLK, 1 STL • 23 MIN' },
      { name: 'Gheorghe Stefan', line: '6 PTS (3-8 FG), 1 REB, 2 AST • 18 MIN' },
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

  const game = DEC_23_GAMES[activeGameIdx];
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
              Dec 23 Game Slate
            </h2>
            <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30">
              3 FINALS • LATEST FIRST
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Switch tabs below to view all three December 23 recaps, galleries, box highlights, and game video.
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

      {/* Unified Tabbed Showcase Card */}
      <article className="bg-slate-900/95 border border-amber-500/35 ring-1 ring-amber-500/15 rounded-3xl overflow-hidden shadow-2xl">
        {/* Compact Game Tabs Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 bg-slate-950 border-b border-slate-800">
          {DEC_23_GAMES.map((g, idx) => {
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
