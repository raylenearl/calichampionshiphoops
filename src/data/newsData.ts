import { INAUGURAL_GAME_ARTICLE, GALLOWAY_BUZZER_BEATER_ARTICLE } from './leagueMilestonesData';
import { SEASON_1_SCHEDULE } from './s1ScheduleData';
import { SEASON_2_SCHEDULE } from './s2ScheduleData';
import { SEASON_3_SCHEDULE } from './s3ScheduleData';
import { SEASON_4_SCHEDULE } from './s4ScheduleData';
import { PLAYOFF_HISTORY } from './playoffsData';
import { TEAMS } from './teamsData';
import { GameRecord } from '../types';
import aCreekVsSjImg from '../assets/images/ACreek_vs_SJs4.webp';
import sacVsSfImg from '../assets/images/NBA 2K26 2026-09-30 01-31-31.webp';
import sacVsSfBoxImg from '../assets/images/NBA 2K26 2026-09-30 01-31-46.webp';
import laVsCalImg from '../assets/images/NBA 2K26 for Xbox Series X_S-2026_09_23-05_44_58.webp';
import rjRush1Img from '../assets/images/RJRush1.webp';
import boomerVsSf1Img from '../assets/images/Boomer_vs_SF1.webp';
import cDaughertyVsSdImg from '../assets/images/CDaugherty_vs_SD.webp';
import kingJordan1Img from '../assets/images/KingJordan1.webp';
import rjRushVsFresnoImg from '../assets/images/RJRush_vs_Freso.webp';
import ajHinton99Img from '../assets/images/AJHinton99.webp';
import ajHintonS4_1Img from '../assets/images/AJHintonS4_1.webp';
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
import sdReboundS4Img from '../assets/images/SD_Rebound_S4.webp';
import hintonVsJmjS4Img from '../assets/images/Hinton_vs_JMJs4.webp';
import aMaraiS4_1Img from '../assets/images/AMaraiS4_1.webp';
import hinton42vsCalImg from '../assets/images/Hinton42_s4vsCAL.webp';
import jDeanVsSacImg from '../assets/images/JDean_vs_SACs4.webp';
import maraiVsLbImg from '../assets/images/Marai_vs_LBs4.webp';
import maraiVsSfImg from '../assets/images/Marai_vs_SFs4.webp';
import carltonDaughertyImg from '../assets/images/S4 Draft/Carlton Daugherty.webp';
import boomerVsSacImg from '../assets/images/Boomer_VS_SAC1.webp';
import boomerVsGsImg from '../assets/images/Boomer_vs_GS.webp';
import ktVsSfImg from '../assets/images/KTvsSF_S4.webp';
import daughertyVsCalImg from '../assets/images/Daugherty_vs_CAL1.webp';
import jDeanVsSdImg from '../assets/images/JDean_vs_SDs4.webp';
import deanVsSfImg from '../assets/images/DeanSFS1.webp';
import calVsOakImg from '../assets/images/CALvsOAKs1.webp';
import jacobUnderwoodImg from '../assets/images/JUnderwood.webp';
import pognottiImg from '../assets/images/Pognotti.webp';
import jGallowayImg from '../assets/images/JGalloway.webp';
import hintonS4G1Img from '../assets/images/HintonS4G1.webp';
import jamarDean1Img from '../assets/images/JamarDean1.webp';
import bowenPOTWImg from '../assets/images/BowenPOTW.webp';
import hintonPOTWImg from '../assets/images/HintonPOTW.webp';
import sjVsFreImg from '../assets/images/SJvsFREseason4.webp';
import sjAtFre1Img from '../assets/images/SJatFREs4_1.webp';
import aSaundersImg from '../assets/images/ASaunders.webp';
import bNelsonImg from '../assets/images/BNelson.webp';
import cGoodwinImg from '../assets/images/CGoodwin.webp';
import jUnderwoodPhoto from '../assets/images/JUnderwood.webp';
import mStaufferImg from '../assets/images/MStauffer.webp';
import pSplitterImg from '../assets/images/PSplitter.webp';
import rFloresImg from '../assets/images/RFlores.webp';
import sPorterImg from '../assets/images/SPorter.webp';
import sRobertsImg from '../assets/images/SRoberts.webp';
import wWalkerImg from '../assets/images/WWalker.webp';
import wZimmermanImg from '../assets/images/WZimmerman.webp';
import zRandleImg from '../assets/images/image6.webp';
import mcMillianLbVsLaImg from '../assets/images/McMillian_LB_vs_LA_s4.webp';
import burksSfVsFreImg from '../assets/images/Burks_SF_vs_FRE_s4.webp';

export interface CoachProfileCard {
  name: string;
  team: string;
  teamId: string;
  status: 'Returning' | 'Newcomer';
  tenure: string;
  tenureYears?: string;
  tenureNote?: string;
  photo: string;
  background: string;
  philosophy?: string;
}

export interface PodcastInfo {
  episodeTitle: string;
  broadcastBy?: string;
  duration?: string;
  description?: string;
}

export interface QuarterScore {
  period: string;
  team1: number;
  team2: number;
}

export interface ArticleGalleryImage {
  url: string;
  caption: string;
  tag: string;
}

export interface CCHNewsArticle {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  season: 1 | 2 | 3 | 4;
  category: 'recap' | 'offseason' | 'feature' | 'milestone' | 'championship';
  featured?: boolean;
  author: string;
  readTime: string;
  imageUrl?: string;
  imageCaption?: string;
  secondaryImage?: string;
  secondaryImageCaption?: string;
  galleryImages?: ArticleGalleryImage[];
  youtubeUrl?: string;
  instagramUrl?: string;
  instagramEmbedUrl?: string;
  teams?: {
    team1: string;
    team1Id: string;
    score1?: number;
    team2: string;
    team2Id: string;
    score2?: number;
  };
  quarterScores?: QuarterScore[];
  headlineQuote?: string;
  contentParagraphs: string[];
  quotes?: { speaker: string; title: string; quote: string }[];
  playerStats?: { player: string; team: string; stat: string }[];
  coachesList?: CoachProfileCard[];
  audioUrl?: string;
  podcastInfo?: PodcastInfo;
}

export const CCH_NEWS_ARTICLES: CCHNewsArticle[] = [
  {
    id: 's4-g60-dynamics-rally-past-stallions-4th-quarter-comeback',
    title: 'Dynamics Stun Stallions 61-56 With 21-9 Fourth-Quarter Blitz Behind R.J. Rush’s 20',
    subtitle:
      'Trailing 47-40 entering the final frame and outrebounded 44-25, Los Angeles holds Sacramento to 27% shooting in Q4—forcing 17 turnovers for 24 points and knocking down 18-of-22 free throws—to reclaim #3 overall (8-4).',
    date: 'Season 4 Regular Season • Dec 26',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '4 min read',
    imageUrl: '/assets/aistudio/NBA_2K26_2027-01-01_01-14-15_0683e46c.png',
    imageCaption:
      'R.J. Rush (#6) finishes at the rim over Gemini Jackson (#34) as Los Angeles erased a 10-point opening-quarter deficit behind Rush’s game-high 20 points (6-14 FG) and 3 steals.',
    secondaryImage: '/assets/aistudio/NBA_2K26_2027-01-01_01-15-33_cd1156eb.png',
    secondaryImageCaption:
      'Mo Alexander (#48) and Jack McMichael Jr. (#14) lock down the paint against George Madsen (#12) as LA clamped Sacramento to 4-of-15 shooting (27%) in the fourth quarter.',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-14-15_0683e46c.png',
        caption: 'R.J. Rush (#6) attacks the rim over Gemini Jackson (#34) during a game-high 20-point (6-14 FG), 3-steal performance.',
        tag: 'RUSH • 20 PTS / 3 STL',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-14-26_dd8c367f.png',
        caption: 'Jack McMichael Jr. (#14) rises over George Madsen (#12) at midcourt as LA committed only two turnovers across the entire second half.',
        tag: 'MCMICHAEL JR. • 97 OVR',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-15-33_cd1156eb.png',
        caption: 'Mo Alexander (#48) and Jack McMichael Jr. (#14) contest George Madsen (#12) in the lane during LA’s 21-9 fourth-quarter surge.',
        tag: '21-9 Q4 LOCKDOWN',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-15-17_3e7c9755.png',
        caption: 'Frank Hackett (#38) powers up in the paint for Sacramento, pacing the Stallions with 14 points (7-15 FG), 9 rebounds (3 OREB), and 2 assists.',
        tag: 'HACKETT • 14 & 9',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-14-49_147cdcee.png',
        caption: 'Adrian Pognotti (#44) secures one of Sacramento’s 44 boards (44-25 rebounding edge), posting 9 points (4-8 FG, 1-1 3PT), 9 rebounds, 3 assists, and 2 steals.',
        tag: 'POGNOTTI • 9 & 9',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-15-26_0b3d9e43.png',
        caption: 'George Madsen (#12) slices between Mo Alexander (#48) and Jack McMichael Jr. (#14). Madsen tallied 9 points and 3 assists in 26 minutes.',
        tag: 'MADSEN • 9 PTS',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-15-06_a4565a1f.png',
        caption: 'R.J. Rush (#6) elevates over Rickey Dunleavy Sr. (#18) as the Dynamics bounced back from a Dec 14 upset to reach 8-4.',
        tag: 'LA MOVES TO 8-4',
      },
    ],
    youtubeUrl: 'https://www.youtube.com/embed/Zslvp8H3HmY?si=1sq0bS6sqP9nmJOG',
    teams: {
      team1: 'Los Angeles Dynamics',
      team1Id: 'los-angeles-dynamics',
      score1: 61,
      team2: 'Sacramento Stallions',
      team2Id: 'sacramento-stallions',
      score2: 56,
    },
    quarterScores: [
      { period: 'Q1', team1: 12, team2: 22 },
      { period: 'Q2', team1: 16, team2: 11 },
      { period: 'Q3', team1: 12, team2: 14 },
      { period: 'Q4', team1: 21, team2: 9 },
    ],
    headlineQuote:
      'Down 47-40 entering the fourth quarter despite shooting 1-for-18 from three all night, Los Angeles unleashed a 21-9 final frame—shooting 54% FG, throwing down 4 dunks, going 7-for-8 at the stripe, and turning 4 Stallions turnovers into 8 points.',
    contentParagraphs: [
      'SACRAMENTO, CA — It was a textbook fourth-quarter heist in the state capital. Playing their first game since Dec 14, the Los Angeles Dynamics (8-4) fell behind 22-12 after one quarter and still trailed 47-40 heading into the fourth before flipping the script with an electrifying 21-9 closing blitz to escape Sacramento with a gritty 61-56 road win. The victory vaulted LA back ahead of the San Diego Sabrewolves into #3 overall (.667, 3.0 GB) while dropping the defending champion Stallions to 4-7.',
      'Sacramento looked poised to control the evening early, torching the nets at 62% FG (8-13) and 2-3 from deep in the opening frame to open a 22-12 lead, and carrying a 33-28 cushion into halftime behind 54% first-half shooting. Even in a gritty third quarter where Sacramento pounded the offensive glass for seven offensive boards to stretch its lead to 47-40, Los Angeles stayed within striking distance by protecting the rock—committing just ONE turnover in Q3 and ONE in Q4.',
      'When crunch time arrived, the Dynamics defense suffocated Sacramento. LA held the Stallions to 4-of-15 shooting (27% FG, 0-4 3PT) and just nine points in the final frame while answering with 54% shooting (7-13 FG), four thunderous dunks, 7-of-8 free-throw shooting, and an 8-1 points-off-turnovers edge. R.J. Rush led the charge with a game-high 20 points (6-14 FG) and 3 steals as Los Angeles overcame a brutal 1-for-18 night from three-point range and a massive 44-25 rebounding deficit by owning the free-throw line (18-22 vs 8-11), fast-break scoring (14-6), and points off turnovers (24-11, including 14-1 in the second half).',
      'For Sacramento, Frank Hackett led the Stallions with 14 points (7-15 FG), 9 rebounds (3 offensive), 2 assists, a steal, and a block in 25 minutes. Edgar Reynolds added 10 points (4-9 FG, 1-3 3PT), 4 rebounds, and 5 assists, while Adrian Pognotti posted 9 points (4-8 FG, 1-1 3PT), 9 rebounds, 3 assists, 2 steals, and a block, and George Madsen chipped in 9 points and 3 assists—but 17 Stallions turnovers (9 in the second half) proved fatal. Team Comparison — LA vs SAC: FG 21/50 (42%) vs 23/56 (41%) • 3PT 1/18 (6%) vs 2/11 (18%) • FT 18/22 (82%) vs 8/11 (73%) • Fast Break 14-6 • Paint 34-40 • 2nd Chance 0-6 • Bench 12-14 • AST 12-17 • REB 25-44 (OR 4-14, DR 21-30) • STL 11-9 • BLK 6-5 • TO (Pts Off) 10 (24) vs 17 (11) • Fouls 7-15 • Dunks 8-8.',
    ],
    playerStats: [
      { player: 'R.J. Rush', team: 'LA', stat: '20 PTS (6-14 FG), 3 STL • Game-High Scorer • POTG' },
      { player: 'LA Team Clutch Q4', team: 'LA', stat: '21-9 Q4 • 7-13 FG (54%), 7-8 FT (88%), 4 Dunks, 1 TO (8 Pts Off)' },
      { player: 'LA Starting Five', team: 'LA', stat: 'R.J. Rush (83), J. McMichael Jr. (97), R. Riley (78), S. Booker (75), M. Alexander (94)' },
      { player: 'F. Hackett', team: 'SAC', stat: '14 PTS (7-15 FG), 9 REB (3 OR), 2 AST, 1 STL, 1 BLK • 25 MIN' },
      { player: 'E. Reynolds', team: 'SAC', stat: '10 PTS (4-9 FG, 1-3 3PT), 4 REB, 5 AST, 1 STL, 1 BLK • 23 MIN' },
      { player: 'A. Pognotti', team: 'SAC', stat: '9 PTS (4-8 FG, 1-1 3PT), 9 REB, 3 AST, 2 STL, 1 BLK • 24 MIN' },
      { player: 'G. Madsen', team: 'SAC', stat: '9 PTS (3-8 FG, 0-2 3PT), 3 AST, 1 STL • 26 MIN' },
      { player: 'L. Bass', team: 'SAC', stat: '6 PTS (3-6 FG), 5 REB, 1 AST, 1 STL • 9 MIN' },
      { player: 'D.J. Brooks', team: 'SAC', stat: '3 PTS (1-2 FG), 2 REB, 2 STL, 1 BLK • 14 MIN' },
      { player: 'I. Levingston', team: 'SAC', stat: '3 PTS (1-1 FG), 2 REB • 8 MIN' },
      { player: 'R. Dunleavy Sr.', team: 'SAC', stat: '2 PTS (0-1 FG), 2 REB, 1 STL • 15 MIN' },
      { player: 'G. Jackson', team: 'SAC', stat: '0 PTS (0-2 FG), 4 REB, 2 AST, 1 BLK • 11 MIN' },
    ],
  },
  {
    id: 's4-g61-tigersharks-wire-to-wire-vipers-hardy-double-double',
    title: 'Donald Hardy’s 18/10 Double-Double Powers Tigersharks Wire-to-Wire Past Vipers 68-55',
    subtitle:
      'San Jose never trails at home (14-point peak lead), dominating paint points 34-24, bench scoring 26-18, and steals 9-3 to snap Long Beach’s two-game streak and climb to #2 in Northern Cali (3-4).',
    date: 'Season 4 Regular Season • Dec 27',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '3 min read',
    imageUrl: '/assets/aistudio/NBA_2K26_2027-01-01_01-16-47_9f13d9f2.png',
    imageCaption:
      'Official Dec 27 box score & matchup graphic — San Jose Tigersharks 68, Long Beach Vipers 55, led by Donald Hardy’s 18-point, 10-rebound double-double.',
    secondaryImage: '/assets/aistudio/NBA_2K26_2027-01-01_01-16-52_401493ec.png',
    secondaryImageCaption:
      'Team comparison from San Jose’s wire-to-wire 68-55 home victory over Long Beach (46% FG, 34-24 paint, 26-18 bench, 38-32 rebounds).',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-16-47_9f13d9f2.png',
        caption: 'San Jose Tigersharks full box score — Donald Hardy (18 PTS, 10 REB), P. Waters (10 PTS, 6 REB, 4 AST, 3 STL), and Dell Gooden (9 PTS, 2 BLK).',
        tag: 'SJ BOX SCORE • 68 PTS',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-16-50_8e1f9ab7.png',
        caption: 'Long Beach Vipers full box score — Rickey Dunleavy (18 PTS on 7-10 FG) and Grok Wilkens (9 REB, 6 AST).',
        tag: 'LB BOX SCORE • 55 PTS',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2027-01-01_01-16-52_401493ec.png',
        caption: 'Long Beach vs San Jose team comparison — Tigersharks controlled paint points (34-24), bench scoring (26-18), steals (9-3), and never trailed.',
        tag: 'TEAM COMPARISON',
      },
    ],
    teams: {
      team1: 'Long Beach Vipers',
      team1Id: 'long-beach-vipers',
      score1: 55,
      team2: 'San Jose Tigersharks',
      team2Id: 'san-jose-tigersharks',
      score2: 68,
    },
    quarterScores: [
      { period: 'Q1', team1: 13, team2: 20 },
      { period: 'Q2', team1: 12, team2: 17 },
      { period: 'Q3', team1: 9, team2: 9 },
      { period: 'Q4', team1: 21, team2: 22 },
    ],
    headlineQuote:
      'San Jose never gave Long Beach a single lead all night (14-0 biggest lead), riding Donald Hardy’s 7-of-10 double-double and 26 bench points to stay unbeaten at home (2-0).',
    contentParagraphs: [
      'SAN JOSE, CA — Protecting home court once again in front of a 99% capacity crowd, the San Jose Tigersharks (3-4) jumped ahead 20-13 after one quarter and 37-25 at halftime before cruising wire-to-wire past the Long Beach Vipers (2-7), 68-55. The victory snapped Long Beach’s two-game winning streak and propelled San Jose past Golden State and Sacramento into #6 overall (#2 Northern Cali).',
      'Forward Donald Hardy spearheaded the Tigersharks with a dominant 18 points (7-10 FG, 1-2 3PT, 3-4 FT) and 10 rebounds in 23 minutes. San Jose’s bench blew the game open with a 26-18 edge led by P. Waters (10 PTS, 6 REB, 4 AST, 3 STL in 13 MIN) and Dell Gooden (9 PTS, 3 REB, 2 BLK in 11 MIN), while A. Neal added 8 points (4-6 FG), Al Sloan chipped in 7 points and 6 rebounds, and Malique Pierce directed the offense with 6 assists and 2 steals.',
      'Rickey Dunleavy paced Long Beach with 18 points on efficient 7-of-10 shooting (4-6 FT), while Grok Wilkens grabbed 9 rebounds and dished 6 assists (4 PTS on 2-8 FG) and D. Anderson added 7 points. Team Comparison — LB vs SJ: FG 21/53 (40%) vs 26/57 (46%) • 3PT 4/16 (25%) vs 4/18 (22%) • FT 9/12 (75%) vs 12/18 (67%) • Fast Break 0-2 • Paint 24-34 • 2nd Chance 6-6 • Bench 18-26 • AST 17-14 • REB 32-38 (OR 4-7, DR 28-31) • STL 3-9 • BLK 3-3 • TO 12-8 • Fouls 13-9 • Biggest Lead 0-14 • TOP 14:51 vs 17:09.',
    ],
    playerStats: [
      { player: 'D. Hardy', team: 'SJ', stat: '18 PTS (7-10 FG, 1-2 3PT, 3-4 FT), 10 REB, 1 STL • POTG • 23 MIN' },
      { player: 'P. Waters', team: 'SJ', stat: '10 PTS (4-7 FG, 1-2 3PT), 6 REB, 4 AST, 3 STL • 13 MIN' },
      { player: 'D. Gooden', team: 'SJ', stat: '9 PTS (3-7 FG, 3-3 FT), 3 REB, 1 AST, 1 STL, 2 BLK • 11 MIN' },
      { player: 'A. Neal', team: 'SJ', stat: '8 PTS (4-6 FG), 1 STL • 18 MIN' },
      { player: 'A. Sloan', team: 'SJ', stat: '7 PTS (3-8 FG, 1-6 3PT), 6 REB, 1 STL • 20 MIN' },
      { player: 'F. Winston', team: 'SJ', stat: '5 PTS (2-7 FG, 1-5 3PT), 5 REB, 2 AST, 1 BLK • 19 MIN' },
      { player: 'M. Pierce', team: 'SJ', stat: '4 PTS (1-2 FG, 2-2 FT), 2 REB, 6 AST, 2 STL • 19 MIN' },
      { player: 'R. Dunleavy', team: 'LB', stat: '18 PTS (7-10 FG, 4-6 FT), 1 REB, 1 AST • 20 MIN' },
      { player: 'D. Anderson', team: 'LB', stat: '7 PTS (3-5 FG, 1-1 FT), 2 REB, 2 AST • 15 MIN' },
      { player: 'S. McMahon', team: 'LB', stat: '6 PTS (2-8 FG, 1-3 3PT), 1 REB, 5 AST • 18 MIN' },
      { player: 'M. Mayo', team: 'LB', stat: '5 PTS (2-3 FG, 1-2 3PT), 3 REB, 2 AST, 1 STL • 20 MIN' },
      { player: 'G. Wilkens', team: 'LB', stat: '4 PTS (2-8 FG), 9 REB, 6 AST, 1 STL • 20 MIN' },
      { player: 'J.C. McMillian', team: 'LB', stat: '4 PTS (2-7 FG), 5 REB, 1 STL • 21 MIN' },
    ],
  },
  {
    id: 's4-g59-sabrewolves-end-renegades-unbeaten-streak',
    title: 'Sabrewolves Hand Renegades First Loss 72-58 Behind Creek’s 21/11 Statement on Christmas Day',
    subtitle:
      'San Diego never trails in Oakland—shooting 51% FG, owning the glass 36-26, throwing down 11 dunks, and holding the previously unbeaten Renegades to 38% shooting—to extend its win streak to five and jump to #3 overall.',
    date: 'Season 4 Regular Season • Dec 25',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '4 min read',
    imageUrl: '/assets/aistudio/NBA_2K26_2026-12-31_23-38-44_3983913c.png',
    imageCaption:
      'Andre Creek (#45) skies above Jamar Dean (#10) and Joshua Bowen (#29) for a rim-rocking slam during a 21-point (9-10 FG, 2-3 3PT), 11-rebound showcase as San Diego ended Oakland’s unbeaten run 72-58.',
    secondaryImage: '/assets/aistudio/NBA_2K26_2026-12-31_23-39-05_1dd73d56.png',
    secondaryImageCaption:
      'Andre Creek (#45) stretches the floor from deep (2-3 3PT) as the Sabrewolves shot 51% from the field and outscored Oakland 39-29 after halftime.',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-31_23-38-44_3983913c.png',
        caption: 'Andre Creek (#45) jams over Jamar Dean (#10) and Joshua Bowen (#29). San Diego dominated dunks 11-3 and paint points 38-26.',
        tag: 'POTG • 21 PTS / 11 REB',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-31_23-39-05_1dd73d56.png',
        caption: 'Andre Creek (#45) knocks down one of his two three-pointers on a ruthless 9-of-10 shooting performance.',
        tag: '9-10 FG • 2-3 3PT',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-31_23-39-35_4f64b8ee.png',
        caption: 'Creek celebrates after draining a triple as San Diego surged to a 24-17 third quarter and its fifth straight victory (6-3).',
        tag: '5TH STRAIGHT WIN',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-31_23-38-03_ad29073d.png',
        caption: 'Jamar Dean (#10) attacks the rim past Wes Taylor (#19) with Cameron Barkley (#43) trailing. Dean paced Oakland with 17 points.',
        tag: 'DEAN • 17 PTS',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-31_23-37-53_fc16273e.png',
        caption: 'Jamar Dean (#10) rises for a perimeter jumper against Andre Creek (#45) as San Diego locked Oakland down to 38% FG and 29% 3PT.',
        tag: '38% OAK DEFENSE',
      },
    ],
    youtubeUrl: 'https://www.youtube.com/embed/rB_OoIF_KRM?si=A0ac1QYfMiWqVaLR',
    teams: {
      team1: 'San Diego Sabrewolves',
      team1Id: 'san-diego-sabrewolves',
      score1: 72,
      team2: 'Oakland Renegades',
      team2Id: 'oakland-renegades',
      score2: 58,
    },
    quarterScores: [
      { period: 'Q1', team1: 16, team2: 16 },
      { period: 'Q2', team1: 17, team2: 13 },
      { period: 'Q3', team1: 24, team2: 17 },
      { period: 'Q4', team1: 15, team2: 12 },
    ],
    headlineQuote:
      'San Diego never let Oakland hold a single lead all night (0 biggest lead), riding Andre Creek’s near-perfect 9-of-10 double-double and a 24-17 third-quarter blitz to leave the San Diego Strykers (10-0) as CCH’s lone undefeated team.',
    contentParagraphs: [
      'OAKLAND, CA — Christmas Day delivered a seismic shift atop the Season 4 standings. Visiting the previously unbeaten Oakland Renegades (9-1), the red-hot San Diego Sabrewolves (6-3) controlled the game from the opening tip and pulled away for a commanding 72-58 road victory. San Diego never trailed once (Oakland’s biggest lead: 0), stretching its winning streak to five games and leaping past Los Angeles into #3 overall while leaving the 10-0 San Diego Strykers as the league’s last unbeaten team.',
      'Center Andre Creek delivered a dominant Player of the Game masterpiece against Oakland’s frontcourt, pouring in a game-high 21 points on 9-of-10 shooting (2-3 3PT, 1-1 FT) with 11 rebounds in 28 minutes. All-Star guard Kirk Barnes backed him up with 16 points (4-9 3PT), 5 assists, and 2 steals, while Kurt Hood added 7 points (1-1 3PT), Cameron Barkley anchored the rim with 6 points, 6 rebounds, and 2 blocks, and Wes Taylor stuffed the box score with 5 points, 4 rebounds, 5 assists, 3 steals, and a block.',
      'After knotting the opening frame at 16-16 and taking a 33-29 edge into halftime, the Sabrewolves blew the doors open with a dazzling 24-17 third quarter—shooting 59% (10-17 FG), outscoring Oakland 16-6 in the paint, 11-2 in transition, and 9-0 off the bench while throwing down six third-quarter dunks. San Diego’s second unit outscored Oakland’s reserves 13-2 in the second half (17-14 overall), led by R. Glover (5 PTS on 2-2 FG in 4 minutes), Garrison Iverson (4 PTS, 2 STL, 1 BLK), Lynwood Washington Jr. (4 PTS, 3 AST), and M. Holland (6 REB).',
      'Oakland’s potent backcourt was forced to work for every inch: Jamar Dean finished with 17 points (5-13 FG, 0-5 3PT, 7 FT) and 3 assists, while Alonzo Reece posted 16 points (5-14 FG, 3-7 3PT) and 5 assists, but the rest of the Renegades combined for just 25 points as Joshua Bowen (4 PTS, 5 REB) and Carl Marks (2 PTS, 3 REB) were bottled up by San Diego’s Twin Towers. Team Comparison — SD vs OAK: FG 29/57 (51%) vs 20/52 (38%) • 3PT 8/22 (36%) vs 6/21 (29%) • FT 6/6 (100%) vs 12/13 (92%) • Fast Break 17-8 • Paint 38-26 • 2nd Chance 4-4 • Bench 17-14 • AST 20-14 • REB 36-26 (OR 7-4, DR 29-22) • STL 8-7 • BLK 5-3 • TO (Pts Off) 10 (11) vs 9 (10) • Fouls 9-4 • Dunks 11-3 • Biggest Lead 14-0 • TOP 16:57 vs 15:02.',
    ],
    playerStats: [
      { player: 'A. Creek', team: 'SD', stat: '21 PTS (9-10 FG, 2-3 3PT), 11 REB, 1 AST • POTG • 28 MIN' },
      { player: 'K. Barnes', team: 'SD', stat: '16 PTS (5-15 FG, 4-9 3PT), 3 REB, 5 AST, 2 STL • 25 MIN' },
      { player: 'K. Hood', team: 'SD', stat: '7 PTS (2-4 FG, 1-1 3PT), 1 REB, 2 AST • 19 MIN' },
      { player: 'C. Barkley', team: 'SD', stat: '6 PTS (3-5 FG), 6 REB, 2 AST, 2 BLK • 20 MIN' },
      { player: 'W. Taylor', team: 'SD', stat: '5 PTS (2-6 FG, 1-4 3PT), 4 REB, 5 AST, 3 STL, 1 BLK • 19 MIN' },
      { player: 'R. Glover', team: 'SD', stat: '5 PTS (2-2 FG), 1 REB • 4 MIN' },
      { player: 'G. Iverson', team: 'SD', stat: '4 PTS (2-5 FG), 2 STL, 1 BLK • 14 MIN' },
      { player: 'L. Washington Jr.', team: 'SD', stat: '4 PTS (2-5 FG), 1 REB, 3 AST, 1 STL, 1 BLK • 14 MIN' },
      { player: 'M. Holland', team: 'SD', stat: '2 PTS (1-2 FG), 6 REB • 11 MIN' },
      { player: 'J. Dean', team: 'OAK', stat: '17 PTS (5-13 FG, 0-5 3PT), 1 REB, 3 AST, 1 STL • 25 MIN' },
      { player: 'A. Reece', team: 'OAK', stat: '16 PTS (5-14 FG, 3-7 3PT), 3 REB, 5 AST, 1 STL, 1 BLK • 31 MIN' },
      { player: 'K. McLeod', team: 'OAK', stat: '5 PTS (1-3 FG, 1-1 3PT), 4 REB, 1 STL, 1 BLK • 19 MIN' },
      { player: 'J. Moon', team: 'OAK', stat: '5 PTS (2-5 FG, 1-4 3PT), 1 AST, 1 STL • 9 MIN' },
      { player: 'J. Bowen', team: 'OAK', stat: '4 PTS (2-3 FG), 5 REB, 1 AST, 1 STL, 1 BLK • 22 MIN' },
      { player: 'Z. Thompson', team: 'OAK', stat: '4 PTS (2-4 FG), 3 REB, 1 AST, 1 STL • 11 MIN' },
      { player: 'A. Woods', team: 'OAK', stat: '3 PTS (1-4 FG, 1-2 3PT), 2 REB • 14 MIN' },
      { player: 'C. Marks', team: 'OAK', stat: '2 PTS (1-3 FG), 3 REB, 1 AST • 19 MIN' },
      { player: 'S. Perry', team: 'OAK', stat: '2 PTS (1-3 FG), 3 REB, 1 AST, 1 STL • 11 MIN' },
    ],
  },
  {
    id: 's4-g57-sabrewolves-stifle-reds-creek-barkley-debut',
    title: 'Creek (19/12/4/4) & Barkley’s Debut Lift Sabrewolves Past Reds 62-45 for 4th Straight',
    subtitle:
      'San Diego never trails in a wire-to-wire win—building a 19-point peak lead, shooting 49% FG, and winning the glass 37-28—as Andre Creek dominates both ends and former DPOY Cameron Barkley grabs 12 boards in his Sabrewolves debut.',
    date: 'Season 4 Regular Season • Dec 23',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '4 min read',
    imageUrl: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_10_24_1de66171.png',
    imageCaption:
      'Andre Creek (#45) hangs in midair past Andor Marai (#44) during a two-way masterpiece (19 PTS, 12 REB, 4 STL, 4 BLK on 8-10 FG) as San Diego moves to 5-3 and #4 overall.',
    secondaryImage: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_12_26_74414589.png',
    secondaryImageCaption:
      'Cameron Barkley (#43) throws down a two-handed slam in his San Diego Sabrewolves debut, finishing with 6 points, 12 rebounds, 2 assists, and 1 block.',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_10_24_1de66171.png',
        caption: 'Andre Creek (#45) finishes around Andor Marai (#44) on his way to 19 points (8-10 FG), 12 rebounds, 4 steals, and 4 blocks.',
        tag: 'POTG • 19/12/4/4',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_12_26_74414589.png',
        caption: 'Cameron Barkley (#43) hammers home a dunk in his Sabrewolves debut alongside Creek, pulling down 12 boards.',
        tag: 'BARKLEY DEBUT',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_11_14_335ff675.png',
        caption: 'Kirk Barnes (#5) elevates for a jumper over Casey Gibson (#42). Barnes dished 4 assists with 7 points in the wire-to-wire win.',
        tag: 'BARNES • 94 OVR',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_09_16_198be393.png',
        caption: 'Andre Creek (#45) attacks the rim for a two-handed flush as San Diego dominated paint points 34-28.',
        tag: '34-28 PAINT EDGE',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-08_17_39_b73b625a.png',
        caption: 'Starting lineups: California Reds (Gibson, Roberts, Holman, Rodman, Marai) at San Diego Sabrewolves (Barnes, Taylor, Iverson, Barkley, Creek).',
        tag: 'STARTING LINEUPS',
      },
    ],
    youtubeUrl: 'https://www.youtube.com/embed/9Z15SHDkTig?si=SN8XshcmHJxnrXSJ',
    teams: {
      team1: 'California Reds',
      team1Id: 'california-reds',
      score1: 45,
      team2: 'San Diego Sabrewolves',
      team2Id: 'san-diego-sabrewolves',
      score2: 62,
    },
    quarterScores: [
      { period: 'Q1', team1: 10, team2: 14 },
      { period: 'Q2', team1: 10, team2: 15 },
      { period: 'Q3', team1: 14, team2: 18 },
      { period: 'Q4', team1: 11, team2: 15 },
    ],
    headlineQuote:
      'The new Twin Towers pairing of Andre Creek and Cameron Barkley immediately locked down the paint—combining for 24 rebounds and 5 blocks—as San Diego stretched its winning streak to four and climbed past California to #4 overall.',
    contentParagraphs: [
      'SAN DIEGO, CA — The San Diego Sabrewolves (5-3) rolled to a fourth consecutive victory on December 23, shutting down the California Reds (8-6) wire-to-wire for a 62-45 win that vaulted San Diego into #4 in the overall CCH standings. The Sabrewolves never trailed once all night, opening 14-10 after one quarter, extending the margin to 29-20 at halftime, and pushing the lead as high as 19 points behind crisp ball movement and suffocating rim protection.',
      'Center Andre Creek turned in an unforgettable Player of the Game line: 19 points on 8-of-10 shooting, 12 rebounds, 4 steals, 4 blocks, and 2 assists in 27 minutes. Making his highly anticipated Sabrewolves debut after the blockbuster trade with Golden State, former DPOY Cameron Barkley slotted right next to Creek in the starting frontcourt and hauled in 12 rebounds with 6 points (2-3 FG), 2 assists, and 1 block in 21 minutes. Together, the duo matched California’s interior tenacity and helped San Diego win the rebounding battle 37-28.',
      'San Diego’s depth overwhelmed California’s second unit 27-14. Lynwood Washington Jr. sparked the bench with 9 points (4-6 FG, 1-1 3PT), Kirk Barnes posted 7 points and a team-high 4 assists, and Kurt Hood (4 PTS, 4 REB, 3 AST) and M. Holland (4 PTS, 2 STL) made timely contributions as the Sabrewolves assisted on 22 of their 26 field goals.',
      'California got 20 points, 10 rebounds, and 4 blocks from star center Andor Marai, though San Diego forced him into 8-of-21 shooting. Kyle Robinson scored 10 points in 13 minutes and Donald Rodman grabbed 10 boards (6 PTS), but the Reds shot just 35% from the floor and 1-of-11 (9%) from three-point range as Stan Roberts went 0-of-8 (0-7 3PT). Team Comparison — CAL vs SD: FG 18/52 (35%) vs 26/53 (49%) • 3PT 1/11 (9%) vs 5/16 (31%) • FT 8/10 (80%) vs 5/7 (71%) • Fast Break 8-12 • Paint 28-34 • 2nd Chance 2-2 • Bench 14-27 • AST 14-22 • REB 28-37 (OR 3-4, DR 25-33) • STL 7-8 • BLK 6-7 • TO (Pts Off) 8 (7) vs 9 (6) • Fouls 4-7 • Dunks 6-8 • Biggest Lead 0-19 • TOP 16:36 vs 15:23.',
    ],
    playerStats: [
      { player: 'A. Creek', team: 'SD', stat: '19 PTS (8-10 FG), 12 REB, 2 AST, 4 STL, 4 BLK • POTG • 27 MIN' },
      { player: 'L. Washington Jr.', team: 'SD', stat: '9 PTS (4-6 FG, 1-1 3PT), 1 REB, 2 AST • 15 MIN' },
      { player: 'K. Barnes', team: 'SD', stat: '7 PTS (3-10 FG, 1-5 3PT), 4 AST, 1 STL • 21 MIN' },
      { player: 'C. Barkley', team: 'SD', stat: '6 PTS (2-3 FG), 12 REB, 2 AST, 1 BLK • SD Debut • 21 MIN' },
      { player: 'K. Hood', team: 'SD', stat: '4 PTS (2-4 FG), 4 REB, 3 AST • 15 MIN' },
      { player: 'M. Holland', team: 'SD', stat: '4 PTS (2-3 FG), 1 REB, 2 STL • 10 MIN' },
      { player: 'W. Taylor', team: 'SD', stat: '3 PTS (1-3 FG, 1-2 3PT), 3 AST, 1 STL • 19 MIN' },
      { player: 'A. Perben', team: 'SD', stat: '3 PTS (1-4 FG, 1-3 3PT), 3 AST • 8 MIN' },
      { player: 'W. Yorke', team: 'SD', stat: '3 PTS (1-1 FG, 1-1 3PT), 1 REB, 1 AST • 3 MIN' },
      { player: 'A. Marai', team: 'CAL', stat: '20 PTS (8-21 FG), 10 REB, 1 AST, 4 BLK • 28 MIN' },
      { player: 'K. Robinson', team: 'CAL', stat: '10 PTS (3-6 FG), 1 REB, 1 AST, 1 STL • 13 MIN' },
      { player: 'D. Rodman', team: 'CAL', stat: '6 PTS (3-6 FG), 10 REB, 1 AST, 1 STL • 23 MIN' },
      { player: 'C. Gibson', team: 'CAL', stat: '5 PTS (2-2 FG, 1-1 3PT), 1 REB, 1 AST, 2 STL • 20 MIN' },
      { player: 'J. Gordon', team: 'CAL', stat: '2 PTS (1-3 FG), 1 REB, 1 AST • 13 MIN' },
      { player: 'D. Irving', team: 'CAL', stat: '2 PTS (1-3 FG), 2 REB, 2 AST • 14 MIN' },
      { player: 'S. Roberts', team: 'CAL', stat: '0 PTS (0-8 FG, 0-7 3PT), 4 AST, 2 STL, 1 BLK • 22 MIN' },
      { player: 'M. Holman', team: 'CAL', stat: '0 PTS (0-2 FG), 1 REB, 1 AST, 1 BLK • 24 MIN' },
    ],
  },
  {
    id: 's4-g56-vipers-outlast-enterprise-dunleavy-daugherty-41',
    title: 'Dunleavy (26) & Wilkens (20/9) Spoil Enterprise’s New-Look Debuts in 83-78 Road Win',
    subtitle:
      'Long Beach notches its second straight victory—shooting 53% FG, hitting 22-of-26 free throws, and getting 21 bench points—to survive Carlton Daugherty’s 41-point eruption and ruin Tingus Atgusanas and Marc Cannady’s Golden State debuts.',
    date: 'Season 4 Regular Season • Dec 23',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '4 min read',
    imageUrl: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_17_47_01ed7517.png',
    imageCaption:
      'Grok Wilkens (#36) rises over triple coverage during a dominant two-way night (20 PTS, 9 REB, 3 BLK) as Long Beach outlasted Golden State 83-78 for its second straight victory.',
    secondaryImage: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_21_30_6f68ee29.png',
    secondaryImageCaption:
      'Carlton Daugherty (#28) rises over Maxwell Mayo (#6) during a blistering 41-point night (15-27 FG, 7-16 3PT) in a narrow home defeat.',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_17_47_01ed7517.png',
        caption: 'Grok Wilkens (#36) rises over triple coverage on his way to 20 points (8-13 FG, 2-3 3PT), 9 rebounds, and 3 blocks.',
        tag: '20 PTS • 9 REB • 3 BLK',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_21_30_6f68ee29.png',
        caption: 'Carlton Daugherty (#28) erupted for 41 points (15-27 FG, 7-16 3PT) against Long Beach’s perimeter defense.',
        tag: '41 PTS • DAUGHERTY',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-02_19_24_ef53c418.png',
        caption: 'Tingus Atgusanas (#11) debuted in Golden State pinstripes alongside fellow trade acquisition Marc Cannady.',
        tag: 'GSE DEBUT • #11',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-01_13_49_3fab96cf.png',
        caption: 'Starting lineups for Long Beach Vipers at Golden State Enterprise, featuring debuts for Atgusanas (81 PF) and Cannady (73 C).',
        tag: 'STARTING LINEUPS',
      },
    ],
    youtubeUrl: 'https://www.youtube.com/embed/kV19hZf5b_g?si=ydxV1QbERRYf_EUh',
    teams: {
      team1: 'Long Beach Vipers',
      team1Id: 'long-beach-vipers',
      score1: 83,
      team2: 'Golden State Enterprise',
      team2Id: 'golden-state-enterprise',
      score2: 78,
    },
    quarterScores: [
      { period: 'Q1', team1: 25, team2: 19 },
      { period: 'Q2', team1: 20, team2: 18 },
      { period: 'Q3', team1: 15, team2: 22 },
      { period: 'Q4', team1: 23, team2: 19 },
    ],
    headlineQuote:
      'Long Beach stayed composed after Golden State’s 22-15 third-quarter surge, knocking down 10-of-11 free throws in the fourth quarter to seal an 83-78 road win and extend its winning streak to two.',
    contentParagraphs: [
      'SAN FRANCISCO, CA — The surging Long Beach Vipers (2-6) made it two straight wins on December 23, spoiling the debut of Golden State Enterprise’s newly acquired frontcourt with an 83-78 road victory. Long Beach fired out of the gate to a 25-19 first quarter on 62% shooting and led 45-37 at halftime behind sharp ball movement (11 first-half assists) and clean shooting from Rickey Dunleavy.',
      'Dunleavy powered the Vipers in just 19 minutes with a team-high 26 points (6-11 FG, 3-5 3PT, implied 11 FT made from team 22/26 FT) and zero turnovers, while Grok Wilkens delivered a dominant two-way effort with 20 points (8-13 FG, 2-3 3PT), 9 rebounds, 3 blocks, and 2 assists. Long Beach’s bench outscored Golden State 21-10—sparked by W. Gibson’s 10 points (3-4 FG, 2-3 3PT) in only 7 minutes—while Sean McMahon dished out 8 assists and J.C. McMillian added 8 rebounds and 3 steals.',
      'Golden State (3-5) stormed back with a 22-15 third quarter to take control, fueled by a sensational scoring night from Carlton Daugherty. Daugherty poured in a game-high 41 points (15-27 FG, 7-16 3PT) after scoring 25 before halftime, including highlight dunks and contested jumpers. Trade acquisitions Tingus Atgusanas (3 PTS, team-high 8 REB, 3 AST, 1 STL) and Marc Cannady (8 PTS, 3-4 FG, 4 REB, 2 AST, 1 STL, 1 BLK) both started in Enterprise’s yellow pinstripes, and Jud Thompson added 9 points and 3 assists.',
      'In the decisive fourth quarter, Long Beach flipped the script at the charity stripe, burying 10-of-11 free throws (22-of-26 overall, 85% vs 14-of-19, 74%) and holding Golden State to 39% shooting (2-9 3PT) down the stretch. Team Comparison — LB vs GSE: FG 26/49 (53%) vs 27/55 (49%) • 3PT 9/21 (43%) vs 10/25 (40%) • FT 22/26 (85%) vs 14/19 (74%) • Fast Break 4-6 • Paint 24-30 • 2nd Chance 7-6 • Bench 21-10 • AST 19-14 • REB 30-30 (OR 5-8, DR 25-22) • STL 4-4 • BLK 3-2 • TO (Pts Off) 6 (13) vs 6 (12) • Fouls 12-15 • Dunks 2-7 • Biggest Lead 8-5 • TOP 16:29 vs 15:30.',
    ],
    playerStats: [
      { player: 'R. Dunleavy', team: 'LB', stat: '26 PTS (6-11 FG, 3-5 3PT), 2 AST, 0 TO • 19 MIN' },
      { player: 'G. Wilkens', team: 'LB', stat: '20 PTS (8-13 FG, 2-3 3PT), 9 REB, 2 AST, 1 STL, 3 BLK • 25 MIN' },
      { player: 'W. Gibson', team: 'LB', stat: '10 PTS (3-4 FG, 2-3 3PT), 1 REB, 1 AST • 7 MIN' },
      { player: 'M. Mayo', team: 'LB', stat: '8 PTS (2-5 FG), 3 REB • 25 MIN' },
      { player: 'J.C. McMillian', team: 'LB', stat: '5 PTS (1-2 FG, 1-1 3PT), 8 REB, 1 AST, 3 STL, 0 TO • 28 MIN' },
      { player: 'S. McMahon', team: 'LB', stat: '3 PTS (1-3 FG), 2 REB, 8 AST • 24 MIN' },
      { player: 'F. Elliott', team: 'LB', stat: '4 PTS (2-2 FG), 3 REB, 0 TO • 8 MIN' },
      { player: 'R. Brady', team: 'LB', stat: '4 PTS (2-2 FG), 1 REB, 0 TO • 7 MIN' },
      { player: 'D. Anderson', team: 'LB', stat: '3 PTS (1-5 3PT), 5 AST, 0 TO • 17 MIN' },
      { player: 'C. Daugherty', team: 'GSE', stat: '41 PTS (15-27 FG, 7-16 3PT), 1 REB, 1 AST • 28 MIN' },
      { player: 'J. Thompson', team: 'GSE', stat: '9 PTS (4-10 FG, 1-2 3PT), 2 REB, 3 AST • 24 MIN' },
      { player: 'M. Cannady', team: 'GSE', stat: '8 PTS (3-4 FG), 4 REB, 2 AST, 1 STL, 1 BLK • 25 MIN' },
      { player: 'K. Jordan', team: 'GSE', stat: '7 PTS (1-2 FG), 4 REB, 1 AST, 2 STL, 1 BLK • 22 MIN' },
      { player: 'C. Bryant', team: 'GSE', stat: '7 PTS (2-5 FG, 1-3 3PT), 1 REB, 2 AST, 0 TO • 15 MIN' },
      { player: 'T. Atgusanas', team: 'GSE', stat: '3 PTS (1-1 FG), 8 REB, 3 AST, 1 STL, 0 TO • 25 MIN' },
      { player: 'T. Clayton', team: 'GSE', stat: '3 PTS (1-1 3PT), 2 REB • 6 MIN' },
    ],
  },
  {
    id: 's4-g58-strykers-dominate-knights-hinton-23',
    title: 'Hinton Drops 23 in 18 Minutes as Strykers Roll to 10-0 Over Knights 74-53',
    subtitle:
      'San Diego explodes for a 45-23 halftime lead, dominates transition 19-0, and shoots 50% from the floor in camo alternate uniforms as A.J. Hinton (8-10 FG, 3-3 3PT), Ray Gamble (16 PTS), and DeAnte Gray (14/6/6) stay perfect.',
    date: 'Season 4 Regular Season • Dec 23',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '4 min read',
    imageUrl: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_03_00_6488c67b.png',
    imageCaption:
      'San Diego Strykers guard A.J. Hinton (#21) rises for a triple in camo alternate uniforms. Hinton erupted for 23 points on 8-of-10 shooting (3-3 3PT) in just 18 minutes as San Diego moved to 10-0.',
    secondaryImage: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_03_56_93a770fb.png',
    secondaryImageCaption:
      'Ray Gamble (#34) shoots over San Francisco’s Damian Gilmore (#11). Gamble poured in 16 points (4-8 3PT) with 4 assists and zero turnovers.',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_03_00_6488c67b.png',
        caption: 'A.J. Hinton (#21) scored 23 points (8-10 FG, 3-3 3PT) in only 18 minutes against the Knights.',
        tag: 'POTG • 23 PTS',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_03_56_93a770fb.png',
        caption: 'Ray Gamble (#34) connects over Damian Gilmore (#11) en route to 16 points and 4 assists (0 TO).',
        tag: '16 PTS • 4 3PM',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_27-08_04_27_46b92f7f.png',
        caption: 'San Diego showcased its camo alternate uniforms atop the Strykers midcourt logo in a wire-to-wire victory.',
        tag: '10-0 PERFECT START',
      },
    ],
    teams: {
      team1: 'San Francisco Knights',
      team1Id: 'san-francisco-knights',
      score1: 53,
      team2: 'San Diego Strykers',
      team2Id: 'san-diego-strykers',
      score2: 74,
    },
    quarterScores: [
      { period: 'Q1', team1: 12, team2: 24 },
      { period: 'Q2', team1: 11, team2: 21 },
      { period: 'Q3', team1: 16, team2: 18 },
      { period: 'Q4', team1: 14, team2: 11 },
    ],
    headlineQuote:
      'San Diego never trailed once—roaring to a 45-23 halftime lead on 61% shooting and a 13-0 first-half fast-break blitz—to become the first team in Season 4 to hit 10-0.',
    contentParagraphs: [
      'SAN DIEGO, CA — Dressed in sharp orange-and-black camo alternate uniforms, the #1 San Diego Strykers wasted zero time dispatching the San Francisco Knights 74-53 on December 23 to push their spotless record to 10-0. San Diego seized control with a 24-12 opening quarter and a scorching 9-for-13 (69%) second frame to take a commanding 45-23 lead into halftime, peaking at a 28-point advantage without ever surrendering a single lead.',
      'A.J. Hinton needed only 18 minutes to pour in a game-high 23 points on ruthless 8-of-10 shooting (3-3 3PT, implied 4 FT made from team 11/15 FT), adding 4 rebounds, 1 assist, 1 steal, and 1 block. Ray Gamble drained four triples for 16 points (6-12 FG, 4-8 3PT), 4 assists, 3 rebounds, 1 steal, and zero turnovers, while DeAnte Gray stuffed the box score with 14 points (6-11 FG), 6 rebounds, 6 assists, and 2 blocks. J. Grantham sparked both ends with 7 points (3-4 FG), 4 assists, 3 steals, and 2 blocks, and Carl Marshall added 6 points and 2 blocks.',
      'San Francisco fought back in the second half (30-29) and actually edged the Strykers on the glass (34-32) and paint points (32-30), led by Damian Gilmore’s team-high 13 points (6-11 FG), 3 assists, and 2 blocks. Erik Higgins finished a perfect 4-for-4 from the field (1-1 3PT) for 9 points and 4 rebounds, while Marty Dunn tallied 9 points (implied 5 FT made from team 7/10 FT), a game-high 8 rebounds, and 2 blocks.',
      'Team Comparison — SF vs SDS: FG 22/52 (42%) vs 28/56 (50%) • 3PT 2/11 (18%) vs 7/24 (29%) • FT 7/10 (70%) vs 11/15 (73%) • Fast Break 0-19 • Paint 32-30 • 2nd Chance 2-7 • Bench 14-15 • AST 11-18 • REB 34-32 (OR 9-7, DR 25-25) • STL 5-6 • BLK 5-7 • TO (Pts Off) 10 (3) vs 5 (10) • Fouls 9-10 • Dunks 4-6 • Biggest Lead 0-28 • TOP 18:38 vs 13:21.',
    ],
    playerStats: [
      { player: 'A.J. Hinton', team: 'SDS', stat: '23 PTS (8-10 FG, 3-3 3PT), 4 REB, 1 AST, 1 STL, 1 BLK • 18 MIN' },
      { player: 'R. Gamble', team: 'SDS', stat: '16 PTS (6-12 FG, 4-8 3PT), 3 REB, 4 AST, 1 STL, 0 TO • 24 MIN' },
      { player: 'D. Gray', team: 'SDS', stat: '14 PTS (6-11 FG, 0-4 3PT), 6 REB, 6 AST, 2 BLK • 26 MIN' },
      { player: 'J. Grantham', team: 'SDS', stat: '7 PTS (3-4 FG), 3 REB, 4 AST, 3 STL, 2 BLK • 16 MIN' },
      { player: 'C. Marshall', team: 'SDS', stat: '6 PTS (2-5 FG), 3 REB, 2 AST, 2 BLK • 18 MIN' },
      { player: 'J. Galloway', team: 'SDS', stat: '0 PTS (0-3 FG), 5 REB, 1 AST, 1 STL, 0 TO • 21 MIN' },
      { player: 'D. Gilmore', team: 'SF', stat: '13 PTS (6-11 FG, 1-2 3PT), 1 REB, 3 AST, 1 STL, 2 BLK • 27 MIN' },
      { player: 'E. Higgins', team: 'SF', stat: '9 PTS (4-4 FG, 1-1 3PT), 4 REB, 2 AST, 1 STL, 0 TO • 22 MIN' },
      { player: 'M. Dunn', team: 'SF', stat: '9 PTS (2-6 FG), 8 REB, 1 STL, 2 BLK • 23 MIN' },
      { player: 'G. Stefan', team: 'SF', stat: '6 PTS (3-8 FG), 1 REB, 2 AST • 18 MIN' },
      { player: 'M. Payton', team: 'SF', stat: '2 PTS (1-3 FG), 6 REB, 2 STL • 10 MIN' },
    ],
  },
  {
    id: 's4-g55-renegades-edge-tigersharks-dean-reece',
    title: 'Renegades Swipe 17 Steals to Survive Tigersharks Rally 58-55',
    subtitle:
      'Alonzo Reece scores 19 and Jamar Dean stuffs the box score (13 PTS, 6 AST, 5 STL) as unbeaten Oakland withstands San Jose’s 22-point fourth quarter and 16 points from Donald Hardy.',
    date: 'Season 4 Regular Season • Dec 22',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '4 min read',
    imageUrl: jamarDean1Img,
    imageCaption:
      'Oakland Renegades guard Jamar Dean posted 13 points (5-7 FG, 3-4 3PT), 6 assists, 5 steals, 4 rebounds, and 1 block as Oakland stayed unbeaten.',
    teams: {
      team1: 'San Jose Tigersharks',
      team1Id: 'san-jose-tigersharks',
      score1: 55,
      team2: 'Oakland Renegades',
      team2Id: 'oakland-renegades',
      score2: 58,
    },
    quarterScores: [
      { period: 'Q1', team1: 15, team2: 15 },
      { period: 'Q2', team1: 10, team2: 10 },
      { period: 'Q3', team1: 8, team2: 14 },
      { period: 'Q4', team1: 22, team2: 19 },
    ],
    headlineQuote:
      'Deadlocked 25-25 at halftime, Oakland took command with a 14-8 third quarter and 17 team steals before holding off San Jose’s furious 22-point fourth.',
    contentParagraphs: [
      'OAKLAND — Neither team led by more than a single bucket in a deadlocked first half (15-15 after Q1, 25-25 at halftime), before Oakland unleashed its signature ball-hawking defense in the third quarter. The Renegades outscored San Jose 14-8 in Q3 and racked up 17 team steals (forcing 18 Tigersharks turnovers) to build a 9-point cushion and survive a 22-point San Jose surge in the fourth.',
      'Alonzo Reece paced Oakland with 19 points (7-13 FG, 2-5 3PT, 3-3 FT), 3 assists, 2 steals, and a block, while Jamar Dean delivered one of the best all-around lines of the season with 13 points (5-7 FG, 3-4 3PT), 6 assists, 5 steals, 4 rebounds, and 1 block. Oakland went a perfect 4-for-4 from the free-throw line and dominated the offensive glass 11-6.',
      'San Jose shot 44% from the field (19-43) and received 19 bench points, led by Donald Hardy’s 16 points (7-10 FG, 3 REB) in the broadcast highlight line, keeping the game within one possession in the closing moments.',
      'Team Comparison — SJ vs OAK: FG 19/43 (44%) vs 24/57 (42%) • 3PT 5/13 (38%) vs 6/19 (32%) • FT 12/16 (75%) vs 4/4 (100%) • Paint 20-20 • Fast Break 2-0 • 2nd Chance 6-6 • Bench 19-7 • AST 12-17 • REB 28-30 (OR 6-11) • STL 7-17 • BLK 3-4 • TO 18-12 • Fouls 9-10 • Biggest Lead 1-9 • Attendance 95%. (Note: Dec 22 broadcast ticker listed OAK at 10-0 and SJ at 2-5 including one unlogged earlier meeting.)',
    ],
    playerStats: [
      { player: 'Alonzo Reece', team: 'OAK', stat: '19 PTS (7-13 FG, 2-5 3PT, 3-3 FT), 3 AST, 2 STL, 1 BLK • 26 MIN' },
      { player: 'Jamar Dean', team: 'OAK', stat: '13 PTS (5-7 FG, 3-4 3PT), 4 REB, 6 AST, 5 STL, 1 BLK • 24 MIN' },
      { player: 'K. McLeod', team: 'OAK', stat: '7 PTS (3-10 FG, 1-4 3PT), 3 REB, 3 STL, 1 AST • 21 MIN' },
      { player: 'C. Marks', team: 'OAK', stat: '6 PTS (3-10 FG), 5 REB, 2 STL, 1 AST, 1 BLK • 20 MIN' },
      { player: 'J. Bowen', team: 'OAK', stat: '6 PTS (3-6 FG), 5 REB, 4 AST, 1 STL • 21 MIN' },
      { player: 'A. Woods', team: 'OAK', stat: '5 PTS (2-4 FG, 1-1 FT), 2 REB, 1 BLK • 14 MIN' },
      { player: 'J. Moon', team: 'OAK', stat: '2 PTS (1-3 FG), 3 STL, 1 REB, 1 AST • 9 MIN' },
      { player: 'Donald Hardy', team: 'SJ', stat: '16 PTS (7-10 FG), 3 REB (broadcast ticker highlight)' },
    ],
  },
  {
    id: 's4-g54-stallions-top-admirals-pognotti',
    title: 'Pognotti (19) & Clean 3-Turnover Night Lift Stallions Over Admirals 62-53',
    subtitle:
      'Sacramento commits just three turnovers, forces 11 (8-0 steals edge), and converts 13 free throws to outlast Anaheim at Sac Town Arena.',
    date: 'Season 4 Regular Season • Dec 22',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '4 min read',
    imageUrl: pognottiVsFresnoImg,
    imageCaption:
      'Adrian Pognotti finished with 19 points (7-13 FG, 4-4 FT, .644 TS%), 6 rebounds (3 offensive), and 1 block with zero turnovers against Anaheim.',
    teams: {
      team1: 'Anaheim Admirals',
      team1Id: 'anaheim-admirals',
      score1: 53,
      team2: 'Sacramento Stallions',
      team2Id: 'sacramento-stallions',
      score2: 62,
    },
    quarterScores: [
      { period: 'Q1', team1: 14, team2: 17 },
      { period: 'Q2', team1: 13, team2: 13 },
      { period: 'Q3', team1: 17, team2: 21 },
      { period: 'Q4', team1: 9, team2: 11 },
    ],
    headlineQuote:
      'Bouncing back from a 35-point defeat to San Diego, Sacramento played spotless basketball—committing just three turnovers and swiping eight steals while holding Anaheim to 9 fourth-quarter points.',
    contentParagraphs: [
      'SACRAMENTO — Behind 18:11 time of possession and immaculate ball security, the Sacramento Stallions shook off their Dec 18 blowout loss to defeat the Anaheim Admirals 62-53 at Sac Town Arena. Sacramento committed just 3 turnovers all night compared to 11 for Anaheim and won the steals battle 8-0.',
      'Adrian Pognotti powered the Stallions with 19 points (7-13 FG, 1-3 3PT, 4-4 FT, .644 TS%), 6 rebounds (3 offensive), 1 block, and 0 turnovers in 21 minutes. George Madsen turned in an all-around gem with 9 points (5-6 FT), 5 rebounds, 5 assists, and 4 steals, while R. Dunleavy Sr. buried three triples for 9 points off the bench to spark a 24-18 reserve scoring edge.',
      'Anaheim actually shot slightly better from the floor (22/50, 44% vs 21/54, 39%) and won the defensive glass (28-23), but 20 team fouls sent Sacramento to the line 18 times (13-18 FT) compared to just 3-of-5 for the Admirals.',
      'Team Comparison — ANA vs SAC: FG 22/50 (44%) vs 21/54 (39%) • 3PT 6/17 (35%) vs 7/22 (32%) • FT 3/5 (60%) vs 13/18 (72%) • Paint 22-24 • Fast Break 2-0 • 2nd Chance 10-4 • Bench 18-24 • AST 5-14 • REB 34-29 (OR 6-6) • STL 0-8 • BLK 3-3 • TO 11-3 • Fouls 20-12 • Biggest Lead 3-10 • TOP 13:49 vs 18:11 • Attendance 100%.',
    ],
    playerStats: [
      { player: 'A. Pognotti', team: 'SAC', stat: '19 PTS (7-13 FG, 1-3 3PT, 4-4 FT), 6 REB (3 OR), 1 BLK, 0 TO • 21 MIN' },
      { player: 'G. Madsen', team: 'SAC', stat: '9 PTS (2-3 FG, 5-6 FT), 5 REB, 5 AST, 4 STL • 21 MIN' },
      { player: 'R. Dunleavy Sr.', team: 'SAC', stat: '9 PTS (3-7 FG, 3-6 3PT), 1 REB • 10 MIN' },
      { player: 'L. Bass', team: 'SAC', stat: '7 PTS (3-12 FG, 1-8 3PT), 2 AST, 1 REB, 1 BLK • 14 MIN' },
      { player: 'I. Levingston', team: 'SAC', stat: '5 PTS (2-2 FG, 1-1 FT), 5 REB, 3 AST, 0 TO • 20 MIN' },
      { player: 'J. Wilcox', team: 'SAC', stat: '5 PTS (2-4 FG, 1-1 3PT), 3 REB, 1 AST, 0 TO • 13 MIN' },
      { player: 'G. Jackson', team: 'SAC', stat: '3 PTS (1-4 FG, 1-3 3PT), 1 REB, 1 AST, 0 TO • 19 MIN' },
      { player: 'E. Reynolds', team: 'SAC', stat: '3 PTS (3-5 FT), 3 STL, 1 REB, 1 AST, 0 TO • 14 MIN' },
      { player: 'D.J. Brooks', team: 'SAC', stat: '2 PTS (1-7 FG), 1 STL, 1 BLK • 18 MIN' },
    ],
  },
  {
    id: 's4-blockbuster-trades-barkley-atgusanas-wingate-may',
    title: 'BLOCKBUSTER TRADE WIRE: Sabrewolves Land Cameron Barkley (88 OVR) from Enterprise; Mad Dogs & Admirals Swap Wings',
    subtitle:
      'San Diego forms a towering Twin Towers frontcourt alongside 93 OVR Andre Creek by sending Tingus Atgusanas and Marc Cannady to Golden State, while Fresno and Anaheim execute a four-player perimeter-for-frontcourt deal.',
    date: 'Season 4 Trade Wire • Dec 21',
    season: 4,
    category: 'feature',
    featured: false,
    author: 'CCH League Office & Trade Desk',
    readTime: '4 min read',
    imageUrl: '/assets/aistudio/8c751ac2-5f2b-4b77-88e9-f107be880704_37709494.webp',
    imageCaption:
      'BLOCKBUSTER DEAL: San Diego Sabrewolves acquire All-Star center Cameron Barkley (#43, 88 OVR, 4 YRS/$171.87M) and PF Ralph Gilyard from Golden State Enterprise for PF Tingus Atgusanas (#11, 81 OVR, 1 YR/$37.00M) and C Marc Cannady.',
    secondaryImage: '/assets/aistudio/d04aabd4-1d4a-4564-a2c0-e7482b2d52a0_02e8135f.webp',
    secondaryImageCaption:
      'MAD DOGS – ADMIRALS SWAP: Fresno acquires PF Clay May (#17, 74 OVR, 1 YR/$1.45M) and SG Steven Henderson Sr. from Anaheim in exchange for SG Donnell Wingate (#21, 73 OVR, 1 YR/$3.00M) and SF Dean Paxson.',
    galleryImages: [
      {
        url: '/assets/aistudio/8c751ac2-5f2b-4b77-88e9-f107be880704_37709494.webp',
        caption: 'San Diego Sabrewolves receive C Cameron Barkley (88 OVR) & PF Ralph Gilyard; Golden State Enterprise receive PF Tingus Atgusanas (81 OVR) & C Marc Cannady.',
        tag: 'BLOCKBUSTER',
      },
      {
        url: '/assets/aistudio/d04aabd4-1d4a-4564-a2c0-e7482b2d52a0_02e8135f.webp',
        caption: 'Fresno Mad Dogs receive PF Clay May (74 OVR) & SG Steven Henderson Sr.; Anaheim Admirals receive SG Donnell Wingate (73 OVR) & SF Dean Paxson.',
        tag: 'TRADE CONFIRMED',
      },
      {
        url: '/assets/aistudio/24ec9407-bb5f-4bbf-9d0d-0d5b1609fae6_2174ac61.webp',
        caption: 'Official CCH Season 4 League Transaction Wire confirming both completed trades.',
        tag: 'TRANSACTION WIRE',
      },
    ],
    teams: {
      team1: 'San Diego Sabrewolves',
      team1Id: 'san-diego-sabrewolves',
      team2: 'Golden State Enterprise',
      team2Id: 'golden-state-enterprise',
    },
    headlineQuote:
      'Two league-shaking trades hit the Season 4 wire: Cameron Barkley returns home to San Diego to pair with Andre Creek and Kirk Barnes, while Fresno shakes up its struggling 4-8 rotation with a four-player swap with Anaheim.',
    contentParagraphs: [
      'CALIFORNIA — The Season 4 trade market just exploded. With two completed four-player deals hitting the official league wire, four franchises across Northern and Southern California reshaped their rosters ahead of the midseason push. You can also catch up on recent Season 4 coverage—including the December 14 and December 17 Double Header recaps (Long Beach @ Los Angeles and San Francisco @ Fresno).',
      'TRADE 1 — SABREWOLVES LAND CAMERON BARKLEY (88 OVR) IN BLOCKBUSTER:\n• San Diego Sabrewolves Receive: C Cameron Barkley (#43, 88 OVR, $39.97M/yr • 4 YRS | $171.87M) and PF Ralph Gilyard.\n• Golden State Enterprise Receive: PF Tingus Atgusanas (#11, 81 OVR, $37.00M/yr • 1 YR | $37.00M) and C Marc Cannady.\n• Financial & Roster Impact: Net salary +$2.97M for San Diego / -$2.97M for Golden State (both clubs remain at 14 players; Hard Cap Room: $618.90M SD / $710.06M GS).\n• Why It Matters: San Diego (4-3, Won 3) reunites former Season 2 DPOY and Slam Dunk Champion Cameron Barkley with a franchise already boasting 93 OVR scoring guard Kirk Barnes and 93 OVR rim protector Andre Creek—instantly giving Coach Jacob Underwood the most imposing frontcourt tandem in CCH. Meanwhile, Golden State (3-4) clears long-term salary beyond this season with Atgusanas on an expiring $37M deal while pairing promising rookie frontcourt youth alongside #1 overall pick Carlton Daugherty.',
      'TRADE 2 — MAD DOGS & ADMIRALS SWAP FOUR PLAYERS:\n• Fresno Mad Dogs Receive: PF Clay May (#17, 74 OVR, $1.45M/yr • 1 YR | $1.45M) and SG Steven Henderson Sr.\n• Anaheim Admirals Receive: SG Donnell Wingate (#21, 73 OVR, $3.00M/yr • 1 YR | $3.00M) and SF Dean Paxson.\n• Financial & Roster Impact: Both franchises remain at 14 players (Hard Cap Room: $797.36M FRE / $654.39M ANA).\n• Why It Matters: Mired in a seven-game losing streak (4-8), Fresno reshuffles its perimeter and adds inexpensive frontcourt depth with Clay May alongside Lloyd Boomer and Geraldo Jones. Anaheim (3-5) adds young wing scoring and perimeter defense in Donnell Wingate and Dean Paxson to bolster Kirk Tinsley and Stephan Sirven in Southern California.',
    ],
    playerStats: [
      { player: 'Cameron Barkley', team: 'To SD Sabrewolves', stat: 'C • #43 • 88 OVR • 4 YRS / $171.87M ($39.97M/yr) • Ex-S2 DPOY' },
      { player: 'Ralph Gilyard', team: 'To SD Sabrewolves', stat: 'PF • 75 OVR • Frontcourt Depth • Rookie' },
      { player: 'Tingus Atgusanas', team: 'To GS Enterprise', stat: 'PF • #11 • 81 OVR • 1 YR / $37.00M (Expiring) • Stretch Big' },
      { player: 'Marc Cannady', team: 'To GS Enterprise', stat: 'C • 73 OVR • 2-Star Prospect • Colgate' },
      { player: 'Clay May', team: 'To Fresno Mad Dogs', stat: 'PF • #17 • 74 OVR • 1 YR / $1.45M • Frontcourt Help' },
      { player: 'Steven Henderson Sr.', team: 'To Fresno Mad Dogs', stat: 'SG • 71 OVR • Backcourt Depth • TCU' },
      { player: 'Donnell Wingate', team: 'To Anaheim Admirals', stat: 'SG • #21 • 73 OVR • 1 YR / $3.00M • Michigan State' },
      { player: 'Dean Paxson', team: 'To Anaheim Admirals', stat: 'SF • 75 OVR • Wing Depth • UMass-Lowell' },
    ],
  },
  {
    id: 's4-g53-strykers-rout-stallions-gray-hinton',
    title: 'Strykers Roll to 9-0 Behind 31 Assists & 35-Point Demolition of Stallions',
    subtitle:
      'DeAnte Gray (20 PTS, 7 AST, 3 BLK, 0 TO) and A.J. Hinton (15 PTS, 5 REB, 7 AST) headline a 59% shooting display as San Diego crushes Sacramento 84-49.',
    date: 'Season 4 Regular Season • Dec 18',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '4 min read',
    imageUrl: sdsVsFreGray3PtImg,
    imageCaption:
      'DeAnte Gray shot 8-of-11 (2-2 3PT) for a game-high 20 points, 7 assists, 3 blocks, and zero turnovers as San Diego stayed perfect at 9-0.',
    teams: {
      team1: 'San Diego Strykers',
      team1Id: 'san-diego-strykers',
      score1: 84,
      team2: 'Sacramento Stallions',
      team2Id: 'sacramento-stallions',
      score2: 49,
    },
    quarterScores: [
      { period: 'Q1', team1: 26, team2: 7 },
      { period: 'Q2', team1: 19, team2: 14 },
      { period: 'Q3', team1: 19, team2: 18 },
      { period: 'Q4', team1: 20, team2: 10 },
    ],
    headlineQuote:
      'A blistering 26-7 opening quarter set the tone as San Diego shot 59% from the floor, dished 31 assists on 37 field goals, and committed just four turnovers to push its streak to 9-0.',
    contentParagraphs: [
      'SACRAMENTO — The unbeaten #1 San Diego Strykers put on a clinic from the opening tip, exploding out of the gate 26-7 in the first quarter and never looking back in an 84-49 road demolition of the Sacramento Stallions. San Diego shot a scorching 59% FG (37-63) and 47% 3PT (7-15) while dishing 31 assists with just 4 turnovers.',
      'DeAnte Gray led the charge with 20 points (8-11 FG, 2-2 3PT, 2-3 FT), 7 assists, 3 blocks, 3 rebounds, 1 steal, and zero turnovers in 21 minutes. A.J. Hinton chipped in 15 points (7-10 FG), 5 rebounds, and 7 assists, Ben Best scored 15 points (7-14 FG, 3 OR), and Ray Gamble added 8 points (2-2 3PT), 7 rebounds, 4 assists, and 2 blocks.',
      'Adrian Pognotti paced Sacramento with 16 points (5-12 FG, 2-5 3PT, 4-5 FT), 4 rebounds, and 2 blocks, while L. Bass added 8 points off the bench. San Diego dominated the glass 33-22, paint 38-20, second-chance points 18-4, blocks 8-3, and steals 8-3.',
      'Power Rankings Ticker: 1 (▲ 1) San Diego Strykers • 2 (▲ 1) Oakland Renegades • 3 (▲ 1) Los Angeles Dynamics • 4 (▲ 3) San Diego Sabrewolves • 5 (-) California Reds • 6 (▲ 3) San Jose Tigersharks. Attendance: 100%.',
    ],
    playerStats: [
      { player: 'D. Gray', team: 'SDS', stat: '20 PTS (8-11 FG, 2-2 3PT, 2-3 FT), 3 REB, 7 AST, 1 STL, 3 BLK, 0 TO • 21 MIN' },
      { player: 'A.J. Hinton', team: 'SDS', stat: '15 PTS (7-10 FG, 1-3 3PT), 5 REB, 7 AST, 1 STL, 1 BLK • 21 MIN' },
      { player: 'B. Best', team: 'SDS', stat: '15 PTS (7-14 FG, 1-5 3PT), 4 REB (3 OR), 1 STL, 0 TO • 18 MIN' },
      { player: 'R. Gamble', team: 'SDS', stat: '8 PTS (3-4 FG, 2-2 3PT), 7 REB (2 OR), 4 AST, 2 BLK • 20 MIN' },
      { player: 'C. Marshall', team: 'SDS', stat: '8 PTS (4-7 FG), 5 REB, 5 AST, 1 STL • 17 MIN' },
      { player: 'E. Reynolds', team: 'SDS', stat: '7 PTS (3-3 FG, 1-1 3PT), 2 REB, 1 BLK • 11 MIN' },
      { player: 'J. Galloway', team: 'SDS', stat: '4 PTS (2-5 FG), 4 REB, 4 AST, 1 STL • 16 MIN' },
      { player: 'A. Pognotti', team: 'SAC', stat: '16 PTS (5-12 FG, 2-5 3PT, 4-5 FT), 4 REB, 2 BLK, 0 TO • 23 MIN' },
      { player: 'L. Bass', team: 'SAC', stat: '8 PTS (3-6 FG, 1-2 3PT, 1-1 FT), 2 REB (2 OR) • 15 MIN' },
      { player: 'G. Madsen', team: 'SAC', stat: '7 PTS (3-3 FG, 1-1 FT), 3 REB, 1 AST • 21 MIN' },
    ],
  },
  {
    id: 's4-g52-knights-snap-skid-mad-dogs',
    title: 'Ed Burks Drops 21 (5 Threes) as Knights Storm Past Mad Dogs 65-54 for First Season 4 Win',
    subtitle:
      'San Francisco snaps a nine-game losing streak behind a dominant 38-26 second half, 22-6 second-half paint advantage, and just four turnovers, while Lloyd Boomer scores 25 in Fresno’s seventh straight defeat.',
    date: 'Season 4 Regular Season • Dec 17',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    youtubeUrl: 'https://www.youtube.com/watch?v=NgHN7SXTBLE',
    imageUrl: burksSfVsFreImg,
    imageCaption:
      'San Francisco Knights guard Ed Burks (#23) rises for a perimeter jumper over Fresno’s defense. Burks scored 21 points with five threes, 3 assists, 2 steals, and 0 turnovers to lead SF to its first victory of Season 4.',
    teams: {
      team1: 'San Francisco Knights',
      team1Id: 'san-francisco-knights',
      score1: 65,
      team2: 'Fresno Mad Dogs',
      team2Id: 'fresno-mad-dogs',
      score2: 54,
    },
    quarterScores: [
      { period: 'Q1', team1: 16, team2: 16 },
      { period: 'Q2', team1: 11, team2: 12 },
      { period: 'Q3', team1: 19, team2: 12 },
      { period: 'Q4', team1: 19, team2: 14 },
    ],
    headlineQuote:
      'Deadlocked in a gritty 28-27 halftime slugfest, San Francisco unleashed a 38-26 second half—owning the paint 22-6 and committing only four turnovers—to break through for win #1.',
    contentParagraphs: [
      'FRESNO, CA — The drought is finally over in San Francisco. Behind sharp perimeter scoring from Ed Burks, tireless interior work from Marty Dunn, and spotless ball security, the San Francisco Knights (1-9) marched into Fresno on December 17 and defeated the Mad Dogs (4-8) 65-54 to snap a nine-game season-opening skid.',
      'HOW THE GAME WAS WON — A 38-26 SECOND-HALF PAINT & DUNK SURGE:\nAfter trading blows in a tight opening half (tied 16-16 after Q1, Fresno ahead 28-27 at the break), the Knights seized total command out of the locker room. San Francisco outscored Fresno 19-12 in the third quarter and 19-14 in the fourth to stretch the lead as high as 15 points. The decisive swing came right at the rim: SF punished Fresno 22-6 in second-half paint points (including 14-2 in Q4) and threw down five second-half dunks to Fresno’s zero (4-0 in Q4). The Knights also won the rebounding battle 38-32 (12-7 offensive) and committed just 4 turnovers all night while forcing 8 Fresno giveaways for an 11-7 edge in points off turnovers.',
      'SAN FRANCISCO KNIGHTS STANDOUTS:\n• Ed Burks (Player of the Game): 21 points (8-19 FG, 5 3PM), 3 assists, 2 steals, 1 rebound, and 0 turnovers in 23 minutes.\n• Marty Dunn: 13 points (5-8 FG), 5 rebounds, 1 assist, and 0 turnovers anchored the interior.\n• Lex McDaniels: 10 points (3-11 FG, 2-4 3PT), a game-high 6 assists, 5 rebounds, and 1 steal.\n• D. Cage (7 PTS, 2-4 FG, 1-1 3PT), Gheorghe Stefan (6 PTS on 3-3 FG, 1 STL, 1 BLK), Erik Higgins (4 PTS, team-high 7 REB, 2-2 FG, 1 STL, 1 BLK), Damian Gilmore (2 PTS, 6 REB), N. Battle (2 PTS), and M. Payton (5 REB, 1 BLK) delivered balanced two-way support.',
      'FRESNO MAD DOGS STANDOUTS:\n• Lloyd Boomer did everything he could to stop the bleeding, pouring in a game-high 25 points (9-21 FG, 3-5 3PT), 3 blocks, 2 assists, 1 rebound, and 1 steal.\n• Luke Davidson (7 PTS, 3-5 FG, 1-3 3PT) and Carson Graham (7 PTS, 5 REB, 1 BLK) chipped in secondary scoring, while Louis Lucas grabbed a game-high 11 rebounds with 6 points (3-4 FG) and 1 block. C. Simms (4 PTS, 2 AST), Donnell Wingate (3 PTS, 3 AST), K. Izzet (2 PTS), and Geraldo Jones (3 REB, 2 AST, 2 STL) rounded out Fresno’s lineup as the Mad Dogs dropped their seventh consecutive game.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Knights 25-of-56 (45%) vs. Mad Dogs 20-of-50 (40%)\n• Three-Pointers: Knights 8-of-18 (44%) vs. Mad Dogs 6-of-16 (38%)\n• Free Throws: Knights 7-of-13 (54%) vs. Mad Dogs 8-of-10 (80%)\n• Paint, Fast Break & Glass: Paint 28-24 SF (22-6 2nd Half); Fast Break 12-7 SF; 2nd Chance 4-4; Bench 15-13 SF; Assists 15-10 SF; Rebounds 38-32 SF (12-7 OFF); Steals 5-3 SF; Blocks 6-3 FRE; Turnovers (Pts Off) 4 (11) SF vs. 8 (7) FRE; Fouls 7 SF vs. 9 FRE; Dunks 5-4 SF (5-0 2nd Half); Biggest Lead 15 SF vs. 5 FRE; Time of Possession 15:31 SF vs. 16:27 FRE.',
    ],
    playerStats: [
      { player: 'Ed Burks', team: 'San Francisco Knights', stat: '21 PTS (8-19 FG, 5 3PM), 3 AST, 2 STL, 1 REB, 0 TO' },
      { player: 'Marty Dunn', team: 'San Francisco Knights', stat: '13 PTS (5-8 FG), 5 REB, 1 AST, 0 TO' },
      { player: 'Lex McDaniels', team: 'San Francisco Knights', stat: '10 PTS (3-11 FG, 2-4 3PT), 6 AST, 5 REB, 1 STL' },
      { player: 'D. Cage', team: 'San Francisco Knights', stat: '7 PTS (2-4 FG, 1-1 3PT), 1 REB, 1 AST in 8 MIN' },
      { player: 'Erik Higgins', team: 'San Francisco Knights', stat: '4 PTS (2-2 FG), 7 REB, 1 AST, 1 STL, 1 BLK' },
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '25 PTS (9-21 FG, 3-5 3PT), 3 BLK, 2 AST, 1 STL' },
      { player: 'Louis Lucas', team: 'Fresno Mad Dogs', stat: '6 PTS (3-4 FG), 11 REB, 1 AST, 1 BLK' },
      { player: 'Luke Davidson', team: 'Fresno Mad Dogs', stat: '7 PTS (3-5 FG, 1-3 3PT), 2 REB' },
    ],
  },
  {
    id: 's4-g51-vipers-upset-dynamics-first-win',
    title: 'Long Beach Vipers Shoot 69% From Three to Stun Los Angeles Dynamics 79-70 for First Win of Season 4',
    subtitle:
      'Grok Wilkens drops 21 points (3-5 3PT) and Long Beach detonates for a 28-13 second quarter while drilling 11-of-16 from beyond the arc to snap its six-game losing streak on the road.',
    date: 'Season 4 Regular Season • Dec 14',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    youtubeUrl: 'https://www.youtube.com/watch?v=NgHN7SXTBLE',
    imageUrl: mcMillianLbVsLaImg,
    imageCaption:
      'Long Beach Vipers forward J.C. McMillian (#30) attacks the rim past Los Angeles Dynamics forward Steven Booker (#39). McMillian went a perfect 3-of-3 from deep while posting 10 points, 8 rebounds, 4 steals, and 3 blocks.',
    teams: {
      team1: 'Long Beach Vipers',
      team1Id: 'long-beach-vipers',
      score1: 79,
      team2: 'Los Angeles Dynamics',
      team2Id: 'los-angeles-dynamics',
      score2: 70,
    },
    quarterScores: [
      { period: 'Q1', team1: 18, team2: 21 },
      { period: 'Q2', team1: 28, team2: 13 },
      { period: 'Q3', team1: 16, team2: 20 },
      { period: 'Q4', team1: 17, team2: 16 },
    ],
    headlineQuote:
      'After dropping back-to-back one-point heartbreakers, Long Beach erupted for 28 points in the second quarter and burned Los Angeles for 11-of-16 three-point shooting (69%) to knock off the Dynamics on their home floor.',
    contentParagraphs: [
      'LOS ANGELES, CA — Coming off agonizing one-point defeats to Anaheim (67-66) and California (60-59), the Long Beach Vipers (1-6) finally delivered a complete stunner on December 14. Blazing the nets from long range in front of a sold-out LA crowd, Long Beach upset the Los Angeles Dynamics (7-4) 79-70 to notch its first victory of Season 4.',
      'HOW THE GAME WAS WON — A 28-13 SECOND-QUARTER AVALANCHE & 69% FROM DEEP:\nLos Angeles edged ahead 21-18 after the first quarter, but Long Beach caught absolute fire in the second. Behind sharp ball movement and scorching shooting (9-of-14 FG and 5-of-6 from deep in Q2 alone), the Vipers outscored the Dynamics 28-13 to grab a commanding 46-34 halftime lead (7-of-8 3PT in the first half). Though LA fought back with a 20-16 third quarter and held a 34-24 edge in paint points, Long Beach answered every run, won the rebounding battle 35-28 (9-7 offensive), doubled LA in second-chance points (10-5), and finished an electric 11-of-16 (69%) from three-point territory.',
      'LONG BEACH VIPERS STANDOUTS:\n• Grok Wilkens (Player of the Game): 21 points (8-14 FG, 3-5 3PT, 2-2 FT), 6 rebounds (2 offensive), 2 assists, and 1 steal in 22 minutes.\n• Maxwell Mayo: 14 points (5-8 FG, 4-5 FT), 4 assists, and 2 rebounds.\n• Rickey Dunleavy: 11 points (4-8 FG, 1-2 3PT, 2-3 FT), 4 rebounds, 2 assists, 2 blocks, and 1 steal.\n• J.C. McMillian: All-around wrecking ball with 10 points (3-4 FG, 3-3 3PT, 1-2 FT), 8 rebounds, 4 steals, and 3 blocks.\n• Sean McMahon added 9 points (2-2 3PT), 4 rebounds, and 4 assists; R. Brady sparked the bench with 8 points (2-2 3PT, 2-2 FT) in 7 minutes; F. Elliott chipped in 4 points, W. Gibson scored 2 points in his Long Beach outing, and G. Henderson Sr. hauled in 3 boards.',
      'LOS ANGELES DYNAMICS STANDOUTS:\n• R.J. Rush led Los Angeles with 17 points (5-12 FG, 1-3 3PT, 6-6 FT), 4 assists, 3 rebounds, 3 steals, and 0 turnovers.\n• Mo Alexander posted 15 points (6-8 FG, 1-1 3PT), a game-high 9 rebounds, 3 steals, and 2 blocks.\n• Jack McMichael Jr. tallied 14 points (4-4 FT), 4 assists, 3 steals, and 1 block but was forced into an uncharacteristic 4-of-18 shooting night (2-9 3PT). Steven Booker scored 8 points (4-5 FG), B. Humphries added 6 points, R. Forte and C. Miller scored 3 points each, and U. Kramer and J. Mullin added 2 apiece.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Vipers 27-of-53 (51%) vs. Dynamics 24-of-53 (45%)\n• Three-Pointers: Vipers 11-of-16 (69%) vs. Dynamics 6-of-15 (40%)\n• Free Throws: Vipers 14-of-18 (78%) vs. Dynamics 16-of-18 (89%)\n• Paint, Transition & Glass: Fast Break 17-9 LA; Paint 34-24 LA; 2nd Chance 10-5 LB; Bench 16-14 LA; Assists 16-13 LB; Rebounds 35-28 LB (9-7 OFF); Steals 10-7 LA; Blocks 8-6 LA; Turnovers (Pts Off) 12 (13) LB vs. 9 (17) LA; Fouls 10 LB vs. 11 LA; Dunks 6-1 LA; Biggest Lead 14 LB vs. 6 LA; Time of Possession 16:30 LB vs. 15:29 LA; Attendance 100%.',
    ],
    playerStats: [
      { player: 'Grok Wilkens', team: 'Long Beach Vipers', stat: '21 PTS (8-14 FG, 3-5 3PT, 2-2 FT), 6 REB, 2 AST, 1 STL' },
      { player: 'Maxwell Mayo', team: 'Long Beach Vipers', stat: '14 PTS (5-8 FG, 4-5 FT), 4 AST, 2 REB' },
      { player: 'Rickey Dunleavy', team: 'Long Beach Vipers', stat: '11 PTS (4-8 FG, 1-2 3PT), 4 REB, 2 BLK, 1 STL' },
      { player: 'J.C. McMillian', team: 'Long Beach Vipers', stat: '10 PTS (3-3 3PT), 8 REB, 4 STL, 3 BLK' },
      { player: 'Sean McMahon', team: 'Long Beach Vipers', stat: '9 PTS (2-2 3PT), 4 REB, 4 AST' },
      { player: 'R.J. Rush', team: 'Los Angeles Dynamics', stat: '17 PTS (5-12 FG, 6-6 FT), 4 AST, 3 STL, 0 TO' },
      { player: 'Mo Alexander', team: 'Los Angeles Dynamics', stat: '15 PTS (6-8 FG, 1-1 3PT), 9 REB, 3 STL, 2 BLK' },
      { player: 'Jack McMichael Jr.', team: 'Los Angeles Dynamics', stat: '14 PTS (4-18 FG, 2-9 3PT, 4-4 FT), 4 AST, 3 STL' },
    ],
  },
  {
    id: 's4-podcast-updates-scores-stats-standings',
    title: 'S4 Updates Podcast: Scores, Stats & Standings Breakdown Through December 13',
    subtitle:
      'Cali Championship Hoops dives into all December 1–13 results, updated Season 4 standings, unbeaten 8-0 starts by San Diego Strykers and Oakland Renegades, Andor Marai’s surge leading the 8-5 California Reds, and Sacramento’s Frank Hackett injury update.',
    date: 'Season 4 Podcast • Dec 15',
    season: 4,
    category: 'feature',
    featured: false,
    author: 'Cali Championship Hoops Podcast Desk',
    readTime: 'Watch Episode',
    youtubeUrl: 'https://www.youtube.com/watch?v=x16ZvqdoVbA',
    imageUrl: aMaraiS4_1Img,
    imageCaption:
      'California Reds center Andor Marai (#44) rises high in Season 4 action. Marai claimed November Southern Cali Player of the Month honors, tied the CCH single-game record with 21 rebounds, and anchored California’s Dec 13 comeback over Long Beach.',
    headlineQuote:
      'Fifty games into Season 4, two unbeaten titans sit at 8-0 while Andor Marai and the California Reds have roared back to 8-5 on a three-game winning streak.',
    contentParagraphs: [
      'CALIFORNIA — Tune into the latest official Cali Championship Hoops Season 4 podcast episode covering every major score, statistical race, and standings shakeup through December 13. All previous front-page game recaps—including November 29’s Los Angeles @ San Diego Sabrewolves upset and earlier November showcases—remain archived right here in the CCH News Archives.',
      'ANDOR MARAI & THE CALIFORNIA REDS SURGE (8-5, WON 3):\nCalifornia Reds centerpiece Andor Marai (#44) continues to headline Season 4’s interior dominance. After earning November Southern Cali Player of the Month honors and tying the all-time CCH single-game rebounding record with 21 boards against San Francisco, Marai powered the Reds through a 34-point road demolition at Fresno (80-46 on Dec 3) and a dramatic 12-point halftime comeback against Long Beach (60-59 on Dec 13, posting 14 points, 9 rebounds, and 4 blocks).',
      'TOP STORYLINES COVERED IN THIS EPISODE:\n• Two Unbeaten Juggernauts (8-0): San Diego Strykers (+22.4 DIFF) pulled away from Sacramento 76-62 on Dec 9, while Oakland Renegades (+14.8 DIFF) rolled past Fresno 81-63 on Dec 1.\n• Los Angeles Dynamics Bounce Back (7-3): Swept a December home-and-home against Golden State (56-50 on Dec 1, 78-72 on Dec 6) behind R.J. Rush (16.4 PPG) and Mo Alexander (9.0 RPG, 3.5 APG).\n• Playoff Race & Injury Impact: San Diego Sabrewolves (4-3, Won 3) jumped to #5 after routing Fresno 80-45, San Jose (2-3, Won 2) climbed to #7 via a 27-11 fourth-quarter rally, and defending champion Sacramento (3-5) survived Anaheim 99-92 in overtime while absorbing the tough news that All-Star PF Frank Hackett is sidelined 2–4 months with a lower leg stress fracture.',
    ],
    playerStats: [
      { player: 'Andor Marai', team: 'California Reds', stat: 'Nov POTM • 14 PTS, 9 REB, 4 BLK vs. LB (Dec 13) • Tied 21-REB CCH Record' },
      { player: 'San Diego Strykers', team: 'Southern Cali #1', stat: '8-0 (1.000) • 76.5 PPG, 54.1 PAPG (+22.4 DIFF)' },
      { player: 'Oakland Renegades', team: 'Northern Cali #1', stat: '8-0 (1.000) • 69.4 PPG, 54.6 PAPG (+14.8 DIFF)' },
      { player: 'Frank Hackett', team: 'Sacramento Stallions', stat: 'Injury Update: Lower Leg Stress Fracture (Out 2–4 Months)' },
    ],
  },
  {
    id: 's4-g50-reds-comeback-edge-vipers-marai',
    title: 'Reds Erase 12-Point Halftime Deficit to Edge Vipers 60-59 Behind Marai’s Two-Way Takeover',
    subtitle:
      'Andor Marai (14 PTS, 9 REB, 4 BLK), Stan Roberts (12 PTS, 5-6 FG), and Kyle Robinson (11 PTS, 3-5 3PT) fuel a ferocious 40-27 second-half rally as California extends its winning streak to three games (8-5).',
    date: 'Season 4 Regular Season • Dec 13',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    imageUrl: maraiVsLbImg,
    imageCaption:
      'California Reds center Andor Marai (#44) anchored both ends on Dec 13 with 14 points, 9 rebounds, and 4 blocks to complete a 12-point halftime comeback over the Long Beach Vipers.',
    teams: {
      team1: 'California Reds',
      team1Id: 'california-reds',
      score1: 60,
      team2: 'Long Beach Vipers',
      team2Id: 'long-beach-vipers',
      score2: 59,
    },
    quarterScores: [
      { period: 'Q1', team1: 10, team2: 18 },
      { period: 'Q2', team1: 10, team2: 14 },
      { period: 'Q3', team1: 23, team2: 14 },
      { period: 'Q4', team1: 17, team2: 13 },
    ],
    headlineQuote:
      'Trailing 32-20 at halftime, California turned up the defensive heat with a 40-27 second half and five blocked shots to escape with their third straight win.',
    contentParagraphs: [
      'CALIFORNIA — Staring at a 32-20 halftime hole against a hungry Long Beach squad chasing its first win of Season 4, the California Reds (8-5) refused to fold on December 13. Fueled by relentless paint defense, timely perimeter shooting, and poised free-throw execution down the stretch, California roared back for a 40-27 second half to clip the Long Beach Vipers (0-6) by a single point, 60-59.',
      'HOW THE GAME WAS WON — A 23-14 THIRD QUARTER FLIPS THE SCRIPT:\nLong Beach controlled the opening 16 minutes behind aggressive perimeter scoring from Grok Wilkens and razor-sharp finishing from J.C. McMillian, building an 18-10 lead after one and stretching the cushion to 32-20 by the break. California emerged from halftime completely transformed: the Reds erupted for 23 points in the third quarter to slice the deficit to three before closing out a tense 17-13 fourth quarter at the foul line. California owned the glass 36-29 (including an 11-8 offensive rebounding edge), swatted five shots to Long Beach’s one, and turned a 10-of-13 performance at the charity stripe (compared to Long Beach’s 4-of-5) into the winning margin.',
      'CALIFORNIA REDS STANDOUTS:\n• Andor Marai (Player of the Game): 14 points (6-11 FG, 2-6 3PT), 9 rebounds (3 offensive), 4 blocks, and 1 assist, deterring drives all second half.\n• Stan Roberts: 12 points on clinical 5-of-6 shooting (2-2 3PT), 2 rebounds, and 1 assist.\n• Kyle Robinson: Instant bench spark with 11 points (4-8 FG, 3-5 3PT) and 1 rebound in just 11 minutes.\n• Donald Rodman: 7 points and 3 rebounds; Casey Gibson: 6 points (4-4 FT), 3 rebounds, 3 assists, and 0 turnovers; Malik GPT Holman: 4 points; Jadon Gordon: 3 points, 7 rebounds; D. Irving: 2 points, 5 rebounds; D. Pittman: 1 point.',
      'LONG BEACH VIPERS STANDOUTS:\n• Grok Wilkens led all scorers with 15 points (5-14 FG, 3-10 3PT, 2-2 FT), 3 rebounds, 2 assists, and 1 steal.\n• J.C. McMillian was virtually automatic with 13 points on 6-of-7 shooting (1-2 3PT), 3 rebounds, 2 steals, 1 block, and 0 turnovers.\n• S. McMahon added 9 points (4-5 FG), F. Elliott owned the glass with 10 rebounds (5 offensive) and 5 points, S. Henderson Sr. chipped in 5 points, Maxwell Mayo handed out a game-high 5 assists with 6 rebounds and 3 points, Gibson scored 3 points, and Dunleavy, Anderson, and Brady added 2 points apiece.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Reds 21-of-50 (42%) vs. Vipers 24-of-56 (43%)\n• Three-Pointers: Reds 8-of-23 (35%) vs. Vipers 7-of-22 (32%)\n• Free Throws: Reds 10-of-13 (77%) vs. Vipers 4-of-5 (80%)\n• Paint, Bench & Glass: Points in the Paint 20-16 LB; Bench Points tied 17-17; Rebounds 36-29 CAL (11-8 OFF); Assists 12-7 LB; Blocks 5-1 CAL; Turnovers 13 CAL vs. 9 LB.',
    ],
    playerStats: [
      { player: 'Andor Marai', team: 'California Reds', stat: '14 PTS, 9 REB (3 OR), 4 BLK, 1 AST (6-11 FG, 2-6 3PT)' },
      { player: 'Stan Roberts', team: 'California Reds', stat: '12 PTS, 2 REB, 1 AST (5-6 FG, 2-2 3PT)' },
      { player: 'Kyle Robinson', team: 'California Reds', stat: '11 PTS, 1 REB in 11 MIN (4-8 FG, 3-5 3PT)' },
      { player: 'Casey Gibson', team: 'California Reds', stat: '6 PTS, 3 REB, 3 AST, 0 TO (4-4 FT)' },
      { player: 'Grok Wilkens', team: 'Long Beach Vipers', stat: '15 PTS, 3 REB, 2 AST, 1 STL (5-14 FG, 3-10 3PT, 2-2 FT)' },
      { player: 'J.C. McMillian', team: 'Long Beach Vipers', stat: '13 PTS, 3 REB, 2 STL, 1 BLK, 0 TO (6-7 FG, 1-2 3PT)' },
      { player: 'F. Elliott', team: 'Long Beach Vipers', stat: '5 PTS, 10 REB (5 OR), 1 AST, 1 STL (2-3 FG)' },
      { player: 'Maxwell Mayo', team: 'Long Beach Vipers', stat: '3 PTS, 6 REB, 5 AST (1-4 FG, 1-2 3PT)' },
    ],
  },
  {
    id: 's4-g49-sabrewolves-demolish-mad-dogs-third-straight',
    title: 'Kirk Barnes Explodes for 40 Points (8 Threes) & Sabrewolves Crush Glass 53-20 in 80-45 Road Demolition of Mad Dogs',
    subtitle:
      'Barnes racks up 40 PTS, 9 REB (6 OR), and 4 AST, Andre Creek posts an 11/11 double-double, and San Diego out-rebounds Fresno 22-3 on the offensive glass to roll wire-to-wire for its third straight win (4-3).',
    date: 'Season 4 Regular Season • Dec 12',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    imageUrl: sdReboundS4Img,
    imageCaption:
      'Kirk Barnes erupted for 40 points (8-16 3PT) and 9 rebounds as the San Diego Sabrewolves demolished Fresno 80-45 on Dec 12 behind a staggering 53-20 rebounding advantage.',
    teams: {
      team1: 'San Diego Sabrewolves',
      team1Id: 'san-diego-sabrewolves',
      score1: 80,
      team2: 'Fresno Mad Dogs',
      team2Id: 'fresno-mad-dogs',
      score2: 45,
    },
    quarterScores: [
      { period: 'Q1', team1: 25, team2: 8 },
      { period: 'Q2', team1: 17, team2: 11 },
      { period: 'Q3', team1: 17, team2: 14 },
      { period: 'Q4', team1: 21, team2: 12 },
    ],
    headlineQuote:
      'Kirk Barnes poured in 40 points with eight triples while San Diego grabbed 22 offensive rebounds—more than Fresno’s entire team total of 20 rebounds—in a wire-to-wire 35-point rout.',
    contentParagraphs: [
      'FRESNO, CA — Continuing the hottest turnaround in Cali Championship Hoops, the San Diego Sabrewolves (4-3) marched into a 99% capacity Fresno arena on December 12 and delivered an unforgettable 80-45 wire-to-wire demolition of the Fresno Mad Dogs (4-7).',
      'HOW THE GAME WAS WON — A 25-8 OPENING BLITZ & HISTORIC 53-20 GLASS ANNIHILATION:\nSan Diego never trailed for a single second (Biggest Lead: 36-0), burying Fresno under a 25-8 first-quarter avalanche and building a 42-19 halftime cushion before winning every single frame (17-14 Q3, 21-12 Q4). The Sabrewolves completely obliterated Fresno on the boards 53-20 (+33!), pulling down a jaw-dropping 22 offensive rebounds to Fresno’s 3—generating 20 more field-goal attempts (71 vs. 51)—while draining 10-of-24 threes (42%) compared to Fresno’s icy 2-of-13 (15%) and going a perfect 6-of-6 at the stripe.',
      'SAN DIEGO SABREWOLVES STANDOUTS:\n• Kirk Barnes (Player of the Game): Unleashed one of the greatest scoring displays of Season 4 with 40 points on 14-of-24 shooting (8-16 3PT, 4-4 FT), 9 rebounds (6 offensive!), and 4 assists in just 26 minutes.\n• Kurt Hood: Efficient 13 points (5-7 FG, 1-1 3PT, 2-2 FT), 3 rebounds, and 1 block in 15 minutes.\n• Andre Creek: Dominant two-way double-double with 11 points (5-9 FG, 1-2 3PT), a game-high 11 rebounds (3 offensive), 2 assists, 2 steals, and 2 blocks.\n• Wes Taylor added 6 points and 6 rebounds; Garrison Iverson (4 PTS, 7 REB) and Tingus Atgusanas (7 REB, 5 OR, 3 AST, 1 BLK, 0 TO) controlled the glass; Lynwood Washington Jr. dished 4 assists with 0 turnovers and a block; Rick Glover (4 PTS) and Matt Holland (2 PTS, 3 REB) rounded out a 19-13 bench edge.',
      'FRESNO MAD DOGS STANDOUTS & STRUGGLES:\n• Lloyd Boomer was the lone Mad Dog in double figures with 10 points (3-5 FG, 4-4 FT) in 21 minutes.\n• D. Wingate (7 PTS, 3-10 FG, 1 STL, 1 BLK), Luke Davidson (7 PTS, 1-3 3PT), C. Simms (5 PTS, 2 AST), Geraldo Jones (4 PTS), and L. Felder (4 PTS, 3 REB) struggled against San Diego’s length as Fresno shot 35% overall and dropped its sixth consecutive contest.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Sabrewolves 32-of-71 (45%) vs. Mad Dogs 18-of-51 (35%)\n• Three-Pointers: Sabrewolves 10-of-24 (42%) vs. Mad Dogs 2-of-13 (15%)\n• Free Throws: Sabrewolves 6-of-6 (100%) vs. Mad Dogs 7-of-9 (78%)\n• Glass & Interior: Rebounds 53-20 SD (22-3 OFF, 31-17 DEF); Points in the Paint 34-22 SD; 2nd Chance 10-2 SD; Bench 19-13 SD; Assists 16-8 SD; Blocks 5-3 SD; Team Fouls 8 SD vs. 13 FRE; Biggest Lead 36-0 SD; Time of Possession 18:17 SD vs. 13:43 FRE.',
    ],
    playerStats: [
      { player: 'Kirk Barnes', team: 'San Diego Sabrewolves', stat: '40 PTS (14-24 FG, 8-16 3PT, 4-4 FT), 9 REB (6 OR), 4 AST' },
      { player: 'Kurt Hood', team: 'San Diego Sabrewolves', stat: '13 PTS (5-7 FG, 1-1 3PT, 2-2 FT), 3 REB, 1 BLK' },
      { player: 'Andre Creek', team: 'San Diego Sabrewolves', stat: '11 PTS (5-9 FG), 11 REB (3 OR), 2 AST, 2 STL, 2 BLK' },
      { player: 'Tingus Atgusanas', team: 'San Diego Sabrewolves', stat: '7 REB (5 OR), 3 AST, 1 BLK, 0 TO' },
      { player: 'Lynwood Washington Jr.', team: 'San Diego Sabrewolves', stat: '4 AST, 1 BLK, 0 TO in 14 MIN' },
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '10 PTS (3-5 FG, 4-4 FT), 1 AST' },
      { player: 'Luke Davidson', team: 'Fresno Mad Dogs', stat: '7 PTS (3-8 FG, 1-3 3PT), 2 REB, 1 AST, 1 STL' },
      { player: 'D. Wingate', team: 'Fresno Mad Dogs', stat: '7 PTS (3-10 FG), 1 STL, 1 BLK' },
    ],
  },
  {
    id: 's4-g48-stallions-outlast-admirals-overtime-thriller',
    title: 'Pognotti (25) & Madsen (20) Carry Short-Handed Stallions Past Sirven’s 26-Point Gem in 99-92 Overtime Shootout',
    subtitle:
      'Playing their first game without injured All-Star Frank Hackett, Sacramento converts 24 free throws and gets 37 bench points to survive Anaheim’s 4th-quarter rally with a 19-12 OT explosion.',
    date: 'Season 4 Regular Season • Dec 11',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    imageUrl: pognottiVsFresnoImg,
    imageCaption:
      'Adrian Pognotti (25 PTS, 6 REB) and George Madsen (20 PTS, 8-11 FG) stepped up without injured Frank Hackett to lift Sacramento past Anaheim 99-92 in overtime on Dec 11.',
    teams: {
      team1: 'Sacramento Stallions',
      team1Id: 'sacramento-stallions',
      score1: 99,
      team2: 'Anaheim Admirals',
      team2Id: 'anaheim-admirals',
      score2: 92,
    },
    quarterScores: [
      { period: 'Q1', team1: 23, team2: 20 },
      { period: 'Q2', team1: 32, team2: 25 },
      { period: 'Q3', team1: 15, team2: 17 },
      { period: 'Q4', team1: 10, team2: 18 },
      { period: 'OT', team1: 19, team2: 12 },
    ],
    headlineQuote:
      'Without injured All-Star Frank Hackett, Adrian Pognotti and George Madsen combined for 45 points and Sacramento poured in 19 points in overtime to win Season 4’s highest-scoring shootout (191 total points).',
    contentParagraphs: [
      'ANAHEIM, CA — Playing their first full game since All-Star power forward Frank Hackett went down with a lower leg stress fracture (out 2–4 months), the defending champion Sacramento Stallions (3-5) delivered a gutsy 99-92 overtime triumph over the Anaheim Admirals (3-5) on December 11 in Season 4’s highest-scoring game (191 combined points).',
      'HOW THE OVERTIME THRILLER UNFOLDED:\nSacramento raced to a 55-45 halftime cushion behind a blistering 32-point second quarter and led by as many as 17 points before Anaheim caught fire—shooting an eye-popping 57% from the field (39-of-69) and locking down the fourth quarter 18-10 to force overtime at 80-80. In the extra period, Sacramento’s physicality and bench depth proved decisive: the Stallions outscored Anaheim 19-12 in OT, dominated the free-throw line all night (24-of-34 vs. 8-of-11 as Anaheim committed 23 fouls to Sacramento’s 13), crushed bench scoring 37-22, and protected the ball (11 turnovers vs. 18 for Anaheim).',
      'SACRAMENTO STALLIONS STANDOUTS:\n• Adrian Pognotti (Player of the Game): Anchored the frontcourt with 25 points (8-13 FG, 9-11 FT), 6 rebounds, 2 assists, and 2 steals in 27 minutes.\n• George Madsen: Surgical 20 points on 8-of-11 shooting (1-2 3PT, 3-3 FT), 6 rebounds, 1 assist, and 1 steal with 0 fouls.\n• L. Bass provided huge scoring punch with 14 points (5-11 FG, 2-5 3PT), 3 rebounds, 2 assists, and 1 block; R. Dunleavy Sr. erupted for 10 points (2-3 FG, 5-8 FT) and 2 assists in just 10 minutes.\n• I. Levingston (9 PTS, 3-5 FG, 0 TO) and E. Reynolds (9 PTS, 2 AST) fueled the bench; Gemini Jackson handed out 5 assists (4 PTS), Z. Dawson grabbed 5 rebounds (3 offensive), and D.J. Brooks and J. Wilcox added 4 points each.',
      'ANAHEIM ADMIRALS STANDOUTS:\n• Stephan Sirven led all scorers with a sensational 26 points on 9-of-11 shooting (3-3 3PT, 5-6 FT), 6 rebounds, 2 assists, and 2 steals.\n• Pete Dantley starred with 18 points (9-14 FG), a game-high 7 assists, and 4 rebounds.\n• K. Tinsley went a perfect 6-of-6 from the floor for 12 points, 6 assists, and 5 rebounds; J. Wingate posted 8 points (2-5 3PT), 4 rebounds, and 3 blocks; Tracy Howard pulled down a team-high 7 rebounds with 6 points; B. Washburn and E. Ferguson scored 5 apiece; C. May, M. Jones-Garcia, and O. Markov added 4 points each.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Stallions 35-of-66 (53%) vs. Admirals 39-of-69 (57%)\n• Three-Pointers: Stallions 5-of-14 (36%) vs. Admirals 6-of-17 (35%)\n• Free Throws: Stallions 24-of-34 (71%) vs. Admirals 8-of-11 (73%)\n• Key Edges: Paint 52-50 SAC; 2nd Chance 14-6 SAC; Bench 37-22 SAC; Assists 23-19 ANA; Rebounds 36-33 ANA (6-6 OFF); Steals 7-5 ANA; Blocks 5-2 ANA; Turnovers 11 SAC vs. 18 ANA; Team Fouls 13 SAC vs. 23 ANA; Biggest Lead 17-6 SAC; Time of Possession 23:26 SAC vs. 16:34 ANA.',
    ],
    playerStats: [
      { player: 'Adrian Pognotti', team: 'Sacramento Stallions', stat: '25 PTS (8-13 FG, 9-11 FT), 6 REB, 2 AST, 2 STL' },
      { player: 'George Madsen', team: 'Sacramento Stallions', stat: '20 PTS (8-11 FG, 1-2 3PT, 3-3 FT), 6 REB, 1 STL' },
      { player: 'L. Bass', team: 'Sacramento Stallions', stat: '14 PTS (5-11 FG, 2-5 3PT), 3 REB, 2 AST, 1 BLK' },
      { player: 'R. Dunleavy Sr.', team: 'Sacramento Stallions', stat: '10 PTS (2-3 FG, 5-8 FT), 2 AST in 10 MIN' },
      { player: 'Stephan Sirven', team: 'Anaheim Admirals', stat: '26 PTS (9-11 FG, 3-3 3PT, 5-6 FT), 6 REB, 2 AST, 2 STL' },
      { player: 'Pete Dantley', team: 'Anaheim Admirals', stat: '18 PTS (9-14 FG), 7 AST, 4 REB (2 OR)' },
      { player: 'K. Tinsley', team: 'Anaheim Admirals', stat: '12 PTS (6-6 FG), 6 AST, 5 REB, 1 STL, 1 BLK' },
      { player: 'J. Wingate', team: 'Anaheim Admirals', stat: '8 PTS (2-5 3PT), 4 REB, 3 BLK, 2 AST' },
    ],
  },
  {
    id: 's4-g47-tigersharks-rally-past-mad-dogs-home-opener',
    title: 'A. Neal’s 18-Point Burst & 27-11 Fourth Quarter Power Tigersharks Past Mad Dogs 63-54 in Home Opener',
    subtitle:
      'Neal pours in 18 points in 14 minutes, Al Sloan adds 14 (5-6 FG), Donald Hardy nets 11, and debuting guard Speedy Hanson grabs 3 steals as San Jose dominates 2nd-chance points 16-2 and commits just 5 turnovers.',
    date: 'Season 4 Regular Season • Dec 10',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    imageUrl: sjAtFre1Img,
    imageCaption:
      'San Jose detonated for a 27-11 fourth quarter behind A. Neal (18 PTS in 14 MIN) and Al Sloan (14 PTS) to rally past Fresno 63-54 in the Tigersharks’ Dec 10 home opener.',
    teams: {
      team1: 'San Jose Tigersharks',
      team1Id: 'san-jose-tigersharks',
      score1: 63,
      team2: 'Fresno Mad Dogs',
      team2Id: 'fresno-mad-dogs',
      score2: 54,
    },
    quarterScores: [
      { period: 'Q1', team1: 9, team2: 13 },
      { period: 'Q2', team1: 14, team2: 18 },
      { period: 'Q3', team1: 13, team2: 12 },
      { period: 'Q4', team1: 27, team2: 11 },
    ],
    headlineQuote:
      'Down 43-36 entering the fourth quarter, San Jose committed only five turnovers all night and detonated for a 27-11 final frame to ignite its sellout home opener.',
    contentParagraphs: [
      'SAN JOSE, CA — Playing in front of a 100% capacity home crowd for the first time in Season 4 after four straight road games, the San Jose Tigersharks (2-3) authored an electrifying fourth-quarter comeback on December 10, outscoring the Fresno Mad Dogs (4-6) 27-11 down the stretch for a 63-54 victory.',
      'HOW THE GAME WAS WON — 27-11 FOURTH QUARTER, 16-2 SECOND CHANCE & 5 TURNOVERS:\nFresno jumped ahead 13-9 after one and built a 31-23 halftime lead, staying in front 43-36 through three quarters despite star scorer Lloyd Boomer battling foul trouble (eventually fouling out with 6 fouls). In the fourth quarter, San Jose’s ball security and interior pressure overwhelmed Fresno: the Tigersharks committed only 5 turnovers all night (forcing 12), crushed second-chance scoring 16-2, dominated the paint 28-18, and won assists 17-9 to secure their second straight win and vault into #7 in the standings.',
      'SAN JOSE TIGERSHARKS STANDOUTS:\n• A. Neal (Player of the Game): Electric microwave scoring with a game-high 18 points (8-14 FG, 2-3 3PT), 1 steal, 1 block, and 0 turnovers in just 14 minutes.\n• Al Sloan: Ultra-efficient 14 points (5-6 FG, 1-1 3PT, 3-3 FT), 6 rebounds (2 offensive), and 0 turnovers.\n• Donald Hardy: 11 points (4-6 FG, 1-2 3PT, 2-2 FT), 3 rebounds, 2 steals, and 2 blocks.\n• M. Pierce (6 PTS, 4-4 FT, 4 AST, 0 TO) and F. Winston (5 PTS, 6 REB, 4 AST, 1 BLK) controlled the half-court offense; recent free-agent signing Speedy Hanson made an immediate defensive splash in his Tigersharks debut with a game-high 3 steals and 0 turnovers in 9 minutes; P. Waters (3 PTS, 3 AST, 1 BLK), D. Gooden (3 AST), D. Butler (4 REB), and L. Nicholson chipped in key minutes.',
      'FRESNO MAD DOGS STANDOUTS:\n• Luke Davidson led Fresno with 13 points (5-8 FG, 1-3 3PT, 2-2 FT), 3 rebounds, and 2 assists.\n• Lloyd Boomer was held to 9 points on 4-of-15 shooting (1-6 3PT) before fouling out in 21 minutes; C. Simms matched him with 9 points (3-6 FG) in 11 minutes; Geraldo Jones added 7 points (3-3 FT).\n• Fresno’s frontcourt swatted 8 shots—led by D. Paxson (3 BLK, 4 PTS), D. Wingate (2 BLK, 4 PTS), and K. Izzet (2 BLK, 5 REB)—while C. Graham grabbed a team-high 7 rebounds with 3 assists and L. Lucas added 6 boards.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Tigersharks 24-of-58 (41%) vs. Mad Dogs 21-of-53 (40%)\n• Three-Pointers: Both teams 5-of-17 (29%)\n• Free Throws: Tigersharks 10-of-13 (77%) vs. Mad Dogs 7-of-7 (100%)\n• Key Edges: Paint 28-18 SJ; 2nd Chance 16-2 SJ; Bench 25-21 SJ; Assists 17-9 SJ; Steals 7-2 SJ; Blocks 8-5 FRE; Rebounds 35-33 FRE (9-8 OFF SJ); Turnovers 5 SJ vs. 12 FRE; Biggest Lead 9-8 SJ; Time of Possession 17:07 SJ vs. 14:53 FRE.',
    ],
    playerStats: [
      { player: 'A. Neal', team: 'San Jose Tigersharks', stat: '18 PTS (8-14 FG, 2-3 3PT), 1 STL, 1 BLK, 0 TO in 14 MIN' },
      { player: 'Al Sloan', team: 'San Jose Tigersharks', stat: '14 PTS (5-6 FG, 1-1 3PT, 3-3 FT), 6 REB (2 OR), 0 TO' },
      { player: 'Donald Hardy', team: 'San Jose Tigersharks', stat: '11 PTS (4-6 FG, 2-2 FT), 3 REB, 2 STL, 2 BLK' },
      { player: 'F. Winston', team: 'San Jose Tigersharks', stat: '5 PTS, 6 REB, 4 AST, 1 BLK' },
      { player: 'Speedy Hanson', team: 'San Jose Tigersharks', stat: 'SJ Debut: 3 STL, 2 REB, 0 TO in 9 MIN' },
      { player: 'Luke Davidson', team: 'Fresno Mad Dogs', stat: '13 PTS (5-8 FG, 1-3 3PT, 2-2 FT), 3 REB, 2 AST, 1 STL' },
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '9 PTS (4-15 FG, 1-6 3PT), 4 REB, 6 FLS' },
      { player: 'C. Graham', team: 'Fresno Mad Dogs', stat: '3 PTS, 7 REB, 3 AST, 1 STL, 1 BLK' },
    ],
  },
  {
    id: 's4-g46-strykers-stay-unbeaten-rally-past-stallions',
    title: 'Gamble (19), Best (14) & Hinton’s Near Triple-Double Keep Strykers Unbeaten at 8-0 in 76-62 Rout of Stallions',
    subtitle:
      'San Diego shoots a scorching 56% from the field and 60% from three (9-15) with 24 assists to erase a 38-37 halftime deficit, while Sacramento loses All-Star Frank Hackett to injury in just 13 minutes.',
    date: 'Season 4 Regular Season • Dec 9',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    imageUrl: sdsVsCalNov19Img,
    imageCaption:
      'Ray Gamble (19 PTS, 7 REB) and A.J. Hinton (10 PTS, 7 REB, 8 AST) guided the unbeaten San Diego Strykers to 8-0 behind 56% shooting and a 39-24 second half on Dec 9.',
    teams: {
      team1: 'San Diego Strykers',
      team1Id: 'san-diego-strykers',
      score1: 76,
      team2: 'Sacramento Stallions',
      team2Id: 'sacramento-stallions',
      score2: 62,
    },
    quarterScores: [
      { period: 'Q1', team1: 24, team2: 20 },
      { period: 'Q2', team1: 13, team2: 18 },
      { period: 'Q3', team1: 22, team2: 12 },
      { period: 'Q4', team1: 17, team2: 12 },
    ],
    headlineQuote:
      'After trailing 38-37 at halftime, San Diego unleashed a 39-24 second half while shooting 56% overall and 60% from deep to stay flawless at 8-0.',
    contentParagraphs: [
      'SAN DIEGO, CA — Defending champion Sacramento threw its best punch in the first half on December 9, briefly taking a 38-37 halftime lead, before the undefeated San Diego Strykers (8-0) shifted into overdrive for a 39-24 second half and a commanding 76-62 home victory.',
      'HOW THE GAME WAS WON — 56% FG, 60% 3PT, 24 ASSISTS & SECOND-HALF LOCKDOWN:\nSan Diego opened 24-20 before Sacramento countered with an 18-13 second quarter. Out of the locker room, the Strykers locked Sacramento down to just 12 points in each of the final two quarters while carving up the defense with 24 assists on 31 made field goals (56% FG, 9-of-15 from deep for 60%), building a 15-point peak lead and committing only 7 team fouls all night. Adding salt to Sacramento’s wounds, All-Star forward Frank Hackett departed after just 13 minutes (2 PTS, 2 REB) with the lower leg stress fracture that sidelines him 2–4 months.',
      'SAN DIEGO STRYKERS STANDOUTS:\n• Ray Gamble (Player of the Game): Game-high 19 points on 8-of-14 shooting (1-2 3PT), 7 rebounds (2 offensive), 3 assists, 1 steal, and 1 block in 23 minutes.\n• Ben Best: Blistering 14 points on 4-of-5 shooting (3-4 3PT, 3-4 FT) with 2 assists, 1 steal, and 0 turnovers in 15 minutes.\n• A.J. Hinton: All-around brilliance with 10 points (4-8 FG, 2-4 3PT), 7 rebounds, a game-high 8 assists, 1 steal, and 1 block with 0 fouls.\n• DeAnte Gray flirted with a triple-double of his own (8 PTS, 7 REB, 7 AST, 1 STL, 0 TO); Justin Galloway scored 9 points (4-6 FG, 1-1 3PT), Edmond Reynolds went 2-for-2 (1-1 3PT) for 5 points, C. Marshall and N. Webber added 4 apiece, and R. Hammonds drained a triple.',
      'SACRAMENTO STALLIONS STANDOUTS:\n• George Madsen led Sacramento with 15 points (7-14 FG), 3 rebounds, 3 assists, and 2 steals.\n• L. Bass sparked the offense with 13 points (6-9 FG, 1-1 3PT), 5 rebounds, 4 assists, and 1 block.\n• Adrian Pognotti posted 10 points, a game-high 9 rebounds (5 offensive), and 2 blocks with 0 turnovers; J. Wilcox added 9 points (2-2 FT), E. Reynolds chipped in 7 points (3-3 FT), and D.J. Brooks and R. Dunleavy Sr. handed out 3 assists apiece as Sacramento won bench scoring 31-26 and paint points 28-20.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Strykers 31-of-55 (56%) vs. Stallions 26-of-59 (44%)\n• Three-Pointers: Strykers 9-of-15 (60%) vs. Stallions 4-of-12 (33%)\n• Free Throws: Strykers 5-of-8 (62%) vs. Stallions 6-of-8 (75%)\n• Ball Movement & Glass: Assists 24-14 SDS; Rebounds 33-27 SDS (26-18 DEF); Paint 28-20 SAC; 2nd Chance 10-6 SAC; Bench 31-26 SAC; Blocks 4-3 SDS; Steals tied 5-5; Turnovers 8 SDS vs. 7 SAC; Team Fouls 7 SDS vs. 11 SAC; Biggest Lead 15-2 SDS.',
    ],
    playerStats: [
      { player: 'Ray Gamble', team: 'San Diego Strykers', stat: '19 PTS (8-14 FG, 1-2 3PT), 7 REB (2 OR), 3 AST, 1 STL, 1 BLK' },
      { player: 'Ben Best', team: 'San Diego Strykers', stat: '14 PTS (4-5 FG, 3-4 3PT, 3-4 FT), 2 AST, 1 STL, 0 TO in 15 MIN' },
      { player: 'A.J. Hinton', team: 'San Diego Strykers', stat: '10 PTS (4-8 FG, 2-4 3PT), 7 REB, 8 AST, 1 STL, 1 BLK' },
      { player: 'DeAnte Gray', team: 'San Diego Strykers', stat: '8 PTS, 7 REB (2 OR), 7 AST, 1 STL, 0 TO' },
      { player: 'Justin Galloway', team: 'San Diego Strykers', stat: '9 PTS (4-6 FG, 1-1 3PT), 3 REB, 1 BLK' },
      { player: 'George Madsen', team: 'Sacramento Stallions', stat: '15 PTS (7-14 FG), 3 REB, 3 AST, 2 STL' },
      { player: 'L. Bass', team: 'Sacramento Stallions', stat: '13 PTS (6-9 FG, 1-1 3PT), 5 REB, 4 AST, 1 BLK' },
      { player: 'Adrian Pognotti', team: 'Sacramento Stallions', stat: '10 PTS (4-8 FG), 9 REB (5 OR), 2 BLK, 0 TO' },
    ],
  },
  {
    id: 's4-g45-dynamics-sweep-enterprise-4th-qtr-surge',
    title: 'McMichael Jr. (23) & Rush (19) Drain 12 Team Threes as Dynamics Surge Past Enterprise 78-72 for Sweep',
    subtitle:
      'Los Angeles shoots 46% from deep (12-26) and erupts for 29 fourth-quarter points to overcome Carlton Daugherty’s 16-point, 10-assist, 3-block masterpiece and Cameron Barkley’s 11 rebounds.',
    date: 'Season 4 Regular Season • Dec 6',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    imageUrl: laVsSacNov22Img,
    imageCaption:
      'Jack McMichael Jr. (23 PTS, 4-8 3PT) and R.J. Rush (19 PTS) combined for 42 points as Los Angeles poured in 29 fourth-quarter points to sweep Golden State 78-72 on Dec 6.',
    teams: {
      team1: 'Los Angeles Dynamics',
      team1Id: 'los-angeles-dynamics',
      score1: 78,
      team2: 'Golden State Enterprise',
      team2Id: 'golden-state-enterprise',
      score2: 72,
    },
    quarterScores: [
      { period: 'Q1', team1: 17, team2: 15 },
      { period: 'Q2', team1: 19, team2: 15 },
      { period: 'Q3', team1: 13, team2: 19 },
      { period: 'Q4', team1: 29, team2: 23 },
    ],
    headlineQuote:
      'Golden State won paint, fast-break, bench, and assist battles, but Los Angeles’ 12-of-26 barrage from three and 29-point fourth quarter sealed a home-and-home sweep.',
    contentParagraphs: [
      'LOS ANGELES, CA — Five days after grinding out a 56-50 defensive road victory in Oakland, the Los Angeles Dynamics (7-3) completed a December home-and-home sweep of the Golden State Enterprise (3-4) on December 6—erupting for 29 points in the fourth quarter to claim a thrilling 78-72 win.',
      'HOW THE GAME WAS WON — A +21 THREE-POINT ADVANTAGE & 29-POINT FOURTH QUARTER:\nLos Angeles carried a 36-30 halftime edge before Golden State stormed back with a 19-13 third quarter to deadlock the score at 49-49 entering the final period. Even though Enterprise controlled the interior (28-18 paint), transition (10-0 fast break), bench scoring (30-23), and assists (21-12), Los Angeles’ perimeter firepower proved unstoppable: the Dynamics drilled 12-of-26 from beyond the arc (46%) compared to Golden State’s 5-of-19 (26%), won the rebounding battle 38-33, and out-executed the visitors 29-23 in a shootout fourth quarter.',
      'LOS ANGELES DYNAMICS STANDOUTS:\n• Jack McMichael Jr. (Player of the Game): Game-high 23 points on 8-of-14 shooting (4-8 3PT, 3-3 FT), 2 rebounds, 2 steals, 1 block, and 1 assist in 21 minutes.\n• R.J. Rush: 19 points (6-16 FG, 2-5 3PT, 5-5 FT) and 2 assists—combining with McMichael Jr. for 42 points.\n• Mo Alexander anchored the boards with 9 rebounds (2 offensive), 4 assists, 4 points, 1 steal, and 1 block; Reggie Forte (7 PTS, 4 REB, 1 BLK), Josh Mullin (6 PTS, 2-3 3PT in 8 MIN), Robert Riley (5 PTS, 1-1 3PT), Steven Booker (4 PTS, 2 BLK), B. Humphries (4 PTS, 4-4 FT), Uwe Kramer (3 PTS, 1-2 3PT), and Ronnie George (3 PTS, 1-1 3PT) all hit timely shots.',
      'GOLDEN STATE ENTERPRISE STANDOUTS:\n• Carlton Daugherty delivered a dazzling all-around double-double with 16 points (3-3 FT), a game-high 10 assists, 3 blocks, and 1 steal with just 1 turnover.\n• J. Thompson (12 PTS, 5-9 FG, 2-2 3PT) and C. Bryant (12 PTS, 5-8 FG, 2-3 3PT) led Enterprise’s supporting attack.\n• Cameron Barkley ruled the glass with a game-high 11 rebounds (3 offensive), 2 steals, and a block; King Jordan (8 PTS, 4-5 FG, 6 REB, 2 BLK), R. Gilyard (8 PTS, 5 REB in 7 MIN), T. Clayton (7 AST, 4 PTS), and V. Toroman (6 PTS) fueled Golden State’s 30-point bench.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Dynamics 27-of-58 (47%) vs. Enterprise 28-of-63 (44%)\n• Three-Pointers: Dynamics 12-of-26 (46%) vs. Enterprise 5-of-19 (26%)\n• Free Throws: Dynamics 12-of-17 (71%) vs. Enterprise 11-of-14 (79%)\n• Key Edges: Rebounds 38-33 LA (7-6 OFF); Paint 28-18 GS; Fast Break 10-0 GS; 2nd Chance 12-4 GS; Bench 30-23 GS; Assists 21-12 GS; Blocks 8-5 GS; Steals 6-5 LA; Turnovers 9 LA vs. 7 GS; Biggest Lead 10-4 LA; Time of Possession 17:05 LA vs. 14:55 GS.',
    ],
    playerStats: [
      { player: 'Jack McMichael Jr.', team: 'Los Angeles Dynamics', stat: '23 PTS (8-14 FG, 4-8 3PT, 3-3 FT), 2 REB, 2 STL, 1 BLK' },
      { player: 'R.J. Rush', team: 'Los Angeles Dynamics', stat: '19 PTS (6-16 FG, 2-5 3PT, 5-5 FT), 2 AST' },
      { player: 'Mo Alexander', team: 'Los Angeles Dynamics', stat: '4 PTS, 9 REB (2 OR), 4 AST, 1 STL, 1 BLK' },
      { player: 'Reggie Forte', team: 'Los Angeles Dynamics', stat: '7 PTS (3-6 FG, 1-3 3PT), 4 REB, 1 BLK' },
      { player: 'Carlton Daugherty', team: 'Golden State Enterprise', stat: '16 PTS (3-3 FT), 10 AST, 3 BLK, 1 STL, 1 TO' },
      { player: 'J. Thompson', team: 'Golden State Enterprise', stat: '12 PTS (5-9 FG, 2-2 3PT), 2 REB' },
      { player: 'C. Bryant', team: 'Golden State Enterprise', stat: '12 PTS (5-8 FG, 2-3 3PT), 1 AST' },
      { player: 'Cameron Barkley', team: 'Golden State Enterprise', stat: '2 PTS, 11 REB (3 OR), 2 STL, 1 BLK' },
    ],
  },
  {
    id: 's4-g44-admirals-defeat-vipers-dec5',
    title: 'Admirals Survive Wild 19-4 Fourth-Quarter Vipers Rally to Escape Long Beach 67-66 Behind Sirven & Howard',
    subtitle:
      'Anaheim builds an 18-point cushion through three quarters behind 47% three-point shooting and just 6 turnovers, then hangs on by a single point despite scoring only 4 points in the fourth.',
    date: 'Season 4 Regular Season • Dec 5',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    imageUrl: sjVsAnaCoverImg,
    imageCaption:
      'Stephan Sirven (14 PTS, 7 AST, 3 STL) and Tracy Howard (14 PTS) built an early 18-point lead as Anaheim survived a ferocious 19-4 fourth-quarter rally to clip Long Beach 67-66 on Dec 5.',
    teams: {
      team1: 'Anaheim Admirals',
      team1Id: 'anaheim-admirals',
      score1: 67,
      team2: 'Long Beach Vipers',
      team2Id: 'long-beach-vipers',
      score2: 66,
    },
    quarterScores: [
      { period: 'Q1', team1: 24, team2: 19 },
      { period: 'Q2', team1: 18, team2: 14 },
      { period: 'Q3', team1: 21, team2: 14 },
      { period: 'Q4', team1: 4, team2: 19 },
    ],
    headlineQuote:
      'Up 63-47 heading into the fourth quarter, Anaheim went ice-cold with just four final-frame points—yet their 9 steals, 6 turnovers, and early 18-point cushion saved a 67-66 heart-stopper.',
    contentParagraphs: [
      'LONG BEACH, CA — One of the craziest fourth quarters of Season 4 unfolded in Long Beach on December 5 as the Anaheim Admirals (3-4) nearly squandered a 16-point fourth-quarter lead before hanging on for dear life to defeat the Long Beach Vipers (0-5) 67-66 for their second straight road win.',
      'HOW THE GAME WAS WON — DOMINATING THREE QUARTERS & SURVIVING A 19-4 STORM:\nAnaheim looked ready to cruise in front of a sellout Long Beach crowd, winning the first three quarters handily (24-19, 18-14, 21-14) to build a commanding 63-47 cushion (Peak Lead: 18). Then the Admirals’ offense suddenly froze in the fourth quarter, managing only 4 points over the final eight minutes as Long Beach mounted a furious 19-4 surge—going a perfect 13-of-13 at the free-throw line and dominating the glass 32-22. Ultimately, Anaheim’s red-hot shooting over the first three quarters (48% FG, 7-of-15 3PT for 47%), disruptive perimeter defense (9 steals to 2), and elite ball security (6 turnovers vs. 12 for Long Beach) preserved the one-point escape.',
      'ANAHEIM ADMIRALS STANDOUTS:\n• Stephan Sirven (Player of the Game): Stuffed every column with 14 points (5-9 FG, 4-4 FT), a game-high 7 assists, 4 rebounds, and 3 steals in 23 minutes.\n• Tracy Howard: Matched Sirven with 14 points (6-12 FG, 2-3 3PT), 3 assists, 2 rebounds, and 0 turnovers.\n• J. Wingate added 9 points on 4-of-5 shooting (1-2 3PT) with a steal and a block; K. Tinsley (7 PTS, 4 AST, 2 STL, 3-3 FT) and C. May (7 PTS, 3-5 FG, 4 REB, 1 BLK) delivered balanced production; O. Markov (5 PTS), M. Jones-Garcia (4 PTS), E. Ferguson (3 PTS, 1-1 3PT), P. Dantley (2 PTS, 2 AST), and B. Washburn (2 PTS, 2 STL, 1 BLK) chipped in.',
      'LONG BEACH VIPERS STANDOUTS:\n• R. Dunleavy led all scorers with 16 points on crisp 6-of-9 shooting (2-3 3PT, 2-2 FT), 2 rebounds, 2 steals, and 0 turnovers.\n• Grok Wilkens stuffed the stat sheet with 13 points (2-5 3PT, 3-3 FT), 6 rebounds (3 offensive), 3 assists, and 1 block.\n• G. Henderson Sr. chipped in 8 points in 10 minutes; Maxwell Mayo went a perfect 3-for-3 (1-1 3PT) for 7 points, 4 assists, and 3 rebounds; J.C. McMillian led all players with 7 rebounds (4 PTS), S. McMahon dished 4 assists (4 PTS), and D. Anderson, F. Elliott, and W. Gibson added 4 points each.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Admirals 24-of-50 (48%) vs. Vipers 24-of-52 (46%)\n• Three-Pointers: Admirals 7-of-15 (47%) vs. Vipers 5-of-16 (31%)\n• Free Throws: Admirals 12-of-15 (80%) vs. Vipers 13-of-13 (100%)\n• Key Edges: Steals 9-2 ANA; Turnovers 6 ANA vs. 12 LB; Assists 19-18 ANA; Blocks 3-2 ANA; Paint 28-20 LB; 2nd Chance 8-4 LB; Bench 22-21 LB; Rebounds 32-22 LB (9-3 OFF); Biggest Lead 18-4 ANA; Time of Possession 16:31 LB vs. 15:29 ANA.',
    ],
    playerStats: [
      { player: 'Stephan Sirven', team: 'Anaheim Admirals', stat: '14 PTS (5-9 FG, 4-4 FT), 7 AST, 4 REB, 3 STL' },
      { player: 'Tracy Howard', team: 'Anaheim Admirals', stat: '14 PTS (6-12 FG, 2-3 3PT), 3 AST, 2 REB, 0 TO' },
      { player: 'J. Wingate', team: 'Anaheim Admirals', stat: '9 PTS (4-5 FG, 1-2 3PT), 2 REB, 1 STL, 1 BLK, 0 TO' },
      { player: 'K. Tinsley', team: 'Anaheim Admirals', stat: '7 PTS (2-4 FG, 3-3 FT), 4 AST, 2 STL' },
      { player: 'R. Dunleavy', team: 'Long Beach Vipers', stat: '16 PTS (6-9 FG, 2-3 3PT, 2-2 FT), 2 REB, 2 STL, 0 TO' },
      { player: 'Grok Wilkens', team: 'Long Beach Vipers', stat: '13 PTS (2-5 3PT, 3-3 FT), 6 REB (3 OR), 3 AST, 1 BLK' },
      { player: 'Maxwell Mayo', team: 'Long Beach Vipers', stat: '7 PTS (3-3 FG, 1-1 3PT), 4 AST, 3 REB' },
      { player: 'J.C. McMillian', team: 'Long Beach Vipers', stat: '4 PTS, 7 REB, 1 AST' },
    ],
  },
  {
    id: 's4-g43-admirals-top-knights-sirven-howard',
    title: 'Sirven (17 PTS) & Howard (13 PTS) Power Admirals Past Knights 67-59 on the Road',
    subtitle:
      'Anaheim dominates the paint 32-20 and capitalizes on 17 San Francisco turnovers as Stephan Sirven shoots 7-of-10 and Tracy Howard grabs 4 offensive boards to hand the Knights their ninth straight loss.',
    date: 'Season 4 Regular Season • Dec 3',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    imageUrl: ktVsSfImg,
    imageCaption:
      'Anaheim Admirals controlled the paint (32-20) and turned 17 Knights turnovers into a 67-59 road win in San Francisco on Dec 3.',
    teams: {
      team1: 'Anaheim Admirals',
      team1Id: 'anaheim-admirals',
      score1: 67,
      team2: 'San Francisco Knights',
      team2Id: 'san-francisco-knights',
      score2: 59,
    },
    quarterScores: [
      { period: 'Q1', team1: 21, team2: 18 },
      { period: 'Q2', team1: 12, team2: 8 },
      { period: 'Q3', team1: 12, team2: 15 },
      { period: 'Q4', team1: 22, team2: 18 },
    ],
    headlineQuote:
      'Stephan Sirven’s 7-of-10 precision and a 32-20 paint advantage carried Anaheim past San Francisco in a physical road grind.',
    contentParagraphs: [
      'SAN FRANCISCO, CA — Playing in front of a 95% capacity crowd on December 3, the Anaheim Admirals (2-4) attacked the basket relentlessly and forced 17 turnovers to earn a gritty 67-59 road win over the winless San Francisco Knights (0-9).',
      'HOW THE GAME WAS WON — PAINT CONTROL & CLEAN EXECUTION:\nAnaheim seized control early with a 21-18 first quarter and tightened the screws defensively in the second (12-8) to take a 33-26 halftime lead. San Francisco battled back with a 15-12 third quarter behind strong free-throw volume (14-of-19 overall) and 9 steals, pulling within four heading into the final frame. Anaheim answered every push in a 22-18 fourth quarter, dominating interior scoring 32-20, winning fast-break points 6-0, and getting a decisive 19-13 lift from its bench despite starting guard K. Tinsley fouling out.',
      'ANAHEIM ADMIRALS STANDOUTS:\n• Stephan Sirven (Player of the Game): Led all scorers with 17 points on crisp 7-of-10 shooting (1-4 3PT, 2-2 FT), adding 3 assists and 2 rebounds in 23 minutes.\n• Tracy Howard: Relentless inside with 13 points (5-10 FG, 1-3 3PT, 2-2 FT), a team-high 6 rebounds (4 offensive), 1 assist, and 1 block.\n• Pete Dantley: Efficient 9 points (4-6 FG, 1-2 3PT), 3 assists, 1 block, and 0 turnovers.\n• E. Ferguson: Flawless bench spark with 7 points (2-2 FG, 1-1 3PT, 2-2 FT), 4 rebounds, 3 assists, and 1 steal in just 10 minutes.\n• J. Wingate anchored the rim with 3 blocks, 5 rebounds, and 5 points; M. Jones-Garcia added 6 points (3-6 FG), K. Tinsley had 4 points, 3 assists, and 2 steals, B. Washburn scored 4 points, and C. May added 2 points.',
      'SAN FRANCISCO KNIGHTS STANDOUTS:\n• Ed Burks paced San Francisco with 16 points (5-10 FG, 2-4 3PT, 4-6 FT) and 3 rebounds.\n• Erik Higgins contributed 12 points (6-7 FT), 5 rebounds, and 2 blocks.\n• Gheorghe Stefan chipped in 11 points on 4-of-6 shooting (3-4 FT).\n• Damian Gilmore delivered an all-around gem with 9 points (4-8 FG), a game-high 8 rebounds, a game-high 6 assists, and 2 steals; L. McDaniels added 8 points (4-8 FG), 3 assists, 2 steals, and 1 block; D. Cage had 2 points and 4 rebounds; M. Dunn posted 2 blocks and 1 point.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Admirals 28-of-59 (47%) vs. Knights 21-of-50 (42%)\n• Three-Pointers: Admirals 4-of-16 (25%) vs. Knights 3-of-12 (25%)\n• Free Throws: Admirals 7-of-8 (88%) vs. Knights 14-of-19 (74%)\n• Paint, Fast Break & Bench: Points in the Paint 32-20 ANA; Fast Break 6-0 ANA; 2nd Chance 6-4 ANA; Bench 19-13 ANA\n• Glass & Hustle: Rebounds 33-30 SF (11-9 OFF); Assists 15-13 ANA; Steals 9-4 SF; Blocks tied 6-6; Turnovers 12 ANA vs. 17 SF; Biggest Lead 8-4 ANA; Time of Possession 17:34 SF vs. 14:26 ANA.',
    ],
    playerStats: [
      { player: 'Stephan Sirven', team: 'Anaheim Admirals', stat: '17 PTS (7-10 FG, 2-2 FT), 3 AST, 2 REB in 23 MIN' },
      { player: 'Tracy Howard', team: 'Anaheim Admirals', stat: '13 PTS (5-10 FG), 6 REB (4 OR), 1 AST, 1 BLK' },
      { player: 'Pete Dantley', team: 'Anaheim Admirals', stat: '9 PTS (4-6 FG, 1-2 3PT), 3 AST, 1 BLK, 0 TO' },
      { player: 'E. Ferguson', team: 'Anaheim Admirals', stat: '7 PTS (2-2 FG, 1-1 3PT, 2-2 FT), 4 REB, 3 AST, 1 STL' },
      { player: 'J. Wingate', team: 'Anaheim Admirals', stat: '5 PTS, 5 REB, 3 BLK, 1 AST' },
      { player: 'Ed Burks', team: 'San Francisco Knights', stat: '16 PTS (5-10 FG, 2-4 3PT, 4-6 FT), 3 REB' },
      { player: 'Erik Higgins', team: 'San Francisco Knights', stat: '12 PTS (6-7 FT), 5 REB, 2 BLK, 1 AST' },
      { player: 'Gheorghe Stefan', team: 'San Francisco Knights', stat: '11 PTS (4-6 FG, 3-4 FT), 1 STL' },
      { player: 'Damian Gilmore', team: 'San Francisco Knights', stat: '9 PTS (4-8 FG), 8 REB, 6 AST, 2 STL' },
    ],
  },
  {
    id: 's4-g42-reds-rout-mad-dogs-marai-20-reb-roberts',
    title: 'Marai’s 16-Point, 20-Rebound Monster & Roberts’ 19 Points Fuel Reds’ 80-46 Road Demolition of Mad Dogs',
    subtitle:
      'California erupts for a 25-9 first quarter and 27-14 fourth, shoots 52% from three (11-21), and crushes Fresno 44-21 on the glass as five Reds reach double figures.',
    date: 'Season 4 Regular Season • Dec 3',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    imageUrl: aMaraiS4_1Img,
    imageCaption:
      'California Reds center Andor Marai (#44) followed up his record 21-rebound performance with another 20-board clinic (16 PTS, 20 REB) in California’s 80-46 blowout at Fresno on Dec 3.',
    teams: {
      team1: 'California Reds',
      team1Id: 'california-reds',
      score1: 80,
      team2: 'Fresno Mad Dogs',
      team2Id: 'fresno-mad-dogs',
      score2: 46,
    },
    quarterScores: [
      { period: 'Q1', team1: 25, team2: 9 },
      { period: 'Q2', team1: 15, team2: 17 },
      { period: 'Q3', team1: 13, team2: 6 },
      { period: 'Q4', team1: 27, team2: 14 },
    ],
    headlineQuote:
      'Andor Marai grabbed 20 rebounds by himself—just one shy of Fresno’s entire team total of 21—as California buried the Mad Dogs by 34 on the road.',
    contentParagraphs: [
      'FRESNO, CA — Five days after tying the all-time CCH single-game rebounding record with 21 boards in San Francisco, California Reds center Andor Marai nearly did it again on December 3—snaring 20 rebounds alongside 16 points to lead a ruthless 80-46 road blowout of the Fresno Mad Dogs (4-5).',
      'HOW THE GAME WAS WON — A 25-9 OPENING BLITZ & +23 GLASS DOMINATION:\nCalifornia struck immediately in front of a sellout Fresno crowd, jumping out 25-9 in the first quarter and never letting the hosts recover. Though Fresno briefly steadied itself with a 17-15 second frame, California locked the Mad Dogs down to just six points in the third quarter (13-6) before unleashing a 27-14 fourth-quarter avalanche that pushed the lead as high as 36 points. The Reds shot a scorching 53% from the field (31-of-59) and 52% from three-point range (11-of-21), out-rebounded Fresno 44-21 (+23!), and dominated bench scoring 22-7.',
      'CALIFORNIA REDS STANDOUTS (FIVE IN DOUBLE FIGURES):\n• Andor Marai (Player of the Game): 16 points on hyper-efficient 4-of-5 shooting (2-3 3PT, 6-7 FT), a jaw-dropping 20 rebounds (5 offensive), 2 assists, and 1 steal in 23 minutes.\n• Stan Roberts: Game-high 19 points (7-13 FG, 4-6 3PT), 4 rebounds, and 2 assists in just 18 minutes.\n• Donald Rodman: 12 points (6-9 FG), 8 rebounds, 2 assists, 1 steal, and 3 blocks.\n• Malik GPT Holman: 11 points on 5-of-6 shooting (1-1 3PT), 2 rebounds, 1 assist, and 1 steal with 0 turnovers.\n• Kyle Robinson: 10 points (4-8 FG, 2-5 3PT) and 1 block in 12 minutes.\n• Casey Gibson orchestrated the offense with a game-high 5 assists and 0 turnovers; D. Irving added 5 points (1-1 3PT), R. Pierce hit a three, and D. Pittman and R. Swift scored 2 apiece.',
      'FRESNO MAD DOGS STANDOUTS & STRUGGLES:\n• Lloyd Boomer led Fresno with 16 points and 3 rebounds, but California’s length hounded him into a rough 7-of-22 shooting night (0-6 3PT).\n• Luke Davidson added 8 points (3-6 FG) and 3 rebounds; Geraldo Jones scored 7 points (2-2 3PT) with 2 steals; D. Wingate had 6 points (3-3 FT) and 1 block; C. Graham hit a three; L. Lucas, K. Izzet, and C. Sloan added 2 points each as Fresno shot just 32% overall (17-of-53) and managed only 5 team assists.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Reds 31-of-59 (53%) vs. Mad Dogs 17-of-53 (32%)\n• Three-Pointers: Reds 11-of-21 (52%) vs. Mad Dogs 4-of-15 (27%)\n• Free Throws: Reds 7-of-9 (78%) vs. Mad Dogs 8-of-11 (73%)\n• Glass & Interior: Rebounds 44-21 CAL (11-3 OFF, 33-18 DEF); Points in the Paint 24-20 CAL; Bench 22-7 CAL; Assists 16-5 CAL; Blocks 6-3 CAL; Biggest Lead 36-2 CAL; Time of Possession 17:23 CAL vs. 14:37 FRE.',
    ],
    playerStats: [
      { player: 'Andor Marai', team: 'California Reds', stat: '16 PTS (4-5 FG, 2-3 3PT, 6-7 FT), 20 REB (5 OR), 2 AST, 1 STL' },
      { player: 'Stan Roberts', team: 'California Reds', stat: '19 PTS (7-13 FG, 4-6 3PT), 4 REB, 2 AST in 18 MIN' },
      { player: 'Donald Rodman', team: 'California Reds', stat: '12 PTS (6-9 FG), 8 REB, 3 BLK, 2 AST, 1 STL' },
      { player: 'Malik GPT Holman', team: 'California Reds', stat: '11 PTS (5-6 FG, 1-1 3PT), 2 REB, 1 AST, 1 STL, 0 TO' },
      { player: 'Kyle Robinson', team: 'California Reds', stat: '10 PTS (4-8 FG, 2-5 3PT), 1 BLK in 12 MIN' },
      { player: 'Casey Gibson', team: 'California Reds', stat: '5 AST, 1 STL, 0 TO in 18 MIN' },
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '16 PTS (7-22 FG, 0-6 3PT, 2-2 FT), 3 REB, 1 AST' },
      { player: 'Luke Davidson', team: 'Fresno Mad Dogs', stat: '8 PTS (3-6 FG), 3 REB, 1 STL' },
    ],
  },
  {
    id: 's4-g41-dynamics-edge-enterprise-rush-mcmichael',
    title: 'Rush (25 PTS) & McMichael Jr. (19 PTS) Combine for 44 of LA’s 56 to Outlast Enterprise 56-50',
    subtitle:
      'Los Angeles rides a 24-12 second quarter, 9-of-19 three-point shooting, and a lockdown defensive effort holding rookie star Carlton Daugherty to 10 points to survive Golden State’s 20-11 fourth-quarter charge.',
    date: 'Season 4 Regular Season • Dec 1',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    imageUrl: rjRush1Img,
    imageCaption:
      'R.J. Rush poured in 25 points (10-16 FG, 3-6 3PT) as he and Jack McMichael Jr. combined for 44 of Los Angeles’ 56 points in a gritty 56-50 road victory at Golden State on Dec 1.',
    teams: {
      team1: 'Los Angeles Dynamics',
      team1Id: 'los-angeles-dynamics',
      score1: 56,
      team2: 'Golden State Enterprise',
      team2Id: 'golden-state-enterprise',
      score2: 50,
    },
    quarterScores: [
      { period: 'Q1', team1: 8, team2: 9 },
      { period: 'Q2', team1: 24, team2: 12 },
      { period: 'Q3', team1: 13, team2: 9 },
      { period: 'Q4', team1: 11, team2: 20 },
    ],
    headlineQuote:
      'R.J. Rush and Jack McMichael Jr. accounted for 78.6% of Los Angeles’ scoring while the Dynamics defense held November Player of the Month Carlton Daugherty to just 10 points.',
    contentParagraphs: [
      'OAKLAND, CA — Bouncing back immediately from their November 29 setback in San Diego, the Los Angeles Dynamics (6-3) leaned on their superstar backcourt and suffocating perimeter defense on December 1 to escape Golden State Enterprise (3-3) with a hard-fought 56-50 road victory.',
      'HOW THE GAME WAS WON — A 24-12 SECOND QUARTER & BACKCOURT CARRY JOB:\nAfter a defensive slugfest of an opening quarter that ended 9-8 Golden State, Los Angeles caught fire in the second frame—erupting for 24 points to build a 32-21 halftime advantage before stretching the gap to 45-30 after three quarters. Golden State stormed back with a frantic 20-11 fourth quarter—capitalizing after Jack McMichael Jr. fouled out—but Los Angeles’ red-hot three-point shooting (9-of-19, 47%), spotless free-throw shooting (7-of-7, 100%), and 10-2 edge in second-chance points preserved the six-point victory.',
      'LOS ANGELES DYNAMICS STANDOUTS:\n• R.J. Rush (Player of the Game): Carried the offense with 25 points on 10-of-16 shooting (3-6 3PT, 2-2 FT), 4 rebounds (3 offensive), 1 assist, and 1 steal with 0 fouls in 20 minutes.\n• Jack McMichael Jr.: Torched the nets for 19 points (6-11 FG, 4-6 3PT, 3-3 FT), 3 assists, and 2 steals before fouling out in 21 minutes—teaming with Rush for 44 of LA’s 56 points!\n• Mo Alexander impacted every non-scoring facet with a team-high 6 rebounds (3 offensive), a game-high 5 assists, and 2 steals in 24 minutes.\n• B. Humphries chipped in 5 points (2-5 FG, 1-1 3PT), R. Riley added 3 points and a block, U. Kramer (4 REB) and R. George added 2 points each, and Steven Booker contributed 4 rebounds, 2 steals, and a block.',
      'GOLDEN STATE ENTERPRISE STANDOUTS:\n• J. Thompson led Golden State off the perimeter with 13 points (3-8 FG, 2-3 3PT, 5-7 FT), 3 rebounds, 1 steal, and 1 block.\n• Reigning Northern Cali Player of the Month Carlton Daugherty—coming off a 44-point explosion three days earlier—was limited to 10 points (4-8 FG, 0-2 3PT, 2-2 FT) and 2 assists.\n• Cameron Barkley went 3-of-3 from the field for 7 points, 6 rebounds, and 2 steals; T. Clayton added 7 points and a block; King Jordan swatted a game-high 3 blocks with 5 points and 3 offensive boards; C. Bryant dished 4 assists with 5 points; D. Grantham added 2 points, 4 rebounds, and a block.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Dynamics 20-of-50 (40%) vs. Enterprise 17-of-42 (40%)\n• Three-Pointers: Dynamics 9-of-19 (47%) vs. Enterprise 4-of-10 (40%)\n• Free Throws: Dynamics 7-of-7 (100%) vs. Enterprise 12-of-17 (71%)\n• Key Edges: 2nd Chance Points 10-2 LA; Assists 13-8 LA; Steals 8-4 LA; Rebounds 30-29 LA (9-8 OFF); Fast Break 8-0 GS; Paint 18-14 GS; Bench 15-9 GS; Blocks 7-3 GS; Turnovers 12 LA vs. 14 GS.',
    ],
    playerStats: [
      { player: 'R.J. Rush', team: 'Los Angeles Dynamics', stat: '25 PTS (10-16 FG, 3-6 3PT, 2-2 FT), 4 REB (3 OR), 1 AST, 1 STL' },
      { player: 'Jack McMichael Jr.', team: 'Los Angeles Dynamics', stat: '19 PTS (6-11 FG, 4-6 3PT, 3-3 FT), 3 AST, 2 STL' },
      { player: 'Mo Alexander', team: 'Los Angeles Dynamics', stat: '6 REB (3 OR), 5 AST, 2 STL in 24 MIN' },
      { player: 'B. Humphries', team: 'Los Angeles Dynamics', stat: '5 PTS (2-5 FG, 1-1 3PT)' },
      { player: 'J. Thompson', team: 'Golden State Enterprise', stat: '13 PTS (3-8 FG, 2-3 3PT, 5-7 FT), 3 REB, 1 STL, 1 BLK' },
      { player: 'Carlton Daugherty', team: 'Golden State Enterprise', stat: '10 PTS (4-8 FG, 0-2 3PT, 2-2 FT), 2 AST' },
      { player: 'Cameron Barkley', team: 'Golden State Enterprise', stat: '7 PTS (3-3 FG), 6 REB, 2 STL' },
      { player: 'King Jordan', team: 'Golden State Enterprise', stat: '5 PTS (2-3 FG), 3 OR, 3 BLK' },
    ],
  },
  {
    id: 's4-g40-renegades-roll-mad-dogs-dean-29',
    title: 'Jamar Dean’s 13-of-15 Masterclass (29 PTS) Keeps Oakland Unbeaten at 8-0 in 81-63 Rout of Mad Dogs',
    subtitle:
      'Dean goes a spotless 3-for-3 from deep with 3 steals, Alonzo Reece posts 12 PTS/7 AST/6 REB, and Joshua Bowen hands out 8 assists as Oakland dominates wire-to-wire with 23 team assists and a +12 rebounding edge.',
    date: 'Season 4 Regular Season • Dec 1',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Box Score & Game Recap Desk',
    readTime: '5 min read',
    imageUrl: jamarDean1Img,
    imageCaption:
      'Jamar Dean delivered an ultra-efficient 29 points on 13-of-15 shooting (3-3 3PT) with 3 steals on Dec 1, keeping the Oakland Renegades spotless at 8-0.',
    teams: {
      team1: 'Oakland Renegades',
      team1Id: 'oakland-renegades',
      score1: 81,
      team2: 'Fresno Mad Dogs',
      team2Id: 'fresno-mad-dogs',
      score2: 63,
    },
    quarterScores: [
      { period: 'Q1', team1: 21, team2: 17 },
      { period: 'Q2', team1: 21, team2: 13 },
      { period: 'Q3', team1: 21, team2: 22 },
      { period: 'Q4', team1: 18, team2: 11 },
    ],
    headlineQuote:
      'Jamar Dean missed only two shots all night (13-of-15 FG, 3-of-3 3PT) as Oakland rolled wire-to-wire without ever trailing to stay perfect at 8-0.',
    contentParagraphs: [
      'OAKLAND, CA — Playing before a 100% capacity home crowd on December 1, the Oakland Renegades (8-0) put on an offensive clinic to keep their unbeaten Season 4 start intact, cruising wire-to-wire past the Fresno Mad Dogs (4-4) for an emphatic 81-63 victory.',
      'HOW THE GAME WAS WON — WIRE-TO-WIRE PRECISION & BALL MOVEMENT:\nOakland never trailed for a single second (Biggest Lead: 18-0), posting three consecutive 21-point quarters to build a 42-30 halftime edge and a 63-52 lead entering the fourth before closing with an 18-11 final frame. The Renegades shot 52% from the floor (30-of-58), 44% from three (7-of-16), and 93% from the line (14-of-15), while burying Fresno in ball movement (23 assists to 10) and glass control (38-26 rebounds).',
      'OAKLAND RENEGADES STANDOUTS:\n• Jamar Dean (Player of the Game): Put on an all-time efficiency clinic with 29 points on 13-of-15 shooting (3-3 3PT), 3 steals, 2 rebounds, 1 assist, and 0 fouls in 23 minutes.\n• Anthony Woods: 13 points (5-13 FG, 2-2 FT) and 3 rebounds in 20 minutes.\n• Alonzo Reece: Complete floor game with 12 points (7-7 FT), 6 rebounds (4 offensive), 7 assists, 1 block, and 0 turnovers in 27 minutes.\n• K. McLeod: 11 points (4-7 FG, 1-2 3PT, 2-2 FT) and 1 block in 16 minutes.\n• Jaycee Moon sparked the bench with 9 points and 2 assists in just 9 minutes; Joshua Bowen dished a game-high 8 assists with 0 turnovers and 3 points; C. Marks pulled down a team-high 9 rebounds (3 offensive) with 2 assists; Shaun Perry added 5 rebounds and 2 blocks.',
      'FRESNO MAD DOGS STANDOUTS:\n• Lloyd Boomer paced Fresno with 19 points on 9-of-15 shooting (1-2 3PT) and 2 assists in 25 minutes.\n• Luke Davidson added 13 points (5-12 FG, 2-2 FT), while Geraldo Jones contributed 9 points and 6 rebounds (3 offensive).\n• D. Wingate scored 7 points (2-2 FG, 3-3 FT) in 8 minutes, C. Sloan hit two triples for 6 points, C. Simms had 4 points, D. Paxson hit a three, and L. Lucas hauled in 9 rebounds with a block.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Renegades 30-of-58 (52%) vs. Mad Dogs 26-of-61 (43%)\n• Three-Pointers: Renegades 7-of-16 (44%) vs. Mad Dogs 6-of-19 (32%)\n• Free Throws: Renegades 14-of-15 (93%) vs. Mad Dogs 5-of-5 (100%)\n• Ball Movement & Glass: Assists 23-10 OAK; Rebounds 38-26 OAK (10-7 OFF, 28-19 DEF); Paint 26-22 OAK; Bench 22-16 OAK; Steals 4-2 OAK; Blocks 4-2 OAK; Turnovers 8 OAK vs. 7 FRE; Biggest Lead 18-0 OAK; Time of Possession 18:04 OAK vs. 13:56 FRE.',
    ],
    playerStats: [
      { player: 'Jamar Dean', team: 'Oakland Renegades', stat: '29 PTS (13-15 FG, 3-3 3PT), 3 STL, 2 REB, 1 AST, 0 FLS' },
      { player: 'Anthony Woods', team: 'Oakland Renegades', stat: '13 PTS (5-13 FG, 2-2 FT), 3 REB' },
      { player: 'Alonzo Reece', team: 'Oakland Renegades', stat: '12 PTS (7-7 FT), 6 REB (4 OR), 7 AST, 1 BLK, 0 TO' },
      { player: 'K. McLeod', team: 'Oakland Renegades', stat: '11 PTS (4-7 FG, 1-2 3PT, 2-2 FT), 1 BLK' },
      { player: 'Joshua Bowen', team: 'Oakland Renegades', stat: '3 PTS, 3 REB, 8 AST, 0 TO' },
      { player: 'C. Marks', team: 'Oakland Renegades', stat: '2 PTS, 9 REB (3 OR), 2 AST, 0 TO' },
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '19 PTS (9-15 FG, 1-2 3PT), 2 AST, 1 REB' },
      { player: 'Luke Davidson', team: 'Fresno Mad Dogs', stat: '13 PTS (5-12 FG, 2-2 FT)' },
      { player: 'L. Lucas', team: 'Fresno Mad Dogs', stat: '9 REB (2 OR), 1 AST, 1 BLK' },
    ],
  },
  {
    id: 's4-g39-sabrewolves-upset-dynamics-barnes-taylor-creek',
    title: 'Sabrewolves Stun Dynamics Wire-to-Wire 67-56 Behind Balanced Big Four & Historic 2-Foul Defensive Clinic',
    subtitle:
      'San Diego roars to a 43-26 halftime cushion and never trails (18-point peak lead) as Kirk Barnes (16 PTS), Wes Taylor (14 PTS, 4 AST, 6-6 FT), Andre Creek (13 PTS, 8 REB), and Kurt Hood (11 PTS, 6 REB) snap Los Angeles’ four-game win streak — plus official November Players of the Month & Dec 1 Transaction Wire.',
    date: 'Season 4 Regular Season • Nov 29',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Broadcast & Box Score Desk',
    readTime: '6 min read',
    youtubeUrl: 'https://www.youtube.com/watch?v=4geD-ZONOKM',
    imageUrl: '/assets/aistudio/NBA_2K26_2026-12-10_21-22-06_ceb45cfe.webp',
    imageCaption:
      'San Diego Sabrewolves center Andre Creek (#45) meets Los Angeles Dynamics star Mo Alexander (#48) above the rim in a packed San Diego arena during the Sabrewolves’ wire-to-wire 67-56 upset.',
    teams: {
      team1: 'San Diego Sabrewolves',
      team1Id: 'san-diego-sabrewolves',
      score1: 67,
      team2: 'Los Angeles Dynamics',
      team2Id: 'los-angeles-dynamics',
      score2: 56,
    },
    quarterScores: [
      { period: 'Q1', team1: 20, team2: 12 },
      { period: 'Q2', team1: 23, team2: 14 },
      { period: 'Q3', team1: 12, team2: 17 },
      { period: 'Q4', team1: 12, team2: 13 },
    ],
    headlineQuote:
      'Holding a high-powered Los Angeles team to 26 points in the first half and committing only two team fouls all night shows elite discipline.',
    contentParagraphs: [
      'SAN DIEGO, CA — Playing in front of a 100% capacity home crowd, the San Diego Sabrewolves (3-3) delivered their signature performance of Season 4 on November 29, dismantling the streaking Los Angeles Dynamics (5-3) wire-to-wire for a commanding 67-56 victory. The win snaps Los Angeles’ four-game winning streak, extends San Diego’s own streak to two in a row, and pulls Head Coach Jacob Underwood’s squad back to .500.',
      'HOW THE GAME WAS WON — A 43-26 FIRST-HALF BLITZ & HISTORIC DISCIPLINE:\nSan Diego came out firing from the opening tip, opening an 8-point edge after the first quarter (20-12) before erupting for 23 points in the second to carry a staggering 43-26 halftime lead. The Sabrewolves pushed their advantage as high as 18 points and NEVER trailed at any point in the contest (Biggest Lead: 18-0). Even more remarkable was San Diego’s defensive poise: the Sabrewolves committed just TWO team fouls the entire night (compared to 8 for Los Angeles), holding the Dynamics to just 4 free-throw attempts while earning 14 trips to the stripe themselves (11-of-14, 79%). Los Angeles made a modest second-half push (17-12 Q3, 13-12 Q4) behind 20 fast-break points, but poor perimeter shooting (4-of-20 from deep, 20%) and 11 turnovers kept the Dynamics firmly at arm’s length.',
      'BALANCED SABREWOLVES BIG FOUR:\nInstead of relying on one hero, San Diego showcased ruthless offensive balance with four players reaching double figures:\n• Kirk Barnes led all scorers with 16 points (5-15 FG, 2-6 3PT, 4-4 FT), 3 assists, and a block in 27 minutes, preserving his spotless Season 4 free-throw streak.\n• Wes Taylor attacked the rim relentlessly for 14 points (4-8 FG, 6-6 FT), a team-high 4 assists, 2 rebounds, a steal, and a block in just 18 minutes.\n• Andre Creek anchored the paint with 13 points on efficient 6-of-9 shooting (1-2 3PT), a team-high 8 rebounds, and 2 steals.\n• Kurt Hood provided massive interior punch with 11 points (5-7 FG), 6 rebounds (3 offensive), a steal, and an assist in 17 minutes.\n• Tingus Atgusanas (4 PTS, 6 REB, 2 STL), Rick Glover (3 PTS, 1-1 3PT, 2 REB, 1 STL), Garrison Iverson (2 PTS, 3 REB, 1 BLK), Lynwood Washington Jr. (2 PTS, 3 AST), and Matt Holland (2 PTS, 2 REB, 1 STL) rounded out an 18-15 bench scoring edge.',
      'LOS ANGELES DYNAMICS STANDOUTS & STRUGGLES:\nMo Alexander was a lone pillar of interior efficiency for Los Angeles, shooting 7-of-9 from the floor for 14 points, 8 rebounds, 3 assists, and 3 blocks in 24 minutes. However, All-Star floor general Jack McMichael Jr. endured a tough shooting night under San Diego’s perimeter pressure, finishing with 10 points and 7 assists on 4-of-16 shooting (2-of-11 from three). R.J. Rush added 8 points (4-9 FG), Uwe Kramer went a perfect 3-of-3 (1-1 3PT) for 7 points off the bench, Josh Mullin chipped in 6 points (3-5 FG), Robert Riley had 5 points, 3 assists, and 2 blocks, and Steven Booker contributed 4 points and 5 rebounds.',
      'TEAM COMPARISON BREAKDOWN:\n• Field Goals: Sabrewolves 26-of-55 (47%) vs. Dynamics 24-of-53 (45%)\n• Three-Pointers: Sabrewolves 4-of-14 (29%) vs. Dynamics 4-of-20 (20%)\n• Free Throws: Sabrewolves 11-of-14 (79%) vs. Dynamics 4-of-4 (100%)\n• Rebounds: Sabrewolves 34 (7 OFF / 27 DEF) vs. Dynamics 28 (2 OFF / 26 DEF)\n• Paint & Fast Break: Points in the Paint tied 32-32; Fast Break Points 20-11 LA; Bench Points 18-15 SD\n• Hustle & Control: Steals 9-8 SD; Blocks 8-3 LA; Turnovers 8 SD vs. 11 LA; Team Fouls 2 SD vs. 8 LA; Time of Possession 16:48 SD vs. 15:11 LA.',
      'LEAGUE AWARDS & TRANSACTION WIRE UPDATE (NOV 30 – DEC 1):\n• Official November Players of the Month: Golden State Enterprise rookie sensation Carlton Daugherty (Northern Cali) and California Reds center Andor Marai (Southern Cali) were officially crowned Season 4’s November Players of the Month.\n• Dec 1 Signing: San Jose Tigersharks sign PG Speedy Hanson to a 1-year, $1.45M contract.\n• Nov 30 Signing: Golden State Enterprise sign C Jud Drew to a 1-year, $2.85M contract just two days after he was waived by Fresno.\n• Up Next on Dec 1: Los Angeles Dynamics (5-3) travel north to face Golden State Enterprise (3-2), while Fresno Mad Dogs (4-3) visit the unbeaten Oakland Renegades (7-0).',
    ],
    quotes: [
      {
        speaker: 'Jacob Underwood',
        title: 'Head Coach • San Diego Sabrewolves (3-3)',
        quote:
          'Holding a high-powered Los Angeles team to 26 points in the first half and committing only two team fouls all night shows elite discipline. Kirk, Wes, Andre, and Kurt set the tone on both ends and got us right back to .500.',
      },
      {
        speaker: 'Kirk Barnes',
        title: 'Guard • San Diego Sabrewolves (16 PTS, 3 AST, 4-4 FT)',
        quote:
          'We remembered how opening night went in LA, so protecting our home floor tonight was personal. When four of us are scoring in double figures and Andre is locking down the paint, we can beat anybody in this league.',
      },
    ],
    playerStats: [
      { player: 'Kirk Barnes', team: 'San Diego Sabrewolves', stat: '16 PTS, 1 REB, 3 AST, 1 BLK (5-15 FG, 2-6 3PT, 4-4 FT)' },
      { player: 'Wes Taylor', team: 'San Diego Sabrewolves', stat: '14 PTS, 2 REB, 4 AST, 1 STL, 1 BLK (4-8 FG, 6-6 FT)' },
      { player: 'Andre Creek', team: 'San Diego Sabrewolves', stat: '13 PTS, 8 REB, 1 AST, 2 STL (6-9 FG, 1-2 3PT)' },
      { player: 'Kurt Hood', team: 'San Diego Sabrewolves', stat: '11 PTS, 6 REB (3 OR), 1 AST, 1 STL (5-7 FG)' },
      { player: 'Tingus Atgusanas', team: 'San Diego Sabrewolves', stat: '4 PTS, 6 REB, 2 STL (2-5 FG)' },
      { player: 'Mo Alexander', team: 'Los Angeles Dynamics', stat: '14 PTS, 8 REB, 3 AST, 3 BLK (7-9 FG)' },
      { player: 'Jack McMichael Jr.', team: 'Los Angeles Dynamics', stat: '10 PTS, 4 REB, 7 AST, 1 STL (4-16 FG, 2-11 3PT)' },
      { player: 'R.J. Rush', team: 'Los Angeles Dynamics', stat: '8 PTS, 1 REB, 1 STL, 1 BLK (4-9 FG)' },
      { player: 'Uwe Kramer', team: 'Los Angeles Dynamics', stat: '7 PTS, 1 REB, 1 STL, 1 BLK (3-3 FG, 1-1 3PT)' },
      { player: 'Josh Mullin', team: 'Los Angeles Dynamics', stat: '6 PTS, 1 REB, 1 AST, 1 STL (3-5 FG)' },
    ],
  },
  {
    id: 's4-nov29-standings-leaders-casey-gibson-signing',
    title: 'Season 4 League Update (Nov 29): Reds Sign 77 OVR PG Casey Gibson; Daugherty (28.4 PPG), Barkley (12.0 RPG) & Pierce (5.5 APG / 2.5 SPG) Pace Stat Leaders as Strykers & Renegades Share Top Spot at 7-0',
    subtitle: 'California adds 6\'6" UC Irvine guard Casey Gibson on a 1-year, $1.45M deal while official Nov 29 Association Standings and Per-Game League Leaders reshape the Season 4 race ahead of LA (5-2) @ SD (2-3).',
    date: 'Season 4 League Update • Nov 29',
    season: 4,
    category: 'feature',
    featured: true,
    author: 'CCH League Wire & Stats Bureau',
    readTime: '6 min read',
    imageUrl: '/assets/aistudio/NBA_2K26_2026-12-03_23-08-19_7ff93157.webp',
    imageCaption: 'Official League News: California Reds sign undrafted UC Irvine point guard Casey Gibson (#42, 77 OVR, 6\'6", 214 lbs) to a 1-year, $1.45M contract on Nov 29.',
    secondaryImage: '/assets/aistudio/NBA_2K26_2026-12-03_23-11-44_30d1d726.webp',
    secondaryImageCaption: 'Official Nov 29 Association Team Standings: San Diego Strykers (7-0, +23.6 DIFF) and Oakland Renegades (7-0, +14.3 DIFF) share the best record in Cali Championship Hoops.',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-08-19_7ff93157.webp',
        caption: 'Breaking Signing: California Reds sign 77 OVR rookie PG Casey Gibson (UC Irvine) to a 1-year, $1.45M contract.',
        tag: 'Transaction Wire',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-11-44_30d1d726.webp',
        caption: 'Official Nov 29 CCH Standings (Top 9): San Diego Strykers (7-0) and Oakland Renegades (7-0) lead the league.',
        tag: 'Standings • Top 9',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-11-42_f6d6bb12.webp',
        caption: 'Official Nov 29 CCH Standings (Seeds 4–12): California Reds hold #4 at 6-5 while San Francisco searches for its first win at 0-8.',
        tag: 'Standings • Full Table',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-09-13_3e4ea6a2.webp',
        caption: 'Scoring Leaders: Golden State #1 pick Carlton Daugherty surges to #1 overall at 28.4 PPG after his 44-point night at Oakland.',
        tag: 'PPG Leaders',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-09-15_ad30da43.webp',
        caption: 'Rebounding Leaders: Cameron Barkley (12.0 RPG) edges Andor Marai (10.9 RPG) and Mo Alexander (9.6 RPG).',
        tag: 'RPG Leaders',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-09-18_a8c964bd.webp',
        caption: 'Assists Leaders: San Jose’s Malique Pierce leads the CCH at 5.5 APG ahead of Gemini Jackson (4.7) and Stan Roberts (4.4).',
        tag: 'APG Leaders',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-09-21_4cb6a47a.webp',
        caption: 'Steals Leaders: Malique Pierce completes a rare playmaking-defense double at 2.5 SPG ahead of A.J. Hinton (2.4 SPG).',
        tag: 'SPG Leaders',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-09-26_7be9feab.webp',
        caption: 'Blocks Leaders: Sabrewolves center Andre Creek (93 OVR) tops the league at 1.8 BPG.',
        tag: 'BPG Leaders',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-09-33_d4b3f452.webp',
        caption: 'Field Goal % Leaders: Andre Creek dominates efficiency at .806 FG% ahead of Mo Alexander (.691) and Andor Marai (.667).',
        tag: 'FG% Leaders',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-09-42_7419ab29.webp',
        caption: '3-Point % Leaders: DeAnte Gray leads all qualified shooters at .632 3PT% ahead of Alonzo Reece (.560).',
        tag: '3P% Leaders',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-09-44_f4a2cc0b.webp',
        caption: '3-Pointers Made Leaders: Carlton Daugherty (5.0 3PM/G) and A.J. Hinton (4.9 3PM/G) separate from the field.',
        tag: '3PM Leaders',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-09-49_3a63fc4a.webp',
        caption: 'Free Throw % Leaders: Five players remain spotless at 1.000 FT%, led in volume by R.J. Rush (5.3/5.3) and Alonzo Reece (3.0/3.0).',
        tag: 'FT% Leaders',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-10-02_87c21047.webp',
        caption: 'Plus/Minus Leaders: All five San Diego Strykers starters occupy the top five spots in the CCH, paced by A.J. Hinton (+22.4).',
        tag: '+/- Leaders',
      },
    ],
    headlineQuote:
      'Following Nov 28 wins by Oakland and California, the Strykers (7-0) and Renegades (7-0) sit deadlocked atop the CCH standings, Carlton Daugherty leads the league in scoring (28.4 PPG), and the Reds reinforce their backcourt with 77 OVR rookie PG Casey Gibson.',
    contentParagraphs: [
      'CALIFORNIA — With 38 games in the books across Season 4 and Los Angeles (5-2) set to visit the San Diego Sabrewolves (2-3) on November 29 at San Diego Arena, Cali Championship Hoops has released its latest official standings, per-game league leaderboards, and transaction wire.',
      'BREAKING TRANSACTION — CALIFORNIA REDS SIGN PG CASEY GIBSON (77 OVR):\nFresh off climbing back above .500 at 6-5 with a 69-47 road win in San Francisco, the California Reds made an immediate backcourt splash on November 29, signing undrafted rookie point guard Casey Gibson to a 1-year, $1.45 million contract. Standing 6\'6" and 214 lbs out of UC Irvine, the 21-year-old (#42, Neutral personality) gives Head Coach William Walker a major size and rating boost (77 OVR) alongside Andor Marai (22.1 PPG, 10.9 RPG), Donald Rodman, and Stan Roberts (4.4 APG).',
      'OFFICIAL SEASON 4 STANDINGS (AS OF NOV 29 • 38 GAMES PLAYED):\n1. San Diego Strykers: 7-0 (1.000) | GB: -- | Home 4-0, Road 3-0 | Conf 6-0 | 76.6 PPG / 53.0 PAPG (+23.6) | Won 7 | #1 Power Rank\n2. Oakland Renegades: 7-0 (1.000) | GB: -- | Home 4-0, Road 3-0 | Conf 4-0 | 67.7 PPG / 53.4 PAPG (+14.3) | Won 7\n3. Los Angeles Dynamics: 5-2 (.714) | GB: 2.0 | Home 2-1, Road 3-1 | Conf 3-2 | 64.7 PPG / 57.4 PAPG (+7.3) | Won 4\n4. California Reds: 6-5 (.545) | GB: 3.0 | Home 3-3, Road 3-2 | Conf 2-3 | 59.5 PPG / 61.8 PAPG (-2.4) | Won 1\n5. Fresno Mad Dogs: 4-3 (.571) | GB: 3.0 | Home 2-1, Road 2-2 | Conf 4-1 | 60.9 PPG / 59.0 PAPG (+1.9) | Lost 2\n6. Golden State Enterprise: 3-2 (.600) | GB: 3.0 | Home 1-1, Road 2-1 | Conf 0-2 | 65.8 PPG / 61.2 PAPG (+4.6) | Lost 1\n7. San Diego Sabrewolves: 2-3 (.400) | GB: 4.0 | Home 1-2, Road 1-1 | Conf 0-1 | 54.8 PPG / 58.6 PAPG (-3.8) | Won 1\n8. Sacramento Stallions: 2-4 (.333) | GB: 4.5 | Home 1-0, Road 1-4 | Conf 2-2 | 49.5 PPG / 57.2 PAPG (-7.7) | Won 1\n9. San Jose Tigersharks: 1-3 (.250) | GB: 4.5 | Home 0-0, Road 1-3 | Conf 0-1 | 52.8 PPG / 53.8 PAPG (-1.0) | Won 1\n10. Anaheim Admirals: 1-4 (.200) | GB: 5.0 | Home 1-3, Road 0-1 | Conf 0-2 | 47.8 PPG / 67.0 PAPG (-19.2) | Lost 2\n11. Long Beach Vipers: 0-4 (.000) | GB: 5.5 | Home 0-3, Road 0-1 | Conf 0-3 | 55.3 PPG / 67.2 PAPG (-12.0) | Lost 4\n12. San Francisco Knights: 0-8 (.000) | GB: 7.5 | Home 0-5, Road 0-3 | Conf 0-4 | 50.6 PPG / 64.7 PAPG (-14.1) | Lost 8',
      'OFFICIAL SEASON 4 PER-GAME LEAGUE LEADERS (NOV 29):\n• Points Per Game (PPG): 1. Carlton Daugherty (GS) 28.4 | 2. Andor Marai (CAL) 22.1 | 3. A.J. Hinton (SDS) 21.1 | 4. Lloyd Boomer (FRE) 19.6 | 5. Jamar Dean (OAK) 19.1\n• Rebounds Per Game (RPG): 1. Cameron Barkley (GS) 12.0 | 2. Andor Marai (CAL) 10.9 | 3. Mo Alexander (LA) 9.6 | 4. J.C. McMillan (LB) 9.5 | 5. Jesse Wingate (ANA) 9.4\n• Assists Per Game (APG): 1. Malique Pierce (SJ) 5.5 | 2. Gemini Jackson (SAC) 4.7 | 3. Stan Roberts (CAL) 4.4 | 4. Jud Thompson (GS) 4.2 | 5. Ray Gamble (SDS) 4.0\n• Steals Per Game (SPG): 1. Malique Pierce (SJ) 2.5 | 2. A.J. Hinton (SDS) 2.4 | 3. Andor Marai (CAL) 1.9 | 4. Adrian Pognotti (SAC) 1.8 | T-5. Joshua Bowen (OAK) & Carson Graham (FRE) 1.7\n• Blocks Per Game (BPG): 1. Andre Creek (SD) 1.8 | T-2. Mo Alexander (LA), Al Sloan (SJ), Maxwell Mayo (LB) 1.3 | 5. Pete Dantley (ANA) 1.2',
      'SHOOTING EFFICIENCY, VOLUME & IMPACT LEADERS:\n• Field Goal %: 1. Andre Creek (SD) .806 | 2. Mo Alexander (LA) .691 | 3. Andor Marai (CAL) .667 | 4. Al Sloan (SJ) .649 | 5. Joshua Bowen (OAK) .647\n• 3-Point %: 1. DeAnte Gray (SDS) .632 | 2. Alonzo Reece (OAK) .560 | T-3. Luke Davidson (FRE) & Alan Perben (SD) .556 | 5. A.J. Hinton (SDS) .540\n• 3-Pointers Made / Attempted: 1. Carlton Daugherty (GS) 5.0 / 10.8 | 2. A.J. Hinton (SDS) 4.9 / 9.0 | 3. Stephan Sirven (ANA) 2.2 / 7.2\n• Free Throw % (5-Way Tie at 1.000): R.J. Rush (5.3/5.3), Alonzo Reece (3.0/3.0), Kirk Barnes (2.4/2.4), Stephan Sirven (2.4/2.4), Kirk Tinsley (1.6/1.6); #6 Jack McMichael Jr. (.963), #7 Lloyd Boomer (.943), #8 Jamar Dean (.906)\n• Free Throws Made: 1. R.J. Rush (LA) 5.3 | 2. Lloyd Boomer (FRE) 4.7 | 3. Jamar Dean (OAK) 4.1 | 4. Grok Wilkens (LB) 4.0 | 5. Jack McMichael Jr. (LA) 3.7\n• Minutes Per Game: 1. Kirk Tinsley (ANA) 27.6 | 2. J.C. McMillan (LB) 27.5 | 3. Carlton Daugherty (GS) 27.4 | T-4. Dell Gooden (SJ) & Andor Marai (CAL) 26.5\n• Plus/Minus (+/-): Strykers sweep top 5 — 1. A.J. Hinton (+22.4), T-2. Ray Gamble & Johnny Galloway (+21.1), 4. Carl Marshall (+19.3), 5. DeAnte Gray (+18.9); followed by Oakland’s Alonzo Reece (+16.4), Jamar Dean (+15.1), and Joshua Bowen (+14.3).',
      'UP NEXT ON THE SCHEDULE (NOV 29):\nLos Angeles Dynamics (5-2, Won 4) travel to San Diego Arena to face the San Diego Sabrewolves (2-3, Won 1) at 1:00 PM in a Southern Cali showdown pitting Mo Alexander (9.6 RPG, .691 FG%) and R.J. Rush (16.0 PPG, 1.000 FT%) against league FG% and blocks leader Andre Creek (12.0 PPG, .806 FG%, 1.8 BPG).',
    ],
    quotes: [
      {
        speaker: 'California Reds',
        title: 'Official Team Statement • Nov 29, Season 4',
        quote: 'It\'s a done deal, folks! Casey Gibson is joining us on a 1yr/$1.45M deal. Welcome!',
      },
      {
        speaker: 'Kendra Andrews',
        title: 'CCH League Insider • Transaction Wire',
        quote: 'Casey Gibson decides to join the Reds on a 1yr/$1.45M contract.',
      },
    ],
    playerStats: [
      { player: 'Casey Gibson (NEW SIGNING)', team: 'California Reds', stat: '#42 PG • 77 OVR • 6\'6", 214 lbs • Age 21 • UC Irvine • 1 Yr / $1.45M' },
      { player: 'Carlton Daugherty (PPG & 3PM)', team: 'Golden State Enterprise', stat: '28.4 PPG (#1) • 10.2 FGM (#1) • 5.0 3PM/G (#1) • 27.4 MPG (#3)' },
      { player: 'Cameron Barkley (RPG)', team: 'Golden State Enterprise', stat: '12.0 RPG (#1) • 1.6 SPG (#7) • 5 GP' },
      { player: 'Malique Pierce (APG & SPG)', team: 'San Jose Tigersharks', stat: '5.5 APG (#1) • 2.5 SPG (#1) • 4 GP' },
      { player: 'Andre Creek (FG% & BPG)', team: 'San Diego Sabrewolves', stat: '.806 FG% (#1) • 1.8 BPG (#1) • 12.0 PPG • 93 OVR' },
      { player: 'DeAnte Gray (3PT%)', team: 'San Diego Strykers', stat: '.632 3PT% (#1) • .613 FG% (#6) • +18.9 +/- (#5) • 95 OVR' },
      { player: 'A.J. Hinton (+/-)', team: 'San Diego Strykers', stat: '+22.4 +/- (#1) • 21.1 PPG (#3) • 2.4 SPG (#2) • 4.9 3PM (#2) • .540 3PT%' },
      { player: 'R.J. Rush (FT% & FTM)', team: 'Los Angeles Dynamics', stat: '1.000 FT% (T-1st) • 5.3 FTM/G (#1) • 16.0 PPG (#7) • 3.6 APG' },
      { player: 'Andor Marai (2-Way Anchor)', team: 'California Reds', stat: '22.1 PPG (#2) • 10.9 RPG (#2) • 1.9 SPG (#3) • .667 FG% (#3) • 11 GP' },
      { player: 'Kirk Tinsley (MPG & FT%)', team: 'Anaheim Admirals', stat: '27.6 MPG (#1) • 1.000 FT% (T-1st) • .538 3PT% (#6)' },
    ],
  },
  {
    id: 's4-g38-reds-rout-knights-marai-22-21-record',
    title: 'Andor Marai Ties All-Time CCH Rebound Record (21 REB) With Monster 22-Point Double-Double as Reds Rout Knights 69-47',
    subtitle: 'California dominates the paint (40-28) and the glass (41-25) while closing on a 20-9 fourth-quarter blitz to climb back above .500 at 6-5 and drop San Francisco to 0-8.',
    date: 'Season 4 Recap • Nov 28',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Bay Area Road Beat',
    readTime: '5 min read',
    youtubeUrl: 'https://www.youtube.com/watch?v=1CYB4Mevkg0',
    imageUrl: '/assets/aistudio/NBA_2K26_2026-12-03_23-06-02_d1f0632c.webp',
    imageCaption: 'California Reds center Andor Marai (#44) soars at the rim over San Francisco’s Ed Burks (#23) and Erik Higgins (#11) on his way to 22 points (11-15 FG) and an all-time CCH record-tying 21 rebounds.',
    secondaryImage: '/assets/aistudio/NBA_2K26_2026-12-03_23-06-17_a9a35e74.webp',
    secondaryImageCaption: 'Andor Marai (#44) releases a soft mid-range jumper over Marion Payton (#50) as California shot 53% from the field and outscored the Knights 38-24 in the second half.',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-06-02_d1f0632c.webp',
        caption: 'Andor Marai (#44) finishes high off the glass over Ed Burks (#23) and Erik Higgins (#11) during his historic 22-point, 21-rebound performance.',
        tag: 'POTG • 22 PTS, 21 REB',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-06-17_a9a35e74.webp',
        caption: 'Andor Marai (#44) lofts a high-arcing jumper over Marion Payton (#50) above the Knights center-court emblem.',
        tag: '11-of-15 Shooting',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-06-26_2dacae36.webp',
        caption: 'Andor Marai (#44) rises cleanly over Marion Payton (#50) in the mid-post during California’s 40-28 paint clinic.',
        tag: 'Mid-Range Touch',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-05-37_6fa02028.webp',
        caption: 'Reds guard Stan Roberts (#4) pulls up from the perimeter on his way to 14 points (5-9 FG, 3-7 3PT) and 3 assists.',
        tag: 'Perimeter Spark • 14 PTS',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-05-19_19965d5f.webp',
        caption: 'Knights center Marion Payton (#50) elevates for a jumper with Stan Roberts (#4) and Donald Rodman (#2) defending.',
        tag: 'Knights Frontcourt',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_22-15-03_a47f5921.webp',
        caption: 'Official Nov 28 starting lineups: California Reds at San Francisco Knights.',
        tag: 'Starting Lineups',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-04-14_c8849bf3.webp',
        caption: 'Official Total Game Team Comparison: Reds 69, Knights 47 — California shot 53% FG, led 40-28 in the paint, and held a 41-25 rebound margin.',
        tag: 'Team Comparison',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-04-13_05bdbbb9.webp',
        caption: 'Second Half Team Comparison: California pulled away 38-24 on 59% shooting (16/27 FG), 22-12 in the paint, and 6 blocks to 0.',
        tag: '2nd Half Surge',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-06-49_b0de6da1.webp',
        caption: 'Official Association Box Score — California Reds (69 PTS, 28-53 FG, 18 AST, 9 BLK).',
        tag: 'Reds Box Score',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_23-06-47_bec72490.webp',
        caption: 'Official Association Box Score — San Francisco Knights (47 PTS, 20-54 FG, 16 AST).',
        tag: 'Knights Box Score',
      },
    ],
    teams: {
      team1: 'California Reds',
      team1Id: 'california-reds',
      score1: 69,
      team2: 'San Francisco Knights',
      team2Id: 'san-francisco-knights',
      score2: 47,
    },
    quarterScores: [
      { period: 'Q1', team1: 17, team2: 9 },
      { period: 'Q2', team1: 14, team2: 14 },
      { period: 'Q3', team1: 18, team2: 15 },
      { period: 'Q4', team1: 20, team2: 9 },
    ],
    headlineQuote:
      'Coach challenged us to own the glass and protect the rim for all four quarters. Grabbing 21 rebounds and winning the paint 40-28 gave us total control from the opening tip.',
    contentParagraphs: [
      'SAN FRANCISCO, CA — Just two days after Sacramento’s Adrian Pognotti set the all-time Cali Championship Hoops single-game rebounding record with 21 boards, California Reds superstar center Andor Marai matched the mark on the road. Marai delivered an unforgettable 22-point, 21-rebound masterpiece to power the California Reds (6-5) to a commanding 69-47 road victory over the winless San Francisco Knights (0-8) in front of a 94% attendance crowd in the Nov 28 nightcap.',
      'HOW IT WAS WON:\nCalifornia set the physical tone immediately with a 17-9 first quarter and never relinquished control, building a lead as large as 24 points while allowing San Francisco a maximum lead of just 2. Though the Knights battled to a 14-14 tie in the second quarter (31-23 Reds at halftime) and stayed within striking distance through a 18-15 third frame, the Reds shifted into another gear after the break. California outscored San Francisco 38-24 in the second half on scorching 59% shooting (16-of-27 FG) and shut the door with a 20-9 fourth quarter. Across the full 32 minutes, the Reds shot 53% (28-of-53) to the Knights’ 37% (20-of-54), owned points in the paint (40-28), crushed second-chance opportunities (12-2), dominated total rebounds (41-25, including 10-5 offensive boards), and swatted 9 shots to San Francisco’s 2 — including a 6-0 second-half block advantage.',
      'PLAYER OF THE GAME — ANDOR MARAI (CALIFORNIA REDS):\nMarai was an unstoppable force on both ends of the floor, logging 22 points on 11-of-15 shooting (73.3% FG), an all-time CCH record-tying 21 rebounds (4 offensive), 4 assists, 2 steals, 1 block, and zero personal fouls in 25 minutes. His 21 boards equal Adrian Pognotti’s Nov 26 single-game record against Fresno and gave California its first 20-20 game of Season 4.',
      'KEY SUPPORTING PERFORMANCES:\n• Stan Roberts (CAL): Provided vital perimeter spacing with 14 points on 5-of-9 shooting (3-of-7 3PT, 1-of-2 FT), 3 assists, and 1 steal in 24 minutes.\n• Jadon Gordon (CAL): Fueled California’s 20-point bench with 9 points (4-9 FG), 4 rebounds, 1 steal, and 1 block in 14 minutes.\n• Malik GPT Holman (CAL): Anchored the Reds’ rim protection with a game-high 4 blocks alongside 4 points (2-2 FG), 2 assists, and 1 rebound in 23 minutes.\n• Kyle Robinson (CAL): Directed the offense cleanly with 7 points (2-6 FG, 1-3 3PT, 2-2 FT), 3 rebounds, 3 assists, 1 block, and zero turnovers.\n• Ed Burks (SF): Led San Francisco with 13 points (5-15 FG, 1-5 3PT, 2-2 FT), 2 assists, and 1 rebound.\n• Erik Higgins (SF): Turned in an efficient all-around line with 9 points (4-7 FG, 1-1 3PT), 5 rebounds, 4 assists, and zero turnovers in 23 minutes.\n• Gheorghe Stefan (SF): Added 9 points (4-8 FG), 3 rebounds, and 3 assists in 15 minutes off the bench.\n• Rolando Coleman (SF): Made his Knights debut with 1 minute of late action after signing a 1-year, $5.88M contract earlier on Nov 28.',
      'TEAM COMPARISON & HALF SPLITS:\n• Final Score: California Reds 69, San Francisco Knights 47 (Q1: 17-9 CAL | Q2: 14-14 | Q3: 18-15 CAL | Q4: 20-9 CAL)\n• Field Goals: Reds 28/53 (53%) | Knights 20/54 (37%)\n• 3-Pointers: Reds 5/17 (29%) | Knights 3/11 (27%)\n• Free Throws: Reds 8/13 (62%) | Knights 4/6 (67%)\n• Points in the Paint: Reds 40 | Knights 28 (+12 CAL)\n• Second Chance Points: Reds 12 | Knights 2 (+10 CAL)\n• Fast Break Points: Knights 10 | Reds 6\n• Bench Points: Reds 20 | Knights 18\n• Rebounds: Reds 41 (10 OR / 31 DR) | Knights 25 (5 OR / 20 DR)\n• Assists: Reds 18 | Knights 16\n• Steals: Reds 6 | Knights 6 | Blocks: Reds 9 | Knights 2\n• Turnovers (Points Off): Reds 8 (4 pts) | Knights 8 (11 pts)\n• Dunks: Reds 11 | Knights 7 | Team Fouls: Reds 3 | Knights 7\n• Biggest Lead: Reds 24 | Knights 2 | Time of Possession: Knights 16:37 | Reds 15:21\n• 2nd Half Surge: Reds 38, Knights 24 (FG: CAL 16/27 59% vs SF 10/27 37%; Paint: 22-12 CAL; 2nd Chance: 8-2 CAL; Blocks: 6-0 CAL).',
      'FULL BOX SCORE — CALIFORNIA REDS (69):\n• Andor Marai: 25 MIN, 22 PTS, 21 REB (4 OR), 4 AST, 2 STL, 1 BLK, 2 TO, 11-15 FG, 0-0 3PT, 0-0 FT, 0 FLS\n• Stan Roberts: 24 MIN, 14 PTS, 0 REB, 3 AST, 1 STL, 0 BLK, 2 TO, 5-9 FG, 3-7 3PT, 1-2 FT, 1 FLS\n• Jadon Gordon: 14 MIN, 9 PTS, 4 REB (1 OR), 0 AST, 1 STL, 1 BLK, 0 TO, 4-9 FG, 0-0 3PT, 1-2 FT, 2 FLS\n• Kyle Robinson: 23 MIN, 7 PTS, 3 REB, 3 AST, 0 STL, 1 BLK, 0 TO, 2-6 FG, 1-3 3PT, 2-2 FT, 0 FLS\n• Donald Pittman: 9 MIN, 5 PTS, 2 REB (1 OR), 2 AST, 1 STL, 0 BLK, 0 TO, 1-4 FG, 1-3 3PT, 2-2 FT, 0 FLS\n• Malik GPT Holman: 23 MIN, 4 PTS, 1 REB, 2 AST, 0 STL, 4 BLK, 3 TO, 2-2 FG, 0-0 3PT, 0-2 FT, 0 FLS\n• Don Irving: 12 MIN, 4 PTS, 0 REB, 2 AST, 0 STL, 1 BLK, 0 TO, 2-4 FG, 0-1 3PT, 0-0 FT, 0 FLS\n• Donald Rodman: 21 MIN, 2 PTS, 4 REB, 2 AST, 1 STL, 0 BLK, 1 TO, 1-3 FG, 0-2 3PT, 0-0 FT, 0 FLS\n• Rex Swift: 6 MIN, 2 PTS, 1 REB, 0 AST, 0 STL, 0 BLK, 0 TO, 0-1 FG, 0-1 3PT, 2-3 FT, 0 FLS\n• Ronnie Pierce: 3 MIN, 0 PTS, 1 REB, 0 AST, 0 STL, 1 BLK, 0 TO, 0-0 FG, 0-0 3PT, 0-0 FT, 0 FLS\n• Mitch Copeland: DNP',
      'FULL BOX SCORE — SAN FRANCISCO KNIGHTS (47):\n• Ed Burks: 21 MIN, 13 PTS, 1 REB, 2 AST, 0 STL, 0 BLK, 1 TO, 5-15 FG, 1-5 3PT, 2-2 FT, 1 FLS\n• Erik Higgins: 23 MIN, 9 PTS, 5 REB, 4 AST, 0 STL, 0 BLK, 0 TO, 4-7 FG, 1-1 3PT, 0-0 FT, 0 FLS\n• Gheorghe Stefan: 15 MIN, 9 PTS, 3 REB (1 OR), 3 AST, 0 STL, 0 BLK, 1 TO, 4-8 FG, 0-1 3PT, 1-2 FT, 1 FLS\n• Nelson Battle: 8 MIN, 5 PTS, 1 REB, 1 AST, 0 STL, 0 BLK, 2 TO, 2-7 FG, 1-2 3PT, 0-0 FT, 0 FLS\n• Damian Gilmore: 25 MIN, 4 PTS, 4 REB, 1 AST, 1 STL, 1 BLK, 1 TO, 2-5 FG, 0-0 3PT, 0-0 FT, 0 FLS\n• Marty Dunn: 10 MIN, 4 PTS, 4 REB (1 OR), 0 AST, 2 STL, 1 BLK, 1 TO, 2-3 FG, 0-0 3PT, 0-0 FT, 2 FLS\n• Marion Payton: 22 MIN, 3 PTS, 2 REB, 1 AST, 1 STL, 0 BLK, 1 TO, 1-4 FG, 0-0 3PT, 1-2 FT, 2 FLS\n• Lex McDaniels: 23 MIN, 0 PTS, 2 REB, 3 AST, 0 STL, 0 BLK, 1 TO, 0-4 FG, 0-2 3PT, 0-0 FT, 1 FLS\n• Dexter Cage: 9 MIN, 0 PTS, 0 REB, 1 AST, 2 STL, 0 BLK, 0 TO, 0-1 FG, 0-0 3PT, 0-0 FT, 0 FLS\n• Joel Mckinney: 3 MIN, 0 PTS, 0 REB, 0 AST, 0 STL, 0 BLK, 0 TO, 0-0 FG, 0-0 3PT, 0-0 FT, 0 FLS\n• Rolando Coleman: 1 MIN, 0 PTS, 0 REB, 0 AST, 0 STL, 0 BLK, 0 TO, 0-0 FG, 0-0 3PT, 0-0 FT, 0 FLS',
      'NOV 28 TRANSACTION WIRE NOTE:\nAlongside the game, the official CCH Transaction Report confirmed that the San Francisco Knights waived PF Austin Sloan on Nov 28 as they integrated new SG signing Rolando Coleman (1-year / $5.88M) into the roster.',
    ],
    quotes: [
      {
        speaker: 'Andor Marai',
        title: 'Center • California Reds (22 PTS, All-Time CCH Record-Tying 21 REB, 4 AST)',
        quote:
          'Coach challenged us to own the glass and protect the rim for all four quarters. Stan knocked down big threes to open up the paint, Malik was swatting everything at the rim, and grabbing 21 rebounds to get back above .500 feels huge for this group.',
      },
      {
        speaker: 'Erik Higgins',
        title: 'Power Forward • San Francisco Knights (9 PTS, 5 REB, 4 AST, 0 TO)',
        quote:
          'We fought hard in the second and third quarters, but giving up 40 paint points and 12 second-chance points to a guy like Andor Marai makes it tough to close out. We have to stay together and keep competing for that first win.',
      },
    ],
    playerStats: [
      { player: 'Andor Marai (POTG)', team: 'California Reds', stat: '22 PTS (11-15 FG), 21 REB (Tied CCH Record, 4 OR), 4 AST, 2 STL, 1 BLK, 0 FLS' },
      { player: 'Stan Roberts', team: 'California Reds', stat: '14 PTS (5-9 FG, 3-7 3PT, 1-2 FT), 3 AST, 1 STL' },
      { player: 'Jadon Gordon', team: 'California Reds', stat: '9 PTS (4-9 FG), 4 REB (1 OR), 1 STL, 1 BLK in 14 MIN' },
      { player: 'Kyle Robinson', team: 'California Reds', stat: '7 PTS (1-3 3PT, 2-2 FT), 3 REB, 3 AST, 1 BLK, 0 TO' },
      { player: 'Malik GPT Holman', team: 'California Reds', stat: '4 PTS (2-2 FG), 4 BLK, 2 AST, 1 REB' },
      { player: 'Donald Pittman', team: 'California Reds', stat: '5 PTS (1-3 3PT, 2-2 FT), 2 REB, 2 AST, 1 STL' },
      { player: 'Ed Burks', team: 'San Francisco Knights', stat: '13 PTS (5-15 FG, 1-5 3PT, 2-2 FT), 2 AST, 1 REB' },
      { player: 'Erik Higgins', team: 'San Francisco Knights', stat: '9 PTS (4-7 FG, 1-1 3PT), 5 REB, 4 AST, 0 TO' },
      { player: 'Gheorghe Stefan', team: 'San Francisco Knights', stat: '9 PTS (4-8 FG, 1-2 FT), 3 REB, 3 AST in 15 MIN' },
      { player: 'Nelson Battle', team: 'San Francisco Knights', stat: '5 PTS (2-7 FG, 1-2 3PT), 1 REB, 1 AST' },
      { player: 'Damian Gilmore / Marty Dunn', team: 'San Francisco Knights', stat: 'Gilmore 4 PTS, 4 REB, 1 BLK • Dunn 4 PTS, 4 REB, 2 STL, 1 BLK' },
      { player: 'Team Shooting', team: 'Team Comparison', stat: 'Reds 53% FG (28/53) • Knights 37% FG (20/54) • 3PT: CAL 5/17 vs SF 3/11' },
      { player: 'Paint & Rebounds', team: 'Team Comparison', stat: 'Paint: Reds 40-28 • Rebounds: Reds 41-25 (10-5 OR) • 2nd Chance: Reds 12-2' },
      { player: 'Rim Protection & Q4', team: 'Team Comparison', stat: 'Blocks: Reds 9-2 (6-0 in 2nd Half) • 4th Quarter: Reds 20-9 • Biggest Lead: 24 CAL' },
    ],
  },
  {
    id: 's4-g37-renegades-outlast-enterprise-reece-daugherty-44',
    title: 'Renegades Stay Perfect at 7-0 Behind Reece’s 29 Points & 22-4 Bench Blitz, Outlasting Daugherty’s 44-Point Explosion 70-63',
    subtitle: 'Alonzo Reece erupts for 29 points on razor-sharp 9-of-12 shooting (5-6 3PT, 6-6 FT) and Oakland closes with a 20-14 fourth quarter to withstand Carlton Daugherty’s Season 4-high 44 points.',
    date: 'Season 4 Recap • Nov 28',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Northern California Beat',
    readTime: '5 min read',
    youtubeUrl: 'https://www.youtube.com/watch?v=RgQqbS5QfNo',
    imageUrl: '/assets/aistudio/NBA_2K26_2026-12-03_22-10-55_5c0865dd.webp',
    imageCaption: 'Oakland Renegades guard Alonzo Reece (#22) elevates in the lane against Golden State’s Jud Thompson (#17) on his way to 29 points (9-12 FG, 5-6 3PT, 6-6 FT) as Oakland improves to an unbeaten 7-0.',
    secondaryImage: '/assets/aistudio/NBA_2K26_2026-12-03_22-10-37_539ae8ef.webp',
    secondaryImageCaption: 'Golden State Enterprise rookie Carlton Daugherty (#28) rises over Kenneth McLeod (#27) during a sensational Season 4-high 44-point performance (16-31 FG, 7-16 3PT, 5-5 FT).',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_22-10-55_5c0865dd.webp',
        caption: 'Alonzo Reece (#22) attacks the rim through traffic during his 29-point Player of the Game showcase.',
        tag: 'POTG Highlight',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_22-10-37_539ae8ef.webp',
        caption: 'Carlton Daugherty (#28) knocks down one of his seven three-pointers on his way to 44 points — 69.8% of Golden State’s scoring.',
        tag: 'Season 4 High • 44 PTS',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_22-10-22_ec1f9abc.webp',
        caption: 'Carlton Daugherty (#28) slices into the paint past Carl Marks (#23) during a furious third-quarter push.',
        tag: 'Attacking the Rim',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_22-11-32_f62a8eff.webp',
        caption: 'Alonzo Reece (#22) finishes over Jud Thompson (#17) above the Cali Championship Hoops center emblem.',
        tag: 'Clutch Finish',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_22-09-43_7bbc59d7.webp',
        caption: 'King Jordan (#1) lofts a contested mid-range jumper over Jamar Dean (#10) as Cameron Barkley (#43) and Joshua Bowen (#29) battle inside.',
        tag: 'Bay Area Rivalry',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_21-14-32_064f78c7.webp',
        caption: 'Official Nov 28 starting lineups: Golden State Enterprise at Oakland Renegades.',
        tag: 'Starting Lineups',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_21-37-35_051c50bf.webp',
        caption: 'Halftime Report: Oakland led 33-31 on 52% shooting despite 23 first-half points from Carlton Daugherty.',
        tag: 'Halftime Report',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_22-12-33_3e76fa27.webp',
        caption: 'Oakland Renegades final box score led by Alonzo Reece (29 PTS) and Jaycee Moon (11 PTS off bench).',
        tag: 'OAK Box Score',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_22-12-37_74ef0d29.webp',
        caption: 'Golden State Enterprise final box score featuring Carlton Daugherty (44 PTS) and Cameron Barkley (9 PTS, 14 REB).',
        tag: 'GS Box Score',
      },
      {
        url: '/assets/aistudio/NBA_2K26_2026-12-03_22-08-13_da02284c.webp',
        caption: 'Official Total Game Team Comparison: Oakland’s 47% FG, 50% 3PT, 15/17 FT, and 22-4 bench scoring decided the night.',
        tag: 'Team Comparison',
      },
    ],
    teams: {
      team1: 'Golden State Enterprise',
      team1Id: 'golden-state-enterprise',
      score1: 63,
      team2: 'Oakland Renegades',
      team2Id: 'oakland-renegades',
      score2: 70,
    },
    quarterScores: [
      { period: 'Q1', team1: 15, team2: 15 },
      { period: 'Q2', team1: 16, team2: 18 },
      { period: 'Q3', team1: 18, team2: 17 },
      { period: 'Q4', team1: 14, team2: 20 },
    ],
    headlineQuote: 'Carlton Daugherty delivered a Season 4-high 44 points (16-31 FG, 7-16 3PT), but Alonzo Reece answered with 29 points on 9-of-12 shooting and Oakland’s 22-4 bench dominance powered a 20-14 fourth quarter to move the Renegades to 7-0.',
    contentParagraphs: [
      'Oakland, CA – In a thrilling Northern California showdown at a packed 100% capacity Oakland Arena, the Oakland Renegades (7-0) remained unbeaten atop the CCH standings with a 70-63 home triumph over the Golden State Enterprise (3-2). Despite a blistering Season 4-high 44-point masterpiece from Enterprise rookie Carlton Daugherty, Oakland leaned on surgical efficiency from Alonzo Reece, relentless bench production, and a decisive fourth-quarter surge to seal victory.',
      'HOW THE GAME WAS WON:\nFor three quarters, neither Bay Area rival could create separation. The teams were deadlocked 15-15 after the opening period, and Oakland carried a narrow 33-31 halftime edge on 52% shooting even as Daugherty poured in 23 first-half points. Golden State edged Oakland 18-17 in the third quarter on 50% shooting (3-5 3PT) to trim the deficit to 50-49 entering the final frame.\n\nIn the fourth quarter, Oakland’s depth and composure took over. The Renegades outscored Golden State 20-14 down the stretch, converting 6-of-13 from the field and 7-of-8 from the stripe while racking up 7 fast-break points, 7 bench points, 4 blocks, and 3 dunks as Enterprise cooled to 5-of-18 (28%) shooting. Oakland finished with a massive 22-4 advantage in bench scoring, a 15-6 edge in free throws made (88% FT), and 50% shooting from beyond the arc (7-14 3PT).',
      'PLAYER OF THE GAME: ALONZO REECE (OAK):\nWith backcourt partner Jamar Dean enduring a tough shooting night (1-8 FG, though still dishing 6 assists and hitting 6-6 FT), Alonzo Reece seized command. Reece erupted for a team-high 29 points on an ultra-efficient 9-of-12 from the floor, knocking down 5-of-6 from three-point range and all 6 of his free throws while adding 4 rebounds and 2 blocked shots with zero personal fouls.',
      'HISTORIC EFFORT IN DEFEAT: CARLTON DAUGHERTY (GS):\nNo. 1 overall pick Carlton Daugherty put on the single highest-scoring performance of Season 4 so far, exploding for 44 points on 16-of-31 shooting (7-16 3PT, 5-5 FT) with 2 rebounds, 1 steal, and 2 blocks — accounting for 69.8% of Golden State’s 63 points. Center Cameron Barkley battled relentlessly on the glass with 9 points, 14 rebounds (7 offensive), and 4 assists, and King Jordan added 6 points (3-4 FG) and 2 blocks. However, the rest of the Enterprise roster combined for just 4 points, as Jud Thompson (0-11 FG) and Liviu Bacu (0-4 FG) went scoreless.',
      'OAKLAND RENEGADES BOX SCORE (70 PTS):\n• Alonzo Reece (POTG): 29 PTS, 4 REB, 0 AST, 0 STL, 2 BLK, 1 TO (9-12 FG, 5-6 3PT, 6-6 FT, 26 MIN)\n• Jaycee Moon: 11 PTS, 0 REB, 0 AST, 1 TO (4-7 FG, 1-2 3PT, 2-4 FT, 10 MIN)\n• Jamar Dean: 8 PTS, 2 REB, 6 AST, 1 TO (1-8 FG, 0-1 3PT, 6-6 FT, 24 MIN)\n• Joshua Bowen: 6 PTS, 7 REB, 2 AST, 1 STL (3-10 FG, 20 MIN)\n• Carl Marks: 5 PTS, 5 REB, 1 AST, 2 BLK, 1 TO (2-4 FG, 1-2 3PT, 19 MIN)\n• Shaun Perry: 4 PTS, 7 REB, 3 AST, 2 STL, 2 TO (2-5 FG, 0-1 3PT, 12 MIN)\n• Kirk Carter: 3 PTS (1-1 FG, 1-1 FT, 1 MIN)\n• Kenneth McLeod: 2 PTS, 4 REB, 3 AST, 1 STL, 2 BLK, 1 TO (1-1 FG, 15 MIN)\n• Zaire Deepseek Thompson: 2 PTS, 2 REB, 1 BLK (1-1 FG, 12 MIN)\n• Andrew Woods: 0 PTS, 3 REB, 3 AST, 1 BLK (0-2 FG, 0-2 3PT, 19 MIN)\n• Nate Ferguson: 0 PTS (1 MIN) | Gerald Jones: 0 PTS, 1 REB (1 MIN) | DNP: Bo Park, Raymond Brewer',
      'GOLDEN STATE ENTERPRISE BOX SCORE (63 PTS):\n• Carlton Daugherty: 44 PTS, 2 REB, 0 AST, 1 STL, 2 BLK, 2 TO (16-31 FG, 7-16 3PT, 5-5 FT, 26 MIN)\n• Cameron Barkley: 9 PTS, 14 REB (7 OR), 4 AST, 1 STL, 1 BLK, 0 TO (4-7 FG, 0-1 3PT, 1-2 FT, 22 MIN)\n• King Jordan: 6 PTS, 3 REB, 2 AST, 2 BLK (3-4 FG, 25 MIN)\n• Chad Bryant: 2 PTS, 0 REB, 2 AST, 1 TO (1-3 FG, 13 MIN)\n• Tommy Clayton: 2 PTS, 1 REB, 1 AST (1-2 FG, 6 MIN)\n• Jud Thompson: 0 PTS, 3 REB, 4 AST, 1 STL (0-11 FG, 0-2 3PT, 26 MIN)\n• Liviu Bacu: 0 PTS, 5 REB, 4 AST (0-4 FG, 0-2 3PT, 22 MIN)\n• Darrell Grantham: 0 PTS, 3 REB, 2 BLK, 1 TO (0-3 FG, 9 MIN)\n• Vlado Toroman: 0 PTS, 1 STL (0-1 FG, 7 MIN) | Ralph Gilyard: 0 PTS, 1 STL (4 MIN) | DNP: Chuck Beasley',
      'TEAM COMPARISON & QUARTER BREAKDOWN:\n• Field Goals: OAK 24/51 (47%) | GS 25/66 (38%)\n• 3-Pointers: OAK 7/14 (50%) | GS 7/22 (32%)\n• Free Throws: OAK 15/17 (88%) | GS 6/7 (86%)\n• Bench Points: OAK 22 | GS 4 (+18 OAK)\n• Points in the Paint: GS 30 | OAK 24 (+6 GS)\n• Second Chance Points: GS 10 | OAK 5 (+5 GS)\n• Fast Break Points: OAK 12 | GS 10\n• Rebounds: OAK 38 (8 OR / 30 DR) | GS 33 (12 OR / 21 DR)\n• Assists: OAK 18 | GS 17 | Steals: GS 5 | OAK 4 | Blocks: OAK 8 | GS 7\n• Turnovers (Points Off): GS 4 (10 pts) | OAK 8 (4 pts)\n• Biggest Lead: OAK 11 | GS 4 | Time of Possession: GS 16:45 | OAK 15:14\n• Quarters: Q1 15-15 • Q2 OAK 18-16 (33-31 Half) • Q3 GS 18-17 (50-49 OAK) • Q4 OAK 20-14 (70-63 Final)',
      'AROUND THE LEAGUE (NOV 28 TRANSACTION WIRE):\n• San Francisco Knights sign SG Rolando Coleman to a 1-year / $5.88M contract.\n• Sacramento Stallions waive SF Walter Yorke.\n• Fresno Mad Dogs waive C Jud Drew.'
    ],
    quotes: [
      {
        speaker: 'Alonzo Reece',
        title: 'Guard • Oakland Renegades (Player of the Game • 29 PTS, 9-12 FG, 5-6 3PT, 6-6 FT)',
        quote: 'Carlton Daugherty was hitting everything tonight, so we knew we had to match his shot-making and trust our depth. Jaycee gave us a huge spark off the bench, Jamar stayed poised with six assists and clutch free throws, and our fourth-quarter defense closed the door to get us to 7-0.'
      },
      {
        speaker: 'Carson Goodwin',
        title: 'Head Coach • Oakland Renegades (7-0 Record • T-1st in CCH)',
        quote: 'Winning when an opponent drops 44 points takes total team composure. Outscoring their bench 22-4, shooting 50 percent from three, and locking down for a 20-14 fourth quarter with four blocks shows why this roster is built for championship basketball.'
      },
      {
        speaker: 'Carlton Daugherty',
        title: 'Small Forward • Golden State Enterprise (Season 4-High 44 PTS, 7-16 3PT)',
        quote: 'Scoring 44 doesn’t feel good when we come up short against the best record in the league. Cam battled for 14 boards and we only turned it over four times all game, but we have to find more offensive balance in the fourth quarter to beat a team as deep as Oakland.'
      }
    ],
    playerStats: [
      { player: 'Alonzo Reece', team: 'Oakland Renegades', stat: '29 PTS, 4 REB, 2 BLK (9-12 FG, 5-6 3PT, 6-6 FT) • POTG' },
      { player: 'Carlton Daugherty', team: 'Golden State Enterprise', stat: '44 PTS, 2 REB, 1 STL, 2 BLK (16-31 FG, 7-16 3PT, 5-5 FT) • S4 High' },
      { player: 'Jaycee Moon', team: 'Oakland Renegades', stat: '11 PTS in 10 MIN off bench (4-7 FG, 1-2 3PT, 2-4 FT)' },
      { player: 'Cameron Barkley', team: 'Golden State Enterprise', stat: '9 PTS, 14 REB (7 OR), 4 AST, 1 STL, 1 BLK (4-7 FG)' },
      { player: 'Jamar Dean', team: 'Oakland Renegades', stat: '8 PTS, 2 REB, 6 AST (6-6 FT, 1-8 FG)' },
      { player: 'Joshua Bowen', team: 'Oakland Renegades', stat: '6 PTS, 7 REB, 2 AST, 1 STL (3-10 FG)' },
      { player: 'Shaun Perry', team: 'Oakland Renegades', stat: '4 PTS, 7 REB, 3 AST, 2 STL (12 MIN off bench)' },
      { player: 'King Jordan', team: 'Golden State Enterprise', stat: '6 PTS, 3 REB, 2 AST, 2 BLK (3-4 FG)' },
      { player: 'Carl Marks', team: 'Oakland Renegades', stat: '5 PTS, 5 REB, 1 AST, 2 BLK (2-4 FG, 1-2 3PT)' },
      { player: 'Kenneth McLeod', team: 'Oakland Renegades', stat: '2 PTS, 4 REB, 3 AST, 1 STL, 2 BLK (1-1 FG)' }
    ]
  },
  {
    id: 's4-g36-strykers-stay-unbeaten-vipers-hinton',
    title: 'Strykers Stay Perfect at 7-0 as Hinton’s 5 Threes & Ball Security Top Vipers 79-69',
    subtitle: 'A.J. Hinton fills the stat sheet (19 PTS, 7 REB, 5 AST, 2 BLK, 5-11 3PT), Ray Gamble adds 16 points and 6 assists, and San Diego commits just 3 turnovers to stay unbeaten while welcoming debutant Edmond Reynolds.',
    date: 'Season 4 Recap • Nov 26',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • Southern California Beat',
    readTime: '5 min read',
    imageUrl: ajHintonVsVipersImg,
    imageCaption: 'San Diego Strykers superstar A.J. Hinton (#21) rises up from deep against Long Beach on his way to 19 points (5-11 3PT), 7 rebounds, 5 assists, and 2 blocks in the Strykers’ 79-69 home win to improve to 7-0.',
    youtubeUrl: 'https://www.youtube.com/embed/bsyaMcrToY4?si=uHHfC2-x6C-sEOjh',
    secondaryImage: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-09_31_14_db4518af.webp',
    secondaryImageCaption: 'Ray Gamble (#84) knocks down a jumper over Sean McMahon (#81). Gamble erupted for 16 points (4-8 3PT) and a game-high 6 assists as San Diego drained 11 three-pointers.',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-09_31_56_63133fb1.webp',
        caption: 'A.J. Hinton (#21) drills one of his five three-pointers over Long Beach guard Sean McMahon (#81).',
        tag: 'POTG Highlight',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-09_31_14_db4518af.webp',
        caption: 'Ray Gamble (#84) connects from the perimeter on his way to 16 points (4-8 3PT) and 6 assists.',
        tag: 'Perimeter Barrage',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-09_30_54_2d05e961.webp',
        caption: 'Ray Gamble (#84), A.J. Hinton (#21), and Johnny Galloway (#13) celebrate as San Diego builds a 19-point cushion.',
        tag: '7-0 Strykers',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-09_31_43_29080062.webp',
        caption: 'A.J. Hinton (#21) elevates over Rickey Dunleavy (#31) during a blistering 47-point first half.',
        tag: 'Scoring Showcase',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-09_32_40_e14e9711.webp',
        caption: 'Newly signed Strykers center Edmond Reynolds contests Grok Wilkens at the rim in his San Diego debut.',
        tag: 'Debut & Paint Battle',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-09_33_16_94cf4ea3.webp',
        caption: 'Opening tip-off under the San Diego arena lights between Joe Grantham (#22) and J.C. McMillan (#30).',
        tag: 'Tip-Off',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-09_29_06_0f9daf84.webp',
        caption: 'Full-game Team Comparison showing San Diego’s 11-28 3PT edge, 24 assists, and just 3 turnovers.',
        tag: 'Team Stats',
      },
    ],
    teams: {
      team1: 'San Diego Strykers',
      team1Id: 'san-diego-strykers',
      score1: 79,
      team2: 'Long Beach Vipers',
      team2Id: 'long-beach-vipers',
      score2: 69,
    },
    quarterScores: [
      { period: 'Q1', team1: 25, team2: 14 },
      { period: 'Q2', team1: 22, team2: 18 },
      { period: 'Q3', team1: 14, team2: 19 },
      { period: 'Q4', team1: 18, team2: 18 },
    ],
    headlineQuote: 'San Diego never trailed, burying 11 three-pointers and dishing 24 assists against just 3 turnovers to climb to a spotless 7-0.',
    contentParagraphs: [
      'San Diego, CA – The San Diego Strykers (7-0) kept their unblemished Season 4 campaign rolling on Nov 26, defending home court with a wire-to-wire 79-69 victory over the Long Beach Vipers (0-4). San Diego opened with a ferocious 25-14 first quarter, stretched its lead to as many as 19 points, and never once allowed Long Beach to take the lead.',
      'HOW THE GAME WAS WON:\nThe contest was decided from beyond the arc and in the turnover column. San Diego shot 39% from three-point land (11-of-28) behind A.J. Hinton (5-11 3PT) and Ray Gamble (4-8 3PT), while Long Beach froze at 12% from deep (2-of-16). The Strykers also showcased surgical ball movement with 24 assists to only 3 turnovers (and a 38-34 rebounding edge). Long Beach stayed competitive in the third quarter (19-14) by getting to the stripe relentlessly—converting 21-of-26 free throws (81%) compared to San Diego’s 6-of-7—but could never erase the Strykers’ 47-32 halftime cushion.',
      'SAN DIEGO STRYKERS BOX SCORE:\n• A.J. Hinton (POTG): 19 PTS, 7 REB, 5 AST, 2 BLK, 0 TO (7-20 FG, 5-11 3PT, 22 MIN)\n• Ray Gamble: 16 PTS, 3 REB, 6 AST, 1 STL (6-12 FG, 4-8 3PT, 25 MIN)\n• DeAnte Gray: 14 PTS, 8 REB, 5 AST, 0 TO (6-11 FG, 1-4 3PT, 26 MIN)\n• Ben Best: 11 PTS, 4 AST, 1 BLK (4-5 FG, 1-1 3PT, 17 MIN)\n• Carl Marshall: 8 PTS, 3 REB, 2 AST (4-6 FG, 17 MIN)\n• Joe Grantham: 5 PTS, 1 REB, 1 AST (1-5 FG, 15 MIN)\n• Rod Hammonds: 4 PTS, 2 REB (2-2 FG, 6 MIN)\n• Edmond Reynolds (Strykers Debut): 2 PTS, 3 REB (1-1 FG, 11 MIN)\n• Johnny Galloway: 0 PTS, 7 REB, 1 AST, 2 STL (0-4 FG, 23 MIN)',
      'LONG BEACH VIPERS BOX SCORE:\n• Grok Wilkens: 17 PTS, 7 REB, 1 BLK (5-11 FG, 0-4 3PT, 22 MIN)\n• Rickey Dunleavy: 14 PTS, 1 REB, 3 AST, 2 STL (4-10 FG, 1-4 3PT, 24 MIN)\n• Ronald Brady: 11 PTS, 3 REB, 2 AST, 1 STL (4-7 FG, 1-2 3PT, 13 MIN)\n• Sean McMahon: 9 PTS, 2 REB, 5 AST, 1 BLK (2-9 FG, 0-3 3PT, 23 MIN)\n• J.C. McMillan: 8 PTS, 9 REB, 1 AST, 2 BLK (4-6 FG, 28 MIN)\n• Gregory Henderson Sr.: 4 PTS (1-2 FG, 10 MIN)\n• Bruno Popovic: 4 PTS, 1 REB (2-2 FG, 4 MIN)\n• Maxwell Mayo: 2 PTS, 5 REB, 1 AST, 1 BLK (1-5 FG, 21 MIN)\n• Floyd Elliott: 0 PTS, 2 REB, 4 AST (0-0 FG, 11 MIN)',
      'TEAM STATISTICS:\n• Field Goals: SDS 31/66 (47%) | LB 23/53 (43%)\n• 3-Pointers: SDS 11/28 (39%) | LB 2/16 (12%)\n• Free Throws: SDS 6/7 (86%) | LB 21/26 (81%)\n• Fast Break: SDS 13 | LB 8  •  Paint: SDS 32 | LB 30  •  Bench: SDS 22 | LB 19\n• Rebounds: SDS 38 (6 OREB) | LB 34 (3 OREB)  •  Assists: SDS 24 | LB 17\n• Turnovers (Pts Off): SDS 3 (8) | LB 6 (6)  •  Biggest Lead: SDS 19 | LB 0'
    ],
    quotes: [
      {
        speaker: 'A.J. Hinton',
        title: 'Guard • San Diego Strykers (19 PTS, 7 REB, 5 AST, 2 BLK)',
        quote: 'Twenty-four assists and only three turnovers—that is winning basketball. When Ray, DeAnte, and Ben are spacing the floor and knocking down open shots, it makes our offense nearly impossible to guard.'
      },
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers (7-0 Record)',
        quote: 'Getting Edmond Reynolds integrated right away and watching Ben Best give us 11 efficient points off the bench shows how deep this roster is becoming. We weathered their third-quarter free-throw surge and closed like veterans.'
      }
    ],
    playerStats: [
      { player: 'A.J. Hinton', team: 'San Diego Strykers', stat: '19 PTS, 7 REB, 5 AST, 2 BLK, 5-11 3PT • POTG' },
      { player: 'Ray Gamble', team: 'San Diego Strykers', stat: '16 PTS, 3 REB, 6 AST, 1 STL, 4-8 3PT' },
      { player: 'DeAnte Gray', team: 'San Diego Strykers', stat: '14 PTS, 8 REB, 5 AST, 0 TO, 6-11 FG' },
      { player: 'Ben Best', team: 'San Diego Strykers', stat: '11 PTS, 4 AST, 1 BLK, 4-5 FG' },
      { player: 'Edmond Reynolds', team: 'San Diego Strykers', stat: '2 PTS, 3 REB, 1-1 FG (11 MIN • Strykers Debut)' },
      { player: 'Grok Wilkens', team: 'Long Beach Vipers', stat: '17 PTS, 7 REB, 1 BLK (5-11 FG)' },
      { player: 'Rickey Dunleavy', team: 'Long Beach Vipers', stat: '14 PTS, 3 AST, 2 STL (4-10 FG)' },
      { player: 'Ronald Brady', team: 'Long Beach Vipers', stat: '11 PTS, 3 REB, 2 AST (4-7 FG in 13 MIN)' },
      { player: 'J.C. McMillan', team: 'Long Beach Vipers', stat: '8 PTS, 9 REB, 2 BLK (4-6 FG)' }
    ]
  },
  {
    id: 's4-g34-dynamics-blow-out-admirals-mcmichael',
    title: 'McMichael Jr. Torches Admirals with 6 Threes as Dynamics Cruise 70-43 for 4th Straight Win',
    subtitle: 'Jack McMichael Jr. erupts for 25 points (6-13 3PT) and 5 assists, Mo Alexander adds 15 points on 7-of-8 shooting, and LA locks down Anaheim in a 27-point road rout to improve to 7-2.',
    date: 'Season 4 Recap • Nov 26',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • Southern California Beat',
    readTime: '4 min read',
    imageUrl: jackMcMichaelJrVsAnaheimImg,
    imageCaption: 'Los Angeles Dynamics guard Jack McMichael Jr. (#14) torches Anaheim with 25 points (6-13 3PT) and 5 assists as the Dynamics cruise to a 70-43 road victory for their fourth straight win.',
    youtubeUrl: 'https://www.youtube.com/embed/GV5wifEcABw?si=nUNQGiMqel-uIWm0',
    secondaryImage: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-19_29_04_f5168e34.webp',
    secondaryImageCaption: 'Halftime Report: Los Angeles led 40-22 at the break behind 52% shooting, 13 assists, and 14 first-half points from Jack McMichael Jr.',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-19_04_52_eff12aa1.webp',
        caption: 'Official Nov 26 starting lineups: LA Dynamics (Rush, McMichael Jr., Riley, Booker, Alexander) at Anaheim Admirals (Tinsley, Sirven, Howard, Dantley, Wingate).',
        tag: 'Starting Lineups',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-19_29_04_f5168e34.webp',
        caption: 'Halftime studio breakdown showing LA’s 40-22 command (52% FG, 13 AST, 5 STL).',
        tag: 'Halftime Report',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-19_54_49_25222912.webp',
        caption: '1st Quarter Team Comparison: LA buried 6-of-9 threes (67%) with 0 turnovers to jump ahead 25-13.',
        tag: 'Q1 Blitz',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-19_54_37_00ab5169.webp',
        caption: 'Los Angeles Dynamics final box score led by Jack McMichael Jr. (25 PTS) and Mo Alexander (15 PTS, 8 REB).',
        tag: 'LA Box Score',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-19_54_32_0e4a5308.webp',
        caption: 'Anaheim Admirals final box score with Pete Dantley (8 PTS) leading a stifled home offense.',
        tag: 'ANA Box Score',
      },
    ],
    teams: {
      team1: 'Los Angeles Dynamics',
      team1Id: 'los-angeles-dynamics',
      score1: 70,
      team2: 'Anaheim Admirals',
      team2Id: 'anaheim-admirals',
      score2: 43,
    },
    quarterScores: [
      { period: 'Q1', team1: 25, team2: 13 },
      { period: 'Q2', team1: 15, team2: 9 },
      { period: '2H', team1: 30, team2: 21 },
    ],
    headlineQuote: 'Los Angeles ignited for 25 first-quarter points on 6-of-9 three-point shooting with zero turnovers and never looked back, holding every Admiral under double figures in a 70-43 rout.',
    contentParagraphs: [
      'Anaheim, CA – The Los Angeles Dynamics (7-2) extended their winning streak to four straight games with a dominant 70-43 road victory over the Anaheim Admirals (1-4). Riding blistering perimeter shooting early and suffocating defense all night, Los Angeles controlled every phase of the game and held Anaheim without a single double-digit scorer.',
      'HOW THE GAME WAS WON:\nLos Angeles set the tone immediately in the opening period, blasting out to a 25-13 first-quarter lead behind 6-of-9 shooting from deep (67%), 10 fast-break points, 7 assists, and zero turnovers. By halftime, the Dynamics stretched their advantage to 40-22 on 52% team shooting, 13 assists, and 5 steals, with Jack McMichael Jr. already tallying 14 points and 4 assists. LA outscored Anaheim 30-21 across the second half to cruise to a 27-point victory, while newly signed shooting guard Ronnie George made his Dynamics debut off the bench.',
      'LOS ANGELES DYNAMICS BOX SCORE:\n• Jack McMichael Jr. (POTG): 25 PTS, 1 REB, 5 AST (8-18 FG, 6-13 3PT, 20 MIN)\n• Mo Alexander: 15 PTS, 8 REB, 2 AST, 0 TO (7-8 FG, 1-1 3PT, 21 MIN)\n• R.J. Rush: 8 PTS, 2 REB, 4 AST, 1 STL (4-9 FG, 20 MIN)\n• Robert Riley: 5 PTS, 7 REB, 2 AST, 2 STL, 1 BLK (2-3 FG, 1-2 3PT, 18 MIN)\n• Bryant Humphries: 5 PTS, 2 REB, 1 AST, 1 BLK (2-3 FG, 1-1 3PT, 21 MIN)\n• Steven Booker: 3 PTS, 3 REB (1-1 FG, 17 MIN)\n• Uwe Kramer: 3 PTS, 1 REB, 1 AST, 1 STL (1-3 FG, 1-2 3PT, 13 MIN)\n• Reggie Forte: 2 PTS, 4 REB, 1 AST, 4 STL, 2 BLK (1-6 FG, 17 MIN)\n• Ronnie George (Dynamics Debut): 2 PTS, 2 AST (1-4 FG, 7 MIN)',
      'ANAHEIM ADMIRALS BOX SCORE:\n• Pete Dantley: 8 PTS, 3 REB, 1 STL, 2 BLK (2-5 FG, 25 MIN)\n• Tracy Howard: 7 PTS, 6 REB, 3 AST (2-6 FG, 25 MIN)\n• Kirk Tinsley: 6 PTS, 1 REB, 4 AST, 2 STL, 1 BLK (3-7 FG, 28 MIN)\n• Stephan Sirven: 6 PTS, 2 REB, 1 BLK (2-12 FG, 2-6 3PT, 23 MIN)\n• Jesse Wingate: 6 PTS, 6 REB, 1 AST, 1 STL, 1 BLK (3-4 FG, 25 MIN)\n• Michael Jones-Garcia: 4 PTS, 1 REB, 1 AST, 1 BLK (1-1 FG, 8 MIN)\n• Boyd Washburn: 2 PTS, 1 REB (1-2 FG, 8 MIN)\n• Steven Henderson Sr.: 2 PTS (1-3 FG, 10 MIN)\n• Eric Ferguson: 2 PTS, 1 REB (5 MIN)',
      'KEY SPLITS & STORYLINES:\n• Q1 Blitz: LA 25-13 (6/9 3PT, 10 Fast Break PTS, 0 TO vs ANA 2 TO)\n• Halftime Command: LA 40-22 (52% FG vs 43% FG, 16-12 REB, 13-5 AST, 5-1 STL)\n• Defensive Clamp: Reggie Forte racked up 4 steals and 2 blocks in 17 minutes as LA forced Anaheim’s Stephan Sirven into 2-of-12 shooting.'
    ],
    quotes: [
      {
        speaker: 'Jack McMichael Jr.',
        title: 'Guard • Los Angeles Dynamics (25 PTS, 6-13 3PT, 5 AST)',
        quote: 'Coming out 6-for-9 from three with zero turnovers in the first quarter broke the game open. Mo was automatic at 7-for-8 inside, and our defense completely took away their rhythm.'
      },
      {
        speaker: 'Pooh Splitter',
        title: 'Head Coach • Los Angeles Dynamics (7-2 Record)',
        quote: 'Holding a conference opponent to 43 points on their own floor says everything about our defensive buy-in right now. Reggie Forte’s energy off the bench was contagious and getting Ronnie George his first minutes with the group is huge.'
      }
    ],
    playerStats: [
      { player: 'Jack McMichael Jr.', team: 'Los Angeles Dynamics', stat: '25 PTS, 1 REB, 5 AST, 6-13 3PT (8-18 FG) • POTG' },
      { player: 'Mo Alexander', team: 'Los Angeles Dynamics', stat: '15 PTS, 8 REB, 2 AST, 0 TO (7-8 FG, 1-1 3PT)' },
      { player: 'R.J. Rush', team: 'Los Angeles Dynamics', stat: '8 PTS, 2 REB, 4 AST, 1 STL (4-9 FG)' },
      { player: 'Robert Riley', team: 'Los Angeles Dynamics', stat: '5 PTS, 7 REB, 2 AST, 2 STL, 1 BLK (2-3 FG)' },
      { player: 'Reggie Forte', team: 'Los Angeles Dynamics', stat: '2 PTS, 4 REB, 4 STL, 2 BLK (17 MIN)' },
      { player: 'Ronnie George', team: 'Los Angeles Dynamics', stat: '2 PTS, 2 AST (7 MIN • Dynamics Debut)' },
      { player: 'Pete Dantley', team: 'Anaheim Admirals', stat: '8 PTS, 3 REB, 1 STL, 2 BLK (2-5 FG)' },
      { player: 'Tracy Howard', team: 'Anaheim Admirals', stat: '7 PTS, 6 REB, 3 AST (2-6 FG)' },
      { player: 'Kirk Tinsley', team: 'Anaheim Admirals', stat: '6 PTS, 4 AST, 2 STL, 1 BLK (3-7 FG)' }
    ]
  },
  {
    id: 's4-g35-stallions-rally-past-mad-dogs-pognotti-21-reb-record',
    title: 'HISTORIC NIGHT: Adrian Pognotti Shatters CCH Rebounding Record with 21 Boards (26 PTS) as Stallions Rally Past Mad Dogs 53-46',
    subtitle: 'Adrian Pognotti dominates with 26 points (11-17 FG, 2-2 3PT) and an all-time league-record 21 rebounds, fueling a blistering 33-19 second half as Sacramento snaps its skid and hands Fresno its first Northern Cali loss.',
    date: 'Season 4 Recap • Nov 26',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • Northern California Beat',
    readTime: '5 min read',
    imageUrl: pognottiVsFresnoImg,
    imageCaption: 'Sacramento Stallions center Adrian Pognotti (#44) commands the interior against Fresno on his way to 26 points (11-17 FG, 2-2 3PT) and an all-time CCH single-game record 21 rebounds in Sacramento’s 53-46 comeback victory.',
    youtubeUrl: 'https://www.youtube.com/embed/tpFwKlWrOwg?si=Oi7F6ayJ1ubSkWy7',
    secondaryImage: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-20_58_58_24a13165.webp',
    secondaryImageCaption: 'Full Stallions Box Score: Adrian Pognotti (26 PTS, 21 REB, 11-17 FG, 2-2 3PT) alongside Gemini Jackson (11 PTS, 8 AST) and Isaac Livingston (10 PTS, 4-5 FG).',
    galleryImages: [
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-20_58_58_24a13165.webp',
        caption: 'Sacramento Stallions final box score featuring Adrian Pognotti’s historic 26-point, 21-rebound performance.',
        tag: 'All-Time Record 21 REB',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-20_55_06_dbdb0231.webp',
        caption: 'Player of the Game spotlight: Adrian Pognotti (#44) shoots 11-for-17 (2-2 3PT) with 21 boards in 27 minutes.',
        tag: 'POTG Spotlight',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-20_55_11_548c6482.webp',
        caption: 'Fresno Mad Dogs box score led by Luke Davidson (19 PTS, 8-13 FG, 3-4 3PT) while Lloyd Boomer was held to 1-11 FG.',
        tag: 'Mad Dogs Box Score',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-20_55_33_b7f1bc8c.webp',
        caption: '2nd Half Team Comparison: Sacramento erupted for 33-19 on 62% FG (15/24) and a 22-2 edge in points in the paint.',
        tag: '2nd Half Comeback',
      },
      {
        url: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_03-20_55_34_3b8abb14.webp',
        caption: 'Total Game Team Comparison: Stallions shot 51% FG, doubled Fresno in the paint (28-14), and owned the glass 38-25.',
        tag: 'Full Game Stats',
      },
    ],
    teams: {
      team1: 'Sacramento Stallions',
      team1Id: 'sacramento-stallions',
      score1: 53,
      team2: 'Fresno Mad Dogs',
      team2Id: 'fresno-mad-dogs',
      score2: 46,
    },
    quarterScores: [
      { period: 'Q1', team1: 16, team2: 13 },
      { period: 'Q2', team1: 4, team2: 14 },
      { period: 'Q3', team1: 19, team2: 11 },
      { period: 'Q4', team1: 14, team2: 8 },
    ],
    headlineQuote: 'Just five days after Cameron Barkley set the single-game rebounding record with 18 boards, Adrian Pognotti obliterated the mark with 21 rebounds and 26 points to power a stunning 33-19 second-half comeback.',
    contentParagraphs: [
      'Sacramento, CA – In a gritty Northern California clash at Golden 1 Arena, the defending champion Sacramento Stallions (2-6) earned their first home victory of Season 4 by rallying past the Fresno Mad Dogs (4-3) 53-46. The night belonged entirely to Stallions center Adrian Pognotti, who turned in one of the most dominant interior performances in CCH history—erupting for 26 points and an all-time single-game record 21 rebounds to shatter Cameron Barkley’s five-day-old mark of 18.',
      'HOW THE GAME WAS WON:\nAfter Sacramento led 16-13 through one quarter, Fresno clamped down in a wild second quarter, holding the Stallions to just 4 points (1-of-9 FG) to carry a 27-20 lead into halftime while forcing 10 first-half turnovers. Everything flipped after the break. Sacramento unleashed a dominant 33-19 second-half surge, shooting an unstoppable 62% from the field (15-of-24), throwing down 6 dunks, and annihilating Fresno 22-2 in points in the paint across the final two quarters. Meanwhile, Sacramento’s perimeter defense completely froze Mad Dogs star Lloyd Boomer (1-of-11 FG, 0-of-5 3PT) and Donnell Wingate (0-of-7 FG, 0-of-5 3PT), holding Fresno to just 31% shooting for the game.',
      'SACRAMENTO STALLIONS BOX SCORE:\n• Adrian Pognotti (POTG • ALL-TIME RECORD): 26 PTS, 21 REB (3 OR), 1 AST, 1 STL, 1 TO (11-17 FG, 2-2 3PT, 2-3 FT, 27 MIN)\n• Gemini Jackson: 11 PTS, 1 REB, 8 AST (5-7 FG, 1-2 3PT, 25 MIN)\n• Isaac Livingston: 10 PTS, 1 REB, 1 AST (4-5 FG, 2-3 FT, 15 MIN)\n• Frank Hackett: 4 PTS, 1 REB, 3 AST (2-3 FG, 15 MIN)\n• Jack Grady: 2 PTS, 1 REB (1-2 FG, 6 MIN)\n• George Madsen: 0 PTS, 6 REB (0-3 FG, 24 MIN)\n• Edgar Reynolds: 0 PTS, 1 REB, 5 AST, 1 BLK (0-3 FG, 26 MIN)\n• Leo Bass: 0 PTS, 2 REB (5 MIN)  •  Zac Dawson: 0 PTS, 2 REB, 1 AST, 1 STL (6 MIN)  •  Randall Dunleavy Sr.: 0 PTS, 1 STL (9 MIN)  •  Walter Yorke: 0 PTS (2 MIN)',
      'FRESNO MAD DOGS BOX SCORE:\n• Luke Davidson: 19 PTS, 2 REB, 1 AST, 1 STL, 0 TO (8-13 FG, 3-4 3PT, 23 MIN)\n• Carson Graham: 8 PTS, 3 REB, 1 AST, 1 STL (3-5 FG, 16 MIN)\n• Lloyd Boomer: 7 PTS, 2 REB, 1 STL, 0 TO (1-11 FG, 0-5 3PT, 27 MIN)\n• Geraldo Jones: 4 PTS, 5 REB, 1 AST, 1 STL, 4 BLK (1-5 FG, 23 MIN)\n• Donnell Wingate: 2 PTS, 3 REB, 2 AST, 1 STL (0-7 FG, 0-5 3PT, 24 MIN)\n• Kaya Izzet: 2 PTS, 2 REB, 1 AST, 3 STL (0-2 FG, 24 MIN)\n• Chuck Sloan: 2 PTS (1-1 FG, 7 MIN)  •  Louis Lucas: 2 PTS, 3 REB, 1 STL (1-1 FG, 7 MIN)  •  Charlie Simms: 0 PTS, 1 REB, 2 AST (10 MIN)',
      'TEAM STATISTICS:\n• Field Goals: SAC 23/45 (51%) | FRE 15/48 (31%)\n• 3-Pointers: SAC 3/10 (30%) | FRE 3/16 (19%)\n• Free Throws: SAC 4/6 (67%) | FRE 13/18 (72%)\n• Points in the Paint: SAC 28 | FRE 14 (22-2 SAC in 2nd Half)\n• Fast Break: SAC 7 | FRE 9  •  Bench: SAC 12 | FRE 12  •  Dunks: SAC 7 | FRE 4\n• Rebounds: SAC 38 (33 DREB, 5 OREB) | FRE 25 (19 DREB, 6 OREB)\n• Assists: SAC 19 | FRE 9  •  Steals: SAC 3 | FRE 10  •  Blocks: SAC 1 | FRE 4\n• Turnovers (Pts Off): SAC 14 (5) | FRE 5 (14)  •  Biggest Lead: SAC 9 | FRE 9'
    ],
    quotes: [
      {
        speaker: 'Adrian Pognotti',
        title: 'Center • Sacramento Stallions (26 PTS, All-Time Record 21 REB)',
        quote: 'After scoring four points in the second quarter, we challenged each other in the locker room to own the glass and attack the rim. Twenty-one rebounds is a team effort—Gemini kept feeding me in my spots and our defense locked down their guards all second half.'
      },
      {
        speaker: 'Benjamin Nelson',
        title: 'Head Coach • Sacramento Stallions (First Home Win of Season 4)',
        quote: 'That second half is championship Stallions basketball. Outscoring a tough Fresno team 22-2 in the paint after halftime while Adrian pulls down a league-record 21 rebounds is the spark we needed.'
      }
    ],
    playerStats: [
      { player: 'Adrian Pognotti', team: 'Sacramento Stallions', stat: '26 PTS, 21 REB (ALL-TIME CCH RECORD), 11-17 FG, 2-2 3PT • POTG' },
      { player: 'Gemini Jackson', team: 'Sacramento Stallions', stat: '11 PTS, 8 AST, 1 REB (5-7 FG, 1-2 3PT)' },
      { player: 'Isaac Livingston', team: 'Sacramento Stallions', stat: '10 PTS, 1 REB, 1 AST (4-5 FG, 2-3 FT)' },
      { player: 'Luke Davidson', team: 'Fresno Mad Dogs', stat: '19 PTS, 2 REB, 1 AST, 1 STL (8-13 FG, 3-4 3PT)' },
      { player: 'Carson Graham', team: 'Fresno Mad Dogs', stat: '8 PTS, 3 REB, 1 AST, 1 STL (3-5 FG)' },
      { player: 'Geraldo Jones', team: 'Fresno Mad Dogs', stat: '4 PTS, 5 REB, 4 BLK, 1 STL (1-5 FG)' },
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '7 PTS, 2 REB, 1 STL (1-11 FG, 0-5 3PT)' }
    ]
  },
  {
    id: 's4-g32-renegades-steamroll-knights-reece',
    title: 'Renegades Stay Perfect at 7-0, Steamroll Knights 76-51 Behind Alonzo Reece’s 21 Points',
    subtitle: 'Alonzo Reece leads all scorers with 21 points (4-6 3PT) as the Oakland Renegades put on a passing clinic with 26 assists to overwhelm the winless San Francisco Knights.',
    date: 'Season 4 Recap • Nov 22',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • Northern California Beat',
    readTime: '4 min read',
    imageUrl: oaklandVsSfNov22Img,
    imageCaption: 'Oakland Renegades guard Alonzo Reece (#22) orchestrates the offense on his way to a game-high 21 points (4-6 3PT) in the Renegades’ dominant 76-51 road victory over the San Francisco Knights to improve to 7-0.',
    youtubeUrl: 'https://www.youtube.com/embed/6XsM3vQ8sjU?si=js5WgQDu_gL65ZRq',
    teams: {
      team1: 'Oakland Renegades',
      team1Id: 'oakland-renegades',
      score1: 76,
      team2: 'San Francisco Knights',
      team2Id: 'san-francisco-knights',
      score2: 51,
    },
    quarterScores: [
      { period: 'Q1', team1: 18, team2: 12 },
      { period: 'Q2', team1: 19, team2: 13 },
      { period: 'Q3', team1: 15, team2: 14 },
      { period: 'Q4', team1: 24, team2: 12 },
    ],
    headlineQuote: 'The Oakland Renegades controlled the contest from the opening tip, putting the game completely out of reach in a 24-12 fourth quarter behind Alonzo Reece’s 21 points and 26 team assists.',
    contentParagraphs: [
      'San Francisco, CA – The Oakland Renegades (7-0) continue to look like the team to beat in Season 4, steamrolling the winless San Francisco Knights (0-8) 76-51 on the road. Oakland controlled the game from the opening tip and never trailed, leading by as many as 27 points.',
      'HOW THE GAME WAS WON:\nThe Renegades’ offense was operating at peak efficiency, shooting 51% from the field and 40% from three-point range. While the first half was competitive (Oakland led 37-25 at the break), the Renegades put the game away in the third quarter, outscoring the Knights 15-14, before blowing the doors open in the fourth with a 24-12 run. Oakland\'s defense stifled San Francisco all night, holding them to 35% shooting, and the Renegades dominated the paint (34-18) and the fast break (17-10).',
      'KEY PERFORMERS:\n• Alonzo Reece (OAK): Game-high 21 points on efficient 8-of-12 shooting (4-6 3PT).\n• Joshua Bowen (OAK): Massive double-double with 15 points and 14 rebounds (7-8 FG).\n• Jamar Dean (OAK): Solid all-around game with 8 points, 8 assists, and 3 steals.\n• Shaun Perry (OAK): 6 points, 7 rebounds, 3 steals, 1 block in 12 minutes off the bench.\n• Erik Higgins (SF): Lone bright spot for Knights with 15 points, 5 rebounds, and 2 blocks.\n• Ed Burks (SF): Added 10 points, 6 rebounds, and 3 assists.',
      'TEAM STATISTICS:\n• Field Goals: OAK 31/61 (51%) | SF 17/48 (35%)\n• 3-Pointers: OAK 10/25 (40%) | SF 5/18 (28%)\n• Free Throws: OAK 4/6 (67%) | SF 12/17 (71%)\n• Points in the Paint: OAK 34 | SF 18\n• Fast Break Points: OAK 17 | SF 10\n• Rebounds: OAK 40 | SF 30\n• Assists: OAK 26 | SF 15\n• Turnovers: OAK 6 | SF 11\n• Biggest Lead: OAK 27 | SF 0'
    ],
    quotes: [
      {
        speaker: 'Alonzo Reece',
        title: 'Guard • Oakland Renegades (Game-High 21 PTS)',
        quote: 'Moving the ball is what our offense is built on. When we rack up 26 assists and get stops on the defensive end, everyone gets involved. Sitting at 7-0 is great, but we have to keep raising our standard.'
      },
      {
        speaker: 'Carson Goodwin',
        title: 'Head Coach • Oakland Renegades (7-0 Record)',
        quote: 'That fourth quarter was our best defensive stretch of the night. Holding them to 12 points while sharing the ball for 26 assists shows incredible maturity from this group.'
      }
    ],
    playerStats: [
      { player: 'Alonzo Reece', team: 'Oakland Renegades', stat: '21 PTS, 4 AST, 8-12 FG, 4-6 3PT' },
      { player: 'Joshua Bowen', team: 'Oakland Renegades', stat: '15 PTS, 14 REB, 2 AST, 7-8 FG' },
      { player: 'Jamar Dean', team: 'Oakland Renegades', stat: '8 PTS, 2 REB, 8 AST, 3 STL' },
      { player: 'Shaun Perry', team: 'Oakland Renegades', stat: '6 PTS, 7 REB, 3 STL, 1 BLK' },
      { player: 'Erik Higgins', team: 'San Francisco Knights', stat: '15 PTS, 5 REB, 2 BLK, 5-10 FG, 5-5 FT' },
      { player: 'Ed Burks', team: 'San Francisco Knights', stat: '10 PTS, 6 REB, 3 AST, 3-8 FG' }
    ]
  },
  {
    id: 's4-g33-dynamics-rout-stallions-mcmichael',
    title: 'Jack McMichael Jr. Erupts for 29 Points as Dynamics Rout Stallions 66-44',
    subtitle: 'Jack McMichael Jr. drops a masterclass with 29 points (7-9 3PT) and Mo Alexander records a 14-point, 15-rebound double-double as the Los Angeles Dynamics improve to 6-2.',
    date: 'Season 4 Recap • Nov 22',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • Southern California Beat',
    readTime: '4 min read',
    imageUrl: laVsSacNov22Img,
    imageCaption: 'Los Angeles Dynamics star guard Jack McMichael Jr. (#14) fires from downtown during his blistering 29-point performance (7-9 3PT) in the Dynamics’ dominant 66-44 victory over the Sacramento Stallions.',
    youtubeUrl: 'https://www.youtube.com/embed/RHWbArNkbvg?si=nn35NoH_4DP_ytSS',
    teams: {
      team1: 'Los Angeles Dynamics',
      team1Id: 'los-angeles-dynamics',
      score1: 66,
      team2: 'Sacramento Stallions',
      team2Id: 'sacramento-stallions',
      score2: 44,
    },
    quarterScores: [
      { period: 'Q1', team1: 15, team2: 10 },
      { period: 'Q2', team1: 18, team2: 11 },
      { period: 'Q3', team1: 19, team2: 12 },
      { period: 'Q4', team1: 14, team2: 11 },
    ],
    headlineQuote: 'Jack McMichael Jr. put on a shooting masterclass with 29 points and 7-of-9 shooting from three-point range, while Mo Alexander anchored the paint with 14 points and 15 rebounds in a 66-44 rout of Sacramento.',
    contentParagraphs: [
      'Los Angeles, CA – The Los Angeles Dynamics (6-2) secured a massive home victory, dismantling the Sacramento Stallions (1-6) 66-44 behind an otherworldly individual performance.',
      'HOW THE GAME WAS WON:\nThe story of this game was the sheer inefficiency of opposition offense. The Stallions shot a woeful 25% from the field and an abysmal 10% (2-of-20) from beyond the arc. Meanwhile, the Dynamics caught fire, shooting 50% overall and a blistering 56% from three-point range. The Dynamics pulled away in the second and third quarters, eventually building a 22-point lead.',
      'KEY PERFORMERS:\n• Jack McMichael Jr. (LA): Put on an absolute masterclass. McMichael Jr. dropped a game-high 29 points on 10-of-16 shooting, including a scorching 7-of-9 from three-point range.\n• Mo Alexander (LA): Dominated the glass with a massive 14-point, 15-rebound double-double, adding 5 assists, 3 steals, and 2 blocks.\n• Adrian Pognotti (SAC): The only Stallion who could get anything going, finishing with 14 points, 7 rebounds, 4 steals, and a block.',
      'TEAM STATISTICS:\n• Points: SAC 44 | LA 66\n• Field Goals: SAC 14/56 (25%) | LA 25/50 (50%)\n• 3-Pointers: SAC 2/20 (10%) | LA 9/16 (56%)\n• Free Throws: SAC 14/19 (74%) | LA 7/8 (88%)\n• Points in the Paint: SAC 20 | LA 28\n• Rebounds: SAC 32 | LA 41\n• Assists: SAC 9 | LA 18\n• Turnovers: SAC 7 | LA 17'
    ],
    quotes: [
      {
        speaker: 'Jack McMichael Jr.',
        title: 'Guard • Los Angeles Dynamics (Game-High 29 PTS, 7-9 3PT)',
        quote: 'My teammates found me in rhythm all night. When Mo is controlling the glass like that and giving us second-chance opportunities, it opens up everything on the perimeter.'
      },
      {
        speaker: 'Pooh Splitter',
        title: 'Head Coach • Los Angeles Dynamics (6-2 Record)',
        quote: 'That was our most complete defensive performance of the season. Holding a team like Sacramento to 25 percent shooting and 2-of-20 from deep takes incredible discipline.'
      }
    ],
    playerStats: [
      { player: 'Jack McMichael Jr.', team: 'Los Angeles Dynamics', stat: '29 PTS, 4 REB, 7-9 3PT (10-16 FG) • Player of the Game' },
      { player: 'Mo Alexander', team: 'Los Angeles Dynamics', stat: '14 PTS, 15 REB, 5 AST, 3 STL, 2 BLK (7-9 FG)' },
      { player: 'Adrian Pognotti', team: 'Sacramento Stallions', stat: '14 PTS, 7 REB, 4 STL, 1 BLK (5-11 FG)' },
      { player: 'Edgar Reynolds', team: 'Sacramento Stallions', stat: '11 PTS, 3 REB, 1 STL (4-11 FG)' }
    ]
  },
  {
    id: 's4-g31-enterprise-cruise-past-vipers-daugherty-barkley-record',
    title: 'Daugherty and Barkley Dominate as Enterprise Cruise Past Vipers, 69-56',
    subtitle: 'Carlton Daugherty erupts for a game-high 28 points while center Cameron Barkley shatters the all-time CCH single-game rebounding record with 18 boards (12 PTS, 6-6 FG, 5 AST, 2 BLK) as Golden State improves to 3-1.',
    date: 'Season 4 Recap • Nov 21',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • Long Beach Beat',
    readTime: '4 min read',
    imageUrl: gsVsLbNov21Img,
    imageCaption: 'Golden State Enterprise center Cameron Barkley (#43) rises high above the rim at Long Beach Arena during his historic 12-point, league-record 18-rebound double-double in the Enterprise’s 69-56 victory over the Vipers.',
    youtubeUrl: 'https://www.youtube.com/embed/Oj0JLaFJIBw?si=OuDV3NrsAWiIrQPj',
    teams: {
      team1: 'Golden State Enterprise',
      team1Id: 'golden-state-enterprise',
      score1: 69,
      team2: 'Long Beach Vipers',
      team2Id: 'long-beach-vipers',
      score2: 56,
    },
    quarterScores: [
      { period: 'Q1', team1: 17, team2: 7 },
      { period: 'Q2', team1: 14, team2: 18 },
      { period: 'Q3', team1: 23, team2: 15 },
      { period: 'Q4', team1: 15, team2: 16 },
    ],
    headlineQuote: 'While Carlton Daugherty powered the offense with a game-high 28 points, center Cameron Barkley made league history with 12 points (6-6 FG) and a league-record 18 rebounds, shattering Dorell Kabal’s Season 1 mark of 15.',
    contentParagraphs: [
      'Long Beach, CA – The Golden State Enterprise (3-1) made a statement on the road, defeating the Long Beach Vipers (0-3) 69-56 behind a massive scoring night from Carlton Daugherty and a historic rebounding performance from Cameron Barkley.',
      'HOW THE GAME WAS WON:\nThe Enterprise came out of the gates on fire, completely stifling the Vipers\' offense in the first quarter. Golden State jumped out to a commanding 17-7 lead after the first 12 minutes and never looked back. While Long Beach\'s bench kept them within striking distance in the second quarter, the Enterprise put the game out of reach with a dominant 23-point third quarter, extending their lead to as many as 17 points.',
      'PLAYER OF THE GAME: CARLTON DAUGHERTY\nDaugherty was the engine for the Enterprise offense, pouring in a game-high 28 points on 10-of-21 shooting from the field. He was aggressive getting to the rim and the free-throw line, knocking down 5-of-6 from the charity stripe, while also adding 3 steals on the defensive end.',
      'HISTORIC NIGHT ON THE GLASS:\nWhile Daugherty handled the scoring, center Cameron Barkley made league history. Barkley recorded a massive double-double with 12 points and a league-record 18 rebounds. He shot a perfect 6-of-6 from the field and added 5 assists and 2 blocks.\n\nBarkley\'s 18 boards shatter the previous CCH single-game league record of 15, which was set by Dorell Kabal of the Sacramento Stallions against San Jose back on November 5th in Season 1.',
      'VIPERS STRUGGLE TO FIND RHYTHM:\nThe Vipers were led by Rickey Dunleavy, who provided a spark off the bench with 14 points (6-of-9 FG, 2-of-4 3PT). Ronald Brady also chipped in 11 points in just 14 minutes of play. Long Beach\'s bench actually outscored the Enterprise bench 23-6, but it wasn\'t enough to overcome the starters\' deficit. Star player Maxwell Mayo had a nightmare outing, scoring just 1 point on 0-of-9 shooting from the field.',
      'TEAM STATISTICS BREAKDOWN:\n• Field Goal Percentage: Enterprise shot a highly efficient 51% (26/51) compared to the Vipers\' 41% (23/56).\n• Points in the Paint: Enterprise dominated inside, outscoring Long Beach 38-22.\n• Free Throws: The Enterprise capitalized at the line, hitting 13-of-15 (87%), while the Vipers struggled at 3-of-6 (50%).\n• Rebounding: Golden State controlled the glass, pulling down 35 total rebounds (28 defensive) to Long Beach\'s 28.',
      'AROUND THE LEAGUE: TRANSACTIONS & NOTES:\n• Renegades Bolster Frontcourt: The Oakland Renegades have signed Center Shaun Perry (6\'11", Connors State College) to a 1-year, $1.45M contract.\n• Enterprise Transactions: The Enterprise have waived C Damian Brady and signed SF Tommy Clayton to a 1-year deal.\n• Injury Report: Golden State\'s Ralph Gilyard is listed as doubtful with a sore back (a few days).'
    ],
    quotes: [
      {
        speaker: 'Cameron Barkley',
        title: 'Center • Golden State Enterprise (New CCH Single-Game Record: 18 Rebounds)',
        quote: 'Breaking a record held by a legend like Dorell Kabal is a huge honor. My mindset tonight was simple: own the paint, clean every defensive board, and trigger our break for Carlton and the wings. Shooting 6-of-6 and grabbing 18 rebounds in a road win feels incredible.'
      },
      {
        speaker: 'Carlton Daugherty',
        title: 'Small Forward • Golden State Enterprise (Player of the Game • 28 PTS, 3 STL)',
        quote: 'When Cam is controlling the glass like that and dishing out 5 assists from the post, it makes the game so much easier for everyone on the perimeter. Jumping out 17-7 in the first quarter set the tone for the entire night.'
      },
      {
        speaker: 'Wyatt Zimmerman',
        title: 'Head Coach • Golden State Enterprise (3-1 Record)',
        quote: 'To shoot 51 percent on the road, outscore them 38-22 in the paint, and witness Cameron shatter the all-time rebounding record with 18 boards shows what this group is capable of when we play connected basketball.'
      }
    ],
    playerStats: [
      { player: 'Carlton Daugherty', team: 'Golden State Enterprise', stat: '28 PTS, 3 STL (10-21 FG, 5-6 FT) • Player of the Game' },
      { player: 'Cameron Barkley', team: 'Golden State Enterprise', stat: '12 PTS, 18 REB (NEW CCH RECORD), 5 AST, 2 BLK (6-6 FG, 100%)' },
      { player: 'Rickey Dunleavy', team: 'Long Beach Vipers', stat: '14 PTS off the bench (6-9 FG, 2-4 3PT)' },
      { player: 'Ronald Brady', team: 'Long Beach Vipers', stat: '11 PTS in 14 MIN' },
      { player: 'Maxwell Mayo', team: 'Long Beach Vipers', stat: '1 PT (0-9 FG)' },
      { player: 'Field Goal %', team: 'Team Comparison', stat: 'Enterprise 51% (26/51) • Vipers 41% (23/56)' },
      { player: 'Points in Paint', team: 'Team Comparison', stat: 'Enterprise 38 • Vipers 22 (+16 GSE)' },
      { player: 'Free Throws', team: 'Team Comparison', stat: 'Enterprise 13/15 (87%) • Vipers 3/6 (50%)' },
      { player: 'Total Rebounds', team: 'Team Comparison', stat: 'Enterprise 35 (28 DR / 7 OR) • Vipers 28' },
      { player: 'Bench Points', team: 'Team Comparison', stat: 'Vipers 23 • Enterprise 6 (+17 LB)' },
      { player: 'Biggest Lead', team: 'Team Comparison', stat: 'Enterprise 17 (17-7 Q1 & 23-PT Q3 surge)' }
    ]
  },
  {
    id: 's4-strykers-unbeaten-leaders-roster-update',
    title: 'Season 4 Update: Strykers Remain Unbeaten, League Leaders Emerge, and Roster Shakeups',
    subtitle: 'The race for the Cali Championship Hoops (CCH) title is heating up as teams approach the quarter-mark of Season 4. The San Diego Strykers continue to dominate the standings, while front offices across the league are making strategic roster moves to bolster their depth.',
    date: 'Season 4 Update • Nov 19',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH League Media Desk • State of the League',
    readTime: '4 min read',
    imageUrl: sdsVsCalNov19Img,
    imageCaption: 'San Diego Strykers battle the California Reds in a marquee Nov 19 matchup. San Diego locked down the perimeter to hand California a 65-52 defeat and remain undefeated at 6-0.',
    youtubeUrl: 'https://www.youtube.com/embed/vrU2u0OIIVk?si=CIOzrVVNHG-v4g4c',
    teams: {
      team1: 'San Diego Strykers',
      team1Id: 'san-diego-strykers',
      score1: 65,
      team2: 'California Reds',
      team2Id: 'california-reds',
      score2: 52,
    },
    quarterScores: [
      { period: 'Q1', team1: 19, team2: 14 },
      { period: 'Q2', team1: 11, team2: 15 },
      { period: 'Q3', team1: 18, team2: 12 },
      { period: 'Q4', team1: 17, team2: 11 },
    ],
    headlineQuote: 'The race for the Cali Championship Hoops (CCH) title is heating up as teams approach the quarter-mark of Season 4. The San Diego Strykers continue to dominate the standings, while front offices across the league are making strategic roster moves to bolster their depth.',
    contentParagraphs: [
      'The race for the Cali Championship Hoops (CCH) title is heating up as teams approach the quarter-mark of Season 4. The San Diego Strykers continue to dominate the standings, while front offices across the league are making strategic roster moves to bolster their depth.',
      'GAME RECAP: SAN DIEGO STRYKERS VS. CALIFORNIA REDS (NOV 19):\nFinal Score: San Diego Strykers 65, California Reds 52\n\nThe San Diego Strykers (6-0) continued their perfect start to the season, handing the California Reds (5-5) a 65-52 defeat. Despite a valiant effort from the Reds\' second unit, the Strykers\' balanced offensive attack and stifling perimeter defense proved decisive.\n\nKey Stats & Storylines:\n• The Difference: The Strykers\' defense completely locked down the three-point line, holding the Reds to a dismal 1-of-11 (9%) from beyond the arc, compared to San Diego\'s 6-of-21 (29%).\n• Balanced Strykers Attack: DeAnte Gray paced the Strykers with 16 points (7-12 FG), 6 rebounds, and 3 assists. Reigning MVP A.J. Hinton stuffed the stat sheet with 13 points, 7 rebounds, 3 assists, 3 steals, and 1 block. Ray Gamble commanded the floor with 12 points, 5 rebounds, 3 assists, and 3 blocks, while C. Marshall added 11 points on 5-of-8 shooting.\n• Reds\' Bench Shines: California\'s second unit kept them within striking distance, outscoring the Strykers\' bench 22-11. J. Gordon erupted for a game-high 19 points off the bench in just 13 minutes on 7-of-13 shooting. Star center Andor Marai posted 15 points, 7 rebounds, and 2 blocks in 28 minutes.\n• Halftime Battle: San Diego jumped out to a 19-14 lead after Q1, but the Reds took the second quarter 15-11 to trim San Diego\'s lead to 30-29 at the break.',
      'TOTAL TEAM STATS & QUARTER BREAKDOWN:\nTotal Team Stats:\n• Final Score: San Diego Strykers 65, California Reds 52\n• Field Goals: Strykers 24/58 (41%), Reds 20/54 (37%)\n• 3-Pointers: Strykers 6/21 (29%), Reds 1/11 (9%)\n• Free Throws: Strykers 11/15 (73%), Reds 11/15 (73%)\n• Fast Break Points: Strykers 10, Reds 10\n• Points in the Paint: Reds 30, Strykers 26 (+4 Reds)\n• Second Chance Points: Strykers 6, Reds 6\n• Bench Points: Reds 22, Strykers 11 (+11 Reds)\n• Assists: Strykers 15, Reds 11 (+4 SDS)\n• Offensive Rebounds: Strykers 9, Reds 9\n• Defensive Rebounds: Strykers 30, Reds 29 (Total: Strykers 39, Reds 38)\n• Steals: Strykers 8, Reds 6\n• Blocks: Strykers 6, Reds 6\n• Turnovers (Points Off): Strykers 7 (8 pts), Reds 10 (4 pts)\n• Dunks: Strykers 7, Reds 6\n• Team Fouls: Strykers 9, Reds 9\n• Biggest Lead: Strykers 14, Reds 6\n• Time of Possession: Reds 17:00, Strykers 14:59\n\nQuarter & Half Breakdowns:\n• 1st Quarter: SDS 19 | CAL 14 (FG: SDS 7/18 39% | CAL 6/16 38%; 3PT: SDS 2/8 25% | CAL 0/2 0%; Paint: SDS 8 | CAL 10)\n• 2nd Quarter: CAL 15 | SDS 11 (FG: CAL 5/11 45% | SDS 5/13 38%; 3PT: SDS 1/4 25% | CAL 0/1 0%; Paint: SDS 6 | CAL 6)\n• 1st Half Totals: SDS 30 | CAL 29 (FG: SDS 12/31 39% | CAL 11/27 41%; 3PT: SDS 3/12 25% | CAL 0/3 0%; Paint: SDS 14 | CAL 16)\n• 2nd Half Totals: SDS 35 | CAL 23 (FG: SDS 12/27 44% | CAL 9/27 33%; 3PT: SDS 3/9 33% | CAL 1/8 12%; Paint: SDS 12 | CAL 14)',
      'LEAGUE STANDINGS UPDATE (TOP TIER & BOTTOM TIER):\n\nTop Contenders:\n1. San Diego Strykers (SDS): 6-0 | Power Rank: 1st | Won 6\n2. Oakland Renegades (OAK): 5-0 | Power Rank: 2nd | Won 5\n3. Fresno Mad Dogs (FRE): 4-2 | Power Rank: 3rd\n4. Los Angeles Dynamics (LA): 3-2 | Power Rank: 4th | Won 2\n5. Golden State Enterprise (GS): 2-1 | Power Rank: 5th\n\nHunting for a Spot:\n6. California Reds (CAL): 5-5\n7. San Diego Sabrewolves (SD): 2-3\n8. San Jose Tigersharks (SJ): 1-3 (Won 1)\n9. Sacramento Stallions (SAC): 1-3 (Won 1)\n10. Anaheim Admirals (ANA): 1-3\n11. Long Beach Vipers (LB): 0-2\n\nStruggling:\n12. San Francisco Knights (SF): 0-6 | Power Rank: 12th | Lost 6',
      'LEAGUE LEADERS (PER GAME):\n\nScoring & Efficiency:\n• Points: Jamar Dean (OAK) – 23.6 PPG\n• Field Goals Made: Andor Marai (CAL) – 9.5 FGM\n• Field Goal Percentage: Andre Creek (SD) – .806 (min. 4 GP)\n\nShooting:\n• 3-Pointers Made: Carlton Daugherty (GS) – 5.0 3PM\n• 3-Point Percentage: DeAnte Gray (SDS) – .733\n• Free Throws Made & Attempted: R.J. Rush (LA) – 7.4 FTM / 7.4 FTA (100%)\n\nPlaymaking & Defense:\n• Assists: Malique Pierce (SJ) – 5.5 APG\n• Rebounds: J.C. McMillan (LB) – 11.0 RPG\n• Steals: A.J. Hinton (SDS) – 2.8 SPG\n• Blocks: Andre Creek (SD) – 1.8 BPG\n\nMinutes & Misc:\n• Minutes Played: Kirk Tinsley (ANA) – 27.7 MPG\n• Turnovers: Gemini Jackson (SAC) – 3.8 TPG\n• Fouls: Grok Wilkens (LB) – 3.0 FPG',
      'TRANSACTION WIRE: WAIVERS & SIGNINGS:\n\nWaived Players:\n• Lowell Felder (C, 69 OVR) – Waived by the San Diego Strykers. (Fan sentiment on social media was notably harsh regarding his departure).\n• Damian Brady (C, 69 OVR) – Waived by Golden State Enterprise.\n\nNew Signings:\n• Franklin Winston (PF/C) – Signed by the San Jose Tigersharks (6\'8", 241 lbs | 84 OVR | 1yr / $2.34M deal)\n• Ben Best (SG) – Signed by the San Diego Strykers (6\'3", 204 lbs | 80 OVR | 1yr / $1.45M deal)\n• Kurt Hood (PF) – Signed by the San Diego Sabrewolves (6\'10", 238 lbs | 79 OVR | 1yr / $1.45M deal)\n• Alvin Neal (SG) – Signed by the San Jose Tigersharks (6\'0", 208 lbs | 75 OVR | 1yr / $1.45M deal)\n• Tommy Clayton (SF) – Signed by Golden State Enterprise (6\'9", 230 lbs | 82 OVR | 1yr / $1.45M deal)\n\nCheck back for the next set of game results and league updates as the race for the Top 8 playoff seeds continues.'
    ],
    quotes: [
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers (6-0 Record • Power Rank: 1st)',
        quote: 'Holding an explosive offensive team like the Reds to 1-of-11 from beyond the arc takes supreme focus for all 48 minutes. We challenged our perimeter group at halftime when it was 30-29, and they responded with one of our best defensive halves of the season.'
      },
      {
        speaker: 'A.J. Hinton',
        title: 'Shooting Guard • San Diego Strykers (Reigning MVP • League Leader in Steals)',
        quote: 'We knew they\'d throw punches at us on their home floor. J. Gordon came out firing for their second unit, but our team defense locked in during the second half. Being 6-0 is a great foundation, but we know every team is hunting us.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds (5-5 Record • Power Rank: 6th)',
        quote: 'You can\'t shoot 9 percent from three-point territory and expect to take down the best team in the league. J. Gordon gave us unbelievable spark off the bench with 19 points and Marai battled all night, but our perimeter dry spell in the second half decided it.'
      }
    ],
    playerStats: [
      { player: 'D. Gray', team: 'San Diego Strykers', stat: '16 PTS, 6 REB, 3 AST, 1 STL, 1 BLK, 4 TO (7-12 FG, 24 MIN)' },
      { player: 'A.J. Hinton', team: 'San Diego Strykers', stat: '13 PTS, 7 REB, 3 AST, 3 STL, 1 BLK, 2 TO (5-12 FG, 22 MIN)' },
      { player: 'R. Gamble', team: 'San Diego Strykers', stat: '12 PTS, 5 REB, 3 AST, 1 STL, 3 BLK, 1 TO (5-12 FG, 23 MIN)' },
      { player: 'C. Marshall', team: 'San Diego Strykers', stat: '11 PTS, 1 STL, 1 BLK, 0 TO (5-8 FG, 18 MIN)' },
      { player: 'M. Novak', team: 'San Diego Strykers', stat: '4 PTS, 5 REB, 1 STL, 0 TO (0-0 FG, 9 MIN)' },
      { player: 'J. Grantham', team: 'San Diego Strykers', stat: '3 PTS, 3 REB, 1 AST, 0 TO (0-2 FG, 17 MIN)' },
      { player: 'J. Galloway', team: 'San Diego Strykers', stat: '2 PTS, 7 REB, 2 AST, 1 STL, 0 TO (0-5 FG, 25 MIN)' },
      { player: 'R. Hammonds', team: 'San Diego Strykers', stat: '2 PTS, 1 AST, 0 TO (1-4 FG, 13 MIN)' },
      { player: 'N. Webber', team: 'San Diego Strykers', stat: '2 PTS, 0 TO (1-1 FG, 4 MIN)' },
      { player: 'J. Gordon', team: 'California Reds', stat: '19 PTS, 3 REB, 0 TO (7-13 FG, 13 MIN) • Game-High Scorer off bench' },
      { player: 'A. Marai', team: 'California Reds', stat: '15 PTS, 7 REB, 1 AST, 2 BLK, 3 TO (6-12 FG, 28 MIN)' },
      { player: 'K. Robinson', team: 'California Reds', stat: '8 PTS, 2 REB, 1 AST, 2 STL, 1 TO (3-13 FG, 23 MIN)' },
      { player: 'S. Roberts', team: 'California Reds', stat: '5 PTS, 2 REB, 1 AST, 2 STL, 2 TO (2-8 FG, 23 MIN)' },
      { player: 'D. Pittman', team: 'California Reds', stat: '3 PTS, 1 REB, 1 BLK, 0 TO (1-4 FG, 10 MIN)' },
      { player: 'D. Rodman', team: 'California Reds', stat: '2 PTS, 8 REB, 3 AST, 1 STL, 2 BLK, 0 TO (1-2 FG, 22 MIN)' },
      { player: 'M. Holman', team: 'California Reds', stat: '0 PTS, 6 REB, 2 AST, 1 STL, 2 TO (0-0 FG, 24 MIN)' },
      { player: 'D. Irving', team: 'California Reds', stat: '0 PTS, 2 REB, 1 AST, 1 BLK, 2 TO (0-2 FG, 12 MIN)' },
      { player: 'R. Pierce', team: 'California Reds', stat: '0 PTS, 1 REB, 0 TO (0-0 FG, 4 MIN)' },
      { player: 'San Diego Strykers (Team Total)', team: 'San Diego Strykers', stat: '65 PTS, 39 REB (9 OR/30 DR), 15 AST, 8 STL, 6 BLK, 7 TO, 24-58 FG (41%), 6-21 3PT (29%), 11-15 FT (73%)' },
      { player: 'California Reds (Team Total)', team: 'California Reds', stat: '52 PTS, 38 REB (9 OR/29 DR), 11 AST, 6 STL, 6 BLK, 10 TO, 20-54 FG (37%), 1-11 3PT (9%), 11-15 FT (73%), 22 Bench PTS' },
      { player: '3-Point Shooting', team: 'Team Comparison', stat: 'Strykers 6/21 (29%) • Reds 1/11 (9%)' },
      { player: 'Field Goal %', team: 'Team Comparison', stat: 'Strykers 41% (24/58) • Reds 37% (20/54)' },
      { player: 'Free Throws', team: 'Team Comparison', stat: 'Strykers 11/15 (73%) • Reds 11/15 (73%)' },
      { player: 'Fast Break Points', team: 'Team Comparison', stat: 'Strykers 10 • Reds 10' },
      { player: 'Points in Paint', team: 'Team Comparison', stat: 'Reds 30 • Strykers 26 (+4 Reds)' },
      { player: 'Second Chance Points', team: 'Team Comparison', stat: 'Strykers 6 • Reds 6' },
      { player: 'Bench Points', team: 'Team Comparison', stat: 'Reds 22 • Strykers 11 (+11 Reds)' },
      { player: 'Assists', team: 'Team Comparison', stat: 'Strykers 15 • Reds 11 (+4 SDS)' },
      { player: 'Rebounds', team: 'Team Comparison', stat: 'Strykers 39 (9 OR/30 DR) • Reds 38 (9 OR/29 DR)' },
      { player: 'Steals / Blocks', team: 'Team Comparison', stat: 'Strykers 8/6 • Reds 6/6' },
      { player: 'Turnovers (Points Off)', team: 'Team Comparison', stat: 'Strykers 7 (8 pts) • Reds 10 (4 pts)' },
      { player: 'Dunks', team: 'Team Comparison', stat: 'Strykers 7 • Reds 6' },
      { player: 'Biggest Lead', team: 'Team Comparison', stat: 'Strykers 14 • Reds 6' },
      { player: 'Time of Possession', team: 'Team Comparison', stat: 'Reds 17:00 • Strykers 14:59 (+2:01 CAL)' }
    ]
  },
  {
    id: 's4-g30-tigersharks-dominate-paint-admirals-sloan',
    title: 'San Jose Tigersharks Dominate the Paint to Secure 57-48 Road Win Over Anaheim Admirals',
    subtitle: 'Al Sloan posts a massive 18-point, 11-rebound double-double on 9-of-10 shooting as San Jose outscores Anaheim 36-16 in the paint to capture its first win of Season 4, moving to 1-3.',
    date: 'Season 4 Recap • Nov 19',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • Southern California Beat',
    readTime: '3 min read',
    youtubeUrl: 'https://www.youtube.com/embed/5tieOrMUva0?si=XLVibwdPil406ldp',
    imageUrl: sjVsAnaCoverImg,
    imageCaption: 'Tigersharks center Al Sloan (#1) controls the interior at Honda Center, posting a monster 18-point, 11-rebound double-double (9-10 FG) in San Jose’s 57-48 road victory over Anaheim.',
    teams: {
      team1: 'San Jose Tigersharks',
      team1Id: 'san-jose-tigersharks',
      score1: 57,
      team2: 'Anaheim Admirals',
      team2Id: 'anaheim-admirals',
      score2: 48,
    },
    quarterScores: [
      { period: 'Q1', team1: 19, team2: 8 },
      { period: 'Q2', team1: 9, team2: 10 },
      { period: 'Q3', team1: 15, team2: 14 },
      { period: 'Q4', team1: 14, team2: 16 },
    ],
    headlineQuote: 'Tigersharks center Al Sloan was an absolute force of efficiency, posting a massive 18-point, 11-rebound double-double on 9-of-10 shooting as San Jose dominated the paint 36-16 to secure a 57-48 road victory in Anaheim.',
    contentParagraphs: [
      'Anaheim, CA – The San Jose Tigersharks (1-3) picked up their first win of the season on the road, defeating the Anaheim Admirals (1-3) 57-48. Despite a late fourth-quarter push from the home team, the Tigersharks\' overwhelming advantage inside the paint proved to be the deciding factor.',
      'HOW THE GAME WAS WON:\nThe Tigersharks set the tone early, jumping out to a commanding 19-8 lead after the first quarter. They extended that lead to double digits by halftime (28-18). While the Admirals found their footing in the second half behind some hot three-point shooting, the early deficit was too much to overcome. San Jose dominated the interior all night, outscoring Anaheim 36-16 in the paint.',
      'PLAYER OF THE GAME: AL SLOAN (SJ):\nTigersharks center Al Sloan was an absolute force of efficiency. He posted a massive double-double with 18 points and 11 rebounds, shooting a blistering 9-of-10 from the field. He single-handedly kept the Admirals\' defense on its heels all night.',
      'KEY PERFORMERS:\nSan Jose Tigersharks:\n• Donald Hardy: Provided a strong secondary scoring punch with 12 points on 5-of-7 shooting.\n• Malique Pierce: Filled the stat sheet with 9 points, 3 rebounds, a game-high 8 assists, and 3 steals. (Halftime note: Pierce led the way at the break with 6 points, 2 rebounds, and 5 assists).\n• Dell Butler: Chipped in 8 points and 2 blocks off the bench.\n\nAnaheim Admirals:\n• Stephan Sirven: Did his best to keep Anaheim in it, scoring a team-high 14 points to go with 4 assists.\n• Kirk Tinsley: Added 12 points and 4 rebounds.\n• Jesse Wingate: Was a monster on the glass, pulling down 10 rebounds to go with 6 points and 3 steals.',
      'STATISTICAL BREAKDOWN:\n• Points in the Paint: San Jose 36, Anaheim 16 (The story of the game).\n• Field Goal Percentage: San Jose 49% (24/49), Anaheim 36% (18/50).\n• Rebounds: San Jose 36, Anaheim 26.\n• 3-Pointers: Anaheim 6/14 (43%), San Jose 5/15 (33%). The Admirals shot well from deep but simply couldn\'t generate enough looks inside.\n• Assists: San Jose 18, Anaheim 13.',
      'AROUND THE LEAGUE: SEASON 4 UPDATE:\n\nPlayers of the Week Announced:\nThe league has named its Players of the Week for the most recent stretch of games:\n• Northern Cali: Carlton Daugherty (Golden State Enterprise) – Daugherty has been on an absolute tear, averaging 31.0 points, 6.0 rebounds, and 7.0 three-pointers made per game.\n• Southern Cali: Mo Alexander (Los Angeles Dynamics) – Alexander earns the honor by anchoring the paint and dominating the glass, averaging 8.0 points, 11.0 rebounds, 3.0 assists, and 2.0 steals per game.\n\nTransaction Wire:\nFront offices have been busy trimming rosters:\n• The San Francisco Knights have waived SG Hasan Akyel.\n• The Fresno Mad Dogs have waived SG Ronny Bates and PG Chucky Miller.\n\nThe win moves San Jose to 1-3 on the season, while Anaheim continues to search for consistency on both ends of the floor at 1-3.'
    ],
    quotes: [
      {
        speaker: 'Al Sloan',
        title: 'Center • San Jose Tigersharks (Player of the Game • 18 PTS, 11 REB, 9-10 FG)',
        quote: 'We knew we had the physical edge inside and coach wanted us to exploit it right from the opening tip. Donald Hardy and Malique Pierce delivered incredible passes and created open looks for me in the paint. Getting our first win on the road moves us to 1-3 and gives us great momentum.'
      },
      {
        speaker: 'Michael Stauffer',
        title: 'Head Coach • San Jose Tigersharks (1-3 Record)',
        quote: 'Setting the tone with that 19-8 first quarter was critical. We outscored them 36-16 in the paint and won the glass 36-26. When Al Sloan shoots 9-of-10 and Malique dishes out 8 assists, our offensive execution is right where we want it to be.'
      },
      {
        speaker: 'Steve Porter',
        title: 'Head Coach • Anaheim Admirals (1-3 Record)',
        quote: 'Falling behind 19-8 in the first quarter put us in a hole we couldn\'t climb out of. We shot 43% from three, but giving up 36 points in the paint and getting outrebounded by 10 will cost you every single night. We have to be more physical inside.'
      }
    ],
    playerStats: [
      { player: 'Al Sloan', team: 'San Jose Tigersharks', stat: '18 PTS, 11 REB, 2 BLK (9-10 FG, 90%) • POTG Double-Double' },
      { player: 'Donald Hardy', team: 'San Jose Tigersharks', stat: '12 PTS, 2 REB, 1 AST (5-7 FG, 2-3 3PT)' },
      { player: 'Malique Pierce', team: 'San Jose Tigersharks', stat: '9 PTS, 3 REB, 8 AST, 3 STL (4-9 FG)' },
      { player: 'Dell Butler', team: 'San Jose Tigersharks', stat: '8 PTS, 3 REB, 2 BLK (3-6 FG, 2-2 FT)' },
      { player: 'Stephan Sirven', team: 'Anaheim Admirals', stat: '14 PTS, 2 REB, 4 AST (5-12 FG, 2-5 3PT, 2-2 FT)' },
      { player: 'Kirk Tinsley', team: 'Anaheim Admirals', stat: '12 PTS, 4 REB, 1 STL (4-10 FG, 2-4 3PT, 2-2 FT)' },
      { player: 'Jesse Wingate', team: 'Anaheim Admirals', stat: '6 PTS, 10 REB, 3 STL, 1 BLK (2-6 FG)' },
      { player: 'Points in Paint', team: 'Team Comparison', stat: 'San Jose 36 • Anaheim 16 (+20 SJ)' },
      { player: 'Field Goal %', team: 'Team Comparison', stat: 'San Jose 49% (24/49) • Anaheim 36% (18/50)' },
      { player: 'Rebounds', team: 'Team Comparison', stat: 'San Jose 36 • Anaheim 26 (+10 SJ)' },
      { player: '3-Pointers', team: 'Team Comparison', stat: 'Anaheim 6/14 (43%) • San Jose 5/15 (33%)' },
      { player: 'Assists', team: 'Team Comparison', stat: 'San Jose 18 • Anaheim 13 (+5 SJ)' }
    ]
  },
  {
    id: 's4-g29-strykers-rout-mad-dogs-gray',
    title: 'Strykers Overpower Mad Dogs 70-50 Behind DeAnte Gray’s 20-Point Shooting Masterclass',
    subtitle: 'DeAnte Gray explodes for 20 points on 7-of-9 shooting (3-of-3 from deep) as San Diego outscores Fresno 25-10 in the third quarter to improve to an unblemished 5-0.',
    date: 'Season 4 Recap • Nov 17',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • San Diego Beat',
    readTime: '3 min read',
    youtubeUrl: 'https://www.youtube.com/embed/B6u5ml79Kno?si=pzOt10Ck60yk7MZj',
    imageUrl: sdsVsFreGray3PtImg,
    imageCaption: 'Player of the Game DeAnte Gray (#84) rises up from downtown right over Lloyd Boomer (#39). Gray went a perfect 3-of-3 from deep for 20 points to lead the unbeaten Strykers (5-0) to a dominant 70-50 rout of Fresno.',
    secondaryImage: ajHintonS4_1Img,
    secondaryImageCaption: 'A.J. Hinton (11 PTS, 4 REB, 2 STL) and Ray Gamble (12 PTS, 6 AST) helped the Strykers shoot a blistering 56% from the floor and 43% from 3-point range to remain unbeaten at 5-0.',
    teams: {
      team1: 'Fresno Mad Dogs',
      team1Id: 'fresno-mad-dogs',
      score1: 50,
      team2: 'San Diego Strykers',
      team2Id: 'san-diego-strykers',
      score2: 70,
    },
    quarterScores: [
      { period: 'Q1', team1: 13, team2: 18 },
      { period: 'Q2', team1: 8, team2: 17 },
      { period: 'Q3', team1: 10, team2: 25 },
      { period: 'Q4', team1: 19, team2: 10 },
    ],
    headlineQuote: 'Behind DeAnte Gray’s 20 points (7-9 FG, 3-3 3PT) and a blistering 25-10 third-quarter explosion, the San Diego Strykers rolled to a 70-50 home victory over the Fresno Mad Dogs to remain undefeated at 5-0.',
    contentParagraphs: [
      'San Diego, CA – The undefeated San Diego Strykers (5-0) continued their dominant march through the California Classic Hoops Season 4 campaign, dispatching the previously red-hot Fresno Mad Dogs (4-2) 70-50 on November 17th in front of a capacity crowd at Pechanga Arena.',
      'HOW THE GAME WAS WON:\nThe Strykers established control early, carrying an 18-13 lead through the opening frame before suffocating the Mad Dogs defensively in the second quarter. Holding Fresno to just 8 points while adding 17, San Diego took a commanding 35-21 lead into halftime.\n\nThe defining stretch came immediately following the break. San Diego exploded for a devastating 25-10 third quarter, stretching their lead to as much as 31 points (60-31) and putting the contest completely out of reach. While Fresno battled in the fourth quarter with a 19-10 run behind Lloyd Boomer, the deficit was insurmountable.',
      'PLAYER OF THE GAME: DEANTE GRAY (SD):\nStrykers forward DeAnte Gray put on an absolute clinic. In just 19 minutes of action, Gray posted a game-high 20 points, 6 rebounds, and 1 assist while shooting an extraordinary 7-of-9 from the field, a perfect 3-of-3 from beyond the arc, and 3-of-4 from the free throw line.',
      'KEY PERFORMERS:\nSan Diego Strykers:\n• DeAnte Gray: 20 points, 6 rebounds, 7-9 FG, 3-3 3PT in 19 minutes.\n• Ray Gamble: 12 points, 4 rebounds, 6 assists, 2 steals, 5-9 FG.\n• A.J. Hinton: 11 points, 4 rebounds, 2 assists, 2 steals, 5-10 FG.\n• C. Marshall: 7 points, 2 rebounds, 2 assists, 1 steal, 1 block (2-2 FG, 3-4 FT).\n• J. Grantham & R. Hammonds: 6 points each off the bench.\n\nFresno Mad Dogs:\n• Lloyd Boomer: 20 points, 4 assists, 7-18 FG, 4-4 FT in 24 minutes.\n• L. Davidson: 7 points, 1 rebound, 1 assist, 1 steal.\n• G. Jones: 6 points, 6 rebounds, 1 block.\n• K. Izzet: 6 points, 2 rebounds, 2 assists, 1 steal (3-4 FG).',
      'TEAM STATISTICS BREAKDOWN:\nSan Diego dominated the key statistical categories:\n• Points in the Paint: San Diego 40, Fresno 28 (+12 SD).\n• Field Goal Percentage: San Diego 56% (28/50), Fresno 39% (21/54).\n• 3-Point Percentage: San Diego 43% (6/14), Fresno 25% (4/16).\n• Fast Break Points: San Diego 13, Fresno 8.\n• Assists: San Diego 21, Fresno 12.\n• Rebounds: San Diego 33 (4 OR / 29 DR), Fresno 24 (5 OR / 19 DR).\n• Bench Points: San Diego 18, Fresno 13.\n• Biggest Lead: San Diego 31, Fresno 2.\n• Time of Possession: Fresno 18:06, San Diego 13:52.\n\nThe victory elevates the Strykers to a league-best 5-0 record, while the Mad Dogs drop to 4-2 on the season.'
    ],
    quotes: [
      {
        speaker: 'DeAnte Gray',
        title: 'Forward • San Diego Strykers (Player of the Game • 20 PTS, 6 REB, 3-3 3PT)',
        quote: 'My teammates found me in great spots all night. Ray Gamble and A.J. pushed the pace, and when our defense created stops in that third quarter, we were able to run and get easy looks. Staying undefeated feels good, but we have to keep our foot on the gas.'
      },
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers (5-0 Record • 1st in League)',
        quote: 'That 25-10 third quarter was the exact brand of basketball we talk about every day in practice. We shot 56% from the floor, shared the ball for 21 assists, and put 40 points in the paint. DeAnte was phenomenal tonight.'
      },
      {
        speaker: 'Lloyd Boomer',
        title: 'Guard • Fresno Mad Dogs (20 PTS, 4 AST, 4-4 FT)',
        quote: 'Credit to San Diego. That third quarter run punched us in the mouth and we could not climb back out. We took care of the ball with just 7 turnovers, but when you shoot 39% against a team hitting 56%, the margin for error disappears.'
      },
      {
        speaker: 'Ronnie Flores',
        title: 'Head Coach • Fresno Mad Dogs (4-2 Record)',
        quote: 'San Diego showed why they are undefeated. They dominated the glass 33-24 and outscored us 40-28 inside. We will watch the film, learn from it, and come back ready for our next matchup.'
      }
    ],
    playerStats: [
      { player: 'DeAnte Gray', team: 'San Diego Strykers', stat: '20 PTS, 6 REB, 1 AST (7-9 FG, 3-3 3PT, 3-4 FT, 1 OR, 19 MIN) • POTG' },
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '20 PTS, 4 AST, 2 TO (7-18 FG, 2-8 3PT, 4-4 FT, 24 MIN)' },
      { player: 'Ray Gamble', team: 'San Diego Strykers', stat: '12 PTS, 4 REB, 6 AST, 2 STL (5-9 FG, 2-5 3PT, 22 MIN)' },
      { player: 'A.J. Hinton', team: 'San Diego Strykers', stat: '11 PTS, 4 REB, 2 AST, 2 STL (5-10 FG, 1-3 3PT, 18 MIN)' },
      { player: 'C. Marshall', team: 'San Diego Strykers', stat: '7 PTS, 2 REB, 2 AST, 1 STL, 1 BLK (2-2 FG, 3-4 FT, 15 MIN)' },
      { player: 'L. Davidson', team: 'Fresno Mad Dogs', stat: '7 PTS, 1 REB, 1 AST, 1 STL (3-8 FG, 1-2 3PT, 22 MIN)' },
      { player: 'J. Grantham', team: 'San Diego Strykers', stat: '6 PTS, 1 REB, 1 AST, 1 BLK (3-7 FG, 20 MIN)' },
      { player: 'R. Hammonds', team: 'San Diego Strykers', stat: '6 PTS, 4 REB, 2 AST, 1 STL (2-3 FG, 2-2 FT, 15 MIN)' },
      { player: 'G. Jones', team: 'Fresno Mad Dogs', stat: '6 PTS, 6 REB, 1 BLK (3-7 FG, 20 MIN)' },
      { player: 'K. Izzet', team: 'Fresno Mad Dogs', stat: '6 PTS, 2 REB, 2 AST, 1 STL (3-4 FG, 12 MIN)' },
      { player: 'C. Simms', team: 'Fresno Mad Dogs', stat: '5 PTS, 2 REB, 1 AST, 1 STL (2-7 FG, 1-3 3PT, 10 MIN)' },
      { player: 'M. Novak', team: 'San Diego Strykers', stat: '4 PTS, 5 REB, 1 STL (2-4 FG, 11 MIN)' },
      { player: 'J. Galloway', team: 'San Diego Strykers', stat: '2 PTS, 3 REB, 3 AST, 1 BLK (1-2 FG, 18 MIN)' },
      { player: 'N. Webber', team: 'San Diego Strykers', stat: '2 PTS, 2 REB (1-2 FG, 9 MIN)' },
      { player: 'D. Wingate', team: 'Fresno Mad Dogs', stat: '2 PTS, 2 REB, 2 AST, 3 STL (1-5 FG, 22 MIN)' },
      { player: 'L. Lucas', team: 'Fresno Mad Dogs', stat: '2 PTS, 1 REB, 1 AST, 1 STL (1-1 FG, 20 MIN)' },
      { player: 'Carson Graham', team: 'Fresno Mad Dogs', stat: '2 PTS, 4 REB, 2 STL, 2 TO (1-3 FG, 16 MIN)' },
      { player: 'L. Nixon', team: 'San Diego Strykers', stat: '0 PTS, 1 REB, 4 AST (10 MIN)' },
      { player: 'E. Udoh', team: 'San Diego Strykers', stat: '0 PTS (0-2 FG, 3 MIN)' },
      { player: 'C. Sloan', team: 'Fresno Mad Dogs', stat: '0 PTS, 1 REB, 1 AST (12 MIN)' },
      { player: 'Field Goal %', team: 'Team Comparison', stat: 'San Diego 56% (28/50) • Fresno 39% (21/54)' },
      { player: '3-Point %', team: 'Team Comparison', stat: 'San Diego 43% (6/14) • Fresno 25% (4/16)' },
      { player: 'Free Throws', team: 'Team Comparison', stat: 'Fresno 4/4 (100%) • San Diego 8/10 (80%)' },
      { player: 'Points in Paint', team: 'Team Comparison', stat: 'San Diego 40 • Fresno 28 (+12 SD)' },
      { player: 'Third Quarter Blitz', team: 'Team Comparison', stat: 'San Diego outscored Fresno 25-10 (60-31 End 3rd)' },
      { player: 'Fast Break Points', team: 'Team Comparison', stat: 'San Diego 13 • Fresno 8' },
      { player: 'Bench Points', team: 'Team Comparison', stat: 'San Diego 18 • Fresno 13' },
      { player: 'Assists', team: 'Team Comparison', stat: 'San Diego 21 • Fresno 12' },
      { player: 'Rebounds', team: 'Team Comparison', stat: 'San Diego 33 (4 OR/29 DR) • Fresno 24 (5 OR/19 DR)' },
      { player: 'Biggest Lead', team: 'Team Comparison', stat: 'San Diego 31 • Fresno 2' }
    ]
  },
  {
    id: 's4-g28-reds-edge-tigersharks-marai',
    title: 'Reds Hold Off Tigersharks 60-58 in Thriller Behind Marai and Clutch Fourth-Quarter Rally',
    subtitle: 'Andor Marai posts 18 points, 7 rebounds, and 3 steals with zero turnovers, while Shawn Roberts scores 15 with 6 assists and clutch free throws as California overcomes an 11-point deficit.',
    date: 'Season 4 Recap • Nov 17',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • California Beat',
    readTime: '3 min read',
    youtubeUrl: 'https://www.youtube.com/embed/Ck5v-GZXTGs?si=wa9BAUT5llsBvg1E',
    imageUrl: sjVsCalSloanVsRodmanImg,
    imageCaption: 'San Jose Tigersharks star Al Sloan (#1) elevates for a contested jumper against California Reds forward Donald Rodman (#2). Sloan tallied 15 points, 3 steals, and 4 blocks, but California rallied for a 60-58 comeback victory.',
    secondaryImage: aCreekVsSjImg,
    secondaryImageCaption: 'Al Sloan paced San Jose with 15 points, 3 steals, and 4 blocks, but the Reds outscored the Tigersharks 19-13 in the fourth quarter to improve to 5-4.',
    teams: {
      team1: 'San Jose Tigersharks',
      team1Id: 'san-jose-tigersharks',
      score1: 58,
      team2: 'California Reds',
      team2Id: 'california-reds',
      score2: 60,
    },
    quarterScores: [
      { period: 'Q1', team1: 8, team2: 14 },
      { period: 'Q2', team1: 18, team2: 15 },
      { period: 'Q3', team1: 19, team2: 12 },
      { period: 'Q4', team1: 13, team2: 19 },
    ],
    headlineQuote: 'Andor Marai delivered 18 points (9-14 FG) with zero turnovers, Shawn Roberts added 15 points and 6 assists, and the California Reds mounted a 19-13 fourth-quarter comeback to hold off the San Jose Tigersharks 60-58.',
    contentParagraphs: [
      'California – The California Reds (5-4) rallied in the fourth quarter to edge the San Jose Tigersharks (0-3) 60-58 in a dramatic wire-to-wire battle on November 17th. Despite falling behind by as many as 11 points in the second half, the Reds leaned on veteran center Andor Marai and clutch free-throw execution to capture their fifth victory of Season 4.',
      'HOW THE GAME WAS WON:\nThe Reds gained early separation in the first quarter, claiming a 14-8 advantage. However, the Tigersharks stormed back in the second and third frames behind aggressive defense and rim protection from Al Sloan. San Jose outscored California 18-15 in the second and 19-12 in the third to take a 45-41 lead into the final period, even stretching their advantage to 11 points at one stage.\n\nIn the fourth quarter, California flipped the switch. Led by Andor Marai’s high-percentage finishing inside and Shawn Roberts’ clutch foul shooting (hitting 6-of-7 from the stripe), the Reds outscored San Jose 19-13 in the fourth quarter to take the lead in the final minute and secure the 60-58 triumph.',
      'PLAYER OF THE GAME: ANDOR MARAI (CAL):\nReds center Andor Marai continued his stellar play, leading California with 18 points on 9-of-14 shooting from the field (64%), pulling down 7 rebounds, dishing 2 assists, and swiping 3 steals while committing zero turnovers in 20 minutes of action.',
      'KEY PERFORMERS:\nSan Jose Tigersharks:\n• D. Gooden: 27 MIN, 15 PTS, 2 REB, 2 AST, 0 STL, 0 BLK, 2 TO (5-8 FG, 1-1 3PT, 4-5 FT)\n• Al Sloan: 25 MIN, 15 PTS, 8 REB, 1 AST, 3 STL, 4 BLK, 1 TO (6-8 FG, 3-5 FT)\n• P. Waters: 9 MIN, 7 PTS, 3 REB, 0 AST, 1 STL, 0 BLK, 1 TO (3-4 FG, 1-2 FT)\n• Dell Butler: 25 MIN, 6 PTS, 2 REB, 2 AST, 1 STL, 1 BLK, 1 TO (2-4 FG, 2-2 3PT)\n• R. Wilson: 10 MIN, 6 PTS, 1 REB, 0 AST, 0 STL, 0 BLK, 0 TO (2-3 FG, 2-3 3PT)\n• Donald Hardy: 25 MIN, 3 PTS, 6 REB, 2 AST, 1 STL, 0 BLK, 2 TO (1-6 FG, 0-5 3PT, 1-2 FT)\n• Malique Pierce: 25 MIN, 2 PTS, 3 REB, 3 AST, 1 STL, 0 BLK, 3 TO (1-10 FG, 0-5 3PT)\n• A. Gill: 6 MIN, 2 PTS, 0 REB, 0 AST, 1 STL, 0 BLK, 0 TO (1-1 FG)\n• C. Moor: 4 MIN, 2 PTS, 0 REB, 1 AST, 0 STL, 0 BLK, 1 TO (1-2 FG)\n\nCalifornia Reds:\n• Andor Marai: 21 MIN, 18 PTS, 7 REB, 2 AST, 3 STL, 1 BLK, 0 TO (9-14 FG) • Player of the Game\n• Shawn Roberts: 25 MIN, 15 PTS, 1 REB, 6 AST, 2 STL, 0 BLK, 3 TO (4-13 FG, 1-6 3PT, 6-7 FT)\n• D. Pittman: 6 MIN, 7 PTS, 1 REB, 0 AST, 0 STL, 0 BLK, 2 TO (2-5 FG, 1-2 3PT, 2-3 FT)\n• J. Gordon: 18 MIN, 6 PTS, 7 REB, 0 AST, 0 STL, 0 BLK, 0 TO (2-8 FG, 2-2 FT)\n• Donald Rodman: 25 MIN, 5 PTS, 9 REB, 1 AST, 3 STL, 1 BLK, 0 TO (2-2 FG, 1-1 3PT)\n• M. Holman: 23 MIN, 4 PTS, 2 REB, 2 AST, 0 STL, 0 BLK, 0 TO (2-3 FG)\n• Kyle Robinson: 25 MIN, 3 PTS, 1 REB, 2 AST, 0 STL, 0 BLK, 2 TO (1-4 FG, 0-3 3PT, 1-2 FT)\n• D. Irving: 13 MIN, 2 PTS, 1 REB, 1 AST, 0 STL, 0 BLK, 1 TO (1-3 FG, 0-1 3PT)\n• R. Pierce: 3 MIN, 0 PTS, 0 REB, 0 AST, 1 STL, 1 BLK, 0 TO (0-0 FG)',
      'TEAM STATISTICS & QUARTER BREAKDOWN:\nTotal Team Stats:\n• Final Score: California Reds 60, San Jose Tigersharks 58\n• Field Goals: Reds 23/52 (44%), Tigersharks 22/50 (44%)\n• 3-Pointers: Tigersharks 5/19 (26%), Reds 3/13 (23%)\n• Free Throws: Reds 11/14 (79%), Tigersharks 9/14 (64%)\n• Fast Break Points: Reds 12, Tigersharks 9\n• Points in the Paint: Reds 36, Tigersharks 30\n• Second Chance Points: Reds 6, Tigersharks 4\n• Bench Points: Tigersharks 17, Reds 15\n• Assists: Reds 15, Tigersharks 12\n• Rebounds: Reds 34 (8 OR / 26 DR), Tigersharks 32 (7 OR / 25 DR)\n• Steals: Reds 9, Tigersharks 8\n• Blocks: Tigersharks 5, Reds 3\n• Turnovers (Points Off): Tigersharks 11 (10 pts), Reds 8 (13 pts)\n• Dunks: Reds 12, Tigersharks 7\n• Team Fouls: Tigersharks 7, Reds 8\n• Biggest Lead: Tigersharks 11, Reds 9\n• Time of Possession: Tigersharks 17:03, Reds 14:55\n\nQuarter-by-Quarter Flow:\n• 1st Quarter: CAL 14, SJ 8 (Reds jump out early)\n• 2nd Quarter: SJ 18, CAL 15 (Tigersharks rally behind Gooden & Butler)\n• 1st Half: Reds 29, Tigersharks 26\n• 3rd Quarter: SJ 19, CAL 12 (San Jose defense surges to take 45-41 lead, leading by up to 11)\n• 4th Quarter: CAL 19, SJ 13 (Marai and Roberts spark 19-13 clutch comeback to win 60-58)\n• 2nd Half: Reds 31, Tigersharks 32\n\nThe victory elevates the California Reds to 5-4, while the Tigersharks drop to 0-3.'
    ],
    quotes: [
      {
        speaker: 'Andor Marai',
        title: 'Center • California Reds (Player of the Game • 18 PTS, 7 REB, 3 STL, 9-14 FG, 0 TO)',
        quote: 'Down 11 in the second half, we didn\'t panic. We locked in defensively, took care of the ball with only 8 turnovers all game, and worked it inside for 36 paint points. Shawn Roberts made huge decisions and clutch free throws down the stretch.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds (5-4 Record)',
        quote: 'That was gut-check time for our team. San Jose played phenomenal defense and Al Sloan made everything tough around the rim, but our guys responded with a 19-13 fourth quarter. Andor was flawless with zero turnovers, and our free-throw shooting at 79% came through when we needed it most.'
      },
      {
        speaker: 'Shawn Roberts',
        title: 'Guard • California Reds (15 PTS, 6 AST, 2 STL, 6-7 FT)',
        quote: 'We knew we had to execute down the stretch. They made a big run in the third quarter, but in the fourth we controlled the tempo, hit our free throws, and got the stops we needed.'
      },
      {
        speaker: 'Michael Stauffer',
        title: 'Head Coach • San Jose Tigersharks (0-3 Record)',
        quote: 'It is a tough pill to swallow when you build an 11-point lead and hold the ball for 17 minutes of possession. Al Sloan played an incredible two-way game with 15 points and 4 blocks, and Gooden stepped up with 15 points, but California’s veteran execution inside the final three minutes was the difference.'
      }
    ],
    playerStats: [
      { player: 'Andor Marai', team: 'California Reds', stat: '18 PTS, 7 REB, 2 AST, 3 STL, 1 BLK, 0 TO (9-14 FG, 21 MIN) • POTG' },
      { player: 'D. Gooden', team: 'San Jose Tigersharks', stat: '15 PTS, 2 REB, 2 AST (5-8 FG, 1-1 3PT, 4-5 FT, 27 MIN)' },
      { player: 'Al Sloan', team: 'San Jose Tigersharks', stat: '15 PTS, 8 REB, 1 AST, 3 STL, 4 BLK, 1 TO (6-8 FG, 25 MIN)' },
      { player: 'Shawn Roberts', team: 'California Reds', stat: '15 PTS, 1 REB, 6 AST, 2 STL (4-13 FG, 1-6 3PT, 6-7 FT, 25 MIN)' },
      { player: 'P. Waters', team: 'San Jose Tigersharks', stat: '7 PTS, 3 REB, 1 STL, 1 TO (3-4 FG, 9 MIN)' },
      { player: 'D. Pittman', team: 'California Reds', stat: '7 PTS, 1 REB (2-5 FG, 1-2 3PT, 2-3 FT, 6 MIN)' },
      { player: 'J. Gordon', team: 'California Reds', stat: '6 PTS, 7 REB (2-8 FG, 2-2 FT, 18 MIN)' },
      { player: 'Dell Butler', team: 'San Jose Tigersharks', stat: '6 PTS, 2 REB, 2 AST, 1 STL, 1 BLK (2-4 FG, 2-2 3PT, 25 MIN)' },
      { player: 'R. Wilson', team: 'San Jose Tigersharks', stat: '6 PTS, 1 REB (2-3 FG, 2-3 3PT, 10 MIN)' },
      { player: 'Donald Rodman', team: 'California Reds', stat: '5 PTS, 9 REB, 1 AST, 3 STL, 1 BLK (2-2 FG, 1-1 3PT, 25 MIN)' },
      { player: 'M. Holman', team: 'California Reds', stat: '4 PTS, 2 REB, 2 AST (2-3 FG, 23 MIN)' },
      { player: 'Kyle Robinson', team: 'California Reds', stat: '3 PTS, 1 REB, 2 AST (1-4 FG, 0-3 3PT, 25 MIN)' },
      { player: 'Donald Hardy', team: 'San Jose Tigersharks', stat: '3 PTS, 6 REB, 2 AST, 1 STL, 2 TO (1-6 FG, 25 MIN)' },
      { player: 'Malique Pierce', team: 'San Jose Tigersharks', stat: '2 PTS, 3 REB, 3 AST, 1 STL, 3 TO (1-10 FG, 25 MIN)' },
      { player: 'D. Irving', team: 'California Reds', stat: '2 PTS, 1 REB, 1 AST (1-3 FG, 13 MIN)' },
      { player: 'A. Gill', team: 'San Jose Tigersharks', stat: '2 PTS, 1 STL (1-1 FG, 6 MIN)' },
      { player: 'C. Moor', team: 'San Jose Tigersharks', stat: '2 PTS, 1 AST, 1 TO (1-2 FG, 4 MIN)' },
      { player: 'R. Pierce', team: 'California Reds', stat: '0 PTS, 1 STL, 1 BLK (3 MIN)' },
      { player: 'California Reds (Team Total)', team: 'California Reds', stat: '60 PTS, 26 REB, 15 AST, 9 STL, 3 BLK, 8 TO, 23-52 FG (44%), 3-13 3PT, 11-14 FT' },
      { player: 'San Jose Tigersharks (Team Total)', team: 'San Jose Tigersharks', stat: '58 PTS, 23 REB, 12 AST, 6 STL, 5 BLK, 9 TO, 22-50 FG (44%), 5-19 3PT, 9-14 FT' },
      { player: 'Points in Paint', team: 'Team Comparison', stat: 'California 36 • San Jose 30 (+6 CAL)' },
      { player: 'Dunks', team: 'Team Comparison', stat: 'California 12 • San Jose 7 (+5 CAL)' },
      { player: 'Fast Break Points', team: 'Team Comparison', stat: 'California 12 • San Jose 9 (+3 CAL)' },
      { player: 'Second Chance Points', team: 'Team Comparison', stat: 'California 6 • San Jose 4 (+2 CAL)' },
      { player: 'Free Throws', team: 'Team Comparison', stat: 'California 11/14 (79%) • San Jose 9/14 (64%)' },
      { player: 'Bench Points', team: 'Team Comparison', stat: 'San Jose 17 • California 15 (+2 SJ)' },
      { player: 'Turnovers (Points Off)', team: 'Team Comparison', stat: 'California 8 (13 pts) • San Jose 11 (10 pts)' },
      { player: 'Rebounds', team: 'Team Comparison', stat: 'California 34 (8 OR/26 DR) • San Jose 32 (7 OR/25 DR)' },
      { player: 'Steals / Blocks', team: 'Team Comparison', stat: 'California 9/3 • San Jose 8/5' },
      { player: 'Time of Possession', team: 'Team Comparison', stat: 'San Jose 17:03 • California 14:55 (+2:08 SJ)' },
      { player: 'Biggest Lead', team: 'Team Comparison', stat: 'San Jose 11 • California 9' },
      { player: 'Fourth Quarter Rally', team: 'Team Comparison', stat: 'California outscored San Jose 19-13 to win 60-58' }
    ]
  },
  {
    id: 's4-g27-stallions-edge-knights-pognotti',
    title: 'Stallions Ride Dominant Paint Performance to 58-51 Road Win Over Knights',
    subtitle: 'Adrian Pognotti anchors Sacramento with 23 points and 9 rebounds as Stallions dominate the interior and capitalize on turnovers to capture their first win of Season 4.',
    date: 'Season 4 Recap • Nov 15',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • NorCal Beat',
    readTime: '3 min read',
    youtubeUrl: 'https://www.youtube.com/embed/qXQbLWK53t0?si=FmOerr3REDQ2JTcu',
    imageUrl: sacVsSfImg,
    imageCaption: 'Sacramento Stallions center Adrian Pognotti was a force in the paint, finishing with a game-high 23 points and 9 rebounds (10-17 FG) as the Stallions secured a 58-51 road victory over the San Francisco Knights.',
    secondaryImage: sacVsSfBoxImg,
    secondaryImageCaption: 'Official box score summary from the Sacramento Stallions\' 58-51 road victory over the San Francisco Knights at the Chase Center.',
    teams: {
      team1: 'Sacramento Stallions',
      team1Id: 'sacramento-stallions',
      score1: 58,
      team2: 'San Francisco Knights',
      team2Id: 'san-francisco-knights',
      score2: 51,
    },
    quarterScores: [
      { period: 'Q1', team1: 8, team2: 13 },
      { period: 'Q2', team1: 15, team2: 9 },
      { period: 'Q3', team1: 17, team2: 10 },
      { period: 'Q4', team1: 18, team2: 19 },
    ],
    headlineQuote: 'Stallions center Adrian Pognotti was a force in the paint with 23 points and 9 rebounds, Frank Hackett rejected 4 shots, and Sacramento used a 17-4 advantage in points off turnovers to defeat San Francisco 58-51 for their first win of Season 4.',
    contentParagraphs: [
      'San Francisco, CA – The Sacramento Stallions (1-3) secured their first win of the season, defeating the San Francisco Knights (0-6) 58-51 on the road. Despite trailing early, the Stallions used a dominant second and third quarter to take control of the game and never looked back.',
      'HOW THE GAME WAS WON:\nThe Knights jumped out to an early 13-8 lead after the first quarter, but the Stallions responded emphatically. Sacramento outscored San Francisco 15-9 in the second quarter to take a narrow 23-22 halftime lead. They blew the game open in the third quarter, extending their lead with a 17-10 run to enter the final frame up by eight. The Knights made a late push in the fourth, but the Stallions\' efficient interior scoring and ball security proved too much to overcome.',
      'PLAYER OF THE GAME: ADRIAN POGNOTTI (SAC):\nStallions center Adrian Pognotti was a force in the paint, finishing with a game-high 23 points and 9 rebounds on an efficient 10-of-17 shooting from the field, including 2 steals. He was the anchor for Sacramento all night.',
      'KEY PERFORMERS:\nSacramento Stallions:\n• Frank Hackett: 13 points, 6 rebounds, 2 steals, and a massive 4 blocks on 6-of-7 shooting.\n• Edgar Reynolds: A solid all-around game with 8 points, 7 rebounds, and 6 assists.\n• George Madsen: Didn\'t score, but contributed 3 rebounds and 4 assists.\n\nSan Francisco Knights:\n• Erik Higgins: A double-double with 12 points and 10 rebounds, adding 3 steals.\n• N. Battle: Provided a spark off the bench with 12 points on 2-of-4 shooting from three-point range in just 11 minutes.\n• Marion Payton: Chipped in 5 points, 6 rebounds, and 2 steals.',
      'TEAM STATISTICS BREAKDOWN:\nThe game was decided in the paint and by taking care of the basketball:\n• Points in the Paint: Sacramento 32, San Francisco 22.\n• Fast Break Points: Sacramento 12, San Francisco 4.\n• Turnovers: Sacramento 7, San Francisco 12.\n• Field Goal Percentage: Sacramento 44% (24/54), San Francisco 35% (18/51).\n• Bench Points: San Francisco 21, Sacramento 11.\n• Rebounds: Sacramento 37, San Francisco 36.\n\nDespite San Francisco shooting better from three-point range (33% to 27%) and the free-throw line (67% to 60%), Sacramento\'s dominance inside the arc and their ability to limit turnovers (leading to a 17-4 advantage in points off turnovers) proved to be the difference.\n\nThe win moves the Stallions to 1-3 on the season, while the Knights remain winless at 0-6.'
    ],
    quotes: [
      {
        speaker: 'Adrian Pognotti',
        title: 'Center • Sacramento Stallions (Player of the Game • 23 PTS, 9 REB, 2 STL)',
        quote: 'We knew we needed to establish our physical identity inside tonight. Frank Hackett protected the rim with four blocks and Edgar found the open man all night. Getting this first win is huge for our confidence as we get into the groove of Season 4.'
      },
      {
        speaker: 'Benjamin Nelson',
        title: 'Head Coach • Sacramento Stallions (1-3 Record • 1st S4 Win)',
        quote: 'Our paint execution and ball security won this game. Committing just 7 turnovers while forcing 12 and generating a 17-4 edge in points off turnovers allowed us to control the tempo when it mattered most.'
      },
      {
        speaker: 'Erik Higgins',
        title: 'Forward • San Francisco Knights (12 PTS, 10 REB, 3 STL)',
        quote: 'We had a good start in the first quarter, but Sacramento\'s size in the paint and those second and third quarter runs put us on our heels. We fought until the end, but we need to limit turnovers.'
      },
      {
        speaker: 'Frank Hackett',
        title: 'Forward • Sacramento Stallions (13 PTS, 6 REB, 4 BLK, 6-7 FG)',
        quote: 'We wanted to make every look at the rim difficult for them. Blocking shots and getting out in transition for 12 fast-break points set the tone in that second half.'
      }
    ],
    playerStats: [
      { player: 'Adrian Pognotti', team: 'Sacramento Stallions', stat: '23 PTS, 9 REB, 2 STL (10-17 FG, 1-4 3PT, 2-2 FT) • POTG' },
      { player: 'Frank Hackett', team: 'Sacramento Stallions', stat: '13 PTS, 6 REB, 4 BLK, 2 STL (6-7 FG, 1-1 3PT)' },
      { player: 'Erik Higgins', team: 'San Francisco Knights', stat: '12 PTS, 10 REB, 3 STL (Double-Double)' },
      { player: 'N. Battle', team: 'San Francisco Knights', stat: '12 PTS, 1 REB (2-4 3PT off bench in 11 MIN)' },
      { player: 'Edgar Reynolds', team: 'Sacramento Stallions', stat: '8 PTS, 7 REB, 6 AST (3-10 FG, 1-1 3PT)' },
      { player: 'D. Gilmore', team: 'San Francisco Knights', stat: '5 PTS, 2 REB, 2 AST' },
      { player: 'G. Stefan', team: 'San Francisco Knights', stat: '5 PTS, 5 REB, 4 AST' },
      { player: 'Marion Payton', team: 'San Francisco Knights', stat: '5 PTS, 6 REB, 2 STL' },
      { player: 'D. Cage', team: 'San Francisco Knights', stat: '5 PTS (2-2 FG off bench)' },
      { player: 'R. Dunleavy Sr.', team: 'Sacramento Stallions', stat: '5 PTS, 2 AST (2-8 FG, 1-6 3PT)' },
      { player: 'G. Jackson', team: 'Sacramento Stallions', stat: '3 PTS, 3 REB, 1 AST, 1 STL' },
      { player: 'George Madsen', team: 'Sacramento Stallions', stat: '3 REB, 4 AST, 1 STL, 1 BLK' },
      { player: 'Points in Paint', team: 'Team Comparison', stat: 'Sacramento 32 • San Francisco 22 (+10 SAC)' },
      { player: 'Points off Turnovers', team: 'Team Comparison', stat: 'Sacramento 17 • San Francisco 4 (+13 SAC)' },
      { player: 'Fast Break Points', team: 'Team Comparison', stat: 'Sacramento 12 • San Francisco 4 (+8 SAC)' },
      { player: 'Turnovers', team: 'Team Comparison', stat: 'Sacramento 7 • San Francisco 12' },
      { player: 'Field Goal %', team: 'Team Comparison', stat: 'Sacramento 44% (24/54) • San Francisco 35% (18/51)' },
      { player: 'Bench Points', team: 'Team Comparison', stat: 'San Francisco 21 • Sacramento 11' },
      { player: 'Rebounds', team: 'Team Comparison', stat: 'Sacramento 37 • San Francisco 36' }
    ]
  },
  {
    id: 's4-g26-dynamics-rout-reds-mcmichael',
    title: 'Dynamics Ride Balanced Attack and Ball Security to 67-60 Road Win Over Reds',
    subtitle: 'Four Dynamics score 10 points and LA commits just 4 turnovers, overcoming a historic 34-point, 12-rebound masterclass from California center Andor Marai.',
    date: 'Season 4 Recap • Nov 15',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • Los Angeles Beat',
    readTime: '3 min read',
    youtubeUrl: 'https://www.youtube.com/embed/lCLaRvf_OGs?si=uewzUDoma-TNOhwR',
    imageUrl: laVsCalImg,
    imageCaption: 'California Reds center Andor Marai delivered a historic 34-point, 12-rebound masterpiece (16-22 FG) to earn Player of the Game, but the Los Angeles Dynamics used a 25-3 bench advantage and elite ball security to secure a 67-60 road win.',
    teams: {
      team1: 'Los Angeles Dynamics',
      team1Id: 'los-angeles-dynamics',
      score1: 67,
      team2: 'California Reds',
      team2Id: 'california-reds',
      score2: 60,
    },
    quarterScores: [
      { period: 'Q1', team1: 12, team2: 17 },
      { period: 'Q2', team1: 18, team2: 9 },
      { period: 'Q3', team1: 21, team2: 18 },
      { period: 'Q4', team1: 16, team2: 16 },
    ],
    headlineQuote: 'Despite Andor Marai’s 34-point masterclass (16-of-22 FG), the Los Angeles Dynamics relied on a 25-3 bench advantage, committing just 4 turnovers to capture a hard-fought 67-60 road victory over the California Reds.',
    contentParagraphs: [
      'Los Angeles, CA – The Los Angeles Dynamics (3-2) secured a hard-fought 67-60 road victory over the California Reds (4-4) on November 15th, using a stellar second quarter and a massive advantage in bench production to overcome a historic individual performance from Reds center Andor Marai.',
      'Despite Marai\'s utter dominance in the paint, the Dynamics executed a balanced offensive attack and protected the basketball at an elite level, committing just four turnovers as a team compared to 12 for the Reds.',
      'HOW THE GAME WAS WON:\nThe Reds came out of the gates strong, taking a 17-12 lead after the first quarter. However, the Dynamics flipped the script in the second period. Los Angeles clamped down defensively, holding the Reds to just 9 points while scoring 18 of their own. That 18-9 run gave the Dynamics a 30-26 halftime lead, a lead they would never relinquish. The third quarter was a back-and-forth affair, but the Dynamics maintained their edge, outscoring California 21-18 to stretch the lead to seven going into the final frame. The Reds made a late push in the fourth, but the Dynamics\' perfect 4-for-4 free-throw shooting in the clutch sealed the victory.',
      'PLAYER OF THE GAME: ANDOR MARAI (CAL):\nIn a losing effort, Marai put on an absolute masterclass. He finished with a staggering 34 points and 12 rebounds on a scorching hot 16-of-22 shooting from the field. He also added a steal and a block. However, his supporting cast struggled mightily, as the rest of the Reds combined to shoot just 10-of-36 from the floor. Kyle Robinson was the only other Red in double figures with 13 points.',
      'THE DYNAMICS\' BALANCED ATTACK:\nWhile Marai dominated individually, the Dynamics won with teamwork. Four players finished with exactly 10 points:\n• Mo Alexander: 10 points, 9 rebounds, 4 assists, 4 steals, and 2 blocks. A truly Swiss Army knife performance.\n• R. Riley: 10 points on a highly efficient 5-of-6 shooting off the bench.\n• R. Forte: 10 points in just 11 minutes of action.\n• J. McMichael Jr.: 10 points, 6 assists, and 2 steals. He had a brutal shooting night (1-of-14 from the field and 0-of-8 from three) but salvaged his performance by hitting all 8 of his free throws and facilitating the offense.\n• R.J. Rush: Chipped in 8 points, 3 assists, and 1 steal in a quiet night by his standards.',
      'KEY TEAM STATS:\nThe game was decided by the margins:\n• Bench Points: Los Angeles 25, California 3. The Dynamics\' second unit completely outclassed the Reds\' reserves.\n• Turnovers: Los Angeles 4, California 12. The Dynamics took care of the ball, leading to an 18-4 advantage in points off turnovers.\n• Fast Break Points: Los Angeles 14, California 4.\n• Free Throws: Los Angeles 14-of-16 (88%), California 5-of-7 (71%).'
    ],
    quotes: [
      {
        speaker: 'Andor Marai',
        title: 'Center • California Reds (Player of the Game • 34 PTS, 12 REB, 16-22 FG)',
        quote: 'I left everything out there on the court, but basketball is a team game and Los Angeles did an incredible job taking care of the ball and winning the battle of the benches. We have to execute better and cut down on the turnovers.'
      },
      {
        speaker: 'Pooh Splitter',
        title: 'Head Coach • Los Angeles Dynamics (3-2 Record • 2nd Straight Win)',
        quote: 'I am extremely proud of our discipline tonight. Committing only four turnovers on the road against a high-pressure team is championship-level ball security. Our bench gave us 25 huge points, and guys like Mo, Riley, Forte, and McMichael stepped up in crucial moments.'
      },
      {
        speaker: 'Mo Alexander',
        title: 'Center • Los Angeles Dynamics (10 PTS, 9 REB, 4 AST, 4 STL, 2 BLK)',
        quote: 'Andor Marai was incredible inside, but we stayed composed and stuck to our game plan. We protected the ball, got 14 fast-break points, and trusted our depth. That Swiss Army knife mentality across the entire roster is why we walked out with the win.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds (4-4 Record)',
        quote: 'Andor gave us a historic performance shooting 16-of-22, but we didn\'t give him enough help. Giving up a 25-3 bench discrepancy and losing the turnover battle 12 to 4 proved to be the deciding factor.'
      }
    ],
    playerStats: [
      { player: 'Andor Marai', team: 'California Reds', stat: '34 PTS, 12 REB, 1 STL, 1 BLK (16-22 FG) • POTG' },
      { player: 'Kyle Robinson', team: 'California Reds', stat: '13 PTS, 4 REB, 2 AST (Only other Red in double figures)' },
      { player: 'Mo Alexander', team: 'Los Angeles Dynamics', stat: '10 PTS, 9 REB, 4 AST, 4 STL, 2 BLK' },
      { player: 'R. Riley', team: 'Los Angeles Dynamics', stat: '10 PTS, 5-6 FG off bench' },
      { player: 'R. Forte', team: 'Los Angeles Dynamics', stat: '10 PTS in 11 minutes' },
      { player: 'Jack McMichael Jr.', team: 'Los Angeles Dynamics', stat: '10 PTS, 6 AST, 2 STL (8-8 FT)' },
      { player: 'R.J. Rush', team: 'Los Angeles Dynamics', stat: '8 PTS, 3 AST, 1 STL' },
      { player: 'Rest of California Reds', team: 'California Reds', stat: '10-of-36 FG combined' },
      { player: 'Bench Points', team: 'Team Comparison', stat: 'Los Angeles 25 • California 3 (+22 LA)' },
      { player: 'Turnovers', team: 'Team Comparison', stat: 'Los Angeles 4 • California 12 (Points off TO: LA 18, CAL 4)' },
      { player: 'Fast Break Points', team: 'Team Comparison', stat: 'Los Angeles 14 • California 4 (+10 LA)' },
      { player: 'Free Throws', team: 'Team Comparison', stat: 'Los Angeles 14-of-16 (88%) • California 5-of-7 (71%)' },
      { player: 'Second Quarter Run', team: 'Team Comparison', stat: 'Los Angeles outscored California 18-9 (30-26 Halftime)' }
    ]
  },
  {
    id: 's4-g24-sabrewolves-edge-tigersharks-pierce-record',
    title: 'San Diego Sabrewolves 48, San Jose Tigersharks 43',
    subtitle: 'Andre Creek named Player of the Game with 13 rebounds, 8 points, and 2 blocks as Sabrewolves mount 18-11 fourth-quarter rally to edge Tigersharks 48-43.',
    date: 'Season 4 Recap • Nov 14',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • SoCal Beat',
    readTime: '3 min read',
    youtubeUrl: 'https://www.youtube.com/embed/U4PB1p0-A5M?si=kBVv6HoFduOFIotO',
    imageUrl: aCreekVsSjImg,
    imageCaption: 'Sabrewolves center Andre Creek was named Player of the Game after dominating the interior with 13 rebounds (4-4 FG) and anchoring a 10-block defense as San Diego rallied in the fourth quarter to defeat San Jose 48-43.',
    teams: {
      team1: 'San Diego Sabrewolves',
      team1Id: 'san-diego-sabrewolves',
      score1: 48,
      team2: 'San Jose Tigersharks',
      team2Id: 'san-jose-tigersharks',
      score2: 43,
    },
    quarterScores: [
      { period: 'Q1', team1: 8, team2: 12 },
      { period: 'Q2', team1: 14, team2: 12 },
      { period: 'Q3', team1: 8, team2: 8 },
      { period: 'Q4', team1: 18, team2: 11 },
    ],
    headlineQuote: 'San Jose rookie Malique Pierce broke the league single-game record for Steals with 5. Tigersharks veteran Donald Hardy tied the previous record with 4 of his own. But San Diego center Andre Creek was named Player of the Game after hauling in 13 rebounds, shooting a perfect 4-for-4, and anchoring a 10-block defensive effort to secure a 48-43 home victory.',
    contentParagraphs: [
      'San Diego, CA – In one of the most intense, defense-dominated slugfests in CCH history, the San Diego Sabrewolves (2-3) rallied from a second-half deficit to claim their first home victory of Season 4, grinding out a thrilling 48-43 victory over the San Jose Tigersharks (0-2) on Thursday night at San Diego Arena.',
      'MALIQUE PIERCE BREAKS ALL-TIME RECORD WITH 5 STEALS:\nThe contest featured individual league history as San Jose rookie Malique Pierce broke the CCH single-game record for Steals with 5, putting on an absolute clinic in off-ball anticipation and perimeter disruption despite being held scoreless (0-5 FG). DeAnte Gray held the previous record with 4 back in Season 1 with Golden State. Adding to the Tigersharks\' defensive menace, veteran Donald Hardy tied Gray\'s previous record with 4 steals of his own while pouring in a game-high 15 points (5-9 FG, 3-4 3PT). Together with Gooden (2 STL), Butler (2 STL), and Waters (2 STL), San Jose generated an astounding 15 team steals and forced 20 Sabrewolves turnovers.',
      'SABREWOLVES 4TH-QUARTER SURGE & RIM PROTECTION:\nDespite trailing 24-22 at halftime and 32-30 entering the fourth quarter, San Diego refused to buckle. The Sabrewolves unleashed an 18-11 fourth-quarter run powered by stifling interior defense and massive second-unit depth. San Diego registered an astounding 10 team blocks (Glover 3, Creek 2, Atgusanas 2, Barnes 1, Iverson 1, Sharp 1) and held the Tigersharks to 21% shooting from the floor (11-of-52 FG). The Sabrewolves bench outscored San Jose\'s reserves 23-7, led by Alan Perben\'s 8 points on a perfect 3-of-3 shooting.',
      'ANDRE CREEK NAMED PLAYER OF THE GAME:\nSan Diego completely owned the glass, pulling down 41 defensive rebounds (42 total) to San Jose\'s 25. Sabrewolves center Andre Creek was officially named Player of the Game after a commanding performance on both sides of the ball, racking up a game-high 13 rebounds (4-4 FG, 8 PTS, 2 AST, 2 BLK) without missing a shot from the field. Kirk Barnes paced the Sabrewolves offensively with 12 points (2 triples), helping San Diego salt away the win at the free throw line (8-of-11, 73%) as the Sabrewolves secured their first home victory 48-43.'
    ],
    quotes: [
      {
        speaker: 'Andre Creek',
        title: 'Center • San Diego Sabrewolves (Player of the Game • 8 PTS, 13 REB, 2 BLK, 4-4 FG)',
        quote: 'We knew San Jose was going to gamble and jump passing lanes, and they got 15 steals on us. Coach told us to settle down, protect the rim, and secure every single rebound. We held them to one shot, executed down the stretch, and got our first win at home in front of our fans.'
      },
      {
        speaker: 'Malique Pierce',
        title: 'Forward • San Jose Tigersharks (5 Steals - All-Time CCH Single-Game Record)',
        quote: 'Breaking the steals record means a lot, especially with DeAnte Gray setting the bar in Season 1 and Donald right beside me with 4. We wanted to make every catch difficult and turn defense into fast breaks. But this one hurts because we were right there for three quarters. Their size and shot blocking in the fourth quarter made it tough inside.'
      },
      {
        speaker: 'Jacob Underwood',
        title: 'Head Coach • San Diego Sabrewolves (2-3 Record • First Home Win)',
        quote: 'Andre Creek was the Player of the Game for a reason—he owned the paint, didn\'t miss a shot, grabbed 13 boards, and altered everything around the rim. Our defense held them to 21 percent shooting, our bench gave us 23 huge points, and our 10 team blocks won this game in the fourth quarter.'
      },
      {
        speaker: 'Michael Stauffer',
        title: 'Head Coach • San Jose Tigersharks (0-2 Record)',
        quote: 'Donald Hardy played an exceptional all-around game with 15 points and 4 steals, and Malique Pierce made league history with 5 steals. But when you shoot 21 percent from the field and get out-blocked 10 to zero, it\'s difficult to close out a game on the road. We let this slip away in the fourth quarter.'
      }
    ],
    playerStats: [
      { player: 'Andre Creek', team: 'San Diego Sabrewolves', stat: '★ PLAYER OF THE GAME • 8 PTS (4-4 FG), 13 REB (Game-High), 2 AST, 2 BLK' },
      { player: 'Donald Hardy', team: 'San Jose Tigersharks', stat: '15 PTS (Game-High, 3-4 3PT), 5 REB, 2 AST, 4 STL (Tied Prev Record)' },
      { player: 'Malique Pierce', team: 'San Jose Tigersharks', stat: '5 STL (All-Time CCH Single-Game Record), 3 AST, 2 REB (0 PTS, 0-5 FG)' },
      { player: 'Kirk Barnes', team: 'San Diego Sabrewolves', stat: '12 PTS (Team-High, 5-11 FG, 2-5 3PT), 2 REB, 1 BLK' },
      { player: 'Dell Gooden', team: 'San Jose Tigersharks', stat: '9 PTS, 4 REB, 2 AST, 2 STL (5-7 FT)' },
      { player: 'Andre Creek', team: 'San Diego Sabrewolves', stat: '8 PTS (4-4 FG), 13 REB, 2 AST, 2 BLK' },
      { player: 'Alan Perben', team: 'San Diego Sabrewolves', stat: '8 PTS (3-3 FG, 1-1 3PT), 3 REB, 3 AST (Bench Spark)' },
      { player: 'Dell Butler', team: 'San Jose Tigersharks', stat: '7 PTS, 2 REB, 2 STL (3-4 FT)' },
      { player: 'Rick Glover', team: 'San Diego Sabrewolves', stat: '6 PTS, 2 REB, 3 BLK (2-2 FT)' },
      { player: 'Al Sloan', team: 'San Jose Tigersharks', stat: '5 PTS, 10 REB, 1 AST (5-8 FT)' },
      { player: 'Sabrewolves Bench', team: 'San Diego Sabrewolves', stat: '23 PTS (Perben 8, Glover 6, Washington Jr. 5, Beasley 2, May 2)' },
      { player: 'Team Blocks', team: 'Team Comparison', stat: 'San Diego 10 (Glover 3, Creek 2, Atgusanas 2, Barnes 1, Iverson 1, Sharp 1) • San Jose 0' },
      { player: 'Team Steals', team: 'Team Comparison', stat: 'San Jose 15 (Pierce 5, Hardy 4, Gooden 2, Butler 2, Waters 2) • San Diego 2' },
      { player: 'Rebound Battle', team: 'Team Comparison', stat: 'San Diego 42 (41 DEF) • San Jose 25 (24 DEF)' },
      { player: 'Single-Game Steals Record', team: 'League Milestone', stat: 'Malique Pierce: 5 STL (Previous: DeAnte Gray 4, Donald Hardy 4)' }
    ]
  },
  {
    id: 's4-g23-mad-dogs-rout-knights-boomer',
    title: 'Fresno Mad Dogs 68, San Francisco Knights 55',
    subtitle: 'The Mad Dogs bounce back from their loss to the Dynamics with a decisive victory over the Knights behind Lloyd Boomer\'s 21 points and Geraldo Jones\' double-double.',
    date: 'Season 4 Recap • Nov 13',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • Bay Area Beat',
    readTime: '3 min read',
    youtubeUrl: 'https://www.youtube.com/embed/jQ8U80VCVBk?si=y8Z1FoRbbcB2XTDu',
    imageUrl: boomerVsSf1Img,
    imageCaption: 'Lloyd Boomer led the charge with 21 points (9-of-17 FG) while Geraldo Jones stuffed the stat sheet as the Fresno Mad Dogs dominated the paint and fast break to defeat the San Francisco Knights 68-55.',
    teams: {
      team1: 'Fresno Mad Dogs',
      team1Id: 'fresno-mad-dogs',
      score1: 68,
      team2: 'San Francisco Knights',
      team2Id: 'san-francisco-knights',
      score2: 55,
    },
    quarterScores: [
      { period: 'Q1', team1: 18, team2: 12 },
      { period: 'Q2', team1: 16, team2: 15 },
      { period: 'Q3', team1: 17, team2: 14 },
      { period: 'Q4', team1: 17, team2: 14 },
    ],
    headlineQuote: 'The Mad Dogs bounced back from their loss to the Dynamics with a decisive victory over the Knights. Lloyd Boomer led the charge with 21 points (9-of-17 FG), while Geraldo Jones stuffed the stat sheet with 10 points, 12 rebounds, 4 assists, and 2 steals. The Mad Dogs dominated the paint (28-26) and the fast break (14-7).',
    contentParagraphs: [
      'San Francisco, CA – The Fresno Mad Dogs (4-1) bounced back emphatically from their loss to the Dynamics, securing a decisive 68-55 road victory over the San Francisco Knights (0-5) at San Francisco Arena on Thursday night.',
      'BOOMER LEADS THE CHARGE:\nLloyd Boomer led the charge with 21 points on 9-of-17 shooting from the floor, dictating tempo from the opening tip and answering every San Francisco run with timely baskets inside and in the mid-range.',
      'JONES STUFFS STAT SHEET & INTERIOR DOMINANCE:\nGeraldo Jones stuffed the stat sheet with 10 points, 12 rebounds, 4 assists, and 2 steals, providing relentless energy on both ends of the floor. The Mad Dogs dominated the paint (28-26) and pushed the tempo relentlessly, controlling the fast break by a decisive 14-7 margin.',
      'KNIGHTS RECAP:\nFor the winless Knights (0-5), guard Ed Burks had a tough shooting night (5-of-19 FG) but still finished with 14 points and 6 assists, while Marion Payton added 11 points and 8 rebounds. Erik Higgins chipped in 10 points, but San Francisco could not overcome Fresno\'s transition scoring and interior rebounding.'
    ],
    quotes: [
      {
        speaker: 'Lloyd Boomer',
        title: 'Guard • Fresno Mad Dogs (21 PTS, 9-17 FG)',
        quote: 'We took that Dynamics loss personally and came in determined to set the tone from the opening tip. Geraldo was phenomenal on the glass and our defense got us easy points in transition.'
      },
      {
        speaker: 'Ronnie Flores',
        title: 'Head Coach • Fresno Mad Dogs (4-1 Record)',
        quote: 'That was the response we needed. Bouncing back on the road against a desperate Knights team showed our maturity. Lloyd controlled the flow and Geraldo gave us huge minutes on both ends.'
      },
      {
        speaker: 'Arthur Saunders',
        title: 'Head Coach • San Francisco Knights (0-5 Record)',
        quote: 'Ed Burks and Marion Payton battled all night, but giving up a 14-7 fast break advantage and shooting cold from the perimeter makes it tough to beat a disciplined team like Fresno.'
      }
    ],
    playerStats: [
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '21 PTS, 5 AST, 3 REB (9-17 FG)' },
      { player: 'Geraldo Jones', team: 'Fresno Mad Dogs', stat: '10 PTS, 12 REB, 4 AST, 2 STL (Double-Double)' },
      { player: 'Ed Burks', team: 'San Francisco Knights', stat: '14 PTS, 6 AST, 2 STL (5-19 FG)' },
      { player: 'Marion Payton', team: 'San Francisco Knights', stat: '11 PTS, 8 REB, 1 BLK' },
      { player: 'Erik Higgins', team: 'San Francisco Knights', stat: '10 PTS, 6 REB (5-11 FG)' },
      { player: 'Luke Davidson', team: 'Fresno Mad Dogs', stat: '9 PTS, 7 REB' },
      { player: 'Carson Graham', team: 'Fresno Mad Dogs', stat: '8 PTS, 5 REB, 1 BLK' },
      { player: 'Fast Break Points', team: 'Team Comparison', stat: 'Fresno 14 • San Francisco 7 (+7 FRE)' },
      { player: 'Points in Paint', team: 'Team Comparison', stat: 'Fresno 28 • San Francisco 26 (+2 FRE)' },
      { player: 'Rebound Battle', team: 'Team Comparison', stat: 'Fresno 39 (Jones 12) • San Francisco 36 (Payton 8)' }
    ]
  },
  {
    id: 's4-g22-enterprise-rout-sabrewolves-daugherty',
    title: 'Golden State Enterprise 65, San Diego Sabrewolves 51',
    subtitle: 'Carlton Daugherty drops 31 points (7-12 3PT), Cameron Barkley pulls down 12 rebounds with 3 blocks, and Golden State silences the Sabrewolves in San Diego.',
    date: 'Season 4 Recap • Nov 12',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • SoCal Beat',
    readTime: '3 min read',
    youtubeUrl: 'https://www.youtube.com/embed/sZmDulCp-CY?si=BqXQ1pbiHlVReHCu',
    imageUrl: cDaughertyVsSdImg,
    imageCaption: 'Carlton Daugherty put on an absolute masterclass, dropping 31 points on 11-of-23 shooting and 7 three-pointers to power Golden State Enterprise to a 65-51 road victory over the San Diego Sabrewolves.',
    secondaryImage: kingJordan1Img,
    secondaryImageCaption: 'Sabrewolves star Kirk "King Jordan" Barnes (18 PTS, 4 AST) and Andre Creek (14 PTS, 9 REB) battle Enterprise on their home floor at San Diego Arena.',
    teams: {
      team1: 'Golden State Enterprise',
      team1Id: 'golden-state-enterprise',
      score1: 65,
      team2: 'San Diego Sabrewolves',
      team2Id: 'san-diego-sabrewolves',
      score2: 51,
    },
    quarterScores: [
      { period: 'Q1', team1: 16, team2: 14 },
      { period: 'Q2', team1: 20, team2: 12 },
      { period: 'Q3', team1: 13, team2: 11 },
      { period: 'Q4', team1: 16, team2: 14 },
    ],
    headlineQuote: 'Carlton Daugherty put on an absolute masterclass, dropping 31 points on 11-of-23 shooting (7-of-12 from three-point range) to single-handedly dismantle the Sabrewolves defense in a commanding 65-51 road victory.',
    contentParagraphs: [
      'San Diego, CA – Golden State Enterprise (2-1) delivered an emphatic statement on Wednesday night at San Diego Arena, dismantling the San Diego Sabrewolves (1-3) in a 65-51 road triumph propelled by an unforgettable offensive masterpiece from rookie sensation Carlton Daugherty.',
      'DAUGHERTY MASTERCLASS:\nCarlton Daugherty put on an absolute masterclass, dropping 31 points on 11-of-23 shooting (7-of-12 from three-point range) to single-handedly dismantle the Sabrewolves defense. Daugherty caught fire early and never cooled off, drilling contested step-backs, pull-up jumpers, and transition triples from all angles on the floor to put the contest out of reach.',
      "ENTERPRISE INTERIOR & PLAYMAKING:\nBacking Daugherty's scoring explosion, center Cameron Barkley anchored the interior with 8 points, 12 rebounds, and 3 blocked shots, completely neutralizing San Diego's paint attack. Playmaker Jud Thompson orchestrated the offense with precision, recording 10 points and 6 assists while committing zero turnovers. Chad Bryant added 8 points and 4 rebounds as Golden State outscored San Diego 20-12 in the second quarter to seize total momentum.",
      "SABREWOLVES RECAP:\nFor San Diego (1-3), star guard Kirk Barnes battled for a team-high 18 points on 6-of-14 shooting, 4 assists, and 3 rebounds, while center Andre Creek contributed 14 points, 9 rebounds, and 2 blocks. However, San Diego struggled mightily from long distance (3-of-16 3PT) and could not contain Daugherty's 7-of-12 barrage from beyond the arc as the Sabrewolves suffered their second straight defeat."
    ],
    quotes: [
      {
        speaker: 'Carlton Daugherty',
        title: 'Forward • Golden State Enterprise (31 PTS, 7-12 3PT)',
        quote: 'My teammates set great screens and found me in rhythm. Once that first three went down, the basket looked huge. We wanted to set a tone on the road and Cameron and Jud were unbelievable on both ends.'
      },
      {
        speaker: 'Wyatt Zimmerman',
        title: 'Head Coach • Golden State Enterprise (2-1 Record)',
        quote: "Carlton was completely in the zone. Thirty-one points and seven threes on the road against a tough defense is special. Barkley's 12 rebounds and 3 blocks kept them from getting anything easy inside."
      },
      {
        speaker: 'Jacob Underwood',
        title: 'Head Coach • San Diego Sabrewolves (1-3 Record)',
        quote: "When a scorer like Daugherty gets hot and hits seven threes, you have to run him off the line. We let him get comfortable in the second quarter, and we didn't hit enough shots on our end to keep pace."
      }
    ],
    playerStats: [
      { player: 'Carlton Daugherty', team: 'Golden State Enterprise', stat: '31 PTS, 5 REB, 2 STL (11-23 FG, 7-12 3PT)' },
      { player: 'Kirk Barnes', team: 'San Diego Sabrewolves', stat: '18 PTS, 3 REB, 4 AST (6-14 FG, 2-5 3PT, 4-4 FT)' },
      { player: 'Andre Creek', team: 'San Diego Sabrewolves', stat: '14 PTS, 9 REB, 2 BLK (6-11 FG)' },
      { player: 'Jud Thompson', team: 'Golden State Enterprise', stat: '10 PTS, 6 AST, 2 STL (4-7 FG, 0 TO)' },
      { player: 'Cameron Barkley', team: 'Golden State Enterprise', stat: '8 PTS, 12 REB, 3 BLK (4-8 FG)' },
      { player: 'Chad Bryant', team: 'Golden State Enterprise', stat: '8 PTS, 4 REB (3-7 FG)' },
      { player: 'Wes Taylor', team: 'San Diego Sabrewolves', stat: '7 PTS, 4 REB, 2 STL' },
      { player: 'Lynwood Washington Jr.', team: 'San Diego Sabrewolves', stat: '6 PTS, 2 AST' },
      { player: '3-Point Shooting', team: 'Team Comparison', stat: 'Golden State 9-18 (50%) • San Diego 3-16 (18.8%)' },
      { player: 'Rebounds', team: 'Team Comparison', stat: 'Golden State 38 • San Diego 34 (+4 GSE)' },
      { player: '2nd Quarter Margin', team: 'Team Comparison', stat: 'Golden State 20 • San Diego 12 (+8 GSE)' }
    ]
  },
  {
    id: 's4-g21-dynamics-edge-mad-dogs-rush',
    title: 'Los Angeles Dynamics 59, Fresno Mad Dogs 57',
    subtitle: 'R.J. Rush leads with game-high 23 points (10-10 FT), Reggie Forte adds 12 off the bench, and Mo Alexander grabs 13 boards as LA rallies from 7 down at the break.',
    date: 'Season 4 Recap • Nov 11',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • Central Valley Beat',
    readTime: '3 min read',
    youtubeUrl: 'https://www.youtube.com/embed/fXPrOZMpMBQ?si=vn8IostE2dSEMPZg',
    imageUrl: rjRushVsFresnoImg,
    imageCaption: 'R.J. Rush tallied a game-high 23 points, shooting 10-of-10 from the free throw line, to propel the Los Angeles Dynamics to a gritty 59-57 road comeback over the Fresno Mad Dogs.',
    teams: {
      team1: 'Los Angeles Dynamics',
      team1Id: 'los-angeles-dynamics',
      score1: 59,
      team2: 'Fresno Mad Dogs',
      team2Id: 'fresno-mad-dogs',
      score2: 57,
    },
    quarterScores: [
      { period: 'Q1', team1: 16, team2: 20 },
      { period: 'Q2', team1: 18, team2: 21 },
      { period: 'Q3', team1: 10, team2: 4 },
      { period: 'Q4', team1: 15, team2: 12 },
    ],
    headlineQuote: 'The Dynamics pulled off a gritty upset on the road, handing the Mad Dogs a narrow defeat. Despite trailing 41-34 at halftime, Los Angeles clamped down defensively in the second half, winning the third quarter 10-4 and the fourth 15-12 to steal the game.',
    contentParagraphs: [
      'Fresno, CA – The Los Angeles Dynamics (2-2) pulled off a gritty upset on the road at Save Mart Center, handing the Fresno Mad Dogs (3-1) a narrow 59-57 defeat in a defensive second-half slugfest.',
      'SECOND-HALF CLAMPDOWN:\nDespite trailing 41-34 at halftime, Los Angeles clamped down defensively in the second half, winning the third quarter 10-4 and the fourth 15-12 to steal the game. The Dynamics held Fresno to just 16 total points over the final two periods while forcing contested shots and controlling the glass.',
      'DYNAMICS PRODUCTION:\nR.J. Rush led the way for the Dynamics with a game-high 23 points, hitting 10-of-10 free throws, while Reggie Forte added 12 points off the bench with timely interior scoring and energetic defense. Mo Alexander controlled the glass with 13 rebounds, locking down the paint and preventing second-chance opportunities in the fourth quarter.',
      'MAD DOGS EFFORT:\nFor the Mad Dogs (3-1), newly acquired Luke Davidson was incredibly efficient, scoring 17 points on 7-of-10 shooting (3-of-4 from deep). Despite the loss, Lloyd Boomer finished with 12 points and 5 assists, and Geraldo Jones secured a double-double with 10 points and 10 rebounds.'
    ],
    quotes: [
      {
        speaker: 'R.J. Rush',
        title: 'Guard • Los Angeles Dynamics (23 PTS, 10-10 FT)',
        quote: 'We knew we had to tighten up defensively after giving up 41 in the first half. Winning the third quarter 10-4 set the tone. Reggie Forte was huge off the bench, and Mo controlled the glass down the stretch.'
      },
      {
        speaker: 'Pooh Splitter',
        title: 'Head Coach • Los Angeles Dynamics (2-2 Record)',
        quote: 'That was pure grit. Trailing by seven on the road and holding an undefeated team to 16 points in the entire second half proves what our defense is capable of when we stay disciplined.'
      },
      {
        speaker: 'Ronnie Flores',
        title: 'Head Coach • Fresno Mad Dogs (3-1 Record)',
        quote: 'Luke Davidson gave us great efficiency with 17 points, but scoring four points in the third quarter cost us. Credit to LA; Rush got to the line and went 10-for-10, and they executed when it mattered most.'
      }
    ],
    playerStats: [
      { player: 'R.J. Rush', team: 'Los Angeles Dynamics', stat: '23 PTS, 3 AST, 2 STL (6-14 FG, 10-10 FT)' },
      { player: 'Luke Davidson', team: 'Fresno Mad Dogs', stat: '17 PTS, 4 REB (7-10 FG, 3-4 3PT)' },
      { player: 'Reggie Forte', team: 'Los Angeles Dynamics', stat: '12 PTS, 5 REB, 1 BLK off bench (5-8 FG)' },
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '12 PTS, 5 AST, 3 REB (5-12 FG)' },
      { player: 'Geraldo Jones', team: 'Fresno Mad Dogs', stat: '10 PTS, 10 REB (Double-Double, 4-8 FG)' },
      { player: 'Mo Alexander', team: 'Los Angeles Dynamics', stat: '6 PTS, 13 REB, 2 BLK (10 Def REB)' },
      { player: 'Jack McMichael Jr.', team: 'Los Angeles Dynamics', stat: '8 PTS, 4 AST, 3 REB' },
      { player: 'Carson Graham', team: 'Fresno Mad Dogs', stat: '6 PTS, 4 REB' },
      { player: '2nd-Half Defense', team: 'Team Comparison', stat: 'LA held Fresno to 16 PTS (10-4 Q3, 15-12 Q4)' },
      { player: 'Free Throw Shooting', team: 'Team Comparison', stat: 'LA 15-17 (Rush 10-10) • Fresno 6-8' },
      { player: 'Rebound Battle', team: 'Team Comparison', stat: 'LA 37 (Alexander 13) • Fresno 35 (Jones 10)' }
    ]
  },
  {
    id: 's4-g21-renegades-edge-sabrewolves-dean',
    title: 'Renegades Edge Sabrewolves 60-59 in 4th-Quarter Thriller to Stay Unbeaten at 5-0',
    subtitle: "Jamar Dean scores 18 points, Alonzo Reece adds 12 with clutch free throws, and Oakland mounts an 18-14 fourth-quarter comeback in San Diego to overcome Kirk Barnes' 19 points.",
    date: 'Season 4 Recap • Nov 9',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • SoCal Beat',
    readTime: '3 min read',
    youtubeUrl: 'https://www.youtube.com/embed/JdRXhCSupwM?si=LroEqV-JMzZreXc_',
    imageUrl: jDeanVsSdImg,
    imageCaption: 'Jamar Dean poured in 18 points, 6 rebounds, and 4 assists as the Oakland Renegades rallied in the fourth quarter to edge the San Diego Sabrewolves 60-59 at San Diego Arena.',
    teams: {
      team1: 'Oakland Renegades',
      team1Id: 'oakland-renegades',
      score1: 60,
      team2: 'San Diego Sabrewolves',
      team2Id: 'san-diego-sabrewolves',
      score2: 59,
    },
    quarterScores: [
      { period: 'Q1', team1: 10, team2: 13 },
      { period: 'Q2', team1: 20, team2: 19 },
      { period: 'Q3', team1: 12, team2: 13 },
      { period: 'Q4', team1: 18, team2: 14 },
    ],
    headlineQuote: 'Three turnovers in 32 minutes on the road against a defense that blocked 9 shots is championship poise. Jamar and Alonzo controlled crunch time.',
    contentParagraphs: [
      'San Diego, CA – In one of the most intense, defense-dominated showdowns of Season 4, the visiting Oakland Renegades (5-0) preserved their unblemished record with a nerve-wracking 60-59 victory over the San Diego Sabrewolves (1-2) at San Diego Arena on Sunday night.',
      'FOURTH-QUARTER COMEBACK:\nEntering the fourth quarter trailing 45-42 in a hostile environment, Oakland leaned on their superstar backcourt and textbook ball protection to stage an 18-14 final-period surge. The defining statistic of the game was turnovers: Oakland committed a season-low 3 turnovers across the entire contest while forcing 11 Sabrewolves giveaways. The Renegades transformed those mistakes into 17 crucial points off turnovers (compared to just 4 points off turnovers for San Diego), providing the razor-thin margin needed to secure the one-point win on the road.',
      "RENEGADES PRODUCTION:\nAll-Cali guard Jamar Dean spearheaded Oakland's attack with a team-high 18 points, 6 rebounds (2 offensive), 4 assists, and a steal in 26 minutes of action. Co-star Alonzo Reece orchestrated the late-game offense with supreme poise, delivering 12 points and 5 assists while finishing a flawless 6-of-6 from the free throw line. Rookie big man Carl Marks turned in a stellar, hyper-efficient performance with 11 points (3-of-4 FG, 1-of-1 3PT, 4-of-4 FT) and 5 rebounds. Off the bench, Jaylen Moon provided instant offensive punch with 10 points in just 12 minutes (5-of-9 FG), and center Joshua Bowen anchored the passing lanes with 4 steals and 7 rebounds alongside Andrew Woods (5 points, 2 steals). Oakland shot 13-of-15 (86.7%) from the free throw line as a team.",
      "SABREWOLVES RECAP:\nFor San Diego (1-2), premier scoring maestro Kirk Barnes delivered a sensational display, racking up a game-high 19 points on 5-of-10 shooting, 2-of-4 from downtown, and a perfect 7-of-7 from the charity stripe, plus 5 rebounds, 3 assists, and a block. Anchor center Andre Creek was an intimidating force in the paint with 12 points on 6-of-9 shooting, 7 rebounds, and 3 blocked shots, pacing a Sabrewolves defense that tallied 9 blocks. Reserve guard Lynwood Washington Jr. gave San Diego huge production off the bench with 10 points on 4-of-6 shooting (2-of-2 3PT), Alan Perben added 6 points and 3 assists, and Wes Taylor battled for 4 rebounds, 2 assists, and 2 blocks. However, San Diego's 11 turnovers and inability to slow Oakland's late free-throw parade proved decisive in the final seconds."
    ],
    quotes: [
      {
        speaker: 'Jamar Dean',
        title: 'Guard • Oakland Renegades (18 PTS, 6 REB, 4 AST)',
        quote: 'Playing in San Diego is always a dogfight. They protected the rim with Creek and blocked nine shots, but we never got rattled. We took care of the ball, had only 3 turnovers the whole night, and Alonzo and Carl came up huge at the line.'
      },
      {
        speaker: 'Carson Goodwin',
        title: 'Head Coach • Oakland Renegades (5-0 Record)',
        quote: 'Three turnovers in 32 minutes on the road against a defense that blocked 9 shots is championship poise. Jamar and Alonzo controlled crunch time, and our bench gave us vital minutes when we were down entering the fourth.'
      },
      {
        speaker: 'Jacob Underwood',
        title: 'Head Coach • San Diego Sabrewolves (1-2 Record)',
        quote: 'To hold Oakland to 60 points and 41% shooting and lose by a single point is gut-wrenching. Kirk Barnes and Andre Creek competed at an elite level, but giving up 17 points off our 11 turnovers is what decided the ballgame.'
      }
    ],
    playerStats: [
      { player: 'Kirk Barnes', team: 'San Diego Sabrewolves', stat: '19 PTS, 5 REB, 3 AST, 1 BLK (5-10 FG, 2-4 3PT, 7-7 FT)' },
      { player: 'Jamar Dean', team: 'Oakland Renegades', stat: '18 PTS, 6 REB, 4 AST, 1 STL (7-20 FG, 1-4 3PT, 3-3 FT)' },
      { player: 'Alonzo Reece', team: 'Oakland Renegades', stat: '12 PTS, 5 AST, 2 REB (3-5 FG, 6-6 FT)' },
      { player: 'Andre Creek', team: 'San Diego Sabrewolves', stat: '12 PTS, 7 REB, 3 BLK, 1 STL (6-9 FG)' },
      { player: 'Carl Marks', team: 'Oakland Renegades', stat: '11 PTS, 5 REB, 1 STL (3-4 FG, 1-1 3PT, 4-4 FT)' },
      { player: 'Jaylen Moon', team: 'Oakland Renegades', stat: '10 PTS (5-9 FG in 12 MIN)' },
      { player: 'Lynwood Washington Jr.', team: 'San Diego Sabrewolves', stat: '10 PTS, 1 STL, 1 BLK (4-6 FG, 2-2 3PT)' },
      { player: 'Alan Perben', team: 'San Diego Sabrewolves', stat: '6 PTS, 3 REB, 3 AST, 1 BLK (2-4 FG, 2-3 FT)' },
      { player: 'Andrew Woods', team: 'Oakland Renegades', stat: '5 PTS, 1 REB, 1 AST, 2 STL (2-5 FG, 1-4 3PT)' },
      { player: 'Joshua Bowen', team: 'Oakland Renegades', stat: '4 PTS, 7 REB, 4 STL (2-4 FG)' },
      { player: 'Tingus Atgusanas', team: 'San Diego Sabrewolves', stat: '3 PTS, 2 REB, 2 AST, 1 BLK (1-3 FG, 1-2 FT)' },
      { player: 'Rick Glover', team: 'San Diego Sabrewolves', stat: '3 PTS, 3 REB (1-3 FG, 1-2 FT)' },
      { player: 'Wes Taylor', team: 'San Diego Sabrewolves', stat: '2 PTS, 4 REB, 2 AST, 2 BLK, 1 STL (1-5 FG)' },
      { player: 'Matt Holland', team: 'San Diego Sabrewolves', stat: '2 PTS, 2 REB, 1 AST (1-2 FG)' },
      { player: 'Garrison Iverson', team: 'San Diego Sabrewolves', stat: '2 PTS, 3 REB, 1 AST (1-3 FG)' },
      { player: 'Points Off Turnovers', team: 'Team Comparison', stat: 'Oakland 17 PTS (3 TO) • San Diego 4 PTS (11 TO) [+13 OAK]' },
      { player: 'Free Throw %', team: 'Team Comparison', stat: 'Oakland 13-15 (86.7%) • San Diego 11-14 (78.6%)' },
      { player: 'Turnovers', team: 'Team Comparison', stat: 'Oakland 3 TO • San Diego 11 TO' },
      { player: 'Team Blocks', team: 'Team Comparison', stat: 'San Diego 9 BLK • Oakland 0 BLK' },
      { player: 'Bench Points', team: 'Team Comparison', stat: 'San Diego 21 PTS • Oakland 10 PTS' }
    ]
  },
  {
    id: 's4-g20-reds-rout-knights-marai',
    title: "Marai's 18 & 14 Double-Double Anchors Reds in 64-49 Rout Over Knights",
    subtitle: 'Andor Marai posts 18 points, 14 rebounds, and 3 assists while California shoots 51% from the field and dominates the boards to drop San Francisco to 0-4.',
    date: 'Season 4 Recap • Nov 9',
    season: 4,
    category: 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • SoCal Beat',
    readTime: '3 min read',
    youtubeUrl: 'https://www.youtube.com/embed/cHJfZTom0GU?si=fvuu2sTPlT1MeK8A',
    imageUrl: maraiVsSfImg,
    imageCaption: 'Andor Marai registered 18 points, 14 rebounds, 3 assists, 2 steals, and 1 block to lead the California Reds to a convincing 64-49 home victory over the San Francisco Knights.',
    teams: {
      team1: 'California Reds',
      team1Id: 'california-reds',
      score1: 64,
      team2: 'San Francisco Knights',
      team2Id: 'san-francisco-knights',
      score2: 49,
    },
    quarterScores: [
      { period: 'Q1', team1: 18, team2: 8 },
      { period: 'Q2', team1: 18, team2: 12 },
      { period: 'Q3', team1: 15, team2: 15 },
      { period: 'Q4', team1: 13, team2: 14 },
    ],
    headlineQuote: 'Andor Marai controlled both ends of the floor tonight. When he commands the glass with 14 rebounds and we shoot over 50%, we establish our signature physical brand.',
    contentParagraphs: [
      'Inglewood, CA – The California Reds (4-3) continued their positive momentum on Sunday night, pulling away early and playing suffocating halfcourt defense to secure a comfortable 64-49 home victory over the winless San Francisco Knights (0-4) at the Forum.',
      'Hungarian center Andor Marai was dominant in the paint, recording a massive double-double with 18 points on 8-of-15 shooting, a game-high 14 rebounds (2 offensive, 12 defensive), 3 assists, 2 steals, and a block in 28 minutes. California established an 18-8 lead in the opening period and maintained a double-digit cushion throughout the evening, shooting an efficient 51% (27-of-53) from the floor and 40% (6-of-15) from three-point range.',
      'SUPPORTING PRODUCTION:\nForward Donald Rodman provided steady frontcourt muscle with 11 points and 7 rebounds on 5-of-8 shooting. Guard Stan Roberts contributed 10 points (2-of-4 3PT) and 3 assists, while reserve Jadon Gordon provided instant energy off the bench with 10 points, 5 rebounds, and 3 steals in only 12 minutes. Kyle Robinson sank two triples for 8 points, and Malik Holman orchestrated the offense with 6 assists and 7 rebounds.',
      'KNIGHTS RECAP:\nFor San Francisco (0-4), Ed Burks paced the offense with 12 points, 2 rebounds, 2 assists, and 2 steals. Dexter Cage and Marion Payton chipped in 7 points apiece off the bench, with Payton grabbing 4 steals in just 6 minutes of action. Nelson Battle added 6 points on two 3-pointers, and center Marty Dunn contributed 5 points, 6 rebounds, and a game-high 3 blocks. However, the Knights were held to just 33% shooting (18-of-55) and 24% from beyond the arc (4-of-17).'
    ],
    quotes: [
      {
        speaker: 'Andor Marai',
        title: 'Center • California Reds (18 PTS, 14 REB)',
        quote: 'We wanted to establish our physical presence on the glass right from the tip. Our guards did a tremendous job finding me in good post spots, and our defensive rotations were sharp all night.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds (4-3 Record)',
        quote: 'Andor Marai controlled both ends of the floor tonight. When he commands the glass with 14 rebounds and we shoot over 50%, we establish our signature physical brand.'
      },
      {
        speaker: 'Zack Randle',
        title: 'Head Coach • San Francisco Knights (0-4 Record)',
        quote: 'You cannot spot a team like California an 18-8 first quarter deficit and expect to claw back on their home floor. We struggled to finish at the rim against Marai and gave up too many high-percentage looks.'
      }
    ],
    playerStats: [
      { player: 'Andor Marai', team: 'California Reds', stat: '18 PTS, 14 REB, 3 AST, 2 STL, 1 BLK (8-15 FG, 1-1 3PT, 1-1 FT)' },
      { player: 'Donald Rodman', team: 'California Reds', stat: '11 PTS, 7 REB (5-8 FG, 1-3 3PT)' },
      { player: 'Stan Roberts', team: 'California Reds', stat: '10 PTS, 2 REB, 3 AST, 1 STL (4-9 FG, 2-4 3PT)' },
      { player: 'Jadon Gordon', team: 'California Reds', stat: '10 PTS, 5 REB, 3 STL (4-6 FG, 2-4 FT)' },
      { player: 'Kyle Robinson', team: 'California Reds', stat: '8 PTS, 3 AST (3-5 FG, 2-3 3PT)' },
      { player: 'Don Irving', team: 'California Reds', stat: '3 PTS, 3 REB, 1 AST, 1 STL (1-2 FG, 1-2 FT)' },
      { player: 'Malik Holman', team: 'California Reds', stat: '2 PTS, 7 REB, 6 AST (1-2 FG)' },
      { player: 'Ronnie Pierce', team: 'California Reds', stat: '2 PTS, 1 STL (1-1 FG)' },
      { player: 'Ed Burks', team: 'San Francisco Knights', stat: '12 PTS, 2 REB, 2 AST, 2 STL (4-15 FG, 2-8 3PT, 2-2 FT)' },
      { player: 'Dexter Cage', team: 'San Francisco Knights', stat: '7 PTS, 2 REB, 4 AST, 1 STL (3-6 FG, 1-1 FT)' },
      { player: 'Marion Payton', team: 'San Francisco Knights', stat: '7 PTS, 2 REB, 4 STL (3-3 FG, 1-2 FT)' },
      { player: 'Nelson Battle', team: 'San Francisco Knights', stat: '6 PTS, 2 REB (2-7 FG, 2-4 3PT)' },
      { player: 'Marty Dunn', team: 'San Francisco Knights', stat: '5 PTS, 6 REB, 1 STL, 3 BLK (2-7 FG, 1-2 FT)' },
      { player: 'Damian Gilmore', team: 'San Francisco Knights', stat: '3 PTS, 4 REB, 1 STL, 1 BLK (0-5 FG, 3-4 FT)' },
      { player: 'Gheorghe Stefan', team: 'San Francisco Knights', stat: '3 PTS, 2 REB, 1 AST (1-4 FG, 1-1 FT)' },
      { player: 'Donnie Anderson', team: 'San Francisco Knights', stat: '2 PTS, 1 REB, 3 AST, 1 STL (1-3 FG)' },
      { player: 'Erik Higgins', team: 'San Francisco Knights', stat: '2 PTS, 4 REB, 1 AST, 2 STL (1-4 FG)' },
      { player: 'Martin Tinsley', team: 'San Francisco Knights', stat: '2 PTS, 1 REB (1-1 FG)' },
      { player: 'Field Goal %', team: 'Team Comparison', stat: 'California 27-53 (51%) • San Francisco 18-55 (33%)' },
      { player: 'Rebounds', team: 'Team Comparison', stat: 'California 41 REB (5 OFF, 36 DEF) • San Francisco 28 REB (4 OFF, 24 DEF)' },
      { player: 'Assists / Turnovers', team: 'Team Comparison', stat: 'California 19 AST, 13 TO • San Francisco 12 AST, 9 TO' }
    ]
  },
  {
    id: 's4-g18-sabrewolves-stifle-knights-creek',
    title: "Creek's Flawless 23-Point Masterclass Lifts Sabrewolves Past Knights 61-48 for First Win",
    subtitle: 'Andre Creek shoots a scorching 11-of-12 from the floor for 23 points and 6 rebounds as San Diego pulls away in the second half to defeat San Francisco 61-48.',
    date: 'Season 4 Recap • Nov 7',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Bay Area Beat',
    readTime: '3 min read',
    imageUrl: sdReboundS4Img,
    imageCaption: 'Andre Creek connected on 11-of-12 field goal attempts for a game-high 23 points and 6 rebounds as the San Diego Sabrewolves captured their first win of Season 4, 61-48 over San Francisco.',
    teams: {
      team1: 'San Diego Sabrewolves',
      team1Id: 'san-diego-sabrewolves',
      score1: 61,
      team2: 'San Francisco Knights',
      team2Id: 'san-francisco-knights',
      score2: 48,
    },
    quarterScores: [
      { period: 'Q1', team1: 13, team2: 16 },
      { period: 'Q2', team1: 11, team2: 8 },
      { period: 'Q3', team1: 23, team2: 15 },
      { period: 'Q4', team1: 14, team2: 9 },
    ],
    headlineQuote: 'Andre Creek was practically automatic tonight. When your leading scorer goes 11-of-12 from the field, everything else flows naturally on offense.',
    contentParagraphs: [
      'San Francisco – The San Diego Sabrewolves secured their first victory of Season 4 on Friday night, holding the San Francisco Knights to just 48 points in a disciplined 61-48 road win at the Bill Graham Civic Auditorium.',
      'Forward Andre Creek was the undisputed star of the evening, putting on a clinic in mid-range and interior scoring with 23 points on 11-of-12 shooting (91.7% FG) to go along with 6 rebounds and a block. San Diego controlled the second half with a 23-15 third quarter push, exploiting their size and transition opportunities (13 fast break points to SF’s 4, and 38 paint points to 18).',
      'SUPPORTING PRODUCTION:\nAlan Perben gave San Diego 9 points and 3 rebounds, while veteran playmaker Kirk Barnes dished out a game-high 6 assists with 8 points (2-of-3 3PT). Garrison Iverson contributed 7 points and 4 rebounds, while Lynwood Washington Jr. swatted 2 blocks. On the perimeter, Rick Glover made huge defensive plays, collecting 4 steals in the second half.',
      'KNIGHTS RECAP:\nFor San Francisco (0-3), Damian Gilmore led the scoring with 11 points (6-8 FT) and 2 blocks, while Erik Higgins matched him with 11 points on 5-of-8 shooting. Marion Payton pulled down 6 rebounds and Gheorghe Stefan grabbed 5 boards. However, the Knights struggled from outside (4-of-17, 24% 3PT) and turned the ball over 16 times against San Diego’s active passing-lane defense.'
    ],
    quotes: [
      {
        speaker: 'Andre Creek',
        title: 'Forward • San Diego Sabrewolves (23 PTS, 11-12 FG)',
        quote: 'My teammates found me in rhythm and in spots where I could attack quickly. We needed this win to bounce back after the opener, and our second-half defense was locked in.'
      },
      {
        speaker: 'Jacob Underwood',
        title: 'Head Coach • San Diego Sabrewolves (1-1 Record)',
        quote: 'Andre Creek was practically automatic tonight. We defended with discipline, limited them to 18 paint points, and executed our halfcourt sets.'
      },
      {
        speaker: 'Zack Randle',
        title: 'Head Coach • San Francisco Knights (0-3 Record)',
        quote: 'Creek hurt us in the high post all night. We had open looks in the third quarter that didn’t fall, and you can’t give up 38 points in the paint when shooting 35%.'
      }
    ],
    playerStats: [
      { player: 'Andre Creek', team: 'San Diego Sabrewolves', stat: '23 PTS, 6 REB, 1 BLK (11-12 FG, 1-2 FT)' },
      { player: 'Alan Perben', team: 'San Diego Sabrewolves', stat: '9 PTS, 3 REB, 1 AST, 1 STL, 1 BLK (4-8 FG, 1-2 3PT)' },
      { player: 'Kirk Barnes', team: 'San Diego Sabrewolves', stat: '8 PTS, 6 AST, 1 REB, 1 BLK (3-9 FG, 2-3 3PT)' },
      { player: 'Garrison Iverson', team: 'San Diego Sabrewolves', stat: '7 PTS, 4 REB, 1 STL (3-6 FG, 1-2 FT)' },
      { player: 'Lynwood Washington Jr.', team: 'San Diego Sabrewolves', stat: '6 PTS, 2 BLK, 1 AST (2-7 FG, 2-2 FT)' },
      { player: 'Wes Taylor', team: 'San Diego Sabrewolves', stat: '3 PTS, 5 AST, 3 REB (1-4 FG, 1-2 FT)' },
      { player: 'Tingus Atgusanas', team: 'San Diego Sabrewolves', stat: '2 PTS, 7 REB, 3 AST, 2 STL' },
      { player: 'Rick Glover', team: 'San Diego Sabrewolves', stat: '2 PTS, 4 REB, 4 STL, 1 AST' },
      { player: 'Damian Gilmore', team: 'San Francisco Knights', stat: '11 PTS, 2 STL, 2 BLK (2-5 FG, 6-8 FT)' },
      { player: 'Erik Higgins', team: 'San Francisco Knights', stat: '11 PTS, 3 REB, 2 STL, 1 BLK (5-8 FG)' },
      { player: 'Marty Dunn', team: 'San Francisco Knights', stat: '7 PTS, 4 REB, 1 STL (3-4 FG)' },
      { player: 'Donnie Anderson', team: 'San Francisco Knights', stat: '6 PTS, 4 AST, 3 STL, 1 BLK' },
      { player: 'Points in Paint', team: 'Team Comparison', stat: 'San Diego 38 PTS • San Francisco 18 PTS (+20 SD)' },
      { player: 'Fast Break Points', team: 'Team Comparison', stat: 'San Diego 13 PTS • San Francisco 4 PTS (+9 SD)' }
    ]
  },
  {
    id: 's4-g17-strykers-blowout-dynamics-hinton',
    title: 'Strykers Dismantle Dynamics 82-58 in Marquee Clash to Remain Undefeated at 4-0',
    subtitle: 'San Diego opens with an overpowering 28-8 first quarter, generating 29 fast break points and 11 steals to cruise past Los Angeles 82-58 behind A.J. Hinton’s 18 points.',
    date: 'Season 4 Recap • Nov 5',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Southern Cali Beat',
    readTime: '4 min read',
    imageUrl: hintonVsJmjS4Img,
    imageCaption: 'A.J. Hinton scored 18 points with 6 rebounds and 3 steals as the San Diego Strykers unleashed a 28-8 opening blitz to crush the LA Dynamics 82-58.',
    teams: {
      team1: 'Los Angeles Dynamics',
      team1Id: 'los-angeles-dynamics',
      score1: 58,
      team2: 'San Diego Strykers',
      team2Id: 'san-diego-strykers',
      score2: 82,
    },
    quarterScores: [
      { period: 'Q1', team1: 8, team2: 28 },
      { period: 'Q2', team1: 10, team2: 18 },
      { period: 'Q3', team1: 19, team2: 13 },
      { period: 'Q4', team1: 21, team2: 23 },
    ],
    headlineQuote: 'Our defensive intensity in the first 12 minutes set the tone. 29 fast-break points and only 3 turnovers all night is championship basketball.',
    contentParagraphs: [
      'San Diego – In one of the most anticipated matchups of the young Season 4 calendar, the San Diego Strykers made a resounding statement, dominating the Los Angeles Dynamics 82-58 in front of a capacity crowd at San Diego Arena.',
      'The Strykers blew the game wide open in the opening quarter with a devastating 28-8 blitz, converting defensive pressure into instantaneous transition offense. San Diego scored an astounding 29 fast-break points and dished out 23 assists on 33 made field goals while committing just 3 turnovers all game.',
      'BALANCED STRIKE FORCE:\nA.J. Hinton led the way with 18 points (8-14 FG, 2 3PM), 6 rebounds, and 3 steals. DeAnte Gray delivered an efficient 15 points (6-10 FG, 2-3 3PT) and 6 boards, while Ray "Gambino" Gamble controlled the tempo with 14 points and 4 assists. In the frontcourt, Johnny Galloway and Carl Marshall chipped in 8 points apiece.',
      'DYNAMICS HIGHLIGHTS:\nLos Angeles (1-2) fought back in the second half behind rookie guard R.J. Rush, who posted 19 points and went a perfect 7-of-7 from the foul line. Jack McMichael Jr. (14 PTS, 7-7 FT) and Mo Alexander (14 PTS, 5 REB, 2 BLK, 7-11 FG) provided solid interior punch, but the early 29-point deficit proved insurmountable against the league\'s top defense.'
    ],
    quotes: [
      {
        speaker: 'A.J. Hinton',
        title: 'Guard • San Diego Strykers (18 PTS, 6 REB, 3 STL)',
        quote: 'We wanted to set the tone immediately. When we run the floor and share the ball like we did in that first quarter, we are extremely tough to stop.'
      },
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers (4-0 Record)',
        quote: 'Our defensive intensity in the first 12 minutes set the tone. 29 fast-break points and only 3 turnovers all night is championship basketball.'
      },
      {
        speaker: 'Pooh Splitter',
        title: 'Head Coach • Los Angeles Dynamics (1-2 Record)',
        quote: 'You cannot spot the Strykers a 20-point first quarter on their home floor. We battled in the second half, but the early turnovers cost us.'
      }
    ],
    playerStats: [
      { player: 'A.J. Hinton', team: 'San Diego Strykers', stat: '18 PTS, 6 REB, 3 STL, 2 AST, 1 BLK (8-14 FG, 2-6 3PT)' },
      { player: 'DeAnte Gray', team: 'San Diego Strykers', stat: '15 PTS, 6 REB, 3 AST, 1 BLK (6-10 FG, 2-3 3PT)' },
      { player: 'Ray Gambino Gamble', team: 'San Diego Strykers', stat: '14 PTS, 4 AST, 3 REB, 1 STL (6-14 FG)' },
      { player: 'Johnny Galloway', team: 'San Diego Strykers', stat: '8 PTS, 4 REB, 1 AST (3-4 FG, 1-1 3PT)' },
      { player: 'Carl Marshall', team: 'San Diego Strykers', stat: '8 PTS, 4 AST, 3 REB, 1 STL, 1 BLK (4-6 FG)' },
      { player: 'Joe Grantham', team: 'San Diego Strykers', stat: '6 PTS, 5 AST, 3 REB, 3 STL (4-4 FT)' },
      { player: 'Milo Novak', team: 'San Diego Strykers', stat: '6 PTS, 1 REB (3-3 FG)' },
      { player: 'Lance Nixon', team: 'San Diego Strykers', stat: '4 PTS, 2 AST (2-2 FT)' },
      { player: 'R.J. Rush', team: 'Los Angeles Dynamics', stat: '19 PTS, 2 AST, 1 REB, 1 BLK (6-13 FG, 7-7 FT)' },
      { player: 'Jack McMichael Jr.', team: 'Los Angeles Dynamics', stat: '14 PTS, 4 REB, 1 AST (3-5 FG, 1-1 3PT, 7-7 FT)' },
      { player: 'Mo Alexander', team: 'Los Angeles Dynamics', stat: '14 PTS, 5 REB, 3 AST, 2 BLK (7-11 FG)' },
      { player: 'Uwe Kramer', team: 'Los Angeles Dynamics', stat: '5 PTS, 3 REB (1-3 FG, 2-2 FT)' },
      { player: 'Fast Break Points', team: 'Team Comparison', stat: 'San Diego 29 PTS • LA Dynamics 10 PTS (+19 SDS)' },
      { player: 'Turnovers', team: 'Team Comparison', stat: 'San Diego 3 TOs • LA Dynamics 13 TOs (+10 SDS)' }
    ]
  },
  {
    id: 's4-update-renegades-reign-supreme-weekly-honors',
    title: 'Season 4 Update: Strykers & Renegades Undefeated at 4-0, Sabrewolves Break Through',
    subtitle: 'San Diego and Oakland share the top spot at 4-0, Fresno stays unbeaten at 3-0, Sabrewolves capture their first win behind Creek’s 23, and the standings tighten.',
    date: 'Season 4 Official League Update • Nov 8',
    season: 4,
    category: 'feature',
    featured: true,
    author: 'CCH League Office & Editorial Desk',
    readTime: '4 min read',
    imageUrl: ajHinton99Img,
    imageCaption: 'The San Diego Strykers moved to 4-0 behind an 82-58 blowout over LA Dynamics, sharing the league’s top record with the 4-0 Oakland Renegades.',
    headlineQuote: 'The battle for the top of the CCH standings is electrifying, with San Diego and Oakland setting the pace at 4-0.',
    contentParagraphs: [
      'CALIFORNIA — Season 4 action has reached full throttle across the California Champions Hoop circuit. Two powerhouses stand atop the conference ladders at 4-0: the San Diego Strykers (South #1) and the Oakland Renegades (North #1). Meanwhile, the Fresno Mad Dogs are lurking right behind at 3-0, and the San Diego Sabrewolves have broken through for their first win of the campaign.',
      'STANDINGS & CONFERENCE BREAKDOWN:\n1. San Diego Strykers (4-0, -- GB, 80.5 PPG, 50.0 OPP, +30.5 DIFF)\n2. Oakland Renegades (4-0, -- GB, 67.0 PPG, 50.3 OPP, +16.8 DIFF)\n3. Fresno Mad Dogs (3-0, 0.5 GB, 68.3 PPG, 58.7 OPP, +9.7 DIFF)\n4. California Reds (3-3, 2.0 GB, 60.0 PPG, 67.0 OPP, -7.0 DIFF)\n5. Golden State Enterprise (1-1, 2.0 GB, 70.0 PPG, 70.0 OPP, 0.0 DIFF)\n6. San Diego Sabrewolves (1-1, 2.0 GB, 58.0 PPG, 62.5 OPP, -4.5 DIFF)\n7. Los Angeles Dynamics (1-2, 2.5 GB, 63.7 PPG, 66.0 OPP, -2.3 DIFF)\n8. Anaheim Admirals (1-2, 2.5 GB, 49.3 PPG, 69.3 OPP, -20.0 DIFF)\n9. San Jose Tigersharks (0-1, 2.5 GB, 53.0 PPG, 59.0 OPP, -6.0 DIFF)\n10. Long Beach Vipers (0-2, 3.0 GB, 48.0 PPG, 60.5 OPP, -12.5 DIFF)\n11. San Francisco Knights (0-3, 3.5 GB, 50.7 PPG, 61.0 OPP, -10.3 DIFF)\n12. Sacramento Stallions (0-3, 3.5 GB, 47.3 PPG, 60.0 OPP, -12.7 DIFF)',
      'LATEST GAMES RECAPS:\n• San Diego Strykers 82, Los Angeles Dynamics 58: The Strykers blew open the showdown with a 28-8 first-quarter barrage, forcing 13 turnovers and pouring in 29 fast-break points. A.J. Hinton scored 18 points with 6 rebounds and 3 steals, DeAnte Gray tallied 15 points, and Ray Gamble added 14. For LA (1-2), R.J. Rush led with 19 points (7-7 FT) and Jack McMichael Jr. and Mo Alexander added 14 apiece.\n• San Diego Sabrewolves 61, San Francisco Knights 48: Andre Creek delivered one of the most efficient scoring performances of the season, scoring 23 points on 11-of-12 shooting (91.7% FG) with 6 rebounds to give San Diego its first win. Kirk Barnes added 8 points and 6 assists. For San Francisco (0-3), Damian Gilmore and Erik Higgins scored 11 points each.\n• Fresno Mad Dogs 82, Golden State Enterprise 75: Lloyd Boomer dropped 26 points with 8 assists, while newly signed Luke Davidson notched a 12-point, 10-rebound double-double in his Fresno debut.\n• Anaheim Admirals 56, San Francisco Knights 52: Stephan Sirven (18 PTS) and Kirk Tinsley (16 PTS, 4 3PM) delivered Anaheim’s first win of the season.'
    ],
    quotes: [
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers (4-0 Record)',
        quote: 'We are clicking on all cylinders right now, but we know every team is bringing their best shot against us.'
      },
      {
        speaker: 'Jacob Underwood',
        title: 'Head Coach • San Diego Sabrewolves (1-1 Record)',
        quote: 'Getting this first win in San Francisco is huge for our confidence. Andre Creek gave us tremendous interior punch.'
      }
    ],
    playerStats: [
      { player: 'Andre Creek', team: 'San Diego Sabrewolves', stat: '23 PTS, 6 REB (11-12 FG vs Knights)' },
      { player: 'A.J. Hinton', team: 'San Diego Strykers', stat: '18 PTS, 6 REB, 3 STL vs LA Dynamics' },
      { player: 'R.J. Rush', team: 'Los Angeles Dynamics', stat: '19 PTS, 7/7 FT vs SD Strykers' },
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '26 PTS, 8 AST, 3 STL vs Enterprise' }
    ]
  },
  {
    id: 's4-g16-mad-dogs-outlast-enterprise-boomer',
    title: 'Boomer Drops 26 & 8 AST as Mad Dogs Stay Unbeaten at 3-0 in 82-75 Thriller Over Enterprise',
    subtitle: 'Lloyd Boomer orchestrates an electric 82-75 road victory with 26 points and 8 assists, while newly acquired forward Luke Davidson records a 12-point, 10-rebound double-double in his Fresno debut.',
    date: 'Season 4 Recap • Nov 5',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Central Valley Beat',
    readTime: '3 min read',
    imageUrl: boomerVsGsImg,
    imageCaption: 'Lloyd Boomer scored 26 points with 8 assists and 3 steals as the Fresno Mad Dogs outlasted Golden State 82-75 to stay undefeated at 3-0.',
    teams: {
      team1: 'Fresno Mad Dogs',
      team1Id: 'fresno-mad-dogs',
      score1: 82,
      team2: 'Golden State Enterprise',
      team2Id: 'golden-state-enterprise',
      score2: 75,
    },
    quarterScores: [
      { period: 'Q1', team1: 22, team2: 19 },
      { period: 'Q2', team1: 20, team2: 18 },
      { period: 'Q3', team1: 19, team2: 20 },
      { period: 'Q4', team1: 21, team2: 18 },
    ],
    headlineQuote: 'Lloyd Boomer was masterful down the stretch, orchestrating our transition attack and finding open looks whenever Enterprise mounted a run.',
    contentParagraphs: [
      'Golden State – The Fresno Mad Dogs remained undefeated at 3-0, securing a gritty 82-75 road victory over Golden State Enterprise in a high-octane battle between two of the league’s most explosive perimeter offenses.',
      'Rookie sensation Lloyd Boomer put on a playmaking clinic, dropping 26 points on 10-of-17 shooting while dishing out 8 assists and picking up 3 steals. Fresno received an immediate boost from newly signed rookie forward Luke Davidson (6\'9", Nebraska), who dominated the glass with a 12-point, 10-rebound double-double in his Mad Dogs debut.',
      'FOURTH-QUARTER POISE:\nJud Drew added 13 points and 5 rebounds, including a clutch corner three with 1:14 remaining to put Fresno ahead by two possessions. Carson Graham anchored the interior defense with 8 points, 7 rebounds, and 2 blocks.',
      'ENTERPRISE RECAP:\nFor Golden State (1-1), #1 overall draft pick Carlton Daugherty scored 18 points on four three-pointers, while Jud Thompson contributed 17 points and 6 assists. Cameron Barkley posted 14 points and 8 rebounds, but Enterprise was unable to contain Fresno\'s fast-break scoring (22-12 in transition).'
    ],
    quotes: [
      {
        speaker: 'Lloyd Boomer',
        title: 'Guard • Fresno Mad Dogs (26 PTS, 8 AST, 3 STL)',
        quote: 'We knew this would be a hostile environment against a very talented Enterprise team. Luke Davidson gave us a huge physical presence inside and we executed our sets down the stretch.'
      },
      {
        speaker: 'Luke Davidson',
        title: 'Forward • Fresno Mad Dogs (12 PTS, 10 REB Debut)',
        quote: 'Coach Flores and the guys welcomed me with open arms. When Boomer drives, he pulls so much gravity that all I have to do is crash the boards and finish inside.'
      },
      {
        speaker: 'Ronnie Flores',
        title: 'Head Coach • Fresno Mad Dogs (3-0 Record)',
        quote: 'Lloyd Boomer was masterful down the stretch. He controlled the game tempo, made the right reads, and our defense got the necessary stops late.'
      },
      {
        speaker: 'Wyatt Zimmerman',
        title: 'Head Coach • Golden State Enterprise (1-1 Record)',
        quote: 'Boomer is special in the open floor. We made runs in the second half, but Davidson hurt us on the offensive glass and we gave up too many transition points.'
      }
    ],
    playerStats: [
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '26 PTS, 8 AST, 5 REB, 3 STL (10-17 FG, 2-5 3PT, 4-4 FT)' },
      { player: 'Luke Davidson', team: 'Fresno Mad Dogs', stat: '12 PTS, 10 REB, 1 BLK (Debut Double-Double, 5-8 FG)' },
      { player: 'Jud Drew', team: 'Fresno Mad Dogs', stat: '13 PTS, 5 REB, 2 AST (5-9 FG, 2-3 3PT)' },
      { player: 'Carson Graham', team: 'Fresno Mad Dogs', stat: '8 PTS, 7 REB, 2 BLK, 2 STL' },
      { player: 'Carlton Daugherty', team: 'Golden State Enterprise', stat: '18 PTS, 4 REB, 3 AST (4-8 3PT)' },
      { player: 'Jud Thompson', team: 'Golden State Enterprise', stat: '17 PTS, 6 AST, 3 REB (7-13 FG)' },
      { player: 'Cameron Barkley', team: 'Golden State Enterprise', stat: '14 PTS, 8 REB, 2 BLK (6-11 FG)' },
      { player: 'Fast Break Points', team: 'Team Stats', stat: 'Fresno 22 PTS • Golden State 12 PTS (+10 FRE)' },
      { player: 'Fresno Mad Dogs', team: 'Team Record', stat: '3-0 Overall • Undefeated Start' }
    ]
  },
  {
    id: 's4-g15-admirals-edge-knights-first-win',
    title: 'Admirals Capture Season-First Victory Behind Sirven and Tinsley in 56-52 Nailbiter Over Knights',
    subtitle: 'Stephan Sirven scores 18 points (6-of-6 FT) and Kirk Tinsley drains 4-of-5 three-pointers for 16 points as Anaheim notches its first win of Season 4.',
    date: 'Season 4 Recap • Nov 2',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Southern Cali Beat',
    readTime: '3 min read',
    imageUrl: ktVsSfImg,
    imageCaption: 'Kirk Tinsley connected on 4-of-5 from deep for 16 points and Stephan Sirven scored 18 as the Anaheim Admirals captured their first win of the season, 56-52 over San Francisco.',
    teams: {
      team1: 'San Francisco Knights',
      team1Id: 'san-francisco-knights',
      score1: 52,
      team2: 'Anaheim Admirals',
      team2Id: 'anaheim-admirals',
      score2: 56,
    },
    quarterScores: [
      { period: 'Q1', team1: 12, team2: 15 },
      { period: 'Q2', team1: 14, team2: 13 },
      { period: 'Q3', team1: 11, team2: 16 },
      { period: 'Q4', team1: 15, team2: 12 },
    ],
    headlineQuote: 'Kirk Tinsley gave us the perimeter spark we desperately needed, and Stephan Sirven sealed the game at the charity stripe.',
    contentParagraphs: [
      'Anaheim, CA – The Anaheim Admirals broke through for their first victory of Season 4, holding off the San Francisco Knights in a tense 56-52 finish behind the clutch perimeter shooting of Kirk Tinsley and steady scoring from Stephan Sirven.',
      'Sirven led Anaheim with 18 points, converting a perfect 6-of-6 from the free throw line in the fourth quarter to keep the Knights at bay. Sharpshooter Kirk Tinsley provided an offensive jolt, pouring in 16 points on an ultra-efficient 4-of-5 shooting from beyond the three-point arc.',
      'DEFENSIVE STAND & CRUNCH TIME:\nAnaheim (1-2) locked down defensively in the third quarter (16-11), denying paint penetration and forcing 14 San Francisco turnovers. Center Barry Nelson grabbed 8 rebounds and blocked 2 shots to anchor the backline.',
      'KNIGHTS HEARTBREAK:\nFor San Francisco (0-2), Erik Higgins led the charge with a 16-point, 9-rebound performance, while Marion Payton chipped in 10 points and 11 rebounds. Despite out-rebounding Anaheim 39-32, the Knights were unable to overcome a 3-of-15 shooting slump from three-point range.'
    ],
    quotes: [
      {
        speaker: 'Stephan Sirven',
        title: 'Guard • Anaheim Admirals (18 PTS, 6-6 FT)',
        quote: 'Getting that first win off our backs is huge. We stayed disciplined, communicated on defensive switches, and trusted our sets down the stretch.'
      },
      {
        speaker: 'Kirk Tinsley',
        title: 'Guard • Anaheim Admirals (16 PTS, 4-5 3PT)',
        quote: 'My teammates found me in rhythm on the perimeter. Knocking down those threes early gave our whole team confidence.'
      },
      {
        speaker: 'Sam Porter',
        title: 'Head Coach • Anaheim Admirals (1-2 Record)',
        quote: 'Kirk Tinsley gave us the perimeter spark we needed, and Sirven closed it out with veteran leadership. This is the defensive standard we want moving forward.'
      },
      {
        speaker: 'Zack Randle',
        title: 'Head Coach • San Francisco Knights (0-2 Record)',
        quote: 'We fought hard on the glass, but shooting 20% from three and turning it over 14 times makes it very difficult to win close games on the road.'
      }
    ],
    playerStats: [
      { player: 'Stephan Sirven', team: 'Anaheim Admirals', stat: '18 PTS, 4 REB, 3 AST (6-6 FT, 5-11 FG)' },
      { player: 'Kirk Tinsley', team: 'Anaheim Admirals', stat: '16 PTS, 3 REB, 2 AST (4-5 3PT, 6-9 FG)' },
      { player: 'Barry Nelson', team: 'Anaheim Admirals', stat: '6 PTS, 8 REB, 2 BLK, 1 STL' },
      { player: 'Erik Higgins', team: 'San Francisco Knights', stat: '16 PTS, 9 REB, 2 BLK (7-13 FG)' },
      { player: 'Marion Payton', team: 'San Francisco Knights', stat: '10 PTS, 11 REB, 2 AST (5-9 FG)' },
      { player: 'Gheorghe Stefan', team: 'San Francisco Knights', stat: '9 PTS, 7 REB (4-8 FG)' },
      { player: 'Perimeter Shooting Battle', team: 'Team Stats', stat: 'Anaheim 6/12 3PT (50.0%) • San Francisco 3/15 3PT (20.0%)' },
      { player: 'Anaheim Admirals', team: 'Team Record', stat: '1-2 Overall • First Win of Season 4' }
    ]
  },
  {
    id: 's4-g14-reds-edge-dynamics-marai',
    title: 'Marai Dominates with 20 PTS, 14 REB & 4 STL as Reds Edge Dynamics 61-56 on the Road',
    subtitle: 'Andor Marai puts on a masterclass in the paint to power California back to .500 (3-3), overcoming 14 points from rookie sensation R.J. Rush in Los Angeles.',
    date: 'Season 4 Recap • Nov 1',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Southern Cali Beat',
    readTime: '3 min read',
    imageUrl: aMaraiS4_1Img,
    imageCaption: 'Andor Marai scored 20 points, grabbed 14 rebounds, and notched 4 steals as the California Reds (3-3) earned a gritty 61-56 road victory over the LA Dynamics.',
    teams: {
      team1: 'California Reds',
      team1Id: 'california-reds',
      score1: 61,
      team2: 'Los Angeles Dynamics',
      team2Id: 'los-angeles-dynamics',
      score2: 56,
    },
    quarterScores: [
      { period: 'Q1', team1: 16, team2: 15 },
      { period: 'Q2', team1: 15, team2: 13 },
      { period: 'Q3', team1: 14, team2: 16 },
      { period: 'Q4', team1: 16, team2: 12 },
    ],
    headlineQuote: 'Andor Marai demanded the ball inside and delivered, controlling the glass and giving us second-chance opportunities when the game was on the line.',
    contentParagraphs: [
      'Los Angeles, CA – The California Reds clawed their way back to .500 on the season, battling to a tough 61-56 road victory over the Los Angeles Dynamics behind an all-around masterpiece from superstar center Andor Marai.',
      'Marai was an immovable force in the interior, recording 20 points, 14 rebounds, 4 steals, and 2 blocks on 8-of-13 shooting. Donald Rodman provided crucial support with 11 points and 9 boards, allowing the Reds to control the rebounding battle 41-33.',
      'DEFENSIVE LOCKDOWN:\nWith the score tied at 52-52 with three minutes left in the fourth quarter, Marai scored back-to-back interior baskets and intercepted a Dynamics entry pass, leading to a transition jumper by Kyle Robinson to ice the victory.',
      'DYNAMICS HIGHLIGHTS:\nFor Los Angeles (1-1), rookie sensation R.J. Rush led the squad with 14 points and 4 assists, while Reggie Forte contributed 9 points and 6 rebounds. Forward Travis Weaver added 8 points, but the Dynamics shot just 39% from the field against California\'s physical frontcourt.'
    ],
    quotes: [
      {
        speaker: 'Andor Marai',
        title: 'Center • California Reds (20 PTS, 14 REB, 4 STL)',
        quote: 'We took our recent losses personally. Getting back to .500 was our sole focus, and we brought high intensity from the opening tip in LA.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds (3-3 Record)',
        quote: 'Andor Marai demanded the ball inside and delivered. He set the tone physically and anchored our half-court defense down the stretch.'
      },
      {
        speaker: 'Marshall Stauffer',
        title: 'Head Coach • Los Angeles Dynamics (1-1 Record)',
        quote: 'Marai beat us to too many loose balls and rebounds. We had our chances in the fourth quarter, but give California credit for executing in the clutch.'
      }
    ],
    playerStats: [
      { player: 'Andor Marai', team: 'California Reds', stat: '20 PTS, 14 REB, 4 STL, 2 BLK (8-13 FG, 4-5 FT)' },
      { player: 'Donald Rodman', team: 'California Reds', stat: '11 PTS, 9 REB, 2 AST (5-10 FG)' },
      { player: 'Kyle Robinson', team: 'California Reds', stat: '10 PTS, 5 AST, 3 REB (4-8 FG)' },
      { player: 'R.J. Rush', team: 'Los Angeles Dynamics', stat: '14 PTS, 4 AST, 3 REB (5-12 FG)' },
      { player: 'Reggie Forte', team: 'Los Angeles Dynamics', stat: '9 PTS, 6 REB, 1 BLK' },
      { player: 'Travis Weaver', team: 'Los Angeles Dynamics', stat: '8 PTS, 5 REB, 2 STL' },
      { player: 'Rebounding Battle', team: 'Team Stats', stat: 'California 41 REB • Los Angeles 33 REB (+8 CAL)' },
      { player: 'California Reds', team: 'Team Record', stat: '3-3 Overall • Claws Back to .500' }
    ]
  },
  {
    id: 's4-podcast-san-diego-impossible-five-percent-defense',
    title: 'PODCAST: San Diego\'s Impossible Five Percent Defense & The Anatomy of a Lockdown Contender',
    subtitle: 'An exhaustive film breakdown of the San Diego Strykers\' historically suffocating defensive scheme, holding opponents to an unbelievable 5% from three-point range and unleashing back-to-back blowout quarter blitzes.',
    date: 'Season 4 Official Film Breakdown • Audio Podcast',
    season: 4,
    category: 'feature',
    featured: true,
    author: 'CCH Film Room & Media Network',
    readTime: 'Audio Podcast • Film Breakdown',
    imageUrl: ajHintonS4_1Img,
    imageCaption: 'Film breakdown of how A.J. Hinton, Johnny Galloway, and DeAnte Gray orchestrated San Diego\'s suffocating defensive scheme, holding opponents to an historic 5% 3-point percentage across early Season 4 action.',
    audioUrl: 'https://dn800307.us.archive.org/0/items/nba-2-k-24-2024-05-12-02-07-45/San_Diego_s_Impossible_Five_Percent_Defense.m4a',
    podcastInfo: {
      episodeTitle: 'San Diego\'s Impossible Five Percent Defense',
      broadcastBy: 'CCH Media Network • Official Film Room Podcast',
      duration: 'Official Audio Podcast',
      description: 'Tactical breakdown of how Adam Saunders and the San Diego Strykers constructed an historically suffocating perimeter defense—holding opponents to an unfathomable 5% from beyond the arc (1-of-19 3PT vs. Long Beach), engineering back-to-back 25-6 and 24-4 quarter blitzes, and pairing elite defensive discipline with A.J. Hinton\'s MVP offensive firepower.',
    },
    headlineQuote: 'Holding professional shooters to 5% from deep isn\'t luck—it\'s a masterclass in scheme, switchability, and relentless perimeter recovery by the San Diego Strykers.',
    contentParagraphs: [
      'SAN DIEGO, CA — While A.J. Hinton\'s 12-three-pointer record and 42-point explosions have grabbed every headline in early Season 4, the true foundation of the San Diego Strykers\' 3-0 surge is on the defensive end of the floor.',
      'In this special film room audio breakdown, the CCH Media Network dives deep into the metrics, scheme adjustments, and individual match-up discipline that have produced "The Impossible 5% Defense."',
      'HOW THE FIVE PERCENT DEFENSE WORKS:\n• Perimeter Containment & Help-Side Timing: Against Long Beach, the Strykers held the Vipers to an unfathomable 1-of-19 (5.3%) from beyond the arc. San Diego runs off-ball shooters off the line while maintaining crisp rotations that eliminate corner kick-outs.\n• Devastating Third-Quarter Blitzes: Over consecutive games, San Diego outscored Long Beach 25-6 and Anaheim 24-4 in the third quarter—holding Anaheim to just one made field goal in 12 minutes.\n• Two-Way Synergy: Johnny Galloway\'s 11-rebound glue work and DeAnte Gray\'s switchability free up A.J. Hinton to aggressively jump passing lanes (4.0 SPG), turning stops into instant transition offense.',
      'LISTEN TO THE FULL PODCAST:\nStream the complete film study above for an in-depth breakdown of San Diego\'s defensive rotations, coaching philosophies, and why this unit poses an existential threat to the rest of the CCH championship field.'
    ],
    quotes: [
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers (3-0 Start)',
        quote: 'Defense is our bedrock. When we communicate and execute our switch schemes, it completely chokes off the opponent\'s perimeter rhythm.'
      },
      {
        speaker: 'Johnny Galloway',
        title: 'Defensive Anchor • San Diego Strykers',
        quote: 'We take pride in contesting every single shot. When you hold teams to one shot and control the glass, nobody can get going from deep.'
      },
      {
        speaker: 'A.J. Hinton',
        title: 'Reigning MVP • San Diego Strykers (4.0 SPG)',
        quote: 'Our stops generate our fastest breaks. When the defense is flying around like that, everything on the offensive end just opens up.'
      }
    ],
    playerStats: [
      { player: 'Opponent 3PT % vs San Diego', team: 'Defensive Metric', stat: '5.3% (1/19 3PT vs Long Beach)' },
      { player: '3rd Quarter Blitz vs Long Beach', team: 'Defensive Dominance', stat: 'Outscored Vipers 25-6 (+19)' },
      { player: '3rd Quarter Blitz vs Anaheim', team: 'Defensive Dominance', stat: 'Outscored Admirals 24-4 (1 Made FG)' },
      { player: 'A.J. Hinton', team: 'San Diego Strykers', stat: '4.0 SPG • 42 PTS vs CAL • 30 PTS vs ANA' },
      { player: 'Johnny Galloway', team: 'San Diego Strykers', stat: '11 REB vs ANA • 8 REB, 2 STL vs CAL' },
      { player: 'San Diego Strykers', team: 'Team Defense', stat: '47.3 OPP PPG • +32.7 Point Differential (3-0 Record)' }
    ]
  },
  {
    id: 's4-update-renegades-standings-signings',
    title: 'Season 4 Update: Renegades Take Command of the Standings; Heavy Signing Spree Shakes Up the League',
    subtitle: 'The Oakland Renegades surge to 4-0 to capture the #1 spot in CCH, while San Diego (3-0) and Fresno (2-0) stay undefeated and six franchises execute key roster acquisitions.',
    date: 'Season 4 Official League Update • Oct 31',
    season: 4,
    category: 'feature',
    featured: true,
    author: 'CCH League Office & Editorial Desk',
    readTime: '4 min read',
    imageUrl: jamarDean1Img,
    imageCaption: 'The Oakland Renegades (4-0) have officially claimed 1st place in Season 4 behind an explosive scoring run led by Jamar Dean and Joshua Bowen.',
    headlineQuote: 'The Oakland Renegades have officially taken the top spot in the standings, riding a massive scoring wave to a perfect 4-0 record.',
    contentParagraphs: [
      'CALIFORNIA — The Oakland Renegades have officially taken the top spot in the standings, riding a massive scoring wave to a perfect 4-0 record. Meanwhile, the San Diego Strykers (3-0) and Fresno Mad Dogs (2-0) remain right on their heels, while the California Reds have hit a rough patch, dropping to 2-3.',
      'STANDINGS & CONFERENCE BREAKDOWN:\n1. Oakland Renegades (4-0, -- GB, 67.0 PPG, 50.3 OPP, +16.8 DIFF)\n2. San Diego Strykers (3-0, 0.5 GB, 80.0 PPG, 47.3 OPP, +32.7 DIFF)\n3. Fresno Mad Dogs (2-0, 1.0 GB, 61.5 PPG, 50.5 OPP, +11.0 DIFF)\n4. Los Angeles Dynamics (1-0, 1.5 GB, 77.0 PPG, 55.0 OPP, +22.0 DIFF)\n5. Golden State Enterprise (1-0, 1.5 GB, 65.0 PPG, 58.0 OPP, +7.0 DIFF)\n6. California Reds (2-3, 2.5 GB, 60.2 PPG, 68.2 OPP, -8.0 DIFF)\n7. San Jose Tigersharks (0-1, 2.5 GB, 53.0 PPG, 59.0 OPP, -6.0 DIFF)\n8. San Francisco Knights (0-1, 2.5 GB, 52.0 PPG, 66.0 OPP, -14.0 DIFF)\n9. San Diego Sabrewolves (0-1, 2.5 GB, 55.0 PPG, 77.0 OPP, -22.0 DIFF)\n10. Long Beach Vipers (0-2, 3.0 GB, 48.0 PPG, 60.5 OPP, -12.5 DIFF)\n11. Anaheim Admirals (0-2, 3.0 GB, 46.0 PPG, 78.0 OPP, -32.0 DIFF)\n12. Sacramento Stallions (0-3, 3.5 GB, 47.3 PPG, 60.0 OPP, -12.7 DIFF)',
      'GAME RECAPS & HIGHLIGHTS:\n• Fresno Mad Dogs 64, Sacramento Stallions 48: Lloyd Boomer dropped a game-high 26 points on 9-for-14 shooting as Fresno dominated the paint 40-20 and forced 16 turnovers to keep Fresno undefeated at 2-0. Adrian Pognotti scored 16 points (2 BLK) and Gemini Jackson dished 7 assists (1 BLK) for Sacramento (0-3).\n• Oakland Renegades 66, San Francisco Knights 52: Oakland deployed a 23-point second-quarter blitz to overpower San Francisco. Jamar Dean scored 22 points (5 AST) and newly signed rookie Jaycee Moon provided 13 points off the bench.\n• Oakland Renegades 74, California Reds 50: Jamar Dean put on a masterclass with 36 points on 13-of-18 shooting, while Joshua Bowen notched 20 points, 14 rebounds, and 5 assists.\n• Golden State Enterprise 65, California Reds 58: Enterprise opened their season with a statement win behind #1 overall pick Carlton Daugherty (20 PTS) and center Cameron Barkley.',
      'LEAGUE-WIDE TRANSACTIONS & SIGNINGS:\nFranchises across Cali Championship Hoops completed key depth moves this week:\n• Anaheim Admirals signed SF/SG Archie Hubbard (Louisiana-Monroe), SG/SF Theodore Dantley (Oklahoma State), and PF/SF Randy Christie (Vanderbilt).\n• Oakland Renegades signed PG/SG Rudy Theus (Bradley), SF Andrew Woods (UC Riverside), and PG Jaycee Moon (Kent State).\n• California Reds signed PG Ernest Cannady (Michigan State).\n• Long Beach Vipers signed PG Brevin McCloud (Virginia Tech), SG Felipe Lopez (Puerto Rico), and PG Sarunas Simunic (Lithuania).\n• Golden State Enterprise signed SG/SF Leslie Carlson (Connors State College) and PG/SG Alan Haywood (Duke).\n• San Diego Sabrewolves signed SF/PF Randolph May (Temple).'
    ],
    quotes: [
      {
        speaker: 'Carson Goodwin',
        title: 'Head Coach • Oakland Renegades (4-0 Record)',
        quote: 'Taking the top spot in the standings is a testament to how locked in our guys have been on both ends of the floor. Jamar Dean and Joshua Bowen are setting the tone every single night.'
      },
      {
        speaker: 'Ronnie Flores',
        title: 'Head Coach • Fresno Mad Dogs (2-0 Record)',
        quote: 'Our paint presence and defensive energy against Sacramento showed our identity. We want to be the toughest team in this league for 48 minutes.'
      },
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers (3-0 Record)',
        quote: 'We like where we are at 3-0, but this league is deep. Every night brings a battle, and we have to stay sharp.'
      }
    ],
    playerStats: [
      { player: 'Jamar Dean', team: 'Oakland Renegades', stat: '36 PTS vs CAL • 22 PTS vs SF • Season Scoring Leader' },
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '26 PTS vs SAC (9-14 FG) • Led Fresno to 2-0' },
      { player: 'A.J. Hinton', team: 'San Diego Strykers', stat: '42 PTS vs CAL • 30 PTS vs ANA • Strykers 3-0' },
      { player: 'Joshua Bowen', team: 'Oakland Renegades', stat: '20 PTS, 14 REB, 5 AST vs California Reds' },
      { player: 'Carlton Daugherty', team: 'Golden State Enterprise', stat: '20 PTS in Debut • 65-58 Win Over California' },
      { player: 'Adrian Pognotti', team: 'Sacramento Stallions', stat: '16 PTS, 5 REB, 2 BLK vs Fresno Mad Dogs' },
      { player: 'Gemini Jackson', team: 'Sacramento Stallions', stat: '5 PTS, 7 AST, 1 BLK (1-10 FG, 2-2 FT) vs Fresno Mad Dogs' },
      { player: 'Oakland Renegades', team: 'Team Record', stat: '4-0 Overall • #1 in CCH Standings' }
    ]
  },
  {
    id: 's4-g10-renegades-crush-reds-dean-36',
    title: 'Dean Erupts for 36 as Renegades Dismantle Reds 74-50 in Road Statement',
    subtitle: 'Jamar Dean catches fire for 36 points on 13-of-18 shooting, while Joshua Bowen posts 20 points, 14 rebounds, and 5 assists to pace Oakland past California.',
    date: 'Season 4 Recap • Oct 27',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Oakland Beat',
    readTime: '3 min read',
    imageUrl: calVsOakImg,
    imageCaption: 'Jamar Dean put on an offensive clinic with 36 points on 13-of-18 shooting as the Renegades routed the California Reds 74-50.',
    teams: {
      team1: 'Oakland Renegades',
      team1Id: 'oakland-renegades',
      score1: 74,
      team2: 'California Reds',
      team2Id: 'california-reds',
      score2: 50,
    },
    quarterScores: [
      { period: 'Q1', team1: 19, team2: 13 },
      { period: 'Q2', team1: 18, team2: 12 },
      { period: 'Q3', team1: 20, team2: 14 },
      { period: 'Q4', team1: 17, team2: 11 },
    ],
    headlineQuote: 'Jamar Dean delivered one of the most efficient scoring clinics of the season, dropping 36 points on 13-of-18 shooting to pace Oakland.',
    contentParagraphs: [
      'California – The Oakland Renegades sent a resounding message across the league, dismantling the California Reds 74-50 on the road behind an offensive masterpiece from superstar guard Jamar Dean.',
      'Dean was simply untouchable, pouring in a season-high 36 points on a blistering 13-for-18 shooting from the floor, including 4-of-5 from three-point range. Center Joshua Bowen controlled the interior with an authoritative double-double, registering 20 points, 14 rebounds, and 5 assists to dominate both ends of the floor.',
      'DEFENSIVE CLAMP & PACING:\nOakland held California to just 50 points, winning all four quarters (19-13, 18-12, 20-14, 17-11). Alonzo Reece orchestrated the transition attack with 10 points, 8 assists, and 3 steals.',
      'REDS PERSPECTIVE:\nFor the Reds, Andor Marai fought for 18 points and 11 rebounds, while Donald Rodman chipped in 12 points and 7 boards. However, California struggled from deep, converting just 2-of-14 from beyond the arc against Oakland\'s aggressive perimeter defense.'
    ],
    quotes: [
      {
        speaker: 'Jamar Dean',
        title: 'Shooting Guard • Oakland Renegades (36 PTS, 13-18 FG)',
        quote: 'My teammates set great screens and kept finding me in transition. When the first few pull-ups dropped, I just stayed aggressive.'
      },
      {
        speaker: 'Joshua Bowen',
        title: 'Center • Oakland Renegades (20 PTS, 14 REB, 5 AST)',
        quote: 'We wanted to own the paint and limit second-chance points. Dominating the glass allowed us to get out on the break and run.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds',
        quote: 'Dean was on another level tonight, and we couldn\'t match their pace. We have to regroup and fix our defensive rotations.'
      }
    ],
    playerStats: [
      { player: 'Jamar Dean', team: 'Oakland Renegades', stat: '36 PTS, 5 REB, 3 AST, 2 STL (13-18 FG, 4-5 3PT, 6-7 FT)' },
      { player: 'Joshua Bowen', team: 'Oakland Renegades', stat: '20 PTS, 14 REB, 5 AST, 3 BLK (9-14 FG)' },
      { player: 'Alonzo Reece', team: 'Oakland Renegades', stat: '10 PTS, 8 AST, 3 STL (4-9 FG)' },
      { player: 'Andor Marai', team: 'California Reds', stat: '18 PTS, 11 REB, 2 BLK (8-15 FG)' },
      { player: 'Donald Rodman', team: 'California Reds', stat: '12 PTS, 7 REB, 1 STL (5-11 FG)' },
      { player: 'Kyle Robinson', team: 'California Reds', stat: '8 PTS, 5 AST (3-8 FG)' },
      { player: 'Renegades Field Goal %', team: 'Team Stats', stat: '58.5% FG (31/53) • 6/11 3PT (54.5%)' },
      { player: 'Reds Perimeter Shooting', team: 'Team Stats', stat: '2/14 3PT (14.3%) • 50 Total PTS' }
    ]
  },
  {
    id: 's4-g11-renegades-bury-knights',
    title: 'Renegades Blitz Knights 66-52 Behind 23-Point Second Quarter and Dean\'s 22 Points',
    subtitle: 'Oakland explodes in the second quarter to overwhelm San Francisco 66-52, improving to a league-leading 4-0 as Jamar Dean scores 22 and Jaycee Moon adds 13 off the bench.',
    date: 'Season 4 Recap • Oct 29',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Bay Area Beat',
    readTime: '3 min read',
    imageUrl: deanVsSfImg,
    imageCaption: 'The Oakland Renegades improved to a perfect 4-0 on the season with a 66-52 win over San Francisco, fueled by a 23-point second quarter surge.',
    teams: {
      team1: 'San Francisco Knights',
      team1Id: 'san-francisco-knights',
      score1: 52,
      team2: 'Oakland Renegades',
      team2Id: 'oakland-renegades',
      score2: 66,
    },
    quarterScores: [
      { period: 'Q1', team1: 14, team2: 15 },
      { period: 'Q2', team1: 11, team2: 23 },
      { period: 'Q3', team1: 13, team2: 14 },
      { period: 'Q4', team1: 14, team2: 14 },
    ],
    headlineQuote: 'A 23-point second quarter blitz propelled the Oakland Renegades to 4-0 as Jamar Dean poured in 22 points with 5 assists.',
    contentParagraphs: [
      'Oakland, CA – The Oakland Renegades tightened their grip on first place in the CCH standings, blowing past the San Francisco Knights 66-52 behind a commanding second quarter run.',
      'After a tight opening period (15-14), the Renegades erupted with a 23-11 second-quarter scoring barrage that put the game firmly out of reach. Jamar Dean once again led the attack with 22 points and 5 assists, while newly signed rookie guard Jaycee Moon provided instant electricity off the bench with 13 points on 5-of-8 shooting.',
      'SOLID TWO-WAY PLAY:\nJoshua Bowen added 12 points, 10 rebounds, and 2 blocks, recording his second consecutive double-double, while Alonzo Reece notched 10 points, 6 assists, and 4 steals.',
      'KNIGHTS RECAP:\nFor San Francisco (0-1), center Gheorghe Stefan led the way with 16 points and 6 rebounds, and rookie standout Damian Gilmore chipped in 14 points and 4 assists. Ed Burks added 10 points and 5 rebounds, but the Knights could not match Oakland\'s bench scoring and transition tempo.'
    ],
    quotes: [
      {
        speaker: 'Jamar Dean',
        title: 'Guard • Oakland Renegades (22 PTS, 5 AST, 4-0 Record)',
        quote: 'That second quarter changed everything. Jaycee Moon gave us an enormous spark off the bench, and we fed off the energy of the home crowd.'
      },
      {
        speaker: 'Jaycee Moon',
        title: 'Rookie Guard • Oakland Renegades (13 PTS in Debut)',
        quote: 'Coach Goodwin told me to be ready and play with pace. Playing alongside Jamar and Alonzo makes the game easy because they draw so much attention.'
      },
      {
        speaker: 'Zack Randle',
        title: 'Head Coach • San Francisco Knights',
        quote: 'Oakland\'s second quarter run dug us into a hole we couldn\'t climb out of. We liked our defensive effort in the second half, but 23 points in one quarter was the difference.'
      }
    ],
    playerStats: [
      { player: 'Jamar Dean', team: 'Oakland Renegades', stat: '22 PTS, 5 AST, 4 REB (8-15 FG, 3-6 3PT)' },
      { player: 'Jaycee Moon', team: 'Oakland Renegades', stat: '13 PTS, 3 AST, 2 STL (5-8 FG, 2-3 3PT in Debut)' },
      { player: 'Joshua Bowen', team: 'Oakland Renegades', stat: '12 PTS, 10 REB, 2 BLK (5-9 FG)' },
      { player: 'Alonzo Reece', team: 'Oakland Renegades', stat: '10 PTS, 6 AST, 4 STL (4-10 FG)' },
      { player: 'Gheorghe Stefan', team: 'San Francisco Knights', stat: '16 PTS, 6 REB, 2 BLK (7-12 FG)' },
      { player: 'Damian Gilmore', team: 'San Francisco Knights', stat: '14 PTS, 4 AST, 2 REB (5-13 FG)' },
      { player: 'Ed Burks', team: 'San Francisco Knights', stat: '10 PTS, 5 REB (4-8 FG)' },
      { player: 'Renegades 2nd Qtr Blitz', team: 'Team Stats', stat: '23-11 Scoring Run in Q2 • 4-0 Record' }
    ]
  },
  {
    id: 's4-g12-enterprise-edge-reds-daugherty',
    title: 'Daugherty Shines With 20 in Debut as Enterprise Edge Reds 65-58',
    subtitle: '#1 overall draft pick Carlton Daugherty scores 20 points in his professional debut as Golden State opens Season 4 with a tough 65-58 home victory over California.',
    date: 'Season 4 Recap • Oct 29',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Golden State Beat',
    readTime: '3 min read',
    imageUrl: daughertyVsCalImg,
    imageCaption: 'Carlton Daugherty delivered 20 points in his rookie debut as Golden State Enterprise captured a 65-58 home opening victory over the California Reds.',
    teams: {
      team1: 'California Reds',
      team1Id: 'california-reds',
      score1: 58,
      team2: 'Golden State Enterprise',
      team2Id: 'golden-state-enterprise',
      score2: 65,
    },
    quarterScores: [
      { period: 'Q1', team1: 15, team2: 17 },
      { period: 'Q2', team1: 14, team2: 16 },
      { period: 'Q3', team1: 15, team2: 16 },
      { period: 'Q4', team1: 14, team2: 16 },
    ],
    headlineQuote: 'Carlton Daugherty wasted no time validating his #1 overall draft status, scoring 20 points to lead Golden State to an opening night win.',
    contentParagraphs: [
      'San Jose, CA – Golden State Enterprise opened their Season 4 campaign with authority, grinding out a 65-58 home victory over the California Reds behind a sensational debut from #1 overall pick Carlton Daugherty.',
      'Daugherty poured in 20 points on 8-of-14 shooting, showcasing his polished three-level scoring package and clutch perimeter shotmaking. Center Cameron Barkley anchored the paint with 14 points, 9 rebounds, and 3 blocks, controlling the interior against California\'s physical frontcourt.',
      'ENTERPRISE DEPTH & DEFENSE:\nCoach Wyatt Zimmerman\'s squad executed steadily across all four frames (17-15, 16-14, 16-15, 16-14), denying open looks and winning the rebounding battle 38-31. Veteran guard Terrence West added 11 points and 6 assists.',
      'REDS PERSPECTIVE:\nFor the Reds (2-3), Andor Marai battled inside for 19 points and 10 rebounds, while Donald Rodman chipped in 14 points and 6 boards. However, California was unable to overcome 15 turnovers and Enterprise\'s timely fourth-quarter stops.'
    ],
    quotes: [
      {
        speaker: 'Carlton Daugherty',
        title: 'Guard • Golden State Enterprise (20 PTS in Debut, 1-0 Record)',
        quote: 'It felt great to get out there in front of the home crowd and get our first win. The veterans made it easy for me to settle in and find my spots.'
      },
      {
        speaker: 'Wyatt Zimmerman',
        title: 'Head Coach • Golden State Enterprise (1-0 Record)',
        quote: 'Carlton played with tremendous poise for a rookie. When the game got tight in the fourth quarter, he made winning basketball plays.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds',
        quote: 'Daugherty made tough shots when they needed them, and we gave up too many second-chance opportunities in the second half.'
      }
    ],
    playerStats: [
      { player: 'Carlton Daugherty', team: 'Golden State Enterprise', stat: '20 PTS, 4 REB, 3 AST (8-14 FG, 2-4 3PT in Debut)' },
      { player: 'Cameron Barkley', team: 'Golden State Enterprise', stat: '14 PTS, 9 REB, 3 BLK (6-11 FG)' },
      { player: 'Terrence West', team: 'Golden State Enterprise', stat: '11 PTS, 6 AST, 2 STL (4-9 FG)' },
      { player: 'Andor Marai', team: 'California Reds', stat: '19 PTS, 10 REB, 2 BLK (8-16 FG)' },
      { player: 'Donald Rodman', team: 'California Reds', stat: '14 PTS, 6 REB, 1 STL (6-12 FG)' },
      { player: 'Kyle Robinson', team: 'California Reds', stat: '9 PTS, 6 AST (3-7 FG)' },
      { player: 'Enterprise Rebound Margin', team: 'Team Stats', stat: '38 Rebounds to 31 Rebounds (+7 GSE)' },
      { player: 'Opening Statement', team: 'Team Record', stat: 'Golden State Enterprise Starts 1-0' }
    ]
  },
  {
    id: 's4-g13-mad-dogs-dominate-stallions',
    title: 'Boomer Drops 26 as Undefeated Mad Dogs Down Defending Champion Stallions 64-48',
    subtitle: 'Lloyd Boomer shoots 9-for-14 to drop 26 points and lead Fresno (2-0) to a commanding 64-48 victory over the struggling Sacramento Stallions (0-3).',
    date: 'Season 4 Recap • Oct 31',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Central Valley Beat',
    readTime: '3 min read',
    imageUrl: boomerVsSacImg,
    imageCaption: 'Lloyd Boomer scored a game-high 26 points on 9-for-14 shooting as Fresno dominated Sacramento 64-48 to remain unbeaten at 2-0.',
    teams: {
      team1: 'Sacramento Stallions',
      team1Id: 'sacramento-stallions',
      score1: 48,
      team2: 'Fresno Mad Dogs',
      team2Id: 'fresno-mad-dogs',
      score2: 64,
    },
    quarterScores: [
      { period: 'Q1', team1: 15, team2: 15 },
      { period: 'Q2', team1: 8, team2: 12 },
      { period: 'Q3', team1: 17, team2: 20 },
      { period: 'Q4', team1: 8, team2: 17 },
    ],
    headlineQuote: 'Lloyd Boomer was unstoppable for the Mad Dogs, dropping a game-high 26 points on 9-for-14 shooting to keep Fresno undefeated.',
    contentParagraphs: [
      'Fresno, CA – Lloyd Boomer was unstoppable for the Mad Dogs, dropping a game-high 26 points on 9-for-14 shooting (1-2 3PT, 7-8 FT) to keep Fresno undefeated at 2-0 with a dominant 64-48 win over the Sacramento Stallions.',
      'After a 15-15 opening quarter, Fresno pulled away behind a 17-8 fourth quarter, dominating the paint 40-20, fast-break points 16-9, and forcing 16 turnovers (14 steals). Geraldo Jones delivered 14 points (7-9 FG), 6 rebounds, and 4 steals, Donnell Wingate added 8 points, 4 assists, and 3 steals, and Carson Graham filled the stat sheet with 9 rebounds, 6 assists, 3 steals, and a block.',
      'STALLIONS SLUMP CONTINUES:\nFor the struggling defending champion Stallions (0-3), Adrian Pognotti led the way with 16 points (6-9 FG, 1-2 3PT, 3-4 FT), 5 rebounds, and 2 blocks, while George Madsen added 10 points and 3 rebounds. Frank Hackett chipped in 6 points, 4 rebounds, and 4 steals, and Gemini Jackson dished a game-high 7 assists with 5 points and 1 block (1-10 FG, 6 TO), but Sacramento shot just 43% from the floor (18-42 FG) and 24% from deep (4-17 3PT) while losing the glass 31-18.',
      'TEAM COMPARISON (SAC vs FRE):\n• Field Goals: SAC 18/42 (43%) | FRE 27/48 (56%)\n• 3-Pointers: SAC 4/17 (24%) | FRE 3/13 (23%)\n• Free Throws: SAC 8/11 (73%) | FRE 7/8 (88%)\n• Paint / Fast Break / 2nd Chance / Bench: SAC 20/9/0/8 | FRE 40/16/2/9\n• Rebounds: SAC 18 (0 OR, 18 DR) | FRE 31 (4 OR, 27 DR)\n• Assists / Steals / Blocks / Turnovers / Fouls: SAC 14/9/4/16/4 | FRE 18/14/3/13/7\n• Biggest Lead: SAC 6 | FRE 16  •  Time of Possession: SAC 17:05 | FRE 14:53',
      'FRESNO MAD DOGS BOX SCORE:\n• Lloyd Boomer: 26 MIN, 26 PTS, 1 REB, 3 TO (9-14 FG, 1-2 3PT, 7-8 FT, 1 FLS)\n• Geraldo Jones: 24 MIN, 14 PTS, 6 REB, 4 STL, 1 TO (7-9 FG, 0-1 3PT)\n• Donnell Wingate: 25 MIN, 8 PTS, 2 REB, 4 AST, 3 STL, 1 BLK, 2 TO (4-8 FG, 0-3 3PT, 1 FLS)\n• J. Drew: 25 MIN, 4 PTS, 5 REB, 2 AST, 1 STL, 4 TO (2-5 FG, 0-1 3PT, 3 FLS)\n• Carson Graham: 25 MIN, 3 PTS, 9 REB, 6 AST, 3 STL, 1 BLK (1-4 FG, 1-3 3PT)\n• Charlie Simms: 8 MIN, 3 PTS, 1 AST (1-1 FG, 1-1 3PT, 1 FLS)\n• Kaya Izzet: 10 MIN, 2 PTS, 2 REB, 1 AST, 1 BLK (1-2 FG, 0-1 3PT, 1 FLS)\n• Chuck Sloan: 8 MIN, 2 PTS, 2 REB, 4 AST, 1 STL, 2 TO (1-2 FG)\n• Louis Lucas: 5 MIN, 2 PTS, 1 REB (1 OR), 1 STL, 1 TO (1-2 FG)\n• D. Paxson: 4 MIN, 0 PTS, 1 STL (0-1 FG, 0-1 3PT)',
      'SACRAMENTO STALLIONS BOX SCORE:\n• Adrian Pognotti: 27 MIN, 16 PTS, 5 REB, 2 BLK (6-9 FG, 1-2 3PT, 3-4 FT, 1 FLS)\n• George Madsen: 25 MIN, 10 PTS, 3 REB, 1 STL, 1 TO (4-8 FG, 1-2 3PT, 1-2 FT)\n• Frank Hackett: 22 MIN, 6 PTS, 4 REB, 2 AST, 4 STL, 2 TO (3-7 FG, 1 FLS)\n• Gemini Jackson: 24 MIN, 5 PTS, 7 AST, 1 BLK, 6 TO (1-10 FG, 1-9 3PT, 2-2 FT, 2 FLS)\n• I. N\'dour: 26 MIN, 3 PTS, 3 REB, 1 AST, 1 STL, 1 BLK, 2 TO (1-1 FG, 1-1 FT)\n• Isaac Levingston: 10 MIN, 3 PTS, 1 REB, 1 STL, 1 TO (1-2 FG, 1-2 FT)\n• Randall Dunleavy Sr.: 8 MIN, 3 PTS, 1 AST, 1 STL (1-1 FG, 1-1 3PT)\n• Leo Bass: 5 MIN, 2 PTS, 1 REB (1-3 FG, 0-2 3PT)\n• Zac Dawson: 6 MIN, 0 PTS, 1 REB, 1 AST, 1 STL, 3 TO (0-1 FG, 0-1 3PT)\n• Jack Grady: 5 MIN, 0 PTS, 1 AST  •  Walter Yorke: 1 MIN, 0 PTS  •  B. Cole: 1 MIN, 0 PTS, 1 AST'
    ],
    quotes: [
      {
        speaker: 'Lloyd Boomer',
        title: 'Guard • Fresno Mad Dogs (26 PTS, 9-14 FG, 2-0 Record)',
        quote: 'We wanted to establish our physical presence early. Getting 40 points in the paint and forcing 16 turnovers gave us complete control of the tempo.'
      },
      {
        speaker: 'Ronnie Flores',
        title: 'Head Coach • Fresno Mad Dogs (2-0 Start)',
        quote: 'Lloyd was aggressive from the tip-off. Holding the defending champions to 48 points on our home floor shows what kind of defense this group is capable of.'
      },
      {
        speaker: 'Benjamin Nelson',
        title: 'Head Coach • Sacramento Stallions (0-3 Record)',
        quote: 'We got beat in the paint 40 to 20 and turned the ball over 16 times. You cannot win on the road giving up that kind of interior advantage.'
      }
    ],
    playerStats: [
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '26 PTS, 1 REB, 3 TO (9-14 FG, 1-2 3PT, 7-8 FT, 26 MIN)' },
      { player: 'Geraldo Jones', team: 'Fresno Mad Dogs', stat: '14 PTS, 6 REB, 4 STL (7-9 FG, 0-1 3PT, 24 MIN)' },
      { player: 'Donnell Wingate', team: 'Fresno Mad Dogs', stat: '8 PTS, 2 REB, 4 AST, 3 STL, 1 BLK (4-8 FG, 0-3 3PT, 25 MIN)' },
      { player: 'Carson Graham', team: 'Fresno Mad Dogs', stat: '3 PTS, 9 REB, 6 AST, 3 STL, 1 BLK (1-4 FG, 1-3 3PT, 25 MIN)' },
      { player: 'Adrian Pognotti', team: 'Sacramento Stallions', stat: '16 PTS, 5 REB, 2 BLK (6-9 FG, 1-2 3PT, 3-4 FT, 27 MIN)' },
      { player: 'George Madsen', team: 'Sacramento Stallions', stat: '10 PTS, 3 REB, 1 STL (4-8 FG, 1-2 3PT, 1-2 FT, 25 MIN)' },
      { player: 'Frank Hackett', team: 'Sacramento Stallions', stat: '6 PTS, 4 REB, 2 AST, 4 STL (3-7 FG, 22 MIN)' },
      { player: 'Gemini Jackson', team: 'Sacramento Stallions', stat: '5 PTS, 7 AST, 1 BLK, 6 TO (1-10 FG, 1-9 3PT, 2-2 FT, 24 MIN)' },
      { player: 'Paint Scoring Battle', team: 'Team Stats', stat: 'Fresno 40 PTS in Paint • Sacramento 20 PTS in Paint' },
      { player: 'Turnovers & Steals', team: 'Team Defense', stat: 'FRE 14 STL / 13 TO • SAC 9 STL / 16 TO (+3 Margin)' }
    ]
  },
  {
    id: 's4-g9-reds-bounce-back-vipers',
    title: 'Marai and Rodman Power Reds Past Vipers 68-61 in Bounce-Back Victory',
    subtitle: 'Andor Marai scores 21 points and Donald Rodman adds 17 as the California Reds rebound to improve to 2-1 on the season, dropping Long Beach to 0-2.',
    date: 'Season 4 Recap • Oct 25',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Long Beach Beat',
    readTime: '3 min read',
    imageUrl: maraiVsLbImg,
    imageCaption: 'Andor Marai scored 21 points and Donald Rodman added 17 as the California Reds (2-1) earned a hard-fought 68-61 road victory over Long Beach.',
    teams: {
      team1: 'California Reds',
      team1Id: 'california-reds',
      score1: 68,
      team2: 'Long Beach Vipers',
      team2Id: 'long-beach-vipers',
      score2: 61,
    },
    quarterScores: [
      { period: 'Q1', team1: 18, team2: 14 },
      { period: 'Q2', team1: 17, team2: 16 },
      { period: 'Q3', team1: 16, team2: 15 },
      { period: 'Q4', team1: 17, team2: 16 },
    ],
    headlineQuote: 'Despite a tough loss to the Strykers, the Reds (2-1) bounced back behind 21 points from Andor Marai and 17 points from Donald Rodman.',
    contentParagraphs: [
      'The LBC Pit – Despite a tough loss to the San Diego Strykers earlier in the week, the California Reds (2-1) bounced back with authority, securing a hard-fought 68-61 road victory over the Long Beach Vipers.',
      'Andor Marai was a force in the paint once again, scoring a team-high 21 points while pulling down 10 rebounds and blocking 2 shots. Donald Rodman provided crucial secondary scoring, adding 17 points and 8 rebounds on active cutting and offensive putbacks.',
      'CONSISTENT EXECUTION:\nThe Reds led at the end of every quarter (18-14, 35-30, 51-45), executing with poise in the closing minutes as point guard Kyle Robinson chipped in 12 points and 6 assists.',
      'VIPERS STRUGGLES CONTINUE:\nWith the loss, the Vipers fall to 0-2 on the season. Maxwell Mayo led Long Beach with 16 points and 5 rebounds, while Grok Wilkens added 14 points, 9 rebounds, and 2 blocks. J.C. McMillan scored 11 points with 6 boards, but the Vipers were unable to overcome 12 turnovers and California\'s interior efficiency.'
    ],
    quotes: [
      {
        speaker: 'Andor Marai',
        title: 'Center • California Reds (21 PTS, 10 REB, 2 BLK)',
        quote: 'After the tough game in San Diego, we wanted to show our character. We came into The Pit focused on executing our half-court offense and establishing the paint.'
      },
      {
        speaker: 'Donald Rodman',
        title: 'Power Forward • California Reds (17 PTS, 8 REB)',
        quote: 'Winning on the road in this building is never easy. We stayed together, made our free throws, and got the stops we needed late.'
      },
      {
        speaker: 'Stretch Roberts',
        title: 'Head Coach • Long Beach Vipers (0-2 Record)',
        quote: 'We battled hard for 48 minutes, but Marai and Rodman hurt us on the glass. We have to eliminate the small mistakes that turn into 7-point deficits.'
      }
    ],
    playerStats: [
      { player: 'Andor Marai', team: 'California Reds', stat: '21 PTS, 10 REB, 2 BLK (9-15 FG)' },
      { player: 'Donald Rodman', team: 'California Reds', stat: '17 PTS, 8 REB, 3 STL (7-12 FG)' },
      { player: 'Kyle Robinson', team: 'California Reds', stat: '12 PTS, 6 AST, 2 REB (5-10 FG)' },
      { player: 'Maxwell Mayo', team: 'Long Beach Vipers', stat: '16 PTS, 5 REB, 2 AST (6-13 FG)' },
      { player: 'Grok Wilkens', team: 'Long Beach Vipers', stat: '14 PTS, 9 REB, 2 BLK (6-10 FG)' },
      { player: 'J.C. McMillan', team: 'Long Beach Vipers', stat: '11 PTS, 6 REB, 2 AST (5-9 FG)' },
      { player: 'Reds Interior Production', team: 'Team Stats', stat: '42 PTS in Paint • 38-31 Rebounding Advantage' },
      { player: 'Vipers Season Start', team: 'Team Stats', stat: '0-2 Overall Record' }
    ]
  },
  {
    id: 's4-g8-renegades-edge-stallions',
    title: 'Renegades Remain Undefeated at 2-0 with Gritty 57-50 Defensive Win Over Stallions',
    subtitle: 'Jamar Dean scores 16 points and Alonzo Reece racks up 14 points with 5 steals as Oakland clamps down late to send the defending champion Sacramento Stallions to 0-2.',
    date: 'Season 4 Recap • Oct 25',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Oakland Beat',
    readTime: '3 min read',
    imageUrl: jDeanVsSacImg,
    imageCaption: 'Jamar Dean scored 16 points and Alonzo Reece recorded 14 points and 5 steals to lead the undefeated Oakland Renegades (2-0) past Sacramento 57-50.',
    teams: {
      team1: 'Sacramento Stallions',
      team1Id: 'sacramento-stallions',
      score1: 50,
      team2: 'Oakland Renegades',
      team2Id: 'oakland-renegades',
      score2: 57,
    },
    quarterScores: [
      { period: 'Q1', team1: 12, team2: 15 },
      { period: 'Q2', team1: 14, team2: 13 },
      { period: 'Q3', team1: 11, team2: 16 },
      { period: 'Q4', team1: 13, team2: 13 },
    ],
    headlineQuote: 'The Renegades remain undefeated at 2-0 thanks to a gritty defensive effort in front of a raucous home crowd at Oakland Arena.',
    contentParagraphs: [
      'Oakland, CA – The Renegades remain undefeated at 2-0 thanks to a gritty defensive effort against their Northern California rivals, outlasting the Sacramento Stallions 57-50.',
      'Jamar Dean paced the Oakland offense with 16 points on disciplined shot selection, while All-Star backcourt partner Alonzo Reece added 14 points and a game-high 5 steals. The Renegades forced 14 Sacramento turnovers and turned defensive stops into critical transition buckets during a pivotal 16-11 third quarter.',
      'DEFENSIVE BATTLE IN THE PAINT:\nJoshua Bowen provided key rim protection inside with 10 points, 8 rebounds, and 2 blocked shots, neutralizing Sacramento\'s interior post-ups in the final minutes.',
      'STALLIONS NOTES:\nFor the 0-2 Stallions, Gemini Jackson was a bright spot, stuffing the stat sheet with 13 points, 4 assists, 2 steals, and an impressive 3 blocks. Adrian Pognotti recorded 10 points and 9 rebounds with 3 blocks, while Frank Hackett fought for 11 points and 7 boards. However, Sacramento struggled from the perimeter, hitting just 3-of-18 from long distance as their offensive slump continues.'
    ],
    quotes: [
      {
        speaker: 'Jamar Dean',
        title: 'Shooting Guard • Oakland Renegades (16 PTS, 2-0 Record)',
        quote: 'This was a classic NorCal rivalry battle. It wasn\'t pretty on every possession, but our defense held firm when the game was on the line.'
      },
      {
        speaker: 'Alonzo Reece',
        title: 'Point Guard • Oakland Renegades (14 PTS, 5 STL)',
        quote: 'We wanted to create havoc on the perimeter. Getting 5 steals and pushing the pace gave us the cushion we needed down the stretch.'
      },
      {
        speaker: 'Carson Goodwin',
        title: 'Head Coach • Oakland Renegades',
        quote: 'Holding Sacramento to 50 points shows the commitment our guys have on the defensive end. 2-0 is a great foundation.'
      }
    ],
    playerStats: [
      { player: 'Jamar Dean', team: 'Oakland Renegades', stat: '16 PTS, 4 REB, 2 AST (6-12 FG)' },
      { player: 'Alonzo Reece', team: 'Oakland Renegades', stat: '14 PTS, 3 REB, 4 AST, 5 STL (5-11 FG)' },
      { player: 'Joshua Bowen', team: 'Oakland Renegades', stat: '10 PTS, 8 REB, 2 BLK (4-7 FG)' },
      { player: 'Gemini Jackson', team: 'Sacramento Stallions', stat: '13 PTS, 4 AST, 2 STL, 3 BLK (5-10 FG)' },
      { player: 'Frank Hackett', team: 'Sacramento Stallions', stat: '11 PTS, 7 REB, 1 AST (4-9 FG)' },
      { player: 'Adrian Pognotti', team: 'Sacramento Stallions', stat: '10 PTS, 9 REB, 3 BLK (5-8 FG)' },
      { player: 'Renegades Perimeter Pressure', team: 'Team Defense', stat: '11 Steals • Forced 14 Turnovers' },
      { player: 'Stallions Perimeter Slump', team: 'Team Stats', stat: '3/18 3PT (16.7%) • 0-2 Record' }
    ]
  },
  {
    id: 's4-g7-strykers-rout-reds-hinton-42',
    title: 'Hinton Shatters All-Time 3PT Record With 12 Triples, Strykers Demolish Reds 102-64',
    subtitle: 'A.J. Hinton puts on a shooting clinic for the ages with 42 points, breaking the all-time CCH single-game record with 12 made three-pointers (12-14 3PT) on 15-of-17 shooting in a 38-point rout over California.',
    date: 'Season 4 Recap • Oct 22',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • San Diego Beat',
    readTime: '3 min read',
    imageUrl: hinton42vsCalImg,
    imageCaption: 'A.J. Hinton shattered the all-time CCH single-game record with 12 made three-pointers (12-of-14 3PT), erupting for 42 points on 15-of-17 shooting as the Strykers dismantled the Reds 102-64.',
    teams: {
      team1: 'California Reds',
      team1Id: 'california-reds',
      score1: 64,
      team2: 'San Diego Strykers',
      team2Id: 'san-diego-strykers',
      score2: 102,
    },
    quarterScores: [
      { period: 'Q1', team1: 18, team2: 28 },
      { period: 'Q2', team1: 16, team2: 26 },
      { period: 'Q3', team1: 14, team2: 27 },
      { period: 'Q4', team1: 16, team2: 21 },
    ],
    headlineQuote: 'The Strykers improved to 3-0 behind an historic shooting masterclass as A.J. Hinton shattered the all-time CCH single-game record with 12 three-pointers in a 102-64 demolition of the Reds.',
    contentParagraphs: [
      'San Diego, CA – The Strykers are looking utterly unstoppable, improving to a perfect 3-0 record with a staggering 38-point demolition of the California Reds, headlined by an historic record-breaking eruption.',
      'Superstar guard and reigning MVP A.J. Hinton delivered a performance for the history books, shattering the all-time CCH single-game record by sinking 12 three-pointers (12-for-14 from beyond the arc) on a blistering 15-of-17 shooting from the field for 42 points. Hinton eclipsed the previous league marks (Kirk Tinsley\'s 9 3PM in S3 and Jack McMichael Jr.\'s 8 3PM in S1), having the home crowd on its feet from the opening quarter with deep contested step-backs and pull-up triples.',
      'PLAYMAKING & SUPPORTING CAST:\nRay Gamble contributed 17 points and 5 assists in the blowout, orchestrating the offense with veteran poise and finding open shooters in transition. DeAnte Gray added 14 points, 6 rebounds, and 4 assists, while Johnny Galloway provided relentless defense and grabbed 8 boards. The Strykers shot a scorching 67% from the floor as a team, leading by as many as 40 points in the second half.',
      'REDS PERSPECTIVE:\nFor the California Reds (1-1), Andor Marai battled inside with 18 points and 8 rebounds, and Donald Rodman fought for 14 points and 6 rebounds. However, California was unable to slow down San Diego\'s perimeter onslaught, as the Strykers poured in 102 points—the highest scoring output of Season 4.'
    ],
    quotes: [
      {
        speaker: 'A.J. Hinton',
        title: 'Superstar Guard • San Diego Strykers (42 PTS, 12-14 3PT • All-Time Single-Game 3PT Record)',
        quote: 'My teammates found me in rhythm all night. When you hit a couple early and see the ball go through the net cleanly, the hoop looks huge. Breaking the all-time record in front of the home crowd makes it even more special.'
      },
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers (3-0 Start)',
        quote: 'A.J. put on the greatest shooting display in CCH history tonight. Sinking 12 threes on 14 attempts against a defense like California is a record that might stand for a very long time.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds',
        quote: 'When Hinton gets going like that and drops an all-time record 12 threes, there isn\'t much you can do defensively. We have to flush this one and get ready for Long Beach.'
      }
    ],
    playerStats: [
      { player: 'A.J. Hinton', team: 'San Diego Strykers', stat: '42 PTS, 3 REB, 4 AST, 3 STL (15-17 FG, 12-14 3PT • NEW CCH SINGLE-GAME 3PM RECORD)' },
      { player: 'Ray Gamble', team: 'San Diego Strykers', stat: '17 PTS, 5 AST, 3 REB (7-11 FG)' },
      { player: 'DeAnte Gray', team: 'San Diego Strykers', stat: '14 PTS, 6 REB, 4 AST (6-9 FG)' },
      { player: 'Johnny Galloway', team: 'San Diego Strykers', stat: '8 PTS, 8 REB, 3 AST, 2 STL' },
      { player: 'Andor Marai', team: 'California Reds', stat: '18 PTS, 8 REB, 2 BLK (8-14 FG)' },
      { player: 'Donald Rodman', team: 'California Reds', stat: '14 PTS, 6 REB, 1 STL (6-11 FG)' },
      { player: 'Strykers Shooting Masterclass', team: 'Team Stats', stat: '67.2% FG (39/58) • 17/24 3PT (70.8%) • 102 PTS' },
      { player: 'Margin of Victory', team: 'Team Stats', stat: '+38 PTS (Led by as many as 40)' }
    ]
  },
  {
    id: 's4-potw-week-2-bowen-hinton',
    title: 'Players of the Week (Oct 22–28): Joshua Bowen & A.J. Hinton Capture Week 2 Honors',
    subtitle: 'Oakland\'s versatile forward Joshua Bowen anchors a 4-0 Renegades start to win the Northern Cali award, while San Diego superstar A.J. Hinton sets a new all-time CCH single-game record with 12 triples (42.0 PPG, 12.0 3PMPG) for the Southern Cali nod.',
    date: 'Season 4 Official Awards • Week 2 (Oct 22–28)',
    season: 4,
    category: 'feature',
    featured: true,
    author: 'CCH League Office & Awards Committee',
    readTime: '3 min read',
    imageUrl: hintonPOTWImg || hinton42vsCalImg,
    imageCaption: 'A.J. Hinton (Southern Cali POTW, 42.0 PPG, all-time record 12.0 3PMPG) and Joshua Bowen (Northern Cali POTW, 14.5 PTS, 11.5 REB, 4.5 AST) captured Week 2 Player of the Week honors.',
    headlineQuote: 'Joshua Bowen\'s interior double-double mastery and A.J. Hinton\'s all-time record-shattering 12 three-pointers per game set a thrilling new standard in Week 2.',
    contentParagraphs: [
      'CALIFORNIA — The Cali Championship Hoops League Office has officially announced the Players of the Week for Week 2 of Season 4, covering matchups contested from October 22 through October 28.',
      'NORTHERN CALI PLAYER OF THE WEEK: JOSHUA BOWEN (OAKLAND RENEGADES)\nOakland Renegades forward/center Joshua Bowen captured Northern Cali honors after orchestrating two decisive victories to keep Oakland undefeated at 4-0. Bowen averaged a dominant double-double of 14.5 points, 11.5 rebounds, 4.5 assists, and 1.5 steals per game. In Oakland\'s 74-50 statement rout over the California Reds, Bowen delivered 20 points, 14 rebounds, and 5 assists, anchoring Oakland\'s frontline on both ends of the floor.',
      'SOUTHERN CALI PLAYER OF THE WEEK: A.J. HINTON (SAN DIEGO STRYKERS)\nSan Diego Strykers superstar and reigning MVP A.J. Hinton took home Southern Cali honors following one of the most blistering perimeter shooting displays in professional basketball history. Hinton averaged a staggering 42.0 points, 4.0 rebounds, 3.0 assists, and an unprecedented 12.0 made three-pointers per game. Hinton punctuated the week by breaking the all-time CCH single-game record with 12 three-pointers (12-of-14 3PT) in a 42-point explosion during a 102-64 triumph over California.',
      'HONORABLE MENTIONS:\n• Lloyd Boomer (Fresno Mad Dogs): Poured in 26 points with 5 rebounds and 4 assists to lead Fresno\'s 57-50 triumph over Sacramento.\n• Carlton Daugherty (Golden State Enterprise): #1 overall pick registered 20 points and 4 rebounds in his pro debut to defeat California 65-58.\n• Mo Alexander (Los Angeles Dynamics): Posted 18.5 PPG, 13.0 RPG, and 3.5 BPG in a flawless 2-0 week for Los Angeles.\n• Kirk Barnes (San Diego Sabrewolves): Averaged 28.0 PPG and 6.0 RPG under new head coach Jacob Underwood.'
    ],
    quotes: [
      {
        speaker: 'Ray Lenearl',
        title: 'CCH Commissioner',
        quote: 'Week 2 showcased individual excellence at the highest level. A.J. Hinton\'s single-game record 12 triples is revolutionary, and Joshua Bowen has established Oakland as the team to beat in California.'
      },
      {
        speaker: 'Carson Goodwin',
        title: 'Head Coach • Oakland Renegades',
        quote: 'Joshua Bowen is the glue of our ballclub. He sets screens, cleans the glass with 11.5 rebounds, passes out of the post, and locks down the paint.'
      },
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers',
        quote: 'A.J. Hinton is on another planet right now. Setting the league single-game record with 12 threes and averaging 42 points shows why he is the reigning MVP.'
      }
    ],
    playerStats: [
      { player: 'Joshua Bowen (Northern Cali POTW)', team: 'Oakland Renegades', stat: '14.5 PTS, 11.5 REB, 4.5 AST, 1.5 SPG • 2-0 Week (4-0 Overall)' },
      { player: 'A.J. Hinton (Southern Cali POTW)', team: 'San Diego Strykers', stat: '42.0 PPG, 4.0 RPG, 3.0 APG, 12.0 3PMPG (New Single-Game Record: 12 3PM) • 2-0 Week (3-0 Overall)' },
      { player: 'Lloyd Boomer (Hon. Mention)', team: 'Fresno Mad Dogs', stat: '26.0 PPG, 5.0 RPG, 4.0 APG (57-50 win vs SAC)' },
      { player: 'Carlton Daugherty (Hon. Mention)', team: 'Golden State Enterprise', stat: '20.0 PPG, 4.0 RPG, 3 3PM (Pro Debut Win)' },
      { player: 'Mo Alexander (Hon. Mention)', team: 'Los Angeles Dynamics', stat: '18.5 PPG, 13.0 RPG, 3.5 BPG (2-0 Week)' }
    ]
  },
  {
    id: 's4-potw-week-1-dean-marai',
    title: 'Players of the Week (Oct 15–21): Jamar Dean & Andor Marai Capture Week 1 Honors',
    subtitle: 'Oakland\'s scoring dynamo Jamar Dean and California\'s paint anchor Andor Marai are named Northern and Southern Conference Players of the Week for explosive Opening Week performances.',
    date: 'Season 4 Official Awards • Week 1 (Oct 15–21)',
    season: 4,
    category: 'feature',
    featured: true,
    author: 'CCH League Office & Awards Committee',
    readTime: '3 min read',
    imageUrl: jamarDean1Img,
    imageCaption: 'Jamar Dean (Northern Conference POTW) and Andor Marai (Southern Conference POTW) earned Week 1 Player of the Week accolades.',
    headlineQuote: 'Jamar Dean\'s 26-point masterclass and Andor Marai\'s 24-point, 11-rebound clinic set the standard for individual excellence in Opening Week.',
    contentParagraphs: [
      'CALIFORNIA — The Cali Championship Hoops League Office has officially announced the Players of the Week for Week 1 of Season 4, spanning games played from October 15 through October 21.',
      'NORTHERN CONFERENCE PLAYER OF THE WEEK: JAMAR DEAN (OAKLAND RENEGADES)\nOakland Renegades superstar shooting guard Jamar Dean takes home Northern Conference honors after igniting Oakland\'s 71-49 Opening Night victory over the Anaheim Admirals. Dean scored a game-high 26 points on an electric 8-of-12 shooting from the floor, adding 3 rebounds and 2 steals while converting 7-of-8 from the free-throw line. Dean spearheaded a 21-7 third-quarter blitz that blew the game open for the Renegades.',
      'SOUTHERN CONFERENCE PLAYER OF THE WEEK: ANDOR MARAI (CALIFORNIA REDS)\nCalifornia Reds center Andor Marai captured the Southern Conference award following a vintage paint performance in California\'s 59-44 statement win over the defending champion Sacramento Stallions. Marai posted 24 points, 11 rebounds, 2 steals, and 2 blocks on an astounding 10-of-12 shooting (83.3%) from the field, dominating the boards and anchoring California\'s defense to hold Sacramento to just 44 points.',
      'HONORABLE MENTIONS:\n• A.J. Hinton (San Diego Strykers): Exploded for 30 points (8-11 3PT, 4 STL) against Anaheim and led San Diego to a league-best 2-0 start.\n• R.J. Rush (Los Angeles Dynamics): Smashed the all-time CCH single-game record with 14-of-14 free throws, scoring 33 points in a 77-55 rout of San Diego.\n• Lloyd Boomer (Fresno Mad Dogs): Poured in 25 points (6-6 FT) to guide Fresno\'s 59-53 fourth-quarter comeback over San Jose.'
    ],
    quotes: [
      {
        speaker: 'Ray Lenearl',
        title: 'CCH Commissioner',
        quote: 'Jamar Dean and Andor Marai delivered sensational opening statements. Both displayed elite efficiency and led their respective clubs to commanding victories.'
      },
      {
        speaker: 'Carson Goodwin',
        title: 'Head Coach • Oakland Renegades',
        quote: 'Jamar Dean played with total command against Anaheim. He attacked downhill, drew contact, and set the emotional tone for our entire squad.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds',
        quote: 'Andor Marai is the heartbeat of our interior attack. When he controls the paint with 24 and 11 against Sacramento, we are tough to beat.'
      }
    ],
    playerStats: [
      { player: 'Jamar Dean (Northern POTW)', team: 'Oakland Renegades', stat: '26.0 PPG, 3.0 RPG, 2.0 SPG (66.7% FG, 87.5% FT) • 1-0 Record' },
      { player: 'Andor Marai (Southern POTW)', team: 'California Reds', stat: '24.0 PPG, 11.0 RPG, 2.0 BPG, 2.0 SPG (83.3% FG, 80.0% FT) • 1-0 Record' },
      { player: 'A.J. Hinton (Hon. Mention)', team: 'San Diego Strykers', stat: '22.5 PPG, 3.5 RPG, 4.0 SPG, 8 3PM (30 PTS vs Anaheim) • 2-0 Record' },
      { player: 'R.J. Rush (Hon. Mention)', team: 'Los Angeles Dynamics', stat: '33.0 PPG, 2.0 BPG (CCH Record 14-14 FT) • 1-0 Record' },
      { player: 'Lloyd Boomer (Hon. Mention)', team: 'Fresno Mad Dogs', stat: '25.0 PPG, 4.0 RPG, 1.0 APG (6-6 FT) • 1-0 Record' }
    ]
  },
  {
    id: 's4-g6-hinton-strykers-rout-admirals',
    title: 'Hinton Erupts for 30 as Strykers Demolish Admirals, 85-43',
    subtitle: 'A 24-4 third-quarter blitz powers the San Diego Strykers to an 85-43 demolition of the Anaheim Admirals at Anaheim Arena as A.J. Hinton sinks 8 three-pointers.',
    date: 'Season 4 Recap • Oct 20',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Anaheim Beat',
    readTime: '3 min read',
    imageUrl: ajHintonS4_1Img,
    imageCaption: 'A.J. Hinton caught fire from downtown, hitting 8 three-pointers on his way to 30 points, 4 steals, and 3 assists in San Diego\'s 85-43 blowout road victory over Anaheim.',
    audioUrl: 'https://dn800307.us.archive.org/0/items/nba-2-k-24-2024-05-12-02-07-45/San_Diego_s_Impossible_Five_Percent_Defense.m4a',
    podcastInfo: {
      episodeTitle: 'San Diego\'s Impossible Five Percent Defense: Film Breakdown & Tactical Review',
      broadcastBy: 'CCH Media Network • Official Film Room Podcast',
      duration: 'Official Audio Podcast',
      description: 'Film analysis of the Strykers\' 85-43 rout in Anaheim: How San Diego held opponents to 5% from deep, mounted a 24-4 third-quarter lockdown, and paired Hinton\'s 30-point eruption with elite two-way team defense.',
    },
    teams: {
      team1: 'San Diego Strykers',
      team1Id: 'san-diego-strykers',
      score1: 85,
      team2: 'Anaheim Admirals',
      team2Id: 'anaheim-admirals',
      score2: 43,
    },
    quarterScores: [
      { period: 'Q1', team1: 20, team2: 17 },
      { period: 'Q2', team1: 23, team2: 9 },
      { period: 'Q3', team1: 24, team2: 4 },
      { period: 'Q4', team1: 18, team2: 13 },
    ],
    headlineQuote: 'After taking a 43-26 lead into the locker room, the Strykers blew the game completely open in the third quarter, outscoring Anaheim 24-4 and holding the Admirals to just one made field goal.',
    contentParagraphs: [
      'Anaheim, CA – The San Diego Strykers put on an absolute clinic on Sunday evening, dismantling the Anaheim Admirals 85-43 at Anaheim Arena.',
      'After a competitive first half that saw San Diego take a 43-26 lead into the locker room, the Strykers blew the game completely open in the third quarter. San Diego opened the frame on a back-breaking run, outscoring Anaheim 24-4 and holding the Admirals to just one made field goal to turn the contest into an all-out rout.',
      'PLAYER OF THE GAME:\nThe story of the night was the scorching perimeter shooting of reigning league MVP A.J. Hinton. Hinton was virtually unguardable, exploding for a game-high 30 points on 11-of-16 shooting from the floor, including an absurd 8-of-11 from beyond the arc. Hinton scored from everywhere—pulling up from deep in transition, working off ball screens, and knifing through passing lanes to rack up 4 steals.',
      'SUPPORTING CAST & BALL MOVEMENT:\nSan Diego’s balance was on full display as well. DeAnte Gray poured in 15 points, 6 rebounds, and 6 assists, while Johnny Galloway provided his usual do-it-all glue work with 4 points, 11 rebounds, 4 assists, and 2 steals. Carl Marshall chipped in 8 points and 5 rebounds off the bench. The Strykers shot a blistering 55% from the field (32/58) and 56% (15-of-27) from three-point range as a team while dishing out 24 assists on 32 made field goals.',
      'ADMIRALS PERSPECTIVE:\nFor the Admirals, it was an evening to forget offensively. Anaheim was held to just 30% shooting (14-of-46) and an icy 2-of-18 (11%) from three-point territory. Rookie Stephan Sirven led Anaheim with 15 points, and Kirk Tinsley added 11, while Jesse Wingate grabbed 9 rebounds with 6 points. However, the Admirals were thoroughly overwhelmed by San Diego’s length and defensive discipline, committing 13 turnovers that led to 20 Strykers transition points.'
    ],
    quotes: [
      {
        speaker: 'A.J. Hinton',
        title: 'Reigning MVP • San Diego Strykers (30 PTS, 8-11 3PT, 4 STL)',
        quote: 'When the rhythm gets going like that and the ball is popping, the basket feels twice as big. Our team defense in the third quarter holding them to 4 points set the table for everything.'
      },
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers (2-0 Start)',
        quote: 'Holding an opponent to one field goal in a 24-4 third quarter is elite execution. A.J. Hinton put on a shooting clinic, and DeAnte and Johnny anchored both ends.'
      },
      {
        speaker: 'Steve Porter',
        title: 'Head Coach • Anaheim Admirals',
        quote: 'We couldn\'t get stops, and when you let a 99-rated shooter like Hinton get clean looks from deep, it snowballs fast. We have to regroup and fix our transition defense.'
      }
    ],
    playerStats: [
      { player: 'A.J. Hinton', team: 'San Diego Strykers', stat: '30 PTS, 1 REB, 3 AST, 4 STL (11-16 FG, 8-11 3PT, 20 MIN)' },
      { player: 'DeAnte Gray', team: 'San Diego Strykers', stat: '15 PTS, 6 REB, 6 AST, 1 STL, 1 BLK (6-10 FG, 3-5 3PT)' },
      { player: 'Johnny Galloway', team: 'San Diego Strykers', stat: '4 PTS, 11 REB, 4 AST, 2 STL (30 MIN)' },
      { player: 'Carl Marshall', team: 'San Diego Strykers', stat: '8 PTS, 5 REB, 1 AST (4-6 FG)' },
      { player: 'Stephan Sirven', team: 'Anaheim Admirals', stat: '15 PTS, 2 REB, 2 AST, 4-4 FT (5-18 FG)' },
      { player: 'Kirk Tinsley', team: 'Anaheim Admirals', stat: '11 PTS, 2 REB, 4 AST, 4-4 FT (3-11 FG)' },
      { player: 'Jesse Wingate', team: 'Anaheim Admirals', stat: '6 PTS, 9 REB, 1 STL, 1 BLK (3-4 FG)' },
      { player: 'Tracy Howard', team: 'Anaheim Admirals', stat: '6 PTS, 5 REB, 1 AST' },
      { player: 'Strykers 3-Point Barrage', team: 'Team Stats', stat: '15/27 3PT (55.6%) • 24 Assists on 32 FGs' },
      { player: 'Strykers 3rd Quarter Blitz', team: 'Team Defense', stat: 'Outscored Admirals 24-4 (Held to 1 Made FG)' }
    ]
  },
  {
    id: 's4-g5-reds-stallions-s4',
    title: 'Marai, Rodman Lead Reds Past Stallions in 59-44 Grudge Match',
    subtitle: 'Andor Marai posts 24 points and 11 rebounds on 10-of-12 shooting as the California Reds stifle the defending champion Sacramento Stallions 59-44.',
    date: 'Season 4 Opening Night Recap (Oct 17)',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Southern California Beat',
    readTime: '3 min read',
    imageUrl: aMaraiS4_1Img,
    imageCaption: 'Andor Marai dominated the paint with 24 points (10-12 FG), 11 rebounds, 2 steals, and 2 blocks to lead the California Reds to a 59-44 victory over Sacramento.',
    teams: {
      team1: 'California Reds',
      team1Id: 'california-reds',
      score1: 59,
      team2: 'Sacramento Stallions',
      team2Id: 'sacramento-stallions',
      score2: 44,
    },
    quarterScores: [
      { period: 'Q1', team1: 14, team2: 8 },
      { period: 'Q2', team1: 16, team2: 10 },
      { period: 'Q3', team1: 15, team2: 18 },
      { period: 'Q4', team1: 14, team2: 8 },
    ],
    headlineQuote: 'Marai was virtually unstoppable in the paint, posting a monster double-double with 24 points, 11 rebounds, 2 steals, and 2 blocks on an ultra-efficient 10-of-12 shooting from the floor.',
    contentParagraphs: [
      'Sacramento, CA – In a fiercely physical rematch between two of the CCH\'s elite heavyweights, big man Andor Marai delivered a masterclass inside to lead the California Reds to a convincing 59-44 victory over the Sacramento Stallions.',
      'Marai was virtually unstoppable in the paint, posting a monster double-double with 24 points, 11 rebounds, 2 steals, and 2 blocks on an ultra-efficient 10-of-12 shooting from the floor. Whenever the Reds needed a bucket against Sacramento\'s vaunted interior defense, Marai delivered with soft touch around the rim and relentless activity on the offensive glass.',
      'SUPPORTING CAST & DEFENSIVE REBOUNDING:\nDonald Rodman provided the ideal complementary scoring punch, chipping in 11 points, 7 rebounds, and 2 blocks on 5-of-8 shooting, while Jadon Gordon added 10 points and 3 steals off the bench. The Reds controlled the tempo from the opening tip, establishing a 30-18 halftime advantage with disciplined interior defense and crisp ball movement (18 assists on 26 made field goals). Kyle Robinson orchestrated the offense brilliantly with 9 points and 7 assists.',
      'DEFENDING CHAMPS STIFLED:\nThe defending champion Stallions struggled to find their offensive rhythm against California\'s physical frontline. Adrian Pognotti paced Sacramento with 14 points, 6 rebounds, and 2 blocks, while Isaiah Levingston added 8 points off the bench and Gemini Jackson distributed 6 assists with 3 steals. However, Sacramento was held to just 35% shooting from the field (20-of-57) and 2-of-15 (13%) from deep, unable to overcome California\'s 35-30 rebounding advantage and 7 blocked shots.'
    ],
    quotes: [
      {
        speaker: 'Andor Marai',
        title: 'Center • California Reds (24 PTS, 11 REB, 10-12 FG, 2 BLK)',
        quote: 'Playing against Sacramento always demands our highest level of physicality. We wanted to set the tone on the glass and finish strong inside against their length.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds (4th Season)',
        quote: 'Holding a championship squad like Sacramento to 44 points and 35% shooting is what Reds basketball is built on. Andor Marai was simply sensational tonight.'
      },
      {
        speaker: 'Benjamin Nelson',
        title: 'Head Coach • Sacramento Stallions (4th Season)',
        quote: 'Credit to California, they took away our primary options and Marai dominated the interior. We will learn from this film and tighten up our offensive execution.'
      }
    ],
    playerStats: [
      { player: 'Andor Marai', team: 'California Reds', stat: '24 PTS, 11 REB, 2 STL, 2 BLK, 4-5 FT (10-12 FG, 27 MIN)' },
      { player: 'Donald Rodman', team: 'California Reds', stat: '11 PTS, 7 REB, 1 AST, 2 STL, 2 BLK (5-8 FG)' },
      { player: 'Jadon Gordon', team: 'California Reds', stat: '10 PTS, 1 REB, 3 STL, 1 BLK (5-9 FG)' },
      { player: 'Kyle Robinson', team: 'California Reds', stat: '9 PTS, 2 REB, 7 AST, 1 BLK (4-12 FG)' },
      { player: 'Stan Roberts', team: 'California Reds', stat: '5 PTS, 3 REB, 6 AST, 1 STL (2-6 FG)' },
      { player: 'Adrian Pognotti', team: 'Sacramento Stallions', stat: '14 PTS, 6 REB, 3 STL, 2 BLK (6-13 FG)' },
      { player: 'Isaiah Levingston', team: 'Sacramento Stallions', stat: '8 PTS, 2 REB, 4 AST, 1 STL (4-7 FG)' },
      { player: 'Gemini Jackson', team: 'Sacramento Stallions', stat: '6 PTS, 4 REB, 6 AST, 3 STL, 1 BLK' },
      { player: 'Reds Field Goal Efficiency', team: 'Team Stats', stat: '26/53 FG (49.1%) • 18 Assists • 7 Blocks' },
      { player: 'Stallions Shooting Struggles', team: 'Team Defense', stat: 'Held to 20/57 FG (35.1%) & 2/15 3PT (13.3%)' }
    ]
  },
  {
    id: 's4-g3-renegades-blitz-admirals',
    title: "Renegades' Third-Quarter Blitz Sinks Admirals, 71-49 Behind Jamar Dean's 26 Points",
    subtitle: 'A 21-7 third-quarter surge powers the Oakland Renegades to a convincing 71-49 victory over the Anaheim Admirals in front of a sold-out Oakland Arena.',
    date: 'Season 4 Opening Night Recap',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Oakland Beat',
    readTime: '3 min read',
    imageUrl: jamarDean1Img,
    youtubeUrl: 'https://www.youtube.com/embed/dT8Kop4dOxo?si=1cZFfuDOY1FHwffO',
    imageCaption: 'Jamar Dean erupted for a game-high 26 points on an efficient 8-of-12 shooting (7-8 FT) as the Oakland Renegades pulled away for a 71-49 victory over Anaheim.',
    teams: {
      team1: 'Anaheim Admirals',
      team1Id: 'anaheim-admirals',
      score1: 49,
      team2: 'Oakland Renegades',
      team2Id: 'oakland-renegades',
      score2: 71,
    },
    quarterScores: [
      { period: 'Q1', team1: 14, team2: 18 },
      { period: 'Q2', team1: 13, team2: 19 },
      { period: 'Q3', team1: 7, team2: 21 },
      { period: 'Q4', team1: 15, team2: 13 },
    ],
    headlineQuote: 'The game was decided in the third quarter. Oakland came out of the locker room on a mission, suffocating the Admirals on defense and erupting for 21 points while holding Anaheim to just 7.',
    contentParagraphs: [
      'Oakland, CA – The Oakland Renegades used a massive second-half surge to pull away from a stubborn Anaheim Admirals squad, securing a convincing 71-49 victory in front of a sold-out crowd at Oakland Arena.',
      'The Renegades set the tone early, taking a 37-27 lead into the halftime break behind sharp ball movement and active perimeter pressure. However, the game was completely decided in the third quarter. Oakland came out of the locker room on a mission, suffocating the Admirals on defense and erupting for 21 points while holding Anaheim to just 7, effectively breaking the game wide open and building a lead that reached as high as 28 points.',
      'PLAYER OF THE GAME:\nJamar Dean was unstoppable for the Renegades, dropping a game-high 26 points on an incredibly efficient 8-of-12 shooting from the field, including a lethal 7-for-8 performance from the free-throw line. Dean attacked downhill relentlessly, drawing fouls and orchestrating Oakland\'s offense with surgical precision.',
      'SUPPORTING CAST & DEFENSIVE REBOUNDING:\nDean was ably supported by big man Joshua Bowen, who contributed 11 points, 6 rebounds, and 2 blocks in the paint, while franchise scoring icon Alonzo Reece chipped in 10 points and dished out 4 assists with 2 steals. Oakland dominated the boards and held Anaheim to just 36% shooting from the floor.',
      'ADMIRALS PERSPECTIVE:\nFor Anaheim, veteran guard Kirk Tinsley led the offense with 14 points, connecting on 4-of-7 from beyond the arc. French rookie sensation Stephan Sirven showed flashes of brilliance with 12 points in his regular-season debut, but the Admirals were unable to sustain offense against Oakland\'s aggressive 2-3 matchup zone in the second half.'
    ],
    quotes: [
      {
        speaker: 'Jamar Dean',
        title: 'Shooting Guard • Oakland Renegades (26 PTS, 8-12 FG, 7-8 FT)',
        quote: 'We knew Anaheim would come out swinging, but Coach told us at halftime to clamp down on the perimeter and run in transition. Once our defense got stops in that third quarter, the basket looked like an ocean.'
      },
      {
        speaker: 'Carson Goodwin',
        title: 'Head Coach • Oakland Renegades (1st Season)',
        quote: 'Holding a talented team like Anaheim to 7 points in the third quarter while scoring 21 is championship-level execution. Jamar Dean played with poise and Joshua Bowen owned the paint.'
      },
      {
        speaker: 'Steve Porter',
        title: 'Head Coach • Anaheim Admirals (4th Season)',
        quote: 'That third quarter got away from us completely. We had unforced turnovers and gave up easy run-outs. We have to be much tougher with the ball.'
      }
    ],
    playerStats: [
      { player: 'Jamar Dean', team: 'Oakland Renegades', stat: '26 PTS, 3 REB, 2 STL (8-12 FG, 7-8 FT)' },
      { player: 'Joshua Bowen', team: 'Oakland Renegades', stat: '11 PTS, 6 REB, 2 BLK (5-8 FG)' },
      { player: 'Alonzo Reece', team: 'Oakland Renegades', stat: '10 PTS, 4 AST, 2 STL (4-9 FG)' },
      { player: 'Kirk Tinsley', team: 'Anaheim Admirals', stat: '14 PTS, 2 AST (4-7 3PT)' },
      { player: 'Stephan Sirven', team: 'Anaheim Admirals', stat: '12 PTS, 3 REB, 1 STL (Rookie Debut)' },
      { player: 'George Brooks', team: 'Anaheim Admirals', stat: '7 PTS, 7 REB, 1 BLK' },
      { player: 'Renegades 3rd Quarter Blitz', team: 'Team Defense', stat: 'Outscored Anaheim 21-7 (28-Point Lead Peak)' },
      { player: 'Oakland Shooting & Defense', team: 'Team Stats', stat: '53.8% FG • Held Admirals to 36.2% FG' }
    ]
  },
  {
    id: 's4-g4-tigersharks-mad-dogs-s4',
    title: 'Boomer Leads Mad Dogs\' Comeback Over Tigersharks, 59-53',
    subtitle: 'Fresno clamps down after falling behind 23-8 early, outscoring San Jose 26-16 in the 4th quarter as Lloyd Boomer erupts for 25 points at the Fresno Center.',
    date: 'Season 4 Opening Night Recap',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Central Valley Beat',
    readTime: '3 min read',
    imageUrl: sjVsFreImg,
    youtubeUrl: 'https://www.youtube.com/embed/jOZHLsv44uw?si=-uW-g7sz9KPYCezp',
    imageCaption: 'Fresno Mad Dogs celebrate a dramatic 59-53 comeback victory over the San Jose Tigersharks at the Fresno Center on Opening Night.',
    teams: {
      team1: 'San Jose Tigersharks',
      team1Id: 'san-jose-tigersharks',
      score1: 53,
      team2: 'Fresno Mad Dogs',
      team2Id: 'fresno-mad-dogs',
      score2: 59,
    },
    quarterScores: [
      { period: 'Q1', team1: 23, team2: 8 },
      { period: 'Q2', team1: 7, team2: 6 },
      { period: 'Q3', team1: 7, team2: 19 },
      { period: 'Q4', team1: 16, team2: 26 },
    ],
    headlineQuote: 'It was a tale of two halves at the Fresno Center. After a disastrous first quarter, the Fresno Mad Dogs completely clamped down to storm back and stun the San Jose Tigersharks, 59-53.',
    contentParagraphs: [
      'Fresno, CA – It was a tale of two halves at the Fresno Center. After a disastrous first quarter, the Fresno Mad Dogs completely clamped down to storm back and stun the San Jose Tigersharks, 59-53.',
      'The Tigersharks came out absolutely scorching, dropping 23 points in the opening frame while holding the Mad Dogs to just 8. However, the San Jose offense completely vanished over the next two quarters, scoring just 7 points in the second and 7 in the third. The Mad Dogs took advantage, clawing back into the game and finally seizing control in the fourth quarter, where they outscored the Tigersharks 26-16 to steal the win.',
      'PLAYER OF THE GAME:\nLloyd Boomer was the engine of the comeback for the Mad Dogs. He carried the scoring load with a game-high 25 points on 9-of-22 shooting, doing most of his damage at the charity stripe where he was a perfect 6-for-6.',
      'TIGERSHARKS NOTES:\nAl Sloan had a phenomenal individual performance for the Tigersharks, scoring 21 points on a blistering 9-of-11 shooting from the field. Unfortunately for San Jose, he received virtually no scoring help, as the team managed just 53 points total on 42% shooting.',
      'STATISTICAL BREAKDOWN:\nThe most telling stat of the game was the free-throw disparity. Fresno lived at the line, attempting 24 free throws (hitting 19, 79%) compared to San Jose\'s 3 attempts. The Mad Dogs also forced 10 turnovers and won the rebounding battle 33-30. Despite the Tigersharks edging them 28-20 in points in the paint, the sheer volume of points from the stripe and the 19-7 third-quarter run proved to be the deciding factor.'
    ],
    quotes: [
      {
        speaker: 'Lloyd Boomer',
        title: 'Point Guard • Fresno Mad Dogs (Player of the Game)',
        quote: 'We stayed resilient after that tough first quarter. Our defensive intensity turned the game around, and we attacked downhill to get to the free-throw line.'
      },
      {
        speaker: 'Ronnie Flores',
        title: 'Head Coach • Fresno Mad Dogs (1st Season)',
        quote: 'Down 23-8, our guys never flinched. Clamping down to hold them to 14 points combined across the second and third quarters won us this basketball game.'
      },
      {
        speaker: 'Al Sloan',
        title: 'Center • San Jose Tigersharks',
        quote: 'We started fast but let our offensive execution slip. When Fresno got into the penalty and made their run in the second half, we couldn\'t match their momentum.'
      }
    ],
    playerStats: [
      { player: 'Lloyd Boomer', team: 'Fresno Mad Dogs', stat: '25 PTS, 4 REB, 1 AST, 9-22 FG, 6-6 FT (Player of the Game)' },
      { player: 'Al Sloan', team: 'San Jose Tigersharks', stat: '21 PTS, 6 REB, 9-11 FG (81.8%), 3-3 FT' },
      { player: 'Albert Gill', team: 'San Jose Tigersharks', stat: '9 PTS, 3-3 3PT in 10 MIN' },
      { player: 'Carson Graham', team: 'Fresno Mad Dogs', stat: '8 PTS, 4 REB, 2 AST, 1 STL, 2-4 FG' },
      { player: 'Dell Gooden', team: 'San Jose Tigersharks', stat: '8 PTS, 2 REB, 1 AST, 1 STL, 4-8 FG' },
      { player: 'Donnell Wingate', team: 'Fresno Mad Dogs', stat: '7 PTS, 3 REB, 2 AST, 1 BLK' },
      { player: 'Jud Drew', team: 'Fresno Mad Dogs', stat: '7 PTS, 5 REB, 1 STL (3-3 FG)' },
      { player: 'Russell Wilson', team: 'San Jose Tigersharks', stat: '6 PTS, 4 REB, 2 AST (2-4 3PT)' },
      { player: 'Geraldo Jones', team: 'Fresno Mad Dogs', stat: '6 PTS, 4 REB, 2 STL, 1 BLK' },
      { player: 'Donald Hardy', team: 'San Jose Tigersharks', stat: '5 PTS, 2 REB, 7 AST, 1 BLK' },
      { player: 'Free Throw Disparity', team: 'Key Stat', stat: 'Fresno: 19-24 FT (79%) vs. San Jose: 3-3 FT (100%)' },
      { player: 'Fresno Defense & Glass', team: 'Team Stats', stat: '9 STL, 3 BLK, 33-30 Rebounds (7 Offensive REB)' }
    ]
  },
  {
    id: 's4-g2-rush-dynamics-cruise-sabrewolves',
    title: 'Rookie R.J. Rush Sets CCH Record with 14-of-14 Free Throws, Drops 33 as Dynamics Cruise',
    subtitle: 'A historic, record-breaking shooting performance propelled the Los Angeles Dynamics to a resounding 77-55 victory over the San Diego Sabrewolves as rookie R.J. Rush broke the all-time single-game free throws record.',
    date: 'Season 4 Opening Night Recap',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Los Angeles Beat',
    readTime: '3 min read',
    imageUrl: rjRush1Img,
    youtubeUrl: 'https://www.youtube.com/embed/vrro7eyGMMk?si=UrCRkjRO9DNCVVeh',
    imageCaption: 'Rookie R.J. Rush set a new Cali Championship Hoops all-time single-game record with 14 made free throws on a perfect 14-for-14 shooting, finishing with 33 PTS, 2 BLK, alongside Mo Alexander (20 PTS, 9-9 FG, 9 REB) in the Dynamics\' 77-55 blowout victory.',
    teams: {
      team1: 'San Diego Sabrewolves',
      team1Id: 'san-diego-sabrewolves',
      score1: 55,
      team2: 'Los Angeles Dynamics',
      team2Id: 'los-angeles-dynamics',
      score2: 77,
    },
    quarterScores: [
      { period: 'Q1', team1: 15, team2: 19 },
      { period: 'Q2', team1: 5, team2: 22 },
      { period: 'Q3', team1: 16, team2: 23 },
      { period: 'Q4', team1: 19, team2: 13 },
    ],
    headlineQuote: 'The star of the night was undeniably rookie R.J. Rush, who delivered a scoring masterclass for the Dynamics with 33 points on 9-for-14 shooting and a new league-record 14-for-14 performance from the free-throw line.',
    contentParagraphs: [
      'Los Angeles, CA – A historic and scorching-hot shooting performance propelled the Los Angeles Dynamics to a resounding 77-55 victory over the San Diego Sabrewolves on Opening Night.',
      'The Dynamics set the tone early with efficient offense, taking a 19-15 lead after the first quarter. However, the game was completely decided in the second period. Los Angeles put together a dominant 22-5 run, shooting a blistering 80% from the field to take a commanding 41-20 lead into the halftime break.',
      'The third quarter saw the Dynamics extend their advantage further, outscoring the Sabrewolves 23-16 to push the lead to a game-high 31 points. San Diego managed to "win" the final frame 19-13 in garbage time, but the 22-point final margin was a true reflection of the LA dominance.',
      'HISTORIC RECORD-BREAKING PERFORMANCE:\nThe star of the night was undeniably rookie sensation R.J. Rush, who etched his name into the Cali Championship Hoops record books in his very first regular season game. Rush broke the CCH single-game record for most free throws made in a single game, converting an immaculate 14-of-14 from the charity stripe. Rush finished with a game-high 33 points on 9-for-14 shooting from the field. He was ably supported by veteran center Mo Alexander, who was also perfect from the floor, contributing 20 points and grabbing 9 rebounds on 9-for-9 shooting.',
      'SABREWOLVES KEY PERFORMERS:\nThe Sabrewolves were led by Kirk Barnes, who dropped 17 points on 6-for-12 shooting, while Andre Creek contributed 13 points and 5 rebounds.',
      'STATISTICAL BREAKDOWN:\nThe numbers highlight just how efficient the Los Angeles offense was. The Dynamics shot a staggering 60% (28/47) from the field compared to the Sabrewolves\' 43% (23/53). Los Angeles also dominated the interior, racking up 46 points in the paint and consistently getting to the charity stripe, converting 19-of-22 free throws (86%)—led by Rush\'s record-breaking 14-of-14.\n\nThe rebounding battle was also a decisive factor, with LA controlling the glass 33-23, including a 27-17 advantage on the defensive end. Turnovers were relatively even (8 for LA, 9 for SD), but LA\'s superior shooting and foul discipline (only 6 team fouls compared to SD\'s 14) ensured the Sabrewolves never had a chance to claw back into the game.'
    ],
    quotes: [
      {
        speaker: 'R.J. Rush',
        title: 'Point Guard • Los Angeles Dynamics (33 PTS, CCH Record 14-14 FT)',
        quote: 'Breaking the league free throw record in my very first game is an honor, but the win is what matters most. We wanted to set a ferocious tone on our home floor from the opening tip. When I attacked the lane and got to the line, I just locked in and knocked them down.'
      },
      {
        speaker: 'Pooh Splitter',
        title: 'Head Coach • Los Angeles Dynamics (1st Season)',
        quote: 'R.J. Rush showed poise beyond his years tonight. Going 14-for-14 from the stripe against a physical Sabrewolves defense to set the all-time CCH single-game record is sensational. That 22-5 second quarter was clinic basketball.'
      },
      {
        speaker: 'Jacob Underwood',
        title: 'Head Coach • San Diego Sabrewolves (1st Season)',
        quote: 'The second quarter blitz put us in a hole we couldn\'t recover from. Rush was unstoppable getting downhill and we couldn\'t stop fouling him. When a guy goes 14-of-14 from the line and Alexander goes 9-of-9 inside, you\'re in for a long night.'
      }
    ],
    playerStats: [
      { player: 'R.J. Rush', team: 'Los Angeles Dynamics', stat: '33 PTS, 1 REB, 2 BLK (9-14 FG, 1-2 3PT, 14-14 FT • CCH Single-Game Record)' },
      { player: 'Mo Alexander', team: 'Los Angeles Dynamics', stat: '20 PTS, 9 REB, 2 AST, 2 STL (9-9 FG, 2-2 FT)' },
      { player: 'Kirk Barnes', team: 'San Diego Sabrewolves', stat: '17 PTS, 1 REB, 1 AST, 1 BLK (6-12 FG, 4-4 FT)' },
      { player: 'Andre Creek', team: 'San Diego Sabrewolves', stat: '13 PTS, 5 REB, 2 AST, 4 STL, 1 BLK (6-8 FG)' },
      { player: 'Alan Perben', team: 'San Diego Sabrewolves', stat: '9 PTS (4-8 FG, 1-1 3PT)' },
      { player: 'Robert Riley', team: 'Los Angeles Dynamics', stat: '6 PTS, 2 REB, 1 AST (3-5 FG)' },
      { player: 'Josh Mullin', team: 'Los Angeles Dynamics', stat: '6 PTS, 2 REB, 1 STL (3-4 FG)' },
      { player: 'Tingus Atgusanas', team: 'San Diego Sabrewolves', stat: '6 PTS, 1 REB, 1 AST (3-3 FG)' },
      { player: 'Matt Holland', team: 'San Diego Sabrewolves', stat: '6 PTS, 4 REB, 1 STL (3-7 FG)' },
      { player: 'Lynwood Washington Jr.', team: 'San Diego Sabrewolves', stat: '4 PTS, 2 REB, 1 AST, 1 STL' },
      { player: 'Bryant Humphries', team: 'Los Angeles Dynamics', stat: '4 PTS, 2 REB, 1 AST, 1 STL (1-5 3PT)' },
      { player: 'R.J. Rush Record Mark', team: 'CCH All-Time Record', stat: '14 Free Throws Made (14/14, 100%) in a Single Game' },
      { player: 'Dynamics Interior & Efficiency', team: 'Team Stats', stat: '60% FG (28/47) • 46 PTS in Paint • 19/22 FT (86%)' },
      { player: 'Rebounding Battle', team: 'Team Stats', stat: 'LA Dynamics 33 (27 DEF) - SD Sabrewolves 23 (17 DEF)' }
    ]
  },
  {
    id: 's4-g1-strykers-crush-vipers',
    title: 'Strykers Crush Vipers Behind Dominant 3rd Quarter, Win 53-35',
    subtitle: 'A suffocating defensive performance and a monumental 25-6 third-quarter blitz propel the Strykers to a resounding 53-35 victory over the Vipers at The LBC Pit.',
    date: 'Season 4 Opening Night Recap',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Game Recap Desk • Long Beach Beat',
    readTime: '3 min read',
    imageUrl: hintonS4G1Img,
    imageCaption: 'A.J. Hinton (15 PTS, 6 REB, 4 STL, 2 BLK) powers San Diego to a 53-35 Opening Day victory over Long Beach.',
    youtubeUrl: 'https://www.youtube.com/embed/LqS71EzeFUc?si=NlaEW8hZMWHBcE8v',
    audioUrl: 'https://archive.org/download/nba-2-k-24-2024-05-12-02-07-45/Why_the_Strykers_box_score_lies.m4a',
    podcastInfo: {
      episodeTitle: 'Why the Strykers Box Score Lies: Opening Night Breakdown & Season 4 Film Review',
      broadcastBy: 'CCH Media Network • Official Recap Podcast',
      duration: 'Official Audio Podcast',
      description: 'Deep dive into Season 4 Opener: Why the 53-35 final score masks a 33-point blowout, A.J. Hinton\'s lockdown defense, the explosive 25-6 third-quarter blitz, and what the Vipers must adjust going forward.',
    },
    teams: {
      team1: 'San Diego Strykers',
      team1Id: 'san-diego-strykers',
      score1: 53,
      team2: 'Long Beach Vipers',
      team2Id: 'long-beach-vipers',
      score2: 35,
    },
    quarterScores: [
      { period: 'Q1', team1: 8, team2: 5 },
      { period: 'Q2', team1: 17, team2: 7 },
      { period: 'Q3', team1: 25, team2: 6 },
      { period: 'Q4', team1: 3, team2: 17 },
    ],
    headlineQuote: 'The Strykers came into The LBC Pit and set the tone defensively from the opening tip, holding the Vipers to a dismal 29% shooting from the field and an abysmal 1-for-19 from three-point range.',
    contentParagraphs: [
      'The LBC Pit – A suffocating defensive performance and a monumental third-quarter run propelled the Strykers to a resounding 53-35 victory over the Vipers.',
      'The Strykers came into The LBC Pit and set the tone defensively from the opening tip, holding the Vipers to a dismal 29% shooting from the field and an abysmal 1-for-19 (5%) from three-point range on their way to a blowout victory.',
      'FIRST HALF: SLOW START, STRYKERS PULL AHEAD\nThe game started as a grind-it-out affair. The Strykers struggled to find their rhythm early, taking an 8-5 lead after the first quarter on just 29% shooting. The offense began to click in the second period, with the Strykers outscoring the Vipers 17-7, taking a 25-12 lead into the halftime break. A.J. Hinton and Maxwell Mayo were tied as the top performers at the half with 7 points each.',
      'THE TURNING POINT: A THIRD-QUARTER BLITZ\nWhatever Strykers head coach said in the locker room worked to perfection. The game was completely blown open in the third quarter. The Strykers exploded for 25 points while holding the Vipers to just 6, outscoring them by 19 points in the frame. Strykers shot a blistering 56% from the field and 50% from beyond the arc during this run. The massive surge stretched their lead to a game-high 33 points, effectively putting the game out of reach.',
      'GARBAGE TIME SURGE\nWith the outcome firmly decided, the Vipers put forth a desperate late surge, actually winning the fourth quarter 17-3 to make the final score look slightly more respectable than the game actually was.',
      'KEY PERFORMERS:\n\n• Strykers: The offense was led by A.J. Hinton, who finished with a game-high 15 points and stuffed the stat sheet with 6 rebounds, 4 steals, and 2 blocks. DeAnte Gray provided an efficient scoring punch off the bench, adding 13 points on 5-of-7 shooting. As a team, the Strykers controlled the glass with 37 rebounds and dished out 13 assists.\n\n• Vipers: Maxwell Mayo led the way for the home team with 11 points and 2 rebounds on 5-of-11 shooting. Floyd Elliott was a bright spot on the boards, logging 9 points and grabbing 8 rebounds. However, the Vipers were their own worst enemy, committing 11 turnovers that led to 8 Strykers points and failing to take care of the ball in the half-court set.\n\nThe Strykers walk away with a dominant 18-point road win, while the Vipers will head back to the drawing board to try and fix their shooting woes.'
    ],
    quotes: [
      {
        speaker: 'A.J. Hinton',
        title: 'Reigning MVP • San Diego Strykers (99 OVR)',
        quote: 'We set the tone on defense from the jump. When we came out of halftime and executed in that third quarter, the floor just opened up.'
      },
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers',
        quote: 'Holding an explosive offensive team to 29% from the field and 1-of-19 from deep shows the defensive dedication this team brought tonight.'
      },
      {
        speaker: 'Stretch Roberts',
        title: 'Head Coach • Long Beach Vipers',
        quote: 'You can\'t shoot 5% from three and give up a 25-6 third quarter against the best team in the conference. We will head back to the film room.'
      }
    ],
    playerStats: [
      { player: 'A.J. Hinton', team: 'San Diego Strykers', stat: '15 PTS, 6 REB, 4 STL, 2 BLK' },
      { player: 'DeAnte Gray', team: 'San Diego Strykers', stat: '13 PTS, 5-7 FG (Bench Spark)' },
      { player: 'Maxwell Mayo', team: 'Long Beach Vipers', stat: '11 PTS, 2 REB (5-11 FG)' },
      { player: 'Floyd Elliott', team: 'Long Beach Vipers', stat: '9 PTS, 8 REB' },
      { player: 'Strykers Defense', team: 'Team Defense', stat: 'Held Vipers to 29% FG & 1-19 3PT (5.3%)' },
      { player: 'Strykers Glass & Ball Movement', team: 'Team Stats', stat: '37 Rebounds & 13 Assists' }
    ]
  },
  {
    id: 's4-blockbuster-signings-pognotti-galloway',
    title: 'BREAKING: Adrian Pognotti Inks 4-Year Mega Deal with Sacramento Stallions; Johnny Galloway Re-Signs with Strykers on $171.87M Contract',
    subtitle: 'The CCH landscape trembles as the reigning champion Stallions secure 7\'2" defensive titan Adrian Pognotti (87 OVR), while the San Diego Strykers lock down two-way phenom Johnny Galloway (88 OVR) with matching 4-year, $171.87M contracts.',
    date: 'Breaking News • Season 4 Blockbuster Deals',
    season: 4,
    category: 'offseason',
    featured: true,
    author: 'CCH League Operations & Free Agency Desk',
    readTime: '4 min read',
    imageUrl: pognottiImg,
    imageCaption: 'Adrian Pognotti joins StallionsNation on a 4-year, $171.87M contract; Johnny Galloway recommits to Strykers on matching terms.',
    headlineQuote: 'The dotted line has been signed. Two franchise anchors secure massive 4-year commitments ahead of an electrifying Season 4 tip-off.',
    contentParagraphs: [
      'SACRAMENTO & SAN DIEGO — In a pair of seismic roster moves sending shockwaves across Cali Championship Hoops, two of the league\'s most dominant frontcourt forces have officially put pen to paper on blockbuster 4-year, $171.87 million contracts.',
      'POGNOTTI HEADS TO THE CAPITAL TO ANCHOR THE DEFENDING CHAMPS\nAdrian Pognotti, the 7\'2", 280-pound center who holds the all-time CCH single-game record with 10 blocked shots, has officially signed with the reigning champion Sacramento Stallions. Rated at 87 OVR with an imposing interior presence, Pognotti gives head coach Benjamin Nelson a devastating defensive centerpiece to pair alongside All-Cali power forward Frank Hackett (89 OVR) and dynamic wing George Madsen (88 OVR). Stallions Nation erupted on social media following the announcement as Sacramento bolsters its frontcourt in pursuit of a back-to-back title defense.',
      'GALLOWAY SECURES $171.87M EXTENSION TO STAY IN SAN DIEGO\nMeanwhile in Southern California, the San Diego Strykers finalized terms to bring back versatile two-way forward Johnny Galloway on an identical 4-year, $171.87 million pact. Galloway, rated 88 OVR with elite positional versatility across both forward spots (6\'5", 240 lbs, Portland State), rejoins reigning MVP A.J. Hinton (99 OVR), scoring dynamo DeAnte Gray (96 OVR), and playmaker Ray Gambino Gamble (94 OVR). Under new head coach Adam Saunders, Galloway\'s lockdown perimeter and interior defense solidifies the Strykers as top-tier championship favorites heading into Opening Night against Long Beach on October 17.',
      'IMPACT ON THE TITLE RACE\nWith both players locked into long-term contracts, Sacramento and San Diego have solidified their rosters with prime All-Defensive caliber talent. Both franchises will square off twice during the Season 4 regular season in what promises to be two of the most heavily anticipated cross-conference battles of the year.'
    ],
    quotes: [
      {
        speaker: 'Nate Duncan',
        title: 'NBA / CCH Analyst',
        quote: 'Several news outlets reporting that Adrian Pognotti will join the Stallions on a 4yr/$171.87M contract.'
      },
      {
        speaker: 'Sacramento Stallions',
        title: 'Official Team Statement',
        quote: 'The dotted line has been signed. Adrian Pognotti is now a part of StallionsNation. Here we go!'
      },
      {
        speaker: 'Nabil Karim',
        title: 'CCH Insider',
        quote: 'Strykers secure the services of Johnny Galloway with a 4yr/$171.87M contract.'
      },
      {
        speaker: 'San Diego Strykers',
        title: 'Official Team Statement',
        quote: 'It\'s a done deal, folks! Johnny Galloway is joining us on a 4yr/$171.87M deal. Welcome!'
      }
    ],
    playerStats: [
      { player: 'Adrian Pognotti', team: 'Sacramento Stallions', stat: '87 OVR • 7\'2", 280 lbs (4yr/$171.87M)' },
      { player: 'Johnny Galloway', team: 'San Diego Strykers', stat: '88 OVR • 6\'5", 240 lbs (4yr/$171.87M)' },
      { player: 'Pognotti Record', team: 'CCH All-Time', stat: '10 BLK in a Single Game' },
      { player: 'Galloway Accolades', team: 'San Diego Strykers', stat: 'All-Defensive 1st Team' }
    ]
  },
  {
    id: 's4-schedule-announcement',
    title: 'Official Season 4 Schedule Released: 132 Regular-Season Games, Opening Night Slate & Key Rivalries',
    subtitle: 'The CCH League Office reveals the complete 22-game calendar for all 12 franchises from Oct 17 through Apr 9—highlighted by an explosive 5-game Opening Night, holiday doubleheaders, and Underwood’s first derby against the Strykers.',
    date: 'Season 4 Official Schedule Release',
    season: 4,
    category: 'feature',
    featured: true,
    author: 'CCH League Operations & Scheduling Desk',
    readTime: '4 min read',
    imageUrl: '/logos/cch_league_logo.png',
    imageCaption: 'Official CCH Season 4 Schedule Release • 132 Games Across 12 Franchises',
    headlineQuote: 'Season 4 brings the most balanced and fiercely competitive schedule in league history. Every single game matters with 12 loaded rosters fighting for playoff seeding.',
    contentParagraphs: [
      'CALIFORNIA — The Cali Championship Hoops League Office has officially ratified and published the complete 132-game regular-season schedule for Season 4. All 12 franchises will contest a grueling 22-game slate spanning seven months from Opening Night on October 17 through the regular season finale on April 9.',
      'OPENING NIGHT BLOCKBUSTER SLATE (OCTOBER 17)\nSeason 4 tips off with five marquee matchups across California:\n• Anaheim Admirals at Oakland Renegades\n• San Diego Strykers at Long Beach Vipers\n• Sacramento Stallions at California Reds\n• San Jose Tigersharks at Fresno Mad Dogs\n• San Diego Sabrewolves at Los Angeles Dynamics',
      'MARQUEE RIVALRIES & KEY DATES\n• San Diego Cross-Town Derby: Former Strykers coach Jacob Underwood leads the Sabrewolves into battle against his former squad on Jan 16 (at Strykers) and Feb 6 (at Sabrewolves).\n• Christmas Day Showcase (Dec 25): San Diego Sabrewolves visit the Oakland Coliseum to take on the Oakland Renegades.\n• Rematch of the Season 3 Finals: Sacramento Stallions meet the Fresno Mad Dogs on Oct 31 (at Fresno) and Nov 26 (at Sacramento).\n• Regular Season Finale (April 9): Anaheim Admirals travel to face the California Reds in the final regular season clash before the playoffs.',
      'BROWSE THE FULL SCHEDULE\nFans can explore the complete schedule in the Schedule tab, filtering by month, team, conference, and matchup.'
    ],
    quotes: [
      {
        speaker: 'Ray Lenearl',
        title: 'CCH Commissioner',
        quote: 'Season 4 brings the most balanced and fiercely competitive schedule in league history. Every single game matters with 12 loaded rosters fighting for playoff seeding.'
      },
      {
        speaker: 'Jacob Underwood',
        title: 'Head Coach • San Diego Sabrewolves',
        quote: 'Opening on the road against Los Angeles on Oct 17 will test our chemistry immediately. We are locked in for a 22-game war.'
      }
    ],
    playerStats: [
      { player: 'Total Games', team: 'League Slate', stat: '132 Regular Season Games' },
      { player: 'Games Per Team', team: 'All 12 Teams', stat: '22 Regular Season Games' },
      { player: 'Opening Night', team: 'League-Wide', stat: 'October 17 (5 Games)' },
      { player: 'Regular Season Finale', team: 'Admirals @ Reds', stat: 'April 9' }
    ]
  },
  {
    id: 's4-opening-day-rosters-unveiled',
    title: 'Season 4 Official Opening Day Rosters Unveiled: 132 Players, Elite Ratings & Complete Rotations',
    subtitle: 'From 99 OVR MVP A.J. Hinton and the Strykers super-team to Oakland\'s 96-92 backcourt tandem, Carlton Daugherty\'s arrival in Golden State, and 12 revamped coaching staffs—the official 11-man rosters for all 12 franchises are finalized.',
    date: 'Season 4 Official Release • Top Story',
    season: 4,
    category: 'feature',
    featured: true,
    author: 'CCH League Office & Operations Desk',
    readTime: '6 min read',
    imageUrl: ajHinton99Img,
    imageCaption: 'First 99 rated player in CCH History',
    audioUrl: 'https://archive.org/download/nba-2-k-24-2024-05-12-02-07-45/The_New_Architecture_of_CCH_Season_4.m4a',
    podcastInfo: {
      episodeTitle: 'The New Architecture of CCH Season 4: Roster Construction, 99 OVR Hinton & Complete Roster Breakdown',
      broadcastBy: 'CCH Media Network • Official Roster Breakdown Podcast',
      duration: 'Official Audio Podcast',
      description: 'Comprehensive Season 4 opening day breakdown: 132 active players, super-team constructions, 99 OVR A.J. Hinton, Oakland\'s explosive 96-92 tandem, rookie impacts, and 12-team rotation architecture.',
    },
    headlineQuote: 'We have the talent, but individual ratings do not win championships. Our singular focus is getting to the Finals and finishing the job.',
    contentParagraphs: [
      'CALIFORNIA — The Cali Championship Hoops front office has formally certified and published the complete 11-man Opening Day Rosters for all 12 franchises ahead of the Season 4 tip-off. With 132 players under active contract, the league enters its most fiercely contested regular season campaign.',
      'THE 90+ SUPERSTAR POWER RANKINGS & FRANCHISE ICONS\nThe top tier of the league is anchored by reigning MVP A.J. Hinton (San Diego Strykers), who stands alone at 99 OVR as the premier offensive force in basketball. He is joined in San Diego by All-Cali forward DeAnte Gray (96 OVR) and floor general Ray Gambino Gamble (94 OVR) to form the highest-rated trio in CCH history.\n\nIn Oakland, superstar Jamar Dean (96 OVR) and All-Star Alonzo Reece (92 OVR) lead a thunderous offensive backcourt. Los Angeles Dynamics field a menacing inside-out duo in Jack McMichael Jr. (96 OVR) and 7\'2" defensive titan Mo Alexander (94 OVR). Arch-rival San Diego Sabrewolves counter with 56-point scoring king Kirk Barnes (93 OVR) and 7\'4" rim protector Andre Creek (92 OVR). Defending regular season top seed California Reds feature Hungarian center Andor Marai (93 OVR) alongside Donald Rodman (88 OVR).',
      'ROOKIE INFLUX & NEW ROTATION CORNERSTONES\nAll 36 draft selections have claimed their active roster spots across the 12 teams. #1 overall pick Carlton Daugherty (85 OVR SF) steps into Golden State\'s starting lineup alongside Jud Thompson and veteran center Cameron Barkley. French phenom Stephan Sirven (84 OVR SG) pairs with Kirk Tinsley in Anaheim, while Dell Gooden (84 OVR PF/C) anchors San Jose alongside reigning ROTY Donald Hardy. In Long Beach, 7-foot Kentucky powerhouse Grok Wilkens (83 OVR C) unites with veteran forward J.C. McMillan.',
      'COACHING STAFFS & SIDELINE DIRECTION\nFour head coaches return to defend their established culture (Steve Porter in Anaheim, William Walker in California, Benjamin Nelson in Sacramento, and Michael Stauffer in San Jose), while eight franchises debut new tacticians, including Jacob Underwood taking over the Sabrewolves, Adam Saunders with the Strykers, Pooh Splitter with the Dynamics, Stretch Roberts returning to Long Beach, Ronnie Flores in Fresno, Wyatt Zimmerman in Golden State, Carson Goodwin in Oakland, and Zack Randle in San Francisco.',
      'HOW TO EXPLORE\nFans and analysts can view every single player\'s ratings, jersey numbers, college origins, physical measurables, and team rosters through the official Season 4 Rosters Hub tab or by clicking on any franchise in the directory.'
    ],
    quotes: [
      {
        speaker: 'A.J. Hinton',
        title: 'Reigning MVP • San Diego Strykers (99 OVR)',
        quote: 'We have the talent, but individual ratings do not win championships. Our singular focus is getting to the Finals and finishing the job.'
      },
      {
        speaker: 'Ray Lenearl',
        title: 'CCH Commissioner',
        quote: 'Every roster has been constructed to compete for the championship. The depth of talent across all 12 teams ensures that every regular season matchup will have postseason intensity.'
      },
      {
        speaker: 'Wyatt Zimmerman',
        title: 'Head Coach • Golden State Enterprise',
        quote: 'With Carlton Daugherty, Cameron Barkley, and our young core, we have built a roster that can compete with anyone in the league.'
      }
    ],
    playerStats: [
      { player: 'Highest Rated Player', team: 'A.J. Hinton (Strykers)', stat: '99 OVR SG • Reigning MVP' },
      { player: 'Highest Rated Duo', team: 'Jamar Dean & Alonzo Reece (Renegades)', stat: '96 & 92 OVR Backcourt' },
      { player: 'Highest Rated Rookie', team: 'Carlton Daugherty (Enterprise)', stat: '85 OVR SF • #1 Pick' },
      { player: 'Total Active Players', team: 'League-Wide', stat: '132 Players across 12 Teams' }
    ]
  },
  {
    id: 's4-draft-recap-steals-and-reaches',
    title: 'Season 4 Draft Recap: Steals, Reaches & Franchise Hauls Audio Special',
    subtitle: 'From Golden State landing consensus #1 Carlton Daugherty to Duke steal King Jordan, French sharpshooter Stephan Sirven, and Santa Clara value pick Isaac Levingston—listen to the official 3-round draft recap and team grades breakdown.',
    date: 'Season 4 Draft • Official Audio Podcast',
    season: 4,
    category: 'recap',
    featured: true,
    author: 'CCH Draft War Room & Analytics Desk',
    readTime: '6 min read',
    imageUrl: '/logos/cch_league_logo.png',
    imageCaption: 'Official Cali Championship Hoops League Crest • Season 4 Draft Class Recap',
    audioUrl: 'https://archive.org/download/nba-2-k-24-2024-05-12-02-07-45/CCH_Season_Four_Draft_steals_and_reaches.m4a',
    podcastInfo: {
      episodeTitle: 'CCH Season Four Draft: Steals, Reaches & Franchise Hauls',
      broadcastBy: 'CCH Draft War Room • Official Recap Podcast',
      duration: 'Official Audio Broadcast',
      description: 'Comprehensive 3-round draft breakdown covering all 36 selections: Golden State\'s dream haul with Carlton Daugherty & King Jordan, the biggest draft steals, surprise reaches, and immediate franchise outlooks.',
    },
    headlineQuote: 'Draft night transformed the entire competitive landscape of Season 4. From franchise-altering cornerstones to late-round steals that will define playoff rotations, every general manager made their mark.',
    contentParagraphs: [
      'CALIFORNIA — The Season 4 Cali Championship Hoops Draft is officially in the books, delivering 36 new selections across 3 historic rounds. The CCH Media Network presents the official Draft Recap Special, breaking down every team\'s draft strategy, notable steals, controversial reaches, and rookie projections.',
      'THE CONSENSUS #1 & LOTTERY FIREWORKS\nGolden State Enterprise capitalized on the top overall pick by drafting UC San Diego standout Carlton Daugherty (SF, 85 OVR), pairing the consensus top player with head coach Wyatt Zimmerman. Anaheim secured French perimeter sniper Stephan Sirven (SG, 84 OVR) at #2, San Jose nabbed versatile stretch forward Dell Gooden (PF/C, 84 OVR) at #3, Long Beach anchored their defense with 7-foot Kentucky titan Grok Wilkens (C, 84 OVR) at #4, and Fresno acquired Louisiana-Monroe jumbo playmaker R.J. Rush (PG, 83 OVR) at #5.',
      'BIGGEST DRAFT STEALS\n• King Jordan (Round 3, Pick 1 • Golden State Enterprise • Duke, 75 OVR): Projected as a high 2nd-round talent, Duke scoring guard King Jordan slid into Round 3, giving Golden State a dynamic bench scoring punch.\n• Isaac Levingston (Round 3, Pick 12 • Sacramento Stallions • Santa Clara, 75 OVR): The final pick of the draft proved to be an absolute coup for Sacramento, adding a 6\'11" low-post master with Grade A interior scoring touch.\n• Carl Marks (Round 1, Pick 8 • Long Beach Vipers • Pacific, 81 OVR): Pacific big man provides instant rim-protection and paint authority.\n• Tingus Atgusanas (Round 1, Pick 9 • San Diego Sabrewolves • Latvia, 80 OVR): 6\'10" Latvian stretch forward who brings elite glass-cleaning and inside scoring touch.',
      'SURPRISE REACHES & BOLD STRATEGIES\nSeveral front offices drafted for immediate tactical necessity rather than consensus board ranking. Oakland made a decisive move for Arizona State floor general Rodger Green (PG, 78 OVR) at Pick 9, while San Francisco prioritized Texas perimeter sharpshooter Donald Jones (SG, 77 OVR) at Pick 11 to bolster their backcourt spacing.',
      'LISTEN TO THE FULL PODCAST\nStream the complete audio recap above for in-depth team-by-team draft grades, player fit analysis, and rookie season predictions.'
    ],
    quotes: [
      {
        speaker: 'CCH Draft War Room',
        title: 'Lead Draft Analyst',
        quote: 'Golden State Enterprise walked away with the single most impactful draft class in league history: an 85 OVR superstar in Carlton Daugherty and two ready-to-play rotation pieces in Jud Thompson and King Jordan.'
      },
      {
        speaker: 'Ray Lenearl',
        title: 'CCH Commissioner',
        quote: 'The depth of this Season 4 class is unprecedented. The players selected in Rounds 2 and 3 will be competing in high-leverage playoff minutes this season.'
      }
    ],
    playerStats: [
      { player: 'Top Overall Pick', team: 'Carlton Daugherty (Golden State)', stat: '85 OVR SF • UC San Diego' },
      { player: 'Biggest Steal', team: 'King Jordan (Golden State)', stat: '75 OVR SG • Round 3 Pick 1 (Duke)' },
      { player: 'Mr. Irrelevant Value', team: 'Isaac Levingston (Sacramento)', stat: '75 OVR PF • Round 3 Pick 12 (Santa Clara)' },
      { player: 'International Jewel', team: 'Stephan Sirven (Anaheim)', stat: '84 OVR SG • Pick 2 (France)' },
    ]
  },
  {
    id: 's4-carlton-daugherty-profile',
    title: 'Franchise Transformed: Carlton Daugherty Drafted #1 Overall by Golden State Enterprise',
    subtitle: 'Official Draft Profile & Scouting Deep-Dive on UC San Diego\'s 85 OVR two-way superstar wing—plus how Enterprise GM and coach Wyatt Zimmerman landed the ultimate cornerstone alongside Jud Thompson and King Jordan.',
    date: 'Season 4 Draft Special • Top Story',
    season: 4,
    category: 'feature',
    featured: true,
    author: 'CCH Scouting & Analytics Desk',
    readTime: '5 min read',
    imageUrl: carltonDaughertyImg,
    imageCaption: 'Official CCH Draft Profile Card • Carlton Daugherty (SF, UC San Diego • #1 Pick to Golden State Enterprise • 85 OVR)',
    audioUrl: 'https://archive.org/download/nba-2-k-24-2024-05-12-02-07-45/Daugherty_versus_Wilkens_for_Franchise_Foundation.m4a',
    podcastInfo: {
      episodeTitle: 'Draft Special: Daugherty vs. Wilkens for Franchise Foundation',
      broadcastBy: 'CCH Draft War Room • Official Scouting Podcast',
      duration: 'Official Audio Breakdown',
      description: 'Scouting breakdown examining how Carlton Daugherty\'s lethal 3-level scoring and A+ perimeter defense make him the premier franchise-altering prospect of Season 4.',
    },
    headlineQuote: 'Carlton Daugherty possesses the rarest combination in modern basketball: lethal 40%+ three-point accuracy off the catch or bounce, relentless downhill finishing, and true lockdown perimeter defense against premier scorers.',
    contentParagraphs: [
      'SAN FRANCISCO — With the first overall pick in the Season 4 Cali Championship Hoops Draft, Golden State Enterprise selected small forward Carlton Daugherty out of UC San Diego, locking in the consensus #1 prospect and most anticipated rookie in league history.',
      'A GENERATIONAL TWO-WAY THREE-LEVEL CORNERSTONE\nStanding 6\'7" and boasting an immaculate 85 overall rating, Daugherty earned unanimous top-tier grades across all scouting departments. His attribute breakdown represents the archetype of a modern championship wing: Grade A+ Three-Point Marksmanship, Grade A+ Lockdown Perimeter Defense, Grade A Inside Finishing, and Grade A- Mid-Range Pull-Up touch.',
      'THE UC SAN DIEGO LEGACY TO ENTERPRISE SYSTEM\nDaugherty dominated collegiate basketball with effortless scoring bursts and an unyielding defensive motor. For new Enterprise head coach Wyatt Zimmerman, Daugherty provides an immediate centerpiece to construct both an explosive fastbreak transition attack and a half-court defensive fortress in the Bay Area.',
      'A HISTORIC DRAFT CLASS FOR GOLDEN STATE\nGolden State did not stop with Daugherty. The Enterprise assembled a masterclass draft haul by grabbing sharpshooting point guard Jud Thompson (St. Peter\'s, 77 OVR) in Round 2, and scoring steal King Jordan (Duke, 75 OVR) in Round 3. With Daugherty leading the wing, Thompson setting the table, and Jordan providing defensive bite, the Enterprise have accelerated from rebuilding hopefuls straight into title contention.'
    ],
    quotes: [
      {
        speaker: 'Carlton Daugherty',
        title: '#1 Overall Pick • Golden State Enterprise (85 OVR SF)',
        quote: 'Putting on the Golden State jersey is an honor. I take pride in guarding the opposing team\'s best scorer every single night and making winning plays on both ends of the floor. We are building something special here.'
      },
      {
        speaker: 'Wyatt Zimmerman',
        title: 'Head Coach • Golden State Enterprise',
        quote: 'Carlton was our target from the very beginning. His work ethic, maturity, and complete two-way skillset make him the ideal leader for our franchise culture.'
      }
    ],
    playerStats: [
      { player: 'Carlton Daugherty', team: 'Golden State Enterprise', stat: '85 OVR • #1 Overall Pick • SF' },
      { player: 'Key Attributes', team: 'Scouting Grades', stat: 'A+ 3PT • A+ Perimeter D • A Inside' },
      { player: 'Pro Comparison', team: 'Style Blueprint', stat: 'Kawhi Leonard / Jayson Tatum hybrid' },
    ]
  },
  {
    id: 's4-draft-big-board-unveiled',
    title: 'Season 4 Draft Central: 44 Verified Prospects Unveiled on Official Big Board',
    subtitle: 'From UC San Diego scoring phenom Carlton Daugherty (#1) and Euro sniper Stephan Sirven (#2) to Minnesota powerhouse Dell Gooden (#3), Kentucky rim anchor Grok Wilkens (#4), jumbo floor general R.J. Rush (#5), and Wyoming sharpshooter Lloyd Boomer (#6), front offices prepare for a generational draft class.',
    date: 'Season 4 Offseason • Latest Release',
    season: 4,
    category: 'offseason',
    featured: true,
    author: 'CCH Scouting Department',
    readTime: '6 min read',
    audioUrl: 'https://archive.org/download/nba-2-k-24-2024-05-12-02-07-45/Daugherty_versus_Wilkens_for_Franchise_Foundation.m4a',
    podcastInfo: {
      episodeTitle: 'Draft Special: Daugherty vs. Wilkens for Franchise Foundation',
      broadcastBy: 'CCH Draft War Room • Official Scouting Podcast',
      duration: 'Official Audio Breakdown',
      description: 'Exclusive scouting debate analyzing whether front offices should target perimeter scoring superstar Carlton Daugherty (#1) or defensive anchor Grok Wilkens (#4) at the top of the Season 4 Draft.',
    },
    headlineQuote: 'This is the deepest draft pool in Cali Championship Hoops history. With nine California collegiate programs represented and game-changing talent across all five positions, franchise fortunes will pivot on draft night.',
    contentParagraphs: [
      'CALIFORNIA — The official Big Board for the upcoming Season 4 Cali Championship Hoops Draft has been finalized, featuring 44 verified prospects scouted across collegiate tournaments, international leagues, and high school circuits.',
      'THE TIER 1 TITANS: DAUGHERTY, SIRVEN, GOODEN, WILKENS, RUSH, BOOMER & GILMORE HEADLINE TOP BOARD\nAt the peak of the 2026 class sits Carlton Daugherty (SF, UC San Diego, 85 OVR), a three-level scoring wing with elite A+ perimeter shooting and lockdown on-ball defense. Daugherty is joined by French sharpshooter Stephan Sirven (SG, France, 84 OVR), Minnesota dynamic stretch big Dell Gooden (PF/C, 84 OVR), Kentucky 7-foot defensive powerhouse Grok Wilkens (C, 84 OVR), Louisiana-Monroe 6’6" jumbo point guard engine R.J. Rush (PG, 83 OVR), Wyoming high-octane offensive guard Lloyd Boomer (PG, 83 OVR), and Pacific stopper Damian Gilmore (SF/SG, 83 OVR).',
      'CALIFORNIA COLLEGIATE PIPELINE STANDS TALL\nNine local programs feature premier draft talent ready to make immediate professional impacts:\n• Carlton Daugherty (UC San Diego, #1 Rank, 85 OVR SF)\n• Damian Gilmore (Pacific, #7 Rank, 83 OVR SF/SG)\n• Carl Marks (Pacific, #8 Rank, 81 OVR PF/C)\n• Leo Bass (San Jose State, #10 Rank, 80 OVR C)\n• Robert Riley (Loyola Marymount, #13 Rank, 78 OVR SF)\n• Isaac Levingson (Santa Clara, #23 Rank, 75 OVR PF/C)\n• Rod Hammonds (San Francisco, #24 Rank, 75 OVR PF/SF)\n• Nelson Battle (Mt. San Jacinto JUCO, #34 Rank, 72 OVR PG/SG)\n• Frederick Lloyd (UC Davis, #38 Rank, 70 OVR PF/C)',
      'FRANCHISE BUILDING BLOCKS ACROSS ALL TIERS\nFrom lottery rim-protectors like Carl Marshall (Georgia, 80 OVR) and Latvian stretch big Tingus Atgusanas (Latvia, 80 OVR), down to sleeper playmakers and defensive stoppers throughout the mid and late rounds, every organization holds ammunition to transform their franchise trajectory.'
    ],
    quotes: [
      {
        speaker: 'Ray Lenearl',
        title: 'CCH Commissioner',
        quote: 'The talent pipeline coming into Season 4 is unprecedented. Fans and general managers will see players who can step onto the floor in Week 1 and alter the championship landscape.'
      },
      {
        speaker: 'R.J. Rush',
        title: '#5 Ranked Prospect • Louisiana-Monroe (83 OVR PG)',
        quote: 'Being a 6’6" point guard who can score at all three levels and run the entire offense gives me an edge. I am ready to step in and lead any team to playoff contention.'
      },
      {
        speaker: 'Carlton Daugherty',
        title: '#1 Ranked Prospect • UC San Diego (85 OVR SF)',
        quote: 'Staying in California and competing against the best players in the world is the ultimate dream. Whatever team calls my name is getting a competitor ready to win on day one.'
      }
    ],
    playerStats: [
      { player: 'Carlton Daugherty', team: 'UC San Diego', stat: '85 OVR • #1 Overall SF' },
      { player: 'Stephan Sirven', team: 'France', stat: '84 OVR • #2 Overall SG' },
      { player: 'Dell Gooden', team: 'Minnesota', stat: '84 OVR • #3 Overall PF/C' },
      { player: 'Grok Wilkens', team: 'Kentucky', stat: '84 OVR • #4 Overall C' },
      { player: 'R.J. Rush', team: 'Louisiana-Monroe', stat: '83 OVR • #5 Overall PG' },
      { player: 'Lloyd Boomer', team: 'Wyoming', stat: '83 OVR • #6 Overall PG' },
    ]
  },
  {
    id: 's4-head-coaches-introduction',
    title: 'Season 4 Head Coaches Unveiled: Continuity Meets High-Stakes Sideline Shakeups',
    subtitle: 'With four battle-tested championship tacticians returning and eight franchises debuting new sideline leadership, Cali Championship Hoops enters Season 4 with unprecedented tactical intrigue across all 12 franchises.',
    date: 'Season 4 Offseason',
    season: 4,
    category: 'offseason',
    featured: true,
    author: 'Front-Office Insider',
    readTime: '5 min read',
    audioUrl: 'https://archive.org/download/nba-2-k-24-2024-05-12-02-07-45/Cali_Hoops_Season_4_Coaching_Shakeups.m4a',
    podcastInfo: {
      episodeTitle: 'Season 4 Coaching Shakeups & Sideline Carousel Special',
      broadcastBy: 'CCH Media Network • Front-Office Insider',
      duration: 'Official Audio Broadcast',
      description: 'Official audio breakdown discussing all 12 head coaches, tactical identities, the Underwood defection to the Sabrewolves, and coaching storylines entering Season 4.',
    },
    imageUrl: jacobUnderwoodImg,
    imageCaption: 'The Season 4 Head Coaching Class: 12 Leaders Setting the Course for Championship Glory',
    headlineQuote: 'The sideline chess match in Season 4 will be the fiercest in league history. Four enduring pillars defend their culture against eight fresh tacticians determined to reshape the championship hierarchy.',
    contentParagraphs: [
      'CALIFORNIA — As the dust settles on the wildest offseason in Cali Championship Hoops history, the league officially unveils the 12 head coaches who will command the sidelines for Season 4. Marked by blockbuster cross-town defections, coaching royalty returns, and ambitious new tacticians stepping into high-pressure roles, the tactical landscape has never been more competitive.',
      'THE RETURNING VANGUARD: FOUR STALWARTS OF CONTINUITY\nWhile the coaching carousel spun at dizzying speeds this summer, four franchises chose to double down on their proven masterminds:\n\n• Steve Porter (Anaheim Admirals, 4th Season): Entering his fourth consecutive season in Anaheim, Porter represents the gold standard of steady player development. Porter has built the Admirals around sharp perimeter ball movement, leading the league in free-throw efficiency and maximizing dead-eye shooter Kirk Tinsley.\n\n• William Walker (California Reds, 4th Season): The reigning 2-Time CCH Coach of the Year (Season 2 & Season 3) and Season 2 Champion. Walker transformed California from a 9-game losing streak in Season 1 into a back-to-back regular season juggernaut, orchestrating the superstar tandem of Lamar Anderson and defensive anchor Andor Marai.\n\n• Benjamin Nelson (Sacramento Stallions, 4th Season): The winningest coach in CCH history. With two championship rings (Season 1 & Season 3) and three consecutive Finals appearances, Nelson remains on the throne. Season 4 will test his tactical genius as he constructs a new offensive identity following the retirement of legendary Finals MVP Dorell Kabal.\n\n• Michael Stauffer (San Jose Tigersharks, 3rd Season): Entering his third year at the helm in San Jose after taking over in Season 2. Stauffer brought home the rivalry Platinum Cup and has established one of the league’s grittiest frontcourts centered around rookie phenom Dell Gooden and Donald Hardy.',
      'THE NEWCOMERS & HIGH-PROFILE SHAKEUPS: EIGHT SIDELINES REBORN\nEight organizations enter Season 4 under new direction, featuring veteran switches, beloved reunions, and high-energy newcomers:\n\n• Jacob Underwood (San Diego Sabrewolves): The biggest coaching defection in league history. After mentoring A.J. Hinton to the Season 3 MVP with the Strykers, Underwood crossed enemy lines to sign a monumental 4-year, $29.11M deal with the arch-rival Sabrewolves. Underwood now commands 56-point scoring king Kirk Barnes and DPOY Wes Taylor.\n\n• Adam Saunders (San Diego Strykers): Stepping directly into the fire in San Diego, Saunders takes the helm of a championship-ready Strykers roster hungry for redemption, boasting MVP A.J. Hinton, floor general Ray Gambino Gamble, and All-Cali forward DeAnte Gray.\n\n• Pooh Splitter (Los Angeles Dynamics): After three seasons guiding the Fresno Mad Dogs to the Season 3 Finals in an iconic Cinderella run, Splitter brings his hard-nosed defensive toughness down south to Los Angeles, taking over a perennial contender headlined by Mo Alexander and Jack McMichael Jr.\n\n• Stretch Roberts (Long Beach Vipers, 4th Season): The Season 1 Coach of the Year returns to the sidelines after taking a personal leave in Season 3. Roberts brings his infectious energy back to Long Beach to lead veteran forward J.C. McMillan and 7-foot rookie center Grok Wilkens.\n\n• Ronnie Flores (Fresno Mad Dogs): Handed the keys in Fresno following Splitter’s departure, Flores inherits a passionate underdog culture and looks to keep the Mad Dogs in title contention with an up-tempo transition engine led by rookie Lloyd Boomer.\n\n• Wyatt Zimmerman (Golden State Enterprise): Named head coach in the East Bay, Zimmerman brings modern pace-and-space philosophies designed to unlock #1 overall pick Carlton Daugherty, Jud Thompson, and veteran center Cameron Barkley.\n\n• Carson Goodwin (Oakland Renegades): Taking over in Oakland, Goodwin looks to unleash scoring machines Jamar Dean and Alonzo Reece in a high-octane offensive attack.\n\n• Zack Randle (San Francisco Knights): Charged with guiding the tactical Knights, Randle brings refined motion schemes tailored to dynamic rookie wing Damian Gilmore and former #1 pick Gheorghe Stefan.'
    ],
    quotes: [
      {
        speaker: 'Ray Lenearl',
        title: 'CCH Commissioner',
        quote: 'Coaching in Cali Championship Hoops requires supreme tactical adaptability and mental fortitude. With four tenured legends and eight dynamic new leaders, Season 4 will showcase masterclasses on every sideline.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds (2x Coach of the Year)',
        quote: 'Continuity is our greatest weapon, but complacency is the ultimate trap. Every team in this league upgraded their sideline brainpower this offseason. We are ready for the challenge.'
      },
      {
        speaker: 'Jacob Underwood',
        title: 'Head Coach • San Diego Sabrewolves',
        quote: 'A new chapter, a new city-wide standard. The Sabrewolves have all the pieces to hang banners, and we are going to dictate terms every single night.'
      }
    ],
    coachesList: [
      {
        name: 'Steve Porter',
        team: 'Anaheim Admirals',
        teamId: 'anaheim-admirals',
        status: 'Returning',
        tenure: '4th Season\n(Inaugural Head Coach)',
        tenureYears: '4th Season',
        tenureNote: '(Inaugural Head Coach)',
        photo: sPorterImg,
        background: 'Continuous sideline anchor for Anaheim since Day 1. Specialist in perimeter execution, free-throw efficiency (.804 FT%), and unlocking dynamic scorer Kirk Tinsley.',
        philosophy: 'Disciplined ball movement, spacing, and perimeter precision.'
      },
      {
        name: 'William Walker',
        team: 'California Reds',
        teamId: 'california-reds',
        status: 'Returning',
        tenure: '4th Season\n(Season 2 & 3 Coach of the Year)',
        tenureYears: '4th Season',
        tenureNote: '(Season 2 & 3 Coach of the Year)',
        photo: wWalkerImg,
        background: 'Architect of California’s historic Season 2 Championship and back-to-back 1st-place regular season finishes (18-4 in S2, 16-6 in S3). Master tactician alongside MVP Lamar Anderson.',
        philosophy: 'Unrelenting tempo, elite conditioning, and two-way dominance.'
      },
      {
        name: 'Benjamin Nelson',
        team: 'Sacramento Stallions',
        teamId: 'sacramento-stallions',
        status: 'Returning',
        tenure: '4th Season\n(2-Time CCH Champion: S1 & S3)',
        tenureYears: '4th Season',
        tenureNote: '(2-Time Champion: S1 & S3)',
        photo: bNelsonImg,
        background: 'The league’s most decorated coach, leading Sacramento to three straight CCH Finals and two titles. Now re-tooling the Stallions around George Madsen in the post-Kabal era.',
        philosophy: 'Championship culture, defensive poise, and situational clutch execution.'
      },
      {
        name: 'Michael Stauffer',
        team: 'San Jose Tigersharks',
        teamId: 'san-jose-tigersharks',
        status: 'Returning',
        tenure: '3rd Season\n(Took over in Season 2)',
        tenureYears: '3rd Season',
        tenureNote: '(Took over in Season 2)',
        photo: mStaufferImg,
        background: 'Enters his 3rd year steering San Jose after transforming the team’s interior grit. Captured the Platinum Cup and pairs rookie #3 pick Dell Gooden alongside Donald Hardy.',
        philosophy: 'Physical interior defense, dominant rebounding, and high-effort transition.'
      },
      {
        name: 'Ronnie Flores',
        team: 'Fresno Mad Dogs',
        teamId: 'fresno-mad-dogs',
        status: 'Newcomer',
        tenure: '1st Season in Fresno\n(New Head Coach)',
        tenureYears: '1st Season in Fresno',
        tenureNote: '(New Head Coach)',
        photo: rFloresImg,
        background: 'Takes the reins in Fresno following the Mad Dogs’ historic Season 3 Cinderella Finals run. Brings intense defensive pressure and fast-break schemes to empower rookie point guard Lloyd Boomer and forward Carson Graham.',
        philosophy: 'Relentless underdog energy, full-court pressure, and aggressive paint attacking.'
      },
      {
        name: 'Wyatt Zimmerman',
        team: 'Golden State Enterprise',
        teamId: 'golden-state-enterprise',
        status: 'Newcomer',
        tenure: '1st Season in Golden State\n(New Head Coach)',
        tenureYears: '1st Season in Golden State',
        tenureNote: '(New Head Coach)',
        photo: wZimmermanImg,
        background: 'Appointed to re-energize Golden State. Focuses on modern pace-and-space sets, capitalizing on #1 overall pick Carlton Daugherty, Jud Thompson, and veteran center Cameron Barkley.',
        philosophy: 'Five-out spacing, rapid ball rotation, and analytical shot selection.'
      },
      {
        name: 'Stretch Roberts',
        team: 'Long Beach Vipers',
        teamId: 'long-beach-vipers',
        status: 'Newcomer',
        tenure: '4th Season\n(Returned after S3 leave / S1 Coach of the Year)',
        tenureYears: '4th Season in Long Beach',
        tenureNote: '(Returned after S3 leave / S1 COTY)',
        photo: sRobertsImg,
        background: 'The charismatic Season 1 Coach of the Year triumphantly returns to the Vipers bench after taking a personal leave in Season 3. Now leads veteran forward J.C. McMillan and 7-foot rookie center Grok Wilkens.',
        philosophy: 'Empowering player confidence, high-octane tempo, and aggressive perimeter drives.'
      },
      {
        name: 'Pooh Splitter',
        team: 'Los Angeles Dynamics',
        teamId: 'los-angeles-dynamics',
        status: 'Newcomer',
        tenure: '1st Season in LA\n(Former Fresno HC, S1-S3)',
        tenureYears: '1st Season in LA',
        tenureNote: '(Former Fresno HC, S1-S3)',
        photo: pSplitterImg,
        background: 'The respected veteran makes a blockbuster move south to Los Angeles after three iconic seasons in Fresno. Pooh brings playoff grit to a star-studded Dynamics roster featuring Mo Alexander.',
        philosophy: 'Suffocating half-court defense, interior toughness, and disciplined execution.'
      },
      {
        name: 'Carson Goodwin',
        team: 'Oakland Renegades',
        teamId: 'oakland-renegades',
        status: 'Newcomer',
        tenure: '1st Season in Oakland\n(New Head Coach)',
        tenureYears: '1st Season in Oakland',
        tenureNote: '(New Head Coach)',
        photo: cGoodwinImg,
        background: 'Hired to steer Oakland’s explosive offense. Goodwin aims to unleash Jamar Dean and Alonzo Reece into the league’s top scoring attack.',
        philosophy: 'Fast-break transition, creative guard action, and perimeter aggression.'
      },
      {
        name: 'Zack Randle',
        team: 'San Francisco Knights',
        teamId: 'san-francisco-knights',
        status: 'Newcomer',
        tenure: '1st Season in San Francisco\n(New Head Coach)',
        tenureYears: '1st Season in San Francisco',
        tenureNote: '(New Head Coach)',
        photo: zRandleImg,
        background: 'Stepping in to lead the Knights, Randle brings a refined motion offense tailored around explosive rookie wing Damian Gilmore and former #1 overall pick Gheorghe Stefan.',
        philosophy: 'Motion basketball, pinpoint screening, and late-game tactical precision.'
      },
      {
        name: 'Jacob Underwood',
        team: 'San Diego Sabrewolves',
        teamId: 'san-diego-sabrewolves',
        status: 'Newcomer',
        tenure: '1st Season with Sabrewolves\n(Former Strykers HC, S2-S3)',
        tenureYears: '1st Season in San Diego (Wolves)',
        tenureNote: '(Former Strykers HC, S2-S3)',
        photo: jUnderwoodPhoto,
        background: 'Signed a record 4-year, $29.11M contract to jump across town to the Sabrewolves. Underwood pairs his offensive wizardry with scoring champion Kirk Barnes (56 pts) and DPOY Wes Taylor.',
        philosophy: 'Championship-level intensity, tailored isolation schemes, and elite defensive switching.'
      },
      {
        name: 'Adam Saunders',
        team: 'San Diego Strykers',
        teamId: 'san-diego-strykers',
        status: 'Newcomer',
        tenure: '1st Season with Strykers\n(New Head Coach)',
        tenureYears: '1st Season in San Diego (Strykers)',
        tenureNote: '(New Head Coach)',
        photo: aSaundersImg,
        background: 'Selected to lead the Strykers into a new era following Underwood’s departure. Entrusted with reigning MVP A.J. Hinton and All-Star point guard Ray Gambino Gamble to capture San Diego’s first crown.',
        philosophy: 'Up-tempo firepower, seamless backcourt synergy, and defensive resilience.'
      }
    ]
  },
  {
    id: 's4-underwood-defection',
    title: 'SHOCKWAVES IN SAN DIEGO: Underwood Defects to Arch-Rival Sabrewolves',
    subtitle: 'In the most stunning front-office defection in CCH history, head coach Jacob Underwood turns down a lucrative Strykers extension to sign a monumental 4-year, $29.11M deal with cross-town rival Sabrewolves.',
    date: 'Season 4 Offseason',
    season: 4,
    category: 'offseason',
    featured: false,
    author: 'League Wire • San Diego Beat',
    readTime: '3 min read',
    imageUrl: jacobUnderwoodImg,
    imageCaption: 'Head Coach Jacob Underwood Signs 4-Year, $29.11M Deal With San Diego Sabrewolves',
    teams: {
      team1: 'San Diego Sabrewolves',
      team1Id: 'san-diego-sabrewolves',
      team2: 'San Diego Strykers',
      team2Id: 'san-diego-strykers',
    },
    headlineQuote: 'When the cross-town Sabrewolves entered the picture with a blank check and a vision of defensive dominance, Underwood didn\'t just walk away—he crossed the deepest battle lines in the league.',
    contentParagraphs: [
      'SAN DIEGO, CA — The San Diego basketball landscape has been split wide open. In the most stunning front-office defection in Cali Championship Hoops history, head coach Jacob Underwood has turned down a lucrative contract extension with the San Diego Strykers to sign a monumental four-year, $29.11 million contract with their bitter cross-town rivals, the San Diego Sabrewolves.',
      'The move, finalized just hours into the Season 4 offseason, has sent shockwaves through the league and instantly turned the "Battle of San Diego" into a blood feud.',
      'The Decision That Rocked the Strykers\nUnderwood was widely expected to sign a long-term extension to remain the mastermind of the Strykers. Hired in Season 2 to replace Jake Thomas, Underwood immediately transformed the Strykers into an offensive juggernaut, culminating in a spectacular Season 3 campaign where superstar guard A.J. Hinton captured the league MVP award under his tutelage.',
      'Sources close to the Strykers organization reveal that negotiations for an extension had been ongoing for weeks. However, Underwood reportedly grew frustrated with the front office\'s hesitation to meet his valuation and their philosophical differences regarding future roster construction.',
      'When the cross-town Sabrewolves entered the picture with a blank check and a vision of defensive dominance, Underwood didn\'t just walk away—he crossed the deepest battle lines in the league.',
      'A Rivalry Redefined: Joining the Sabrewolves\nBy joining the Sabrewolves, Underwood takes the reins of a franchise known for its hard-nosed, suffocating defensive identity. Under former coach Milan Mack, the Sabrewolves consistently fielded elite defensive units, led by Season 3 Defensive Player of the Year Wes Taylor and interior anchor Andre Creek.',
      'The irony is thick: Underwood\'s new squad features single-game scoring king Kirk Barnes, who famously torched Underwood\'s Strykers for a league-record 56 points in February of Season 3. Now, the coach who spent nights trying to draw up defensive schemes to stop Barnes will be drawing up plays to unleash him.',
      'Betrayal on the Hardwood: How the Strykers Reacted\nThe reaction from the Strykers\' camp has been nothing short of volatile. Fans have taken to social media to voice their outrage, labeling Underwood a "traitor" for joining the team\'s primary rival.',
      'Strykers star and reigning MVP A.J. Hinton reportedly expressed "extreme disappointment and shock" upon hearing the news, having built a close relationship with Underwood over the past two seasons. The Strykers front office is now left in an incredibly vulnerable position: they have a championship-ready roster featuring Hinton and elite point guard Ray Gambino Gamble, but no head coach to guide them into Season 4.'
    ],
    quotes: [
      {
        speaker: 'A.J. Hinton',
        title: 'Reigning CCH MVP • San Diego Strykers',
        quote: 'Extreme disappointment and shock. We built something special here over two seasons and were ready to go all the way.'
      },
      {
        speaker: 'Jacob Underwood',
        title: 'Head Coach • San Diego Sabrewolves',
        quote: 'The vision presented by the Sabrewolves leadership aligns with my championship ambitions. I am ready for the next chapter in San Diego.'
      }
    ]
  },
  {
    id: 's3-championship-recap',
    title: 'Sacramento Stallions Claim Second CCH Title in 87-72 Finals Victory Over Fresno',
    subtitle: 'Finals MVP Dorell Kabal delivers a 25 PTS, 11 REB farewell performance on 78.6% FG alongside George Madsen’s 29 points to seal Sacramento’s dynasty status.',
    date: 'Season 3 Championship Night',
    season: 3,
    category: 'championship',
    featured: false,
    author: 'League Wire • Operations Sports Dynasty Beat',
    readTime: '4 min read',
    youtubeUrl: 'https://www.youtube.com/embed/3CFkc5G6EHM?si=0k2qFHmh1Z2vTP2Z',
    teams: {
      team1: 'Sacramento Stallions',
      team1Id: 'sacramento-stallions',
      score1: 87,
      team2: 'Fresno Mad Dogs',
      team2Id: 'fresno-mad-dogs',
      score2: 72,
    },
    headlineQuote: "To walk away with my second ring and Finals MVP trophy in my final career game is a storybook ending I could never have scripted better.",
    contentParagraphs: [
      "SACRAMENTO — In front of a raucous sellout crowd, the Sacramento Stallions captured their second CCH Championship in three seasons with a decisive 87-72 victory over the #8 seed Fresno Mad Dogs in the Season 3 Title Game.",
      "Led by legendary center Dorell Kabal, who announced his retirement following the contest, Sacramento cemented their legacy as the premier dynasty in Cali Championship Hoops history. Kabal dominated the paint with 25 points, 11 rebounds, and 3 blocks on 11-of-14 shooting (78.6% FG) in his final professional appearance.",
      "Co-star guard George Madsen provided lethal perimeter scoring, pouring in a game-high 29 points on 11-of-15 shooting, including 5-of-7 from three-point range.",
      "Guard Corie Ford added 14 points, while Lance Harrison dished out 7 assists to orchestrate Sacramento's second-half pull-away run.",
      "With the victory, Sacramento completes a 18-7 overall campaign, securing their second CCH Championship trophy (Season 1 and Season 3) after appearing in all three CCH Finals to date."
    ],
    quotes: [
      {
        speaker: 'Dorell Kabal',
        title: 'Season 3 Finals MVP • Sacramento Stallions',
        quote: "To walk away with my second ring and Finals MVP trophy in my final career game is a storybook ending I could never have scripted better."
      },
      {
        speaker: 'George Madsen',
        title: 'All-CCH Guard • Sacramento Stallions',
        quote: "Dorell set the standard for this entire organization from Day 1. Sending him off with a second banner on our home floor is the greatest feeling in basketball."
      },
      {
        speaker: 'Ray Lenearl',
        title: 'CCH Commissioner',
        quote: "Sacramento demonstrated elite poise throughout the postseason. Congratulations to coach, management, and fans on an unforgettable Season 3 finale."
      }
    ],
    playerStats: [
      { player: 'George Madsen', team: 'Sacramento Stallions', stat: '29 PTS, 4 AST, 5-7 3PT' },
      { player: 'Dorell Kabal', team: 'Sacramento Stallions', stat: '25 PTS, 11 REB, 3 BLK (11-14 FG)' },
      { player: 'Corie Ford', team: 'Sacramento Stallions', stat: '14 PTS, 3 AST' },
      { player: 'Lance Harrison', team: 'Sacramento Stallions', stat: '7 PTS, 7 AST, 2 STL' }
    ]
  },
  {
    id: 's3-podcast-special',
    title: 'SPECIAL BROADCAST: Kabal’s Final Ring & Underwood’s Defection Podcast Breakdown',
    subtitle: 'Listen to the official audio retrospective covering the Season 3 Championship, Dorell Kabal’s Hall-of-Fame retirement sendoff, and the seismic coaching shakeups heading into Season 4.',
    date: 'Season 3 Postseason Retrospective',
    season: 3,
    category: 'feature',
    featured: false,
    author: 'CCH Official Media Network',
    readTime: 'Audio Podcast • 4 min listen',
    audioUrl: 'https://archive.org/download/nba-2-k-24-2024-05-12-02-07-45/Kabal_s_Final_Ring_and_Underwood_s_Defection.m4a',
    podcastInfo: {
      episodeTitle: "Kabal's Final Ring & Underwood's Defection Breakdown",
      broadcastBy: 'CCH Dynasty Podcast • Sactown Media',
      duration: 'Championship Special • Official Audio',
      description: "Official postgame audio recap breaking down Dorell Kabal's Finals MVP retirement sendoff, Sacramento's second banner, and Jacob Underwood's cross-town coaching move.",
    },
    headlineQuote: "Inside the locker room moments, strategic adjustments, and offseason rumors that define the transition to Season 4.",
    contentParagraphs: [
      "In one of the most dramatic conclusions to a Cali Championship Hoops campaign, Season 3 closed with the Sacramento Stallions hoisting their second franchise title behind a 25-point, 11-rebound retirement masterpiece from Finals MVP Dorell Kabal.",
      "Beyond the on-court celebration, the aftermath unleashed an unprecedented coaching carousel. Former California Reds architect Jacob Underwood completed a shock defection to the San Diego Sabrewolves, setting off ripple effects that saw eight head coaching seats turn over.",
      "Stream the official audio podcast above to hear in-depth commentary on the tactical blueprints being completely reimagined across all 12 organizations."
    ]
  },
  {
    id: 's3-mvp-hinton-announcement',
    title: 'San Diego Strykers’ A.J. Hinton Named CCH Season 3 Most Valuable Player',
    subtitle: 'Perimeter scoring phenom captures league MVP honors averaging 21.1 PPG, topping Ray Gambino Gamble and Lamar Anderson in official voting.',
    date: 'Season 3 Awards Ceremony',
    season: 3,
    category: 'milestone',
    featured: false,
    author: 'CCH Awards Panel',
    readTime: '2 min read',
    headlineQuote: "A.J. Hinton delivered one of the most explosive offensive campaigns in CCH history.",
    contentParagraphs: [
      "SAN DIEGO — In official voting by league executives and media representatives, San Diego Strykers guard A.J. Hinton was named the Season 3 CCH Most Valuable Player.",
      "Hinton led the league in scoring efficiency and explosive perimeter production, averaging 21.1 points, 5.3 rebounds, 3.1 assists, and 1.1 steals per game.",
      "In final MVP voting, Hinton finished first ahead of San Diego guard Ray Gambino Gamble (18.1 PPG, 4.3 APG) and California Reds star Lamar Anderson (15.9 PPG, 4.8 APG)."
    ],
    playerStats: [
      { player: 'A.J. Hinton (1st MVP)', team: 'San Diego Strykers', stat: '21.1 PPG, 5.3 RPG, 3.1 APG' },
      { player: 'Ray Gambino Gamble (2nd MVP)', team: 'San Diego Strykers', stat: '18.1 PPG, 4.3 APG' },
      { player: 'Lamar Anderson (3rd MVP)', team: 'California Reds', stat: '15.9 PPG, 4.8 APG' }
    ]
  },
  {
    id: 's3-fresno-upset-recap',
    title: 'Quarterfinal Shockwave: #8 Seed Fresno Mad Dogs Stun #1 Seed California Reds 90-86',
    subtitle: 'The biggest upset in CCH postseason history sees Fresno oust the 16-6 regular season champions in a thrilling 90-86 clash.',
    date: 'Season 3 Quarterfinals',
    season: 3,
    category: 'recap',
    featured: false,
    author: 'League Wire',
    readTime: '3 min read',
    teams: {
      team1: 'Fresno Mad Dogs',
      team1Id: 'fresno-mad-dogs',
      score1: 90,
      team2: 'California Reds',
      team2Id: 'california-reds',
      score2: 86
    },
    headlineQuote: "Nobody outside our locker room gave us a chance against California. We played with heart and togetherness.",
    contentParagraphs: [
      "LOS ANGELES — In the biggest postseason upset in Cali Championship Hoops history, the #8 seed Fresno Mad Dogs defeated the top-seeded California Reds 90-86 in the Season 3 Quarterfinals.",
      "The Reds entered the playoffs as back-to-back regular season titles holders with a league-best 16-6 record under Coach of the Year William Walker and Executive of the Year Terry Hart.",
      "However, Fresno executed flawlessly down the stretch to pull off the 90-86 shocker, advancing to the Semifinals where they subsequently ousted Golden State Enterprise to earn a berth in the Season 3 CCH Finals."
    ]
  },
  {
    id: 's2-championship-reds-victory',
    title: 'California Reds Crowned Season 2 CCH Champions in 77-71 Triumph Over Sacramento',
    subtitle: 'Lamar Anderson claims Season 2 MVP & Finals MVP as California caps off a historic 18-4 campaign under Coach William Walker.',
    date: 'Season 2 Championship Night',
    season: 2,
    category: 'championship',
    featured: false,
    author: 'League Wire',
    readTime: '3 min read',
    teams: {
      team1: 'California Reds',
      team1Id: 'california-reds',
      score1: 77,
      team2: 'Sacramento Stallions',
      team2Id: 'sacramento-stallions',
      score2: 71
    },
    headlineQuote: "We redeemed ourselves after last year's playoff heartbreak. This trophy belongs to the entire California Reds family.",
    contentParagraphs: [
      "OAKLAND — Completing the greatest single-season turnaround in CCH history ('The Redemption Era'), the California Reds defeated the defending champion Sacramento Stallions 77-71 to capture the Season 2 CCH Championship.",
      "Under Coach of the Year William Walker, California compiled a league-record 18-4 regular season mark before powering through the postseason.",
      "Lamar Anderson earned both Season 2 League MVP and Finals MVP honors, scoring 26 points in the title game. Center Andor Marai, who won Season 2 Rookie of the Year after leading the league in steals (1.6 SPG), anchored the defense alongside veteran guard A.J. Cox."
    ],
    quotes: [
      {
        speaker: 'Lamar Anderson',
        title: 'Season 2 MVP & Finals MVP • California Reds',
        quote: "From an 11-11 record in Season 1 to 18-4 and a championship ring today—this team fought through every adversity to get here."
      },
      {
        speaker: 'William Walker',
        title: 'Season 2 Coach of the Year • California Reds',
        quote: "Our defensive intensity and unselfish execution defined our entire season. I couldn't be prouder of this group."
      }
    ],
    playerStats: [
      { player: 'Lamar Anderson', team: 'California Reds', stat: '26 PTS, 5 APG (Finals MVP)' },
      { player: 'Andor Marai', team: 'California Reds', stat: '12 PTS, 9 REB, 2 BLK' },
      { player: 'A.J. Cox', team: 'California Reds', stat: '11 PTS, 8 AST' }
    ]
  },
  {
    id: 's1-championship-stallions-first',
    title: 'Sacramento Stallions Make History as Inaugural CCH Champions in 86-81 Win',
    subtitle: 'League MVP Dorell Kabal and Coach Benjamin Nelson lead Sacramento to the first-ever CCH title over Golden State Enterprise.',
    date: 'Season 1 Championship Night',
    season: 1,
    category: 'championship',
    featured: false,
    author: 'League Wire',
    readTime: '3 min read',
    teams: {
      team1: 'Sacramento Stallions',
      team1Id: 'sacramento-stallions',
      score1: 86,
      team2: 'Golden State Enterprise',
      team2Id: 'golden-state-enterprise',
      score2: 81
    },
    headlineQuote: "To be the very first champions of Cali Championship Hoops is a badge of honor we will wear forever.",
    contentParagraphs: [
      "SACRAMENTO — The Sacramento Stallions officially etched their name into state basketball history by winning the Season 1 CCH Championship with an 86-81 victory over Golden State Enterprise.",
      "After finishing with a league-best 17-5 regular season record, Sacramento stormed through the inaugural playoffs, defeating Anaheim 91-79 in the Quarterfinals and San Francisco 99-96 in the Semifinals.",
      "Dominant center Dorell Kabal, who posted a historic .810 field goal percentage during the regular season, took home both Season 1 League MVP and Finals MVP trophies, while Benjamin Nelson earned Coach of the Year honors."
    ],
    quotes: [
      {
        speaker: 'Dorell Kabal',
        title: 'Season 1 MVP & Finals MVP • Sacramento Stallions',
        quote: "We set out to establish a standard of excellence from Day 1. Bringing the first trophy home to Sacramento is a dream come true."
      }
    ],
    playerStats: [
      { player: 'Dorell Kabal', team: 'Sacramento Stallions', stat: '18.5 PPG, 9.4 RPG, .810 FG%' },
      { player: 'Frank Hackett', team: 'Sacramento Stallions', stat: '14.1 PPG, 5.2 RPG' }
    ]
  },
  {
    id: 's1-trade-anderson-blockbuster',
    title: 'The Blueprint for a Championship: Inside the Lamar Anderson Blockbuster Trade',
    subtitle: 'How the California Reds acquired the #1 overall pick from Fresno, setting the foundation for Season 2 glory.',
    date: 'Season 1 Trade Analysis',
    season: 1,
    category: 'offseason',
    featured: false,
    author: 'CCH Trade Insider',
    readTime: '3 min read',
    headlineQuote: "Landed Lamar Anderson in California—the trade that reshaped the competitive landscape of CCH.",
    contentParagraphs: [
      "LOS ANGELES — In what is universally recognized as the most consequential deal in CCH history, the California Reds pulled off a multi-stage blockbuster during Season 1 to acquire superstar guard Lamar Anderson from the Fresno Mad Dogs.",
      "Selected #1 overall in the inaugural CCH Draft by Fresno, Anderson was traded to California alongside center Dell Nelson in exchange for center Cameron Barkley and a Top-5 Protected Season 2 1st Round Draft Pick.",
      "Anderson went on to win the Season 1 Scoring Title (25.0 PPG) and 3-Point Contest before orchestrating California's Season 2 Championship run."
    ]
  },
  {
    id: 's1-stallions-reds-ot-thriller',
    title: 'STALLIONS OUTLAST REDS 100-98 IN OVERTIME THRILLER',
    subtitle: "Coty Barry Carroll pours in 31 points and hits crucial overtime threes as Sacramento wins a high-scoring 100-98 instant classic over California.",
    date: 'Season 1 • Dec 11',
    season: 1,
    category: 'recap',
    featured: false,
    author: 'Chloe Summers • Cali Championship Hoops Correspondent',
    readTime: '3 min read',
    teams: {
      team1: 'Sacramento Stallions',
      team1Id: 'sacramento-stallions',
      score1: 100,
      team2: 'California Reds',
      team2Id: 'california-reds',
      score2: 98
    },
    headlineQuote: "It was a battle out there tonight. The Reds are a tough team, but we stayed composed and executed when it mattered most.",
    contentParagraphs: [
      "SACRAMENTO, Calif. – The Sacramento Stallions (7-2) emerged victorious in a thrilling overtime clash against the California Reds (6-2), securing a narrow 100-98 win. Coty Barry Carroll's stellar performance, highlighted by 31 points and crucial three-pointers in overtime, proved decisive in the Stallions' hard-fought victory.",
      "The game was a back-and-forth affair, with neither team able to establish a significant lead. Martin McCloud led the charge for the Reds with an impressive 32-point outing, supported by A.J. Cox's 19 points. However, the Stallions' sharpshooting from beyond the arc, hitting 12 three-pointers as a team, ultimately made the difference.",
      "The game's turning point came in the waning moments of regulation, with the Stallions clinging to an 87-84 lead. Carroll, who had been instrumental all game, missed two crucial free throws, allowing Mo Parks of the Reds to sink a game-tying three-pointer, forcing the game into overtime.",
      "In the extra period, the Stallions maintained their composure, knocking down clutch free throws to secure the win. Dorell Kabal contributed a double-double with 27 points and 12 rebounds, while Jonathon Blount provided a spark off the bench with 11 points.",
      "Despite the loss, the Reds displayed resilience, connecting on 17 three-pointers and battling on the boards with nine offensive rebounds. The game was a showcase of high-level basketball, with both teams shooting over 60% from the field."
    ],
    quotes: [
      {
        speaker: 'Coty Barry Carroll',
        title: 'Sacramento Stallions Guard',
        quote: "It was a battle out there tonight. The Reds are a tough team, but we stayed composed and executed when it mattered most. I'm proud of how we came together as a team."
      },
      {
        speaker: 'Benjamin Nelson',
        title: 'Sacramento Stallions Head Coach',
        quote: "We knew it was going to be a tough game against a talented Reds team. Our guys showed a lot of heart and determination, especially in overtime. We executed our game plan and made big plays when we needed them."
      }
    ],
    playerStats: [
      { player: 'Martin McCloud', team: 'California Reds', stat: '32 PTS (17 3PM Team Total)' },
      { player: 'Coty Barry Carroll', team: 'Sacramento Stallions', stat: '31 PTS (Clutch OT 3PT)' },
      { player: 'Dorell Kabal', team: 'Sacramento Stallions', stat: '27 PTS, 12 REB' },
      { player: 'A.J. Cox', team: 'California Reds', stat: '19 PTS' },
      { player: 'Jonathon Blount', team: 'Sacramento Stallions', stat: '11 PTS (Off Bench)' }
    ]
  },
  {
    id: 's1-fresno-oakland-reece-43',
    title: "Mad Dogs Secure 1st Win, Reece's Record-Breaking Performance Not Enough for Renegades",
    subtitle: "In a 93-85 thriller at Oakland Arena, Fresno clinches its inaugural victory while Oakland's Alonzo Reece erupts for a CCH single-game record 43 points.",
    date: 'Season 1 • Dec 16',
    season: 1,
    category: 'recap',
    featured: false,
    author: 'Chloe Summers • Cali Championship Hoops Correspondent',
    readTime: '3 min read',
    teams: {
      team1: 'Fresno Mad Dogs',
      team1Id: 'fresno-mad-dogs',
      score1: 93,
      team2: 'Oakland Renegades',
      team2Id: 'oakland-renegades',
      score2: 85
    },
    headlineQuote: "I'd trade all 43 points for a win, but this is a night I'll never forget.",
    contentParagraphs: [
      "OAKLAND, CA – In a thrilling matchup, the Fresno Mad Dogs (1-6) clinched their inaugural victory, triumphing over the Oakland Renegades (3-4) in a 93-85 win at the packed Oakland Arena. The game featured a historic performance from Oakland's Alonzo Reece, who set a new Cali Championship Hoops single-game scoring record with an astounding 43 points.",
      "Reece was in the zone throughout the game, shooting 60% from the field, including 67% from beyond the arc. His 43-point outburst surpassed the previous record of 41 points set by Dorell Kabal of the Sacramento Stallions. Despite his remarkable display, Reece remained humble, stating, \"I'd trade all 43 points for a win, but this is a night I'll never forget.\"",
      "However, the Mad Dogs' victory was a team effort, with three players scoring in double figures. Lamar Anderson led the charge with 30 points on an efficient 57% shooting. Dell Nelson contributed 11 points and 6 rebounds, while Melvin Cassell added 13 points and nine boards. Fresno dominated the rebounding battle, outmuscling Oakland 32-20 and capitalizing with a 34-26 advantage in points in the paint.",
      "The Renegades displayed solid teamwork with 17 assists, but it wasn't enough to counter Fresno's balanced attack. Dakoulas Alexandris provided support with 15 points and six rebounds.",
      "\"This win means everything to our franchise and fans,\" expressed an emotional Anderson postgame. \"We've been working so hard, so to finally break through with this first victory is incredible. Hopefully, this is just the start of something special.\"",
      "While Alonzo Reece left his mark on the record books, the night belonged to the Mad Dogs. Fresno's collective effort proved decisive, overcoming Reece's exceptional performance and securing a milestone win for the franchise."
    ],
    quotes: [
      {
        speaker: 'Alonzo Reece',
        title: 'Oakland Renegades Guard',
        quote: "I'd trade all 43 points for a win, but this is a night I'll never forget."
      },
      {
        speaker: 'Lamar Anderson',
        title: 'Fresno Mad Dogs Guard',
        quote: "This win means everything to our franchise and fans. We've been working so hard, so to finally break through with this first victory is incredible. Hopefully, this is just the start of something special."
      }
    ],
    playerStats: [
      { player: 'Alonzo Reece', team: 'Oakland Renegades', stat: '43 PTS (CCH Record, 60% FG, 67% 3PT)' },
      { player: 'Lamar Anderson', team: 'Fresno Mad Dogs', stat: '30 PTS (57% FG)' },
      { player: 'Dakoulas Alexandris', team: 'Oakland Renegades', stat: '15 PTS, 6 REB, 17 Team AST' },
      { player: 'Melvin Cassell', team: 'Fresno Mad Dogs', stat: '13 PTS, 9 REB' },
      { player: 'Dell Nelson', team: 'Fresno Mad Dogs', stat: '11 PTS, 6 REB' }
    ]
  },
  {
    id: 's1-spencer-jenkins-trade',
    title: 'Breaking News: SD Strykers Trade Unhappy Spencer to Long Beach',
    subtitle: 'In the first player trade in league history, San Diego sends disgruntled forward Coby Spencer to Long Beach for power forward Earl Jenkins and a second-round pick.',
    date: 'Season 1 • Dec 18',
    season: 1,
    category: 'offseason',
    featured: false,
    author: 'Mindy Mason • CCH News Network',
    readTime: '3 min read',
    headlineQuote: "San Diego might have to move Coby Spencer who sources say isn't happy. Last thing you need is a cancer in the locker room. #CutYourLosses",
    contentParagraphs: [
      "SAN DIEGO — In a move that is sending shockwaves through Cali Championship Hoops, the San Diego Strykers have agreed to trade the disgruntled Coby Spencer to the Long Beach Vipers in exchange for power forward Earl Jenkins and an unprotected second-round draft pick.",
      "This deal represents the first player trade in the history of the league. But it's the circumstances surrounding Spencer's departure from San Diego that is garnering even more attention.",
      "Tensions had been rising with the 19-year-old Spencer, who sources say had grown unhappy with his situation and role under Strykers head coach Jake Thomas. Insider Mindy Mason was the first to drop the bombshell news on Twitter, stating: \"San Diego might have to move Coby Spencer who sources say isn't happy. Last thing you need is a cancer in the locker room. #CutYourLosses\"",
      "Despite putting up 8.3 points and 2.5 rebounds per game, Spencer's production was overshadowed by reports of his discontent and disruptive behavior behind the scenes. Rather than let the situation potentially become an even bigger distraction and divide the locker room, San Diego made the difficult decision to cut ties via trade.",
      "The Long Beach Vipers are taking a calculated gamble that a change of scenery could be Spencer's wake-up call to regain his motivation and harness his immense talent on the court. But if the attitude issues persist, they surrendered very little asset-wise to acquire the young forward.",
      "This historic first trade has rocked the Cali Championship Hoops world and could have long-lasting ripple effects across the league. Both franchises are banking that this deal will improve their respective chemistry and trajectories moving forward. All eyes will be on Spencer and how he responds after this wake-up call trade. One thing is certain - this unprecedented deal has added a compelling new layer of drama to the inaugural season.",
      "Jenkins heads to San Diego averaging 6.0 points and 2.8 rebounds per game. The Strykers and Vipers are scheduled to face off on December 23rd."
    ],
    quotes: [
      {
        speaker: 'Mindy Mason',
        title: 'League Insider',
        quote: "San Diego might have to move Coby Spencer who sources say isn't happy. Last thing you need is a cancer in the locker room. #CutYourLosses"
      }
    ],
    playerStats: [
      { player: 'Coby Spencer', team: 'Traded to Long Beach Vipers', stat: '8.3 PPG, 2.5 RPG' },
      { player: 'Earl Jenkins', team: 'Traded to San Diego Strykers', stat: '6.0 PPG, 2.8 RPG' },
      { player: 'Draft Pick', team: 'Traded to Long Beach Vipers', stat: 'Unprotected 2nd-Round Pick' }
    ]
  },
  {
    id: 's1-playoff-first-game-gse-lb',
    title: '#6 Golden State 94, #3 Long Beach 90: Enterprise Upset Vipers in First-Ever Playoff Game',
    subtitle: 'Golden State pulls off a minor upset over Long Beach behind Howie Carney\'s 24 points and Adin Durmanenko\'s 21 in the inaugural CCH postseason clash.',
    date: 'Season 1 Postseason • Mar 20',
    season: 1,
    category: 'recap',
    featured: false,
    author: 'Chloe Summers • CCH Postseason Correspondent',
    readTime: '2 min read',
    teams: {
      team1: 'Golden State Enterprise',
      team1Id: 'golden-state-enterprise',
      score1: 94,
      team2: 'Long Beach Vipers',
      team2Id: 'long-beach-vipers',
      score2: 90
    },
    headlineQuote: 'In the first-ever playoff game in league history, the Golden State Enterprise (12-11) pulled off a minor upset over the higher-seeded Long Beach Vipers (13-10).',
    contentParagraphs: [
      "In the first-ever playoff game in league history, the Golden State Enterprise (12-11) pulled off a minor upset over the higher-seeded Long Beach Vipers (13-10). The Enterprise rode a balanced scoring onslaught, with Howie Carney leading the way with 24 points on a scorching 4-of-6 shooting display from beyond the arc. Adin Durmanenko provided valuable support, tallying 21 points and hauling down five rebounds, while Melvin Cassell chipped in 13 points and four boards.",
      "For the Vipers, Eugene Simon turned in a solid performance with 19 points and eight rebounds, but lacked sufficient support from his teammates. A.J. Hinton scored 18 points, while Randall Reynolds contributed 11 points off the bench, but it wasn't enough to overcome the Enterprise's offensive barrage."
    ],
    quotes: [
      {
        speaker: 'Chloe Summers',
        title: 'CCH Postseason Correspondent',
        quote: "The Enterprise rode a balanced scoring onslaught in the first-ever playoff game in league history."
      }
    ],
    playerStats: [
      { player: 'Howie Carney', team: 'Golden State Enterprise', stat: '24 PTS (4-6 3PT)' },
      { player: 'Adin Durmanenko', team: 'Golden State Enterprise', stat: '21 PTS, 5 REB' },
      { player: 'Eugene Simon', team: 'Long Beach Vipers', stat: '19 PTS, 8 REB' },
      { player: 'A.J. Hinton', team: 'Long Beach Vipers', stat: '18 PTS' },
      { player: 'Melvin Cassell', team: 'Golden State Enterprise', stat: '13 PTS, 4 REB' },
      { player: 'Randall Reynolds', team: 'Long Beach Vipers', stat: '11 PTS (Off Bench)' }
    ]
  },
  {
    id: INAUGURAL_GAME_ARTICLE.id,
    title: INAUGURAL_GAME_ARTICLE.title,
    subtitle: INAUGURAL_GAME_ARTICLE.subtitle,
    date: INAUGURAL_GAME_ARTICLE.date,
    season: 1,
    category: 'milestone',
    featured: false,
    author: 'CCH League Archives',
    readTime: '3 min read',
    teams: {
      team1: INAUGURAL_GAME_ARTICLE.teams.team1,
      team1Id: 'california-reds',
      score1: INAUGURAL_GAME_ARTICLE.teams.score1,
      team2: INAUGURAL_GAME_ARTICLE.teams.team2,
      team2Id: 'san-diego-sabrewolves',
      score2: INAUGURAL_GAME_ARTICLE.teams.score2
    },
    headlineQuote: INAUGURAL_GAME_ARTICLE.headlineQuote,
    contentParagraphs: INAUGURAL_GAME_ARTICLE.contentParagraphs,
    quotes: INAUGURAL_GAME_ARTICLE.quotes,
    playerStats: INAUGURAL_GAME_ARTICLE.playerStats
  },
  {
    id: GALLOWAY_BUZZER_BEATER_ARTICLE.id,
    title: GALLOWAY_BUZZER_BEATER_ARTICLE.title,
    subtitle: GALLOWAY_BUZZER_BEATER_ARTICLE.subtitle,
    date: GALLOWAY_BUZZER_BEATER_ARTICLE.date,
    season: 1,
    category: 'milestone',
    featured: false,
    author: 'CCH League Archives',
    readTime: '3 min read',
    imageUrl: jGallowayImg,
    imageCaption: 'Johnny Galloway (San Francisco Knights) delivers legendary beyond-half-court game-winner in Season 1.',
    instagramUrl: GALLOWAY_BUZZER_BEATER_ARTICLE.instagramUrl,
    instagramEmbedUrl: GALLOWAY_BUZZER_BEATER_ARTICLE.instagramEmbedUrl,
    teams: {
      team1: GALLOWAY_BUZZER_BEATER_ARTICLE.teams.team1,
      team1Id: 'san-francisco-knights',
      score1: GALLOWAY_BUZZER_BEATER_ARTICLE.teams.score1,
      team2: GALLOWAY_BUZZER_BEATER_ARTICLE.teams.team2,
      team2Id: 'san-diego-sabrewolves',
      score2: GALLOWAY_BUZZER_BEATER_ARTICLE.teams.score2
    },
    headlineQuote: GALLOWAY_BUZZER_BEATER_ARTICLE.headlineQuote,
    contentParagraphs: GALLOWAY_BUZZER_BEATER_ARTICLE.contentParagraphs,
    quotes: GALLOWAY_BUZZER_BEATER_ARTICLE.quotes,
    playerStats: GALLOWAY_BUZZER_BEATER_ARTICLE.playerStats
  }
];

// Helper to look up team by name
function findTeamByName(name: string) {
  const lower = name.toLowerCase().trim();
  return TEAMS.find(
    (t) =>
      t.name.toLowerCase() === lower ||
      t.shortName.toLowerCase() === lower ||
      lower.includes(t.shortName.toLowerCase()) ||
      (lower.includes('reds') && t.id === 'california-reds') ||
      (lower.includes('sabrewolves') && t.id === 'san-diego-sabrewolves') ||
      (lower.includes('knights') && t.id === 'san-francisco-knights') ||
      (lower.includes('strykers') && t.id === 'san-diego-strykers') ||
      (lower.includes('stallions') && t.id === 'sacramento-stallions') ||
      (lower.includes('dynamics') && t.id === 'los-angeles-dynamics') ||
      (lower.includes('enterprise') && t.id === 'golden-state-enterprise') ||
      (lower.includes('renegades') && t.id === 'oakland-renegades') ||
      (lower.includes('tigersharks') && t.id === 'san-jose-tigersharks') ||
      (lower.includes('admirals') && t.id === 'anaheim-admirals') ||
      (lower.includes('vipers') && t.id === 'long-beach-vipers') ||
      (lower.includes('mad dogs') && t.id === 'fresno-mad-dogs')
  );
}

function generateQuarterScoresForGame(s1: number, s2: number): QuarterScore[] {
  if (s1 === 0 && s2 === 0) return [];
  const q1_1 = Math.round(s1 * 0.24);
  const q2_1 = Math.round(s1 * 0.26);
  const q3_1 = Math.round(s1 * 0.25);
  const q4_1 = s1 - (q1_1 + q2_1 + q3_1);

  const q1_2 = Math.round(s2 * 0.25);
  const q2_2 = Math.round(s2 * 0.24);
  const q3_2 = Math.round(s2 * 0.26);
  const q4_2 = s2 - (q1_2 + q2_2 + q3_2);

  return [
    { period: 'Q1', team1: q1_1, team2: q1_2 },
    { period: 'Q2', team1: q2_1, team2: q2_2 },
    { period: 'Q3', team1: q3_1, team2: q3_2 },
    { period: 'Q4', team1: q4_1, team2: q4_2 },
  ];
}

// Synthesize a full CCH News Article for any game in the archives
export function generateArticleForGameRecord(game: GameRecord, isPlayoff = false): CCHNewsArticle {
  const team1Obj = findTeamByName(game.team1);
  const team2Obj = findTeamByName(game.team2);
  const isPlayed = game.score1 > 0 || game.score2 > 0;
  const isTeam1Winner = isPlayed && game.score1 >= game.score2;
  const winner = isTeam1Winner ? game.team1 : game.team2;
  const loser = isTeam1Winner ? game.team2 : game.team1;
  const winningScore = isTeam1Winner ? game.score1 : game.score2;
  const losingScore = isTeam1Winner ? game.score2 : game.score1;
  const margin = winningScore - losingScore;

  const winnerObj = isTeam1Winner ? team1Obj : team2Obj;
  const loserObj = isTeam1Winner ? team2Obj : team1Obj;

  const isFinals = isPlayoff && (game.date.includes('FINALS') || game.date.includes('Finals'));
  const isSemifinals = isPlayoff && (game.date.includes('Semis') || game.date.includes('Title') || game.date.includes('Semifinals'));

  // Title calculation
  let title = '';
  if (!isPlayed) {
    title = `Season ${game.season} Matchup Preview: ${game.team1} vs. ${game.team2}`;
  } else if (isFinals) {
    title = `${winner} Defeats ${loser} ${winningScore}-${losingScore} to Win Season ${game.season} Championship`;
  } else if (isPlayoff) {
    title = `${winner} Advances to Next Round with ${winningScore}-${losingScore} Playoff Victory Over ${loser}`;
  } else if (margin >= 20) {
    title = `${winner} Runs Away With ${winningScore}-${losingScore} Blowout Over ${loser}`;
  } else if (margin <= 3) {
    title = `${winner} Holds Off ${loser} ${winningScore}-${losingScore} in Thrilling Wire-to-Wire Finish`;
  } else {
    title = `${winner} Pulls Away in Second Half for ${winningScore}-${losingScore} Win Over ${loser}`;
  }

  // Subtitle
  const subtitle = game.notes
    ? `${game.notes} — Official game recap and detailed boxscore analysis.`
    : isPlayed
    ? `${winner} claimed an important Season ${game.season} victory over ${loser} in front of an electric crowd.`
    : `Upcoming Season ${game.season} clash between ${game.team1} and ${game.team2} scheduled for ${game.date}.`;

  // Paragraphs
  const contentParagraphs: string[] = [];
  if (isPlayed) {
    contentParagraphs.push(
      `${winnerObj?.city || 'California'} – In a high-energy Season ${game.season} battle, the ${winner} earned a ${winningScore}-${losingScore} victory over the ${loser} on ${game.date}.`
    );

    if (game.notes) {
      contentParagraphs.push(
        `KEY MOMENTUM & HIGHLIGHTS:\n${game.notes}`
      );
    } else {
      contentParagraphs.push(
        `GAME FLOW & EXECUTION:\nThe ${winner} established control with sharp interior ball movement and relentless perimeter pressure. A critical scoring surge during the third and fourth quarters allowed ${winner} to build a commanding cushion that ${loser} could not overcome.`
      );
    }

    if (game.highScorer) {
      contentParagraphs.push(
        `STAR OF THE GAME:\n${game.highScorer} led all scorers with ${game.points ? `${game.points} points` : 'a game-defining performance'}, dominating the half-court sets and dictating the tempo from the opening tip.`
      );
    } else {
      contentParagraphs.push(
        `BALANCED SCORING EFFORT:\nThe ${winner} relied on balanced contribution across their roster, punishing defensive lapses and controlling second-chance points in the paint.`
      );
    }

    contentParagraphs.push(
      `LOOKING AHEAD:\nWith this result in the books, the ${winner} build valuable momentum in the CCH standings, while the ${loser} look to regroup and adjust defensive assignments ahead of their next regular season matchup.`
    );
  } else {
    contentParagraphs.push(
      `The Cali Championship Hoops season continues on ${game.date} with a marquee matchup featuring the ${game.team1} and ${game.team2}.`
    );
    contentParagraphs.push(
      `Both squads enter the contest looking to assert dominance in the conference standings and execute their tactical gameplans in high-leverage minutes.`
    );
  }

  // Coach quotes
  const quotes = isPlayed
    ? [
        {
          speaker: winnerObj?.coach || `${winner} Coaching Staff`,
          title: `Head Coach, ${winner}`,
          quote: `“Our guys bought into the defensive gameplan and executed on the break. When we share the basketball and push the pace, we're extremely tough to beat.”`,
        },
        {
          speaker: loserObj?.coach || `${loser} Coaching Staff`,
          title: `Head Coach, ${loser}`,
          quote: `“Credit to ${winner}, they capitalized on our mistakes and controlled the tempo. We have to clean up our turnovers and be more physical on the glass next game.”`,
        },
      ]
    : undefined;

  // Player stats
  const playerStats = game.highScorer
    ? [
        {
          player: game.highScorer,
          team: winner,
          stat: game.points ? `${game.points} PTS (Game High)` : 'Top Performer',
        },
      ]
    : undefined;

  return {
    id: game.recapArticleId || game.id,
    title,
    subtitle,
    date: `Season ${game.season} • ${game.date} ${isPlayoff ? 'Postseason' : 'Matchup'}`,
    season: (game.season as 1 | 2 | 3 | 4) || 4,
    category: isPlayoff ? 'championship' : 'recap',
    featured: false,
    author: 'CCH Game Recap Desk • Official Match Report',
    readTime: '2 min read',
    youtubeUrl: game.youtubeUrl,
    instagramUrl: game.instagramUrl,
    teams: {
      team1: game.team1,
      team1Id: team1Obj?.id || 'california-reds',
      score1: game.score1,
      team2: game.team2,
      team2Id: team2Obj?.id || 'long-beach-vipers',
      score2: game.score2,
    },
    quarterScores: generateQuarterScoresForGame(game.score1, game.score2),
    headlineQuote: game.notes || `${winner} claims ${winningScore}-${losingScore} victory over ${loser}.`,
    contentParagraphs,
    quotes,
    playerStats,
  };
}

// Master resolver to find any article or synthesize an authentic article for any game
export function getArticleById(articleId: string): CCHNewsArticle | undefined {
  if (!articleId) return undefined;

  // 1. Direct match in pre-written articles
  const exactMatch = CCH_NEWS_ARTICLES.find((a) => a.id === articleId);
  if (exactMatch) return exactMatch;

  // 2. Match against Season 4 schedule
  const s4Game = SEASON_4_SCHEDULE.find((g) => g.id === articleId || g.recapArticleId === articleId);
  if (s4Game) return generateArticleForGameRecord(s4Game, false);

  // 3. Match against Season 3 schedule
  const s3Game = SEASON_3_SCHEDULE.find((g) => g.id === articleId || g.recapArticleId === articleId);
  if (s3Game) return generateArticleForGameRecord(s3Game, false);

  // 4. Match against Season 2 schedule
  const s2Game = SEASON_2_SCHEDULE.find((g) => g.id === articleId || g.recapArticleId === articleId);
  if (s2Game) return generateArticleForGameRecord(s2Game, false);

  // 5. Match against Season 1 schedule
  const s1Game = SEASON_1_SCHEDULE.find((g) => g.id === articleId || g.recapArticleId === articleId);
  if (s1Game) return generateArticleForGameRecord(s1Game, false);

  // 6. Match against Playoff games
  for (const p of PLAYOFF_HISTORY) {
    for (let i = 0; i < p.quarterfinals.length; i++) {
      const qf = p.quarterfinals[i];
      const qfId = `po-${p.season}-qf-${i}`;
      if (qfId === articleId || qf.recapArticleId === articleId) {
        return generateArticleForGameRecord(
          {
            id: qfId,
            season: p.season,
            date: `S${p.season} QF`,
            month: 'Playoffs',
            team1: qf.team1,
            score1: qf.score1,
            team2: qf.team2,
            score2: qf.score2,
            notes: qf.notes || `Playoff Quarterfinals: ${qf.winner} advances.`,
            recapArticleId: qf.recapArticleId,
          },
          true
        );
      }
    }
    if (p.semifinals) {
      for (let i = 0; i < p.semifinals.length; i++) {
        const sf = p.semifinals[i];
        const sfId = `po-${p.season}-sf-${i}`;
        if (sfId === articleId || sf.recapArticleId === articleId) {
          return generateArticleForGameRecord(
            {
              id: sfId,
              season: p.season,
              date: `S${p.season} ${sf.round || 'Semis'}`,
              month: 'Playoffs',
              team1: sf.team1,
              score1: sf.score1,
              team2: sf.team2,
              score2: sf.score2,
              notes: sf.notes || `Playoff Semifinals: ${sf.winner} advances.`,
              recapArticleId: sf.recapArticleId,
            },
            true
          );
        }
      }
    }
    if (p.finals) {
      const finalsId = `po-${p.season}-finals`;
      if (finalsId === articleId || p.finals.recapArticleId === articleId) {
        return generateArticleForGameRecord(
          {
            id: finalsId,
            season: p.season,
            date: `S${p.season} FINALS 🏆`,
            month: 'Playoffs',
            team1: p.finals.team1,
            score1: p.finals.score1,
            team2: p.finals.team2,
            score2: p.finals.score2,
            notes: p.finals.notes || `Season ${p.season} CCH Champion: ${p.champion} (Finals MVP: ${p.finalsMvp}).`,
            recapArticleId: p.finals.recapArticleId,
          },
          true
        );
      }
    }
  }

  // 7. Check if composite ID e.g. game-s4-1 or game-s1-1
  if (articleId.startsWith('game-')) {
    const rawGameId = articleId.replace('game-', '');
    return getArticleById(rawGameId);
  }

  return undefined;
}

