import React, { useState } from 'react';
import {
  Trophy,
  Flame,
  Shield,
  Zap,
  ChevronRight,
  BookOpen,
  Sparkles,
  Award,
  Calendar,
  Activity,
  TrendingUp,
  BarChart3,
  ExternalLink,
  Tv
} from 'lucide-react';
import { TeamBadge } from './TeamBadge';
import sacVsSfImg from '../assets/images/NBA 2K26 2026-09-30 01-31-31.webp';
import laVsCalImg from '../assets/images/NBA 2K26 for Xbox Series X_S-2026_09_23-05_44_58.webp';
import aCreekVsSjImg from '../assets/images/ACreek_vs_SJs4.webp';
import aMaraiS4_1Img from '../assets/images/AMaraiS4_1.webp';
import boomerVsGsImg from '../assets/images/Boomer_vs_GS.webp';
import ktVsSfImg from '../assets/images/KTvsSF_S4.webp';
import hinton42vsCalImg from '../assets/images/Hinton42_s4vsCAL.webp';
import jDeanVsSacImg from '../assets/images/JDean_vs_SACs4.webp';
import maraiVsLbImg from '../assets/images/Marai_vs_LBs4.webp';
import jamarDean1Img from '../assets/images/JamarDean1.webp';
import sjAtFre1Img from '../assets/images/SJatFREs4_1.webp';
import carltonDaughertyImg from '../assets/images/S4 Draft/Carlton Daugherty.webp';
import boomerVsSacImg from '../assets/images/Boomer_VS_SAC1.webp';
import daughertyVsCalImg from '../assets/images/Daugherty_vs_CAL1.webp';
import deanVsSfImg from '../assets/images/DeanSFS1.webp';
import calVsOakImg from '../assets/images/CALvsOAKs1.webp';
import maraiVsSfImg from '../assets/images/Marai_vs_SFs4.webp';
import jDeanVsSdImg from '../assets/images/JDean_vs_SDs4.webp';
import sdReboundS4Img from '../assets/images/SD_Rebound_S4.webp';
import sdsVsFreGray3PtImg from '../assets/images/NBA 2K26 2026-10-16 14-45-57.webp';
import sjVsCalSloanVsRodmanImg from '../assets/images/NBA 2K26 2026-10-16 16-48-01-1.webp';
import sjVsAnaCoverImg from '../assets/images/NBA 2K26 for Xbox Series X_S-2026_10_23-05_01_07.webp';
import sdsVsCalNov19Img from '../assets/images/NBA 2K26 2026-11-02 23-29-23.webp';
import gsVsLbNov21Img from '../assets/images/NBA 2K26 for Xbox Series X_S-2026_11_11-07_30_42.webp';
import oaklandVsSfNov22Img from '../assets/images/NBA 2K26 for Xbox Series X_S-2026_11_16-03_08_50.webp';
import laVsSacNov22Img from '../assets/images/NBA 2K26 for Xbox Series X_S-2026_11_16-02_12_56.webp';
import ajHintonVsVipersImg from '../assets/images/AJHintonVsVipers.webp';
import jackMcMichaelJrVsAnaheimImg from '../assets/images/JackMcMichaelJrVSanaheim.webp';
import pognottiVsFresnoImg from '../assets/images/PognottiVSfresno.webp';
import hintonVsJmjS4Img from '../assets/images/Hinton_vs_JMJs4.webp';
import rjRush1Img from '../assets/images/RJRush1.webp';
import cDaughertyVsSdImg from '../assets/images/CDaugherty_vs_SD.webp';
import mcMillianLbVsLaImg from '../assets/images/McMillian_LB_vs_LA_s4.webp';
import burksSfVsFreImg from '../assets/images/Burks_SF_vs_FRE_s4.webp';

interface LatestGamesShowcaseProps {
  onNavigateToNews: (articleId: string) => void;
  onSelectTeam?: (teamId: string) => void;
  onNavigateToTab?: (tab: string) => void;
}

interface GameHighlight {
  id: string;
  articleId: string;
  date: string;
  headline: string;
  subheadline: string;
  narrative: string;
  winner: {
    id: string;
    name: string;
    score: number;
    record: string;
    isHome: boolean;
  };
  loser: {
    id: string;
    name: string;
    score: number;
    record: string;
    isHome: boolean;
  };
  quarters: { period: string; team1: number; team2: number }[];
  starPlayer: {
    name: string;
    number: string;
    team: string;
    position: string;
    statline: string;
    highlightPill: string;
    image: string;
  };
  keyStats: { label: string; value: string; desc: string }[];
  secondaryPerformers: { name: string; team: string; stat: string }[];
  badgeColor: string;
  tagIcon: 'flame' | 'shield' | 'zap' | 'sparkles';
  tagText: string;
  youtubeUrl?: string;
}

