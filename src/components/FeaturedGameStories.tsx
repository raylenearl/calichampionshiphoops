import React, { useState } from 'react';
import {
  Flame,
  ChevronRight,
  Sparkles,
  Calendar,
  Play,
  ExternalLink,
  X,
  Newspaper,
  Camera,
  Clock,
} from 'lucide-react';
import { TeamBadge } from './TeamBadge';

interface FeaturedGameStoriesProps {
  onNavigateToNews: (articleId: string) => void;
  onSelectTeam?: (teamId: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

interface CoverPhotoOption {
  url: string;
  label: string;
  caption: string;
}

interface GameStory {
  id: string;
  tabLabel: string;
  tabMeta: string;
  articleId?: string;
  status: 'final' | 'upcoming';
  badgeTag: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  youtubeUrl?: string;
  youtubeEmbedUrl?: string;
  date: string;
  image?: string;
  imageCaption?: string;
  coverOptions?: CoverPhotoOption[];
  winner: {
    id: string;
    name: string;
    city: string;
    nickname: string;
    score?: number;
    record: string;
    isHome: boolean;
  };
  loser: {
    id: string;
    name: string;
    city: string;
    nickname: string;
    score?: number;
    record: string;
    isHome: boolean;
  };
  quarterScores?: { period: string; team1: number; team2: number }[];
  starPlayer?: {
    name: string;
    team: string;
    statline: string;
    highlight: string;
  };
  keyStats: { label: string; value: string; desc: string }[];
  quote?: { speaker: string; text: string; role: string };
  secondaryImage?: string;
  secondaryImageCaption?: string;
}

const getYouTubeEmbedSrc = (url?: string, embedUrl?: string) => {
  if (embedUrl) return embedUrl;
  if (!url) return '';
  if (url.includes('/embed/')) return url;
  if (url.includes('youtu.be/')) {
    const id = url.split('youtu.be/')[1].split('?')[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  if (url.includes('youtube.com/live/')) {
    const id = url.split('youtube.com/live/')[1].split('?')[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  if (url.includes('watch?v=')) {
    const id = url.split('watch?v=')[1].split('&')[0];
    return `https://www.youtube.com/embed/${id}`;
  }
  return url;
};

// Front page displays the latest Nov 29 Cover Story; all previous game recaps live in the News Archives.
const COVER_STORIES: GameStory[] = [
  {
    id: 's4-g39-dynamics-at-sabrewolves',
    tabLabel: 'LA Dynamics @ SD Sabrewolves',
    tabMeta: 'FINAL • 56-67',
    articleId: 's4-g39-sabrewolves-upset-dynamics-barnes-taylor-creek',
    status: 'final',
    badgeTag: '★ S4 REGULAR SEASON • NOV 29 COVER STORY',
    badgeColor: 'border-amber-500/60 bg-amber-500/20 text-amber-300',
    title: 'Sabrewolves Stun Dynamics Wire-to-Wire 67-56 Behind Balanced Big Four & Historic 2-Foul Defensive Clinic',
    subtitle:
      'Kirk Barnes (16 PTS), Wes Taylor (14 PTS, 4 AST, 6-6 FT), Andre Creek (13 PTS, 8 REB), and Kurt Hood (11 PTS, 6 REB) power a 43-26 halftime blitz as San Diego snaps Los Angeles’ four-game win streak without ever trailing.',
    youtubeUrl: 'https://www.youtube.com/watch?v=4geD-ZONOKM',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/4geD-ZONOKM?si=s779yREQtgz4hWNY',
    date: 'Nov 29 • Season 4 Regular Season',
    image: '/assets/aistudio/NBA_2K26_2026-12-10_21-22-06_ceb45cfe.png',
    imageCaption:
      'San Diego Sabrewolves center Andre Creek (#45) contests Los Angeles Dynamics big man Mo Alexander (#48) high above the rim during San Diego’s wire-to-wire 67-56 home triumph.',
    winner: {
      id: 'san-diego-sabrewolves',
      name: 'San Diego Sabrewolves',
      city: 'San Diego',
      nickname: 'Sabrewolves',
      score: 67,
      record: '3-3 (7th)',
      isHome: true,
    },
    loser: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      city: 'Los Angeles',
      nickname: 'Dynamics',
      score: 56,
      record: '5-3 (3rd)',
      isHome: false,
    },
    quarterScores: [
      { period: 'Q1', team1: 20, team2: 12 },
      { period: 'Q2', team1: 23, team2: 14 },
      { period: 'Q3', team1: 12, team2: 17 },
      { period: 'Q4', team1: 12, team2: 13 },
    ],
    starPlayer: {
      name: 'Kirk Barnes & Andre Creek',
      team: 'San Diego Sabrewolves',
      statline: 'Barnes: 16 PTS, 3 AST, 4-4 FT • Creek: 13 PTS (6-9 FG), 8 REB, 2 STL • Taylor: 14 PTS, 4 AST, 6-6 FT',
      highlight:
        'Four Sabrewolves scored in double figures as San Diego roared to a 43-26 halftime lead, never trailed, and climbed back to .500 at 3-3.',
    },
    keyStats: [
      { label: '1st Half Blitz', value: '43 - 26 SD', desc: '20-12 Q1 & 23-14 Q2 • Biggest lead 18 (LA led 0)' },
      { label: 'Balanced Big Four', value: '54 PTS (4)', desc: 'Barnes 16, Taylor 14, Creek 13, Hood 11 (5-7 FG)' },
      { label: 'Defensive Discipline', value: '2 Team Fouls', desc: 'Held LA to 4/20 3PT (20%) & 11-4 FT edge' },
      { label: 'Glass & Possession', value: '34-28 REB', desc: '7-2 offensive boards & 16:48 to 15:11 TOP' },
    ],
    quote: {
      speaker: 'Jacob Underwood',
      role: 'Head Coach • San Diego Sabrewolves (3-3 Record • 2-Game Win Streak)',
      text: 'This is the identity we built all offseason. Holding a high-powered Los Angeles team to 26 points in the first half and committing only two team fouls all night shows elite discipline. Kirk, Wes, Andre, and Kurt set the tone on both ends and got us right back to .500.',
    },
  },
];

export const FeaturedGameStories: React.FC<FeaturedGameStoriesProps> = ({
  onNavigateToNews,
  onSelectTeam,
  onNavigateToTab,
}) => {
  const [activeVideoStoryId, setActiveVideoStoryId] = useState<string | null>(null);
  const [selectedStoryId, setSelectedStoryId] = useState<string>(COVER_STORIES[0].id);
  const [selectedCoverIndex, setSelectedCoverIndex] = useState<number>(0);

  const story = COVER_STORIES.find((s) => s.id === selectedStoryId) || COVER_STORIES[0];
  const activeCover =
    story.coverOptions && story.coverOptions[selectedCoverIndex]
      ? story.coverOptions[selectedCoverIndex]
      : story.image
      ? { url: story.image, label: 'Cover', caption: story.imageCaption || story.title }
      : null;

  const embedBase = getYouTubeEmbedSrc(story.youtubeUrl, story.youtubeEmbedUrl);
  const autoplayEmbedSrc = embedBase
    ? `${embedBase}${embedBase.includes('?') ? '&' : '?'}autoplay=1`
    : '';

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
              Featured Cover Story
            </h2>
            <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30 flex items-center gap-1.5">
              <Sparkles size={11} className="text-amber-400" />
              NOV 29 • SEASON 4
            </span>
          </div>
        </div>

        {/* Game Tabs + News Archives & Schedule Links */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex flex-wrap items-center bg-slate-900 border border-slate-800 rounded-xl p-1 gap-1">
            {COVER_STORIES.map((gameTab) => {
              const isActive = story.id === gameTab.id;
              return (
                <button
                  key={gameTab.id}
                  onClick={() => {
                    setSelectedStoryId(gameTab.id);
                    setSelectedCoverIndex(0);
                    setActiveVideoStoryId(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? 'bg-amber-500 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>{gameTab.tabLabel}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded ${
                      isActive ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {gameTab.tabMeta}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => onNavigateToTab && onNavigateToTab('news')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Newspaper size={13} className="text-amber-400" />
            <span>News Archives</span>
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

      {/* Active Nov 28 Game Tab Card */}
      <div className="max-w-5xl mx-auto w-full">
        <article className="bg-slate-900/95 border border-amber-500/40 rounded-3xl overflow-hidden shadow-2xl shadow-amber-500/5 ring-1 ring-amber-500/20 flex flex-col justify-between transition-all duration-200 group">
          {/* Top Banner: Video, Cover Photo, or Matchup Banner */}
          {activeVideoStoryId === story.id && (story.youtubeEmbedUrl || story.youtubeUrl) ? (
            <div className="relative aspect-video w-full overflow-hidden bg-slate-950 border-b border-slate-800 lg:max-h-[520px]">
              <iframe
                width="100%"
                height="100%"
                src={autoplayEmbedSrc}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="w-full h-full"
              />
              <button
                onClick={() => setActiveVideoStoryId(null)}
                className="absolute top-3 right-3 z-30 bg-slate-950/90 hover:bg-slate-800 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-lg"
                title="Close Video Replay"
              >
                <X size={14} />
                <span>Close Replay</span>
              </button>
            </div>
          ) : activeCover ? (
            <div className="relative aspect-video w-full overflow-hidden bg-slate-950 lg:max-h-[520px]">
              <img
                src={activeCover.url}
                alt={activeCover.caption}
                className="w-full h-full object-cover transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />

              {story.youtubeUrl && (
                <button
                  onClick={() => setActiveVideoStoryId(story.id)}
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-12 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-red-600/90 hover:bg-red-500 text-white flex items-center justify-center shadow-2xl shadow-red-600/60 hover:scale-110 transition-all cursor-pointer border-2 border-white/90 z-10 group/btn"
                  title="Watch Game Video Replay"
                  aria-label="Play game replay video"
                >
                  <Play size={24} className="fill-white translate-x-0.5 group-hover/btn:scale-110 transition-transform" />
                </button>
              )}

              <div className="absolute top-4 left-4 flex items-center gap-2 z-10 flex-wrap max-w-[70%]">
                <span
                  className={`text-[10px] sm:text-[11px] font-mono font-black uppercase tracking-wider px-3 py-1 rounded-full border backdrop-blur-md ${story.badgeColor}`}
                >
                  {story.badgeTag}
                </span>
              </div>

              <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-md border border-slate-700 text-slate-300 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold z-10">
                {story.date}
              </div>

              {/* Scoreboard Overlay */}
              <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 bg-slate-950/95 backdrop-blur-md border border-slate-800/90 rounded-2xl p-3 shadow-xl">
                <div className="grid grid-cols-2 items-center divide-x divide-slate-800 gap-2">
                  <div
                    onClick={() => onSelectTeam && onSelectTeam(story.winner.id)}
                    className="flex items-center justify-between pr-2 sm:pr-3 cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <TeamBadge teamId={story.winner.id} size="sm" />
                      <div>
                        <div className="text-xs sm:text-sm font-black text-white leading-tight">
                          {story.winner.name}
                        </div>
                        <div className="text-[10px] font-mono text-emerald-400 font-bold">
                          {story.winner.record} • Winner
                        </div>
                      </div>
                    </div>
                    <div className="text-xl sm:text-2xl font-black font-mono text-amber-400 pl-2 shrink-0">
                      {story.winner.score}
                    </div>
                  </div>

                  <div
                    onClick={() => onSelectTeam && onSelectTeam(story.loser.id)}
                    className="flex items-center justify-between pl-2 sm:pl-3 cursor-pointer hover:opacity-90 transition-opacity"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <TeamBadge teamId={story.loser.id} size="sm" />
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-slate-300 leading-tight">
                          {story.loser.name}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400">
                          {story.loser.record}
                        </div>
                      </div>
                    </div>
                    <div className="text-xl sm:text-2xl font-black font-mono text-slate-400 pl-2 shrink-0">
                      {story.loser.score}
                    </div>
                  </div>
                </div>

                {story.starPlayer && (
                  <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                    <div className="flex items-center gap-1.5 text-amber-300 font-medium truncate">
                      <span className="text-amber-400">⭐️</span>
                      <span className="font-bold text-white">{story.starPlayer.name}</span>
                      <span className="text-slate-400 text-[10px]">({story.starPlayer.team})</span>
                      <span className="text-slate-500 hidden sm:inline">•</span>
                      <span className="text-slate-300 text-[10px] hidden sm:inline">{story.starPlayer.statline}</span>
                    </div>
                    <span className="text-[9px] font-mono uppercase tracking-wider font-extrabold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20 shrink-0 ml-2">
                      POTG
                    </span>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="relative bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2 flex-wrap mb-6">
                <span
                  className={`text-[10px] sm:text-[11px] font-mono font-black uppercase tracking-wider px-3 py-1 rounded-full border ${story.badgeColor}`}
                >
                  {story.badgeTag}
                </span>
                <span className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-700 text-slate-300 px-3 py-1 rounded-full text-[11px] font-mono font-bold">
                  <Clock size={12} className="text-sky-400" />
                  Awaiting Post-Game Box Score & Photos
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-4 bg-slate-950/90 border border-slate-800 rounded-2xl p-5">
                <div
                  onClick={() => onSelectTeam && onSelectTeam(story.winner.id)}
                  className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <TeamBadge teamId={story.winner.id} size="md" />
                  <div>
                    <div className="text-base font-black text-white">{story.winner.name}</div>
                    <div className="text-xs font-mono text-slate-400">{story.winner.record} • Away</div>
                  </div>
                </div>
                <div className="text-center">
                  <span className="text-xs font-mono font-black uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/25 px-3 py-1 rounded-full">
                    VS • NOV 28
                  </span>
                </div>
                <div
                  onClick={() => onSelectTeam && onSelectTeam(story.loser.id)}
                  className="flex items-center sm:justify-end gap-3 cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <div className="sm:text-right">
                    <div className="text-base font-black text-white">{story.loser.name}</div>
                    <div className="text-xs font-mono text-slate-400">{story.loser.record} • Home</div>
                  </div>
                  <TeamBadge teamId={story.loser.id} size="md" />
                </div>
              </div>
            </div>
          )}

          {/* Cover Photo Switcher Bar (when multiple cover photo options are included) */}
          {story.coverOptions && story.coverOptions.length > 1 && (
            <div className="bg-slate-950/90 border-b border-slate-800 px-4 sm:px-6 py-3 space-y-2">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Camera size={12} />
                  Game Photo Gallery & Cover Selector ({selectedCoverIndex + 1}/{story.coverOptions.length})
                </span>
                <span className="text-[11px] text-slate-400 truncate max-w-xl">
                  {activeCover?.caption}
                </span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {story.coverOptions.map((opt, idx) => (
                  <button
                    key={opt.url}
                    onClick={() => {
                      setSelectedCoverIndex(idx);
                      setActiveVideoStoryId(null);
                    }}
                    className={`shrink-0 flex items-center gap-2 p-1 pr-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedCoverIndex === idx
                        ? 'bg-amber-500/15 border-amber-400 text-amber-300'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <img
                      src={opt.url}
                      alt={opt.label}
                      className="w-12 h-8 rounded-lg object-cover bg-slate-950"
                    />
                    <span className="text-[11px] font-mono font-bold whitespace-nowrap">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Story Details & Content Body */}
          <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              <h3
                onClick={() => story.articleId && onNavigateToNews(story.articleId)}
                className={`text-lg sm:text-2xl font-black text-white leading-snug ${
                  story.articleId ? 'group-hover:text-amber-400 transition-colors cursor-pointer' : ''
                }`}
              >
                {story.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {story.subtitle}
              </p>

              {/* Star Spotlight */}
              {story.starPlayer && (
                <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-black uppercase text-amber-400 flex items-center gap-1">
                      <Sparkles size={12} className="text-amber-400" />
                      PLAYER OF THE GAME
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {story.starPlayer.team}
                    </span>
                  </div>
                  <div className="text-sm font-black text-white">
                    {story.starPlayer.name}
                  </div>
                  <div className="text-xs font-mono text-amber-300 font-bold">
                    {story.starPlayer.statline}
                  </div>
                </div>
              )}

              {/* Key Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                {story.keyStats.map((st, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-950/60 border border-slate-800/80 p-2.5 rounded-xl text-center space-y-0.5"
                  >
                    <div className="text-[9px] font-mono text-slate-400 font-bold uppercase leading-tight">
                      {st.label}
                    </div>
                    <div className="text-sm sm:text-base font-black text-amber-400 font-mono">
                      {st.value}
                    </div>
                    <div className="text-[9px] text-slate-400 leading-tight">
                      {st.desc}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quarter by Quarter Box Score */}
              {story.quarterScores && (
                <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-2.5 overflow-x-auto">
                  <table className="w-full text-xs font-mono">
                    <thead>
                      <tr className="text-[10px] text-slate-400 uppercase border-b border-slate-800/80">
                        <th className="text-left py-0.5 font-bold">Team</th>
                        {story.quarterScores.map((q) => (
                          <th key={q.period} className="text-center py-0.5 font-bold">
                            {q.period}
                          </th>
                        ))}
                        <th className="text-right py-0.5 font-bold text-amber-400">T</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/40">
                      <tr>
                        <td className="py-1 text-white font-bold whitespace-nowrap">
                          {story.winner.name}
                        </td>
                        {story.quarterScores.map((q) => (
                          <td key={q.period} className="text-center py-1 text-slate-300">
                            {q.team1}
                          </td>
                        ))}
                        <td className="text-right py-1 font-black text-amber-400">
                          {story.winner.score}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-1 text-slate-400 font-semibold whitespace-nowrap">
                          {story.loser.name}
                        </td>
                        {story.quarterScores.map((q) => (
                          <td key={q.period} className="text-center py-1 text-slate-400">
                            {q.team2}
                          </td>
                        ))}
                        <td className="text-right py-1 font-bold text-slate-400">
                          {story.loser.score}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}

              {/* Coach / Player Quote */}
              {story.quote && (
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs italic text-slate-300">
                  <span className="font-mono text-[10px] uppercase font-bold text-amber-400 not-italic block mb-0.5">
                    {story.quote.speaker} ({story.quote.role}):
                  </span>
                  &ldquo;{story.quote.text}&rdquo;
                </div>
              )}

              {/* Secondary Story Image */}
              {story.secondaryImage && (
                <div className="pt-2">
                  <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                    <img
                      src={story.secondaryImage}
                      alt={story.secondaryImageCaption || story.title}
                      className="w-full max-h-64 object-cover object-center"
                    />
                    {story.secondaryImageCaption && (
                      <div className="p-2.5 bg-slate-950/90 border-t border-slate-800/80 text-[11px] font-mono text-slate-300 flex items-center gap-1.5">
                        <Sparkles size={12} className="text-amber-400 shrink-0" />
                        <span>{story.secondaryImageCaption}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2.5">
              <button
                onClick={() => onNavigateToTab && onNavigateToTab('news')}
                className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Newspaper size={14} className="text-amber-400" />
                <span>Browse Previous Recaps in News Archives</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {story.youtubeUrl && (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setActiveVideoStoryId(activeVideoStoryId === story.id ? null : story.id)}
                      className={`px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer ${
                        activeVideoStoryId === story.id
                          ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
                          : 'bg-red-600 hover:bg-red-500 text-white shadow-red-600/20'
                      }`}
                    >
                      <Play size={14} className="fill-current" />
                      <span>{activeVideoStoryId === story.id ? 'Close Video' : 'Watch Replay'}</span>
                    </button>
                    <a
                      href={story.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-red-400 border border-slate-800 transition-colors cursor-pointer"
                      title="Open directly on YouTube"
                      aria-label="Open on YouTube"
                    >
                      <ExternalLink size={15} />
                    </a>
                  </div>
                )}
                {story.articleId ? (
                  <button
                    onClick={() => onNavigateToNews(story.articleId!)}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                  >
                    <span>Read Full Box Score & Recap</span>
                    <ChevronRight size={15} />
                  </button>
                ) : (
                  <button
                    onClick={() => onNavigateToTab && onNavigateToTab('schedule')}
                    className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>View Season 4 Schedule</span>
                    <ChevronRight size={15} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
