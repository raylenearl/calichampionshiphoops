import jamarDean1Img from '../assets/images/JamarDean1.webp';
import aMaraiS4_1Img from '../assets/images/AMaraiS4_1.webp';
import ajHintonS4_1Img from '../assets/images/AJHintonS4_1.webp';
import hinton42Img from '../assets/images/Hinton42_s4vsCAL.webp';
import bowenPOTWImg from '../assets/images/BowenPOTW.webp';
import hintonPOTWImg from '../assets/images/HintonPOTW.webp';
import carltonDaughertyImg from '../assets/images/S4 Draft/Carlton Daugherty.webp';

export interface POTWStat {
  label: string;
  value: string;
  sub?: string;
}

export interface POTWWinner {
  player: string;
  team: string;
  teamId: string;
  jersey: string;
  position: string;
  ovr: number;
  conference: 'Northern' | 'Southern' | 'Northern Cali' | 'Southern Cali';
  stats: POTWStat[];
  statSummary: string;
  record: string;
  blurb: string;
  keyGame: string;
  imageUrl?: string;
}

export interface POTWWeek {
  id: string;
  season: 1 | 2 | 3 | 4;
  weekNumber: number;
  dateRange: string;
  headline: string;
  subheadline: string;
  overview: string;
  northernWinner: POTWWinner;
  southernWinner: POTWWinner;
  // Backward compatibility alias if needed
  easternWinner?: POTWWinner;
  westernWinner?: POTWWinner;
  honorableMentions?: {
    player: string;
    team: string;
    teamId: string;
    conference: 'Northern' | 'Southern';
    stat: string;
  }[];
  quotes?: {
    speaker: string;
    title: string;
    quote: string;
  }[];
  newsArticleId?: string;
  status: 'awarded' | 'upcoming';
}

export interface POTMMonth {
  id: string;
  season: 4;
  month: string;
  northernWinner: {
    player: string;
    team: string;
    teamId: string;
    position: string;
    jersey: string;
    highlight: string;
  };
  southernWinner: {
    player: string;
    team: string;
    teamId: string;
    position: string;
    jersey: string;
    highlight: string;
  };
  screenshotUrl: string;
}

export const SEASON_4_POTM: POTMMonth[] = [
  {
    id: 's4-potm-november',
    season: 4,
    month: 'November',
    northernWinner: {
      player: 'Carlton Daugherty',
      team: 'Golden State Enterprise',
      teamId: 'golden-state-enterprise',
      position: 'SF',
      jersey: '#28',
      highlight: 'League-leading 28.4 PPG & 5.0 3PM/G, highlighted by a Season 4-high 44-point outburst at Oakland.',
    },
    southernWinner: {
      player: 'Andor Marai',
      team: 'California Reds',
      teamId: 'california-reds',
      position: 'C',
      jersey: '#44',
      highlight: '4-time S4 Weekly Winner (Weeks 1, 3, 4 & 7); capped November by tying the all-time CCH single-game record with 21 rebounds (22 PTS) at SF.',
    },
    screenshotUrl: '/assets/aistudio/NBA_2K26_2026-12-10_21-33-12_df7c2b8a.webp',
  },
];