const HIGHLIGHT_GAMES: GameHighlight[] = [
  {
    id: 'game-60',
    articleId: 's4-g60-dynamics-rally-past-stallions-4th-quarter-comeback',
    date: 'Dec 26 • Season 4',
    headline: 'Dynamics Stun Stallions 61-56 With 21-9 Fourth-Quarter Blitz Behind R.J. Rush’s 20',
    subheadline: 'LA erases a 47-40 deficit entering Q4—holding Sacramento to 27% shooting in the final frame and turning 17 turnovers into 24 points—to reclaim #3 overall (8-4)',
    narrative:
      'R.J. Rush led the Dynamics with a game-high 20 points (6-14 FG) and 3 steals as Los Angeles overcame a 10-point first-quarter hole and a 44-25 rebounding deficit by dominating the fourth quarter 21-9 (54% FG, 4 dunks, 7-8 FT). LA committed just two second-half turnovers and went 18-22 at the stripe while Frank Hackett paced Sacramento with 14 points and 9 rebounds.',
    winner: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 61,
      record: '8-4 (3rd)',
      isHome: false,
    },
    loser: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      score: 56,
      record: '4-7 (8th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 12, team2: 22 },
      { period: 'Q2', team1: 16, team2: 11 },
      { period: 'Q3', team1: 12, team2: 14 },
      { period: 'Q4', team1: 21, team2: 9 },
    ],
    starPlayer: {
      name: 'R.J. Rush',
      number: '#6',
      team: 'Los Angeles Dynamics',
      position: 'PG • 83 OVR',
      statline: '20 PTS (6-14 FG) • 3 STL • 21-9 4TH QUARTER SURGE',
      highlightPill: '21-9 Q4 COMEBACK • LA BACK TO #3',
      image: '/assets/aistudio/NBA_2K26_2027-01-01_01-14-15_0683e46c.png',
    },
    keyStats: [
      { label: 'Q4 Blitz', value: '21 - 9 LA', desc: '54% FG & 7-8 FT vs 27% SAC shooting in Q4' },
      { label: 'Points Off TOs', value: '24 - 11 LA', desc: 'Only 2 LA turnovers in 2nd half (14-1 edge)' },
      { label: 'Free Throw Edge', value: '18-22 vs 8-11', desc: '82% FT shooting (+10 pts at the stripe)' },
      { label: 'Glass vs Transition', value: '44-25 SAC REB', desc: 'LA countered with 14-6 fast break & 11 STL' },
    ],
    secondaryPerformers: [
      { name: 'Frank Hackett', team: 'Sacramento Stallions', stat: '14 PTS (7-15 FG), 9 REB (3 OR), 2 AST, 1 STL, 1 BLK' },
      { name: 'Edgar Reynolds', team: 'Sacramento Stallions', stat: '10 PTS (4-9 FG, 1-3 3PT), 4 REB, 5 AST, 1 STL, 1 BLK' },
      { name: 'Adrian Pognotti', team: 'Sacramento Stallions', stat: '9 PTS (4-8 FG, 1-1 3PT), 9 REB, 3 AST, 2 STL, 1 BLK' },
    ],
    badgeColor: 'from-blue-500 to-sky-400',
    tagIcon: 'flame',
    tagText: 'FINAL • DEC 26',
    youtubeUrl: 'https://www.youtube.com/watch?v=Zslvp8H3HmY',
  },
  {
    id: 'game-61',
    articleId: 's4-g61-tigersharks-wire-to-wire-vipers-hardy-double-double',
    date: 'Dec 27 • Season 4',
    headline: 'Donald Hardy’s 18/10 Double-Double Powers Tigersharks Wire-to-Wire Past Vipers 68-55',
    subheadline: 'San Jose stays undefeated at home (2-0) with a 14-point peak lead, 34-24 paint dominance, and 26 bench points to jump to #2 Northern Cali',
    narrative:
      'Donald Hardy anchored San Jose with 18 points (7-10 FG, 1-2 3PT) and 10 rebounds while P. Waters (10 PTS, 6 REB, 4 AST, 3 STL) and Dell Gooden (9 PTS, 2 BLK) sparked a 26-18 bench edge. San Jose never trailed, snapping Long Beach’s two-game streak despite Rickey Dunleavy’s 18 points (7-10 FG).',
    winner: {
      id: 'san-jose-tigersharks',
      name: 'San Jose Tigersharks',
      score: 68,
      record: '3-4 (6th)',
      isHome: true,
    },
    loser: {
      id: 'long-beach-vipers',
      name: 'Long Beach Vipers',
      score: 55,
      record: '2-7 (11th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 13, team2: 20 },
      { period: 'Q2', team1: 12, team2: 17 },
      { period: 'Q3', team1: 9, team2: 9 },
      { period: 'Q4', team1: 21, team2: 22 },
    ],
    starPlayer: {
      name: 'Donald Hardy',
      number: '#42',
      team: 'San Jose Tigersharks',
      position: 'PF • 76 OVR',
      statline: '18 PTS (7-10 FG, 1-2 3PT, 3-4 FT) • 10 REB • 1 STL • 23 MIN',
      highlightPill: 'WIRE-TO-WIRE • 2-0 AT HOME',
      image: '/assets/aistudio/NBA_2K26_2027-01-01_01-16-47_9f13d9f2.png',
    },
    keyStats: [
      { label: 'Wire-to-Wire', value: 'SJ +14 / LB 0', desc: 'Long Beach never held a lead all game' },
      { label: 'Paint & Bench', value: '34-24 / 26-18', desc: 'SJ shot 46% FG vs 40% LB' },
      { label: 'Defense & Ball', value: '9-3 STL / 8-12 TO', desc: 'SJ won rebounds 38-32 (7-4 OREB)' },
      { label: 'Time of Possession', value: '17:09 vs 14:51', desc: 'Controlled tempo in front of 99% crowd' },
    ],
    secondaryPerformers: [
      { name: 'P. Waters', team: 'San Jose Tigersharks', stat: '10 PTS (4-7 FG), 6 REB, 4 AST, 3 STL (13 MIN)' },
      { name: 'Dell Gooden', team: 'San Jose Tigersharks', stat: '9 PTS (3-7 FG, 3-3 FT), 3 REB, 2 BLK' },
      { name: 'Rickey Dunleavy', team: 'Long Beach Vipers', stat: '18 PTS (7-10 FG, 4-6 FT), 1 REB, 1 AST' },
    ],
    badgeColor: 'from-amber-500 to-teal-500',
    tagIcon: 'zap',
    tagText: 'FINAL • DEC 27',
  },
  {
    id: 'game-59',
    articleId: 's4-g59-sabrewolves-end-renegades-unbeaten-streak',
    date: 'Dec 25 • Season 4',
    headline: 'Sabrewolves Hand Renegades First Loss 72-58 Behind Creek’s 21/11 Statement',
    subheadline: 'San Diego never trails in Oakland—shooting 51% FG, winning the glass 36-26, and blitzing Q3 24-17—to stretch its winning streak to five',
    narrative:
      'Andre Creek torched Oakland for 21 points on 9-of-10 shooting (2-3 3PT) and 11 rebounds while Kirk Barnes added 16 points (4-9 3PT) and 5 assists as the Sabrewolves handed the Renegades their first loss of Season 4 without ever trailing. San Diego dominated paint points 38-26 and dunks 11-3 to move to 6-3 (#3 overall).',
    winner: {
      id: 'san-diego-sabrewolves',
      name: 'San Diego Sabrewolves',
      score: 72,
      record: '6-3 (3rd)',
      isHome: false,
    },
    loser: {
      id: 'oakland-renegades',
      name: 'Oakland Renegades',
      score: 58,
      record: '9-1 (2nd)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 16, team2: 16 },
      { period: 'Q2', team1: 17, team2: 13 },
      { period: 'Q3', team1: 24, team2: 17 },
      { period: 'Q4', team1: 15, team2: 12 },
    ],
    starPlayer: {
      name: 'Andre Creek',
      number: '#45',
      team: 'San Diego Sabrewolves',
      position: 'C • 93 OVR',
      statline: '21 PTS (9-10 FG, 2-3 3PT) • 11 REB • 1 AST • 28 MIN',
      highlightPill: '5TH STRAIGHT WIN • ENDS OAK UNBEATEN RUN',
      image: '/assets/aistudio/NBA_2K26_2026-12-31_23-38-44_3983913c.png',
    },
    keyStats: [
      { label: 'Wire-to-Wire', value: 'SD +14 / OAK 0', desc: 'Oakland never held a single lead all night' },
      { label: 'Shooting & Paint', value: '51% / 38-26', desc: '11-3 dunks & 17-8 fast-break advantage' },
      { label: 'Q3 Blitz', value: '24 - 17 SD', desc: '59% FG, 16-6 paint, and 9-0 bench edge in Q3' },
      { label: 'Glass & Passing', value: '36-26 / 20 AST', desc: '6-6 FT (100%) while holding OAK to 38% FG' },
    ],
    secondaryPerformers: [
      { name: 'Kirk Barnes', team: 'San Diego Sabrewolves', stat: '16 PTS (4-9 3PT), 5 AST, 3 REB, 2 STL' },
      { name: 'Cameron Barkley', team: 'San Diego Sabrewolves', stat: '6 PTS (3-5 FG), 6 REB, 2 AST, 2 BLK' },
      { name: 'Jamar Dean', team: 'Oakland Renegades', stat: '17 PTS (5-13 FG, 0-5 3PT), 3 AST, 1 STL' },
    ],
    badgeColor: 'from-slate-500 to-orange-500',
    tagIcon: 'flame',
    tagText: 'FINAL • DEC 25',
    youtubeUrl: 'https://www.youtube.com/watch?v=rB_OoIF_KRM',
  },
  {
    id: 'game-57',
    articleId: 's4-g57-sabrewolves-stifle-reds-creek-barkley-debut',
    date: 'Dec 23 • Season 4',
    headline: 'Creek (19/12/4/4) & Barkley’s Debut Lift Sabrewolves Past Reds 62-45',
    subheadline: 'San Diego never trails (19-pt peak lead), wins the glass 37-28, and extends its winning streak to 4 behind dominant rim protection',
    narrative:
      'Andre Creek dominated both ends with 19 points (8-10 FG), 12 rebounds, 4 steals, and 4 blocks while newly acquired Cameron Barkley hauled in 12 rebounds (6 PTS, 2 AST, 1 BLK) in his Sabrewolves debut. San Diego shot 49% FG, held California to 35% (1-11 3PT), and won bench scoring 27-14 to move past the Reds into #4 overall (5-3).',
    winner: {
      id: 'san-diego-sabrewolves',
      name: 'San Diego Sabrewolves',
      score: 62,
      record: '5-3 (4th)',
      isHome: true,
    },
    loser: {
      id: 'california-reds',
      name: 'California Reds',
      score: 45,
      record: '8-6 (5th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 10, team2: 14 },
      { period: 'Q2', team1: 10, team2: 15 },
      { period: 'Q3', team1: 14, team2: 18 },
      { period: 'Q4', team1: 11, team2: 15 },
    ],
    starPlayer: {
      name: 'Andre Creek',
      number: '#45',
      team: 'San Diego Sabrewolves',
      position: 'C • 93 OVR',
      statline: '19 PTS (8-10 FG) • 12 REB • 4 STL • 4 BLK • 2 AST • 27 MIN',
      highlightPill: '4TH STRAIGHT WIN • BARKLEY DEBUT',
      image: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_10_24_1de66171.png',
    },
    keyStats: [
      { label: 'Twin Towers', value: '24 REB / 5 BLK', desc: 'Creek (12 REB) & Barkley (12 REB) ruled the paint' },
      { label: 'Shooting Gap', value: '49% vs 35%', desc: 'Held Reds to 1-11 3PT (9%) & 0 leads' },
      { label: 'Bench & Assists', value: '27-14 / 22-14', desc: 'Washington Jr. 9 PTS; SD led by as many as 19' },
      { label: 'Marai Effort', value: '20 / 10 / 4 BLK', desc: 'Andor Marai double-double on 8-21 FG' },
    ],
    secondaryPerformers: [
      { name: 'Cameron Barkley', team: 'San Diego Sabrewolves', stat: '6 PTS (2-3 FG), 12 REB, 2 AST, 1 BLK (SD Debut)' },
      { name: 'L. Washington Jr.', team: 'San Diego Sabrewolves', stat: '9 PTS (4-6 FG, 1-1 3PT), 2 AST' },
      { name: 'Andor Marai', team: 'California Reds', stat: '20 PTS (8-21 FG), 10 REB, 4 BLK' },
    ],
    badgeColor: 'from-slate-500 to-orange-500',
    tagIcon: 'shield',
    tagText: 'FINAL • DEC 23',
    youtubeUrl: 'https://www.youtube.com/watch?v=9Z15SHDkTig',
  },
  {
    id: 'game-56',
    articleId: 's4-g56-vipers-outlast-enterprise-dunleavy-daugherty-41',
    date: 'Dec 23 • Season 4',
    headline: 'Dunleavy (26) & Wilkens (20/9) Spoil Enterprise’s New-Look Debuts 83-78',
    subheadline: 'Long Beach shoots 53% FG, goes 22-26 at the line, and rides a 21-10 bench edge past Carlton Daugherty’s 41-point night',
    narrative:
      'Long Beach made it two straight wins with an 83-78 road victory, spoiling the Golden State debuts of trade acquisitions Tingus Atgusanas (3 PTS, 8 REB, 3 AST) and Marc Cannady (8 PTS, 4 REB). Rickey Dunleavy poured in 26 points in 19 minutes (0 TO), Grok Wilkens added 20/9/3 BLK, and the Vipers hit 10-of-11 free throws in Q4 to survive Carlton Daugherty’s 41-point eruption (15-27 FG, 7-16 3PT).',
    winner: {
      id: 'long-beach-vipers',
      name: 'Long Beach Vipers',
      score: 83,
      record: '2-6 (11th)',
      isHome: false,
    },
    loser: {
      id: 'golden-state-enterprise',
      name: 'Golden State Enterprise',
      score: 78,
      record: '3-5 (7th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 25, team2: 19 },
      { period: 'Q2', team1: 20, team2: 18 },
      { period: 'Q3', team1: 15, team2: 22 },
      { period: 'Q4', team1: 23, team2: 19 },
    ],
    starPlayer: {
      name: 'Rickey Dunleavy',
      number: '31',
      team: 'Long Beach Vipers',
      position: 'SG / PG',
      statline: '26 PTS (6-11 FG, 3-5 3PT) • 2 AST • 0 TO • 19 MIN',
      highlightPill: '2nd Straight Win',
      image: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_17_47_01ed7517.png',
    },
    keyStats: [
      { label: 'Free Throws', value: '22-26 (85%)', desc: '10-11 in Q4 vs 14-19 GSE' },
      { label: 'Bench Points', value: '21 - 10', desc: 'Gibson 10 PTS in 7 MIN' },
      { label: 'LB Shooting', value: '53% FG', desc: '9-21 3PT (43%) • 19 AST' },
      { label: 'Daugherty', value: '41 PTS', desc: '15-27 FG, 7-16 3PT in loss' },
    ],
    secondaryPerformers: [
      { name: 'Grok Wilkens', team: 'Long Beach Vipers', stat: '20 PTS (8-13 FG), 9 REB, 3 BLK' },
      { name: 'Carlton Daugherty', team: 'Golden State Enterprise', stat: '41 PTS (15-27 FG, 7-16 3PT)' },
      { name: 'Tingus Atgusanas', team: 'Golden State Enterprise', stat: '3 PTS, 8 REB, 3 AST (GSE Debut)' },
    ],
    badgeColor: 'from-emerald-500 to-amber-500',
    tagIcon: 'flame',
    tagText: 'FINAL • DEC 23',
    youtubeUrl: 'https://www.youtube.com/watch?v=kV19hZf5b_g',
  },
  {
    id: 'game-58',
    articleId: 's4-g58-strykers-dominate-knights-hinton-23',
    date: 'Dec 23 • Season 4',
    headline: 'Hinton Drops 23 in 18 Min as Strykers Roll to 10-0 Over Knights 74-53',
    subheadline: 'San Diego builds a 45-23 halftime lead, dominates fast breaks 19-0, and commits just 5 turnovers in camo alternates',
    narrative:
      'San Diego never trailed (28-point peak lead), shooting 61% in the first half (45-23) with a 19-0 fast-break advantage all night to move to a perfect 10-0. A.J. Hinton scored 23 points (8-10 FG, 3-3 3PT) in just 18 minutes, Ray Gamble knocked down 4 threes (16 PTS, 4 AST, 0 TO), and DeAnte Gray tallied 14/6/6 with 2 blocks while Damian Gilmore (13 PTS) and Marty Dunn (9 PTS, 8 REB, 2 BLK) led San Francisco.',
    winner: {
      id: 'san-diego-strykers',
      name: 'San Diego Strykers',
      score: 74,
      record: '10-0 (1st)',
      isHome: true,
    },
    loser: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      score: 53,
      record: '1-10 (12th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 12, team2: 24 },
      { period: 'Q2', team1: 11, team2: 21 },
      { period: 'Q3', team1: 16, team2: 18 },
      { period: 'Q4', team1: 14, team2: 11 },
    ],
    starPlayer: {
      name: 'A.J. Hinton',
      number: '#21',
      team: 'San Diego Strykers',
      position: 'SG • 99 OVR',
      statline: '23 PTS (8-10 FG, 3-3 3PT) • 4 REB • 1 AST • 1 STL • 1 BLK in 18 MIN',
      highlightPill: '19-0 FAST BREAK • PERFECT 10-0 START',
      image: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_03_00_6488c67b.png',
    },
    keyStats: [
      { label: 'Transition Blitz', value: '19 - 0 FB', desc: 'Strykers ran away with 13-0 first-half fast-break pts' },
      { label: '1st Half Shooting', value: '61% FG / 50% 3PT', desc: 'Opened 45-23 at halftime (28-pt peak lead, 0 SF leads)' },
      { label: 'Clean Defense', value: '5 TO / 7 BLK', desc: 'Forced 10 SF turnovers (10-3 pts off TO) & 18-11 AST' },
    ],
    secondaryPerformers: [
      { name: 'R. Gamble', team: 'SDS', stat: '16 PTS (6-12 FG, 4-8 3PT), 4 AST, 3 REB, 0 TO' },
      { name: 'D. Gray', team: 'SDS', stat: '14 PTS (6-11 FG), 6 REB, 6 AST, 2 BLK' },
      { name: 'J. Grantham', team: 'SDS', stat: '7 PTS (3-4 FG), 4 AST, 3 STL, 2 BLK' },
      { name: 'D. Gilmore', team: 'SF', stat: '13 PTS (6-11 FG, 1-2 3PT), 3 AST, 2 BLK' },
      { name: 'M. Dunn', team: 'SF', stat: '9 PTS (2-6 FG), 8 REB, 2 BLK, 1 STL' },
    ],
    badgeColor: 'from-amber-600/30 to-emerald-500/20 border-amber-500/40 text-amber-300',
    tagIcon: 'flame',
    tagText: 'DEC 23 • CAMO ALTERNATES • 10-0',
  },
  {
    id: 'game-55',
    articleId: 's4-g55-renegades-edge-tigersharks-dean-reece',
    date: 'Dec 22 • Season 4',
    headline: 'Renegades Swipe 17 Steals to Survive Tigersharks Rally 58-55',
    subheadline: 'Alonzo Reece (19 PTS) & Jamar Dean (13 PTS, 6 AST, 5 STL) keep unbeaten Oakland rolling despite 16 from Donald Hardy',
    narrative:
      'Deadlocked 25-25 at halftime, Oakland seized control in Q3 (14-8) behind 17 team steals (forcing 18 turnovers) and 11 offensive rebounds to build a 9-point cushion. San Jose stormed back with a 22-point fourth quarter led by Donald Hardy (16 PTS, 7-10 FG), but Oakland hit all 4 free throws to escape 58-55.',
    winner: {
      id: 'oakland-renegades',
      name: 'Oakland Renegades',
      score: 58,
      record: '9-0 (2nd)',
      isHome: true,
    },
    loser: {
      id: 'san-jose-tigersharks',
      name: 'San Jose Tigersharks',
      score: 55,
      record: '2-4 (8th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 15, team2: 15 },
      { period: 'Q2', team1: 10, team2: 10 },
      { period: 'Q3', team1: 8, team2: 14 },
      { period: 'Q4', team1: 22, team2: 19 },
    ],
    starPlayer: {
      name: 'Jamar Dean',
      number: '#7',
      team: 'Oakland Renegades',
      position: 'SG • 96 OVR',
      statline: '13 PTS (5-7 FG, 3-4 3PT) • 6 AST • 5 STL • 4 REB • 1 BLK | Reece: 19 PTS',
      highlightPill: '17 TEAM STEALS • UNBEATEN AT HOME',
      image: jamarDean1Img,
    },
    keyStats: [
      { label: 'Steals & TOs', value: '17 - 7 STL', desc: 'Renegades forced 18 San Jose turnovers (12 OAK TO)' },
      { label: 'Offensive Glass', value: '11 - 6 OREB', desc: 'Extra chances powered +3 margin despite 42% vs 44% FG' },
      { label: 'Free Throw Clutch', value: '4/4 (100%)', desc: 'Oakland stayed spotless at the line against late surge' },
    ],
    secondaryPerformers: [
      { name: 'Alonzo Reece', team: 'OAK', stat: '19 PTS (7-13 FG, 2-5 3PT, 3-3 FT), 3 AST, 2 STL, 1 BLK' },
      { name: 'K. McLeod', team: 'OAK', stat: '7 PTS (3-10 FG, 1-4 3PT), 3 REB, 3 STL' },
      { name: 'C. Marks', team: 'OAK', stat: '6 PTS, 5 REB, 2 STL, 1 BLK' },
      { name: 'J. Bowen', team: 'OAK', stat: '6 PTS (3-6 FG), 5 REB, 4 AST, 1 STL' },
      { name: 'Donald Hardy', team: 'SJ', stat: '16 PTS (7-10 FG), 3 REB (ticker highlight)' },
    ],
    badgeColor: 'from-emerald-600/30 to-amber-500/20 border-emerald-500/40 text-emerald-300',
    tagIcon: 'shield',
    tagText: 'DEC 22 • 17-STEAL SURVIVAL',
  },
  {
    id: 'game-54',
    articleId: 's4-g54-stallions-top-admirals-pognotti',
    date: 'Dec 22 • Season 4',
    headline: 'Pognotti (19) & Clean 3-Turnover Night Lift Stallions Over Admirals 62-53',
    subheadline: 'Sacramento posts 8-0 steals edge, 13-18 FT vs 3-5 ANA, and holds Admirals to 9 points in Q4 to reach 4-6',
    narrative:
      'Sacramento bounced back from a blowout defeat to San Diego with spotless execution at Sac Town Arena—committing only 3 turnovers (vs 11 for Anaheim), forcing an 8-0 steals advantage, and controlling possession for 18:11. Adrian Pognotti led with 19 points (7-13 FG, 4-4 FT, .644 TS%) and 6 boards (3 OR) while George Madsen tallied 9/5/5 with 4 steals.',
    winner: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      score: 62,
      record: '4-6 (7th)',
      isHome: true,
    },
    loser: {
      id: 'anaheim-admirals',
      name: 'Anaheim Admirals',
      score: 53,
      record: '3-6 (9th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 14, team2: 17 },
      { period: 'Q2', team1: 13, team2: 13 },
      { period: 'Q3', team1: 17, team2: 21 },
      { period: 'Q4', team1: 9, team2: 11 },
    ],
    starPlayer: {
      name: 'Adrian Pognotti',
      number: '#42',
      team: 'Sacramento Stallions',
      position: 'C • 87 OVR',
      statline: '19 PTS (7-13 FG, 4-4 FT, .644 TS%) • 6 REB (3 OR) • 1 BLK • 0 TO',
      highlightPill: '3 TEAM TURNOVERS • 8-0 STEALS EDGE',
      image: pognottiVsFresnoImg,
    },
    keyStats: [
      { label: 'Turnover Clinic', value: '3 vs 11 TO', desc: 'Stallions swiped 8 steals while giving up zero steals' },
      { label: 'Free Throw Margin', value: '13/18 vs 3/5', desc: 'Anaheim committed 20 fouls vs 12 for Sacramento' },
      { label: 'Passing & Bench', value: '14-5 / 24-18', desc: 'SAC held ANA to 5 AST & 9 points in Q4' },
    ],
    secondaryPerformers: [
      { name: 'G. Madsen', team: 'SAC', stat: '9 PTS (5-6 FT), 5 REB, 5 AST, 4 STL' },
      { name: 'R. Dunleavy Sr.', team: 'SAC', stat: '9 PTS (3-7 FG, 3-6 3PT) in 10 MIN' },
      { name: 'L. Bass', team: 'SAC', stat: '7 PTS, 2 AST, 1 BLK' },
      { name: 'I. Levingston', team: 'SAC', stat: '5 PTS (2-2 FG, 1-1 FT), 5 REB, 3 AST, 0 TO' },
      { name: 'E. Reynolds', team: 'SAC', stat: '3 PTS (3-5 FT), 3 STL, 0 TO' },
    ],
    badgeColor: 'from-purple-600/30 to-indigo-500/20 border-purple-500/40 text-purple-300',
    tagIcon: 'sparkles',
    tagText: 'DEC 22 • BALL-SECURITY CLINIC',
  },
  {
    id: 'game-53',
    articleId: 's4-g53-strykers-rout-stallions-gray-hinton',
    date: 'Dec 18 • Season 4',
    headline: 'Strykers Roll to 9-0 Behind 31 Assists & 84-49 Rout of Stallions',
    subheadline: 'DeAnte Gray (20 PTS, 7 AST, 3 BLK, 0 TO) & A.J. Hinton (15/5/7) power 59% FG & 26-7 Q1 blitz in #1 showdown',
    narrative:
      'San Diego unleashed a staggering 26-7 opening quarter and shot 59% from the floor (37-63 FG, 7-15 3PT) with 31 assists and only 4 turnovers to stay unbeaten at 9-0. DeAnte Gray paced the offense with 20 points, 7 assists, 3 blocks, and zero turnovers, while A.J. Hinton (15/5/7) and Ben Best (15 PTS, 4 REB) rounded out a balanced attack.',
    winner: {
      id: 'san-diego-strykers',
      name: 'San Diego Strykers',
      score: 84,
      record: '9-0 (1st)',
      isHome: false,
    },
    loser: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      score: 49,
      record: '3-6 (8th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 26, team2: 7 },
      { period: 'Q2', team1: 19, team2: 14 },
      { period: 'Q3', team1: 19, team2: 18 },
      { period: 'Q4', team1: 20, team2: 10 },
    ],
    starPlayer: {
      name: 'DeAnte Gray',
      number: '#12',
      team: 'San Diego Strykers',
      position: 'SF • 95 OVR',
      statline: '20 PTS (8-11 FG, 2-2 3PT) • 7 AST • 3 BLK • 3 REB • 1 STL • 0 TO',
      highlightPill: '31 ASSISTS • 59% FG • UNBEATEN 9-0',
      image: sdsVsFreGray3PtImg,
    },
    keyStats: [
      { label: 'Elite Shooting', value: '59% FG / 47% 3PT', desc: 'Strykers hit 37/63 FG & led by as many as 35 points' },
      { label: 'Ball Movement', value: '31 - 5 AST', desc: '31 assists against only 4 turnovers (vs 14 SAC TO)' },
      { label: 'Paint & Blocks', value: '38-20 / 8-3', desc: '18-4 second-chance edge & 33-22 rebound win' },
    ],
    secondaryPerformers: [
      { name: 'A.J. Hinton', team: 'SDS', stat: '15 PTS (7-10 FG), 5 REB, 7 AST, 1 STL, 1 BLK' },
      { name: 'B. Best', team: 'SDS', stat: '15 PTS (7-14 FG), 4 REB (3 OR), 1 STL, 0 TO' },
      { name: 'R. Gamble', team: 'SDS', stat: '8 PTS (2-2 3PT), 7 REB, 4 AST, 2 BLK' },
      { name: 'C. Marshall', team: 'SDS', stat: '8 PTS (4-7 FG), 5 REB, 5 AST, 1 STL' },
      { name: 'A. Pognotti', team: 'SAC', stat: '16 PTS (5-12 FG, 2-5 3PT, 4-5 FT), 4 REB, 2 BLK' },
    ],
    badgeColor: 'from-amber-600/30 to-emerald-500/20 border-amber-500/40 text-amber-300',
    tagIcon: 'flame',
    tagText: 'DEC 18 • #1 POWER RANKED • 9-0',
  },
  {
    id: 'game-52',
    articleId: 's4-g52-knights-snap-skid-mad-dogs',
    date: 'Dec 17 • Season 4',
    headline: 'Knights Snap 9-Game Skid, Beat Mad Dogs 65-54 for First Win',
    subheadline: 'Ed Burks (21 PTS, 5 3PM, 0 TO) & 38-26 2nd-half surge (22-6 paint) lift SF to 1-9 while Fresno drops 7th straight (4-8)',
    narrative:
      'Deadlocked in a gritty 28-27 halftime battle, San Francisco seized command after the break with a 38-26 second half—dominating the paint 22-6 and throwing down 5 second-half dunks to zero—while committing just 4 turnovers all game. Ed Burks sparked SF with 21 points (5 3PM, 3 AST, 2 STL, 0 TO), Marty Dunn added 13 points (5-8 FG), and Lex McDaniels dished 6 assists despite Lloyd Boomer’s game-high 25 points for Fresno.',
    winner: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      score: 65,
      record: '1-9 (12th)',
      isHome: false,
    },
    loser: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 54,
      record: '4-8 (10th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 16, team2: 16 },
      { period: 'Q2', team1: 11, team2: 12 },
      { period: 'Q3', team1: 19, team2: 12 },
      { period: 'Q4', team1: 19, team2: 14 },
    ],
    starPlayer: {
      name: 'Ed Burks',
      number: '#23',
      team: 'San Francisco Knights',
      position: 'SG • 79 OVR',
      statline: '21 PTS (8-19 FG, 5 3PM) • 3 AST • 2 STL • 0 TO | Dunn: 13 PTS',
      highlightPill: 'FIRST S4 WIN • SNAPS 9-GAME SKID',
      image: burksSfVsFreImg,
    },
    keyStats: [
      { label: '2nd Half Surge', value: '38 - 26 SF', desc: '19-12 Q3 & 19-14 Q4 powered by 22-6 paint edge' },
      { label: 'Ball Security', value: '4 TO vs 8 TO', desc: 'SF turned clean possessions into 11-7 pts off TO' },
      { label: 'Glass & Rim Finish', value: '38-32 / 5-0', desc: 'Knights won boards +6 and 2nd-half dunks 5-0' },
    ],
    secondaryPerformers: [
      { name: 'Marty Dunn', team: 'SF', stat: '13 PTS (5-8 FG), 5 REB, 1 AST, 0 TO' },
      { name: 'Lex McDaniels', team: 'SF', stat: '10 PTS (2-4 3PT), 6 AST, 5 REB, 1 STL' },
      { name: 'Erik Higgins', team: 'SF', stat: '4 PTS (2-2 FG), 7 REB, 1 STL, 1 BLK' },
      { name: 'Lloyd Boomer', team: 'FRE', stat: '25 PTS (9-21 FG, 3-5 3PT), 3 BLK, 2 AST' },
      { name: 'Louis Lucas', team: 'FRE', stat: '6 PTS (3-4 FG), 11 REB, 1 BLK' },
    ],
    badgeColor: 'from-amber-500/30 to-yellow-500/20 border-amber-400/40 text-amber-200',
    tagIcon: 'sparkles',
    tagText: 'DEC 17 • DOUBLE HEADER • FIRST S4 WIN',
    youtubeUrl: 'https://www.youtube.com/watch?v=NgHN7SXTBLE',
  },
  {
    id: 'game-51',
    articleId: 's4-g51-vipers-upset-dynamics-first-win',
    date: 'Dec 14 • Season 4',
    headline: 'Vipers Burn Nets (69% 3PT) to Upset Dynamics 79-70 for First Win',
    subheadline: 'Grok Wilkens (21 PTS, 3-5 3PT) & 28-13 Q2 blitz carry Long Beach (1-6) past Los Angeles (7-4) to snap 6-game skid',
    narrative:
      'Long Beach shook off back-to-back one-point heartbreakers with an electric shooting display in Los Angeles, knocking down 11-of-16 three-pointers (69%) and exploding for a 28-13 second quarter. Grok Wilkens led with 21 points and 6 rebounds, Maxwell Mayo added 14 points and 4 assists, and J.C. McMillian stuffed the sheet (10 PTS, 3-3 3PT, 8 REB, 4 STL, 3 BLK) while LA’s Jack McMichael Jr. was held to 4-of-18 shooting.',
    winner: {
      id: 'long-beach-vipers',
      name: 'Long Beach Vipers',
      score: 79,
      record: '1-6 (11th)',
      isHome: false,
    },
    loser: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 70,
      record: '7-4 (4th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 18, team2: 21 },
      { period: 'Q2', team1: 28, team2: 13 },
      { period: 'Q3', team1: 16, team2: 20 },
      { period: 'Q4', team1: 17, team2: 16 },
    ],
    starPlayer: {
      name: 'J.C. McMillian',
      number: '#30',
      team: 'Long Beach Vipers',
      position: 'PF • 86 OVR',
      statline: '10 PTS (3-3 3PT) • 8 REB • 4 STL • 3 BLK | POTG: Wilkens 21 PTS',
      highlightPill: 'ROAD UPSET • 11-16 3PT (69%)',
      image: mcMillianLbVsLaImg,
    },
    keyStats: [
      { label: 'Q2 Blitz', value: '28 - 13 LB', desc: 'LB went 9-14 FG & 5-6 3PT in decisive 2nd quarter' },
      { label: '3-Point Shooting', value: '11/16 (69%)', desc: 'Vipers torched LA from deep (6/15, 40%)' },
      { label: 'Glass & 2nd Chance', value: '35-28 / 10-5', desc: 'Long Beach doubled LA in second-chance points' },
    ],
    secondaryPerformers: [
      { name: 'Grok Wilkens (POTG)', team: 'LB', stat: '21 PTS (8-14 FG, 3-5 3PT, 2-2 FT), 6 REB, 2 AST' },
      { name: 'Maxwell Mayo', team: 'LB', stat: '14 PTS (5-8 FG, 4-5 FT), 4 AST, 2 REB' },
      { name: 'Rickey Dunleavy', team: 'LB', stat: '11 PTS (4-8 FG), 4 REB, 2 BLK, 1 STL' },
      { name: 'R.J. Rush', team: 'LA', stat: '17 PTS (6-6 FT), 4 AST, 3 STL, 0 TO' },
      { name: 'Mo Alexander', team: 'LA', stat: '15 PTS (6-8 FG), 9 REB, 3 STL, 2 BLK' },
    ],
    badgeColor: 'from-emerald-600/30 to-teal-500/20 border-emerald-500/40 text-emerald-300',
    tagIcon: 'zap',
    tagText: 'DEC 14 • DOUBLE HEADER • ROAD UPSET',
    youtubeUrl: 'https://www.youtube.com/watch?v=NgHN7SXTBLE',
  },
  {
    id: 'game-50',
    articleId: 's4-g50-reds-comeback-edge-vipers-marai',
    date: 'Dec 13 • Season 4',
    headline: 'Reds Erase 12-Point Deficit to Edge Vipers 60-59',
    subheadline: 'Marai (14 PTS, 9 REB, 4 BLK), Roberts (12 PTS, 5-6 FG) & Robinson (11 PTS) fuel 40-27 2nd-half comeback to move CAL to 8-5',
    narrative:
      'Trailing 32-20 at halftime, California stormed back with a 23-14 third quarter and 17-13 fourth to survive Long Beach 60-59 for its third straight win. Andor Marai anchored both ends (14 PTS, 9 REB, 4 BLK), Stan Roberts went 5-of-6 (2-2 3PT) for 12 points, and Kyle Robinson sparked the bench with 11 points (3-5 3PT). Grok Wilkens (15 PTS), J.C. McMillian (13 PTS, 6-7 FG), and F. Elliott (10 REB) paced the Vipers.',
    winner: {
      id: 'california-reds',
      name: 'California Reds',
      score: 60,
      record: '8-5 (4th)',
      isHome: true,
    },
    loser: {
      id: 'long-beach-vipers',
      name: 'Long Beach Vipers',
      score: 59,
      record: '0-6 (11th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 10, team2: 18 },
      { period: 'Q2', team1: 10, team2: 14 },
      { period: 'Q3', team1: 23, team2: 14 },
      { period: 'Q4', team1: 17, team2: 13 },
    ],
    starPlayer: {
      name: 'Andor Marai',
      number: '#44',
      team: 'California Reds',
      position: 'C • 93 OVR',
      statline: '14 PTS (6-11 FG, 2-6 3PT) • 9 REB (3 OR) • 4 BLK | Roberts: 12 PTS (5-6 FG)',
      highlightPill: '12-POINT COMEBACK • 40-27 2ND HALF',
      image: maraiVsLbImg,
    },
    keyStats: [
      { label: '2nd Half Rally', value: '40 - 27 CAL', desc: '23-14 Q3 & 17-13 Q4 erased 32-20 halftime deficit' },
      { label: 'Glass & Rim Control', value: '36-29 / 5-1', desc: 'Reds won boards +7 (11 OR) & blocks 5-1' },
      { label: 'Free Throw Edge', value: '10/13 vs 4/5', desc: 'Casey Gibson (4-4 FT) sealed 1-point thriller' },
    ],
    secondaryPerformers: [
      { name: 'Stan Roberts', team: 'CAL', stat: '12 PTS (5-6 FG, 2-2 3PT), 2 REB, 1 AST' },
      { name: 'Kyle Robinson', team: 'CAL', stat: '11 PTS (4-8 FG, 3-5 3PT) in 11 MIN' },
      { name: 'Grok Wilkens', team: 'LB', stat: '15 PTS (5-14 FG, 3-10 3PT, 2-2 FT), 3 REB, 2 AST' },
      { name: 'J.C. McMillian', team: 'LB', stat: '13 PTS (6-7 FG, 1-2 3PT), 3 REB, 2 STL, 1 BLK' },
      { name: 'F. Elliott', team: 'LB', stat: '5 PTS, 10 REB (5 OR), 1 AST, 1 STL' },
    ],
    badgeColor: 'from-red-600/30 to-amber-500/20 border-red-500/40 text-red-300',
    tagIcon: 'flame',
    tagText: 'DEC 13 • 12-PT COMEBACK THRILLER',
  },
  {
    id: 'game-49',
    articleId: 's4-g49-sabrewolves-demolish-mad-dogs-third-straight',
    date: 'Dec 12 • Season 4',
    headline: 'Barnes Drops 40 (8 Threes) as Sabrewolves Crush Mad Dogs 80-45',
    subheadline: 'San Diego dominates glass 53-20 (22 offensive boards!) and rolls wire-to-wire to climb to #5 (4-3) on 3-game streak',
    narrative:
      'Kirk Barnes erupted for 40 points (14-24 FG, 8-16 3PT, 4-4 FT), 9 rebounds (6 offensive), and 4 assists as San Diego never trailed (36-0 peak lead). Kurt Hood added 13 points (5-7 FG) and Andre Creek posted an 11-point, 11-rebound double-double with 2 steals and 2 blocks while SD out-rebounded Fresno 53-20 (22-3 offensive).',
    winner: {
      id: 'san-diego-sabrewolves',
      name: 'San Diego Sabrewolves',
      score: 80,
      record: '4-3 (5th)',
      isHome: false,
    },
    loser: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 45,
      record: '4-7 (9th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 25, team2: 8 },
      { period: 'Q2', team1: 17, team2: 11 },
      { period: 'Q3', team1: 17, team2: 14 },
      { period: 'Q4', team1: 21, team2: 12 },
    ],
    starPlayer: {
      name: 'Kirk Barnes',
      number: '#2',
      team: 'San Diego Sabrewolves',
      position: 'SG • Sabrewolves Star',
      statline: '40 PTS (14-24 FG, 8-16 3PT, 4-4 FT) • 9 REB (6 OR) • 4 AST | Creek: 11 PTS, 11 REB',
      highlightPill: '40-PT EXPLOSION • 53-20 REBOUNDS',
      image: sdReboundS4Img,
    },
    keyStats: [
      { label: 'Glass Annihilation', value: '53 - 20 SD', desc: 'Sabrewolves grabbed 22 offensive rebounds vs 3 for Fresno' },
      { label: 'Three-Point Barrage', value: '10/24 vs 2/13', desc: 'Barnes drilled 8 triples; SD shot 42% 3PT & 6-6 FT' },
      { label: 'Wire-to-Wire Rout', value: '36 - 0 Lead', desc: '25-8 Q1 blitz & 42-19 halftime cushion sealed 3rd straight W' },
    ],
    secondaryPerformers: [
      { name: 'Kurt Hood', team: 'SD', stat: '13 PTS (5-7 FG, 1-1 3PT, 2-2 FT), 3 REB, 1 BLK' },
      { name: 'Andre Creek', team: 'SD', stat: '11 PTS (5-9 FG), 11 REB (3 OR), 2 AST, 2 STL, 2 BLK' },
      { name: 'Tingus Atgusanas', team: 'SD', stat: '7 REB (5 OR), 3 AST, 1 BLK, 0 TO' },
      { name: 'Lynwood Washington Jr.', team: 'SD', stat: '4 AST, 1 BLK, 0 TO in 14 MIN' },
      { name: 'Lloyd Boomer', team: 'FRE', stat: '10 PTS (3-5 FG, 4-4 FT), 1 AST' },
    ],
    badgeColor: 'from-slate-600/30 to-orange-500/20 border-orange-500/40 text-orange-300',
    tagIcon: 'flame',
    tagText: 'DEC 12 • BARNES 40-PT MASTERPIECE',
  },
  {
    id: 'game-48',
    articleId: 's4-g48-stallions-outlast-admirals-overtime-thriller',
    date: 'Dec 11 • Season 4',
    headline: 'Pognotti (25) & Madsen (20) Survive Admirals 99-92 in OT Shootout',
    subheadline: 'Without injured Frank Hackett, Sacramento converts 24 free throws and erupts 19-12 in OT to win 191-pt thriller',
    narrative:
      'In Season 4’s highest-scoring contest (191 total points), Anaheim rallied from 17 down to force overtime at 80-80 behind Stephan Sirven (26 PTS, 9-11 FG, 3-3 3PT) and Pete Dantley (18 PTS, 7 AST). Sacramento answered with a 19-12 overtime surge led by Adrian Pognotti (25 PTS, 6 REB), George Madsen (20 PTS, 8-11 FG), and a 37-22 bench advantage.',
    winner: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      score: 99,
      record: '3-5 (8th)',
      isHome: false,
    },
    loser: {
      id: 'anaheim-admirals',
      name: 'Anaheim Admirals',
      score: 92,
      record: '3-5 (10th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 23, team2: 20 },
      { period: 'Q2', team1: 32, team2: 25 },
      { period: 'Q3', team1: 15, team2: 17 },
      { period: 'Q4', team1: 10, team2: 18 },
      { period: 'OT', team1: 19, team2: 12 },
    ],
    starPlayer: {
      name: 'Adrian Pognotti',
      number: '#42',
      team: 'Sacramento Stallions',
      position: 'C • Defending Champ',
      statline: '25 PTS (8-13 FG, 9-11 FT) • 6 REB • 2 STL | Madsen: 20 PTS (8-11 FG)',
      highlightPill: '191-PT OT SHOOTOUT • 19-12 EXTRA PERIOD',
      image: pognottiVsFresnoImg,
    },
    keyStats: [
      { label: 'Free Throw Edge', value: '24/34 vs 8/11', desc: 'Stallions +16 at the stripe as ANA committed 23 fouls' },
      { label: 'Bench Explosion', value: '37 - 22 SAC', desc: 'L. Bass (14), R. Dunleavy Sr. (10) & Reynolds (9) stepped up' },
      { label: 'Ball Security', value: '11 vs 18 TOs', desc: 'SAC overcame ANA’s 57% FG shooting with +7 turnover edge' },
    ],
    secondaryPerformers: [
      { name: 'George Madsen', team: 'SAC', stat: '20 PTS (8-11 FG, 1-2 3PT, 3-3 FT), 6 REB, 1 STL' },
      { name: 'L. Bass', team: 'SAC', stat: '14 PTS (5-11 FG, 2-5 3PT), 3 REB, 2 AST, 1 BLK' },
      { name: 'Stephan Sirven', team: 'ANA', stat: '26 PTS (9-11 FG, 3-3 3PT, 5-6 FT), 6 REB, 2 STL' },
      { name: 'Pete Dantley', team: 'ANA', stat: '18 PTS (9-14 FG), 7 AST, 4 REB' },
      { name: 'K. Tinsley', team: 'ANA', stat: '12 PTS (6-6 FG), 6 AST, 5 REB' },
    ],
    badgeColor: 'from-purple-600/30 to-indigo-500/20 border-purple-500/40 text-purple-300',
    tagIcon: 'zap',
    tagText: 'DEC 11 • OVERTIME THRILLER (191 PTS)',
  },
  {
    id: 'game-47',
    articleId: 's4-g47-tigersharks-rally-past-mad-dogs-home-opener',
    date: 'Dec 10 • Season 4',
    headline: 'Neal (18) & 27-11 4th Quarter Lift Tigersharks Over Mad Dogs 63-54',
    subheadline: 'San Jose rallies from 7 down in its home opener with just 5 turnovers and a 16-2 second-chance edge to reach 2-3',
    narrative:
      'Trailing 43-36 entering the fourth quarter of their home opener, the Tigersharks exploded for a 27-11 final frame behind A. Neal (18 PTS in 14 MIN, 8-14 FG, 2-3 3PT), Al Sloan (14 PTS, 5-6 FG, 6 REB), Donald Hardy (11 PTS, 2 STL, 2 BLK), and debuting guard Speedy Hanson (3 STL, 0 TO). Luke Davidson led Fresno with 13 points while Lloyd Boomer fouled out with 9.',
    winner: {
      id: 'san-jose-tigersharks',
      name: 'San Jose Tigersharks',
      score: 63,
      record: '2-3 (7th)',
      isHome: true,
    },
    loser: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 54,
      record: '4-6',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 9, team2: 13 },
      { period: 'Q2', team1: 14, team2: 18 },
      { period: 'Q3', team1: 13, team2: 12 },
      { period: 'Q4', team1: 27, team2: 11 },
    ],
    starPlayer: {
      name: 'A. Neal',
      number: '#12',
      team: 'San Jose Tigersharks',
      position: 'G • Microwave Scorer',
      statline: '18 PTS (8-14 FG, 2-3 3PT) • 1 STL • 1 BLK • 0 TO in 14 MIN | Sloan: 14 PTS (5-6 FG)',
      highlightPill: '27-11 4TH QUARTER • HOME OPENER WIN',
      image: sjAtFre1Img,
    },
    keyStats: [
      { label: '4th Qtr Avalanche', value: '27 - 11 SJ', desc: 'Flipped 43-36 deficit into a 9-point home-opener triumph' },
      { label: '2nd Chance & Paint', value: '16-2 / 28-18', desc: 'Tigersharks dominated inside and dished 17 assists vs 9' },
      { label: 'Clean Execution', value: '5 vs 12 TOs', desc: 'Speedy Hanson added 3 STL in debut as SJ forced 12 TOs' },
    ],
    secondaryPerformers: [
      { name: 'Al Sloan', team: 'SJ', stat: '14 PTS (5-6 FG, 1-1 3PT, 3-3 FT), 6 REB, 0 TO' },
      { name: 'Donald Hardy', team: 'SJ', stat: '11 PTS (4-6 FG, 2-2 FT), 3 REB, 2 STL, 2 BLK' },
      { name: 'Speedy Hanson', team: 'SJ', stat: 'SJ Debut: 3 STL, 2 REB, 0 TO in 9 MIN' },
      { name: 'Luke Davidson', team: 'FRE', stat: '13 PTS (5-8 FG, 1-3 3PT, 2-2 FT), 3 REB, 2 AST' },
      { name: 'Lloyd Boomer', team: 'FRE', stat: '9 PTS (4-15 FG), 4 REB, fouled out (6 FLS)' },
    ],
    badgeColor: 'from-amber-600/30 to-teal-500/20 border-amber-500/40 text-amber-300',
    tagIcon: 'flame',
    tagText: 'DEC 10 • 27-11 4TH QTR RALLY',
  },
  {
    id: 'game-46',
    articleId: 's4-g46-strykers-stay-unbeaten-rally-past-stallions',
    date: 'Dec 9 • Season 4',
    headline: 'Gamble (19) & Best (14) Shoot Strykers to 8-0 Over Stallions 76-62',
    subheadline: 'San Diego shoots 56% FG & 60% 3PT (9-15) with 24 assists to erase halftime deficit via 39-24 2nd half',
    narrative:
      'Trailing defending champion Sacramento 38-37 at halftime, the unbeaten Strykers exploded for a 39-24 second half behind Ray Gamble (19 PTS, 7 REB, 3 AST), Ben Best (14 PTS, 4-5 FG, 3-4 3PT), A.J. Hinton (10 PTS, 7 REB, 8 AST), and DeAnte Gray (8 PTS, 7 REB, 7 AST). George Madsen (15 PTS) led Sacramento, which lost Frank Hackett after 13 minutes.',
    winner: {
      id: 'san-diego-strykers',
      name: 'San Diego Strykers',
      score: 76,
      record: '8-0 (1st)',
      isHome: true,
    },
    loser: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      score: 62,
      record: '2-5',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 24, team2: 20 },
      { period: 'Q2', team1: 13, team2: 18 },
      { period: 'Q3', team1: 22, team2: 12 },
      { period: 'Q4', team1: 17, team2: 12 },
    ],
    starPlayer: {
      name: 'Ray Gamble',
      number: '#8',
      team: 'San Diego Strykers',
      position: 'G • Unbeaten #1',
      statline: '19 PTS (8-14 FG) • 7 REB • 3 AST | Hinton: 10 PTS, 7 REB, 8 AST',
      highlightPill: '56% FG • 60% 3PT • UNBEATEN 8-0',
      image: sdsVsCalNov19Img,
    },
    keyStats: [
      { label: 'Blistering Shooting', value: '56% FG / 60% 3PT', desc: 'Strykers hit 31/55 FG & 9/15 from deep' },
      { label: '2nd Half Lockdown', value: '39 - 24 SDS', desc: 'Held Stallions to 12 PTS in both Q3 & Q4' },
      { label: 'Elite Playmaking', value: '24 - 14 AST', desc: 'Hinton (8 AST) & Gray (7 AST) led 24 team assists' },
    ],
    secondaryPerformers: [
      { name: 'Ben Best', team: 'SDS', stat: '14 PTS (4-5 FG, 3-4 3PT, 3-4 FT), 2 AST, 0 TO' },
      { name: 'A.J. Hinton', team: 'SDS', stat: '10 PTS (2-4 3PT), 7 REB, 8 AST, 1 STL, 1 BLK' },
      { name: 'DeAnte Gray', team: 'SDS', stat: '8 PTS, 7 REB (2 OR), 7 AST, 1 STL, 0 TO' },
      { name: 'George Madsen', team: 'SAC', stat: '15 PTS (7-14 FG), 3 REB, 3 AST, 2 STL' },
      { name: 'Adrian Pognotti', team: 'SAC', stat: '10 PTS, 9 REB (5 OR), 2 BLK, 0 TO' },
    ],
    badgeColor: 'from-amber-600/30 to-emerald-500/20 border-amber-500/40 text-amber-300',
    tagIcon: 'sparkles',
    tagText: 'DEC 9 • UNBEATEN 8-0 JUGGERNAUT',
  },
  {
    id: 'game-45',
    articleId: 's4-g45-dynamics-sweep-enterprise-4th-qtr-surge',
    date: 'Dec 6 • Season 4',
    headline: 'McMichael (23) & Rush (19) Drain 12 Team Threes to Sweep Enterprise 78-72',
    subheadline: 'LA pours in 29 fourth-quarter points and shoots 46% from deep (12-26) to overcome Daugherty’s 16/10 double-double',
    narrative:
      'Deadlocked 49-49 entering the fourth quarter, Los Angeles erupted for 29 final-frame points to sweep Golden State and climb to 7-3. Jack McMichael Jr. (23 PTS, 4-8 3PT) and R.J. Rush (19 PTS, 5-5 FT) combined for 42 points, Mo Alexander grabbed 9 boards, and LA’s 12-of-26 three-point shooting overcame Carlton Daugherty (16 PTS, 10 AST, 3 BLK) and Cameron Barkley (11 REB).',
    winner: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 78,
      record: '7-3 (3rd)',
      isHome: true,
    },
    loser: {
      id: 'golden-state-enterprise',
      name: 'Golden State Enterprise',
      score: 72,
      record: '3-4 (6th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 17, team2: 15 },
      { period: 'Q2', team1: 19, team2: 15 },
      { period: 'Q3', team1: 13, team2: 19 },
      { period: 'Q4', team1: 29, team2: 23 },
    ],
    starPlayer: {
      name: 'Jack McMichael Jr.',
      number: '#1',
      team: 'Los Angeles Dynamics',
      position: 'PG • All-Star Guard',
      statline: '23 PTS (8-14 FG, 4-8 3PT, 3-3 FT) • 2 STL • 1 BLK | Rush: 19 PTS (5-5 FT)',
      highlightPill: '12/26 3PT (46%) • 29-PT 4TH QUARTER',
      image: laVsSacNov22Img,
    },
    keyStats: [
      { label: 'Three-Point Edge', value: '12/26 vs 5/19', desc: 'LA outscored Enterprise by 21 from beyond the arc' },
      { label: '4th Qtr Shootout', value: '29 - 23 LA', desc: 'Broke 49-49 tie after 3rd quarter to seal sweep' },
      { label: 'Glass Control', value: '38 - 33 LA', desc: 'Mo Alexander (9 REB, 4 AST) anchored LA’s interior' },
    ],
    secondaryPerformers: [
      { name: 'R.J. Rush', team: 'LA', stat: '19 PTS (6-16 FG, 2-5 3PT, 5-5 FT), 2 AST' },
      { name: 'Mo Alexander', team: 'LA', stat: '4 PTS, 9 REB (2 OR), 4 AST, 1 STL, 1 BLK' },
      { name: 'Carlton Daugherty', team: 'GSE', stat: '16 PTS (3-3 FT), 10 AST, 3 BLK, 1 STL, 1 TO' },
      { name: 'J. Thompson / C. Bryant', team: 'GSE', stat: '12 PTS each (4-5 combined 3PT)' },
      { name: 'Cameron Barkley', team: 'GSE', stat: '2 PTS, 11 REB (3 OR), 2 STL, 1 BLK' },
    ],
    badgeColor: 'from-blue-600/30 to-purple-500/20 border-blue-500/40 text-blue-300',
    tagIcon: 'zap',
    tagText: 'DEC 6 • HOME-AND-HOME SWEEP',
  },
  {
    id: 'game-44',
    articleId: 's4-g44-admirals-defeat-vipers-dec5',
    date: 'Dec 5 • Season 4',
    headline: 'Admirals Survive Wild 19-4 4th-Quarter Rally to Clip Vipers 67-66',
    subheadline: 'Sirven (14 PTS, 7 AST, 3 STL) & Howard (14 PTS) build 18-pt cushion before ANA hangs on despite 4-pt 4th quarter',
    narrative:
      'Anaheim led 63-47 through three quarters (18-point peak lead) before going ice-cold in a bizarre 4-point fourth quarter as Long Beach roared back 19-4. Stephan Sirven (14 PTS, 7 AST, 3 STL), Tracy Howard (14 PTS, 2-3 3PT), and just 6 team turnovers barely preserved Anaheim’s second straight road win over R. Dunleavy (16 PTS) and Grok Wilkens (13 PTS, 6 REB).',
    winner: {
      id: 'anaheim-admirals',
      name: 'Anaheim Admirals',
      score: 67,
      record: '3-4 (Won 2)',
      isHome: false,
    },
    loser: {
      id: 'long-beach-vipers',
      name: 'Long Beach Vipers',
      score: 66,
      record: '0-5',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 24, team2: 19 },
      { period: 'Q2', team1: 18, team2: 14 },
      { period: 'Q3', team1: 21, team2: 14 },
      { period: 'Q4', team1: 4, team2: 19 },
    ],
    starPlayer: {
      name: 'Stephan Sirven',
      number: '#23',
      team: 'Anaheim Admirals',
      position: 'SF • Admirals Leader',
      statline: '14 PTS (5-9 FG, 4-4 FT) • 7 AST • 4 REB • 3 STL | Howard: 14 PTS (2-3 3PT)',
      highlightPill: 'SURVIVED 19-4 4TH QTR • 1-PT ESCAPE',
      image: sjVsAnaCoverImg,
    },
    keyStats: [
      { label: 'Turnover Discipline', value: '6 vs 12 TOs', desc: 'Anaheim’s 9 steals & 6 turnovers saved the 1-pt win' },
      { label: 'Perimeter Efficiency', value: '7/15 3PT (47%)', desc: 'Shot 48% FG overall to build 63-47 lead after Q3' },
      { label: 'Wild 4th Quarter', value: '19 - 4 LB', desc: 'Vipers went 13-13 FT & nearly erased 18-point deficit' },
    ],
    secondaryPerformers: [
      { name: 'Tracy Howard', team: 'ANA', stat: '14 PTS (6-12 FG, 2-3 3PT), 3 AST, 0 TO' },
      { name: 'J. Wingate', team: 'ANA', stat: '9 PTS (4-5 FG, 1-2 3PT), 1 STL, 1 BLK' },
      { name: 'R. Dunleavy', team: 'LB', stat: '16 PTS (6-9 FG, 2-3 3PT, 2-2 FT), 2 STL, 0 TO' },
      { name: 'Grok Wilkens', team: 'LB', stat: '13 PTS (2-5 3PT, 3-3 FT), 6 REB (3 OR), 3 AST' },
      { name: 'Maxwell Mayo', team: 'LB', stat: '7 PTS (3-3 FG, 1-1 3PT), 4 AST, 3 REB' },
    ],
    badgeColor: 'from-cyan-600/30 to-teal-500/20 border-cyan-500/40 text-cyan-300',
    tagIcon: 'shield',
    tagText: 'DEC 5 • 1-POINT ROAD ESCAPE',
  },
  {
    id: 'game-43',
    articleId: 's4-g43-admirals-top-knights-sirven-howard',
    date: 'Dec 3 • Season 4',
    headline: 'Sirven (17) & Howard (13) Lift Admirals Past Knights 67-59',
    subheadline: 'Anaheim dominates paint 32-20 and turns 17 SF turnovers into a road victory while dropping the Knights to 0-9',
    narrative:
      'Stephan Sirven shot 7-of-10 for 17 points and 3 assists while Tracy Howard added 13 points and 6 rebounds (4 offensive) as Anaheim owned the paint 32-20 and closed out a 22-18 fourth quarter. Ed Burks (16 PTS), Erik Higgins (12 PTS, 2 BLK), Gheorghe Stefan (11 PTS), and Damian Gilmore (9 PTS, 8 REB, 6 AST) paced San Francisco.',
    winner: {
      id: 'anaheim-admirals',
      name: 'Anaheim Admirals',
      score: 67,
      record: '2-4',
      isHome: false,
    },
    loser: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      score: 59,
      record: '0-9',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 21, team2: 18 },
      { period: 'Q2', team1: 12, team2: 8 },
      { period: 'Q3', team1: 12, team2: 15 },
      { period: 'Q4', team1: 22, team2: 18 },
    ],
    starPlayer: {
      name: 'Stephan Sirven',
      number: '#23',
      team: 'Anaheim Admirals',
      position: 'SF • Admirals Leader',
      statline: '17 PTS (7-10 FG, 2-2 FT) • 3 AST • 2 REB | Howard: 13 PTS, 6 REB (4 OR)',
      highlightPill: '70% FG • 32-20 PAINT DOMINANCE',
      image: ktVsSfImg,
    },
    keyStats: [
      { label: 'Paint Dominance', value: '32 - 20 ANA', desc: 'Admirals attacked the rim and shot 47% FG' },
      { label: 'Turnovers Forced', value: '17 SF TOs', desc: 'Anaheim protected the ball (12 TO) & led 6-0 fast break' },
      { label: 'Bench Lift', value: '19 - 13 ANA', desc: 'E. Ferguson (7 PTS, 2-2 FG, 4 REB, 3 AST) sparked 2nd unit' },
    ],
    secondaryPerformers: [
      { name: 'Tracy Howard', team: 'ANA', stat: '13 PTS (5-10 FG), 6 REB (4 OR), 1 BLK' },
      { name: 'Pete Dantley', team: 'ANA', stat: '9 PTS (4-6 FG), 3 AST, 1 BLK, 0 TO' },
      { name: 'J. Wingate', team: 'ANA', stat: '5 PTS, 5 REB, 3 BLK' },
      { name: 'Ed Burks', team: 'SF', stat: '16 PTS (5-10 FG, 2-4 3PT), 3 REB' },
      { name: 'Damian Gilmore', team: 'SF', stat: '9 PTS, 8 REB, 6 AST, 2 STL' },
    ],
    badgeColor: 'from-cyan-600/30 to-orange-500/20 border-cyan-500/40 text-cyan-300',
    tagIcon: 'shield',
    tagText: 'DEC 3 • ROAD GRIND WIN',
  },
  {
    id: 'game-42',
    articleId: 's4-g42-reds-rout-mad-dogs-marai-20-reb-roberts',
    date: 'Dec 3 • Season 4',
    headline: 'Marai’s 16/20 Monster & Roberts (19) Bury Mad Dogs 80-46',
    subheadline: 'Five Reds hit double figures as California shoots 52% from three (11-21) and crushes Fresno 44-21 on the glass',
    narrative:
      'California opened 25-9 and closed 27-14 in a 34-point road demolition at Fresno. Andor Marai grabbed 20 rebounds by himself alongside 16 points (4-5 FG, 2-3 3PT, 6-7 FT), Stan Roberts netted 19 (4-6 3PT), Donald Rodman posted 12 points, 8 rebounds, and 3 blocks, and Malik GPT Holman (11 PTS, 5-6 FG) and Kyle Robinson (10 PTS) rounded out five double-figure scorers.',
    winner: {
      id: 'california-reds',
      name: 'California Reds',
      score: 80,
      record: '7-5',
      isHome: false,
    },
    loser: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 46,
      record: '4-5',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 25, team2: 9 },
      { period: 'Q2', team1: 15, team2: 17 },
      { period: 'Q3', team1: 13, team2: 6 },
      { period: 'Q4', team1: 27, team2: 14 },
    ],
    starPlayer: {
      name: 'Andor Marai',
      number: '#44',
      team: 'California Reds',
      position: 'C • 93 OVR',
      statline: '16 PTS (4-5 FG, 2-3 3PT, 6-7 FT) • 20 REB (5 OR) • 2 AST | Roberts: 19 PTS (4-6 3PT)',
      highlightPill: '20 REBOUNDS • +34 ROAD BLOWOUT',
      image: aMaraiS4_1Img,
    },
    keyStats: [
      { label: 'Glass Demolition', value: '44 - 21 CAL', desc: 'Marai’s 20 boards nearly matched Fresno’s entire team (21)' },
      { label: 'Hot Perimeter', value: '11/21 3PT (52%)', desc: 'Reds shot 53% FG overall while holding Fresno to 32%' },
      { label: 'Bench & Passing', value: '22-7 / 16-5 AST', desc: 'Casey Gibson dished 5 AST (0 TO) as CAL led by 36' },
    ],
    secondaryPerformers: [
      { name: 'Stan Roberts', team: 'CAL', stat: '19 PTS (7-13 FG, 4-6 3PT), 4 REB, 2 AST' },
      { name: 'Donald Rodman', team: 'CAL', stat: '12 PTS (6-9 FG), 8 REB, 3 BLK, 2 AST' },
      { name: 'Malik GPT Holman', team: 'CAL', stat: '11 PTS (5-6 FG, 1-1 3PT), 2 REB, 0 TO' },
      { name: 'Kyle Robinson', team: 'CAL', stat: '10 PTS (4-8 FG, 2-5 3PT), 1 BLK' },
      { name: 'Lloyd Boomer', team: 'FRE', stat: '16 PTS (7-22 FG), 3 REB, 1 AST' },
    ],
    badgeColor: 'from-red-600/30 to-rose-500/20 border-red-500/40 text-red-300',
    tagIcon: 'flame',
    tagText: 'DEC 3 • 20-REB MASTERCLASS',
  },
  {
    id: 'game-41',
    articleId: 's4-g41-dynamics-edge-enterprise-rush-mcmichael',
    date: 'Dec 1 • Season 4',
    headline: 'Rush (25) & McMichael (19) Carry Dynamics Past Enterprise 56-50',
    subheadline: 'LA’s star backcourt combines for 44 of team’s 56 points while holding Carlton Daugherty to 10 in gritty road win',
    narrative:
      'Los Angeles broke open a tight defensive battle with a 24-12 second quarter and held off Golden State’s 20-11 fourth-quarter charge behind 44 combined points from R.J. Rush (25 PTS, 10-16 FG, 3-6 3PT) and Jack McMichael Jr. (19 PTS, 4-6 3PT). Mo Alexander contributed 6 rebounds, 5 assists, and 2 steals, while LA shot 47% from deep (9-19) and 100% at the line (7-7).',
    winner: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 56,
      record: '6-3',
      isHome: false,
    },
    loser: {
      id: 'golden-state-enterprise',
      name: 'Golden State Enterprise',
      score: 50,
      record: '3-3',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 8, team2: 9 },
      { period: 'Q2', team1: 24, team2: 12 },
      { period: 'Q3', team1: 13, team2: 9 },
      { period: 'Q4', team1: 11, team2: 20 },
    ],
    starPlayer: {
      name: 'R.J. Rush',
      number: '#23',
      team: 'Los Angeles Dynamics',
      position: 'SG • Dynamics Scorer',
      statline: '25 PTS (10-16 FG, 3-6 3PT, 2-2 FT) • 4 REB (3 OR) | McMichael Jr.: 19 PTS (4-6 3PT)',
      highlightPill: '44 PTS FROM DUO • 78.6% OF LA SCORING',
      image: rjRush1Img,
    },
    keyStats: [
      { label: '2nd Qtr Separation', value: '24 - 12 LA', desc: 'Built 15-point lead entering Q4 to survive GS rally' },
      { label: 'Perimeter & FT', value: '9/19 3PT • 7/7 FT', desc: 'LA shot 47% from deep & perfect at charity stripe' },
      { label: 'Daugherty Held Down', value: '10 PTS (0-2 3PT)', desc: 'Dynamics defense cooled off Nov POTM; 10-2 2nd Chance' },
    ],
    secondaryPerformers: [
      { name: 'Jack McMichael Jr.', team: 'LA', stat: '19 PTS (6-11 FG, 4-6 3PT, 3-3 FT), 3 AST, 2 STL' },
      { name: 'Mo Alexander', team: 'LA', stat: '6 REB (3 OR), 5 AST, 2 STL' },
      { name: 'J. Thompson', team: 'GSE', stat: '13 PTS (2-3 3PT, 5-7 FT), 3 REB, 1 STL, 1 BLK' },
      { name: 'Carlton Daugherty', team: 'GSE', stat: '10 PTS (4-8 FG, 2-2 FT), 2 AST' },
      { name: 'King Jordan', team: 'GSE', stat: '5 PTS, 3 OR, 3 BLK' },
    ],
    badgeColor: 'from-purple-600/30 to-amber-500/20 border-purple-500/40 text-purple-300',
    tagIcon: 'zap',
    tagText: 'DEC 1 • BACKCOURT TAKEOVER',
  },
  {
    id: 'game-40',
    articleId: 's4-g40-renegades-roll-mad-dogs-dean-29',
    date: 'Dec 1 • Season 4',
    headline: 'Dean Drops 29 on 13-15 FG as Renegades Stay Perfect at 8-0',
    subheadline: 'Oakland rolls wire-to-wire 81-63 over Fresno behind 23 assists, 52% FG shooting, and zero deficits all night',
    narrative:
      'Jamar Dean missed only two shots all night (29 PTS, 13-15 FG, 3-3 3PT, 3 STL) as undefeated Oakland rolled past Fresno 81-63 without ever trailing. Alonzo Reece stuffed the box score (12 PTS, 7-7 FT, 6 REB, 7 AST, 0 TO), Joshua Bowen dished 8 assists (0 TO), C. Marks grabbed 9 boards, and Anthony Woods (13 PTS) and K. McLeod (11 PTS) rounded out four double-figure scorers.',
    winner: {
      id: 'oakland-renegades',
      name: 'Oakland Renegades',
      score: 81,
      record: '8-0 (2nd)',
      isHome: true,
    },
    loser: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 63,
      record: '4-4',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 21, team2: 17 },
      { period: 'Q2', team1: 21, team2: 13 },
      { period: 'Q3', team1: 21, team2: 22 },
      { period: 'Q4', team1: 18, team2: 11 },
    ],
    starPlayer: {
      name: 'Jamar Dean',
      number: '#7',
      team: 'Oakland Renegades',
      position: 'SG • Unbeaten Leader',
      statline: '29 PTS (13-15 FG, 3-3 3PT) • 3 STL • 2 REB | Reece: 12 PTS, 6 REB, 7 AST',
      highlightPill: '86.7% FG • WIRE-TO-WIRE 8-0',
      image: jamarDean1Img,
    },
    keyStats: [
      { label: 'Elite Shooting', value: '52% FG • 93% FT', desc: '30/58 FG, 7/16 3PT (44%), 14/15 FT; 18-0 Biggest Lead' },
      { label: 'Ball Movement', value: '23 - 10 AST', desc: 'Bowen (8 AST, 0 TO) & Reece (7 AST, 0 TO) ran the show' },
      { label: 'Board Control', value: '38 - 26 REB', desc: 'C. Marks (9 REB) & Reece (6 REB) powered +12 glass edge' },
    ],
    secondaryPerformers: [
      { name: 'Anthony Woods', team: 'OAK', stat: '13 PTS (5-13 FG, 2-2 FT), 3 REB' },
      { name: 'Alonzo Reece', team: 'OAK', stat: '12 PTS (7-7 FT), 6 REB (4 OR), 7 AST, 0 TO' },
      { name: 'Joshua Bowen', team: 'OAK', stat: '3 PTS, 3 REB, 8 AST, 0 TO' },
      { name: 'Lloyd Boomer', team: 'FRE', stat: '19 PTS (9-15 FG, 1-2 3PT), 2 AST' },
      { name: 'Luke Davidson', team: 'FRE', stat: '13 PTS (5-12 FG, 2-2 FT)' },
    ],
    badgeColor: 'from-emerald-600/30 to-amber-500/20 border-emerald-500/40 text-emerald-300',
    tagIcon: 'sparkles',
    tagText: 'DEC 1 • UNBEATEN 8-0 CLINIC',
  },
  {
    id: 'game-39',
    articleId: 's4-g39-sabrewolves-upset-dynamics-barnes-taylor-creek',
    date: 'Nov 29 • Season 4',
    headline: 'Sabrewolves Stun Dynamics Wire-to-Wire 67-56',
    subheadline: 'Barnes (16), Taylor (14), Creek (13) & Hood (11) fuel 43-26 halftime blitz and 2-foul defensive clinic to pull SD to 3-3',
    narrative:
      'San Diego never trailed (18-point peak lead) and committed just two team fouls all night, snapping Los Angeles’ four-game win streak behind Kirk Barnes (16 PTS, 3 AST, 4-4 FT), Wes Taylor (14 PTS, 4 AST, 6-6 FT), Andre Creek (13 PTS, 8 REB, 2 STL), and Kurt Hood (11 PTS, 6 REB). Mo Alexander led LA with 14 points (7-9 FG), 8 rebounds, and 3 blocks.',
    winner: {
      id: 'san-diego-sabrewolves',
      name: 'San Diego Sabrewolves',
      score: 67,
      record: '3-3 (7th)',
      isHome: true,
    },
    loser: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 56,
      record: '5-3 (3rd)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 20, team2: 12 },
      { period: 'Q2', team1: 23, team2: 14 },
      { period: 'Q3', team1: 12, team2: 17 },
      { period: 'Q4', team1: 12, team2: 13 },
    ],
    starPlayer: {
      name: 'Kirk Barnes',
      number: '#5',
      team: 'San Diego Sabrewolves',
      position: 'PG/SG • 93 OVR',
      statline: '16 PTS (4-4 FT) • 3 AST • 1 BLK | Creek: 13 PTS, 8 REB • Taylor: 14 PTS, 4 AST',
      highlightPill: 'WIRE-TO-WIRE UPSET • ONLY 2 TEAM FOULS',
      image: '/assets/aistudio/NBA_2K26_2026-12-10_21-22-06_ceb45cfe.webp',
    },
    keyStats: [
      { label: '1st Half Surge', value: '43 - 26 SD', desc: '20-12 Q1 & 23-14 Q2; 18-pt biggest lead' },
      { label: 'Team Fouls', value: '2 - 8 SD', desc: 'Historic discipline; 11/14 FT vs 4/4 FT' },
      { label: '3PT Defense & Glass', value: '20% / 34-28', desc: 'Held LA to 4/20 3PT & won boards +6' },
    ],
    secondaryPerformers: [
      { name: 'Wes Taylor', team: 'SD', stat: '14 PTS (4-8 FG, 6-6 FT), 2 REB, 4 AST, 1 STL, 1 BLK' },
      { name: 'Andre Creek', team: 'SD', stat: '13 PTS (6-9 FG, 1-2 3PT), 8 REB, 2 STL' },
      { name: 'Kurt Hood', team: 'SD', stat: '11 PTS (5-7 FG), 6 REB (3 OR), 1 AST, 1 STL' },
      { name: 'Mo Alexander', team: 'LA', stat: '14 PTS (7-9 FG), 8 REB, 3 AST, 3 BLK' },
      { name: 'Jack McMichael Jr.', team: 'LA', stat: '10 PTS (4-16 FG, 2-11 3PT), 4 REB, 7 AST' },
    ],
    badgeColor: 'from-slate-600/30 to-amber-500/20 border-amber-500/40 text-amber-300',
    tagIcon: 'shield',
    tagText: 'NOV 29 • WIRE-TO-WIRE UPSET',
    youtubeUrl: 'https://www.youtube.com/watch?v=4geD-ZONOKM',
  },
  {
    id: 'game-38',
    articleId: 's4-g38-reds-rout-knights-marai-22-21-record',
    date: 'Nov 28 • Season 4',
    headline: 'Marai Ties CCH Rebound Record (21) as Reds Rout Knights',
    subheadline: 'California dominates paint (40-28) & glass (41-25) behind Marai’s 22-point, 21-rebound masterpiece to move to 6-5',
    narrative: 'Andor Marai matched Adrian Pognotti’s all-time CCH single-game record with 21 rebounds alongside 22 points (11-15 FG) and 4 assists, while Stan Roberts added 14 points (3-7 3PT) and Malik GPT Holman swatted 4 blocks in a 69-47 road rout over San Francisco.',
    winner: {
      id: 'california-reds',
      name: 'California Reds',
      score: 69,
      record: '6-5',
      isHome: false,
    },
    loser: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      score: 47,
      record: '0-8',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 17, team2: 9 },
      { period: 'Q2', team1: 14, team2: 14 },
      { period: 'Q3', team1: 18, team2: 15 },
      { period: 'Q4', team1: 20, team2: 9 },
    ],
    starPlayer: {
      name: 'Andor Marai',
      number: '44',
      team: 'California Reds',
      position: 'C',
      statline: '22 PTS (11-15 FG) • 21 REB (4 OR) • 4 AST • 2 STL • 1 BLK',
      highlightPill: 'TIED ALL-TIME CCH RECORD • 21 REB',
      image: '/assets/aistudio/NBA_2K26_2026-12-03_23-06-02_d1f0632c.webp',
    },
    keyStats: [
      { label: 'Field Goal %', value: '53% vs 37%', desc: 'Reds 28/53 FG (59% in 2nd half)' },
      { label: 'Paint & 2nd Chance', value: '40-28 / 12-2', desc: 'Complete interior control by CAL' },
      { label: 'Rebounds & Blocks', value: '41-25 / 9-2', desc: 'Marai 21 REB • Holman 4 BLK' },
    ],
    secondaryPerformers: [
      { name: 'Stan Roberts', team: 'CAL', stat: '14 PTS (5-9 FG, 3-7 3PT), 3 AST, 1 STL' },
      { name: 'Jadon Gordon', team: 'CAL', stat: '9 PTS (4-9 FG), 4 REB, 1 STL, 1 BLK' },
      { name: 'Malik GPT Holman', team: 'CAL', stat: '4 PTS (2-2 FG), 4 BLK, 2 AST' },
      { name: 'Ed Burks', team: 'SF', stat: '13 PTS (5-15 FG, 1-5 3PT), 2 AST' },
      { name: 'Erik Higgins', team: 'SF', stat: '9 PTS (4-7 FG, 1-1 3PT), 5 REB, 4 AST, 0 TO' },
    ],
    badgeColor: 'from-red-500/20 to-amber-500/20 border-red-500/40 text-red-300',
    tagIcon: 'flame',
    tagText: 'NOV 28 • 21-REB RECORD TIED',
    youtubeUrl: 'https://www.youtube.com/watch?v=1CYB4Mevkg0',
  },
  {
    id: 'game-37',
    articleId: 's4-g37-renegades-outlast-enterprise-reece-daugherty-44',
    date: 'Nov 28 • Season 4',
    headline: 'Oakland Renegades 70, Golden State Enterprise 63',
    subheadline: 'Alonzo Reece Scores 29 (9-12 FG, 5-6 3PT) & Bench Blitz (22-4) Keeps Oakland 7-0 Despite Carlton Daugherty’s 44 PTS',
    narrative:
      'The Oakland Renegades (7-0) remained undefeated atop the CCH standings with a 70-63 home victory over the Golden State Enterprise (3-2). Alonzo Reece poured in 29 points on 9-of-12 shooting (5-6 3PT, 6-6 FT) with 4 rebounds and 2 blocks, while Jaycee Moon sparked a 22-4 bench scoring edge with 11 points and Oakland closed on a 20-14 fourth quarter. Golden State rookie Carlton Daugherty erupted for a Season 4-high 44 points (16-31 FG, 7-16 3PT, 5-5 FT) alongside Cameron Barkley’s 9 points and 14 rebounds (7 offensive), but the rest of the Enterprise roster combined for just 10 points.',
    winner: {
      id: 'oakland-renegades',
      name: 'Oakland Renegades',
      score: 70,
      record: '7-0 (T-1st)',
      isHome: true,
    },
    loser: {
      id: 'golden-state-enterprise',
      name: 'Golden State Enterprise',
      score: 63,
      record: '3-2 (6th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 15, team2: 15 },
      { period: 'Q2', team1: 18, team2: 16 },
      { period: 'Q3', team1: 17, team2: 18 },
      { period: 'Q4', team1: 20, team2: 14 },
    ],
    starPlayer: {
      name: 'Alonzo Reece',
      number: '#22',
      team: 'Oakland Renegades',
      position: 'PG/SG',
      statline: '29 PTS (9-12 FG, 5-6 3PT, 6-6 FT) • 4 REB • 2 BLK • 0 FLS',
      highlightPill: 'POTG 29 PTS • Oakland Moves to 7-0',
      image: '/assets/aistudio/NBA_2K26_2026-12-03_22-10-55_5c0865dd.webp',
    },
    keyStats: [
      { label: 'Alonzo Reece (OAK)', value: '29 PTS, 5-6 3PT', desc: '9-12 FG, 6-6 FT, 4 REB, 2 BLK as POTG' },
      { label: 'Carlton Daugherty (GS)', value: '44 PTS, 7-16 3PT', desc: 'Season 4 scoring high (16-31 FG, 5-5 FT)' },
      { label: 'Bench Scoring', value: '22 - 4 OAK', desc: 'Jaycee Moon (11 PTS) & Shaun Perry (7 REB) fueled depth' },
      { label: '4th Quarter Close', value: '20 - 14 OAK', desc: 'Renegades shot 46% FG, 7-8 FT with 4 BLK in Q4' },
    ],
    secondaryPerformers: [
      { name: 'Carlton Daugherty', team: 'GS', stat: '44 PTS, 2 REB, 1 STL, 2 BLK (16-31 FG, 7-16 3PT, 5-5 FT)' },
      { name: 'Cameron Barkley', team: 'GS', stat: '9 PTS, 14 REB (7 OR), 4 AST, 1 STL, 1 BLK (4-7 FG)' },
      { name: 'Jaycee Moon', team: 'OAK', stat: '11 PTS in 10 MIN off bench (4-7 FG, 1-2 3PT)' },
      { name: 'Jamar Dean', team: 'OAK', stat: '8 PTS (6-6 FT), 2 REB, 6 AST' },
    ],
    badgeColor: 'from-amber-600 to-slate-900',
    tagIcon: 'flame',
    tagText: 'Reece 29 PTS vs. Daugherty 44 PTS • OAK 7-0',
    youtubeUrl: 'https://www.youtube.com/watch?v=RgQqbS5QfNo',
  },
  {
    id: 'game-36',
    articleId: 's4-g36-strykers-stay-unbeaten-vipers-hinton',
    date: 'Nov 26 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=bsyaMcrToY4',
    headline: 'San Diego Strykers 79, Long Beach Vipers 69',
    subheadline: 'Strykers Stay Unbeaten (7-0) Behind A.J. Hinton’s 19 PTS (5-11 3PT), 24 Team Assists & Just 3 Turnovers',
    narrative:
      'The San Diego Strykers (7-0) protected home court with a wire-to-wire 79-69 win over the Long Beach Vipers (0-4). San Diego buried 11-of-28 threes and dished 24 assists against only 3 turnovers behind A.J. Hinton (19 PTS, 7 REB, 5 AST, 2 BLK), Ray Gamble (16 PTS, 4-8 3PT, 6 AST), DeAnte Gray (14 PTS, 8 REB, 5 AST), and Ben Best (11 PTS, 4-5 FG). New signing Edmond Reynolds debuted with 2 points and 3 rebounds, while Grok Wilkens paced Long Beach with 17 points and 7 rebounds.',
    winner: {
      id: 'san-diego-strykers',
      name: 'San Diego Strykers',
      score: 79,
      record: '7-0 (1st)',
      isHome: true,
    },
    loser: {
      id: 'long-beach-vipers',
      name: 'Long Beach Vipers',
      score: 69,
      record: '0-4 (11th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 25, team2: 14 },
      { period: 'Q2', team1: 22, team2: 18 },
      { period: 'Q3', team1: 14, team2: 19 },
      { period: 'Q4', team1: 18, team2: 18 },
    ],
    starPlayer: {
      name: 'A.J. Hinton',
      number: '#21',
      team: 'San Diego Strykers',
      position: 'SG/PG • 99 OVR',
      statline: '19 PTS • 7 REB • 5 AST • 2 BLK • 0 TO (5-11 3PT)',
      highlightPill: 'POTG • 7-0 Strykers • 5 Threes',
      image: ajHintonVsVipersImg,
    },
    keyStats: [
      { label: 'A.J. Hinton (SDS)', value: '19 PTS, 5-11 3PT', desc: '7 REB, 5 AST, 2 BLK with 0 turnovers' },
      { label: 'Ray Gamble (SDS)', value: '16 PTS, 6 AST', desc: '4-8 3PT fueling 24 team assists' },
      { label: 'Three-Point Edge', value: '11/28 vs 2/16', desc: 'Strykers shot 39% from deep vs Vipers 12%' },
      { label: 'Ball Security', value: '3 TO (SDS)', desc: 'Only 3 turnovers all game; led by as many as 19' },
    ],
    secondaryPerformers: [
      { name: 'DeAnte Gray', team: 'SDS', stat: '14 PTS, 8 REB, 5 AST, 0 TO (6-11 FG)' },
      { name: 'Ben Best', team: 'SDS', stat: '11 PTS, 4 AST, 1 BLK (4-5 FG, 1-1 3PT)' },
      { name: 'Edmond Reynolds', team: 'SDS', stat: '2 PTS, 3 REB (1-1 FG • Strykers Debut)' },
      { name: 'Grok Wilkens', team: 'LB', stat: '17 PTS, 7 REB, 1 BLK (5-11 FG)' },
      { name: 'Rickey Dunleavy', team: 'LB', stat: '14 PTS, 3 AST, 2 STL (4-10 FG)' },
      { name: 'Ronald Brady', team: 'LB', stat: '11 PTS, 3 REB, 2 AST (4-7 FG)' },
    ],
    badgeColor: 'from-amber-600 to-slate-900',
    tagIcon: 'flame',
    tagText: 'Strykers Move to 7-0',
  },
  {
    id: 'game-35',
    articleId: 's4-g34-dynamics-blow-out-admirals-mcmichael',
    date: 'Nov 26 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=GV5wifEcABw',
    headline: 'Los Angeles Dynamics 70, Anaheim Admirals 43',
    subheadline: 'McMichael Jr. Drops 25 PTS (6-13 3PT) & Alexander Goes 7-8 FG as Dynamics Win 4th Straight',
    narrative:
      'The Los Angeles Dynamics (5-2) rolled to a fourth straight win with a 70-43 road dismantling of the Anaheim Admirals (1-4). LA jumped out 25-13 in Q1 on 6-of-9 three-point shooting with zero turnovers and led 40-22 at the half. Jack McMichael Jr. paced all scorers with 25 points (6-13 3PT) and 5 assists, Mo Alexander chipped in 15 points (7-8 FG) and 8 rebounds, Reggie Forte logged 4 steals and 2 blocks, and newcomer Ronnie George debuted with 2 points and 2 assists.',
    winner: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 70,
      record: '5-2 (3rd)',
      isHome: false,
    },
    loser: {
      id: 'anaheim-admirals',
      name: 'Anaheim Admirals',
      score: 43,
      record: '1-4 (10th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 25, team2: 13 },
      { period: 'Q2', team1: 15, team2: 9 },
      { period: '2H', team1: 30, team2: 21 },
    ],
    starPlayer: {
      name: 'Jack McMichael Jr.',
      number: '#14',
      team: 'Los Angeles Dynamics',
      position: 'PG/SG • 97 OVR',
      statline: '25 PTS • 6-13 3PT • 5 AST (20 MIN) | Alexander: 15 PTS, 8 REB (7-8 FG)',
      highlightPill: '25 PTS • 6 Threes • 4-Game Win Streak',
      image: jackMcMichaelJrVsAnaheimImg,
    },
    keyStats: [
      { label: 'Jack McMichael Jr. (LA)', value: '25 PTS, 6-13 3PT', desc: 'Added 5 assists in 20 minutes' },
      { label: 'Mo Alexander (LA)', value: '15 PTS, 8 REB', desc: '7-8 FG (1-1 3PT) with 0 turnovers' },
      { label: 'Opening Blitz (Q1)', value: '25 - 13 LA', desc: '6-9 3PT, 10 fast-break points, 0 turnovers' },
      { label: 'Reggie Forte (LA)', value: '4 STL, 2 BLK', desc: 'Helped hold every Admiral under 10 points' },
    ],
    secondaryPerformers: [
      { name: 'Mo Alexander', team: 'LA', stat: '15 PTS, 8 REB, 2 AST (7-8 FG, 1-1 3PT)' },
      { name: 'R.J. Rush', team: 'LA', stat: '8 PTS, 2 REB, 4 AST, 1 STL (4-9 FG)' },
      { name: 'Robert Riley', team: 'LA', stat: '5 PTS, 7 REB, 2 AST, 2 STL, 1 BLK' },
      { name: 'Ronnie George', team: 'LA', stat: '2 PTS, 2 AST (7 MIN • Dynamics Debut)' },
      { name: 'Pete Dantley', team: 'ANA', stat: '8 PTS, 3 REB, 1 STL, 2 BLK (2-5 FG)' },
      { name: 'Tracy Howard', team: 'ANA', stat: '7 PTS, 6 REB, 3 AST (2-6 FG)' },
    ],
    badgeColor: 'from-blue-600 to-slate-900',
    tagIcon: 'zap',
    tagText: 'Dynamics 5-2 • 27-Pt Road Rout',
  },
  {
    id: 'game-35b',
    articleId: 's4-g35-stallions-rally-past-mad-dogs-pognotti-21-reb-record',
    date: 'Nov 26 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=tpFwKlWrOwg',
    headline: 'Sacramento Stallions 53, Fresno Mad Dogs 46',
    subheadline: 'Adrian Pognotti Shatters All-Time CCH Record with 21 Rebounds (26 PTS) in 33-19 2nd-Half Comeback',
    narrative:
      'Adrian Pognotti authored a historic masterpiece with 26 points (11-17 FG, 2-2 3PT) and an all-time CCH single-game record 21 rebounds—breaking Cameron Barkley’s five-day-old mark of 18—to power Sacramento past Fresno 53-46. Trailing 27-20 at halftime, the Stallions erupted for a 33-19 second half on 62% shooting and a 22-2 edge in paint points while clamping Lloyd Boomer to 1-of-11 shooting.',
    winner: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      score: 53,
      record: '2-4 (8th)',
      isHome: true,
    },
    loser: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 46,
      record: '4-3 (5th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 16, team2: 13 },
      { period: 'Q2', team1: 4, team2: 14 },
      { period: 'Q3', team1: 19, team2: 11 },
      { period: 'Q4', team1: 14, team2: 8 },
    ],
    starPlayer: {
      name: 'Adrian Pognotti',
      number: '#44',
      team: 'Sacramento Stallions',
      position: 'C • 87 OVR',
      statline: '26 PTS • 21 REB (ALL-TIME CCH RECORD) • 11-17 FG • 2-2 3PT',
      highlightPill: 'ALL-TIME RECORD 21 REB • 26 PTS POTG',
      image: pognottiVsFresnoImg,
    },
    keyStats: [
      { label: 'Adrian Pognotti (SAC)', value: '26 PTS, 21 REB', desc: 'All-time CCH single-game rebounding record (11-17 FG)' },
      { label: '2nd Half Surge', value: '33 - 19 SAC', desc: '62% FG (15-24) and 22-2 paint dominance after halftime' },
      { label: 'Gemini Jackson (SAC)', value: '11 PTS, 8 AST', desc: '5-7 FG fueling 19 team assists' },
      { label: 'Luke Davidson (FRE)', value: '19 PTS, 3-4 3PT', desc: '8-13 FG; Boomer held to 1-11 FG (0-5 3PT)' },
    ],
    secondaryPerformers: [
      { name: 'Gemini Jackson', team: 'SAC', stat: '11 PTS, 8 AST, 1 REB (5-7 FG, 1-2 3PT)' },
      { name: 'Isaac Livingston', team: 'SAC', stat: '10 PTS, 1 REB, 1 AST (4-5 FG, 2-3 FT)' },
      { name: 'Luke Davidson', team: 'FRE', stat: '19 PTS, 2 REB, 1 AST, 1 STL (8-13 FG, 3-4 3PT)' },
      { name: 'Carson Graham', team: 'FRE', stat: '8 PTS, 3 REB, 1 AST, 1 STL (3-5 FG)' },
      { name: 'Geraldo Jones', team: 'FRE', stat: '4 PTS, 5 REB, 4 BLK, 1 STL' },
    ],
    badgeColor: 'from-purple-600 to-slate-900',
    tagIcon: 'sparkles',
    tagText: 'New CCH Record: Pognotti 21 REB',
  },
  {
    id: 'game-34',
    articleId: 's4-g32-renegades-steamroll-knights-reece',
    date: 'Nov 22 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=6XsM3vQ8sjU',
    headline: 'Oakland Renegades 76, San Francisco Knights 51',
    subheadline: 'Renegades Improve to 7-0 Behind Alonzo Reece’s 21 PTS & 26 Team Assists',
    narrative:
      'The Oakland Renegades (7-0) continue to look like the team to beat, steamrolling the winless San Francisco Knights (0-8) on the road 76-51. Oakland was in control from the tip, putting the game completely out of reach with a 24-12 fourth-quarter surge. The Renegades shot 51% from the field, dominated the paint (34-18), and racked up 26 assists. Alonzo Reece led all scorers with 21 points (4-6 3PT), while Erik Higgins paced the Knights with 15 points and 5 rebounds.',
    winner: {
      id: 'oakland-renegades',
      name: 'Oakland Renegades',
      score: 76,
      record: '7-0 (1st)',
      isHome: false,
    },
    loser: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      score: 51,
      record: '0-8 (12th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 18, team2: 12 },
      { period: 'Q2', team1: 16, team2: 13 },
      { period: 'Q3', team1: 18, team2: 14 },
      { period: 'Q4', team1: 24, team2: 12 },
    ],
    starPlayer: {
      name: 'Alonzo Reece',
      number: '#22',
      team: 'Oakland Renegades',
      position: 'SG',
      statline: '21 PTS (4-6 3PT) • Game-High Scorer',
      highlightPill: 'Game-High 21 PTS • 7-0 Renegades',
      image: oaklandVsSfNov22Img,
    },
    keyStats: [
      { label: 'Alonzo Reece (OAK)', value: '21 PTS, 4-6 3PT', desc: 'Led all scorers in efficient road victory' },
      { label: 'Team Ball Movement', value: '26 AST vs 15 SF', desc: 'Renegades racked up 26 team assists on 31 made field goals' },
      { label: 'Points in Paint', value: '34 - 18 OAK', desc: 'Oakland dominated interior scoring (+16)' },
      { label: 'Erik Higgins (SF)', value: '15 PTS, 5 REB', desc: 'Lone bright spot for Knights with 2 blocks' },
    ],
    secondaryPerformers: [
      { name: 'Erik Higgins', team: 'SF', stat: '15 PTS, 5 REB, 2 BLK (5-10 FG, 5-5 FT)' },
      { name: 'Ed Burks', team: 'SF', stat: '10 PTS, 6 REB, 3 AST (3-8 FG, 2-5 3PT)' },
      { name: 'Marion Payton', team: 'SF', stat: '7 PTS, 3 REB (3-7 FG)' },
    ],
    badgeColor: 'from-amber-600 to-slate-900',
    tagIcon: 'flame',
    tagText: 'Renegades Move to 7-0',
  },
  {
    id: 'game-33',
    articleId: 's4-g33-dynamics-rout-stallions-mcmichael',
    date: 'Nov 22 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=RHWbArNkbvg',
    headline: 'Los Angeles Dynamics 66, Sacramento Stallions 44',
    subheadline: 'Jack McMichael Jr. Erupts for 29 PTS (7-9 3PT); Mo Alexander Posts 14 PTS & 15 REB Double-Double',
    narrative:
      'The Los Angeles Dynamics (6-2) secured a massive home victory, dismantling the Sacramento Stallions (1-6) 66-44 behind a shooting clinic. Jack McMichael Jr. dropped a game-high 29 points on 10-of-16 shooting, including a scorching 7-of-9 from beyond the arc. Mo Alexander dominated with a 14-point, 15-rebound double-double, adding 5 assists, 3 steals, and 2 blocks. Sacramento struggled mightily, shooting just 25% from the field and 10% from three.',
    winner: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 66,
      record: '6-2 (3rd)',
      isHome: true,
    },
    loser: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      score: 44,
      record: '1-6 (10th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 15, team2: 10 },
      { period: 'Q2', team1: 18, team2: 11 },
      { period: 'Q3', team1: 19, team2: 12 },
      { period: 'Q4', team1: 14, team2: 11 },
    ],
    starPlayer: {
      name: 'Jack McMichael Jr.',
      number: '#14',
      team: 'Los Angeles Dynamics',
      position: 'PG',
      statline: '29 PTS • 7-9 3PT • 10-16 FG | Alexander: 14 PTS, 15 REB',
      highlightPill: '29 PTS • 7-9 3PT Masterclass',
      image: laVsSacNov22Img,
    },
    keyStats: [
      { label: 'Jack McMichael Jr. (LA)', value: '29 PTS, 7-9 3PT', desc: 'Scorched nets with 78% 3PT shooting' },
      { label: 'Mo Alexander (LA)', value: '14 PTS, 15 REB', desc: 'Monster double-double with 5 AST, 3 STL, 2 BLK' },
      { label: 'Three-Point Shooting', value: '56% - 10% LA', desc: 'Dynamics shot 9/16 from deep while holding SAC to 2/20' },
      { label: 'Adrian Pognotti (SAC)', value: '14 PTS, 7 REB', desc: 'Led Stallions with 4 steals and a block' },
    ],
    secondaryPerformers: [
      { name: 'Mo Alexander', team: 'LA', stat: '14 PTS, 15 REB, 5 AST, 3 STL, 2 BLK (7-9 FG)' },
      { name: 'Adrian Pognotti', team: 'SAC', stat: '14 PTS, 7 REB, 4 STL, 1 BLK (5-11 FG)' },
      { name: 'Edgar Reynolds', team: 'SAC', stat: '11 PTS, 3 REB, 1 STL (4-11 FG)' },
    ],
    badgeColor: 'from-amber-600 to-slate-900',
    tagIcon: 'zap',
    tagText: 'McMichael Jr. 29 PTS & 7-9 3PT',
  },
  {
    id: 'game-32',
    articleId: 's4-g31-enterprise-cruise-past-vipers-daugherty-barkley-record',
    date: 'Nov 21 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=Oj0JLaFJIBw',
    headline: 'Golden State Enterprise 69, Long Beach Vipers 56',
    subheadline: 'Carlton Daugherty Scores 28 PTS; Cameron Barkley Smashes CCH Record with 18 Rebounds',
    narrative:
      'The Golden State Enterprise (3-1) rolled to a 69-56 road win over the Long Beach Vipers (0-3) behind a game-high 28 points and 3 steals from #1 pick Carlton Daugherty (10-21 FG, 5-6 FT) and a historic performance on the glass from Cameron Barkley. Barkley posted 12 points on 6-of-6 shooting, 5 assists, 2 blocks, and a league-record 18 rebounds, shattering Dorell Kabal’s Season 1 record of 15. Golden State jumped ahead 17-7 in Q1 and outscored Long Beach 38-22 in the paint.',
    winner: {
      id: 'golden-state-enterprise',
      name: 'Golden State Enterprise',
      score: 69,
      record: '3-1 (3rd)',
      isHome: false,
    },
    loser: {
      id: 'long-beach-vipers',
      name: 'Long Beach Vipers',
      score: 56,
      record: '0-3 (11th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 17, team2: 7 },
      { period: 'Q2', team1: 14, team2: 18 },
      { period: 'Q3', team1: 23, team2: 15 },
      { period: 'Q4', team1: 15, team2: 16 },
    ],
    starPlayer: {
      name: 'Carlton Daugherty',
      number: '#28',
      team: 'Golden State Enterprise',
      position: 'SF',
      statline: '28 PTS (10-21 FG, 5-6 FT) • 3 STL • POTG | Barkley: 12 PTS, 18 REB (Record)',
      highlightPill: 'POTG 28 PTS • Barkley 18 REB League Record',
      image: gsVsLbNov21Img,
    },
    keyStats: [
      { label: 'Cameron Barkley (GSE)', value: '18 REB, 12 PTS', desc: 'New all-time CCH single-game rebounding record (6-6 FG, 5 AST, 2 BLK)' },
      { label: 'Carlton Daugherty (GSE)', value: '28 PTS, 3 STL', desc: '10-21 FG, 5-6 FT as Player of the Game' },
      { label: 'Points in Paint', value: '38 - 22 GSE', desc: 'Enterprise dominated inside and shot 51% FG (26/51)' },
      { label: 'Free Throws', value: '13/15 (87%) GSE', desc: 'Enterprise converted 87% FT compared to Vipers 3/6 (50%)' },
    ],
    secondaryPerformers: [
      { name: 'Cameron Barkley', team: 'GSE', stat: '12 PTS, 18 REB (CCH Record), 5 AST, 2 BLK (6-6 FG)' },
      { name: 'Rickey Dunleavy', team: 'LB', stat: '14 PTS off bench (6-9 FG, 2-4 3PT)' },
      { name: 'Ronald Brady', team: 'LB', stat: '11 PTS in 14 MIN' },
      { name: 'Maxwell Mayo', team: 'LB', stat: '1 PT (0-9 FG)' },
    ],
    badgeColor: 'from-amber-600 to-slate-900',
    tagIcon: 'sparkles',
    tagText: 'New CCH Record: Barkley 18 REB',
  },
  {
    id: 'game-31',
    articleId: 's4-strykers-unbeaten-leaders-roster-update',
    date: 'Nov 19 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=vrU2u0OIIVk',
    headline: 'San Diego Strykers 65, California Reds 52',
    subheadline: 'Strykers Remain Unbeaten (6-0); Lockdown Defense Holds Reds to 1-of-11 (9%) From Deep',
    narrative:
      'The San Diego Strykers (6-0) continued their perfect start to Season 4, defeating the California Reds (5-5) 65-52. DeAnte Gray paced the Strykers with 16 points and 6 rebounds, while A.J. Hinton added 13 points, 7 rebounds, 3 assists, and 3 steals. Ray Gamble provided 12 points and 3 blocks. After carrying a 30-29 edge into halftime, the Strykers pulled away with a 35-23 second-half charge and completely clamped the perimeter, holding California to 1-of-11 (9%) from deep. J. Gordon poured in 19 points off the bench for the Reds.',
    winner: {
      id: 'san-diego-strykers',
      name: 'San Diego Strykers',
      score: 65,
      record: '6-0 (1st)',
      isHome: false,
    },
    loser: {
      id: 'california-reds',
      name: 'California Reds',
      score: 52,
      record: '5-5 (6th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 19, team2: 14 },
      { period: 'Q2', team1: 11, team2: 15 },
      { period: 'Q3', team1: 18, team2: 12 },
      { period: 'Q4', team1: 17, team2: 11 },
    ],
    starPlayer: {
      name: 'DeAnte Gray',
      number: '#84',
      team: 'San Diego Strykers',
      position: 'SF',
      statline: '16 PTS (7-12 FG) • 6 REB • 3 AST • 1 STL • 1 BLK in 24 MIN',
      highlightPill: 'Top Scorer • 16 PTS & 6 REB for 6-0 Strykers',
      image: sdsVsCalNov19Img,
    },
    keyStats: [
      { label: 'DeAnte Gray (SDS)', value: '16 PTS, 6 REB', desc: '7-12 FG, 3 AST, 1 STL, 1 BLK in 24 MIN' },
      { label: '3-Point Defense', value: '1/11 (9%) CAL', desc: 'Strykers perimeter defense completely suffocated the Reds from deep' },
      { label: 'A.J. Hinton (SDS)', value: '13 PTS, 7 REB', desc: '5-12 FG, 3 AST, 3 STL, 1 BLK in 22 MIN' },
      { label: 'J. Gordon (CAL)', value: '19 PTS (7-13 FG)', desc: 'Game-high scorer in just 13 minutes off California bench' },
    ],
    secondaryPerformers: [
      { name: 'A.J. Hinton', team: 'SDS', stat: '13 PTS, 7 REB, 3 AST, 3 STL, 1 BLK' },
      { name: 'Ray Gamble', team: 'SDS', stat: '12 PTS, 5 REB, 3 AST, 3 BLK' },
      { name: 'C. Marshall', team: 'SDS', stat: '11 PTS, 1 STL, 1 BLK (5-8 FG)' },
      { name: 'J. Gordon', team: 'CAL', stat: '19 PTS (7-13 FG) in 13 MIN' },
      { name: 'Andor Marai', team: 'CAL', stat: '15 PTS, 7 REB, 2 BLK (6-12 FG)' },
      { name: 'Kyle Robinson', team: 'CAL', stat: '8 PTS, 2 REB, 2 STL' },
      { name: 'Shawn Roberts', team: 'CAL', stat: '5 PTS, 2 REB, 2 STL' },
      { name: 'Donald Rodman', team: 'CAL', stat: '2 PTS, 8 REB, 3 AST, 2 BLK' },
    ],
    badgeColor: 'from-amber-600 to-slate-900',
    tagIcon: 'flame',
    tagText: 'Unbeaten 6-0 • Perimeter Lockdown',
  },
  {
    id: 'game-30',
    articleId: 's4-g30-tigersharks-dominate-paint-admirals-sloan',
    date: 'Nov 19 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=5tieOrMUva0',
    headline: 'San Jose Tigersharks 57, Anaheim Admirals 48',
    subheadline: 'Al Sloan Explodes for 18 PTS & 11 REB (9-10 FG); Tigersharks Outscore Admirals 36-16 in Paint',
    narrative:
      'The San Jose Tigersharks (1-3) picked up their first win of the season on the road, defeating the Anaheim Admirals (1-3) 57-48 behind an overwhelming 36-16 paint dominance. Center Al Sloan was virtually unstoppable inside, shooting a blistering 9-of-10 from the field for 18 points, 11 rebounds, and 2 blocks. Donald Hardy chipped in 12 points while Malique Pierce orchestrated 8 assists as San Jose led wire-to-wire after jumping out to a 19-8 first quarter.',
    winner: {
      id: 'san-jose-tigersharks',
      name: 'San Jose Tigersharks',
      score: 57,
      record: '1-3 (9th)',
      isHome: false,
    },
    loser: {
      id: 'anaheim-admirals',
      name: 'Anaheim Admirals',
      score: 48,
      record: '1-3 (11th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 19, team2: 8 },
      { period: 'Q2', team1: 9, team2: 10 },
      { period: 'Q3', team1: 15, team2: 14 },
      { period: 'Q4', team1: 14, team2: 16 },
    ],
    starPlayer: {
      name: 'Al Sloan',
      number: '#1',
      team: 'San Jose Tigersharks',
      position: 'C',
      statline: '18 PTS • 11 REB • 2 BLK (9-10 FG, 90%)',
      highlightPill: 'Player of the Game • 18 PTS, 11 REB on 9/10 FG',
      image: sjVsAnaCoverImg,
    },
    keyStats: [
      { label: 'Paint Dominance', value: '36 - 16 SJ', desc: 'Tigersharks outscored Anaheim by 20 inside (+20)' },
      { label: 'First Quarter Tone', value: '19 - 8 SJ', desc: 'San Jose jumped out to a commanding double-digit lead' },
      { label: 'Field Goal %', value: '49% (24/49)', desc: 'San Jose shot 49% FG while holding Anaheim to 36% (18/50)' },
      { label: 'Rebounding Margin', value: '36 - 26 SJ', desc: 'Tigersharks controlled the boards with +10 advantage' },
    ],
    secondaryPerformers: [
      { name: 'Donald Hardy', team: 'SJ', stat: '12 PTS, 2 REB (5-7 FG, 2-3 3PT)' },
      { name: 'Stephan Sirven', team: 'ANA', stat: '14 PTS, 4 AST (5-12 FG, 2-5 3PT)' },
      { name: 'Kirk Tinsley', team: 'ANA', stat: '12 PTS, 4 REB (4-10 FG, 2-4 3PT)' },
      { name: 'Malique Pierce', team: 'SJ', stat: '9 PTS, 3 REB, 8 AST, 3 STL' },
      { name: 'Dell Butler', team: 'SJ', stat: '8 PTS, 3 REB, 2 BLK (3-6 FG)' },
      { name: 'Jesse Wingate', team: 'ANA', stat: '6 PTS, 10 REB, 3 STL (2-6 FG)' },
    ],
    badgeColor: 'from-teal-600 to-slate-900',
    tagIcon: 'zap',
    tagText: 'Paint Dominance • First Season 4 Win',
  },
  {
    id: 'game-29',
    articleId: 's4-g29-strykers-rout-mad-dogs-gray',
    date: 'Nov 17 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=B6u5ml79Kno',
    headline: 'San Diego Strykers 70, Fresno Mad Dogs 50',
    subheadline: 'DeAnte Gray Erupts for 20 PTS (3-3 3PT); Strykers Unleash 25-10 3rd Qtr Blitz to Move to 5-0',
    narrative:
      'The undefeated San Diego Strykers rolled to a 70-50 home victory over the Fresno Mad Dogs behind a sensational shooting night from Player of the Game DeAnte Gray (20 points, 7-9 FG, 3-3 3PT, 6 REB in 19 minutes). Holding Fresno to 8 points in the second quarter and erupting for 25 points in the third, San Diego built a 31-point lead, shot 56% from the floor, and dominated the paint 40-28.',
    winner: {
      id: 'san-diego-strykers',
      name: 'San Diego Strykers',
      score: 70,
      record: '5-0 (1st)',
      isHome: true,
    },
    loser: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 50,
      record: '4-2 (3rd)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 18, team2: 13 },
      { period: 'Q2', team1: 17, team2: 8 },
      { period: 'Q3', team1: 25, team2: 10 },
      { period: 'Q4', team1: 10, team2: 19 },
    ],
    starPlayer: {
      name: 'DeAnte Gray',
      number: '#22',
      team: 'San Diego Strykers',
      position: 'SF',
      statline: '20 PTS • 6 REB • 1 AST (7-9 FG, 3-3 3PT, 3-4 FT)',
      highlightPill: 'Player of the Game • 20 PTS in 19 MIN',
      image: sdsVsFreGray3PtImg,
    },
    keyStats: [
      { label: 'Third Quarter Blitz', value: '25 - 10 SD', desc: 'Strykers blew game open to build 31-pt lead' },
      { label: 'Paint Dominance', value: '40 - 28 SD', desc: 'San Diego scored 40 points in the paint (+12)' },
      { label: 'Field Goal %', value: '56% (28/50)', desc: 'Strykers shot 56% FG and 43% from three (6/14)' },
      { label: 'Ball Movement', value: '21 Assists', desc: 'Gamble led with 6 AST; 21 team assists on 28 FGs' },
    ],
    secondaryPerformers: [
      { name: 'Lloyd Boomer', team: 'FRE', stat: '20 PTS, 4 AST, 4-4 FT (24 MIN)' },
      { name: 'Ray Gamble', team: 'SD', stat: '12 PTS, 4 REB, 6 AST, 2 STL (5-9 FG)' },
      { name: 'A.J. Hinton', team: 'SD', stat: '11 PTS, 4 REB, 2 AST, 2 STL (5-10 FG)' },
      { name: 'C. Marshall', team: 'SD', stat: '7 PTS, 2 REB, 2 AST, 1 BLK (2-2 FG)' },
      { name: 'L. Davidson', team: 'FRE', stat: '7 PTS, 1 REB, 1 AST, 1 STL' },
      { name: 'Geraldo Jones', team: 'FRE', stat: '6 PTS, 6 REB, 1 BLK' },
    ],
    badgeColor: 'from-amber-600 to-orange-900',
    tagIcon: 'zap',
    tagText: '5-0 Undefeated • 3rd Qtr Blitz',
  },
  {
    id: 'game-28',
    articleId: 's4-g28-reds-edge-tigersharks-marai',
    date: 'Nov 17 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=Ck5v-GZXTGs',
    headline: 'California Reds 60, San Jose Tigersharks 58',
    subheadline: 'Marai Posts 18 PTS & 7 REB; Roberts Adds 15 PTS & 6 AST as Reds Mount 19-13 4th Qtr Rally',
    narrative:
      'The California Reds overcame an 11-point second-half deficit to pull off a thrilling 60-58 home victory over the San Jose Tigersharks. Player of the Game Andor Marai was rock-solid with 18 points (9-14 FG), 7 rebounds, and 3 steals with zero turnovers, while Shawn Roberts contributed 15 points and 6 assists. California outscored San Jose 19-13 in the fourth quarter to improve to 5-4.',
    winner: {
      id: 'california-reds',
      name: 'California Reds',
      score: 60,
      record: '5-4 (6th)',
      isHome: true,
    },
    loser: {
      id: 'san-jose-tigersharks',
      name: 'San Jose Tigersharks',
      score: 58,
      record: '0-3 (9th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 14, team2: 8 },
      { period: 'Q2', team1: 15, team2: 18 },
      { period: 'Q3', team1: 12, team2: 19 },
      { period: 'Q4', team1: 19, team2: 13 },
    ],
    starPlayer: {
      name: 'Andor Marai',
      number: '#15',
      team: 'California Reds',
      position: 'C',
      statline: '18 PTS • 7 REB • 3 STL • 0 TO (9-14 FG, 64%)',
      highlightPill: 'Player of the Game • 18 PTS',
      image: sjVsCalSloanVsRodmanImg,
    },
    keyStats: [
      { label: 'Fourth Quarter Rally', value: '19 - 13 CAL', desc: 'Reds erased 11-point deficit in final frame' },
      { label: 'Andor Marai Interior', value: '18 PTS, 7 REB', desc: '9-14 FG with 3 steals and 0 turnovers in 20 MIN' },
      { label: 'Free Throw Clutch', value: '79% (11/14)', desc: 'Roberts went 6-7 FT down the stretch to seal win' },
      { label: 'Points in Paint', value: '36 - 30 CAL', desc: 'California controlled scoring inside the paint' },
    ],
    secondaryPerformers: [
      { name: 'D. Gooden', team: 'SJ', stat: '15 PTS, 2 REB, 2 AST (5-8 FG, 1-1 3PT, 27 MIN)' },
      { name: 'Al Sloan', team: 'SJ', stat: '15 PTS, 8 REB, 3 STL, 4 BLK (6-8 FG, 25 MIN)' },
      { name: 'Shawn Roberts', team: 'CAL', stat: '15 PTS, 6 AST, 2 STL (4-13 FG, 6-7 FT, 25 MIN)' },
      { name: 'P. Waters', team: 'SJ', stat: '7 PTS, 3 REB, 1 STL (3-4 FG, 9 MIN)' },
      { name: 'D. Pittman', team: 'CAL', stat: '7 PTS, 1 REB (2-5 FG, 1-2 3PT, 6 MIN)' },
      { name: 'Dell Butler', team: 'SJ', stat: '6 PTS, 2 REB, 2 AST, 1 BLK (2-2 3PT, 25 MIN)' },
      { name: 'J. Gordon', team: 'CAL', stat: '6 PTS, 7 REB, 2-2 FT (18 MIN)' },
      { name: 'Donald Rodman', team: 'CAL', stat: '5 PTS, 9 REB, 3 STL, 1 BLK (25 MIN)' },
      { name: 'R. Wilson', team: 'SJ', stat: '6 PTS, 1 REB (2-3 3PT, 10 MIN)' },
      { name: 'M. Holman', team: 'CAL', stat: '4 PTS, 2 REB, 2 AST (23 MIN)' },
    ],
    badgeColor: 'from-red-600 to-rose-950',
    tagIcon: 'flame',
    tagText: 'Fourth-Quarter Comeback • Marai 18 PTS',
  },
  {
    id: 'game-27',
    articleId: 's4-g27-stallions-edge-knights-pognotti',
    date: 'Nov 15 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=qXQbLWK53t0',
    headline: 'Sacramento Stallions 58, San Francisco Knights 51',
    subheadline: 'Pognotti Pours in 23 PTS & 9 REB; Hackett Blocks 4 as Stallions Earn 1st Win of Season 4',
    narrative:
      'The Sacramento Stallions captured their first win of Season 4 with a gritty 58-51 road victory over the San Francisco Knights. Player of the Game Adrian Pognotti dominated the paint with 23 points (10-17 FG) and 9 rebounds, while Frank Hackett added 13 points and 4 blocks. Sacramento outscored San Francisco 32-22 in the paint and 17-4 in points off turnovers.',
    winner: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      score: 58,
      record: '1-3 (10th)',
      isHome: false,
    },
    loser: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      score: 51,
      record: '0-6 (12th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 8, team2: 13 },
      { period: 'Q2', team1: 15, team2: 9 },
      { period: 'Q3', team1: 17, team2: 10 },
      { period: 'Q4', team1: 18, team2: 19 },
    ],
    starPlayer: {
      name: 'Adrian Pognotti',
      number: '#33',
      team: 'Sacramento Stallions',
      position: 'C',
      statline: '23 PTS • 9 REB • 2 STL (10-17 FG, 2-2 FT)',
      highlightPill: 'Player of the Game • 23 PTS',
      image: sacVsSfImg,
    },
    keyStats: [
      { label: 'Points in Paint', value: '32 - 22 SAC', desc: 'Stallions controlled interior scoring +10 margin' },
      { label: 'Points off TOs', value: '17 - 4 SAC', desc: 'Stallions committed just 7 TOs, forced 12' },
      { label: 'Fast Break Points', value: '12 - 4 SAC', desc: 'Sacramento pushed tempo in transition' },
      { label: 'Hackett Rim Protection', value: '4 Blocks', desc: 'Hackett added 13 PTS on 6-7 FG and 6 REB' },
    ],
    secondaryPerformers: [
      { name: 'Frank Hackett', team: 'SAC', stat: '13 PTS, 6 REB, 4 BLK (6-7 FG)' },
      { name: 'Erik Higgins', team: 'SF', stat: '12 PTS, 10 REB, 3 STL' },
      { name: 'N. Battle', team: 'SF', stat: '12 PTS (2-4 3PT in 11 MIN)' },
      { name: 'Edgar Reynolds', team: 'SAC', stat: '8 PTS, 7 REB, 6 AST' },
      { name: 'Marion Payton', team: 'SF', stat: '5 PTS, 6 REB, 2 STL' },
      { name: 'George Madsen', team: 'SAC', stat: '3 REB, 4 AST, 1 STL, 1 BLK' },
    ],
    badgeColor: 'from-purple-600 to-indigo-900',
    tagIcon: 'zap',
    tagText: 'First S4 Victory • Paint Control',
  },
  {
    id: 'game-26',
    articleId: 's4-g26-dynamics-rout-reds-mcmichael',
    date: 'Nov 15 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=lCLaRvf_OGs',
    headline: 'Los Angeles Dynamics 67, California Reds 60',
    subheadline: 'Dynamics Ride Balanced Attack & Ball Security (4 TOs) to 67-60 Win; Marai Pours in 34 PTS',
    narrative:
      'The Los Angeles Dynamics secured a hard-fought 67-60 road victory over the California Reds, using an 18-9 second quarter and a 25-3 bench advantage to overcome a historic 34-point, 12-rebound masterclass from California center Andor Marai. Four Dynamics scored exactly 10 points while LA committed just four turnovers as a team.',
    winner: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 67,
      record: '3-2 (5th)',
      isHome: false,
    },
    loser: {
      id: 'california-reds',
      name: 'California Reds',
      score: 60,
      record: '4-4 (6th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 12, team2: 17 },
      { period: 'Q2', team1: 18, team2: 9 },
      { period: 'Q3', team1: 21, team2: 18 },
      { period: 'Q4', team1: 16, team2: 16 },
    ],
    starPlayer: {
      name: 'Andor Marai',
      number: '#15',
      team: 'California Reds',
      position: 'C',
      statline: '34 PTS • 12 REB • 1 STL • 1 BLK (16-22 FG)',
      highlightPill: 'Player of the Game • 34 PTS',
      image: laVsCalImg,
    },
    keyStats: [
      { label: 'Bench Points', value: '25 - 3 LA', desc: 'Dynamics second unit completely dominated (+22 LA)' },
      { label: 'Turnovers', value: '4 - 12 LA', desc: '18-4 LA edge in points off turnovers' },
      { label: 'Fast Break Points', value: '14 - 4 LA', desc: 'Dynamics capitalized in transition' },
      { label: 'Free Throws', value: '14/16 (88%)', desc: 'Clutch 4-of-4 FT shooting in final frame sealed win' },
    ],
    secondaryPerformers: [
      { name: 'Kyle Robinson', team: 'CAL', stat: '13 PTS, 4 REB, 2 AST' },
      { name: 'Mo Alexander', team: 'LA', stat: '10 PTS, 9 REB, 4 AST, 4 STL, 2 BLK' },
      { name: 'R. Riley', team: 'LA', stat: '10 PTS (5-6 FG off bench)' },
      { name: 'R. Forte', team: 'LA', stat: '10 PTS (11 MIN off bench)' },
      { name: 'Jack McMichael Jr.', team: 'LA', stat: '10 PTS, 6 AST, 2 STL (8-8 FT)' },
      { name: 'R.J. Rush', team: 'LA', stat: '8 PTS, 3 AST, 1 STL' },
    ],
    badgeColor: 'from-amber-600 to-red-800',
    tagIcon: 'flame',
    tagText: 'POTG Masterclass • Road Win',
  },
  {
    id: 'game-24',
    articleId: 's4-g24-sabrewolves-edge-tigersharks-pierce-record',
    date: 'Nov 14 • Season 4',
    youtubeUrl: 'https://www.youtube.com/watch?v=U4PB1p0-A5M',
    headline: 'San Diego Sabrewolves 48, San Jose Tigersharks 43',
    subheadline: 'Sabrewolves Rally in 4th (18-11) Behind 10 Blocks & 23 Bench Points; Pierce Sets All-Time Record with 5 Steals',
    narrative:
      'The Sabrewolves captured their first home win of Season 4 with an 18-11 fourth-quarter surge to defeat the Tigersharks 48-43. San Diego registered 10 blocks and 23 bench points to overcome 15 team steals by San Jose, including rookie Malique Pierce shattering the all-time single-game steals record with 5 and Donald Hardy tying the previous mark with 4.',
    winner: {
      id: 'san-diego-sabrewolves',
      name: 'San Diego Sabrewolves',
      score: 48,
      record: '2-3 (7th)',
      isHome: true,
    },
    loser: {
      id: 'san-jose-tigersharks',
      name: 'San Jose Tigersharks',
      score: 43,
      record: '0-2 (9th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 8, team2: 12 },
      { period: 'Q2', team1: 14, team2: 12 },
      { period: 'Q3', team1: 8, team2: 8 },
      { period: 'Q4', team1: 18, team2: 11 },
    ],
    starPlayer: {
      name: 'Andre Creek',
      number: '#45',
      team: 'San Diego Sabrewolves',
      position: 'C • 92 OVR',
      statline: '8 PTS (4-4 FG) • 13 REB (Game-High) • 2 AST • 2 BLK',
      highlightPill: 'PLAYER OF THE GAME • 13 REB & Rim Anchor',
      image: aCreekVsSjImg,
    },
    keyStats: [
      { label: 'Andre Creek', value: '8 PTS, 13 REB', desc: 'Player of the Game • 4-4 FG, 2 BLK' },
      { label: 'Malique Pierce', value: '5 STL', desc: 'All-Time Single-Game Steals Record' },
      { label: 'Donald Hardy', value: '15 PTS, 4 STL', desc: 'Game-High 15 PTS (3-4 3PT), 5 REB, 4 STL' },
      { label: 'Team Blocks', value: '10 - 0 SD', desc: 'Sabrewolves Rim Protection (Glover 3 BLK)' },
    ],
    secondaryPerformers: [
      { name: 'Malique Pierce (SJ)', team: 'Tigersharks', stat: '5 STL (All-Time Record), 3 AST, 2 REB (0 PTS, 0-5 FG)' },
      { name: 'Donald Hardy (SJ)', team: 'Tigersharks', stat: '15 PTS (Game-High, 3-4 3PT), 5 REB, 4 STL' },
      { name: 'Kirk Barnes (SD)', team: 'Sabrewolves', stat: '12 PTS (Team-High, 2 3PM), 2 REB, 1 BLK' },
      { name: 'Alan Perben (SD)', team: 'Sabrewolves', stat: '8 PTS (3-3 FG, 1-1 3PT), 3 REB, 3 AST off bench' },
    ],
    badgeColor: 'border-amber-500/60 from-amber-950/40 via-slate-900 to-yellow-950/30',
    tagIcon: 'sparkles',
    tagText: 'ALL-TIME RECORD • PIERCE 5 STEALS • SD 48-43',
  },
  {
    id: 'game-22',
    articleId: 's4-g22-enterprise-rout-sabrewolves-daugherty',
    date: 'Nov 12 • Season 4',
    headline: 'Golden State Enterprise 65, San Diego Sabrewolves 51',
    subheadline: 'Carlton Daugherty (31 PTS, 7-12 3PT) Drops Masterclass in 65-51 Road Triumph',
    narrative:
      'Carlton Daugherty put on an absolute masterclass, dropping 31 points on 11-of-23 shooting (7-of-12 from three-point range) to single-handedly dismantle the Sabrewolves defense in a commanding 65-51 road victory. Cameron Barkley added 12 rebounds and 3 blocks while Jud Thompson dished 6 assists.',
    winner: {
      id: 'golden-state-enterprise',
      name: 'Golden State Enterprise',
      score: 65,
      record: '2-1 (4th)',
      isHome: false,
    },
    loser: {
      id: 'san-diego-sabrewolves',
      name: 'San Diego Sabrewolves',
      score: 51,
      record: '1-3 (8th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 16, team2: 14 },
      { period: 'Q2', team1: 20, team2: 12 },
      { period: 'Q3', team1: 13, team2: 11 },
      { period: 'Q4', team1: 16, team2: 14 },
    ],
    starPlayer: {
      name: 'Carlton Daugherty',
      number: '#28',
      team: 'Golden State Enterprise',
      position: 'SF • 85 OVR',
      statline: '31 PTS • 5 REB • 2 STL • 7-12 3PT (11-23 FG)',
      highlightPill: '31 PTS & 7 Threes • #1 Pick Masterclass',
      image: cDaughertyVsSdImg,
    },
    keyStats: [
      { label: 'Carlton Daugherty', value: '31 PTS', desc: 'Game-High 31 Points & 7 Threes' },
      { label: '3-Point Shooting', value: '9-18 (50%)', desc: 'Enterprise Perimeter Blitz' },
      { label: 'Barkley Defense', value: '12 REB • 3 BLK', desc: 'Dominant Interior Rim Protection' },
      { label: '2nd Quarter Margin', value: '20 - 12', desc: 'Decisive 2nd Period Separation' },
    ],
    secondaryPerformers: [
      { name: 'Cameron Barkley (GSE)', team: 'Enterprise', stat: '8 PTS, 12 REB, 3 BLK' },
      { name: 'Jud Thompson (GSE)', team: 'Enterprise', stat: '10 PTS, 6 AST, 0 TO' },
      { name: 'Kirk Barnes (SD)', team: 'Sabrewolves', stat: '18 PTS, 4 AST, 3 REB (6-14 FG)' },
      { name: 'Andre Creek (SD)', team: 'Sabrewolves', stat: '14 PTS, 9 REB, 2 BLK' },
    ],
    badgeColor: 'border-amber-500/60 from-amber-950/40 via-slate-900 to-yellow-950/30',
    tagIcon: 'flame',
    tagText: 'DAUGHERTY 31-PT EXPLOSION • 7 THREES',
  },
  {
    id: 'game-21',
    articleId: 's4-g21-dynamics-edge-mad-dogs-rush',
    date: 'Nov 11 • Season 4',
    headline: 'Los Angeles Dynamics 59, Fresno Mad Dogs 57',
    subheadline: 'Rush Clutches 23 PTS (10-10 FT); Dynamics Stifle Mad Dogs 16-25 in 2nd-Half Comeback',
    narrative:
      'The Dynamics pulled off a gritty upset on the road, handing the Mad Dogs a narrow 59-57 defeat. Despite trailing 41-34 at halftime, Los Angeles clamped down defensively in the second half, winning the third quarter 10-4 and the fourth 15-12 behind R.J. Rush (23 PTS, 10-10 FT), Reggie Forte (12 PTS), and Mo Alexander (13 REB).',
    winner: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 59,
      record: '2-2 (6th)',
      isHome: false,
    },
    loser: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 57,
      record: '3-1 (3rd)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 16, team2: 20 },
      { period: 'Q2', team1: 18, team2: 21 },
      { period: 'Q3', team1: 10, team2: 4 },
      { period: 'Q4', team1: 15, team2: 12 },
    ],
    starPlayer: {
      name: 'R.J. Rush',
      number: '#6',
      team: 'Los Angeles Dynamics',
      position: 'PG • 83 OVR',
      statline: '23 PTS • 3 AST • 2 STL • 10-10 FT',
      highlightPill: '23 PTS & Perfect 10-10 FT • Gritty Road Upset',
      image: rjRush1Img,
    },
    keyStats: [
      { label: 'R.J. Rush', value: '23 PTS', desc: 'Game-High & Perfect 10/10 Free Throws' },
      { label: '2nd-Half Defense', value: '25 - 16 LA', desc: '10-4 Q3 & 15-12 Q4 Defensive Lockdown' },
      { label: 'Mo Alexander', value: '13 REB', desc: 'Game-High Rebounds (10 Defensive)' },
      { label: 'Luke Davidson (FRE)', value: '17 PTS', desc: '7-10 FG, 3-4 3PT in Tough Loss' },
    ],
    secondaryPerformers: [
      { name: 'Reggie Forte (LA)', team: 'Dynamics', stat: '12 PTS, 5 REB off bench' },
      { name: 'Mo Alexander (LA)', team: 'Dynamics', stat: '6 PTS, 13 REB, 2 BLK' },
      { name: 'Luke Davidson (FRE)', team: 'Mad Dogs', stat: '17 PTS, 4 REB (7-10 FG, 3-4 3PT)' },
      { name: 'Geraldo Jones (FRE)', team: 'Mad Dogs', stat: '10 PTS, 10 REB (Double-Double)' },
    ],
    badgeColor: 'border-blue-500/60 from-blue-950/40 via-slate-900 to-indigo-950/30',
    tagIcon: 'shield',
    tagText: '2ND-HALF LOCKDOWN • 10-10 FT CLUTCH',
  },
  {
    id: 'game-20',
    articleId: 's4-g21-renegades-edge-sabrewolves-dean',
    date: 'Nov 9 • Season 4',
    headline: 'Oakland Renegades 60, San Diego Sabrewolves 59',
    subheadline: 'Jamar Dean (18 PTS) Powers 4th-Quarter Comeback; Renegades Remain Unbeaten at 5-0',
    narrative:
      'Oakland mounted an 18-14 fourth-quarter comeback in San Diego behind Jamar Dean (18 PTS) and Alonzo Reece (12 PTS) to steal a 60-59 thriller over Kirk Barnes and the Sabrewolves.',
    winner: {
      id: 'oakland-renegades',
      name: 'Oakland Renegades',
      score: 60,
      record: '5-0 (1st)',
      isHome: false,
    },
    loser: {
      id: 'san-diego-sabrewolves',
      name: 'San Diego Sabrewolves',
      score: 59,
      record: '1-2 (7th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 11, team2: 17 },
      { period: 'Q2', team1: 19, team2: 14 },
      { period: 'Q3', team1: 12, team2: 14 },
      { period: 'Q4', team1: 18, team2: 14 },
    ],
    starPlayer: {
      name: 'Jamar Dean',
      number: '#10',
      team: 'Oakland Renegades',
      position: 'G • 96 OVR',
      statline: '18 PTS • 6 REB • 4 AST • 1 STL (7-15 FG)',
      highlightPill: 'Game-Winning Surge • 5-0 Record',
      image: jDeanVsSdImg,
    },
    keyStats: [
      { label: '4th Quarter Margin', value: '18 - 14', desc: 'Oakland Comeback Late' },
      { label: 'Jamar Dean', value: '18 PTS', desc: 'Team-High Scoring & Playmaking' },
      { label: 'Fast Break Points', value: '16 - 10', desc: 'Renegades Transition Advantage' },
      { label: 'Kirk Barnes', value: '19 PTS', desc: 'Game-High in Tough Loss' },
    ],
    secondaryPerformers: [
      { name: 'Alonzo Reece (OAK)', team: 'Renegades', stat: '12 PTS, 5 REB, 4-4 FT' },
      { name: 'Chris Goodwin (OAK)', team: 'Renegades', stat: '10 PTS, 7 REB, 2 BLK' },
      { name: 'Kirk Barnes (SD)', team: 'Sabrewolves', stat: '19 PTS, 4 REB, 3 AST (8-16 FG)' },
      { name: 'Andre Creek (SD)', team: 'Sabrewolves', stat: '14 PTS, 8 REB, 1 BLK' },
    ],
    badgeColor: 'border-amber-500/60 from-amber-950/40 via-slate-900 to-orange-950/30',
    tagIcon: 'flame',
    tagText: '1-POINT THRILLER • 5-0 RECORD',
  },
  {
    id: 'game-19',
    articleId: 's4-g20-reds-dominate-knights-marai',
    date: 'Nov 9 • Season 4',
    headline: 'California Reds 64, San Francisco Knights 49',
    subheadline: 'Marai Double-Doubles (18 PTS, 14 REB); Reds Shoot 51% to Hand Knights 0-4 Start',
    narrative:
      'Andor Marai commanded the paint with 18 points and 14 rebounds as California shot 51% from the field to cruise past San Francisco 64-49 on the road.',
    winner: {
      id: 'california-reds',
      name: 'California Reds',
      score: 64,
      record: '4-3 (4th)',
      isHome: false,
    },
    loser: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      score: 49,
      record: '0-4 (12th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 16, team2: 11 },
      { period: 'Q2', team1: 15, team2: 13 },
      { period: 'Q3', team1: 17, team2: 15 },
      { period: 'Q4', team1: 16, team2: 10 },
    ],
    starPlayer: {
      name: 'Andor Marai',
      number: '#15',
      team: 'California Reds',
      position: 'C • 91 OVR',
      statline: '18 PTS • 14 REB • 2 BLK • 8-14 FG',
      highlightPill: '14 Rebounds Dominance • 2nd Straight Win',
      image: maraiVsSfImg,
    },
    keyStats: [
      { label: 'Field Goal %', value: '51% - 33%', desc: 'California 27-53 vs SF 18-55' },
      { label: 'Total Rebounds', value: '41 - 28', desc: '+13 Glass Advantage for Reds' },
      { label: 'Points in Paint', value: '28 - 22', desc: 'Reds Interior Scoring Control' },
      { label: 'Marai Rebounds', value: '14 REB', desc: 'Game-High 14 Boards (12 Def)' },
    ],
    secondaryPerformers: [
      { name: 'Donald Rodman (CAL)', team: 'Reds', stat: '14 PTS, 6 REB, 2 STL' },
      { name: 'Gary Payton II (CAL)', team: 'Reds', stat: '11 PTS, 6 AST, 2 STL' },
      { name: 'Larry Smith (SF)', team: 'Knights', stat: '16 PTS, 5 REB (6-13 FG)' },
      { name: 'Mike Evans (SF)', team: 'Knights', stat: '10 PTS, 6 REB, 2 BLK' },
    ],
    badgeColor: 'border-red-500/60 from-red-950/40 via-slate-900 to-amber-950/30',
    tagIcon: 'shield',
    tagText: 'MARAI DOUBLE-DOUBLE • 4-3 RECORD',
  },
  {
    id: 'game-18',
    articleId: 's4-g18-sabrewolves-stifle-knights-creek',
    date: 'Nov 7 • Season 4',
    headline: 'San Diego Sabrewolves 61, San Francisco Knights 48',
    subheadline: "Creek's 11-12 Shooting Clinic Sparks 23-Point Masterclass; Sabrewolves Notch First Win",
    narrative:
      'Andre Creek put on an ultra-efficient shooting masterclass, hitting 11 of 12 shots for 23 points and 6 rebounds to power San Diego past San Francisco 61-48 for their first win of Season 4.',
    winner: {
      id: 'san-diego-sabrewolves',
      name: 'San Diego Sabrewolves',
      score: 61,
      record: '1-1 (6th)',
      isHome: false,
    },
    loser: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      score: 48,
      record: '0-3 (11th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 13, team2: 16 },
      { period: 'Q2', team1: 11, team2: 8 },
      { period: 'Q3', team1: 23, team2: 15 },
      { period: 'Q4', team1: 14, team2: 9 },
    ],
    starPlayer: {
      name: 'Andre Creek',
      number: '#32',
      team: 'San Diego Sabrewolves',
      position: 'F • 88 OVR',
      statline: '23 PTS • 6 REB • 1 BLK • 11-12 FG (91.7%)',
      highlightPill: 'Near-Perfect 11-of-12 Shooting Masterclass',
      image: sdReboundS4Img,
    },
    keyStats: [
      { label: 'Creek Field Goals', value: '11 - 12 FG', desc: '91.7% Shooting Accuracy' },
      { label: 'Points in Paint', value: '38 - 18', desc: '+20 Paint Advantage for SD' },
      { label: 'Fast Break Pts', value: '13 - 4', desc: 'Sabrewolves Transition Prowess' },
      { label: '3rd Quarter Surge', value: '23 - 15', desc: 'San Diego Blows Game Open' },
    ],
    secondaryPerformers: [
      { name: 'Kirk Barnes (SD)', team: 'Sabrewolves', stat: '8 PTS, 6 AST, 2 3PM' },
      { name: 'Damon Bell (SD)', team: 'Sabrewolves', stat: '10 PTS, 5 REB, 2 BLK' },
      { name: 'Larry Smith (SF)', team: 'Knights', stat: '14 PTS, 4 REB, 2 STL' },
      { name: 'Rickey Vance (SF)', team: 'Knights', stat: '12 PTS, 6 REB' },
    ],
    badgeColor: 'border-blue-500/60 from-blue-950/40 via-slate-900 to-indigo-950/30',
    tagIcon: 'zap',
    tagText: 'CREEK 23 PTS (11-12 FG) • 1ST WIN',
  },
  {
    id: 'game-17',
    articleId: 's4-g17-strykers-blowout-dynamics-hinton',
    date: 'Nov 5 • Season 4',
    headline: 'San Diego Strykers 82, Los Angeles Dynamics 58',
    subheadline: 'Strykers Explode with 28-8 First Quarter Blitz; Hinton (18 PTS) Guides 4-0 Start',
    narrative:
      'The Strykers unleashed an overpowering 28-8 opening quarter blitz, scoring 29 fast break points with only 3 turnovers to blow out LA 82-58 in front of a capacity crowd at San Diego Arena.',
    winner: {
      id: 'san-diego-strykers',
      name: 'San Diego Strykers',
      score: 82,
      record: '4-0 (1st)',
      isHome: true,
    },
    loser: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 58,
      record: '1-2 (7th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 28, team2: 8 },
      { period: 'Q2', team1: 18, team2: 10 },
      { period: 'Q3', team1: 13, team2: 19 },
      { period: 'Q4', team1: 23, team2: 21 },
    ],
    starPlayer: {
      name: 'A.J. Hinton',
      number: '#0',
      team: 'San Diego Strykers',
      position: 'G • 92 OVR',
      statline: '18 PTS • 6 REB • 3 STL • 2 AST • 1 BLK (8-14 FG)',
      highlightPill: '28-8 Opening Blitz Catalyst • 4-0 Record',
      image: hintonVsJmjS4Img,
    },
    keyStats: [
      { label: 'Q1 Blitz', value: '28 - 8', desc: 'Strykers +20 Opening Surge' },
      { label: 'Fast Break Pts', value: '29 - 8', desc: 'Devastating Transition Pace' },
      { label: 'Turnovers', value: '3 - 12', desc: 'Season-Low 3 Turnovers' },
      { label: 'Team Assists', value: '23 AST', desc: '23 Assists on 33 Field Goals' },
    ],
    secondaryPerformers: [
      { name: 'DeAnte Gray (SD)', team: 'Strykers', stat: '15 PTS, 6 REB, 3 AST (6-10 FG)' },
      { name: 'Ray Gamble (SD)', team: 'Strykers', stat: '14 PTS, 4 AST, 3 REB' },
      { name: 'R.J. Rush (LAD)', team: 'Dynamics', stat: '19 PTS, 7-7 FT, 3 AST' },
      { name: 'Jack McMichael Jr. (LAD)', team: 'Dynamics', stat: '14 PTS, 7-7 FT' },
    ],
    badgeColor: 'border-yellow-500/60 from-yellow-950/40 via-slate-900 to-amber-950/30',
    tagIcon: 'sparkles',
    tagText: '24-PT MARQUEE WIN • 4-0 RECORD',
  },
  {
    id: 'game-16',
    articleId: 's4-g16-mad-dogs-outlast-enterprise-boomer',
    date: 'Nov 5 • Season 4',
    headline: 'Fresno Mad Dogs 82, Golden State Enterprise 75',
    subheadline: 'Boomer Dazzles with 26 PTS & 8 AST; Davidson Double-Doubles in Debut (12 PTS, 10 REB); Mad Dogs 3-0',
    narrative:
      'Lloyd Boomer put on a playmaking clinic on the road, dropping 26 points and 8 assists to power the Mad Dogs past Golden State 82-75. Newly signed rookie forward Luke Davidson contributed an immediate 12-point, 10-rebound double-double.',
    winner: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 82,
      record: '3-0 (2nd)',
      isHome: false,
    },
    loser: {
      id: 'golden-state-enterprise',
      name: 'Golden State Enterprise',
      score: 75,
      record: '1-1 (6th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 22, team2: 19 },
      { period: 'Q2', team1: 20, team2: 18 },
      { period: 'Q3', team1: 19, team2: 20 },
      { period: 'Q4', team1: 21, team2: 18 },
    ],
    starPlayer: {
      name: 'Lloyd Boomer',
      number: '#2',
      team: 'Fresno Mad Dogs',
      position: 'G • 89 OVR',
      statline: '26 PTS • 8 AST • 5 REB • 3 STL (10-17 FG)',
      highlightPill: '26 PTS, 8 AST & 3-0 RECORD',
      image: boomerVsGsImg,
    },
    keyStats: [
      { label: 'Lloyd Boomer', value: '26 PTS • 8 AST', desc: '10/17 FG • 3 STL Road Masterclass' },
      { label: 'Luke Davidson Debut', value: '12 PTS • 10 REB', desc: 'Instant Double-Double Off Sign' },
      { label: 'Fast Break Points', value: '22 - 12 FB PTS', desc: 'Fresno Paced the Open Floor' },
      { label: 'Mad Dogs Standing', value: '3 - 0 (2nd)', desc: 'Undefeated Start Continues' },
    ],
    secondaryPerformers: [
      { name: 'Luke Davidson (FRE)', team: 'Mad Dogs', stat: '12 PTS, 10 REB, 1 BLK (5-8 FG)' },
      { name: 'Jud Drew (FRE)', team: 'Mad Dogs', stat: '13 PTS, 5 REB, 2 AST (2 3PM)' },
      { name: 'Carlton Daugherty (GSE)', team: 'Enterprise', stat: '18 PTS, 4 REB, 3 AST (4 3PM)' },
      { name: 'Jud Thompson (GSE)', team: 'Enterprise', stat: '17 PTS, 6 AST, 3 REB' },
    ],
    badgeColor: 'border-blue-500/60 from-blue-950/40 via-slate-900 to-indigo-950/30',
    tagIcon: 'flame',
    tagText: 'ROAD THRILLER • MAD DOGS 3-0',
  },
  {
    id: 'game-15',
    articleId: 's4-g15-admirals-edge-knights-first-win',
    date: 'Nov 2 • Season 4',
    headline: 'Anaheim Admirals 56, San Francisco Knights 52',
    subheadline: 'Sirven (18 PTS) & Tinsley (16 PTS, 4-5 3PT) Seal Admirals’ First Season 4 Win',
    narrative:
      'The Admirals held off the Knights in a tense 56-52 battle to earn their first win of Season 4. Stephan Sirven went 6-for-6 from the free throw line late, and Kirk Tinsley went 4-for-5 from three-point range.',
    winner: {
      id: 'anaheim-admirals',
      name: 'Anaheim Admirals',
      score: 56,
      record: '1-2 (7th)',
      isHome: true,
    },
    loser: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      score: 52,
      record: '0-2 (9th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 12, team2: 15 },
      { period: 'Q2', team1: 14, team2: 13 },
      { period: 'Q3', team1: 11, team2: 16 },
      { period: 'Q4', team1: 15, team2: 12 },
    ],
    starPlayer: {
      name: 'Kirk Tinsley & Stephan Sirven',
      number: '#11 & #4',
      team: 'Anaheim Admirals',
      position: 'G • 86 & 88 OVR',
      statline: '34 PTS Combined • 4-5 3PT • 6-6 FT (Clutch Finish)',
      highlightPill: '16 PTS (4 3PM) & FIRST S4 WIN',
      image: ktVsSfImg,
    },
    keyStats: [
      { label: 'Kirk Tinsley', value: '16 PTS (4/5 3PT)', desc: '80.0% 3PT Perimeter Spark' },
      { label: 'Stephan Sirven', value: '18 PTS (6/6 FT)', desc: 'Ice in Veins at Free Throw Line' },
      { label: '3-Point Shooting', value: '50% vs 20%', desc: 'Anaheim 6/12 • SF 3/15' },
      { label: 'Admirals Record', value: '1 - 2 (7th)', desc: 'First Victory of Season 4' },
    ],
    secondaryPerformers: [
      { name: 'Barry Nelson (ANA)', team: 'Admirals', stat: '6 PTS, 8 REB, 2 BLK' },
      { name: 'Erik Higgins (SF)', team: 'Knights', stat: '16 PTS, 9 REB, 2 BLK (7-13 FG)' },
      { name: 'Marion Payton (SF)', team: 'Knights', stat: '10 PTS, 11 REB, 2 AST' },
      { name: 'Gheorghe Stefan (SF)', team: 'Knights', stat: '9 PTS, 7 REB (4-8 FG)' },
    ],
    badgeColor: 'border-cyan-500/60 from-cyan-950/40 via-slate-900 to-teal-950/30',
    tagIcon: 'zap',
    tagText: 'FIRST S4 WIN • ADMIRALS 56-52',
  },
  {
    id: 'game-14',
    articleId: 's4-g14-reds-edge-dynamics-marai',
    date: 'Nov 1 • Season 4',
    headline: 'California Reds 61, Los Angeles Dynamics 56',
    subheadline: 'Marai Dominates with 20 PTS, 14 REB & 4 STL; Reds Claw Back to .500 (3-3)',
    narrative:
      'Andor Marai proved unstoppable in the interior, posting 20 points, 14 rebounds, and 4 steals to lead the California Reds to a gritty 61-56 road win over the Los Angeles Dynamics. Donald Rodman added 11 points and 9 rebounds.',
    winner: {
      id: 'california-reds',
      name: 'California Reds',
      score: 61,
      record: '3-3 (4th)',
      isHome: false,
    },
    loser: {
      id: 'los-angeles-dynamics',
      name: 'Los Angeles Dynamics',
      score: 56,
      record: '1-1 (5th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 16, team2: 15 },
      { period: 'Q2', team1: 15, team2: 13 },
      { period: 'Q3', team1: 14, team2: 16 },
      { period: 'Q4', team1: 16, team2: 12 },
    ],
    starPlayer: {
      name: 'Andor Marai',
      number: '#33',
      team: 'California Reds',
      position: 'C • 93 OVR',
      statline: '20 PTS • 14 REB • 4 STL • 2 BLK (8-13 FG)',
      highlightPill: '20 PTS, 14 REB & .500 RECORD',
      image: aMaraiS4_1Img,
    },
    keyStats: [
      { label: 'Andor Marai', value: '20 PTS • 14 REB', desc: '4 STL, 2 BLK Monster Night' },
      { label: 'Donald Rodman', value: '11 PTS • 9 REB', desc: 'Frontcourt Rebounding Muscle' },
      { label: 'Rebounding Battle', value: '41 - 33 REB', desc: 'Reds Controlled the Glass' },
      { label: 'Reds Season Mark', value: '3 - 3 (.500)', desc: 'Back to .500 After Road Win' },
    ],
    secondaryPerformers: [
      { name: 'Donald Rodman (CAL)', team: 'Reds', stat: '11 PTS, 9 REB, 2 AST (5-10 FG)' },
      { name: 'Kyle Robinson (CAL)', team: 'Reds', stat: '10 PTS, 5 AST, 3 REB' },
      { name: 'R.J. Rush (LA)', team: 'Dynamics', stat: '14 PTS, 4 AST, 3 REB (5-12 FG)' },
      { name: 'Reggie Forte (LA)', team: 'Dynamics', stat: '9 PTS, 6 REB, 1 BLK' },
    ],
    badgeColor: 'border-red-500/60 from-red-950/40 via-slate-900 to-rose-950/30',
    tagIcon: 'flame',
    tagText: 'PAINT MONSTER • REDS 3-3',
  },
  {
    id: 'game-13',
    articleId: 's4-g13-mad-dogs-dominate-stallions',
    date: 'Oct 31 • Season 4',
    headline: 'Fresno Mad Dogs 64, Sacramento Stallions 48',
    subheadline: 'Boomer Erupts for 26 PTS (9-14 FG); Mad Dogs Stay Unbeaten at 2-0; Stallions Fall to 0-3',
    narrative:
      'Lloyd Boomer was unstoppable for the Mad Dogs, dropping a game-high 26 points on 9-for-14 shooting to keep Fresno undefeated. The Mad Dogs dominated the paint 40-20 and forced 16 turnovers. Defending champion Stallions drop to 0-3.',
    winner: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 64,
      record: '2-0 (3rd)',
      isHome: true,
    },
    loser: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      score: 48,
      record: '0-3 (12th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 15, team2: 15 },
      { period: 'Q2', team1: 8, team2: 12 },
      { period: 'Q3', team1: 17, team2: 20 },
      { period: 'Q4', team1: 8, team2: 17 },
    ],
    starPlayer: {
      name: 'Lloyd Boomer',
      number: '#2',
      team: 'Fresno Mad Dogs',
      position: 'G • 89 OVR',
      statline: '26 PTS • 1 REB • 9-14 FG • 7-8 FT (Game High)',
      highlightPill: '26-POINT EXPLOSION & 2-0 RECORD',
      image: boomerVsSacImg,
    },
    keyStats: [
      { label: 'Lloyd Boomer', value: '26 PTS (9/14 FG)', desc: 'Game-High Scoring Clinic' },
      { label: 'Paint Dominance', value: '40 - 20 Paint PTS', desc: 'Mad Dogs Controlled the Interior' },
      { label: 'Defense & Turnovers', value: '16 Forced TOs', desc: '14 Steals • +3 TO Margin' },
      { label: 'Stallions Road Woes', value: '0 - 3 Record', desc: 'Defending Champions Slump' },
    ],
    secondaryPerformers: [
      { name: 'Geraldo Jones (FRE)', team: 'Mad Dogs', stat: '14 PTS, 6 REB, 4 STL (7-9 FG)' },
      { name: 'Carson Graham (FRE)', team: 'Mad Dogs', stat: '3 PTS, 9 REB, 6 AST, 3 STL, 1 BLK' },
      { name: 'Adrian Pognotti (SAC)', team: 'Stallions', stat: '16 PTS, 5 REB, 2 BLK (6-9 FG)' },
      { name: 'Gemini Jackson (SAC)', team: 'Stallions', stat: '5 PTS, 7 AST, 1 BLK (1-10 FG, 2-2 FT)' },
    ],
    badgeColor: 'border-blue-500/60 from-blue-950/40 via-slate-900 to-indigo-950/30',
    tagIcon: 'flame',
    tagText: 'PAINT DOMINANCE • MAD DOGS 2-0',
  },
  {
    id: 'game-12',
    articleId: 's4-g12-enterprise-edge-reds-daugherty',
    date: 'Oct 29 • Season 4',
    headline: 'Golden State Enterprise 65, California Reds 58',
    subheadline: '#1 Pick Carlton Daugherty Drops 20 in Debut; Enterprise Defends Home Floor (1-0)',
    narrative:
      '#1 overall pick Carlton Daugherty scored 20 points in his pro debut, leading Golden State Enterprise to a 65-58 victory over the California Reds. Cameron Barkley controlled the glass with 14 points, 9 rebounds, and 3 blocks.',
    winner: {
      id: 'golden-state-enterprise',
      name: 'Golden State Enterprise',
      score: 65,
      record: '1-0 (5th)',
      isHome: true,
    },
    loser: {
      id: 'california-reds',
      name: 'California Reds',
      score: 58,
      record: '2-3 (6th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 15, team2: 17 },
      { period: 'Q2', team1: 14, team2: 16 },
      { period: 'Q3', team1: 15, team2: 16 },
      { period: 'Q4', team1: 14, team2: 16 },
    ],
    starPlayer: {
      name: 'Carlton Daugherty',
      number: '#1',
      team: 'Golden State Enterprise',
      position: 'G • 88 OVR',
      statline: '20 PTS • 4 REB • 3 AST • 8-14 FG in Rookie Debut',
      highlightPill: '20 PTS IN #1 PICK DEBUT',
      image: daughertyVsCalImg,
    },
    keyStats: [
      { label: 'Carlton Daugherty', value: '20 PTS (8/14 FG)', desc: '#1 Pick Statement Debut' },
      { label: 'Cameron Barkley', value: '14 PTS • 9 REB', desc: '3 BLK Interior Muscle' },
      { label: 'Rebound Advantage', value: '38 - 31 REB', desc: 'Enterprise Controlled Glass' },
      { label: 'Enterprise Record', value: '1 - 0 (5th)', desc: 'Perfect Season Opener' },
    ],
    secondaryPerformers: [
      { name: 'Cameron Barkley (GSE)', team: 'Enterprise', stat: '14 PTS, 9 REB, 3 BLK (6-11 FG)' },
      { name: 'Terrence West (GSE)', team: 'Enterprise', stat: '11 PTS, 6 AST, 2 STL' },
      { name: 'Andor Marai (CAL)', team: 'Reds', stat: '19 PTS, 10 REB, 2 BLK' },
      { name: 'Donald Rodman (CAL)', team: 'Reds', stat: '14 PTS, 6 REB, 1 STL' },
    ],
    badgeColor: 'border-cyan-500/60 from-cyan-950/40 via-slate-900 to-blue-950/30',
    tagIcon: 'sparkles',
    tagText: '#1 PICK DEBUT • ENTERPRISE 1-0',
  },
  {
    id: 'game-11',
    articleId: 's4-g11-renegades-bury-knights',
    date: 'Oct 29 • Season 4',
    headline: 'Oakland Renegades 66, San Francisco Knights 52',
    subheadline: '23-Point 2nd Quarter Surge Sparks Renegades to 4-0; Dean (22 PTS) & Moon (13 PTS) Shine',
    narrative:
      'The Oakland Renegades took complete command of first place in CCH with a 66-52 victory over San Francisco, fueled by a devastating 23-11 second quarter blitz. Jamar Dean scored 22 and newly signed Jaycee Moon added 13 off the bench.',
    winner: {
      id: 'oakland-renegades',
      name: 'Oakland Renegades',
      score: 66,
      record: '4-0 (1st)',
      isHome: true,
    },
    loser: {
      id: 'san-francisco-knights',
      name: 'San Francisco Knights',
      score: 52,
      record: '0-1 (8th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 14, team2: 15 },
      { period: 'Q2', team1: 11, team2: 23 },
      { period: 'Q3', team1: 13, team2: 14 },
      { period: 'Q4', team1: 14, team2: 14 },
    ],
    starPlayer: {
      name: 'Jamar Dean',
      number: '#3',
      team: 'Oakland Renegades',
      position: 'G • 96 OVR',
      statline: '22 PTS • 5 AST • 4 REB • 8-15 FG • League-Leading 4-0',
      highlightPill: '22 PTS & 2ND QUARTER SURGE',
      image: deanVsSfImg,
    },
    keyStats: [
      { label: 'Jamar Dean', value: '22 PTS • 5 AST', desc: 'Game-High Scorer & General' },
      { label: 'Jaycee Moon Debut', value: '13 PTS (5/8 FG)', desc: 'Instant Spark Off Bench' },
      { label: '2nd Quarter Blitz', value: '23 - 11 Run', desc: 'Decisive Scoring Explosion' },
      { label: 'Renegades Standing', value: '4 - 0 (1st)', desc: 'Sole Undefeated 4-0 Squad' },
    ],
    secondaryPerformers: [
      { name: 'Jaycee Moon (OAK)', team: 'Renegades', stat: '13 PTS, 3 AST, 2 STL (5-8 FG)' },
      { name: 'Joshua Bowen (OAK)', team: 'Renegades', stat: '12 PTS, 10 REB, 2 BLK' },
      { name: 'Gheorghe Stefan (SF)', team: 'Knights', stat: '16 PTS, 6 REB, 2 BLK' },
      { name: 'Damian Gilmore (SF)', team: 'Knights', stat: '14 PTS, 4 AST, 2 REB' },
    ],
    badgeColor: 'border-amber-500/60 from-amber-950/40 via-slate-900 to-yellow-950/30',
    tagIcon: 'zap',
    tagText: 'LEAGUE LEADERS • RENEGADES 4-0',
  },
  {
    id: 'game-10',
    articleId: 's4-g10-renegades-crush-reds-dean-36',
    date: 'Oct 27 • Season 4',
    headline: 'Oakland Renegades 74, California Reds 50',
    subheadline: 'Dean Catches Fire for 36 PTS (13-18 FG); Bowen Grabs 20 PTS & 14 REB in Blowout',
    narrative:
      'Jamar Dean put on an offensive masterpiece, exploding for 36 points on 13-of-18 shooting, while Joshua Bowen notched 20 points, 14 rebounds, and 5 assists to pace Oakland past California.',
    winner: {
      id: 'oakland-renegades',
      name: 'Oakland Renegades',
      score: 74,
      record: '3-0 (1st)',
      isHome: false,
    },
    loser: {
      id: 'california-reds',
      name: 'California Reds',
      score: 50,
      record: '2-2 (6th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 19, team2: 13 },
      { period: 'Q2', team1: 18, team2: 12 },
      { period: 'Q3', team1: 20, team2: 14 },
      { period: 'Q4', team1: 17, team2: 11 },
    ],
    starPlayer: {
      name: 'Jamar Dean',
      number: '#3',
      team: 'Oakland Renegades',
      position: 'G • 96 OVR',
      statline: '36 PTS • 13-18 FG • 4-5 3PT • 5 REB • 3 AST',
      highlightPill: '36-POINT CLINIC (72.2% FG)',
      image: calVsOakImg,
    },
    keyStats: [
      { label: 'Jamar Dean Clinic', value: '36 PTS (13/18 FG)', desc: '72.2% FG • 4/5 3PT' },
      { label: 'Joshua Bowen', value: '20 PTS • 14 REB', desc: '5 AST, 3 BLK Interior Dominance' },
      { label: 'Renegades FG%', value: '58.5% FG', desc: '31/53 Team Shooting' },
      { label: 'Reds 3-Point Defense', value: '2 / 14 3PT', desc: 'Reds Held to 14.3% from Deep' },
    ],
    secondaryPerformers: [
      { name: 'Joshua Bowen (OAK)', team: 'Renegades', stat: '20 PTS, 14 REB, 5 AST, 3 BLK' },
      { name: 'Alonzo Reece (OAK)', team: 'Renegades', stat: '10 PTS, 8 AST, 3 STL' },
      { name: 'Andor Marai (CAL)', team: 'Reds', stat: '18 PTS, 11 REB, 2 BLK' },
      { name: 'Donald Rodman (CAL)', team: 'Reds', stat: '12 PTS, 7 REB, 1 STL' },
    ],
    badgeColor: 'border-yellow-500/60 from-yellow-950/40 via-slate-900 to-amber-950/30',
    tagIcon: 'flame',
    tagText: '36-PT SCORING MASTERCLASS',
  },
  {
    id: 'game-9',
    articleId: 's4-g9-reds-bounce-back-vipers',
    date: 'Oct 25 • Season 4',
    headline: 'California Reds 68, Long Beach Vipers 61',
    subheadline: 'Marai (21 PTS) and Rodman (17 PTS) Fuel Reds Rebound; Vipers Fall to 0-2',
    narrative:
      'Despite a tough loss to the Strykers, the Reds (2-1) bounced back behind 21 points from Andor Marai and 17 points from Donald Rodman. The Vipers fall to 0-2.',
    winner: {
      id: 'california-reds',
      name: 'California Reds',
      score: 68,
      record: '2-1 (4th)',
      isHome: false,
    },
    loser: {
      id: 'long-beach-vipers',
      name: 'Long Beach Vipers',
      score: 61,
      record: '0-2 (12th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 18, team2: 14 },
      { period: 'Q2', team1: 17, team2: 16 },
      { period: 'Q3', team1: 16, team2: 15 },
      { period: 'Q4', team1: 17, team2: 16 },
    ],
    starPlayer: {
      name: 'Andor Marai',
      number: '#33',
      team: 'California Reds',
      position: 'C • 93 OVR',
      statline: '21 PTS • 10 REB • 2 BLK • 9-15 FG (Paint Dominance)',
      highlightPill: '21-PT DOUBLE-DOUBLE & BOUNCE BACK',
      image: maraiVsLbImg,
    },
    keyStats: [
      { label: 'Andor Marai', value: '21 PTS • 10 REB', desc: 'Double-Double Inside Titan' },
      { label: 'Donald Rodman', value: '17 PTS • 8 REB', desc: 'Crucial Secondary Paint Punch' },
      { label: 'Points in Paint', value: '42 PTS', desc: 'Reds Dominated Interior Attack' },
      { label: 'Vipers Season Record', value: '0 - 2', desc: 'Long Beach Slumps Early' },
    ],
    secondaryPerformers: [
      { name: 'Donald Rodman (CAL)', team: 'Reds', stat: '17 PTS, 8 REB, 3 STL (7-12 FG)' },
      { name: 'Kyle Robinson (CAL)', team: 'Reds', stat: '12 PTS, 6 AST, 2 REB' },
      { name: 'Maxwell Mayo (LB)', team: 'Vipers', stat: '16 PTS, 5 REB, 2 AST' },
      { name: 'Grok Wilkens (LB)', team: 'Vipers', stat: '14 PTS, 9 REB, 2 BLK' },
    ],
    badgeColor: 'border-red-500/60 from-red-950/40 via-slate-900 to-rose-950/30',
    tagIcon: 'zap',
    tagText: 'REDS BOUNCE BACK • 2-1 RECORD',
  },
  {
    id: 'game-8',
    articleId: 's4-g8-renegades-edge-stallions',
    date: 'Oct 25 • Season 4',
    headline: 'Oakland Renegades 57, Sacramento Stallions 50',
    subheadline: 'Renegades Move to 2-0 Behind Dean & Reece; Stallions Drop to 0-2',
    narrative:
      'The Renegades remain undefeated at 2-0 thanks to a gritty defensive effort. Jamar Dean paced the offense with 16 points, while Alonzo Reece added 14 points and 5 steals. For the 0-2 Stallions, Gemini Jackson was a bright spot, stuffing the stat sheet with 13 points, 4 assists, 2 steals, and an impressive 3 blocks.',
    winner: {
      id: 'oakland-renegades',
      name: 'Oakland Renegades',
      score: 57,
      record: '2-0 (2nd)',
      isHome: true,
    },
    loser: {
      id: 'sacramento-stallions',
      name: 'Sacramento Stallions',
      score: 50,
      record: '0-2 (10th)',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 12, team2: 15 },
      { period: 'Q2', team1: 14, team2: 13 },
      { period: 'Q3', team1: 11, team2: 16 },
      { period: 'Q4', team1: 13, team2: 13 },
    ],
    starPlayer: {
      name: 'Jamar Dean & Alonzo Reece',
      number: '#3 & #1',
      team: 'Oakland Renegades',
      position: 'Super Backcourt • 96 & 92 OVR',
      statline: '30 PTS Combined • 5 STL • 6 AST • Lockdown Defense',
      highlightPill: 'DUAL BACKCOURT LEADERSHIP',
      image: jDeanVsSacImg,
    },
    keyStats: [
      { label: 'Jamar Dean', value: '16 PTS', desc: 'Team-High Scoring Leader' },
      { label: 'Alonzo Reece', value: '14 PTS • 5 STL', desc: 'Perimeter Defensive Anchor' },
      { label: 'Gemini Jackson (SAC)', value: '13 PTS • 3 BLK', desc: 'Stallions Standout (4 AST, 2 STL)' },
      { label: 'Defending Champions Record', value: '0 - 2', desc: 'Stallions Drop Second Straight' },
    ],
    secondaryPerformers: [
      { name: 'Joshua Bowen (OAK)', team: 'Renegades', stat: '10 PTS, 8 REB, 2 BLK (4-7 FG)' },
      { name: 'Gemini Jackson (SAC)', team: 'Stallions', stat: '13 PTS, 4 AST, 2 STL, 3 BLK' },
      { name: 'Frank Hackett (SAC)', team: 'Stallions', stat: '11 PTS, 7 REB, 1 AST' },
      { name: 'Adrian Pognotti (SAC)', team: 'Stallions', stat: '10 PTS, 9 REB, 3 BLK' },
    ],
    badgeColor: 'border-amber-500/60 from-amber-950/40 via-slate-900 to-yellow-950/30',
    tagIcon: 'shield',
    tagText: 'DEFENSIVE CLINIC • RENEGADES 2-0',
  },
  {
    id: 'game-7',
    articleId: 's4-g7-strykers-rout-reds-hinton-42',
    date: 'Oct 22 • Season 4',
    headline: 'San Diego Strykers 102, California Reds 64',
    subheadline: 'Hinton Erupts for 42 Points on 12-of-14 from Three as Strykers Cruise to 3-0',
    narrative:
      'The Strykers are looking utterly unstoppable, improving to a perfect 3-0 record with a staggering 38-point demolition of the California Reds. Superstar guard A.J. Hinton delivered a performance for the ages, erupting for a game-high 42 points on a blistering 15-of-17 shooting from the field, including a perfect 12-for-14 from beyond the arc. Ray Gamble contributed 17 points and 5 assists in the blowout. The Strykers shot a scorching 67% from the floor, leading by as many as 40 points.',
    winner: {
      id: 'san-diego-strykers',
      name: 'San Diego Strykers',
      score: 102,
      record: '3-0 (1st)',
      isHome: true,
    },
    loser: {
      id: 'california-reds',
      name: 'California Reds',
      score: 64,
      record: '1-1',
      isHome: false,
    },
    quarters: [
      { period: 'Q1', team1: 18, team2: 28 },
      { period: 'Q2', team1: 16, team2: 26 },
      { period: 'Q3', team1: 14, team2: 27 },
      { period: 'Q4', team1: 16, team2: 21 },
    ],
    starPlayer: {
      name: 'A.J. Hinton',
      number: '#23',
      team: 'San Diego Strykers',
      position: 'SG/PG • 99 OVR',
      statline: '42 PTS • 15-17 FG • 12-14 3PT • 4 AST • 3 STL',
      highlightPill: '42-POINT MASTERCLASS (12 3PM)',
      image: hinton42vsCalImg,
    },
    keyStats: [
      { label: 'Hinton 3-Point Clinic', value: '12 / 14 3PT', desc: '85.7% from Beyond the Arc' },
      { label: 'Field Goal %', value: '67.2%', desc: '39 of 58 Total FGs' },
      { label: 'Largest Lead', value: '+40 PTS', desc: 'Final Margin +38' },
      { label: 'Season 4 Scoring High', value: '102 PTS', desc: 'First 100-Point Game of S4' },
    ],
    secondaryPerformers: [
      { name: 'Ray Gamble (SD)', team: 'Strykers', stat: '17 PTS, 5 AST, 3 REB (7-11 FG)' },
      { name: 'DeAnte Gray (SD)', team: 'Strykers', stat: '14 PTS, 6 REB, 4 AST (6-9 FG)' },
      { name: 'Andor Marai (CAL)', team: 'Reds', stat: '18 PTS, 8 REB, 2 BLK (8-14 FG)' },
      { name: 'Donald Rodman (CAL)', team: 'Reds', stat: '14 PTS, 6 REB, 1 STL' },
    ],
    badgeColor: 'border-orange-500/60 from-orange-950/40 via-slate-900 to-amber-950/30',
    tagIcon: 'flame',
    tagText: '38-POINT BLOWOUT • 3-0 RECORD',
  },
  {
    id: 'game-4',
    articleId: 's4-g4-tigersharks-mad-dogs-s4',
    date: 'Nov 1 • Season 4',
    headline: 'Fresno Mad Dogs 59, San Jose Tigersharks 53',
    subheadline: 'Boomer Takes Over with 25 PTS (6-6 FT); Mad Dogs Secure Opening Night Road Triumph',
    narrative:
      'In a defensive battle on Season 4 Opening Night, Lloyd Boomer scored 25 points and drained 6-of-6 clutch free throws to carry Fresno past San Jose 59-53 at SAP Center.',
    winner: {
      id: 'fresno-mad-dogs',
      name: 'Fresno Mad Dogs',
      score: 59,
      record: '1-0 (1st)',
      isHome: false,
    },
    loser: {
      id: 'san-jose-tigersharks',
      name: 'San Jose Tigersharks',
      score: 53,
      record: '0-1 (7th)',
      isHome: true,
    },
    quarters: [
      { period: 'Q1', team1: 14, team2: 12 },
      { period: 'Q2', team1: 16, team2: 13 },
      { period: 'Q3', team1: 13, team2: 15 },
      { period: 'Q4', team1: 16, team2: 13 },
    ],
    starPlayer: {
      name: 'Lloyd Boomer',
      number: '#2',
      team: 'Fresno Mad Dogs',
      position: 'G • 89 OVR',
      statline: '25 PTS • 4 AST • 3 STL • 6-6 FT',
      highlightPill: 'Opening Night Scoring Clinic in Road Win',
      image: sjAtFre1Img,
    },
    keyStats: [
      { label: 'Boomer Clutch FTs', value: '6 - 6 FT', desc: '100% Free Throw Accuracy' },
      { label: 'Points Off Turnovers', value: '19 - 11', desc: 'Mad Dogs Disruptive Defense' },
      { label: 'Second Half Margin', value: '+3 PTS', desc: 'Fresno Closes Out in Crunch Time' },
      { label: 'Season 4 Opener', value: '1-0', desc: 'Fresno Sets Tone for Undefeated Run' },
    ],
    secondaryPerformers: [
      { name: 'Geraldo Jones (FRE)', team: 'Mad Dogs', stat: '11 PTS, 9 REB, 2 BLK' },
      { name: 'Vance Miller (FRE)', team: 'Mad Dogs', stat: '9 PTS, 5 AST, 2 STL' },
      { name: 'Marcus Reed (SJ)', team: 'Tigersharks', stat: '18 PTS, 6 REB, 3 AST' },
      { name: 'Tariq Bell (SJ)', team: 'Tigersharks', stat: '14 PTS, 8 REB, 2 BLK' },
    ],
    badgeColor: 'border-emerald-500/60 from-emerald-950/40 via-slate-900 to-teal-950/30',
    tagIcon: 'shield',
    tagText: 'OPENING NIGHT THRILLER • 1-0 RECORD',
  },
];

