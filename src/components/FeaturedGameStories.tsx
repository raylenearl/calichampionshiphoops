import React from 'react';
import {
  Headphones,
  ChevronRight,
  Sparkles,
  Calendar,
  ExternalLink,
  Newspaper,
  Radio,
  BarChart3,
} from 'lucide-react';
import { TeamBadge } from './TeamBadge';
import aMaraiS4_1Img from '../assets/images/AMaraiS4_1.webp';

interface FeaturedGameStoriesProps {
  onNavigateToNews: (articleId: string) => void;
  onSelectTeam?: (teamId: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

const PODCAST_COVER_STORY = {
  id: 's4-podcast-updates-scores-stats-standings',
  articleId: 's4-podcast-updates-scores-stats-standings',
  badgeTag: 'CCH OFFICIAL PODCAST • COVER STORY',
  date: 'Dec 15 • Season 4',
  title: 'S4 Updates: Scores, Stats & Standings',
  subtitle:
    'Cali Championship Hoops breaks down the December 1–13 surge across the league—featuring California Reds star Andor Marai leading a 12-point comeback to move CAL to 8-5, unbeaten 8-0 runs by San Diego Strykers and Oakland Renegades, Sacramento’s 99-92 OT thriller amid Frank Hackett’s injury, and updated Season 4 playoff positioning.',
  youtubeUrl: 'https://www.youtube.com/watch?v=x16ZvqdoVbA',
  youtubeEmbedUrl: 'https://www.youtube.com/embed/x16ZvqdoVbA?si=4NTkYAHovMiSv1dR',
  image: aMaraiS4_1Img,
  imageCaption:
    'California Reds center Andor Marai (#44) rises high in Season 4 action. Fresh off November Southern Cali Player of the Month honors and a 21-rebound record-tying showcase, Marai fueled California’s Dec 13 comeback victory over Long Beach.',
  keyTopics: [
    {
      label: 'Unbeaten Leaders',
      value: '8-0 / 8-0',
      desc: 'San Diego Strykers (+22.4) & Oakland Renegades (+14.8)',
    },
    {
      label: 'Reds Spotlight',
      value: '8-5 (W3)',
      desc: 'Andor Marai anchors Dec 13 60-59 comeback over Long Beach',
    },
    {
      label: 'OT Shootout',
      value: '99 - 92',
      desc: 'Sacramento outlasts Anaheim; Frank Hackett out 2–4 months',
    },
    {
      label: 'Playoff Race',
      value: '50 Games',
      desc: 'LA (7-3), SD Sabrewolves (4-3) & San Jose (2-3) climbing',
    },
  ],
};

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
              <Headphones size={18} />
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Featured Cover Story
            </h2>
            <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30 flex items-center gap-1.5">
              <Radio size={11} className="text-red-400 animate-pulse" />
              CCH PODCAST • SEASON 4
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
            <span>Past Games &amp; News Archives</span>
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

      {/* Main Podcast Cover Story Card */}
      <div className="max-w-6xl mx-auto w-full">
        <article className="bg-slate-900/95 border border-amber-500/40 rounded-3xl overflow-hidden shadow-2xl shadow-amber-500/5 ring-1 ring-amber-500/20 flex flex-col justify-between transition-all duration-200">
          {/* Split Media Header: Embedded YouTube Podcast + Andor Marai Feature Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-slate-800 bg-slate-950">
            {/* Embedded YouTube Podcast Player */}
            <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-slate-800">
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950 border-b border-slate-800/80">
                <span className="text-[10px] sm:text-[11px] font-mono font-black uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Headphones size={13} className="text-amber-400" />
                  {PODCAST_COVER_STORY.badgeTag}
                </span>
                <span className="text-[10px] font-mono font-bold text-slate-400">
                  {PODCAST_COVER_STORY.date}
                </span>
              </div>
              <div className="relative aspect-video w-full bg-black flex-1">
                <iframe
                  width="560"
                  height="315"
                  src={PODCAST_COVER_STORY.youtubeEmbedUrl}
                  title="YouTube video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>

            {/* Andor Marai Story Photo Spotlight */}
            <div className="lg:col-span-5 relative flex flex-col bg-slate-950">
              <div className="relative flex-1 min-h-[260px] lg:min-h-0 overflow-hidden">
                <img
                  src={PODCAST_COVER_STORY.image}
                  alt="Andor Marai (#44, California Reds)"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent" />

                <div className="absolute top-3 left-3">
                  <span className="text-[10px] font-mono font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-red-600/90 text-white border border-red-400/50 backdrop-blur-md shadow">
                    FEATURED STAR • #44
                  </span>
                </div>

                {/* Andor Marai Overlay Card */}
                <div
                  onClick={() => onSelectTeam && onSelectTeam('california-reds')}
                  className="absolute bottom-3 left-3 right-3 bg-slate-950/90 backdrop-blur-md border border-slate-800 rounded-2xl p-3 cursor-pointer hover:border-amber-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <TeamBadge teamId="california-reds" size="sm" />
                      <div className="min-w-0">
                        <div className="text-sm font-black text-white leading-tight truncate">
                          Andor Marai
                        </div>
                        <div className="text-[10px] font-mono text-amber-400 font-bold truncate">
                          California Reds • C • 93 OVR (8-5)
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono font-black uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-lg shrink-0">
                      NOV POTM
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300 mt-2 leading-snug">
                    14 PTS, 9 REB, 4 BLK in Dec 13 comeback vs. Long Beach • Tied CCH all-time 21-REB record.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Story Details & Key Topics */}
          <div className="p-5 sm:p-6 space-y-5">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-amber-400 uppercase tracking-wider">
                <Sparkles size={13} />
                <span>Cali Championship Hoops • Official Broadcast</span>
              </div>
              <h3
                onClick={() => onNavigateToNews(PODCAST_COVER_STORY.articleId)}
                className="text-xl sm:text-2xl font-black text-white leading-snug hover:text-amber-400 transition-colors cursor-pointer"
              >
                {PODCAST_COVER_STORY.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {PODCAST_COVER_STORY.subtitle}
              </p>
            </div>

            {/* Key Episode Storylines */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PODCAST_COVER_STORY.keyTopics.map((topic, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950/60 border border-slate-800/80 p-3 rounded-xl text-center space-y-1"
                >
                  <div className="text-[9px] font-mono text-slate-400 font-bold uppercase leading-tight">
                    {topic.label}
                  </div>
                  <div className="text-sm sm:text-base font-black text-amber-400 font-mono">
                    {topic.value}
                  </div>
                  <div className="text-[10px] text-slate-400 leading-tight">
                    {topic.desc}
                  </div>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => onNavigateToTab && onNavigateToTab('news')}
                className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Newspaper size={14} className="text-amber-400" />
                <span>Browse Past Games in News Archives</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={PODCAST_COVER_STORY.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-600/20 transition-all"
                >
                  <span>Watch on YouTube</span>
                  <ExternalLink size={14} />
                </a>
                <button
                  onClick={() => onNavigateToNews(PODCAST_COVER_STORY.articleId)}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                >
                  <span>Read Full Episode Story</span>
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