export const POTW_WEEKS: POTWWeek[] = [
  // ==========================================
  // SEASON 4 - WEEK 10 (DEC 17 - DEC 23) [CURRENT LATEST]
  // ==========================================
  {
    id: 's4-week-10',
    season: 4,
    weekNumber: 10,
    dateRange: 'Dec 17 – Dec 23',
    headline: 'Players of the Week: Carlton Daugherty & Andre Creek Take Week 10 Honors',
    subheadline: 'Golden State rookie Carlton Daugherty erupts for 41 points (7 3PM) for his 3rd S4 award, while San Diego center Andre Creek posts a 19/12/4/4 two-way clinic.',
    overview: 'The CCH League Office has officially announced the Season 4 Week 10 Players of the Week (Dec 17 – Dec 23). In Northern Cali, Golden State Enterprise rookie phenom Carlton Daugherty captured his third weekly award of Season 4 after torching Long Beach for 41 points (15-27 FG, 7-16 3PT) on Dec 23. In Southern Cali, San Diego Sabrewolves center Andre Creek claimed Week 10 honors following a dominant 19-point (8-10 FG), 12-rebound, 4-steal, 4-block masterpiece in San Diego’s wire-to-wire 62-45 rout of California.',
    status: 'awarded',
    newsArticleId: 's4-g57-sabrewolves-stifle-reds-creek-barkley-debut',
    northernWinner: {
      player: 'Carlton Daugherty',
      team: 'Golden State Enterprise',
      teamId: 'golden-state-enterprise',
      jersey: '#28',
      position: 'SF',
      ovr: 85,
      conference: 'Northern',
      record: '3rd S4 POTW',
      statSummary: '41.0 PPG • 7 3PM • 55.6% FG',
      keyGame: '41 PTS (15-27 FG, 7-16 3PT) vs Long Beach Vipers (Dec 23)',
      imageUrl: carltonDaughertyImg,
      blurb: 'Daugherty delivered his second 40-point eruption of his rookie campaign, pouring in 41 points on 15-of-27 shooting with seven three-pointers to earn his third Northern Cali Player of the Week honor.',
      stats: [
        { label: 'PPG', value: '41.0', sub: 'Points Per Game' },
        { label: 'FG%', value: '55.6%', sub: '15/27 Field Goals' },
        { label: '3PM', value: '7', sub: '7/16 From Deep' },
        { label: 'S4 POTW', value: '3x', sub: 'Season 4 Honors' }
      ]
    },
    southernWinner: {
      player: 'Andre Creek',
      team: 'San Diego Sabrewolves',
      teamId: 'san-diego-sabrewolves',
      jersey: '#45',
      position: 'C',
      ovr: 93,
      conference: 'Southern',
      record: '1-0 (4th Straight Win)',
      statSummary: '19.0 PPG • 12.0 RPG • 4.0 SPG • 4.0 BPG • 80% FG',
      keyGame: '19 PTS (8-10 FG), 12 REB, 4 STL, 4 BLK vs California Reds (62-45 W)',
      imageUrl: '/assets/aistudio/NBA_2K26_for_Xbox_Series_X_S-2026_12_30-09_10_24_1de66171.png',
      blurb: 'Creek authored one of the premier two-way stat lines of Season 4—shooting 80% from the floor with 19 points, 12 rebounds, 4 steals, and 4 blocks—to keep San Diego rolling wire-to-wire over California.',
      stats: [
        { label: 'PPG', value: '19.0', sub: '8/10 FG (80%)' },
        { label: 'RPG', value: '12.0', sub: 'Rebounds Per Game' },
        { label: 'SPG', value: '4.0', sub: 'Steals Per Game' },
        { label: 'BPG', value: '4.0', sub: 'Blocks Per Game' }
      ]
    },
    honorableMentions: [
      {
        player: 'A.J. Hinton',
        team: 'San Diego Strykers',
        teamId: 'san-diego-strykers',
        conference: 'Southern',
        stat: '23 PTS (8-10 FG, 3-3 3PT) in 18 MIN vs SF (10-0 Streak Record)'
      },
      {
        player: 'Rickey Dunleavy',
        team: 'Long Beach Vipers',
        teamId: 'long-beach-vipers',
        conference: 'Southern',
        stat: '26 PTS (6-11 FG, 3-5 3PT, 11 FT) in 19 MIN at GSE (83-78 W)'
      },
      {
        player: 'Adrian Pognotti',
        team: 'Sacramento Stallions',
        teamId: 'sacramento-stallions',
        conference: 'Northern',
        stat: '19 PTS (7-13 FG, 4-4 FT), 6 REB, 1 BLK vs Anaheim (62-53 W)'
      },
      {
        player: 'Ed Burks',
        team: 'San Francisco Knights',
        teamId: 'san-francisco-knights',
        conference: 'Northern',
        stat: '21 PTS (5 3PM), 3 AST, 2 STL, 0 TO at Fresno (First SF Win)'
      }
    ]
  },

  // ==========================================
  // SEASON 4 - WEEK 9 (DEC 10 - DEC 16)
  // ==========================================
  {
    id: 's4-week-9',
    season: 4,
    weekNumber: 9,
    dateRange: 'Dec 10 – Dec 16',
    headline: 'Players of the Week: Adrian Pognotti & Kirk Barnes Dominate Week 9',
    subheadline: 'Adrian Pognotti powers Sacramento to a 99-92 OT thriller in Northern Cali, while Kirk Barnes detonates for 40 points (8 3PM) in Southern Cali.',
    overview: 'The CCH League Office named Sacramento Stallions center Adrian Pognotti (Northern Cali) and San Diego Sabrewolves guard Kirk Barnes (Southern Cali) as Season 4 Week 9 Players of the Week (Dec 10 – Dec 16). Pognotti earned his second weekly award of the season with 25 points (8-13 FG, 9-11 FT), 6 rebounds, and 2 steals in Sacramento’s 99-92 overtime victory at Anaheim, while Barnes erupted for 40 points (14-24 FG, 8-16 3PT, 4-4 FT), 9 rebounds, and 4 assists in San Diego’s 80-45 road demolition of Fresno.',
    status: 'awarded',
    newsArticleId: 's4-g49-sabrewolves-demolish-mad-dogs-third-straight',
    northernWinner: {
      player: 'Adrian Pognotti',
      team: 'Sacramento Stallions',
      teamId: 'sacramento-stallions',
      jersey: '#44',
      position: 'C',
      ovr: 86,
      conference: 'Northern',
      record: '2nd S4 POTW',
      statSummary: '25.0 PPG • 6.0 RPG • 2.0 SPG • 61.5% FG',
      keyGame: '25 PTS (8-13 FG, 9-11 FT), 6 REB, 2 STL at Anaheim (99-92 OT W)',
      blurb: 'Pognotti anchored the defending champions in Season 4’s highest-scoring contest (191 combined points), bullying the paint and living at the free-throw line (9-11 FT) to carry Sacramento past Anaheim in overtime.',
      stats: [
        { label: 'PPG', value: '25.0', sub: 'Points Per Game' },
        { label: 'FG%', value: '61.5%', sub: '8/13 Field Goals' },
        { label: 'FT', value: '9/11', sub: '81.8% Free Throws' },
        { label: 'RPG', value: '6.0', sub: 'Rebounds Per Game' }
      ]
    },
    southernWinner: {
      player: 'Kirk Barnes',
      team: 'San Diego Sabrewolves',
      teamId: 'san-diego-sabrewolves',
      jersey: '#5',
      position: 'PG',
      ovr: 94,
      conference: 'Southern',
      record: '6th Career POTW',
      statSummary: '40.0 PPG • 9.0 RPG • 4.0 APG • 8 3PM • 100% FT',
      keyGame: '40 PTS (14-24 FG, 8-16 3PT, 4-4 FT), 9 REB (6 OR), 4 AST at Fresno (80-45 W)',
      blurb: 'Barnes lit up Fresno for 40 points with eight three-pointers, six offensive boards, and four assists as San Diego rolled wire-to-wire for its third straight victory.',
      stats: [
        { label: 'PPG', value: '40.0', sub: '14/24 FG (58.3%)' },
        { label: '3PM', value: '8', sub: '8/16 From Deep' },
        { label: 'RPG', value: '9.0', sub: '6 Offensive Boards' },
        { label: 'APG', value: '4.0', sub: 'Assists Per Game' }
      ]
    },
    honorableMentions: [
      {
        player: 'Grok Wilkens',
        team: 'Long Beach Vipers',
        teamId: 'long-beach-vipers',
        conference: 'Southern',
        stat: '21 PTS (8-14 FG, 3-5 3PT), 6 REB at LA (First LB Win, 79-70)'
      },
      {
        player: 'A. Neal',
        team: 'San Jose Tigersharks',
        teamId: 'san-jose-tigersharks',
        conference: 'Northern',
        stat: '18 PTS (8-14 FG, 2-3 3PT) in 14 MIN vs Fresno (63-54 W)'
      }
    ]
  },

  // ==========================================
  // SEASON 4 - WEEK 8 (DEC 3 - DEC 9)
  // ==========================================
  {
    id: 's4-week-8',
    season: 4,
    weekNumber: 8,
    dateRange: 'Dec 3 – Dec 9',
    headline: 'Players of the Week: Carlton Daugherty & Ray Gambino Gamble Claim Week 8 Honors',
    subheadline: 'Carlton Daugherty records a 16-point, 10-assist, 3-block masterpiece in Northern Cali, while Ray Gambino Gamble powers the unbeaten Strykers to 8-0 in Southern Cali.',
    overview: 'The CCH League Office has officially announced the Players of the Week for Dec 3 – Dec 9. Golden State Enterprise rookie sensation Carlton Daugherty claimed his second weekly award of Season 4 — following his November Northern Cali Player of the Month honor — by stuffing the stat sheet with 16 points, 10 assists, and 3 blocks at Los Angeles. In Southern Cali, San Diego Strykers floor general Ray Gambino Gamble captured Week 8 honors after dropping a game-high 19 points, 7 rebounds, and 3 assists to lift the unbeaten Strykers past Sacramento 76-62 and improve to 8-0.',
    status: 'awarded',
    newsArticleId: 's4-g46-strykers-stay-unbeaten-rally-past-stallions',
    northernWinner: {
      player: 'Carlton Daugherty',
      team: 'Golden State Enterprise',
      teamId: 'golden-state-enterprise',
      jersey: '#28',
      position: 'SF',
      ovr: 85,
      conference: 'Northern',
      record: '2nd S4 POTW',
      statSummary: '16.0 PPG • 10.0 APG • 3.0 BPG • 100% FT',
      keyGame: '16 PTS (3-3 FT), 10 AST, 3 BLK, 1 STL, 1 TO at Los Angeles (Dec 6)',
      imageUrl: carltonDaughertyImg,
      blurb: 'Fresh off capturing November Northern Cali Player of the Month honors, Daugherty showcased his elite playmaking and two-way versatility with a 16-point, 10-assist, 3-block double-double against Los Angeles.',
      stats: [
        { label: 'PPG', value: '16.0', sub: 'Points Per Game' },
        { label: 'APG', value: '10.0', sub: 'Assists Per Game' },
        { label: 'BPG', value: '3.0', sub: 'Blocks Per Game' },
        { label: 'FT%', value: '100%', sub: '3/3 Free Throws' }
      ]
    },
    southernWinner: {
      player: 'Ray Gambino Gamble',
      team: 'San Diego Strykers',
      teamId: 'san-diego-strykers',
      jersey: '#84',
      position: 'PG',
      ovr: 94,
      conference: 'Southern',
      record: '1-0 (8-0 Overall)',
      statSummary: '19.0 PPG • 7.0 RPG • 3.0 APG • 57.1% FG',
      keyGame: '19 PTS (8-14 FG, 1-2 3PT), 7 REB, 3 AST, 1 STL, 1 BLK vs Sacramento (76-62 W)',
      blurb: 'Gamble spearheaded San Diego’s 39-24 second-half surge against the defending champion Stallions, pouring in a game-high 19 points on 57.1% shooting while grabbing 7 rebounds to keep the Strykers flawless at 8-0.',
      stats: [
        { label: 'PPG', value: '19.0', sub: 'Points Per Game' },
        { label: 'RPG', value: '7.0', sub: 'Rebounds Per Game' },
        { label: 'APG', value: '3.0', sub: 'Assists Per Game' },
        { label: 'FG%', value: '57.1%', sub: '8/14 Field Goals' }
      ]
    },
    honorableMentions: [
      {
        player: 'Jack McMichael Jr.',
        team: 'Los Angeles Dynamics',
        teamId: 'los-angeles-dynamics',
        conference: 'Southern',
        stat: '23 PTS (8-14 FG, 4-8 3PT), 2 STL in 78-72 sweep of Golden State (Dec 6)'
      },
      {
        player: 'Andor Marai',
        team: 'California Reds',
        teamId: 'california-reds',
        conference: 'Southern',
        stat: '16 PTS (4-5 FG, 2-3 3PT), 20 REB in 80-46 rout at Fresno (Dec 3)'
      },
      {
        player: 'Stephan Sirven',
        team: 'Anaheim Admirals',
        teamId: 'anaheim-admirals',
        conference: 'Southern',
        stat: '15.5 PPG, 5.0 APG in 2-0 road week at San Francisco & Long Beach'
      },
      {
        player: 'Ben Best',
        team: 'San Diego Strykers',
        teamId: 'san-diego-strykers',
        conference: 'Southern',
        stat: '14 PTS (4-5 FG, 3-4 3PT), 0 TO in 15 MIN vs Sacramento (Dec 9)'
      }
    ]
  },
  // ==========================================
  // SEASON 4 - WEEK 7 (NOV 26 - DEC 2)
  // ==========================================
  {
    id: 's4-week-7',
    season: 4,
    weekNumber: 7,
    dateRange: 'Nov 26 – Dec 2',
    headline: 'Players of the Week: Adrian Pognotti & Andor Marai Dominate the Glass for Week 7 Honors',
    subheadline: 'Both centers erupt for all-time CCH single-game record 21-rebound masterpieces during a historic week inside the paint.',
    overview: 'The CCH League Office named Sacramento Stallions center Adrian Pognotti and California Reds center Andor Marai as Players of the Week for Nov 26 – Dec 2. Both big men etched their names into the CCH record books during the slate: Pognotti erupted for 26 points and an all-time CCH record 21 rebounds to lift Sacramento past Fresno 53-46, while Marai matched the 21-rebound record two days later with 22 points (11-15 FG), 4 assists, and 2 steals in California’s 69-47 rout at San Francisco to earn his fourth weekly honor of Season 4.',
    status: 'awarded',
    newsArticleId: 's4-g35-stallions-rally-past-mad-dogs-pognotti-21-reb-record',
    northernWinner: {
      player: 'Adrian Pognotti',
      team: 'Sacramento Stallions',
      teamId: 'sacramento-stallions',
      jersey: '#44',
      position: 'C',
      ovr: 87,
      conference: 'Northern',
      record: '1-0 Stretch',
      statSummary: '26.0 PPG • 21.0 RPG (CCH Record) • 64.7% FG • 100% 3PT',
      keyGame: '26 PTS (11-17 FG, 2-2 3PT), 21 REB (CCH Record) vs Fresno (53-46 W)',
      blurb: 'Pognotti powered Sacramento’s 33-19 second-half comeback against Fresno, shattering Cameron Barkley’s week-old rebounding mark with 21 boards while burying 11-of-17 shots including both attempts from three.',
      stats: [
        { label: 'PPG', value: '26.0', sub: 'Points Per Game' },
        { label: 'RPG', value: '21.0', sub: 'CCH Single-Game Record' },
        { label: 'FG%', value: '64.7%', sub: '11/17 Field Goals' },
        { label: '3PT%', value: '100%', sub: '2/2 Three-Pointers' }
      ]
    },
    southernWinner: {
      player: 'Andor Marai',
      team: 'California Reds',
      teamId: 'california-reds',
      jersey: '#44',
      position: 'C',
      ovr: 93,
      conference: 'Southern',
      record: '4th S4 POTW',
      statSummary: '22.0 PPG • 21.0 RPG (T-CCH Record) • 4.0 APG • 73.3% FG',
      keyGame: '22 PTS (11-15 FG), 21 REB (T-CCH Record), 4 AST, 2 STL at SF (69-47 W)',
      imageUrl: aMaraiS4_1Img,
      blurb: 'Marai answered Pognotti’s record just 48 hours later by tying the all-time CCH mark with 21 rebounds alongside 22 points on 73.3% shooting, capturing his fourth Southern Cali Player of the Week award of Season 4.',
      stats: [
        { label: 'PPG', value: '22.0', sub: 'Points Per Game' },
        { label: 'RPG', value: '21.0', sub: 'Tied CCH Record' },
        { label: 'APG', value: '4.0', sub: 'Assists Per Game' },
        { label: 'FG%', value: '73.3%', sub: '11/15 Field Goals' }
      ]
    },
    honorableMentions: [
      {
        player: 'Alonzo Reece',
        team: 'Oakland Renegades',
        teamId: 'oakland-renegades',
        conference: 'Northern',
        stat: '29 PTS (9-12 FG, 5-6 3PT) vs Golden State & 12 PTS, 7 AST vs Fresno (2-0)'
      },
      {
        player: 'Jamar Dean',
        team: 'Oakland Renegades',
        teamId: 'oakland-renegades',
        conference: 'Northern',
        stat: '29 PTS (13-15 FG, 3-3 3PT), 3 STL in 81-63 rout of Fresno (Dec 1)'
      },
      {
        player: 'Carlton Daugherty',
        team: 'Golden State Enterprise',
        teamId: 'golden-state-enterprise',
        conference: 'Northern',
        stat: 'Season 4-high 44 PTS (16-31 FG, 7-16 3PT) at Oakland (Nov 28)'
      },
      {
        player: 'R.J. Rush',
        team: 'Los Angeles Dynamics',
        teamId: 'los-angeles-dynamics',
        conference: 'Southern',
        stat: '25 PTS (10-16 FG, 3-6 3PT) in 56-50 road win at Golden State (Dec 1)'
      }
    ]
  },
  // ==========================================
  // SEASON 4 - WEEK 6 (NOV 19 - NOV 25)
  // ==========================================
  {
    id: 's4-week-6',
    season: 4,
    weekNumber: 6,
    dateRange: 'Nov 19 – Nov 25',
    headline: 'Players of the Week: Cameron Barkley & Mo Alexander Earn Weekly Honors',
    subheadline: 'Cameron Barkley shatters CCH rebounding records with 18 boards in Northern Cali, while Mo Alexander secures his second consecutive POTW award in Southern Cali.',
    overview: 'The CCH League Office has officially announced the Players of the Week for Nov 19 – Nov 25. Golden State Enterprise center Cameron Barkley claimed Northern Cali honors after shattering the all-time CCH single-game rebounding record with 18 boards in a statement win over Long Beach. In Southern Cali, Los Angeles Dynamics center Mo Alexander captured his second consecutive weekly honor, dominating with a 14-point, 15-rebound monster double-double in a blowout win over Sacramento.',
    status: 'awarded',
    newsArticleId: 's4-g31-enterprise-cruise-past-vipers-daugherty-barkley-record',
    northernWinner: {
      player: 'Cameron Barkley',
      team: 'Golden State Enterprise',
      teamId: 'golden-state-enterprise',
      jersey: '#43',
      position: 'C',
      ovr: 88,
      conference: 'Northern',
      record: '2-0 Stretch',
      statSummary: '12.0 PPG • 15.0 RPG • 3.5 BPG • 100% FG',
      keyGame: '12 PTS, 18 REB (CCH Record), 5 AST, 2 BLK vs Long Beach',
      blurb: 'Barkley put on a legendary rebounding clinic, shattering Dorell Kabal’s all-time single-game CCH record with 18 rebounds while shooting a perfect 6-for-6 from the field.',
      stats: [
        { label: 'PPG', value: '12.0', sub: 'Points Per Game' },
        { label: 'RPG', value: '15.0', sub: 'Rebounds Per Game' },
        { label: 'BPG', value: '3.5', sub: 'Blocks Per Game' },
        { label: 'FG%', value: '100%', sub: 'Field Goal %' }
      ]
    },
    southernWinner: {
      player: 'Mo Alexander',
      team: 'Los Angeles Dynamics',
      teamId: 'los-angeles-dynamics',
      jersey: '#48',
      position: 'C',
      ovr: 94,
      conference: 'Southern',
      record: '2-0 Stretch',
      statSummary: '12.0 PPG • 14.5 RPG • 4.5 APG • 2.5 BPG',
      keyGame: '14 PTS, 15 REB, 5 AST, 3 STL, 2 BLK vs Sacramento',
      blurb: 'Alexander earned his second consecutive Player of the Week award, anchoring the Dynamics with dominant interior scoring, elite passing out of the post, and relentless defensive presence.',
      stats: [
        { label: 'PPG', value: '12.0', sub: 'Points Per Game' },
        { label: 'RPG', value: '14.5', sub: 'Rebounds Per Game' },
        { label: 'APG', value: '4.5', sub: 'Assists Per Game' },
        { label: 'BPG', value: '2.5', sub: 'Blocks Per Game' }
      ]
    }
  },
  // ==========================================
  // SEASON 4 - WEEK 5 (NOV 12 - NOV 18)
  // ==========================================
  {
    id: 's4-week-5',
    season: 4,
    weekNumber: 5,
    dateRange: 'Nov 12 – Nov 18',
    headline: 'Players of the Week: Carlton Daugherty & Mo Alexander Earn Weekly Honors',
    subheadline: 'Carlton Daugherty torches defenses averaging 31.0 PPG & 7.0 3PM in Northern Cali, while Mo Alexander anchors the paint in Southern Cali with 11.0 RPG.',
    overview: 'The CCH League Office has officially named its Players of the Week for Nov 12 – Nov 18. Golden State Enterprise rookie sensation Carlton Daugherty claimed Northern Cali honors by averaging a blistering 31.0 points, 6.0 rebounds, and 7.0 three-pointers made per game. In Southern Cali, Los Angeles Dynamics center Mo Alexander earned the award by commanding the interior, averaging 8.0 points, 11.0 rebounds, 3.0 assists, and 2.0 steals per game.',
    status: 'awarded',
    newsArticleId: 's4-g30-tigersharks-dominate-paint-admirals-sloan',
    northernWinner: {
      player: 'Carlton Daugherty',
      team: 'Golden State Enterprise',
      teamId: 'golden-state-enterprise',
      jersey: '#28',
      position: 'SF',
      ovr: 85,
      conference: 'Northern',
      record: '1-0 Stretch',
      statSummary: '31.0 PPG • 6.0 RPG • 7.0 3PM • 54.2% 3PT',
      keyGame: '31 PTS, 5 REB, 7-12 3PT at San Diego Sabrewolves (65-51 W)',
      imageUrl: carltonDaughertyImg,
      blurb: 'Daugherty has been on an absolute tear, scorching perimeter defenses and setting league rookie scoring marks with 31.0 PPG and 7.0 three-pointers made per contest.',
      stats: [
        { label: 'PPG', value: '31.0', sub: 'Points Per Game' },
        { label: 'RPG', value: '6.0', sub: 'Rebounds Per Game' },
        { label: '3PM', value: '7.0', sub: '3-Pointers Made' },
        { label: '3PT%', value: '54.2%', sub: 'Three Point %' }
      ]
    },
    southernWinner: {
      player: 'Mo Alexander',
      team: 'Los Angeles Dynamics',
      teamId: 'los-angeles-dynamics',
      jersey: '#48',
      position: 'C',
      ovr: 94,
      conference: 'Southern',
      record: '2-1 Stretch',
      statSummary: '8.0 PPG • 11.0 RPG • 3.0 APG • 2.0 SPG',
      keyGame: '10 PTS, 13 REB, 4 AST, 3 STL vs California',
      blurb: 'Alexander anchored the Dynamics defense with disciplined rim deterrence and relentless glass cleaning, averaging 11.0 rebounds, 3.0 assists, and 2.0 steals per game.',
      stats: [
        { label: 'PPG', value: '8.0', sub: 'Points Per Game' },
        { label: 'RPG', value: '11.0', sub: 'Rebounds Per Game' },
        { label: 'APG', value: '3.0', sub: 'Assists Per Game' },
        { label: 'SPG', value: '2.0', sub: 'Steals Per Game' }
      ]
    }
  },
  // ==========================================
  // SEASON 4 - WEEK 4 (NOV 5 - NOV 11)
  // ==========================================
  {
    id: 's4-week-4',
    season: 4,
    weekNumber: 4,
    dateRange: 'Nov 5 – Nov 11',
    headline: 'Players of the Week: Lloyd Boomer & Andor Marai Capture Week 4 Honors',
    subheadline: 'Fresno rookie guard Lloyd Boomer takes Northern Cali honors while California center Andor Marai earns his third weekly award of Season 4.',
    overview: 'Officially verified by the Season 4 Association Awards log, Fresno Mad Dogs explosive rookie guard Lloyd Boomer captured Northern Cali Player of the Week honors for Nov 5 – Nov 11 after fueling Fresno’s surge near the top of the conference, while California Reds center Andor Marai earned back-to-back Southern Cali honors (and his third overall in four weeks).',
    status: 'awarded',
    northernWinner: {
      player: 'Lloyd Boomer',
      team: 'Fresno Mad Dogs',
      teamId: 'fresno-mad-dogs',
      jersey: '#2',
      position: 'PG',
      ovr: 83,
      conference: 'Northern',
      record: '4-1 Stretch',
      statSummary: '26.0 PPG • 8.0 APG • 3.0 SPG',
      keyGame: '26 PTS, 8 AST, 3 STL in Fresno’s road win at Golden State (82-75 W)',
      blurb: 'Boomer electrified Fresno’s transition attack, creating scoring chances on every possession and establishing himself as an early Rookie of the Year contender.',
      stats: [
        { label: 'PPG', value: '26.0', sub: 'Points Per Game' },
        { label: 'APG', value: '8.0', sub: 'Assists Per Game' },
        { label: 'SPG', value: '3.0', sub: 'Steals Per Game' },
        { label: 'CONF', value: 'NORTH', sub: 'Northern Cali' }
      ]
    },
    southernWinner: {
      player: 'Andor Marai',
      team: 'California Reds',
      teamId: 'california-reds',
      jersey: '#44',
      position: 'C',
      ovr: 93,
      conference: 'Southern',
      record: 'Back-to-Back POTW',
      statSummary: '22.0 PPG • 11.5 RPG • 66%+ FG',
      keyGame: 'Anchored California’s interior scoring and rim protection all week',
      imageUrl: aMaraiS4_1Img,
      blurb: 'Marai claimed his second consecutive Southern Cali Player of the Week award — and third in the opening four weeks — building an unstoppable case for November Player of the Month.',
      stats: [
        { label: 'PPG', value: '22.0', sub: 'Points Per Game' },
        { label: 'RPG', value: '11.5', sub: 'Rebounds Per Game' },
        { label: 'FG%', value: '66%+', sub: 'Interior Efficiency' },
        { label: 'WEEKS', value: '3x', sub: 'S4 Weekly Winner' }
      ]
    }
  },
  // ==========================================
  // SEASON 4 - WEEK 3 (OCT 29 - NOV 4)
  // ==========================================
  {
    id: 's4-week-3',
    season: 4,
    weekNumber: 3,
    dateRange: 'Oct 29 – Nov 4',
    headline: 'Players of the Week: Carson Graham & Andor Marai Earn Week 3 Honors',
    subheadline: 'Carson Graham anchors the 3-0 Fresno Mad Dogs with two-way interior mastery in Northern Cali, while Andor Marai posts 20.5 PPG & 12.5 RPG to guide California in Southern Cali.',
    overview: 'The CCH League Office has announced the Players of the Week for Week 3 of Season 4. Fresno forward Carson Graham took Northern Cali honors after leading the Mad Dogs to a perfect 3-0 start with stellar two-way play, while California Reds superstar center Andor Marai captured Southern Cali honors following a 20-point, 14-rebound, 4-steal road victory over the LA Dynamics.',
    status: 'awarded',
    newsArticleId: 's4-update-renegades-reign-supreme-weekly-honors',
    northernWinner: {
      player: 'Carson Graham',
      team: 'Fresno Mad Dogs',
      teamId: 'fresno-mad-dogs',
      jersey: '#7',
      position: 'SF / PF',
      ovr: 78,
      conference: 'Northern',
      record: '2-0 (3-0 Overall)',
      statSummary: '15.5 PPG • 8.5 RPG • 2.0 BPG • 61.5% FG',
      keyGame: '14 PTS, 8 REB, 2 BLK vs Sacramento (64-48 W)',
      blurb: 'Graham was a two-way force for the Mad Dogs, controlling the interior glass, providing essential weak-side rim protection, and shooting over 60% from the field to keep Fresno undefeated at 3-0.',
      stats: [
        { label: 'PPG', value: '15.5', sub: 'Points Per Game' },
        { label: 'RPG', value: '8.5', sub: 'Rebounds Per Game' },
        { label: 'BPG', value: '2.0', sub: 'Blocks Per Game' },
        { label: 'FG%', value: '61.5%', sub: 'Field Goal %' }
      ]
    },
    southernWinner: {
      player: 'Andor Marai',
      team: 'California Reds',
      teamId: 'california-reds',
      jersey: '#33',
      position: 'C',
      ovr: 93,
      conference: 'Southern',
      record: '1-1 (3-3 Overall)',
      statSummary: '20.5 PPG • 12.5 RPG • 3.5 SPG • 2.0 BPG',
      keyGame: '20 PTS, 14 REB, 4 STL vs Los Angeles Dynamics (61-56 W)',
      imageUrl: aMaraiS4_1Img,
      blurb: 'Marai put on an absolute clinic in Los Angeles, compiling 20 points, 14 rebounds, and 4 steals while leading the Reds to a crucial 61-56 road victory over the Dynamics to pull California back to .500.',
      stats: [
        { label: 'PPG', value: '20.5', sub: 'Points Per Game' },
        { label: 'RPG', value: '12.5', sub: 'Rebounds Per Game' },
        { label: 'SPG', value: '3.5', sub: 'Steals Per Game' },
        { label: 'BPG', value: '2.0', sub: 'Blocks Per Game' }
      ]
    },
    honorableMentions: [
      {
        player: 'Lloyd Boomer',
        team: 'Fresno Mad Dogs',
        teamId: 'fresno-mad-dogs',
        conference: 'Northern',
        stat: '26.0 PPG, 8.0 APG, 3.0 SPG in 82-75 road win at Golden State'
      },
      {
        player: 'Stephan Sirven',
        team: 'Anaheim Admirals',
        teamId: 'anaheim-admirals',
        conference: 'Southern',
        stat: '18.0 PPG, 6-6 FT in 56-52 win over San Francisco (First S4 Win)'
      },
      {
        player: 'Carlton Daugherty',
        team: 'Golden State Enterprise',
        teamId: 'golden-state-enterprise',
        conference: 'Northern',
        stat: '18.0 PPG, 4 3PM, 3.0 RPG vs Fresno Mad Dogs'
      },
      {
        player: 'Erik Higgins',
        team: 'San Francisco Knights',
        teamId: 'san-francisco-knights',
        conference: 'Northern',
        stat: '16.0 PPG, 9.0 RPG, 2.0 BPG at Anaheim'
      }
    ],
    quotes: [
      {
        speaker: 'Ronnie Flores',
        title: 'Head Coach • Fresno Mad Dogs (3-0 Start)',
        quote: 'Carson Graham gives us the physical edge and defensive toughness every night. He sets the tone inside and does everything asked of him.'
      },
      {
        speaker: 'William Walker',
        title: 'Head Coach • California Reds',
        quote: 'Andor Marai was unstoppable in Los Angeles. He wanted the ball, made huge defensive stops, and carried us back to .500.'
      }
    ]
  },

  // ==========================================
  // SEASON 4 - WEEK 2 (OCT 22 - OCT 28)
  // ==========================================
  {
    id: 's4-week-2',
    season: 4,
    weekNumber: 2,
    dateRange: 'Oct 22 – Oct 28',
    headline: 'Players of the Week: Joshua Bowen & A.J. Hinton Earn Week 2 Honors',
    subheadline: 'Joshua Bowen anchors the 4-0 Renegades with double-double interior mastery in Northern Cali, while A.J. Hinton erupts for 42.0 PPG and 12.0 triples per game in Southern Cali.',
    overview: 'The CCH League Office has announced the Players of the Week for Week 2 of Season 4. Oakland power forward Joshua Bowen anchored a lockdown defense and undefeated 4-0 start to take Northern Cali honors, while San Diego Strykers superstar A.J. Hinton staged an historic perimeter shooting clinic (42.0 PPG, 12.0 3PMPG) to claim the Southern Cali award.',
    status: 'awarded',
    newsArticleId: 's4-potw-week-2-bowen-hinton',
    northernWinner: {
      player: 'Joshua Bowen',
      team: 'Oakland Renegades',
      teamId: 'oakland-renegades',
      jersey: '#29',
      position: 'PF / C',
      ovr: 86,
      conference: 'Northern',
      record: '2-0 (4-0 Overall)',
      statSummary: '14.5 PTS • 11.5 REB • 4.5 AST • 1.5 SPG',
      keyGame: '20 PTS, 14 REB, 5 AST vs California Reds (74-50 W)',
      imageUrl: bowenPOTWImg,
      blurb: 'Bowen controlled every facet of Oakland\'s interior in Week 2, grabbing 11.5 boards per contest while facilitating the offense from the high post with 4.5 assists per game. Bowen anchored a Renegades defense that held opponents to just 53.5 PPG over the slate.',
      stats: [
        { label: 'PTS', value: '14.5', sub: 'Points Per Game' },
        { label: 'REB', value: '11.5', sub: 'Rebounds Per Game' },
        { label: 'AST', value: '4.5', sub: 'Assists Per Game' },
        { label: 'SPG', value: '1.5', sub: 'Steals Per Game' }
      ]
    },
    southernWinner: {
      player: 'A.J. Hinton',
      team: 'San Diego Strykers',
      teamId: 'san-diego-strykers',
      jersey: '#21',
      position: 'SF / SG',
      ovr: 99,
      conference: 'Southern',
      record: '1-0 (2-0 Overall)',
      statSummary: '42.0 PPG • 5.0 RPG • 4.0 APG • 12.0 3PMPG',
      keyGame: '42 PTS, 12 3PT (All-Time CCH Record), 5 REB, 4 AST vs California (102-64 W)',
      imageUrl: hintonPOTWImg || hinton42Img,
      blurb: 'Reigning MVP A.J. Hinton produced one of the most prolific scoring stretches in league history, shattering the all-time CCH single-game record with 12 three-pointers (12-14 3PT) on 15-of-17 shooting en route to 42 points vs. California. Hinton averaged 42.0 PPG and an unprecedented 12.0 3PMPG.',
      stats: [
        { label: 'PPG', value: '42.0', sub: 'Points Per Game' },
        { label: 'RPG', value: '5.0', sub: 'Rebounds Per Game' },
        { label: 'APG', value: '4.0', sub: 'Assists Per Game' },
        { label: '3PMPG', value: '12.0', sub: '3-Pointers Made / Game' }
      ]
    },
    honorableMentions: [
      {
        player: 'Lloyd Boomer',
        team: 'Fresno Mad Dogs',
        teamId: 'fresno-mad-dogs',
        conference: 'Northern',
        stat: '26.0 PPG, 5.0 RPG, 4.0 APG in 64-48 win over Sacramento'
      },
      {
        player: 'Carlton Daugherty',
        team: 'Golden State Enterprise',
        teamId: 'golden-state-enterprise',
        conference: 'Northern',
        stat: '20.0 PPG, 4.0 RPG, 3 3PM in pro debut vs California (65-58 W)'
      },
      {
        player: 'Mo Alexander',
        team: 'Los Angeles Dynamics',
        teamId: 'los-angeles-dynamics',
        conference: 'Southern',
        stat: '18.5 PPG, 13.0 RPG, 3.5 BPG in 2-0 week'
      },
      {
        player: 'Kirk Barnes',
        team: 'San Diego Sabrewolves',
        teamId: 'san-diego-sabrewolves',
        conference: 'Southern',
        stat: '28.0 PPG, 6.0 RPG, 4.0 APG under new HC Jacob Underwood'
      }
    ],
    quotes: [
      {
        speaker: 'Ray Lenearl',
        title: 'CCH Commissioner',
        quote: 'Week 2 showcased individual greatness at its peak. A.J. Hinton\'s 12 three-pointers per game is groundbreaking, while Joshua Bowen demonstrated why Oakland is the standard of Northern California basketball.'
      },
      {
        speaker: 'Carson Goodwin',
        title: 'Head Coach • Oakland Renegades',
        quote: 'Joshua Bowen does the gritty work that doesn\'t always lead SportsCenter, but 14.5 points, 11.5 rebounds, and 4.5 assists from your power forward wins you basketball games every single night.'
      },
      {
        speaker: 'Adam Saunders',
        title: 'Head Coach • San Diego Strykers',
        quote: 'A.J. Hinton is playing at an all-time level. When he gets into a shooting groove like that, you just clear out and let the MVP work.'
      }
    ]
  },

  // ==========================================
  // SEASON 4 - WEEK 1 (OCT 15 - OCT 21)
  // ==========================================
  {
    id: 's4-week-1',
    season: 4,
    weekNumber: 1,
    dateRange: 'Oct 15 – Oct 21',
    headline: 'Players of the Week: Jamar Dean & Andor Marai Capture Week 1 Honors',
    subheadline: 'Jamar Dean leads the Renegades with 26.0 PPG in Northern Cali, while Andor Marai dominates the paint with 24.0 PPG & 11.0 RPG in Southern Cali.',
    overview: 'The opening week of Season 4 saw explosive performances across both Northern and Southern Cali. Jamar Dean scored 26 points with elite efficiency to launch Oakland\'s season, while 7\'2" titan Andor Marai led California past defending champion Sacramento with 24 points and 11 rebounds on 83.3% shooting.',
    status: 'awarded',
    newsArticleId: 's4-potw-week-1-dean-marai',
    northernWinner: {
      player: 'Jamar Dean',
      team: 'Oakland Renegades',
      teamId: 'oakland-renegades',
      jersey: '#10',
      position: 'SG / PG',
      ovr: 96,
      conference: 'Northern',
      record: '1-0',
      statSummary: '26.0 PPG • 3.0 RPG • 2.0 SPG • 66.7% FG',
      keyGame: '26 PTS, 3 REB, 2 STL vs Anaheim Admirals (71-49 W)',
      imageUrl: jamarDean1Img,
      blurb: 'Dean spearheaded a 21-7 third-quarter blitz in Oakland\'s season opener against Anaheim, scoring 26 points on 8-of-12 shooting with 7-of-8 from the charity stripe.',
      stats: [
        { label: 'PPG', value: '26.0', sub: 'Points Per Game' },
        { label: 'RPG', value: '3.0', sub: 'Rebounds Per Game' },
        { label: 'SPG', value: '2.0', sub: 'Steals Per Game' },
        { label: 'FG%', value: '66.7%', sub: '8/12 Field Goals' }
      ]
    },
    southernWinner: {
      player: 'Andor Marai',
      team: 'California Reds',
      teamId: 'california-reds',
      jersey: '#33',
      position: 'C',
      ovr: 93,
      conference: 'Southern',
      record: '1-0',
      statSummary: '24.0 PPG • 11.0 RPG • 2.0 BPG • 83.3% FG',
      keyGame: '24 PTS, 11 REB, 2 BLK vs Sacramento Stallions (59-44 W)',
      imageUrl: aMaraiS4_1Img,
      blurb: 'Marai dominated the interior against the defending champion Stallions, putting up 24 points and 11 rebounds on an astounding 10-of-12 shooting (83.3%) to set the defensive tone for California.',
      stats: [
        { label: 'PPG', value: '24.0', sub: 'Points Per Game' },
        { label: 'RPG', value: '11.0', sub: 'Rebounds Per Game' },
        { label: 'BPG', value: '2.0', sub: 'Blocks Per Game' },
        { label: 'FG%', value: '83.3%', sub: '10/12 Field Goals' }
      ]
    },
    honorableMentions: [
      {
        player: 'A.J. Hinton',
        team: 'San Diego Strykers',
        teamId: 'san-diego-strykers',
        conference: 'Southern',
        stat: '22.5 PPG, 3.5 RPG, 4.0 SPG, 8 3PM (30 PTS vs Anaheim)'
      },
      {
        player: 'R.J. Rush',
        team: 'Los Angeles Dynamics',
        teamId: 'los-angeles-dynamics',
        conference: 'Southern',
        stat: '33.0 PPG, 2.0 BPG (CCH Record 14-14 FT)'
      },
      {
        player: 'Lloyd Boomer',
        team: 'Fresno Mad Dogs',
        teamId: 'fresno-mad-dogs',
        conference: 'Northern',
        stat: '25.0 PPG, 4.0 RPG, 1.0 APG (6-6 FT)'
      }
    ]
  }
];