const getTeamShortName = (teamId: string, fullName: string): string => {
  const map: Record<string, string> = {
    'fresno-mad-dogs': 'Mad Dogs',
    'golden-state-enterprise': 'Enterprise',
    'sacramento-stallions': 'Stallions',
    'san-francisco-knights': 'Knights',
    'oakland-renegades': 'Renegades',
    'san-jose-tigersharks': 'Tigersharks',
    'los-angeles-dynamics': 'Dynamics',
    'california-reds': 'Reds',
    'san-diego-sabrewolves': 'Sabrewolves',
    'san-diego-strykers': 'Strykers',
    'anaheim-admirals': 'Admirals',
    'long-beach-vipers': 'Vipers',
  };
  if (map[teamId]) return map[teamId];
  if (fullName.toLowerCase().includes('mad dogs')) return 'Mad Dogs';
  return fullName.split(' ').pop() || fullName;
};

const getTeamCityName = (teamId: string, fullName: string): string => {
  const cityMap: Record<string, string> = {
    'sacramento-stallions': 'Sacramento',
    'san-francisco-knights': 'San Francisco',
    'oakland-renegades': 'Oakland',
    'san-jose-tigersharks': 'San Jose',
    'golden-state-enterprise': 'Golden State',
    'fresno-mad-dogs': 'Fresno',
    'los-angeles-dynamics': 'Los Angeles',
    'california-reds': 'California',
    'san-diego-sabrewolves': 'San Diego',
    'san-diego-strykers': 'San Diego',
    'anaheim-admirals': 'Anaheim',
    'long-beach-vipers': 'Long Beach',
  };
  if (cityMap[teamId]) return cityMap[teamId];
  return fullName.replace(/\s+(Mad Dogs|Enterprise|Admirals|Knights|Reds|Dynamics|Strykers|Sabrewolves|Renegades|Tigersharks|Stallions|Vipers)$/i, '').trim() || fullName;
};

