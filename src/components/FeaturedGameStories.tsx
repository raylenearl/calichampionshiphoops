import React, { useState } from 'react';
import {
  Trophy,
  Flame,
  Zap,
  BookOpen,
  ChevronRight,
  Sparkles,
  TrendingUp,
  BarChart3,
  Calendar,
  Share2,
  Check,
  Play,
  ExternalLink,
  X,
  Tv,
  Newspaper,
} from 'lucide-react';
import { TeamBadge } from './TeamBadge';
import sacVsSfImg from '../assets/images/NBA 2K26 2026-09-30 01-31-31.png';
import sdsVsFreGray3PtImg from '../assets/images/NBA 2K26 2026-10-16 14-45-57.png';
import sjVsCalSloanVsRodmanImg from '../assets/images/NBA 2K26 2026-10-16 16-48-01-1.png';
import sjVsAnaCoverImg from '../assets/images/NBA 2K26 for Xbox Series X_S-2026_10_23-05_01_07.png';
import sdsVsCalNov19Img from '../assets/images/NBA 2K26 2026-11-02 23-29-23.png';
import gsVsLbNov21Img from '../assets/images/NBA 2K26 for Xbox Series X_S-2026_11_11-07_30_42.png';
import oaklandVsSfNov22Img from '../assets/images/NBA 2K26 for Xbox Series X_S-2026_11_16-03_08_50.png';
import laVsSacNov22Img from '../assets/images/NBA 2K26 for Xbox Series X_S-2026_11_16-02_12_56.png';
import ajHintonVsVipersImg from '../assets/images/AJHintonVsVipers.png';
import jackMcMichaelJrVsAnaheimImg from '../assets/images/JackMcMichaelJrVSanaheim.png';
import pognottiVsFresnoImg from '../assets/images/PognottiVSfresno.png';