export interface HistoricalPOTWLeader {
  player: string;
  team: string;
  teamId: string;
  totalAwards: number;
  seasons: string;
  highlights: string;
}

export const ALL_TIME_POTW_LEADERS: HistoricalPOTWLeader[] = [
  {
    player: 'A.J. Hinton',
    team: 'San Diego Strykers',
    teamId: 'san-diego-strykers',
    totalAwards: 7,
    seasons: 'Season 2, Season 3, Season 4',
    highlights: 'Reigning S3 MVP; 42.0 PPG & 12.0 3PMPG in S4 Week 2; 99 OVR league superstar.'
  },
  {
    player: 'Lamar Anderson',
    team: 'Fresno Mad Dogs / California Reds',
    teamId: 'california-reds',
    totalAwards: 6,
    seasons: 'Season 1, Season 2, Season 3',
    highlights: 'S1 Scoring Champion (25.0 PPG); S2 Finals MVP; Multiple 40-point eruptions.'
  },
  {
    player: 'Mo Alexander',
    team: 'Los Angeles Dynamics',
    teamId: 'los-angeles-dynamics',
    totalAwards: 6,
    seasons: 'Season 1, Season 2, Season 3, Season 4',
    highlights: 'Season 1 DPOY & Defensive Triple Crown winner; back-to-back S4 POTW (Weeks 5–6).'
  },
  {
    player: 'Jamar Dean',
    team: 'Oakland Renegades',
    teamId: 'oakland-renegades',
    totalAwards: 5,
    seasons: 'Season 1, Season 2, Season 3, Season 4',
    highlights: 'S4 Week 1 Winner (26.0 PPG); 36-point showcase vs Reds; 96 OVR superstar.'
  },
  {
    player: 'Kirk Barnes',
    team: 'San Diego Sabrewolves',
    teamId: 'san-diego-sabrewolves',
    totalAwards: 6,
    seasons: 'Season 2, Season 3, Season 4',
    highlights: 'CCH single-game scoring record (56 PTS); S4 Week 9 POTW (40 PTS, 8 3PM at Fresno).'
  },
  {
    player: 'Andor Marai',
    team: 'California Reds',
    teamId: 'california-reds',
    totalAwards: 7,
    seasons: 'Season 2, Season 3, Season 4',
    highlights: '4-time S4 Weekly Winner (Weeks 1, 3, 4 & 7) & November Southern Cali Player of the Month.'
  },
  {
    player: 'Joshua Bowen',
    team: 'Oakland Renegades',
    teamId: 'oakland-renegades',
    totalAwards: 3,
    seasons: 'Season 2, Season 3, Season 4',
    highlights: 'S4 Week 2 Winner (14.5 PTS, 11.5 REB, 4.5 AST); 4-0 Renegades anchor.'
  },
  {
    player: 'Alonzo Reece',
    team: 'Oakland Renegades',
    teamId: 'oakland-renegades',
    totalAwards: 3,
    seasons: 'Season 1, Season 3',
    highlights: '43-point single game explosion in S1; All-Star starter in S3.'
  },
  {
    player: 'Jack McMichael Jr.',
    team: 'Los Angeles Dynamics',
    teamId: 'los-angeles-dynamics',
    totalAwards: 3,
    seasons: 'Season 1, Season 2, Season 3',
    highlights: 'All-time 3-pointers made leader (212 3PM); Master floor general with 97 OVR.'
  }
];