export const LatestGamesShowcase: React.FC<LatestGamesShowcaseProps> = ({
  onNavigateToNews,
  onSelectTeam,
  onNavigateToTab,
}) => {
  const [selectedGameId, setSelectedGameId] = useState<string>('game-24');

  const activeGame = HIGHLIGHT_GAMES.find((g) => g.id === selectedGameId) || HIGHLIGHT_GAMES[0];

  return (
    <div
      id="latest-games-showcase-section"
      className="bg-gradient-to-br from-slate-900 via-slate-950 to-indigo-950/40 border-2 border-amber-500/60 p-5 sm:p-7 rounded-3xl space-y-6 shadow-2xl relative overflow-hidden group"
    >
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20 group-hover:bg-amber-500/20 transition-all" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

      {/* Top Header Bar with Live Badge & Quick Game Selectors */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 relative z-10 border-b border-slate-800 pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="flex h-3 w-3 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50 animate-pulse" />
            <span className="text-xs font-black uppercase tracking-widest bg-amber-500 text-slate-950 px-3 py-1 rounded-md font-mono flex items-center gap-1.5 shadow">
              🔥 LATEST SEASON 4 ACTION
            </span>
            <span className="text-[10px] font-mono font-bold text-emerald-300 bg-emerald-500/20 px-2.5 py-1 rounded-md border border-emerald-500/30">
              NOVEMBER SLATE • LATEST RESULTS
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1">
            Season 4 Recent Matchups &amp; Highlights
          </h2>
        </div>

        {/* Game Switcher Tabs */}
        <div className="flex flex-wrap items-center gap-2 max-w-full">
          {HIGHLIGHT_GAMES.map((game) => {
            const isSelected = game.id === selectedGameId;
            const winnerShort = getTeamShortName(game.winner.id, game.winner.name);
            const loserShort = getTeamShortName(game.loser.id, game.loser.name);
            return (
              <button
                key={game.id}
                onClick={() => setSelectedGameId(game.id)}
                className={`px-3 py-2 rounded-2xl font-mono text-xs font-black uppercase tracking-wider flex items-center gap-1.5 sm:gap-2 transition-all cursor-pointer whitespace-nowrap border shrink-0 ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-lg shadow-amber-500/25 ring-2 ring-amber-400/40 scale-[1.02]'
                    : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-amber-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {game.tagIcon === 'flame' && (
                  <Flame size={14} className={isSelected ? 'fill-slate-950 text-slate-950 shrink-0' : 'text-orange-400 shrink-0'} />
                )}
                {game.tagIcon === 'shield' && (
                  <Shield size={14} className={isSelected ? 'fill-slate-950 text-slate-950 shrink-0' : 'text-purple-400 shrink-0'} />
                )}
                {game.tagIcon === 'zap' && (
                  <Zap size={14} className={isSelected ? 'fill-slate-950 text-slate-950 shrink-0' : 'text-red-400 shrink-0'} />
                )}
                {game.tagIcon === 'sparkles' && (
                  <Sparkles size={14} className={isSelected ? 'fill-slate-950 text-slate-950 shrink-0' : 'text-cyan-400 shrink-0'} />
                )}
                <span>
                  {winnerShort} {game.winner.score}, {loserShort} {game.loser.score}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Primary Featured Game Content Container */}
      <div className={`bg-gradient-to-br ${activeGame.badgeColor} border-2 rounded-3xl p-5 sm:p-7 space-y-6 shadow-2xl relative z-10 transition-all`}>
        {/* Game Headline & Narrative Block */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 font-mono text-xs text-amber-300 font-bold">
              <Calendar size={14} className="text-amber-400" />
              <span>{activeGame.date}</span>
            </div>
            <span className="text-[10px] font-mono font-black uppercase px-2.5 py-0.5 rounded bg-black/40 text-amber-300 border border-amber-500/30">
              {activeGame.tagText}
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                {activeGame.headline}
              </h3>
              <p className="text-sm sm:text-base font-bold text-amber-300/90">
                {activeGame.subheadline}
              </p>
            </div>

            <button
              onClick={() => onNavigateToNews(activeGame.articleId)}
              className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm shadow-xl shadow-amber-500/20 flex items-center gap-2 transition-all cursor-pointer shrink-0 self-start lg:self-center"
            >
              <BookOpen size={16} />
              <span>Read Full Game Recap</span>
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Core Official User Narrative Paragraph */}
          <div className="bg-slate-950/80 border border-slate-800 p-4 sm:p-5 rounded-2xl">
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-sans font-normal">
              {activeGame.narrative}
            </p>
          </div>
        </div>

        {/* Scoreboard Banner & Quarter Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Main Visual Scoreboard (Cols 1-7) */}
          <div className="lg:col-span-7 bg-slate-950/90 border border-slate-800 rounded-2xl p-4 sm:p-6 flex flex-col justify-between space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <span className="text-[11px] font-mono font-black uppercase tracking-wider text-slate-400">
                OFFICIAL FINAL SCORE
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                FINAL
              </span>
            </div>

            {/* Teams & Scores Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 items-center py-2">
              {/* Winner Side */}
              <div
                onClick={() => onSelectTeam && onSelectTeam(activeGame.winner.id)}
                className="flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 hover:border-amber-400 cursor-pointer transition-all group/win overflow-hidden"
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <TeamBadge teamId={activeGame.winner.id} size="md" />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm sm:text-base font-black text-white group-hover/win:text-amber-300 transition-colors truncate">
                      {getTeamCityName(activeGame.winner.id, activeGame.winner.name)}
                    </h4>
                    <div className="text-[10px] sm:text-[11px] font-mono text-emerald-400 font-bold truncate">
                      {activeGame.winner.record} • {activeGame.winner.isHome ? 'Home' : 'Away'}
                    </div>
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-mono shrink-0 pl-1.5">
                  {activeGame.winner.score}
                </div>
              </div>

              {/* Loser Side */}
              <div
                onClick={() => onSelectTeam && onSelectTeam(activeGame.loser.id)}
                className="flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 cursor-pointer transition-all group/lose overflow-hidden"
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <TeamBadge teamId={activeGame.loser.id} size="md" />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm sm:text-base font-black text-slate-300 group-hover/lose:text-white transition-colors truncate">
                      {getTeamCityName(activeGame.loser.id, activeGame.loser.name)}
                    </h4>
                    <div className="text-[10px] sm:text-[11px] font-mono text-slate-400 truncate">
                      {activeGame.loser.record} • {activeGame.loser.isHome ? 'Home' : 'Away'}
                    </div>
                  </div>
                </div>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-400 font-mono shrink-0 pl-1.5">
                  {activeGame.loser.score}
                </div>
              </div>
            </div>

            {/* Quarter Box Scores Table */}
            {(() => {
              const q1Sum = activeGame.quarters.reduce((acc, q) => acc + q.team1, 0);
              const isFirstTeamWinner = q1Sum === activeGame.winner.score;
              const firstTeam = isFirstTeamWinner ? activeGame.winner : activeGame.loser;
              const secondTeam = isFirstTeamWinner ? activeGame.loser : activeGame.winner;

              return (
                <div className="overflow-x-auto border-t border-slate-800/80 pt-3">
                  <table className="w-full text-xs font-mono">
                    <thead>
                      <tr className="text-slate-400 text-[10px] uppercase border-b border-slate-800">
                        <th className="text-left py-1 font-bold">Team</th>
                        {activeGame.quarters.map((q) => (
                          <th key={q.period} className="text-center py-1 font-bold">
                            {q.period}
                          </th>
                        ))}
                        <th className="text-right py-1 font-bold text-amber-400">Total</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                      <tr>
                        <td className="py-1.5 font-bold text-white flex items-center gap-1.5">
                          <TeamBadge teamId={firstTeam.id} size="xs" />
                          <span>{getTeamShortName(firstTeam.id, firstTeam.name)}</span>
                        </td>
                        {activeGame.quarters.map((q) => (
                          <td key={q.period} className="text-center py-1.5 text-slate-300">
                            {q.team1}
                          </td>
                        ))}
                        <td className={`text-right py-1.5 font-black ${isFirstTeamWinner ? 'text-amber-400' : 'text-slate-300'}`}>
                          {firstTeam.score}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-1.5 font-bold text-white flex items-center gap-1.5">
                          <TeamBadge teamId={secondTeam.id} size="xs" />
                          <span>{getTeamShortName(secondTeam.id, secondTeam.name)}</span>
                        </td>
                        {activeGame.quarters.map((q) => (
                          <td key={q.period} className="text-center py-1.5 text-slate-300">
                            {q.team2}
                          </td>
                        ))}
                        <td className={`text-right py-1.5 font-black ${!isFirstTeamWinner ? 'text-amber-400' : 'text-slate-300'}`}>
                          {secondTeam.score}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              );
            })()}
          </div>

          {/* Star Player Spotlight Card (Cols 8-12) */}
          <div className="lg:col-span-5 bg-slate-950/90 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
              <span className="text-[10px] font-mono font-black uppercase text-amber-400 flex items-center gap-1">
                <Sparkles size={12} className="text-amber-400" />
                PLAYER OF THE GAME SPOTLIGHT
              </span>
              <span className="text-[10px] font-mono font-bold text-slate-400">
                {activeGame.starPlayer.position}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-slate-900 border-2 border-amber-500/50 overflow-hidden shrink-0 shadow-lg">
                <img
                  src={activeGame.starPlayer.image}
                  alt={activeGame.starPlayer.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="space-y-1 min-w-0 flex-1">
                <span className="text-[10px] font-mono font-black uppercase tracking-wider bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                  {activeGame.starPlayer.highlightPill}
                </span>
                <h4 className="text-lg sm:text-xl font-black text-white mt-1">
                  {activeGame.starPlayer.name}
                </h4>
                <p className="text-xs font-mono text-amber-300 font-bold">
                  {activeGame.starPlayer.statline}
                </p>
              </div>
            </div>

            {/* Supporting Box Performer Chips */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800/80 text-[11px] font-mono">
              <span className="text-slate-400 text-[10px] uppercase font-bold block">
                Top Game Performers:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {activeGame.secondaryPerformers.map((p, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-900/80 px-2.5 py-1 rounded-lg border border-slate-800 text-slate-200"
                  >
                    <span className="font-bold text-white">{p.name}: </span>
                    <span className="text-slate-300 text-[10px]">{p.stat}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4 Key Stat Metric Boxes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {activeGame.keyStats.map((stat, i) => (
            <div
              key={i}
              className="bg-slate-950/80 border border-slate-800/80 p-3 sm:p-4 rounded-2xl space-y-1 text-center"
            >
              <span className="text-[10px] font-mono text-slate-400 font-bold uppercase block">
                {stat.label}
              </span>
              <div className="text-lg sm:text-2xl font-black text-amber-400 font-mono">
                {stat.value}
              </div>
              <span className="text-[10px] text-slate-400 block">
                {stat.desc}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom Nav Bar with Quick Links */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => onNavigateToNews(activeGame.articleId)}
              className="text-xs font-mono font-bold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 cursor-pointer bg-transparent border-0"
            >
              <BookOpen size={14} />
              <span>Full Box Score &amp; Player Quotes</span>
              <ChevronRight size={14} />
            </button>
            {activeGame.youtubeUrl && (
              <a
                href={activeGame.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-300 hover:text-red-100 border border-red-500/40 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                title="Watch Full Game on YouTube"
              >
                <Tv size={13} className="text-red-400" />
                <span>Watch on YouTube</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigateToTab && onNavigateToTab('standings')}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <TrendingUp size={13} className="text-amber-400" />
              <span>S4 Standings (Strykers 3-0)</span>
            </button>
            <button
              onClick={() => onNavigateToTab && onNavigateToTab('schedule')}
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Calendar size={13} className="text-amber-400" />
              <span>Full Schedule</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mini Cards for All Matchups */}
      <div className="space-y-3 relative z-10">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-black uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
            <BarChart3 size={14} className="text-amber-400" />
            Matchup Highlights
          </span>
          <span className="text-[11px] font-mono text-slate-400">
            Click any game card to expand
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {HIGHLIGHT_GAMES.map((game) => {
            const isSelected = game.id === selectedGameId;
            return (
              <div
                key={game.id}
                onClick={() => setSelectedGameId(game.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group/card ${
                  isSelected
                    ? 'bg-slate-900/95 border-amber-500 shadow-xl ring-2 ring-amber-400/30'
                    : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900/50'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 border-b border-slate-800/80 pb-2 mb-3">
                  <span>{game.date.split('•')[0].trim()}</span>
                  <span className="font-bold text-amber-400">{game.date.split('•')[1]?.trim() || 'Final'}</span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <TeamBadge teamId={game.winner.id} size="xs" />
                      <span className="text-sm font-black text-white truncate">
                        {getTeamCityName(game.winner.id, game.winner.name)}
                      </span>
                    </div>
                    <span className="text-base font-mono font-black text-amber-400 shrink-0">
                      {game.winner.score}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <TeamBadge teamId={game.loser.id} size="xs" />
                      <span className="text-sm font-bold text-slate-400 truncate">
                        {getTeamCityName(game.loser.id, game.loser.name)}
                      </span>
                    </div>
                    <span className="text-base font-mono font-bold text-slate-400 shrink-0">
                      {game.loser.score}
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-300 mt-3 leading-relaxed">
                  {game.narrative}
                </p>

                <div className="flex items-center justify-between pt-3 mt-3 border-t border-slate-800/80 text-[10px] font-mono text-amber-400 font-bold">
                  <span>{game.starPlayer.highlightPill.split('(')[0].trim()}</span>
                  <span className="group-hover/card:translate-x-1 transition-transform">
                    {isSelected ? 'Selected' : 'View Details →'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