interface FeaturedGameStoriesProps {
  onNavigateToNews: (articleId: string) => void;
  onSelectTeam?: (teamId: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

interface GameStory {
  id: string;
  articleId: string;
  badgeTag: string;
  badgeColor: string;
  title: string;
  subtitle: string;
  youtubeUrl?: string;
  youtubeEmbedUrl?: string;
  date: string;
  image: string;
  imageCaption: string;
  winner: {
    id: string;
    name: string;
    city: string;
    nickname: string;
    score: number;
    record: string;
    isHome: boolean;
  };
  loser: {
    id: string;
    name: string;
    city: string;
    nickname: string;
    score: number;
    record: string;
    isHome: boolean;
  };
  quarterScores: { period: string; team1: number; team2: number }[];
  starPlayer: {
    name: string;
    team: string;
    statline: string;
    highlight: string;
  };
  keyStats: { label: string; value: string; desc: string }[];
  quote: { speaker: string; text: string; role: string };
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

const FEATURED_STORIES: GameStory[] = [
  {
    id: 's4-g36-strykers-vs-vipers',
    articleId: 's4-g36-strykers-stay-unbeaten-vipers-hinton',
    badgeTag: '★ S4 REGULAR SEASON • NOV 26 COVER STORY',
    badgeColor: 'border-amber-500/60 bg-amber-500/20 text-amber-300',
    title: 'Strykers Stay Perfect at 7-0 as Hinton’s 5 Threes & Ball Security Top Vipers 79-69',
    subtitle:
      'A.J. Hinton posts 19 points (5-11 3PT), 7 rebounds, 5 assists, and 2 blocks while Ray Gamble adds 16 points and 6 assists as San Diego commits just 3 turnovers in a wire-to-wire home win.',
    date: 'Nov 26 • Season 4 Regular Season',
    youtubeUrl: 'https://www.youtube.com/watch?v=bsyaMcrToY4',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/bsyaMcrToY4?si=uHHfC2-x6C-sEOjh',
    image: ajHintonVsVipersImg,
    imageCaption:
      'San Diego Strykers guard A.J. Hinton (#21) rises from beyond the arc against Long Beach on his way to 19 points, 7 rebounds, 5 assists, and 2 blocks as San Diego improves to 7-0.',
    secondaryImage: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-09_31_14_db4518af.png',
    secondaryImageCaption:
      'Ray Gamble (#84) fires over Sean McMahon (#81) during his 16-point, 6-assist night (4-8 3PT).',
    winner: {
      id: 'san-diego-strykers',
      name: 'San Diego Strykers',
      city: 'San Diego',
      nickname: 'Strykers',
      score: 79,
      record: '7-0 (1st)',
      isHome: true,
    },
    loser: {
      id: 'long-beach-vipers',
      name: 'Long Beach Vipers',
      city: 'Long Beach',
      nickname: 'Vipers',
      score: 69,
      record: '0-4 (11th)',
      isHome: false,
    },
    quarterScores: [
      { period: 'Q1', team1: 25, team2: 14 },
      { period: 'Q2', team1: 22, team2: 18 },
      { period: 'Q3', team1: 14, team2: 19 },
      { period: 'Q4', team1: 18, team2: 18 },
    ],
    starPlayer: {
      name: 'A.J. Hinton',
      team: 'San Diego Strykers',
      statline: '19 PTS (5-11 3PT) • 7 REB • 5 AST • 2 BLK • 0 TO',
      highlight:
        'Anchored a crisp 24-assist, 3-turnover offense with 5 three-pointers and two-way rim protection to keep San Diego spotless at 7-0.',
    },
    keyStats: [
      { label: 'A.J. Hinton (SDS)', value: '19 PTS, 5-11 3PT', desc: '7 REB, 5 AST, 2 BLK, 0 TO as POTG' },
      { label: 'Ray Gamble (SDS)', value: '16 PTS, 6 AST', desc: '4-8 3PT while leading San Diego’s 24-assist attack' },
      { label: '3PT & Ball Security', value: '11-28 3PT • 3 TO', desc: 'Strykers outshot Vipers (2-16 3PT) and never trailed' },
      { label: 'Grok Wilkens (LB)', value: '17 PTS, 7 REB', desc: 'Paced Vipers alongside Dunleavy (14) and 21-26 FT' },
    ],
    quote: {
      speaker: 'A.J. Hinton',
      role: 'Guard • San Diego Strykers (7-0 Record)',
      text: 'Twenty-four assists and only three turnovers—that is winning basketball. When Ray, DeAnte, and Ben are spacing the floor and knocking down open shots, it makes our offense nearly impossible to guard.',
    },
  },
  {
    id: 's4-g34-dynamics-vs-admirals',
    articleId: 's4-g34-dynamics-blow-out-admirals-mcmichael',
    badgeTag: '★ S4 REGULAR SEASON • NOV 26 COVER STORY',
    badgeColor: 'border-blue-500/60 bg-blue-500/20 text-blue-300',
    title: 'McMichael Jr. Torches Admirals with 6 Threes as Dynamics Cruise 70-43 for 4th Straight Win',
    subtitle:
      'Jack McMichael Jr. pours in 25 points (6-13 3PT) and 5 assists, Mo Alexander scores 15 on 7-of-8 shooting, and Los Angeles holds every Anaheim player under double figures to move to 7-2.',
    date: 'Nov 26 • Season 4 Regular Season',
    youtubeUrl: 'https://www.youtube.com/watch?v=GV5wifEcABw',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/GV5wifEcABw?si=nUNQGiMqel-uIWm0',
    image: jackMcMichaelJrVsAnaheimImg,
    imageCaption:
      'Los Angeles Dynamics star Jack McMichael Jr. (#14) pours in 25 points (6-13 3PT) and 5 assists to lead the Dynamics to a commanding 70-43 road victory over Anaheim.',
    secondaryImage: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-19_29_04_f5168e34.png',
    secondaryImageCaption:
      'Halftime Report: Los Angeles built a 40-22 halftime command behind 52% shooting and 14 first-half points from McMichael Jr.',
    winner: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      city: 'Los Angeles',
      nickname: 'Dynamics',
      score: 70,
      record: '7-2 (3rd)',
      isHome: false,
    },
    loser: {
      id: 'anaheim-admirals',
      name: 'Anaheim Admirals',
      city: 'Anaheim',
      nickname: 'Admirals',
      score: 43,
      record: '1-4 (10th)',
      isHome: true,
    },
    quarterScores: [
      { period: 'Q1', team1: 25, team2: 13 },
      { period: 'Q2', team1: 15, team2: 9 },
      { period: '2H', team1: 30, team2: 21 },
    ],
    starPlayer: {
      name: 'Jack McMichael Jr. & Mo Alexander',
      team: 'Los Angeles Dynamics',
      statline: 'McMichael Jr.: 25 PTS, 6-13 3PT, 5 AST • Alexander: 15 PTS (7-8 FG), 8 REB',
      highlight:
        'Ignited a 25-13 first-quarter blitz (6-9 3PT, 0 TO) and led LA to a 40-22 halftime cushion en route to a 4th consecutive victory.',
    },
    keyStats: [
      { label: 'Jack McMichael Jr. (LA)', value: '25 PTS, 6-13 3PT', desc: 'Added 5 assists in 20 minutes as Player of the Game' },
      { label: 'Mo Alexander (LA)', value: '15 PTS, 8 REB', desc: 'Ultra-efficient 7-8 FG (1-1 3PT) with 0 turnovers' },
      { label: 'First Quarter Blitz', value: '25 - 13 LA', desc: 'Dynamics opened 6-of-9 from deep with 0 turnovers' },
      { label: 'Reggie Forte (LA)', value: '4 STL, 2 BLK', desc: 'Anchored lockdown defense holding Anaheim to 43 points' },
    ],
    quote: {
      speaker: 'Jack McMichael Jr.',
      role: 'Guard • Los Angeles Dynamics (25 PTS, 6-13 3PT)',
      text: 'Coming out 6-for-9 from three with zero turnovers in the first quarter broke the game open. Mo was automatic at 7-for-8 inside, and our defense completely took away their rhythm.',
    },
  },
  {
    id: 's4-g35-stallions-vs-mad-dogs',
    articleId: 's4-g35-stallions-rally-past-mad-dogs-pognotti-21-reb-record',
    badgeTag: '★ ALL-TIME RECORD • NOV 26 COVER STORY',
    badgeColor: 'border-purple-500/60 bg-purple-500/20 text-purple-300',
    title: 'Adrian Pognotti Shatters CCH Rebounding Record with 21 Boards (26 PTS) as Stallions Rally Past Mad Dogs 53-46',
    subtitle:
      'Adrian Pognotti erupts for 26 points (11-17 FG, 2-2 3PT) and a league-record 21 rebounds as Sacramento outscores Fresno 33-19 in the second half (22-2 in the paint) for its first home win.',
    date: 'Nov 26 • Season 4 Regular Season',
    youtubeUrl: 'https://www.youtube.com/watch?v=tpFwKlWrOwg',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/tpFwKlWrOwg?si=Oi7F6ayJ1ubSkWy7',
    image: pognottiVsFresnoImg,
    imageCaption:
      'Sacramento Stallions center Adrian Pognotti (#44) dominates Fresno for 26 points and an all-time CCH single-game record 21 rebounds in a 53-46 home comeback.',
    secondaryImage: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-20_58_58_24a13165.png',
    secondaryImageCaption:
      'Stallions Box Score: Pognotti’s historic 26 PTS & 21 REB led a 33-19 second-half comeback alongside Gemini Jackson (11 PTS, 8 AST) and Isaac Livingston (10 PTS).',
    winner: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      city: 'Sacramento',
      nickname: 'Stallions',
      score: 53,
      record: '2-6 (9th)',
      isHome: true,
    },
    loser: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      city: 'Fresno',
      nickname: 'Mad Dogs',
      score: 46,
      record: '4-3 (5th)',
      isHome: false,
    },
    quarterScores: [
      { period: 'Q1', team1: 16, team2: 13 },
      { period: 'Q2', team1: 4, team2: 14 },
      { period: 'Q3', team1: 19, team2: 11 },
      { period: 'Q4', team1: 14, team2: 8 },
    ],
    starPlayer: {
      name: 'Adrian Pognotti',
      team: 'Sacramento Stallions',
      statline: '26 PTS (11-17 FG, 2-2 3PT) • 21 REB (ALL-TIME CCH RECORD) • 1 STL',
      highlight:
        'Shattered Cameron Barkley’s five-day-old single-game rebounding record (18) with 21 boards and powered Sacramento’s 33-19 second-half comeback.',
    },
    keyStats: [
      { label: 'Adrian Pognotti (SAC)', value: '26 PTS, 21 REB', desc: 'New all-time CCH single-game rebounding record (11-17 FG)' },
      { label: '2nd Half Rally', value: '33 - 19 SAC', desc: 'Stallions shot 62% FG and owned paint 22-2 after break' },
      { label: 'Gemini Jackson (SAC)', value: '11 PTS, 8 AST', desc: '5-7 FG orchestrating 19 team assists' },
      { label: 'Luke Davidson (FRE)', value: '19 PTS, 3-4 3PT', desc: '8-13 FG while Boomer was clamped to 1-11 FG' },
    ],
    quote: {
      speaker: 'Adrian Pognotti',
      role: 'Center • Sacramento Stallions (All-Time Record 21 REB)',
      text: 'After scoring four points in the second quarter, we challenged each other in the locker room to own the glass and attack the rim. Twenty-one rebounds is a team effort.',
    },
  },
  {
    id: 's4-g32-renegades-vs-knights',
    articleId: 's4-g32-renegades-steamroll-knights-reece',
    badgeTag: '★ S4 REGULAR SEASON • NOV 22',
    badgeColor: 'border-amber-500/60 bg-amber-500/20 text-amber-300',
    title: 'Renegades Stay Perfect at 7-0, Steamroll Knights 76-51 Behind Alonzo Reece’s 21 Points',
    subtitle:
      'Alonzo Reece leads all scorers with 21 points (4-6 3PT) as the Oakland Renegades put on a passing clinic with 26 assists to overwhelm the winless San Francisco Knights.',
    date: 'Nov 22 • Season 4 Regular Season',
    youtubeUrl: 'https://www.youtube.com/watch?v=6XsM3vQ8sjU',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/6XsM3vQ8sjU?si=js5WgQDu_gL65ZRq',
    image: oaklandVsSfNov22Img,
    imageCaption:
      'Oakland Renegades guard Alonzo Reece (#22) orchestrates the offense on his way to a game-high 21 points (4-6 3PT) in the Renegades’ dominant 76-51 road victory over the San Francisco Knights to improve to 7-0.',
    winner: {
      id: 'oakland-renegades',
      name: 'Oakland Renegades',
      city: 'Oakland',
      nickname: 'Renegades',
      score: 76,
      record: '7-0 (1st)',
      isHome: false,
    },
    loser: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      city: 'San Francisco',
      nickname: 'Knights',
      score: 51,
      record: '0-8 (12th)',
      isHome: true,
    },
    quarterScores: [
      { period: 'Q1', team1: 18, team2: 12 },
      { period: 'Q2', team1: 16, team2: 13 },
      { period: 'Q3', team1: 18, team2: 14 },
      { period: 'Q4', team1: 24, team2: 12 },
    ],
    starPlayer: {
      name: 'Alonzo Reece',
      team: 'Oakland Renegades',
      statline: '21 PTS (4-6 3PT) • Game-High Scorer',
      highlight:
        'Led all scorers with 21 points on efficient shooting, anchoring a 26-assist team performance as Oakland improved to 7-0.',
    },
    keyStats: [
      { label: 'Alonzo Reece (OAK)', value: '21 PTS, 4-6 3PT', desc: 'Game-high scorer leading undefeated Renegades' },
      { label: 'Team Passing', value: '26 AST vs 15 SF', desc: 'Brilliant ball movement and 51% team FG shooting' },
      { label: 'Fourth Quarter Surge', value: '24 - 12 OAK', desc: 'Renegades put the game completely out of reach late' },
      { label: 'Erik Higgins (SF)', value: '15 PTS, 5 REB', desc: 'Lone bright spot for Knights with 5-10 FG and 2 BLK' },
    ],
    quote: {
      speaker: 'Alonzo Reece',
      role: 'Guard • Oakland Renegades (7-0 Record)',
      text: 'Moving the ball is what our offense is built on. When we rack up 26 assists and get stops on the defensive end, everyone gets involved.',
    },
  },
  {
    id: 's4-g33-dynamics-vs-stallions',
    articleId: 's4-g33-dynamics-rout-stallions-mcmichael',
    badgeTag: '★ S4 REGULAR SEASON • NOV 22',
    badgeColor: 'border-blue-500/60 bg-blue-500/20 text-blue-300',
    title: 'Jack McMichael Jr. Erupts for 29 Points as Dynamics Rout Stallions 66-44',
    subtitle:
      'Jack McMichael Jr. drops a masterclass with 29 points (7-9 3PT) and Mo Alexander records a 14-point, 15-rebound double-double as the Los Angeles Dynamics improve to 6-2.',
    date: 'Nov 22 • Season 4 Regular Season',
    youtubeUrl: 'https://www.youtube.com/watch?v=RHWbArNkbvg',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/RHWbArNkbvg?si=nn35NoH_4DP_ytSS',
    image: laVsSacNov22Img,
    imageCaption:
      'Los Angeles Dynamics star guard Jack McMichael Jr. (#14) fires from downtown during his blistering 29-point performance (7-9 3PT) in the Dynamics’ dominant 66-44 victory over the Sacramento Stallions.',
    winner: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      city: 'Los Angeles',
      nickname: 'Dynamics',
      score: 66,
      record: '6-2 (3rd)',
      isHome: true,
    },
    loser: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      city: 'Sacramento',
      nickname: 'Stallions',
      score: 44,
      record: '1-6 (10th)',
      isHome: false,
    },
    quarterScores: [
      { period: 'Q1', team1: 15, team2: 10 },
      { period: 'Q2', team1: 18, team2: 11 },
      { period: 'Q3', team1: 19, team2: 12 },
      { period: 'Q4', team1: 14, team2: 11 },
    ],
    starPlayer: {
      name: 'Jack McMichael Jr. & Mo Alexander',
      team: 'Los Angeles Dynamics',
      statline: 'McMichael Jr.: 29 PTS, 7-9 3PT • Alexander: 14 PTS, 15 REB, 5 AST, 3 STL, 2 BLK',
      highlight:
        'McMichael Jr. scorched the nets with 7-of-9 from deep for 29 points while Mo Alexander dominated with a 14-point, 15-rebound double-double.',
    },
    keyStats: [
      { label: 'Jack McMichael Jr. (LA)', value: '29 PTS, 7-9 3PT', desc: '10-16 FG shooting masterclass from guard' },
      { label: 'Mo Alexander (LA)', value: '14 PTS, 15 REB', desc: 'Monster double-double with 5 AST, 3 STL, 2 BLK' },
      { label: 'Three-Point Shooting', value: '56% - 10% LA', desc: 'Dynamics shot 9/16 3PT while holding SAC to 2/20' },
      { label: 'Adrian Pognotti (SAC)', value: '14 PTS, 7 REB', desc: 'Led Stallions with 4 steals and a block' },
    ],
    quote: {
      speaker: 'Jack McMichael Jr.',
      role: 'Guard • Los Angeles Dynamics (29 PTS, 7-9 3PT)',
      text: 'My teammates found me in rhythm all night. When Mo is controlling the glass like that and giving us second-chance opportunities, it opens up everything on the perimeter.',
    },
  },
  {
    id: 's4-strykers-unbeaten-leaders-roster-update',
    articleId: 's4-strykers-unbeaten-leaders-roster-update',
    badgeTag: '★ S4 REGULAR SEASON • NOV 19',
    badgeColor: 'border-orange-500/60 bg-orange-500/20 text-orange-300',
    title: 'Season 4 Update: Strykers Remain Unbeaten, League Leaders Emerge, and Roster Shakeups',
    subtitle:
      'The San Diego Strykers stay perfect at 6-0 behind suffocating perimeter defense in a 65-52 win over California, while Season 4 leaderboards take shape and front offices execute key signings and waivers.',
    date: 'Nov 19 • Season 4 Regular Season',
    youtubeUrl: 'https://www.youtube.com/watch?v=vrU2u0OIIVk',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/vrU2u0OIIVk?si=CIOzrVVNHG-v4g4c',
    image: sdsVsCalNov19Img,
    imageCaption:
      'San Diego Strykers battle the California Reds in a marquee Nov 19 matchup. San Diego locked down the perimeter to hand California a 65-52 defeat and remain undefeated at 6-0.',
    winner: {
      id: 'san-diego-strykers',
      name: 'San Diego Strykers',
      city: 'San Diego',
      nickname: 'Strykers',
      score: 65,
      record: '6-0 (1st)',
      isHome: false,
    },
    loser: {
      id: 'california-reds',
      name: 'California Reds',
      city: 'California',
      nickname: 'Reds',
      score: 52,
      record: '5-4 (6th)',
      isHome: true,
    },
    quarterScores: [
      { period: 'Q1', team1: 19, team2: 14 },
      { period: 'Q2', team1: 11, team2: 15 },
      { period: 'Q3', team1: 18, team2: 12 },
      { period: 'Q4', team1: 17, team2: 11 },
    ],
    starPlayer: {
      name: 'DeAnte Gray',
      team: 'San Diego Strykers',
      statline: '16 PTS (7-12 FG) • 6 REB • 3 AST • 1 STL • 1 BLK',
      highlight:
        'Paced the undefeated Strykers in scoring with 16 points and 6 rebounds, while helping hold the Reds to 1-of-11 (9%) from deep to improve to 6-0.',
    },
    keyStats: [
      { label: 'DeAnte Gray', value: '16 PTS, 6 REB', desc: '7-12 FG, 3 AST, 1 STL, 1 BLK in 24 MIN' },
      { label: '3-Point Defense', value: '1/11 (9%) CAL', desc: 'Strykers perimeter defense completely silenced the Reds from deep' },
      { label: 'A.J. Hinton All-Around', value: '13 PTS, 7 REB, 3 STL', desc: '5-12 FG, 3 AST, 1 BLK in 22 MIN' },
      { label: 'J. Gordon Bench Spark', value: '19 PTS (7-13 FG)', desc: 'Game-high scorer in just 13 minutes off California bench' },
    ],
    quote: {
      speaker: 'Adam Saunders',
      role: 'Head Coach • San Diego Strykers',
      text: 'Holding an explosive team like the Reds to 1-of-11 from beyond the arc takes supreme focus. Our defensive discipline in the second half was championship caliber.',
    },
  },
  {
    id: 's4-g30-tigersharks-vs-admirals',
    articleId: 's4-g30-tigersharks-dominate-paint-admirals-sloan',
    badgeTag: '★ S4 REGULAR SEASON • GAME RECAP',
    badgeColor: 'border-teal-500/60 bg-teal-500/20 text-teal-300',
    title: 'San Jose Tigersharks Dominate the Paint to Secure 57-48 Road Win Over Anaheim Admirals',
    subtitle:
      'Al Sloan posts a massive 18-point, 11-rebound double-double on 9-of-10 shooting as San Jose outscores Anaheim 36-16 in the paint to capture its first win of Season 4.',
    date: 'Nov 19 • Season 4 Regular Season',
    youtubeUrl: 'https://www.youtube.com/watch?v=5tieOrMUva0',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/5tieOrMUva0?si=XLVibwdPil406ldp',
    image: sjVsAnaCoverImg,
    imageCaption:
      'Tigersharks center Al Sloan (#1) controls the interior at Honda Center, posting a monster 18-point, 11-rebound double-double (9-10 FG) in San Jose’s 57-48 road victory over Anaheim.',
    winner: {
      id: 'san-jose-tigersharks',
      name: 'San Jose Tigersharks',
      city: 'San Jose',
      nickname: 'Tigersharks',
      score: 57,
      record: '1-3 (9th)',
      isHome: false,
    },
    loser: {
      id: 'anaheim-admirals',
      name: 'Anaheim Admirals',
      city: 'Anaheim',
      nickname: 'Admirals',
      score: 48,
      record: '1-3 (11th)',
      isHome: true,
    },
    quarterScores: [
      { period: 'Q1', team1: 19, team2: 8 },
      { period: 'Q2', team1: 9, team2: 10 },
      { period: 'Q3', team1: 15, team2: 14 },
      { period: 'Q4', team1: 14, team2: 16 },
    ],
    starPlayer: {
      name: 'Al Sloan',
      team: 'San Jose Tigersharks',
      statline: '18 PTS (9-10 FG, 90%) • 11 REB • 2 BLK • Double-Double',
      highlight:
        'Named Player of the Game after shooting a blistering 9-of-10 inside with 11 boards to completely overpower the Admirals defense.',
    },
    keyStats: [
      { label: 'Al Sloan (POTG)', value: '18 PTS, 11 REB', desc: '9-10 FG (90%), 2 BLK in dominant double-double' },
      { label: 'Points in Paint', value: '36 - 16 SJ', desc: 'Tigersharks outscored Admirals by 20 inside (+20)' },
      { label: 'First Quarter Blitz', value: '19 - 8 SJ', desc: 'San Jose surged out to an immediate 11-point lead' },
      { label: 'Field Goal %', value: '49% - 36% SJ', desc: 'Tigersharks shot 24/49 FG while holding ANA to 18/50' },
    ],
    quote: {
      speaker: 'Al Sloan',
      role: 'Center • San Jose Tigersharks (Player of the Game)',
      text: 'We knew we had the physical edge inside and coach wanted us to exploit it right from the opening tip. Donald Hardy and Malique Pierce delivered incredible passes and created open looks for me in the paint. Getting our first win on the road moves us to 1-3 and gives us great momentum.',
    },
  },
  {
    id: 's4-g29-strykers-vs-maddogs',
    articleId: 's4-g29-strykers-rout-mad-dogs-gray',
    badgeTag: '★ S4 REGULAR SEASON • NOV 17',
    badgeColor: 'border-orange-500/60 bg-orange-500/20 text-orange-300',
    title: 'Strykers Overpower Mad Dogs 70-50 Behind DeAnte Gray’s 20-Point Shooting Masterclass',
    subtitle:
      'DeAnte Gray explodes for 20 points on 7-of-9 shooting (3-of-3 from deep) as undefeated San Diego pulls away with a 25-10 third quarter to improve to 5-0.',
    date: 'Nov 17 • Season 4 Regular Season',
    youtubeUrl: 'https://www.youtube.com/watch?v=B6u5ml79Kno',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/B6u5ml79Kno?si=pzOt10Ck60yk7MZj',
    image: sdsVsFreGray3PtImg,
    imageCaption:
      'Player of the Game DeAnte Gray (#84) rises up from downtown right over Lloyd Boomer (#39). Gray went a perfect 3-of-3 from deep for 20 points to lead the unbeaten Strykers (5-0) to a dominant 70-50 victory over Fresno.',
    winner: {
      id: 'san-diego-strykers',
      name: 'San Diego Strykers',
      city: 'San Diego',
      nickname: 'Strykers',
      score: 70,
      record: '5-0 (1st)',
      isHome: true,
    },
    loser: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      city: 'Fresno',
      nickname: 'Mad Dogs',
      score: 50,
      record: '4-2 (3rd)',
      isHome: false,
    },
    quarterScores: [
      { period: 'Q1', team1: 18, team2: 13 },
      { period: 'Q2', team1: 17, team2: 8 },
      { period: 'Q3', team1: 25, team2: 10 },
      { period: 'Q4', team1: 10, team2: 19 },
    ],
    starPlayer: {
      name: 'DeAnte Gray',
      team: 'San Diego Strykers',
      statline: '20 PTS (7-9 FG, 3-3 3PT, 3-4 FT) • 6 REB • 1 AST',
      highlight: 'Named Player of the Game after shooting a scorching 78% FG and 100% 3PT in just 19 minutes to blow open a 31-point lead.',
    },
    keyStats: [
      { label: 'DeAnte Gray (POTG)', value: '20 PTS, 6 REB', desc: '7-9 FG, 3-3 3PT, 3-4 FT in just 19 MIN' },
      { label: 'Third Quarter Blitz', value: '25 - 10 SD', desc: 'Strykers blew the game open after halftime' },
      { label: 'Points in Paint', value: '40 - 28 SD', desc: 'San Diego dominated interior scoring (+12)' },
      { label: 'Shooting Efficiency', value: '56% FG / 43% 3PT', desc: 'Strykers shot 28/50 FG and 6/14 from three' },
    ],
    quote: {
      speaker: 'Adam Saunders',
      role: 'Head Coach • San Diego Strykers (5-0 Record)',
      text: 'That 25-10 third quarter was the exact brand of basketball we talk about every day in practice. We shot 56% from the floor, shared the ball for 21 assists, and put 40 points in the paint. DeAnte was phenomenal tonight.',
    },
  },
  {
    id: 's4-g28-reds-vs-tigersharks',
    articleId: 's4-g28-reds-edge-tigersharks-marai',
    badgeTag: '★ S4 REGULAR SEASON • NOV 17',
    badgeColor: 'border-red-500/60 bg-red-500/20 text-red-300',
    title: 'Reds Hold Off Tigersharks 60-58 in Thriller Behind Marai and Clutch Fourth-Quarter Rally',
    subtitle:
      'Andor Marai posts 18 points, 7 rebounds, and 3 steals with zero turnovers, while Shawn Roberts orchestrates 15 points and 6 assists as California overcomes an 11-point deficit.',
    date: 'Nov 17 • Season 4 Regular Season',
    youtubeUrl: 'https://www.youtube.com/watch?v=Ck5v-GZXTGs',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/Ck5v-GZXTGs?si=wa9BAUT5llsBvg1E',
    image: sjVsCalSloanVsRodmanImg,
    imageCaption:
      'San Jose Tigersharks star Austin Sloan (#1) rises high for a contested mid-range jumper against California Reds forward Donald Rodman (#2). Sloan tallied 15 points, 3 steals, and 4 blocks, but California rallied for a 60-58 win.',
    winner: {
      id: 'california-reds',
      name: 'California Reds',
      city: 'California',
      nickname: 'Reds',
      score: 60,
      record: '5-4 (6th)',
      isHome: true,
    },
    loser: {
      id: 'san-jose-tigersharks',
      name: 'San Jose Tigersharks',
      city: 'San Jose',
      nickname: 'Tigersharks',
      score: 58,
      record: '0-3 (9th)',
      isHome: false,
    },
    quarterScores: [
      { period: 'Q1', team1: 14, team2: 8 },
      { period: 'Q2', team1: 15, team2: 18 },
      { period: 'Q3', team1: 12, team2: 19 },
      { period: 'Q4', team1: 19, team2: 13 },
    ],
    starPlayer: {
      name: 'Andor Marai',
      team: 'California Reds',
      statline: '18 PTS (9-14 FG, 64%) • 7 REB • 3 STL • 0 TO',
      highlight: 'Named Player of the Game after shooting 9-of-14 inside with 7 boards, 3 steals, and zero turnovers in 20 minutes.',
    },
    keyStats: [
      { label: 'Andor Marai (POTG)', value: '18 PTS, 7 REB', desc: '9-14 FG (64%), 3 STL, 1 BLK, 0 turnovers in 21 MIN' },
      { label: 'Shawn Roberts', value: '15 PTS, 6 AST', desc: '4-13 FG, 6-7 FT down the stretch, 2 STL in 25 MIN' },
      { label: 'Gooden & Sloan (SJ)', value: '15 PTS Each', desc: 'Gooden (5-8 FG) & Sloan (8 REB, 4 BLK, 6-8 FG)' },
      { label: 'Fourth Quarter Comeback', value: '19 - 13 CAL', desc: 'Reds rallied from an 11-point deficit (36-30 Paint)' },
    ],
    quote: {
      speaker: 'William Walker',
      role: 'Head Coach • California Reds (5-4 Record)',
      text: 'That was gut-check time for our team. San Jose played phenomenal defense and Austin Sloan made everything tough around the rim, but our guys responded with a 19-13 fourth quarter. Andor was flawless with zero turnovers, and our free-throw shooting at 79% came through when we needed it most.',
    },
  },
  {
    id: 's4-g27-stallions-vs-knights',
    articleId: 's4-g27-stallions-edge-knights-pognotti',
    badgeTag: '★ S4 REGULAR SEASON • NOV 15',
    badgeColor: 'border-purple-500/60 bg-purple-500/20 text-purple-300',
    title: 'Stallions Ride Dominant Paint Performance to 58-51 Road Win Over Knights',
    subtitle:
      'Adrian Pognotti pours in 23 points and 9 rebounds while Frank Hackett tallies 13 points and 4 blocks as Sacramento captures its first win of Season 4.',
    date: 'Nov 15 • Season 4 Regular Season',
    youtubeUrl: 'https://www.youtube.com/watch?v=qXQbLWK53t0',
    youtubeEmbedUrl: 'https://www.youtube.com/embed/qXQbLWK53t0?si=FmOerr3REDQ2JTcu',
    image: sacVsSfImg,
    imageCaption:
      'Stallions center Adrian Pognotti was a force in the paint, finishing with a game-high 23 points and 9 rebounds (10-17 FG) as Sacramento notched its first win of Season 4, 58-51 at San Francisco.',
    winner: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      city: 'Sacramento',
      nickname: 'Stallions',
      score: 58,
      record: '1-3 (10th)',
      isHome: false,
    },
    loser: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      city: 'San Francisco',
      nickname: 'Knights',
      score: 51,
      record: '0-6 (12th)',
      isHome: true,
    },
    quarterScores: [
      { period: 'Q1', team1: 8, team2: 13 },
      { period: 'Q2', team1: 15, team2: 9 },
      { period: 'Q3', team1: 17, team2: 10 },
      { period: 'Q4', team1: 18, team2: 19 },
    ],
    starPlayer: {
      name: 'Adrian Pognotti',
      team: 'Sacramento Stallions',
      statline: '23 PTS (10-17 FG, 1-4 3PT, 2-2 FT) • 9 REB • 2 STL',
      highlight: 'Named Player of the Game after dominating the interior with 23 points, 9 boards, and zero turnovers in 27 minutes.',
    },
    keyStats: [
      { label: 'Adrian Pognotti (POTG)', value: '23 PTS, 9 REB', desc: 'Game-high 23 PTS on 10-17 FG with 2 steals' },
      { label: 'Points in Paint', value: '32 - 22 SAC', desc: 'Stallions dominated inside with 32 paint points (+10)' },
      { label: 'Points off Turnovers', value: '17 - 4 SAC', desc: 'Sacramento forced 12 TOs while committing only 7' },
      { label: 'Frank Hackett', value: '13 PTS, 4 BLK', desc: '6-of-7 FG shooting, 6 REB, and 2 steals' },
    ],
    quote: {
      speaker: 'Shawn Roberts',
      role: 'Head Coach • Sacramento Stallions (1st Season 4 Win)',
      text: 'Our interior play was the difference tonight. Scoring 32 points in the paint, committing only 7 turnovers, and outscoring them 17-4 off turnovers is how we want Stallions basketball to look. Adrian Pognotti anchored us all night.',
    },
  },
];

export const FeaturedGameStories: React.FC<FeaturedGameStoriesProps> = ({
  onNavigateToNews,
  onSelectTeam,
  onNavigateToTab,
}) => {
  const [activeVideoStoryId, setActiveVideoStoryId] = useState<string | null>(null);
  const [selectedStoryFilter, setSelectedStoryFilter] = useState<'cover' | 'all' | string>('cover');

  const displayedStories =
    selectedStoryFilter === 'cover' || selectedStoryFilter === 'nov17'
      ? FEATURED_STORIES.slice(0, 3)
      : selectedStoryFilter === 'all'
      ? FEATURED_STORIES
      : FEATURED_STORIES.filter((s) => s.id === selectedStoryFilter);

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
              Featured Cover Stories
            </h2>
            <span className="text-xs font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full border border-amber-500/30 flex items-center gap-1.5">
              <Sparkles size={11} className="text-amber-400" />
              NOV 26 SLATE • SEASON 4
            </span>
          </div>
        </div>

        {/* Quick Game Switcher and Nav Links */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 gap-1">
            <button
              onClick={() => setSelectedStoryFilter('cover')}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedStoryFilter === 'cover' || selectedStoryFilter === 'nov17'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Nov 26 Games (3)
            </button>
            <button
              onClick={() => setSelectedStoryFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-all cursor-pointer ${
                selectedStoryFilter === 'all'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All Recaps & Archives ({FEATURED_STORIES.length})
            </button>
          </div>

          <button
            onClick={() => onNavigateToTab && onNavigateToTab('news')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Newspaper size={13} className="text-amber-400" />
            <span>All News & Recaps</span>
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

      {/* Featured Game Story Presentation */}
      <div className={displayedStories.length === 1 ? "max-w-4xl mx-auto w-full" : "grid grid-cols-1 lg:grid-cols-2 gap-6"}>
        {displayedStories.map((story, storyIdx) => {
          const isLead = story.id === FEATURED_STORIES[0].id;
          const spanFull = displayedStories.length === 3 && storyIdx === 0;
          const embedBase = getYouTubeEmbedSrc(story.youtubeUrl, story.youtubeEmbedUrl);
          const autoplayEmbedSrc = embedBase
            ? `${embedBase}${embedBase.includes('?') ? '&' : '?'}autoplay=1`
            : '';
          return (
            <article
              key={story.id}
              className={`bg-slate-900/95 border rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-between transition-all duration-200 group ${
                spanFull ? 'lg:col-span-2' : ''
              } ${
                isLead
                  ? 'border-amber-500/50 shadow-amber-500/5 ring-1 ring-amber-500/30'
                  : 'border-slate-800 hover:border-amber-500/40'
              }`}
            >
              {/* Top Banner: Embedded Video Player or Photo with Play Button */}
              {activeVideoStoryId === story.id && (story.youtubeEmbedUrl || story.youtubeUrl) ? (
                <div className={`relative aspect-video w-full overflow-hidden bg-slate-950 border-b border-slate-800 ${spanFull ? 'lg:max-h-[480px]' : ''}`}>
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
              ) : (
                <div className={`relative aspect-video w-full overflow-hidden bg-slate-950 ${spanFull ? 'lg:max-h-[480px]' : ''}`}>
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

                  {/* YouTube Video Play Button Overlay */}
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

                  {/* Badge Tag */}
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

                {/* Scoreboard Overlay on the bottom of the image */}
                <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 bg-slate-950/95 backdrop-blur-md border border-slate-800/90 rounded-2xl p-3 shadow-xl">
                  <div className="grid grid-cols-2 items-center divide-x divide-slate-800 gap-2">
                    {/* Team 1 (Winner) */}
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

                    {/* Team 2 (Loser) */}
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

                  {/* Score bug star player indicator */}
                  {story.starPlayer && (
                    <div className="mt-2 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
                      <div className="flex items-center gap-1.5 text-amber-300 font-medium truncate">
                        <span className="text-amber-400">⭐️</span>
                        <span className="font-bold text-white">{story.starPlayer.name}</span>
                        <span className="text-slate-400 text-[10px]">
                          ({story.starPlayer.team.includes('San Diego') ? 'SD' : story.starPlayer.team})
                        </span>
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
            )}

              {/* Story Details & Content Body */}
              <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <h3
                    onClick={() => onNavigateToNews(story.articleId)}
                    className="text-lg sm:text-xl font-black text-white group-hover:text-amber-400 transition-colors cursor-pointer leading-snug"
                  >
                    {story.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {story.subtitle}
                  </p>

                  {/* Star Spotlight Pill */}
                  <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1.5">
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

                  {/* Coach / Player Quote */}
                  {story.quote && (
                    <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs italic text-slate-300">
                      <span className="font-mono text-[10px] uppercase font-bold text-amber-400 not-italic block mb-0.5">
                        {story.quote.speaker} ({story.quote.role}):
                      </span>
                      &ldquo;{story.quote.text}&rdquo;
                    </div>
                  )}

                  {/* Secondary Story Image (placed later in the article) */}
                  {story.secondaryImage && (
                    <div className="pt-2">
                      <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
                        <img
                          src={story.secondaryImage}
                          alt={story.secondaryImageCaption || story.title}
                          className="w-full max-h-56 object-cover object-center"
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
                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-end gap-2.5">
                  {story.youtubeUrl && (
                    <div className="flex items-center gap-1.5 w-full sm:w-auto">
                      <button
                        onClick={() => setActiveVideoStoryId(activeVideoStoryId === story.id ? null : story.id)}
                        className={`flex-1 sm:flex-initial px-4 py-2.5 rounded-xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer ${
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
                  <button
                    onClick={() => onNavigateToNews(story.articleId)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition-all cursor-pointer"
                  >
                    <span>Read Full Story</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
