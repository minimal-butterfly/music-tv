// TBA lineup: the saved copy. The real lineup lives in the lineup database (Supabase, see README.md); the lineup bot
// rewrites the list below from it after every change, and the site starts from this copy and falls back to it if the
// database can't be reached. Don't edit the list by hand: ask Claude, or add a line to inbox.txt.
//
// The settings below are still read from here.

window.NETWORK_NAME = 'TBA';
window.NETWORK_MOTTO = 'Taste Before Algorithm'; // the page title reads NAME - MOTTO
window.COOLDOWN = 'auto';    // a video can't replay until this share of its channel's runtime has passed.
                             // 'auto' = worked out per channel so every artist can get its fair share; or a number like 0.75
window.ARTIST_BALANCE = 0.5; // 0 = every artist equal, 1 = every video equal, 0.5 = in between
window.LONG_VIDEO = 45;     // minutes: anything this long (or typed "Live set") counts as a DJ set
window.SHORT_BETWEEN = 3;   // at least this many shorter videos between two DJ sets
window.ARTIST_GAP = 3;       // same artist never within this many videos
window.DAY_START_UTC = 5;    // the schedule starts on the 1st of each month at this hour (5 = 6:00 Berlin, winter)
window.DEFAULT_DUR = 240;    // used for videos whose length isn't measured yet

// The lineup database (Supabase). When both are set, the site reads the lineup from there and this file is only the
// saved copy it starts from (and falls back to). The key is the public, read-only one: fine to publish.
window.SUPABASE_URL = 'https://gcltllfdvocwnxfuaxkk.supabase.co';
window.SUPABASE_KEY = 'sb_publishable_DhPoQ82o-D1vRADvGiiclw_p3TjSkDm';

window.CHANNELS = [
 {
  "id": "divas",
  "name": "Divas",
  "tagline": "Pop, rock and electronic divas: the icons next to the left-field.",
  "curator": "",
  "theme": {
   "bg": "#ff5aa5",
   "ink": "#140a10",
   "logo": "bubble",
   "accent": "#fff23a",
   "bgFade": 0.4,
   "bgTile": 192,
   "bgImage": "bg/divas.gif"
  },
  "videos": [
   {
    "id": "wp43OdtAAkM",
    "artist": "Kate Bush",
    "title": "Running Up That Hill",
    "year": 1985,
    "director": "David Garfath",
    "dur": 296,
    "views": 445356260,
    "pop": "Mainstream"
   },
   {
    "id": "4nTl4Rmf6AI",
    "artist": "RuPaul",
    "title": "Supermodel (You Better Work)",
    "year": 1993,
    "director": "Randy Barbato",
    "dur": 249,
    "views": 9194201,
    "pop": "Indie"
   },
   {
    "id": "mhHrrVlshQ8",
    "artist": "MARINA",
    "title": "Electra Heart",
    "year": 2012,
    "dur": 204,
    "views": 9312453,
    "pop": "Indie"
   },
   {
    "id": "0W-N1DqpmiM",
    "artist": "Slayyyter",
    "title": "DANCE...",
    "year": 2026,
    "director": "Slayyyter",
    "dur": 288,
    "views": 18402868,
    "pop": "Mainstream"
   },
   {
    "id": "zxs0N9_94Zs",
    "artist": "ADÉLA",
    "title": "KGB",
    "year": 2026,
    "dur": 215,
    "views": 13359448,
    "pop": "Mainstream"
   },
   {
    "id": "3cV6pnvCVM4",
    "artist": "Peaches",
    "title": "Fuck the Pain Away",
    "year": 2000,
    "type": "Live performance",
    "dur": 249,
    "views": 5000224,
    "pop": "Indie"
   },
   {
    "id": "KKSz4NE6PwY",
    "artist": "Aaliyah",
    "title": "One in a Million",
    "year": 1996,
    "dur": 305,
    "views": 41400534,
    "pop": "Mainstream"
   },
   {
    "id": "WJW-VvmRKsE",
    "artist": "Charli xcx",
    "title": "360",
    "dur": 264,
    "views": 43600654,
    "pop": "Mainstream"
   },
   {
    "id": "l227G1KSWks",
    "artist": "Kelela",
    "title": "Frontline",
    "dur": 341,
    "views": 2366571,
    "pop": "Indie"
   },
   {
    "id": "4zEQJrggKgk",
    "artist": "Caroline Polachek",
    "title": "Billions",
    "dur": 295,
    "views": 2682462,
    "pop": "Indie"
   },
   {
    "id": "VIKQBN6mckQ",
    "artist": "Rochelle Jordan",
    "title": "Doing It Too",
    "dur": 203,
    "views": 609649,
    "pop": "Underground"
   },
   {
    "id": "loB0kmz_0MM",
    "artist": "Björk",
    "title": "Jóga",
    "dur": 194,
    "views": 6129739,
    "pop": "Indie",
    "until": "2026-12-08T20:04:00Z"
   },
   {
    "id": "wZ2njttY3BA",
    "artist": "FKA twigs",
    "title": "Striptease",
    "dur": 327,
    "views": 5759347,
    "pop": "Indie"
   },
   {
    "id": "UmPgMc3R8zg",
    "artist": "Stevie Nicks",
    "title": "Edge of Seventeen",
    "dur": 513,
    "views": 83185864,
    "pop": "Mainstream"
   },
   {
    "id": "Zh4t2TaeA38",
    "artist": "Tinashe",
    "title": "Melatonin",
    "dur": 229,
    "views": 3792031,
    "pop": "Indie"
   },
   {
    "id": "pHCdS7O248g",
    "artist": "Blondie",
    "title": "Rapture",
    "dur": 297,
    "views": 39710921,
    "pop": "Mainstream"
   },
   {
    "id": "PVGVoT339-c",
    "artist": "Kelela",
    "title": "the bridge (feat. PinkPantheress)",
    "dur": 273,
    "views": 1443022,
    "pop": "Indie"
   },
   {
    "id": "9yEjT_pIkhU",
    "artist": "Bat For Lashes",
    "title": "Daniel",
    "dur": 226,
    "views": 2726956,
    "pop": "Indie"
   },
   {
    "id": "CcNo07Xp8aQ",
    "artist": "Robyn",
    "title": "Dancing On My Own",
    "dur": 247,
    "views": 106569905,
    "pop": "Mainstream"
   },
   {
    "id": "hxgcz_6GKX0",
    "artist": "Caroline Polachek",
    "title": "Welcome To My Island",
    "dur": 236,
    "views": 4823639,
    "pop": "Indie"
   },
   {
    "id": "w_HA5Czhtx4",
    "artist": "Tori Amos",
    "title": "Cornflake Girl",
    "dur": 235,
    "views": 10702993,
    "pop": "Mainstream"
   },
   {
    "id": "GEPVHz-VC54",
    "artist": "Marion",
    "title": "I Go To Sleep",
    "dur": 155,
    "views": 284876,
    "pop": "Underground"
   },
   {
    "id": "NbxqtbqyoRk",
    "artist": "Fiona Apple",
    "title": "Fast As You Can",
    "dur": 236,
    "views": 10770460,
    "pop": "Mainstream"
   },
   {
    "id": "8mGBaXPlri8",
    "artist": "t.A.T.u.",
    "title": "All The Things She Said",
    "dur": 227,
    "views": 566909288,
    "pop": "Mainstream"
   },
   {
    "id": "nAerTAjLpF0",
    "artist": "Grace Jones",
    "title": "Slave to the Rhythm",
    "year": 1985,
    "director": "Jean-Paul Goude",
    "dur": 289,
    "views": 277047,
    "pop": "Underground"
   },
   {
    "id": "ysIl0qMK1ps",
    "artist": "Róisín Murphy",
    "title": "Overpowered",
    "year": 2007,
    "dur": 236,
    "views": 4466180,
    "pop": "Indie"
   },
   {
    "id": "qeMFqkcPYcg",
    "artist": "Eurythmics",
    "title": "Sweet Dreams (Are Made of This)",
    "year": 1983,
    "dur": 215,
    "views": 1248734440,
    "pop": "Mainstream"
   },
   {
    "id": "JtH68PJIQLE",
    "artist": "Grimes",
    "title": "Oblivion",
    "year": 2012,
    "director": "Emily Kai Bock & Claire Boucher",
    "dur": 252,
    "views": 117303735,
    "pop": "Mainstream"
   },
   {
    "id": "kEmWsCJzIs4",
    "artist": "Shygirl",
    "title": "Firefly",
    "year": 2022,
    "dur": 164,
    "views": 878695,
    "pop": "Underground"
   },
   {
    "id": "4TYv2PhG89A",
    "artist": "Sade",
    "title": "Smooth Operator",
    "year": 1984,
    "director": "Julien Temple",
    "dur": 258,
    "views": 250606245,
    "pop": "Mainstream"
   },
   {
    "id": "HG7I4oniOyA",
    "artist": "Annie Lennox",
    "title": "Why",
    "year": 1992,
    "director": "Sophie Muller",
    "dur": 293,
    "views": 118228899,
    "pop": "Mainstream"
   },
   {
    "id": "Rht7rBHuXW8",
    "artist": "ROSALÍA",
    "title": "Malamente",
    "year": 2018,
    "dur": 168,
    "views": 171565159,
    "pop": "Mainstream"
   },
   {
    "id": "CsJi7OQBJYA",
    "artist": "Shygirl",
    "title": "Coochie (a bedtime story)",
    "year": 2022,
    "dur": 203,
    "views": 1362246,
    "pop": "Indie"
   },
   {
    "id": "w24EE2ns2UM",
    "artist": "Tinashe",
    "title": "Crash Out",
    "year": 2026,
    "dur": 199,
    "views": 2486665,
    "pop": "Indie"
   },
   {
    "id": "ICGSngMW_18",
    "artist": "Tinashe",
    "title": "Nobody Wanna Dance Anymore",
    "year": 2026,
    "type": "Visualizer",
    "dur": 141,
    "views": 589209,
    "pop": "Underground"
   },
   {
    "id": "2D-UTGXnTdc",
    "artist": "Ayesha Erotica & Mo Beats",
    "title": "Yummy (Righteous Remix)",
    "type": "Visualizer",
    "dur": 193,
    "views": 27739111,
    "pop": "Mainstream"
   },
   {
    "id": "-GY9DWIfpwc",
    "artist": "Moloko",
    "title": "The Time Is Now",
    "year": 2000,
    "dur": 269,
    "views": 39325848,
    "pop": "Mainstream"
   },
   {
    "id": "3sB4Iv_tM7U",
    "artist": "ADÉLA",
    "title": "Nicole Kidman",
    "year": 2026,
    "dur": 221,
    "views": 70892292,
    "pop": "Mainstream"
   },
   {
    "id": "hKW5SWt9N0I",
    "artist": "Slayyyter",
    "title": "James Dean",
    "year": 2023,
    "dur": 148,
    "views": 13384,
    "pop": "Dungeon"
   },
   {
    "id": "pyr-sdFxd2M",
    "artist": "Ayesha Erotica & Slayyyter",
    "title": "BFF",
    "year": 2018,
    "dur": 191,
    "views": 5296,
    "pop": "Dungeon"
   },
   {
    "id": "TGmM2l39LEs",
    "artist": "Charli xcx",
    "title": "Nuclear Seasons",
    "year": 2012,
    "dur": 235,
    "views": 3826120,
    "pop": "Indie"
   },
   {
    "id": "ABhDiXbUaBE",
    "artist": "Charli xcx",
    "title": "Break the Rules",
    "year": 2014,
    "dur": 206,
    "views": 210103389,
    "pop": "Mainstream"
   },
   {
    "id": "AOPMlIIg_38",
    "artist": "Charli xcx",
    "title": "Boom Clap",
    "year": 2014,
    "dur": 177,
    "views": 477990470,
    "pop": "Mainstream"
   },
   {
    "id": "3fkt91iye4c",
    "artist": "Charli xcx",
    "title": "Breaking Up",
    "year": 2014,
    "dur": 209,
    "views": 6302850,
    "pop": "Indie"
   },
   {
    "id": "qfAqtFuGjWM",
    "artist": "Charli xcx",
    "title": "Vroom Vroom",
    "year": 2016,
    "dur": 202,
    "views": 21615337,
    "pop": "Mainstream"
   },
   {
    "id": "mPRy1B4t5YA",
    "artist": "Charli xcx",
    "title": "Boys",
    "year": 2017,
    "dur": 167,
    "views": 150543688,
    "pop": "Mainstream"
   },
   {
    "id": "6-v1b9waHWY",
    "artist": "Charli xcx",
    "title": "1999 (with Troye Sivan)",
    "year": 2018,
    "dur": 209,
    "views": 56454817,
    "pop": "Mainstream"
   },
   {
    "id": "chSZCtLrgz8",
    "artist": "Charli xcx",
    "title": "Gone (with Christine and the Queens)",
    "year": 2019,
    "dur": 249,
    "views": 12832531,
    "pop": "Mainstream"
   },
   {
    "id": "kjAuUXdSFaM",
    "artist": "Charli xcx",
    "title": "Good Ones",
    "year": 2021,
    "dur": 169,
    "views": 23897037,
    "pop": "Mainstream"
   },
   {
    "id": "dhYM5zMvFQk",
    "artist": "Charli xcx",
    "title": "Used to Know Me",
    "year": 2022,
    "dur": 175,
    "views": 10814466,
    "pop": "Mainstream"
   },
   {
    "id": "cwZ1L_0QLjw",
    "artist": "Charli xcx",
    "title": "Von dutch",
    "year": 2024,
    "director": "TORSO",
    "dur": 214,
    "views": 23303115,
    "pop": "Mainstream"
   },
   {
    "id": "huGd4efgdPA",
    "artist": "Charli xcx",
    "title": "Guess (feat. Billie Eilish)",
    "year": 2024,
    "dur": 161,
    "views": 101881884,
    "pop": "Mainstream"
   },
   {
    "id": "CPWxExGk7PM",
    "artist": "Charli xcx",
    "title": "Apple",
    "year": 2024,
    "type": "Visualizer",
    "dur": 155,
    "views": 27286911,
    "pop": "Mainstream"
   },
   {
    "id": "oftolPu9qp4",
    "artist": "PinkPantheress",
    "title": "Boy's a liar Pt. 2 (with Ice Spice)",
    "year": 2023,
    "dur": 136,
    "views": 308090292,
    "pop": "Mainstream"
   },
   {
    "id": "QrcrrIlKen0",
    "artist": "PinkPantheress",
    "title": "I must apologise",
    "year": 2021,
    "type": "Visualizer",
    "dur": 109,
    "views": 12343045,
    "pop": "Mainstream"
   },
   {
    "id": "fd6tyv8GowY",
    "artist": "PinkPantheress",
    "title": "Capable of love",
    "year": 2023,
    "director": "Aidan Zamiri",
    "dur": 248,
    "views": 3562620,
    "pop": "Indie"
   },
   {
    "id": "6ztwSTu5B8A",
    "artist": "PinkPantheress",
    "title": "Mosquito",
    "year": 2023,
    "dur": 159,
    "views": 5669794,
    "pop": "Indie"
   },
   {
    "id": "eiPX0qqT_Nk",
    "artist": "PinkPantheress",
    "title": "Nice to meet you (feat. Central Cee)",
    "year": 2023,
    "dur": 174,
    "views": 24101862,
    "pop": "Mainstream"
   },
   {
    "id": "IrEFKJnl1H8",
    "artist": "PinkPantheress",
    "title": "Tonight",
    "year": 2025,
    "dur": 177,
    "views": 14689509,
    "pop": "Mainstream"
   },
   {
    "id": "TFWXqLSr4ZM",
    "artist": "PinkPantheress",
    "title": "Illegal",
    "year": 2025,
    "dur": 153,
    "views": 44522110,
    "pop": "Mainstream"
   },
   {
    "id": "X18av7mN7Rw",
    "artist": "PinkPantheress",
    "title": "Romeo",
    "year": 2025,
    "dur": 185,
    "views": 3015257,
    "pop": "Indie"
   },
   {
    "id": "qRAJowgHqxA",
    "artist": "PinkPantheress",
    "title": "Girl Like Me",
    "year": 2026,
    "dur": 157,
    "views": 24917010,
    "pop": "Mainstream"
   },
   {
    "id": "lDpnjE1LUvE",
    "artist": "Nick Cave & The Bad Seeds feat. Kylie Minogue",
    "title": "Where the Wild Roses Grow",
    "year": 1995,
    "dur": 273,
    "views": 39749558,
    "pop": "Mainstream"
   },
   {
    "id": "G6yC4KXGixE",
    "artist": "Lil' Kim feat. Lil' Cease",
    "title": "Crush On You",
    "year": 1997,
    "dur": 231,
    "views": 44525018,
    "pop": "Mainstream"
   },
   {
    "id": "-1pMMIe4hb4",
    "artist": "Kate Bush",
    "title": "Wuthering Heights (Version 1)",
    "year": 1978,
    "dur": 226,
    "views": 77285144,
    "pop": "Mainstream"
   },
   {
    "id": "6xckBwPdo1c",
    "artist": "Kate Bush",
    "title": "Babooshka",
    "year": 1980,
    "dur": 211,
    "views": 56846835,
    "pop": "Mainstream"
   },
   {
    "id": "M2Wa0LdCsvM",
    "artist": "Kate Bush",
    "title": "The Dreaming",
    "year": 1982,
    "dur": 247,
    "views": 1812891,
    "pop": "Indie"
   },
   {
    "id": "pllRW9wETzw",
    "artist": "Kate Bush",
    "title": "Cloudbusting",
    "year": 1985,
    "dur": 417,
    "views": 26851730,
    "pop": "Mainstream"
   },
   {
    "id": "VerK4zwMRQw",
    "artist": "Kate Bush",
    "title": "Hounds of Love",
    "year": 1986,
    "dur": 183,
    "views": 7566474,
    "pop": "Indie"
   },
   {
    "id": "NTUcoR8_pyE",
    "artist": "Kate Bush",
    "title": "Experiment IV",
    "year": 1986,
    "dur": 284,
    "views": 1461749,
    "pop": "Indie"
   },
   {
    "id": "h1DDndY0FLI",
    "artist": "Kate Bush",
    "title": "The Sensual World",
    "year": 1989,
    "dur": 233,
    "views": 9370055,
    "pop": "Indie"
   },
   {
    "id": "UXzx--YefD8",
    "artist": "Kate Bush",
    "title": "This Woman's Work",
    "year": 1989,
    "dur": 217,
    "views": 11852684,
    "pop": "Mainstream"
   },
   {
    "id": "zNfqj5nM9UA",
    "artist": "Shygirl",
    "title": "Cleo",
    "year": 2021,
    "director": "Trinity Ellis",
    "dur": 229,
    "views": 1763278,
    "pop": "Indie"
   },
   {
    "id": "Ltpxk7L-bVg",
    "artist": "Shygirl",
    "title": "Shlut",
    "year": 2022,
    "dur": 182,
    "views": 678876,
    "pop": "Underground"
   },
   {
    "id": "oyLe3EyJutk",
    "artist": "Shygirl",
    "title": "Lucky[Hymn]",
    "year": 2026,
    "dur": 232,
    "views": 235809,
    "pop": "Underground"
   },
   {
    "id": "59Fom3Fic4s",
    "artist": "Shygirl",
    "title": "Mantra",
    "year": 2026,
    "director": "Austen Taylor Pease",
    "dur": 299,
    "views": 161884,
    "pop": "Underground"
   },
   {
    "id": "Tc1IphRx1pk",
    "artist": "Grace Jones",
    "title": "Pull Up to the Bumper",
    "year": 1981,
    "dur": 237,
    "views": 10688034,
    "pop": "Mainstream"
   },
   {
    "id": "nIN3IE3DHqc",
    "artist": "Grace Jones",
    "title": "I've Seen That Face Before (Libertango)",
    "year": 1981,
    "dur": 289,
    "views": 37444835,
    "pop": "Mainstream"
   },
   {
    "id": "lsiq8JfDifU",
    "artist": "Grace Jones",
    "title": "Corporate Cannibal",
    "year": 2008,
    "dur": 356,
    "views": 74003,
    "pop": "Dungeon"
   },
   {
    "id": "sfIRPpIvv2M",
    "artist": "Grace Jones",
    "title": "Private Life",
    "year": 1980,
    "type": "Visualizer",
    "dur": 279,
    "views": 21697,
    "pop": "Dungeon"
   },
   {
    "id": "Vkfpi2H8tOE",
    "artist": "Laurie Anderson",
    "title": "O Superman",
    "year": 1981,
    "dur": 507,
    "views": 9928840,
    "pop": "Indie"
   },
   {
    "id": "Xtuj3BC1lBo",
    "artist": "Laurie Anderson",
    "title": "Sharkey's Day",
    "year": 1984,
    "dur": 267,
    "views": 89882,
    "pop": "Dungeon"
   },
   {
    "id": "1eTSL2kopP4",
    "artist": "Laurie Anderson",
    "title": "Language Is a Virus",
    "year": 1986,
    "director": "Laurie Anderson",
    "dur": 233,
    "views": 171225,
    "pop": "Underground"
   },
   {
    "id": "kcPc18SG6uA",
    "artist": "Sade",
    "title": "The Sweetest Taboo",
    "year": 1985,
    "dur": 302,
    "views": 133320246,
    "pop": "Mainstream"
   },
   {
    "id": "_WcWHZc8s2I",
    "artist": "Sade",
    "title": "No Ordinary Love",
    "year": 1992,
    "director": "Sophie Muller",
    "dur": 241,
    "views": 223867917,
    "pop": "Mainstream"
   },
   {
    "id": "MmOau-PMWJk",
    "artist": "Sade",
    "title": "Kiss of Life",
    "year": 1993,
    "director": "Albert Watson",
    "dur": 251,
    "views": 95538683,
    "pop": "Mainstream"
   },
   {
    "id": "pKhfoKOTwZY",
    "artist": "Sade",
    "title": "Cherish the Day",
    "year": 1993,
    "dur": 263,
    "views": 68936253,
    "pop": "Mainstream"
   },
   {
    "id": "C8QJmI_V3j4",
    "artist": "Sade",
    "title": "By Your Side",
    "year": 2000,
    "director": "Sophie Muller",
    "dur": 266,
    "views": 139735334,
    "pop": "Mainstream"
   },
   {
    "id": "p0mRIhK9seg",
    "artist": "Björk",
    "title": "Human Behaviour",
    "year": 1993,
    "director": "Michel Gondry",
    "dur": 255,
    "views": 9159859,
    "pop": "Indie"
   },
   {
    "id": "jPeheoBa2_Y",
    "artist": "Björk",
    "title": "Army of Me",
    "year": 1995,
    "director": "Michel Gondry",
    "dur": 267,
    "views": 16274427,
    "pop": "Mainstream",
    "until": "2026-12-08T20:04:00Z"
   },
   {
    "id": "htobTBlCvUU",
    "artist": "Björk",
    "title": "It's Oh So Quiet",
    "year": 1995,
    "director": "Spike Jonze",
    "dur": 240,
    "views": 20559683,
    "pop": "Mainstream"
   },
   {
    "id": "6CSiU0j_lFA",
    "artist": "Björk",
    "title": "Hyperballad",
    "year": 1996,
    "director": "Michel Gondry",
    "dur": 239,
    "views": 4923264,
    "pop": "Indie",
    "until": "2026-12-08T20:04:00Z"
   },
   {
    "id": "JNJv-Ebi67I",
    "artist": "Björk",
    "title": "Bachelorette",
    "year": 1997,
    "director": "Michel Gondry",
    "dur": 319,
    "views": 4348697,
    "pop": "Indie",
    "until": "2026-12-08T20:04:00Z"
   },
   {
    "id": "u0cS1FaKPWY",
    "artist": "Björk",
    "title": "All Is Full of Love",
    "year": 1999,
    "director": "Chris Cunningham",
    "dur": 250,
    "views": 5303904,
    "pop": "Indie",
    "until": "2026-12-08T20:04:00Z"
   },
   {
    "id": "onPUVEAcxLs",
    "artist": "Chase Icon",
    "title": "Bands On Me",
    "year": 2025,
    "dur": 168,
    "views": 626285,
    "pop": "Underground"
   },
   {
    "id": "0w23z-COfXI",
    "artist": "Chase Icon",
    "title": "I'm Perfect",
    "year": 2021,
    "dur": 167,
    "views": 731199,
    "pop": "Underground"
   },
   {
    "id": "vcj1Pz2Aoq8",
    "artist": "Chase Icon",
    "title": "Like Me",
    "year": 2022,
    "dur": 119,
    "views": 293,
    "pop": "Dungeon"
   },
   {
    "id": "BMj6pFrL7Cg",
    "artist": "Chase Icon",
    "title": "You Can't Come To My Party",
    "year": 2022,
    "dur": 155,
    "views": 326707,
    "pop": "Underground"
   },
   {
    "id": "RVrR309aA6w",
    "artist": "Chase Icon",
    "title": "Bang (My Body)",
    "year": 2022,
    "dur": 188,
    "views": 1359609,
    "pop": "Indie"
   },
   {
    "id": "GNWpNyRUOlY",
    "artist": "Chase Icon",
    "title": "Girl Like Chase",
    "year": 2024,
    "dur": 129,
    "views": 63777,
    "pop": "Dungeon"
   },
   {
    "id": "-HbfI8Th8aM",
    "artist": "Chase Icon",
    "title": "Job Application",
    "year": 2024,
    "dur": 111,
    "views": 4902387,
    "pop": "Indie"
   },
   {
    "id": "gzbCYYFMQME",
    "artist": "Chase Icon",
    "title": "Missed Connections",
    "year": 2025,
    "dur": 164,
    "views": 456484,
    "pop": "Underground"
   },
   {
    "id": "F5VX5auVIg8",
    "artist": "Chase Icon",
    "title": "Bang 2",
    "year": 2025,
    "dur": 102,
    "views": 105677,
    "pop": "Underground"
   },
   {
    "id": "8CXTBPOKnGs",
    "artist": "Chase Icon",
    "title": "Bubblegum",
    "year": 2025,
    "dur": 163,
    "views": 190360,
    "pop": "Underground"
   },
   {
    "id": "E7MVcyxQYPw",
    "artist": "Chase Icon",
    "title": "Detour",
    "year": 2025,
    "dur": 118,
    "views": 15543,
    "pop": "Dungeon"
   },
   {
    "id": "TYAr3LnX6Ns",
    "artist": "Six Sex",
    "title": "boyfree",
    "year": 2026,
    "dur": 172,
    "views": 763612,
    "pop": "Underground"
   },
   {
    "id": "hhvW8qB-W3M",
    "artist": "Slayyyter",
    "title": "BEAT UP CHANEL$",
    "year": 2025,
    "dur": 218,
    "views": 5274620,
    "pop": "Indie"
   },
   {
    "id": "t3jBDhnhS8U",
    "artist": "Slayyyter",
    "title": "GAS STATION",
    "year": 2026,
    "director": "Slayyyter",
    "dur": 218,
    "views": 2067861,
    "pop": "Indie"
   },
   {
    "id": "3sfk5MQ9XQk",
    "artist": "Slayyyter",
    "title": "$T. LOSER",
    "year": 2026,
    "director": "Slayyyter",
    "dur": 216,
    "views": 1056918,
    "pop": "Indie"
   },
   {
    "id": "UwzF9AZGhfY",
    "artist": "Slayyyter",
    "title": "CANNIBALISM!",
    "year": 2026,
    "dur": 206,
    "views": 2710998,
    "pop": "Indie"
   },
   {
    "id": "oQfWa3WQXqg",
    "artist": "Slayyyter",
    "title": "brand new chanel$",
    "year": 2026,
    "director": "Slayyyter",
    "dur": 240,
    "views": 5943981,
    "pop": "Indie"
   },
   {
    "id": "CY_mohRjzqM",
    "artist": "Slayyyter",
    "title": "hey boyyy",
    "year": 2026,
    "dur": 280,
    "views": 1765148,
    "pop": "Indie"
   },
   {
    "id": "HChwSYA4NKo",
    "artist": "Slayyyter",
    "title": "nekromantik!",
    "year": 2026,
    "director": "Slayyyter",
    "dur": 209,
    "views": 241069,
    "pop": "Underground"
   },
   {
    "id": "vZ6W_-BFGBs",
    "artist": "Slayyyter",
    "title": "*hymn*",
    "year": 2026,
    "director": "Slayyyter",
    "dur": 201,
    "views": 132099,
    "pop": "Underground"
   },
   {
    "id": "NxnTxDWbGpg",
    "artist": "Slayyyter",
    "title": "Erotic Electronic",
    "year": 2023,
    "dur": 143,
    "views": 2852457,
    "pop": "Indie"
   },
   {
    "id": "U8gtVljq4cg",
    "artist": "Slayyyter",
    "title": "I Love Hollywood!",
    "year": 2023,
    "dur": 238,
    "views": 1493198,
    "pop": "Indie"
   },
   {
    "id": "I3FUcbnW12I",
    "artist": "Slayyyter",
    "title": "Out Of Time",
    "year": 2023,
    "type": "Visualizer",
    "dur": 189,
    "views": 1241351,
    "pop": "Indie"
   },
   {
    "id": "KdH-Kj5iiTc",
    "artist": "Slayyyter",
    "title": "Clouds",
    "year": 2021,
    "dur": 193,
    "views": 1163325,
    "pop": "Indie"
   },
   {
    "id": "1s_lpkO1T1k",
    "artist": "Slayyyter",
    "title": "Mine",
    "year": 2019,
    "dur": 169,
    "views": 1138817,
    "pop": "Indie"
   },
   {
    "id": "y6VY9_KvGK0",
    "artist": "Slayyyter",
    "title": "Daddy AF",
    "year": 2019,
    "dur": 152,
    "views": 2557111,
    "pop": "Indie"
   },
   {
    "id": "Pn6ey6HOkP4",
    "artist": "ADÉLA",
    "title": "SUPERSCAR",
    "year": 2024,
    "director": "likeromeo, Miguel Zárate, ADÉLA",
    "dur": 195,
    "views": 15306472,
    "pop": "Mainstream"
   },
   {
    "id": "vDHs_jzvXGM",
    "artist": "ADÉLA",
    "title": "HOMEWRECKED",
    "year": 2024,
    "type": "Visualizer",
    "dur": 175,
    "views": 792000,
    "pop": "Underground"
   },
   {
    "id": "UdS3gV0_MA8",
    "artist": "ADÉLA",
    "title": "MACHINE GIRL",
    "year": 2025,
    "dur": 185,
    "views": 5648985,
    "pop": "Indie"
   },
   {
    "id": "oCvdBnRj67k",
    "artist": "ADÉLA",
    "title": "SexOnTheBeat",
    "year": 2025,
    "dur": 203,
    "views": 8329183,
    "pop": "Indie"
   },
   {
    "id": "0ijm2Xui5N8",
    "artist": "ADÉLA",
    "title": "Ain't In LA",
    "year": 2026,
    "dur": 220,
    "views": 65216454,
    "pop": "Mainstream"
   },
   {
    "id": "TT2OMsMe5aU",
    "artist": "ADÉLA",
    "title": "Red Bottoms",
    "year": 2026,
    "dur": 189,
    "views": 6211884,
    "pop": "Indie"
   },
   {
    "id": "uTMuqL0qx08",
    "artist": "Aaliyah",
    "title": "Are You That Somebody",
    "year": 1998,
    "dur": 263,
    "views": 14112819,
    "pop": "Mainstream"
   },
   {
    "id": "3HSJU5fDg0A",
    "artist": "Aaliyah",
    "title": "Rock the Boat",
    "year": 2001,
    "dur": 328,
    "views": 18809074,
    "pop": "Mainstream"
   },
   {
    "id": "y25stK5ymlA",
    "artist": "Annie Lennox",
    "title": "Walking on Broken Glass",
    "year": 1992,
    "dur": 239,
    "views": 41162287,
    "pop": "Mainstream"
   },
   {
    "id": "HQCHd__Zd1w",
    "artist": "Annie Lennox",
    "title": "Precious",
    "year": 1992,
    "dur": 226,
    "views": 4950104,
    "pop": "Indie"
   },
   {
    "id": "pjbNLVQ_Iwk",
    "artist": "Annie Lennox",
    "title": "Little Bird",
    "year": 1993,
    "dur": 277,
    "views": 17517581,
    "pop": "Mainstream"
   },
   {
    "id": "NSkboTTTmpg",
    "artist": "Annie Lennox",
    "title": "No More \"I Love You's\"",
    "year": 1995,
    "dur": 303,
    "views": 92673130,
    "pop": "Mainstream"
   },
   {
    "id": "WGU_4-5RaxU",
    "artist": "Blondie",
    "title": "Heart Of Glass",
    "year": 1979,
    "dur": 222,
    "views": 687010885,
    "pop": "Mainstream"
   },
   {
    "id": "O_WLw_0DFQQ",
    "artist": "Blondie",
    "title": "Atomic",
    "year": 1980,
    "dur": 255,
    "views": 41456158,
    "pop": "Mainstream"
   },
   {
    "id": "6ZAWNgEbdqA",
    "artist": "Blondie",
    "title": "Maria",
    "year": 1999,
    "dur": 248,
    "views": 19220077,
    "pop": "Mainstream"
   },
   {
    "id": "OydK91JjFOw",
    "artist": "FKA twigs",
    "title": "Papi Pacify",
    "year": 2013,
    "director": "FKA twigs & Tom Beard",
    "dur": 302,
    "views": 12620331,
    "pop": "Mainstream"
   },
   {
    "id": "3yDP9MKVhZc",
    "artist": "FKA twigs",
    "title": "Two Weeks",
    "year": 2014,
    "dur": 255,
    "views": 40222456,
    "pop": "Mainstream"
   },
   {
    "id": "YkLjqFpBh84",
    "artist": "FKA twigs",
    "title": "cellophane",
    "year": 2019,
    "dur": 261,
    "views": 23323963,
    "pop": "Mainstream"
   },
   {
    "id": "KnGSVIZGkQo",
    "artist": "FKA twigs",
    "title": "Eusexua",
    "year": 2024,
    "director": "Jordan Hemingway",
    "dur": 477,
    "views": 7755896,
    "pop": "Indie"
   },
   {
    "id": "QnXjISlKLuE",
    "artist": "Fiona Apple",
    "title": "Shadowboxer",
    "year": 1996,
    "dur": 326,
    "views": 12860985,
    "pop": "Mainstream"
   },
   {
    "id": "FFOzayDpWoI",
    "artist": "Fiona Apple",
    "title": "Criminal",
    "year": 1997,
    "dur": 264,
    "views": 55463640,
    "pop": "Mainstream"
   },
   {
    "id": "CmlnO1EwCT4",
    "artist": "Fiona Apple",
    "title": "Across the Universe",
    "year": 1998,
    "dur": 257,
    "views": 8929166,
    "pop": "Indie"
   },
   {
    "id": "BK30r_SIZ-g",
    "artist": "Fiona Apple",
    "title": "Paper Bag",
    "year": 2000,
    "dur": 220,
    "views": 16944572,
    "pop": "Mainstream"
   },
   {
    "id": "Tv9YoYCKNoE",
    "artist": "Grimes",
    "title": "Flesh without Blood / Life in the Vivid Dream",
    "year": 2015,
    "director": "Grimes",
    "dur": 412,
    "views": 33326674,
    "pop": "Mainstream"
   },
   {
    "id": "c2EJMd7ZN7w",
    "artist": "Grimes",
    "title": "Kill V. Maim",
    "year": 2016,
    "dur": 278,
    "views": 30487918,
    "pop": "Mainstream"
   },
   {
    "id": "eTLTXDHrgtw",
    "artist": "Grimes",
    "title": "Venus Fly (feat. Janelle Monáe)",
    "year": 2017,
    "director": "Grimes",
    "dur": 445,
    "views": 15183068,
    "pop": "Mainstream"
   },
   {
    "id": "Gj5L9SYhoSE",
    "artist": "MARINA",
    "title": "Primadonna",
    "year": 2012,
    "dur": 239,
    "views": 151712209,
    "pop": "Mainstream"
   },
   {
    "id": "vKNcuTWzTVw",
    "artist": "MARINA",
    "title": "How to Be a Heartbreaker",
    "year": 2012,
    "dur": 236,
    "views": 91306894,
    "pop": "Mainstream"
   },
   {
    "id": "F1JTlnHGa90",
    "artist": "MARINA",
    "title": "Venus Fly Trap",
    "year": 2021,
    "dur": 182,
    "views": 8957719,
    "pop": "Indie"
   },
   {
    "id": "QzdefT9nNOM",
    "artist": "Peaches",
    "title": "Boys Wanna Be Her",
    "year": 2006,
    "dur": 235,
    "views": 787359,
    "pop": "Underground"
   },
   {
    "id": "X2hvkiuxRAE",
    "artist": "Peaches",
    "title": "Talk to Me",
    "year": 2009,
    "dur": 205,
    "views": 5028507,
    "pop": "Indie"
   },
   {
    "id": "smKf_cQCdeo",
    "artist": "Robyn",
    "title": "With Every Heartbeat (with Kleerup)",
    "year": 2007,
    "dur": 173,
    "views": 2925929,
    "pop": "Indie"
   },
   {
    "id": "-3a2qoyONVA",
    "artist": "Robyn",
    "title": "Hang With Me",
    "year": 2010,
    "dur": 224,
    "views": 8034861,
    "pop": "Indie"
   },
   {
    "id": "_OfzbVDXC-Q",
    "artist": "Robyn",
    "title": "Call Your Girlfriend",
    "year": 2011,
    "dur": 181,
    "views": 155974,
    "pop": "Underground"
   },
   {
    "id": "j0iZaiu_7jA",
    "artist": "Rochelle Jordan",
    "title": "LOVE U GOOD",
    "year": 2021,
    "dur": 234,
    "views": 121303,
    "pop": "Underground"
   },
   {
    "id": "Z3mBlxQfGjs",
    "artist": "Rochelle Jordan",
    "title": "TTW (Dance With Me)",
    "year": 2025,
    "director": "KLSH",
    "dur": 242,
    "views": 23277,
    "pop": "Dungeon"
   },
   {
    "id": "p_4coiRG_BI",
    "artist": "ROSALÍA",
    "title": "Pienso en tu mirá",
    "year": 2018,
    "director": "CANADA",
    "dur": 245,
    "views": 110256335,
    "pop": "Mainstream"
   },
   {
    "id": "mUBMPaj0L3o",
    "artist": "ROSALÍA",
    "title": "Di mi nombre",
    "year": 2018,
    "dur": 181,
    "views": 110801814,
    "pop": "Mainstream"
   },
   {
    "id": "6o7bCAZSxsg",
    "artist": "ROSALÍA",
    "title": "SAOKO",
    "year": 2022,
    "dur": 141,
    "views": 95207833,
    "pop": "Mainstream"
   },
   {
    "id": "htQBS2Ikz6c",
    "artist": "ROSALÍA",
    "title": "Berghain (feat. Björk & Yves Tumor)",
    "year": 2025,
    "dur": 207,
    "views": 47804210,
    "pop": "Mainstream"
   },
   {
    "id": "qj1BNgz5Muk",
    "artist": "Róisín Murphy",
    "title": "Let Me Know",
    "year": 2007,
    "dur": 239,
    "views": 2281631,
    "pop": "Indie"
   },
   {
    "id": "_Khh8NB-qBo",
    "artist": "Róisín Murphy",
    "title": "Murphy's Law",
    "year": 2020,
    "dur": 480,
    "views": 1798582,
    "pop": "Indie"
   },
   {
    "id": "gwS9BIqbffU",
    "artist": "Stevie Nicks",
    "title": "Stand Back",
    "year": 1983,
    "dur": 272,
    "views": 31820895,
    "pop": "Mainstream"
   },
   {
    "id": "UQl62w71Ets",
    "artist": "Stevie Nicks",
    "title": "Talk To Me",
    "year": 1985,
    "dur": 260,
    "views": 20775649,
    "pop": "Mainstream"
   },
   {
    "id": "HSYr0etDzRM",
    "artist": "Tori Amos",
    "title": "Silent All These Years",
    "year": 1992,
    "dur": 257,
    "views": 4385536,
    "pop": "Indie"
   },
   {
    "id": "9ipCKIxdHTs",
    "artist": "Tori Amos",
    "title": "Crucify",
    "year": 1992,
    "dur": 270,
    "views": 8423058,
    "pop": "Indie"
   },
   {
    "id": "_PDlGUdDF8Y",
    "artist": "Tori Amos",
    "title": "Winter",
    "year": 1992,
    "dur": 279,
    "views": 5741608,
    "pop": "Indie"
   },
   {
    "id": "weWtRqoSUOI",
    "artist": "Tori Amos",
    "title": "Caught a Lite Sneeze",
    "year": 1996,
    "dur": 267,
    "views": 2852364,
    "pop": "Indie"
   },
   {
    "id": "pwnefUaKCbc",
    "artist": "Janelle Monáe",
    "title": "Tightrope (feat. Big Boi)",
    "year": 2010,
    "dur": 312,
    "views": 31439272,
    "pop": "Mainstream"
   },
   {
    "id": "lqmORiHNtN4",
    "artist": "Janelle Monáe",
    "title": "Cold War",
    "year": 2010,
    "dur": 224,
    "views": 8652545,
    "pop": "Indie"
   },
   {
    "id": "tEddixS-UoU",
    "artist": "Janelle Monáe",
    "title": "Q.U.E.E.N. (feat. Erykah Badu)",
    "year": 2013,
    "director": "Alan Ferguson",
    "dur": 364,
    "views": 29172001,
    "pop": "Mainstream"
   },
   {
    "id": "LPFgBCUBMYk",
    "artist": "Janelle Monáe",
    "title": "Electric Lady",
    "year": 2013,
    "director": "Alan Ferguson",
    "dur": 372,
    "views": 9774798,
    "pop": "Indie"
   },
   {
    "id": "tGRzz0oqgUE",
    "artist": "Janelle Monáe",
    "title": "Make Me Feel",
    "year": 2018,
    "director": "Alan Ferguson",
    "dur": 231,
    "views": 37815556,
    "pop": "Mainstream"
   },
   {
    "id": "mTjQq5rMlEY",
    "artist": "Janelle Monáe",
    "title": "Django Jane",
    "year": 2018,
    "dur": 196,
    "views": 10635977,
    "pop": "Mainstream"
   },
   {
    "id": "PaYvlVR_BEc",
    "artist": "Janelle Monáe",
    "title": "PYNK",
    "year": 2018,
    "dur": 269,
    "views": 16668710,
    "pop": "Mainstream"
   },
   {
    "id": "uovntV3ZMDc",
    "artist": "Janelle Monáe",
    "title": "I Like That",
    "year": 2018,
    "dur": 213,
    "views": 60758713,
    "pop": "Mainstream"
   },
   {
    "id": "Y7S6wLP_vsY",
    "artist": "Janelle Monáe",
    "title": "Lipstick Lover",
    "year": 2023,
    "director": "Janelle Monáe",
    "dur": 206,
    "views": 27609470,
    "pop": "Mainstream"
   },
   {
    "id": "hfwRjf675Ak",
    "artist": "Janelle Monáe",
    "title": "Water Slide",
    "year": 2023,
    "director": "Janelle Monáe",
    "dur": 166,
    "views": 5680890,
    "pop": "Indie"
   },
   {
    "id": "wZz5nBc2_Bw",
    "artist": "Peaches",
    "title": "Lovertits",
    "year": 2000,
    "dur": 220,
    "views": 210753,
    "pop": "Underground"
   },
   {
    "id": "-rnJAe3zuzQ",
    "artist": "Peaches",
    "title": "Close Up (feat. Kim Gordon)",
    "year": 2015,
    "dur": 211,
    "views": 634306,
    "pop": "Underground"
   },
   {
    "id": "Yh_57nQFSEg",
    "artist": "Peaches",
    "title": "Dick in the Air (feat. Margaret Cho)",
    "year": 2015,
    "dur": 207,
    "views": 1025326,
    "pop": "Indie"
   },
   {
    "id": "QlwlDB5swdQ",
    "artist": "Peaches",
    "title": "Vaginoplasty (feat. Simonne Jones)",
    "year": 2015,
    "dur": 278,
    "views": 1738041,
    "pop": "Indie"
   },
   {
    "id": "u3d6kwRgrU4",
    "artist": "Peaches",
    "title": "Dumb Fuck",
    "year": 2015,
    "dur": 262,
    "views": 419363,
    "pop": "Underground"
   },
   {
    "id": "3Vzq9Npz_7s",
    "artist": "Peaches",
    "title": "Fuck Your Face (Face Off Edition)",
    "year": 2025,
    "dur": 170,
    "views": 39946,
    "pop": "Dungeon"
   },
   {
    "id": "4z1hbMzt2hQ",
    "artist": "Peaches",
    "title": "No Lube So Rude",
    "year": 2026,
    "director": "Matt Lambert",
    "dur": 286,
    "views": 573039,
    "pop": "Underground"
   },
   {
    "id": "j3sfuidNVto",
    "artist": "Peaches",
    "title": "You're Alright",
    "year": 2026,
    "director": "Agniia Galdanova",
    "dur": 265,
    "views": 135387,
    "pop": "Underground"
   },
   {
    "id": "uciW--bjXg8",
    "artist": "Angelyne",
    "title": "Kiss Me L.A.",
    "year": 1982,
    "type": "Live performance",
    "dur": 146,
    "views": 5868,
    "pop": "Dungeon"
   },
   {
    "id": "IO8J11BYSiI",
    "artist": "Angelyne",
    "title": "Bimbo Baby",
    "year": 2025,
    "dur": 135,
    "views": 449,
    "pop": "Dungeon"
   },
   {
    "id": "kRZFoXdx5A4",
    "artist": "Angelyne",
    "title": "Lucky California State",
    "year": 2025,
    "dur": 207,
    "views": 108,
    "pop": "Dungeon"
   },
   {
    "id": "lBv05anP0pU",
    "artist": "Angelyne",
    "title": "Too Much to Touch",
    "year": 2025,
    "dur": 229,
    "views": 462,
    "pop": "Dungeon"
   },
   {
    "id": "B6BbTfGy_rc",
    "artist": "Natanya",
    "title": "FANTASISE",
    "year": 2026,
    "director": "Tally Francis",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "B6BbTfGy_rc",
    "artist": "Natanya",
    "title": "FANTASISE",
    "year": 2026,
    "director": "Tally Francis",
    "dur": 231,
    "views": 74137,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "KY05ZtXODNY",
    "artist": "Natanya",
    "title": "FREAKSHOW",
    "year": 2026,
    "director": "Tally Francis",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "KY05ZtXODNY",
    "artist": "Natanya",
    "title": "FREAKSHOW",
    "year": 2026,
    "director": "Tally Francis",
    "dur": 214,
    "views": 108223,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "CpNypwe69TE",
    "artist": "Natanya",
    "title": "PLAY WITH A KISS!",
    "year": 2026,
    "director": "Tally Francis",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "CpNypwe69TE",
    "artist": "Natanya",
    "title": "PLAY WITH A KISS!",
    "year": 2026,
    "director": "Tally Francis",
    "dur": 274,
    "views": 98463,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "wTbUCZknPkg",
    "artist": "Natanya",
    "title": "CANDYLAND!",
    "year": 2026,
    "director": "Tally Francis",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "wTbUCZknPkg",
    "artist": "Natanya",
    "title": "CANDYLAND!",
    "year": 2026,
    "director": "Tally Francis",
    "dur": 228,
    "views": 204286,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "ULKU0_OAAF0",
    "artist": "Natanya",
    "title": "Jezebel",
    "year": 2025,
    "director": "Tally Francis",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "ULKU0_OAAF0",
    "artist": "Natanya",
    "title": "Jezebel",
    "year": 2025,
    "director": "Tally Francis",
    "dur": 202,
    "views": 186039,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "OnzPKc8Laig",
    "artist": "Natanya",
    "title": "Say The Word",
    "year": 2025,
    "director": "Claryn Chong",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "OnzPKc8Laig",
    "artist": "Natanya",
    "title": "Say The Word",
    "year": 2025,
    "director": "Claryn Chong",
    "dur": 159,
    "views": 86187,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "A8LBQF0B0js",
    "artist": "Natanya",
    "title": "Guitar",
    "year": 2025,
    "director": "Tally Francis",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "A8LBQF0B0js",
    "artist": "Natanya",
    "title": "Guitar",
    "year": 2025,
    "director": "Tally Francis",
    "dur": 180,
    "views": 179780,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "bQHf85YBhws",
    "artist": "Natanya",
    "title": "Dangerous",
    "year": 2025,
    "director": "Tally Francis",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "bQHf85YBhws",
    "artist": "Natanya",
    "title": "Dangerous",
    "year": 2025,
    "director": "Tally Francis",
    "dur": 176,
    "views": 98114,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "4O7EKrtlNww",
    "artist": "Natanya",
    "title": "Daydream",
    "year": 2025,
    "director": "Claryn Chong",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "4O7EKrtlNww",
    "artist": "Natanya",
    "title": "Daydream",
    "year": 2025,
    "director": "Claryn Chong",
    "dur": 142,
    "views": 98563,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "lLCXuSfXgow",
    "artist": "Natanya",
    "title": "boombox",
    "year": 2024,
    "director": "Claryn Chong",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "lLCXuSfXgow",
    "artist": "Natanya",
    "title": "boombox",
    "year": 2024,
    "director": "Claryn Chong",
    "dur": 210,
    "views": 42880,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "r1JfQ_rthvI",
    "artist": "Allie X",
    "title": "All the Rage",
    "year": 2016,
    "dur": 191,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "M-R4BMBJCKw",
    "artist": "Allie X",
    "title": "Regulars",
    "year": 2019,
    "dur": 224,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "19aPQJ2HYc8",
    "artist": "Allie X",
    "title": "Black Eye",
    "year": 2023,
    "dur": 273,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "qBENrOIv5t8",
    "artist": "Allie X",
    "title": "Sanctuary",
    "year": 2016,
    "dur": 252,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "yndYl6c5_zY",
    "artist": "Allie X",
    "title": "Fresh Laundry",
    "year": 2019,
    "dur": 232,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "DDo967cxYA0",
    "artist": "Empress Of",
    "title": "Wild Storm",
    "year": 2026,
    "dur": 167,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "ZDGJXX6idP0",
    "artist": "Empress Of",
    "title": "Blasting Through the Speakers",
    "year": 2025,
    "dur": 197,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "GUlHwoPSHPo",
    "artist": "Empress Of",
    "title": "Save Me",
    "year": 2022,
    "dur": 226,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "D4dtT-Pvrkk",
    "artist": "Empress Of",
    "title": "When I'm With Him",
    "year": 2018,
    "dur": 195,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "vxN5kbsWhWo",
    "artist": "Empress Of",
    "title": "Icon",
    "year": 2015,
    "dur": 220,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "z99LpHPVUGU",
    "artist": "Erika de Casier",
    "title": "Whispers (with Eurohead)",
    "year": 2026,
    "dur": 225,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "6vwhsZ4I1X4",
    "artist": "Erika de Casier",
    "title": "Ex-Girlfriend (feat. Shygirl)",
    "year": 2024,
    "dur": 217,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "xHnqo1t0zV0",
    "artist": "Erika de Casier",
    "title": "Polite",
    "year": 2021,
    "dur": 204,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "dJcYFziwNac",
    "artist": "Erika de Casier",
    "title": "Someone to Chill With",
    "year": 2021,
    "dur": 203,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "F8Lr_Ra8fqI",
    "artist": "Erika de Casier",
    "title": "Little Bit",
    "year": 2019,
    "dur": 286,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "e8EwHTqeQKU",
    "artist": "Sevdaliza",
    "title": "Messiah",
    "year": 2025,
    "dur": 210,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "qVqFuokjRMc",
    "artist": "Sevdaliza",
    "title": "Alibi (feat. Pabllo Vittar & Yseult)",
    "year": 2024,
    "dur": 193,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "DpA5UA8d3hI",
    "artist": "Sevdaliza",
    "title": "Everything Is Everything",
    "year": 2022,
    "dur": 215,
    "from": "2026-12-08T03:38:00Z",
    "until": "2026-12-08T14:21:00Z"
   },
   {
    "id": "JAe2faaZ3sY",
    "artist": "Magdalena Bay",
    "title": "Second Sleep",
    "year": 2025,
    "dur": 298,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "bd1i6CYVE6c",
    "artist": "Magdalena Bay",
    "title": "That's My Floor",
    "year": 2024,
    "dur": 224,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "DfcWOPpmw14",
    "artist": "Magdalena Bay",
    "title": "Image",
    "year": 2024,
    "dur": 220,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "_8gfVTnbBi8",
    "artist": "Magdalena Bay",
    "title": "Death & Romance",
    "year": 2024,
    "dur": 480,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "ekxNdBZizNQ",
    "artist": "Magdalena Bay",
    "title": "Top Dog",
    "year": 2023,
    "dur": 139,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "TO2c06p6m5w",
    "artist": "Rina Sawayama",
    "title": "XS",
    "year": 2020,
    "dur": 219,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "hP7ttJ4UAFc",
    "artist": "Rina Sawayama",
    "title": "Frankenstein",
    "year": 2022,
    "dur": 206,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "LbB1Qtq3FHY",
    "artist": "Rina Sawayama",
    "title": "Hurricanes",
    "year": 2022,
    "dur": 236,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "XojM2D3F-Dc",
    "artist": "Rina Sawayama",
    "title": "STFU!",
    "year": 2019,
    "dur": 380,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "uv5i5yg-zNc",
    "artist": "Rina Sawayama",
    "title": "Comme Des Garçons (Like the Boys)",
    "year": 2020,
    "dur": 183,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "nIxjvYOTMPY",
    "artist": "Lolo Zouaï",
    "title": "Holding On",
    "year": 2026,
    "dur": 205,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "qPNMijPVGaQ",
    "artist": "Lolo Zouaï",
    "title": "VHS",
    "year": 2023,
    "dur": 205,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "j_vrDBjAQbw",
    "artist": "Lolo Zouaï",
    "title": "Crazy Sexy Dream Girl",
    "year": 2022,
    "dur": 150,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "0QXftpulPF4",
    "artist": "Lolo Zouaï",
    "title": "Ride",
    "year": 2019,
    "dur": 190,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "nZG5SOkvIEM",
    "artist": "Lolo Zouaï",
    "title": "High Highs to Low Lows",
    "year": 2017,
    "dur": 264,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "_1bd5LGP6TY",
    "artist": "Smerz",
    "title": "Feisty",
    "year": 2025,
    "dur": 171,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "b8KeFqjKB8c",
    "artist": "Smerz",
    "title": "Believer",
    "year": 2021,
    "dur": 253,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "bICuMf3UCzA",
    "artist": "Smerz",
    "title": "No harm",
    "year": 2017,
    "dur": 229,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "IxIikDbSUtY",
    "artist": "Smerz",
    "title": "You got time and I got money (live at Outline Festival)",
    "year": 2025,
    "type": "Live performance",
    "dur": 375,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "x_atlUT9TBI",
    "artist": "Hannah Diamond",
    "title": "Perfect Picture",
    "year": 2023,
    "dur": 175,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Qaekt5O-rXw",
    "artist": "Hannah Diamond",
    "title": "Invisible",
    "year": 2019,
    "dur": 216,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "x47E39N4h8U",
    "artist": "Hannah Diamond",
    "title": "Love Goes On",
    "year": 2019,
    "dur": 281,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "mKztreA6e7Y",
    "artist": "Hannah Diamond",
    "title": "Hi",
    "year": 2015,
    "dur": 211,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "w-uJZUjuLmA",
    "artist": "Jessy Lanza",
    "title": "Over and Over",
    "year": 2020,
    "dur": 280,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "QxrXD4Fz0hc",
    "artist": "Jessy Lanza",
    "title": "I Talk BB",
    "year": 2017,
    "dur": 248,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "kaNZbUENKjk",
    "artist": "Jessy Lanza",
    "title": "Oh No",
    "year": 2016,
    "dur": 282,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "UpLbvSB8GkY",
    "artist": "Jessy Lanza",
    "title": "Live on KEXP (full performance)",
    "year": 2022,
    "type": "Live performance",
    "dur": 1339,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "afhy9n3e-uQ",
    "artist": "Tiffany Day",
    "title": "Everything I've Ever Wanted",
    "dur": 316,
    "views": 907145,
    "from": "2026-12-08T17:16:00Z"
   },
   {
    "id": "TbJE-KVZvTA",
    "artist": "Charli xcx",
    "title": "Forever",
    "dur": 242,
    "views": 6575764,
    "from": "2026-12-08T17:16:00Z"
   }
  ]
 },
 {
  "id": "feedback",
  "name": "Feedback",
  "tagline": "Gritty, noisy, heavy, dreamy",
  "curator": "",
  "theme": {
   "bg": "#120f0c",
   "ink": "#f3efe6",
   "logo": "stencil",
   "accent": "#ff6a1f",
   "bgFade": 0.35,
   "bgImage": "bg/feedback.gif"
  },
  "videos": [
   {
    "id": "6dBt3mJtgJc",
    "artist": "Joy Division",
    "title": "Transmission",
    "year": 1979,
    "dur": 192,
    "views": 39478539,
    "pop": "Mainstream"
   },
   {
    "id": "WPpDyIJdasg",
    "artist": "Deftones",
    "title": "Change (In the House of Flies)",
    "year": 2000,
    "dur": 237,
    "views": 100420600,
    "pop": "Mainstream"
   },
   {
    "id": "ImKY6TZEyrI",
    "artist": "Mazzy Star",
    "title": "Fade Into You",
    "year": 1993,
    "director": "Kevin Kerslake",
    "dur": 261,
    "views": 129918440,
    "pop": "Mainstream"
   },
   {
    "id": "GpBFOJ3R0M4",
    "artist": "Garbage",
    "title": "Only Happy When It Rains",
    "year": 1995,
    "director": "Samuel Bayer",
    "dur": 242,
    "views": 41752383,
    "pop": "Mainstream"
   },
   {
    "id": "xD5No_JRrZw",
    "artist": "Type O Negative",
    "title": "Love You To Death",
    "dur": 290,
    "views": 25289580,
    "pop": "Mainstream"
   },
   {
    "id": "1gxZIL4zpIQ",
    "artist": "Deftones",
    "title": "Back To School (Mini Maggit)",
    "dur": 258,
    "views": 7622770,
    "pop": "Indie"
   },
   {
    "id": "tZ7_ufLazwM",
    "artist": "Curve",
    "title": "Horror Head",
    "dur": 231,
    "views": 1108341,
    "pop": "Indie"
   },
   {
    "id": "IZ3i80B0qKg",
    "artist": "Kim Gordon",
    "title": "BYE BYE",
    "dur": 276,
    "views": 860111,
    "pop": "Underground"
   },
   {
    "id": "O_IIAYZL1R4",
    "artist": "Deftones",
    "title": "Digital Bath",
    "dur": 253,
    "views": 21523261,
    "pop": "Mainstream"
   },
   {
    "id": "2eBZqmL8ehg",
    "artist": "Sneaker Pimps",
    "title": "6 Underground",
    "dur": 236,
    "views": 16151748,
    "pop": "Mainstream"
   },
   {
    "id": "aW2PcOyAWwM",
    "artist": "Cat Power",
    "title": "Cross Bones Style",
    "dur": 208,
    "views": 1735405,
    "pop": "Indie"
   },
   {
    "id": "tSRYvYN1ayw",
    "artist": "Lamb",
    "title": "Gorecki",
    "dur": 227,
    "views": 2073960,
    "pop": "Indie"
   },
   {
    "id": "7EgB__YratE",
    "artist": "The Jesus and Mary Chain",
    "title": "Just Like Honey",
    "dur": 182,
    "views": 13182594,
    "pop": "Mainstream"
   },
   {
    "id": "9ygsixNsPSc",
    "artist": "Ministry",
    "title": "N.W.O.",
    "dur": 330,
    "views": 6229123,
    "pop": "Indie"
   },
   {
    "id": "1HasXw1gyqw",
    "artist": "Sepultura",
    "title": "Roots Bloody Roots",
    "dur": 248,
    "views": 4333817,
    "pop": "Indie"
   },
   {
    "id": "9r7X3f2gFz4",
    "artist": "Talking Heads",
    "title": "Girlfriend Is Better",
    "dur": 312,
    "views": 5013387,
    "pop": "Indie"
   },
   {
    "id": "2Chgc6vwmuo",
    "artist": "Ministry",
    "title": "Stigmata",
    "dur": 543,
    "views": 117230,
    "pop": "Underground"
   },
   {
    "id": "4D2qcbu26gs",
    "artist": "The Stone Roses",
    "title": "I Wanna Be Adored",
    "dur": 274,
    "views": 72915327,
    "pop": "Mainstream"
   },
   {
    "id": "iWIADZKU9dw",
    "artist": "Flyleaf",
    "title": "I'm So Sick",
    "dur": 175,
    "views": 57285548,
    "pop": "Mainstream"
   },
   {
    "id": "WZWFcjNCHAw",
    "artist": "Helena Baz",
    "title": "The Floor",
    "dur": 240,
    "views": 201,
    "pop": "Dungeon"
   },
   {
    "id": "gU7tX5YJghc",
    "artist": "My Bloody Valentine",
    "title": "Soon",
    "year": 1990,
    "director": "Angus Cameron",
    "dur": 208,
    "views": 485670,
    "pop": "Underground"
   },
   {
    "id": "SDTSUwIZdMk",
    "artist": "Sonic Youth",
    "title": "Kool Thing",
    "year": 1990,
    "dur": 248,
    "views": 10598162,
    "pop": "Mainstream"
   },
   {
    "id": "lbq4G1TjKYg",
    "artist": "PJ Harvey",
    "title": "Down by the Water",
    "year": 1995,
    "dur": 190,
    "views": 14633330,
    "pop": "Mainstream"
   },
   {
    "id": "tPgf_btTFlc",
    "artist": "Pixies",
    "title": "Here Comes Your Man",
    "year": 1989,
    "dur": 199,
    "views": 39736026,
    "pop": "Mainstream"
   },
   {
    "id": "O3dWBLoU--E",
    "artist": "Hole",
    "title": "Celebrity Skin",
    "year": 1998,
    "dur": 164,
    "views": 45487690,
    "pop": "Mainstream"
   },
   {
    "id": "4aeETEoNfOg",
    "artist": "The Smashing Pumpkins",
    "title": "'1979",
    "year": 1996,
    "director": "Jonathan Dayton & Valerie Faris",
    "dur": 261,
    "views": 304261912,
    "pop": "Mainstream"
   },
   {
    "id": "6KnYw4EwYGc",
    "artist": "Cocteau Twins",
    "title": "Heaven or Las Vegas",
    "year": 1990,
    "dur": 231,
    "views": 9873560,
    "pop": "Indie"
   },
   {
    "id": "oIFLtNYI3Ls",
    "artist": "Radiohead",
    "title": "Just",
    "year": 1995,
    "director": "Jamie Thraves",
    "dur": 245,
    "views": 27438607,
    "pop": "Mainstream"
   },
   {
    "id": "fxvkI9MTQw4",
    "artist": "The Breeders",
    "title": "Cannonball",
    "year": 1993,
    "dur": 224,
    "views": 27544219,
    "pop": "Mainstream"
   },
   {
    "id": "MQSnDo5jPMM",
    "artist": "Bikini Kill",
    "title": "Rebel Girl (live 1994)",
    "year": 1994,
    "type": "Live performance",
    "dur": 325,
    "views": 45576,
    "pop": "Dungeon"
   },
   {
    "id": "xM-FpzLASA4",
    "artist": "Fontaines D.C.",
    "title": "Boys in the Better Land (Reading 2022)",
    "year": 2022,
    "type": "Live performance",
    "dur": 359,
    "views": 1064478,
    "pop": "Indie"
   },
   {
    "id": "z71df68qLp0",
    "artist": "Wolf Alice",
    "title": "Moaning Lisa Smile",
    "year": 2015,
    "dur": 169,
    "views": 7414988,
    "pop": "Indie"
   },
   {
    "id": "xTgKRCXybSM",
    "artist": "A Perfect Circle",
    "title": "Judith",
    "year": 2000,
    "director": "David Fincher",
    "dur": 246,
    "views": 82110070,
    "pop": "Mainstream"
   },
   {
    "id": "u9MAg9E5K3w",
    "artist": "A Perfect Circle",
    "title": "3 Libras",
    "year": 2000,
    "dur": 219,
    "views": 28960632,
    "pop": "Mainstream"
   },
   {
    "id": "KUiFBp6cCV8",
    "artist": "A Perfect Circle",
    "title": "Thinking of You",
    "year": 2001,
    "dur": 278,
    "views": 2821828,
    "pop": "Indie"
   },
   {
    "id": "s-GsLh6dazI",
    "artist": "A Perfect Circle",
    "title": "Weak and Powerless",
    "year": 2003,
    "dur": 197,
    "views": 25702469,
    "pop": "Mainstream"
   },
   {
    "id": "KO3l733WRN0",
    "artist": "A Perfect Circle",
    "title": "The Outsider (Director's Cut)",
    "year": 2004,
    "dur": 248,
    "views": 11897247,
    "pop": "Mainstream"
   },
   {
    "id": "_7IZxXMc_cc",
    "artist": "A Perfect Circle",
    "title": "Imagine",
    "year": 2004,
    "type": "Visualizer",
    "dur": 288,
    "views": 2733709,
    "pop": "Indie"
   },
   {
    "id": "vFw9fHN6Bhc",
    "artist": "A Perfect Circle",
    "title": "Passive",
    "year": 2004,
    "dur": 255,
    "views": 11514750,
    "pop": "Mainstream"
   },
   {
    "id": "SDvfbvuJtS8",
    "artist": "A Perfect Circle",
    "title": "The Doomed",
    "year": 2017,
    "dur": 282,
    "views": 12064969,
    "pop": "Mainstream"
   },
   {
    "id": "BIsH686xWl0",
    "artist": "A Perfect Circle",
    "title": "Disillusioned",
    "year": 2018,
    "dur": 367,
    "views": 8663216,
    "pop": "Indie"
   },
   {
    "id": "-aOyAvbj2Fg",
    "artist": "A Perfect Circle",
    "title": "TalkTalk",
    "year": 2018,
    "dur": 256,
    "views": 10857863,
    "pop": "Mainstream"
   },
   {
    "id": "UkHSmDxX1t4",
    "artist": "A Perfect Circle",
    "title": "So Long, and Thanks for All the Fish",
    "year": 2018,
    "director": "Kyle Cogan",
    "dur": 301,
    "views": 4055933,
    "pop": "Indie"
   },
   {
    "id": "Q8C7Ke-62ok",
    "artist": "Sonic Youth",
    "title": "Teen Age Riot",
    "year": 1988,
    "director": "Sonic Youth",
    "dur": 256,
    "views": 296635,
    "pop": "Underground"
   },
   {
    "id": "7XdYnh729IQ",
    "artist": "Sonic Youth",
    "title": "Dirty Boots",
    "year": 1990,
    "director": "Tamra Davis",
    "dur": 306,
    "views": 7637881,
    "pop": "Indie"
   },
   {
    "id": "3-jp4hk7VIU",
    "artist": "Sonic Youth",
    "title": "Mildred Pierce",
    "year": 1990,
    "director": "Dave Markey",
    "dur": 128,
    "views": 3733781,
    "pop": "Indie"
   },
   {
    "id": "N3gN9Up6hmc",
    "artist": "Sonic Youth",
    "title": "100%",
    "year": 1992,
    "director": "Spike Jonze & Tamra Davis",
    "dur": 154,
    "views": 10191575,
    "pop": "Mainstream"
   },
   {
    "id": "WS5-uNL9h_Q",
    "artist": "Sonic Youth",
    "title": "Drunken Butterfly",
    "year": 1992,
    "dur": 182,
    "views": 364280,
    "pop": "Underground"
   },
   {
    "id": "Y21VecIIdBI",
    "artist": "Sonic Youth",
    "title": "Superstar",
    "year": 1994,
    "director": "Dave Markey",
    "dur": 248,
    "views": 14122292,
    "pop": "Mainstream"
   },
   {
    "id": "2CXD8PK6Djc",
    "artist": "Sonic Youth",
    "title": "Sunday",
    "year": 1998,
    "director": "Harmony Korine",
    "dur": 240,
    "views": 9928013,
    "pop": "Indie"
   },
   {
    "id": "rP3ovD8ZSS4",
    "artist": "Sonic Youth",
    "title": "Incinerate",
    "year": 2006,
    "dur": 293,
    "views": 13400122,
    "pop": "Mainstream"
   },
   {
    "id": "y2Gf0MmRz9g",
    "artist": "Sonic Youth",
    "title": "Death Valley '69 (with Lydia Lunch)",
    "year": 1985,
    "director": "Richard Kern & Judith Barry",
    "dur": 321,
    "views": 381701,
    "pop": "Underground"
   },
   {
    "id": "Y8MFqJ22kSs",
    "artist": "Sonic Youth",
    "title": "Disappearer",
    "year": 1990,
    "director": "Tony Oursler",
    "dur": 250,
    "views": 1018534,
    "pop": "Indie"
   },
   {
    "id": "reSOp1domrU",
    "artist": "Sonic Youth",
    "title": "Tunic (Song for Karen)",
    "year": 1990,
    "director": "Tony Oursler",
    "dur": 384,
    "views": 2277275,
    "pop": "Indie"
   },
   {
    "id": "eWzIlCJAw-o",
    "artist": "Sonic Youth",
    "title": "Youth Against Fascism",
    "year": 1992,
    "director": "Nick Egan",
    "dur": 219,
    "views": 1349716,
    "pop": "Indie"
   },
   {
    "id": "RIIEbrMXs20",
    "artist": "Sonic Youth",
    "title": "Sugar Kane",
    "year": 1992,
    "director": "Nick Egan",
    "dur": 301,
    "views": 3949811,
    "pop": "Indie"
   },
   {
    "id": "8JGBNkLM9_8",
    "artist": "Sonic Youth",
    "title": "Bull in the Heather",
    "year": 1994,
    "director": "Tamra Davis",
    "dur": 182,
    "views": 19810931,
    "pop": "Mainstream"
   },
   {
    "id": "fJWJcSTPNpM",
    "artist": "Sonic Youth",
    "title": "Little Trouble Girl",
    "year": 1995,
    "director": "Mark Romanek",
    "dur": 265,
    "views": 1698150,
    "pop": "Indie"
   },
   {
    "id": "dPgkeQkjD8w",
    "artist": "Ike Yard",
    "title": "Night After Night",
    "year": 1982,
    "type": "Visualizer",
    "dur": 210,
    "views": 8316,
    "pop": "Dungeon"
   },
   {
    "id": "2CL5qx22bOg",
    "artist": "Ike Yard",
    "title": "M. Kurtz",
    "year": 1982,
    "type": "Visualizer",
    "dur": 338,
    "views": 9953,
    "pop": "Dungeon"
   },
   {
    "id": "qxw3LY0QCA0",
    "artist": "Ike Yard",
    "title": "NCR",
    "year": 1982,
    "type": "Visualizer",
    "dur": 313,
    "views": 3086,
    "pop": "Dungeon"
   },
   {
    "id": "NL-BHfLhnFg",
    "artist": "Ike Yard",
    "title": "Loss",
    "year": 1982,
    "type": "Visualizer",
    "dur": 454,
    "views": 8953,
    "pop": "Dungeon"
   },
   {
    "id": "TGqROBZhQuU",
    "artist": "Ike Yard",
    "title": "Kino",
    "year": 1982,
    "type": "Visualizer",
    "dur": 428,
    "views": 7077,
    "pop": "Dungeon"
   },
   {
    "id": "WtLY5kWtr7E",
    "artist": "Ike Yard",
    "title": "War=Strong",
    "year": 1981,
    "type": "Visualizer",
    "dur": 110,
    "views": 14,
    "pop": "Dungeon"
   },
   {
    "id": "dn3j6-yQKWQ",
    "artist": "Nine Inch Nails",
    "title": "The Perfect Drug",
    "year": 1997,
    "director": "Mark Romanek",
    "dur": 251,
    "views": 10740399,
    "pop": "Mainstream"
   },
   {
    "id": "SnMyroAH0rg",
    "artist": "Nine Inch Nails",
    "title": "As Alive As You Need Me to Be",
    "year": 2025,
    "dur": 228,
    "views": 4213852,
    "pop": "Indie"
   },
   {
    "id": "6ODNxy3YOPU",
    "artist": "Sepultura",
    "title": "Refuse/Resist",
    "year": 1993,
    "dur": 200,
    "views": 36867881,
    "pop": "Mainstream"
   },
   {
    "id": "NiwqRSCWw2g",
    "artist": "Sepultura",
    "title": "Ratamahatta",
    "year": 1996,
    "dur": 200,
    "views": 25824082,
    "pop": "Mainstream"
   },
   {
    "id": "c7Z8Ww1EmMk",
    "artist": "Sepultura",
    "title": "Dead Embryonic Cells",
    "year": 1991,
    "dur": 281,
    "views": 22300263,
    "pop": "Mainstream"
   },
   {
    "id": "6BOHpjIZyx0",
    "artist": "Sepultura",
    "title": "Arise",
    "year": 1991,
    "dur": 207,
    "views": 23002156,
    "pop": "Mainstream"
   },
   {
    "id": "0K4J90s1A2M",
    "artist": "Sepultura",
    "title": "Slave New World",
    "year": 1994,
    "dur": 179,
    "views": 15454529,
    "pop": "Mainstream"
   },
   {
    "id": "3mbvWn1EY6g",
    "artist": "Motörhead",
    "title": "Ace of Spades",
    "year": 1980,
    "dur": 165,
    "views": 74534716,
    "pop": "Mainstream"
   },
   {
    "id": "2m3s3ahr9NI",
    "artist": "Motörhead",
    "title": "Iron Fist",
    "year": 1982,
    "dur": 173,
    "views": 1505262,
    "pop": "Indie"
   },
   {
    "id": "LZ5fIKmn1ok",
    "artist": "Motörhead",
    "title": "Killed by Death",
    "year": 1984,
    "dur": 256,
    "views": 10794420,
    "pop": "Mainstream"
   },
   {
    "id": "Wh3t49NsWBA",
    "artist": "Motörhead",
    "title": "Eat the Rich",
    "year": 1987,
    "dur": 292,
    "views": 5689276,
    "pop": "Indie"
   },
   {
    "id": "vFwYJYl5GUQ",
    "artist": "Type O Negative",
    "title": "Black No. 1 (Little Miss Scare-All)",
    "year": 1993,
    "dur": 283,
    "views": 43554041,
    "pop": "Mainstream"
   },
   {
    "id": "3sMALbhJU6M",
    "artist": "Type O Negative",
    "title": "Christian Woman",
    "year": 1993,
    "dur": 270,
    "views": 24403207,
    "pop": "Mainstream"
   },
   {
    "id": "KgkBWZXVLyk",
    "artist": "Type O Negative",
    "title": "My Girlfriend's Girlfriend",
    "year": 1996,
    "dur": 229,
    "views": 19816353,
    "pop": "Mainstream"
   },
   {
    "id": "NJ3aiM8K6D0",
    "artist": "Type O Negative",
    "title": "Everything Dies",
    "year": 1999,
    "dur": 276,
    "views": 11925937,
    "pop": "Mainstream"
   },
   {
    "id": "B1zCN0YhW1s",
    "artist": "Slipknot",
    "title": "Wait and Bleed",
    "year": 1999,
    "dur": 168,
    "views": 178330705,
    "pop": "Mainstream"
   },
   {
    "id": "ZPUZwriSX4M",
    "artist": "Slipknot",
    "title": "Spit It Out",
    "year": 1999,
    "dur": 180,
    "views": 95271919,
    "pop": "Mainstream"
   },
   {
    "id": "6fVE8kSM43I",
    "artist": "Slipknot",
    "title": "Duality",
    "year": 2004,
    "dur": 215,
    "views": 517610357,
    "pop": "Mainstream"
   },
   {
    "id": "qw2LU1yS7aw",
    "artist": "Slipknot",
    "title": "Before I Forget",
    "year": 2004,
    "dur": 244,
    "views": 346853248,
    "pop": "Mainstream"
   },
   {
    "id": "5abamRO41fE",
    "artist": "Slipknot",
    "title": "Psychosocial",
    "year": 2008,
    "dur": 302,
    "views": 684288835,
    "pop": "Mainstream"
   },
   {
    "id": "LXEKuttVRIo",
    "artist": "Slipknot",
    "title": "Snuff",
    "year": 2009,
    "dur": 373,
    "views": 213407901,
    "pop": "Mainstream"
   },
   {
    "id": "WNAAqvsJnwE",
    "artist": "Garbage",
    "title": "Stupid Girl",
    "year": 1996,
    "director": "Samuel Bayer",
    "dur": 267,
    "views": 65143,
    "pop": "Dungeon"
   },
   {
    "id": "ypr18UmxOas",
    "artist": "Garbage",
    "title": "I Think I'm Paranoid",
    "year": 1998,
    "dur": 220,
    "views": 47829713,
    "pop": "Mainstream"
   },
   {
    "id": "BRsPpAWiFiw",
    "artist": "Garbage",
    "title": "Cherry Lips (Go Baby Go!)",
    "year": 2001,
    "director": "Joseph Kahn",
    "dur": 193,
    "views": 694099,
    "pop": "Underground"
   },
   {
    "id": "TOypSnKFHrE",
    "artist": "The Strokes",
    "title": "Last Nite",
    "year": 2001,
    "dur": 202,
    "views": 143410338,
    "pop": "Mainstream"
   },
   {
    "id": "LPAVDHo1Elc",
    "artist": "The Strokes",
    "title": "12:51",
    "year": 2003,
    "dur": 153,
    "views": 25276172,
    "pop": "Mainstream"
   },
   {
    "id": "b8-tXG8KrWs",
    "artist": "The Strokes",
    "title": "Reptilia",
    "year": 2004,
    "dur": 216,
    "views": 260179812,
    "pop": "Mainstream"
   },
   {
    "id": "GoltwBHXCx8",
    "artist": "The Strokes",
    "title": "Juicebox",
    "year": 2006,
    "dur": 254,
    "views": 26778465,
    "pop": "Mainstream"
   },
   {
    "id": "pT68FS3YbQ4",
    "artist": "The Strokes",
    "title": "You Only Live Once",
    "year": 2006,
    "dur": 190,
    "views": 233798216,
    "pop": "Mainstream"
   },
   {
    "id": "zuuObGsB0No",
    "artist": "Joy Division",
    "title": "Love Will Tear Us Apart",
    "year": 1980,
    "dur": 210,
    "views": 95432019,
    "pop": "Mainstream"
   },
   {
    "id": "s-5Xgw6d3h0",
    "artist": "Cocteau Twins",
    "title": "Pearly-Dewdrops' Drops",
    "year": 1984,
    "dur": 248,
    "views": 3756205,
    "pop": "Indie"
   },
   {
    "id": "NhGoZLudKyk",
    "artist": "Cocteau Twins",
    "title": "Carolyn's Fingers",
    "year": 1988,
    "dur": 185,
    "views": 4817871,
    "pop": "Indie"
   },
   {
    "id": "L_Tj4bJ0VFw",
    "artist": "Cocteau Twins",
    "title": "Iceblink Luck",
    "year": 1990,
    "dur": 196,
    "views": 3668081,
    "pop": "Indie"
   },
   {
    "id": "yWi89zyss2E",
    "artist": "Cocteau Twins",
    "title": "Evangeline",
    "year": 1993,
    "dur": 267,
    "views": 518662,
    "pop": "Underground"
   },
   {
    "id": "sTQleXn0B1k",
    "artist": "Cocteau Twins",
    "title": "Bluebeard",
    "year": 1993,
    "dur": 231,
    "views": 1157832,
    "pop": "Indie"
   },
   {
    "id": "wwvLlEtxX3o",
    "artist": "Nine Inch Nails",
    "title": "Only",
    "year": 2005,
    "director": "David Fincher",
    "dur": 267,
    "views": 19857879,
    "pop": "Mainstream"
   },
   {
    "id": "P9BfvPjsXXw",
    "artist": "Nine Inch Nails",
    "title": "We're in This Together",
    "year": 1999,
    "director": "Mark Pellington",
    "dur": 378,
    "views": 21472088,
    "pop": "Mainstream"
   },
   {
    "id": "9rxE0Mr_U8U",
    "artist": "My Bloody Valentine",
    "title": "Feed Me With Your Kiss",
    "year": 1988,
    "director": "Douglas Hart",
    "dur": 233,
    "views": 370106,
    "pop": "Underground"
   },
   {
    "id": "L3hYEwCmMhY",
    "artist": "My Bloody Valentine",
    "title": "You Made Me Realise",
    "year": 1988,
    "director": "Douglas Hart",
    "dur": 227,
    "views": 792401,
    "pop": "Underground"
   },
   {
    "id": "is-3lC00DeY",
    "artist": "My Bloody Valentine",
    "title": "All I Need",
    "year": 1988,
    "type": "Visualizer",
    "dur": 186,
    "views": 100477,
    "pop": "Underground"
   },
   {
    "id": "PpXZAmeQDqY",
    "artist": "My Bloody Valentine",
    "title": "To Here Knows When",
    "year": 1990,
    "director": "Angus Cameron",
    "dur": 288,
    "views": 638051,
    "pop": "Underground"
   },
   {
    "id": "Byf4fkE8x_Q",
    "artist": "My Bloody Valentine",
    "title": "Swallow",
    "year": 1991,
    "director": "Angus Cameron",
    "dur": 230,
    "views": 160002,
    "pop": "Underground"
   },
   {
    "id": "nwfCoKNI5hs",
    "artist": "My Bloody Valentine",
    "title": "Only Shallow",
    "year": 1991,
    "director": "Angus Cameron",
    "dur": 223,
    "views": 1528032,
    "pop": "Indie"
   },
   {
    "id": "y2FQ3ih0MoE",
    "artist": "My Bloody Valentine",
    "title": "Only Tomorrow",
    "year": 2013,
    "dur": 382,
    "views": 1644009,
    "pop": "Indie"
   },
   {
    "id": "UUc5y1NljXI",
    "artist": "My Bloody Valentine",
    "title": "Who Sees You",
    "year": 2013,
    "dur": 373,
    "views": 927439,
    "pop": "Underground"
   },
   {
    "id": "VJ0axgeNbWU",
    "artist": "My Bloody Valentine",
    "title": "If I Am",
    "year": 2013,
    "dur": 235,
    "views": 678387,
    "pop": "Underground"
   },
   {
    "id": "VpoOjoiYcWY",
    "artist": "My Bloody Valentine",
    "title": "New You",
    "year": 2013,
    "dur": 300,
    "views": 1023688,
    "pop": "Indie"
   },
   {
    "id": "mbgWjujwvwo",
    "artist": "Slowdive",
    "title": "Shine",
    "year": 1991,
    "dur": 316,
    "views": 4028962,
    "pop": "Indie"
   },
   {
    "id": "vBo1sN0Ovyo",
    "artist": "Slowdive",
    "title": "Catch The Breeze",
    "year": 1991,
    "dur": 263,
    "views": 241083,
    "pop": "Underground"
   },
   {
    "id": "jkM3M3zGcGE",
    "artist": "Slowdive",
    "title": "Alison",
    "year": 1993,
    "dur": 228,
    "views": 3976453,
    "pop": "Indie"
   },
   {
    "id": "MKYY0IlTMw4",
    "artist": "Slowdive",
    "title": "When the Sun Hits",
    "year": 1993,
    "dur": 290,
    "views": 24382829,
    "pop": "Mainstream"
   },
   {
    "id": "Ogn-mqe-nsU",
    "artist": "Slowdive",
    "title": "Machine Gun",
    "year": 1993,
    "dur": 272,
    "views": 643107,
    "pop": "Underground"
   },
   {
    "id": "NYsX51qP40o",
    "artist": "Slowdive",
    "title": "Dagger",
    "year": 1993,
    "dur": 219,
    "views": 2696946,
    "pop": "Indie"
   },
   {
    "id": "ogCih4OavoY",
    "artist": "Slowdive",
    "title": "Star Roving",
    "year": 2017,
    "director": "Nathan David Smith",
    "type": "Visualizer",
    "dur": 339,
    "views": 6756054,
    "pop": "Indie"
   },
   {
    "id": "BxwAPBxc0lU",
    "artist": "Slowdive",
    "title": "Sugar for the Pill",
    "year": 2017,
    "dur": 272,
    "views": 10507609,
    "pop": "Mainstream"
   },
   {
    "id": "_kB2ot1PWy8",
    "artist": "Slowdive",
    "title": "Don't Know Why",
    "year": 2017,
    "director": "Grant Singer",
    "dur": 282,
    "views": 1280924,
    "pop": "Indie"
   },
   {
    "id": "G9RpHfPyEx8",
    "artist": "Slowdive",
    "title": "kisses",
    "year": 2023,
    "dur": 238,
    "views": 4403101,
    "pop": "Indie"
   },
   {
    "id": "0qanF-91aJo",
    "artist": "Black Sabbath",
    "title": "Paranoid",
    "year": 1970,
    "dur": 172,
    "views": 411968089,
    "pop": "Mainstream"
   },
   {
    "id": "bc5Nk1DXyEY",
    "artist": "Black Sabbath",
    "title": "War Pigs",
    "year": 1970,
    "dur": 475,
    "views": 59678465,
    "pop": "Mainstream"
   },
   {
    "id": "F01UTYg79KY",
    "artist": "Black Sabbath",
    "title": "Iron Man",
    "year": 1970,
    "dur": 355,
    "views": 36852588,
    "pop": "Mainstream"
   },
   {
    "id": "bm2N2nHqITY",
    "artist": "Black Sabbath",
    "title": "Planet Caravan",
    "year": 1970,
    "dur": 270,
    "views": 4455925,
    "pop": "Indie"
   },
   {
    "id": "rR1nZLeQl1A",
    "artist": "Black Sabbath",
    "title": "Children of the Grave",
    "year": 1971,
    "dur": 315,
    "views": 4847080,
    "pop": "Indie"
   },
   {
    "id": "8eleGPkE9Gk",
    "artist": "Black Sabbath",
    "title": "Sweet Leaf",
    "year": 1971,
    "dur": 304,
    "views": 6464421,
    "pop": "Indie"
   },
   {
    "id": "ESE0ohvyOmA",
    "artist": "Black Sabbath",
    "title": "Changes",
    "year": 1972,
    "dur": 283,
    "views": 5100907,
    "pop": "Indie"
   },
   {
    "id": "mfTpjrzas5E",
    "artist": "Black Sabbath",
    "title": "Sabbath Bloody Sabbath",
    "year": 1973,
    "dur": 205,
    "views": 12625429,
    "pop": "Mainstream"
   },
   {
    "id": "8pXLQF7Tdkc",
    "artist": "Black Sabbath",
    "title": "Neon Knights",
    "year": 1980,
    "dur": 243,
    "views": 6683302,
    "pop": "Indie"
   },
   {
    "id": "R8VFpGhP0JU",
    "artist": "Black Sabbath",
    "title": "Die Young",
    "year": 1980,
    "dur": 261,
    "views": 11873868,
    "pop": "Mainstream"
   },
   {
    "id": "hnLwHOVXkWE",
    "artist": "Queens of the Stone Age",
    "title": "Monsters In The Parasol",
    "year": 2000,
    "dur": 216,
    "views": 3933412,
    "pop": "Indie"
   },
   {
    "id": "s88r_q7oufE",
    "artist": "Queens of the Stone Age",
    "title": "No One Knows",
    "year": 2002,
    "dur": 259,
    "views": 213124161,
    "pop": "Mainstream"
   },
   {
    "id": "DcHKOC64KnE",
    "artist": "Queens of the Stone Age",
    "title": "Go With The Flow",
    "year": 2003,
    "dur": 191,
    "views": 101011263,
    "pop": "Mainstream"
   },
   {
    "id": "g5GrSPUAj4E",
    "artist": "Queens of the Stone Age",
    "title": "First It Giveth",
    "year": 2003,
    "dur": 201,
    "views": 11771860,
    "pop": "Mainstream"
   },
   {
    "id": "hGRqnNEOpe0",
    "artist": "Queens of the Stone Age",
    "title": "Little Sister",
    "year": 2005,
    "dur": 178,
    "views": 53957989,
    "pop": "Mainstream"
   },
   {
    "id": "69e8oa85F3g",
    "artist": "Queens of the Stone Age",
    "title": "In My Head",
    "year": 2005,
    "dur": 241,
    "views": 26398554,
    "pop": "Mainstream"
   },
   {
    "id": "0wTxqHbJOzg",
    "artist": "Queens of the Stone Age",
    "title": "Make It Wit Chu",
    "year": 2007,
    "dur": 239,
    "views": 40778927,
    "pop": "Mainstream"
   },
   {
    "id": "BgVfjXA_QY0",
    "artist": "Queens of the Stone Age",
    "title": "3's & 7's",
    "year": 2007,
    "dur": 228,
    "views": 19399150,
    "pop": "Mainstream"
   },
   {
    "id": "3lw6MZBmY-U",
    "artist": "Queens of the Stone Age",
    "title": "The Way You Used To Do",
    "year": 2017,
    "dur": 300,
    "views": 13663889,
    "pop": "Mainstream"
   },
   {
    "id": "oHDaKtx6bGY",
    "artist": "Queens of the Stone Age",
    "title": "Sick, Sick, Sick",
    "year": 2007,
    "dur": 218,
    "views": 14291995,
    "pop": "Mainstream"
   },
   {
    "id": "NAytqCrMHv0",
    "artist": "Machine Girl",
    "title": "Motherfather",
    "year": 2024,
    "director": "John Lee",
    "dur": 217,
    "views": 258869,
    "pop": "Underground"
   },
   {
    "id": "crFw5vEBnAI",
    "artist": "Spirit of the Beehive",
    "title": "Let the Virgin Drive",
    "year": 2024,
    "dur": 217,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "1dAOYjzDFvw",
    "artist": "Spirit of the Beehive",
    "title": "tapeworm / natural devotion 2",
    "year": 2023,
    "dur": 331,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "XF1hP2lEaVM",
    "artist": "Spirit of the Beehive",
    "title": "Death",
    "year": 2022,
    "dur": 188,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "BKSky6rbx50",
    "artist": "Spirit of the Beehive",
    "title": "The Server Is Immersed",
    "year": 2021,
    "dur": 170,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "UbcThup3lgA",
    "artist": "Spirit of the Beehive",
    "title": "There's Nothing You Can't Do",
    "year": 2021,
    "dur": 180,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "qkpPHIRTb4I",
    "artist": "bdrmm",
    "title": "AMUSE YOURSELF",
    "year": 2026,
    "dur": 269,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "mueBE7d_R9U",
    "artist": "bdrmm",
    "title": "Lake Disappointment",
    "year": 2025,
    "dur": 246,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "wr5-ZUS4u9s",
    "artist": "bdrmm",
    "title": "Pulling Stitches",
    "year": 2023,
    "dur": 250,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "QGS0J-llR8o",
    "artist": "bdrmm",
    "title": "Be Careful",
    "year": 2023,
    "dur": 270,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "5rH4hXuAX1g",
    "artist": "bdrmm",
    "title": "Port",
    "year": 2021,
    "dur": 296,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "WjM0SRPXSUo",
    "artist": "Nothing",
    "title": "Vertigo Flowers",
    "year": 2016,
    "dur": 217,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "rFjcYwU69r8",
    "artist": "Nothing",
    "title": "Eaten by Worms",
    "year": 2016,
    "dur": 313,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "QOexw4cXfoY",
    "artist": "Nothing",
    "title": "Bent Nail",
    "year": 2014,
    "dur": 205,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "DN1qM4f8_J0",
    "artist": "HEALTH",
    "title": "Don't Try",
    "year": 2024,
    "dur": 315,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "bkintfXvEAY",
    "artist": "HEALTH",
    "title": "Unloved",
    "year": 2023,
    "dur": 196,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "PZL1_sImzKY",
    "artist": "HEALTH",
    "title": "Ashamed (Of Being Born)",
    "year": 2023,
    "dur": 302,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "rZ31xb1NVy8",
    "artist": "HEALTH",
    "title": "Sicko (feat. Godflesh)",
    "year": 2023,
    "dur": 144,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "XDbiTGafqrQ",
    "artist": "HEALTH",
    "title": "Euphoria",
    "year": 2017,
    "dur": 221,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "G-PQDF39sr8",
    "artist": "HEALTH",
    "title": "We Are Water",
    "year": 2009,
    "dur": 208,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "EWZxThGh5wQ",
    "artist": "HEALTH",
    "title": "Die Slow",
    "year": 2009,
    "dur": 202,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "KbNjkexjl9E",
    "artist": "Chat Pile",
    "title": "Same Rules",
    "year": 2026,
    "dur": 227,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "kIfoN_Q1TIY",
    "artist": "Chat Pile",
    "title": "PEN I S MALL",
    "year": 2026,
    "dur": 381,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "t_GT9qOLFrg",
    "artist": "Chat Pile",
    "title": "Demon Time (with Hayden Pedigo)",
    "year": 2025,
    "dur": 204,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "YnDWVWZrZrE",
    "artist": "Chat Pile",
    "title": "Funny Man",
    "year": 2024,
    "dur": 212,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "h8YoyzosPDw",
    "artist": "Chat Pile",
    "title": "Masc",
    "year": 2024,
    "dur": 249,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "JiXmIxfnu2U",
    "artist": "Chat Pile",
    "title": "Cut",
    "year": 2023,
    "dur": 281,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "fgI71v_G-mc",
    "artist": "Gilla Band",
    "title": "Alogia",
    "year": 2026,
    "dur": 205,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Qukks60Vwfs",
    "artist": "Gilla Band",
    "title": "Placeholder",
    "year": 2026,
    "dur": 257,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Xtjauo-6jfY",
    "artist": "Gilla Band",
    "title": "Giraffe",
    "year": 2026,
    "dur": 269,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "q07rF2E-0Hw",
    "artist": "Gilla Band",
    "title": "Backwash",
    "year": 2022,
    "dur": 202,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "xdnA7qQCF0k",
    "artist": "Gilla Band",
    "title": "Shoulderblades",
    "year": 2019,
    "dur": 369,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "nqxe3NZKYL0",
    "artist": "Gilla Band",
    "title": "Lawman",
    "year": 2014,
    "dur": 381,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "37ptdYkJ1d0",
    "artist": "Model/Actriz",
    "title": "Cinderella",
    "year": 2025,
    "dur": 308,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "HZIk24O7Bsg",
    "artist": "Model/Actriz",
    "title": "Mosquito",
    "year": 2022,
    "dur": 193,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "iQbv0IawyiY",
    "artist": "Model/Actriz",
    "title": "New Face",
    "year": 2017,
    "dur": 177,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Lan73LkbnnM",
    "artist": "Model/Actriz",
    "title": "Live on KEXP (full performance)",
    "year": 2025,
    "type": "Live performance",
    "dur": 1601,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "EvgYIXc4JDA",
    "artist": "Mannequin Pussy",
    "title": "I Got Heaven",
    "year": 2023,
    "dur": 178,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "A4OYERIEpYA",
    "artist": "Mannequin Pussy",
    "title": "I Don't Know You",
    "year": 2023,
    "dur": 224,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "_qnvvya2Qhk",
    "artist": "Mannequin Pussy",
    "title": "Perfect",
    "year": 2021,
    "dur": 154,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "9C_tFlCkWVM",
    "artist": "Mannequin Pussy",
    "title": "Control",
    "year": 2021,
    "dur": 218,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "IZ0Xjl5KusI",
    "artist": "Mannequin Pussy",
    "title": "Drunk II",
    "year": 2019,
    "dur": 303,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Xu45yZBsyrI",
    "artist": "Show Me the Body",
    "title": "No God",
    "year": 2026,
    "dur": 203,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "LjJuRAR-Ik4",
    "artist": "Show Me the Body",
    "title": "Dance in the USA",
    "year": 2026,
    "dur": 196,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "fwh-SKn1HrE",
    "artist": "Show Me the Body",
    "title": "WW4",
    "year": 2022,
    "dur": 222,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "oZ8mbopkG-g",
    "artist": "Show Me the Body",
    "title": "Loose Talk",
    "year": 2022,
    "dur": 207,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "ueOAsIJu5YQ",
    "artist": "Show Me the Body",
    "title": "USA Lullaby",
    "year": 2019,
    "dur": 146,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "bbnzj6WQRG4",
    "artist": "Show Me the Body",
    "title": "Talk",
    "year": 2018,
    "dur": 154,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "2eJ6j53LJ2s",
    "artist": "Hotline TNT",
    "title": "The Scene",
    "year": 2025,
    "dur": 142,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "KY5g8aWdkB8",
    "artist": "Hotline TNT",
    "title": "Where U Been?",
    "year": 2025,
    "dur": 419,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "amxyQcigSoE",
    "artist": "Hotline TNT",
    "title": "Candle",
    "year": 2025,
    "dur": 398,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "rMx8rdSuMbc",
    "artist": "Hotline TNT",
    "title": "Live on KEXP (full performance)",
    "year": 2025,
    "type": "Live performance",
    "dur": 1321,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "kuoFiIFkdAA",
    "artist": "Nine Inch Nails",
    "title": "Wish",
    "year": 1992,
    "director": "Peter Christopherson",
    "dur": 225,
    "views": 11572440,
    "from": "2026-12-08T17:24:00Z"
   },
   {
    "id": "uE0waEdE2Pw",
    "artist": "Wednesday",
    "title": "Elderberry Wine",
    "year": 2025,
    "type": "Music video",
    "dur": 262,
    "views": 662961,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "E8cKoQqdtwA",
    "artist": "Wednesday",
    "title": "Townies",
    "year": 2025,
    "type": "Music video",
    "dur": 255,
    "views": 434304,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "B24si8B9C-g",
    "artist": "Wednesday",
    "title": "Wound Up Here (By Holdin On)",
    "year": 2025,
    "type": "Music video",
    "dur": 209,
    "views": 232001,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "SjKU1qVhJl4",
    "artist": "Wednesday",
    "title": "Quarry",
    "year": 2023,
    "type": "Music video",
    "dur": 248,
    "views": 353595,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "a25WDsNftVU",
    "artist": "Wednesday",
    "title": "TV in the Gas Pump",
    "year": 2023,
    "type": "Music video",
    "dur": 141,
    "views": 82342,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "CTi7e9gEpN4",
    "artist": "Wednesday",
    "title": "Chosen to Deserve",
    "year": 2023,
    "type": "Music video",
    "dur": 366,
    "views": 338357,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "SIYSf9-eA8c",
    "artist": "Wisp",
    "title": "Sword",
    "year": 2025,
    "type": "Music video",
    "dur": 153,
    "views": 1505448,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "S-pLWwIaN48",
    "artist": "Wisp",
    "title": "Black swan",
    "year": 2025,
    "type": "Music video",
    "dur": 266,
    "views": 587890,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "hbwyCQo2xDc",
    "artist": "Wisp",
    "title": "Your face",
    "year": 2023,
    "type": "Music video",
    "dur": 236,
    "views": 15553737,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "hfrnipyNcu0",
    "artist": "Turnstile",
    "title": "Look Out for Me",
    "year": 2025,
    "type": "Music video",
    "dur": 432,
    "views": 2078444,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "Nfk1Su1Q8SI",
    "artist": "Turnstile",
    "title": "Never Enough",
    "year": 2025,
    "type": "Music video",
    "dur": 293,
    "views": 4654399,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "C5_QkWHzOa0",
    "artist": "Turnstile",
    "title": "Mystery",
    "year": 2021,
    "type": "Music video",
    "dur": 166,
    "views": 2769164,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "LH4DMwJAugA",
    "artist": "Turnstile",
    "title": "Underwater Boi",
    "year": 2021,
    "type": "Music video",
    "dur": 220,
    "views": 1925265,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "HYzzmGjsWoE",
    "artist": "Turnstile",
    "title": "Bomb / I Don't Wanna Be Blind",
    "year": 2018,
    "type": "Music video",
    "dur": 193,
    "views": 3827762,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "N0OXhm5iYhk",
    "artist": "Softcult",
    "title": "9 Circles",
    "year": 2024,
    "type": "Music video",
    "dur": 254,
    "views": 73008,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "tACxosbnFIk",
    "artist": "Softcult",
    "title": "Spiralling Out",
    "year": 2024,
    "type": "Music video",
    "dur": 239,
    "views": 184230,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "6HOomg0YAvo",
    "artist": "Softcult",
    "title": "Heaven",
    "year": 2023,
    "type": "Music video",
    "dur": 249,
    "views": 51283,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "gkqRy50hICs",
    "artist": "Softcult",
    "title": "Spoiled",
    "year": 2023,
    "type": "Music video",
    "dur": 198,
    "views": 141493,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "k2NB2Q9aMU4",
    "artist": "Softcult",
    "title": "Drain",
    "year": 2022,
    "type": "Music video",
    "dur": 203,
    "views": 620357,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "4uVuPMPbqLI",
    "artist": "julie",
    "title": "feminine adornments",
    "year": 2024,
    "type": "Music video",
    "dur": 254,
    "views": 6045,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "RVW0uhCHuFM",
    "artist": "julie",
    "title": "flutter (live at Gothard Studios)",
    "year": 2020,
    "type": "Live performance",
    "dur": 301,
    "views": 95542,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "Cne81F3fxDo",
    "artist": "bar italia",
    "title": "my little tony",
    "year": 2023,
    "type": "Music video",
    "dur": 243,
    "views": 100656,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "21Lir0X2WbQ",
    "artist": "bar italia",
    "title": "Live at Rally Festival (NTS stage)",
    "year": 2024,
    "type": "Live set",
    "dur": 906,
    "views": 50067,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "hO_6ZMFEQuo",
    "artist": "feeble little horse",
    "title": "Guts",
    "year": 2026,
    "type": "Music video",
    "dur": 186,
    "views": 12504,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "yEBGxdvW3Uk",
    "artist": "feeble little horse",
    "title": "Doorway",
    "year": 2026,
    "type": "Music video",
    "dur": 176,
    "views": 31147,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "1MhPXVDZoVo",
    "artist": "feeble little horse",
    "title": "Poison",
    "year": 2026,
    "type": "Music video",
    "dur": 101,
    "views": 10637,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "K8czw_eChTE",
    "artist": "feeble little horse",
    "title": "Sweet",
    "year": 2023,
    "type": "Music video",
    "dur": 158,
    "views": 97520,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "7N-rOK8hTYs",
    "artist": "feeble little horse",
    "title": "Tin Man",
    "year": 2023,
    "type": "Music video",
    "dur": 159,
    "views": 74839,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "X8nI97FLqBM",
    "artist": "Fleshwater",
    "title": "Last Escape",
    "year": 2025,
    "type": "Music video",
    "dur": 262,
    "views": 480391,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "4ED3DmH5u6Y",
    "artist": "Fleshwater",
    "title": "Jetpack",
    "year": 2025,
    "type": "Music video",
    "dur": 249,
    "views": 547210,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "bLKa9jl7yYw",
    "artist": "Fleshwater",
    "title": "Standalone",
    "year": 2024,
    "type": "Music video",
    "dur": 277,
    "views": 63089,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "Omul2aBWWKs",
    "artist": "Fleshwater",
    "title": "The Razor's Apple",
    "year": 2022,
    "type": "Music video",
    "dur": 192,
    "views": 1033472,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "L4qp5lRBVgc",
    "artist": "Fleshwater",
    "title": "Kiss the Ladder",
    "year": 2022,
    "type": "Music video",
    "dur": 89,
    "views": 1605794,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "LCo7FMN-GfU",
    "artist": "SPRINTS",
    "title": "Need",
    "year": 2025,
    "type": "Music video",
    "dur": 175,
    "views": 37905,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "MoSdVXTq3Rw",
    "artist": "SPRINTS",
    "title": "Better",
    "year": 2025,
    "type": "Music video",
    "dur": 220,
    "views": 78227,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "GgEwtp17RPM",
    "artist": "SPRINTS",
    "title": "Descartes",
    "year": 2025,
    "type": "Music video",
    "dur": 197,
    "views": 200988,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "M1R7hcVwlQE",
    "artist": "SPRINTS",
    "title": "Heavy",
    "year": 2024,
    "type": "Music video",
    "dur": 229,
    "views": 333786,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "7VYmPOLSaWE",
    "artist": "SPRINTS",
    "title": "Adore Adore Adore",
    "year": 2023,
    "type": "Music video",
    "dur": 199,
    "views": 93616,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "dIvEbRZcDtA",
    "artist": "SPRINTS",
    "title": "Live on KEXP (full performance)",
    "year": 2026,
    "type": "Live performance",
    "dur": 1792,
    "views": 34809,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "B6QUT0Re_8Q",
    "artist": "Water From Your Eyes",
    "title": "Playing Classics",
    "year": 2025,
    "type": "Music video",
    "dur": 355,
    "views": 146492,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "1reSpJWbuYE",
    "artist": "Water From Your Eyes",
    "title": "Life Signs",
    "year": 2025,
    "type": "Music video",
    "dur": 273,
    "views": 266428,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "3W9bkYU25bI",
    "artist": "Water From Your Eyes",
    "title": "Nights in Armor",
    "year": 2025,
    "type": "Music video",
    "dur": 130,
    "views": 4163,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "FHtto5xHI0c",
    "artist": "Water From Your Eyes",
    "title": "True Life",
    "year": 2023,
    "type": "Music video",
    "dur": 227,
    "views": 85875,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "nox9idSMuU4",
    "artist": "Water From Your Eyes",
    "title": "14",
    "year": 2023,
    "type": "Music video",
    "dur": 354,
    "views": 35619,
    "from": "2026-12-09T13:50:00Z"
   }
  ]
 },
 {
  "id": "leather",
  "name": "Leather",
  "tagline": "Goths on the dancefloor",
  "curator": "",
  "theme": {
   "bg": "#2a0a10",
   "ink": "#f2e6e8",
   "logo": "gothic",
   "accent": "#c2183c",
   "bgFade": 0.4,
   "bgTile": 128,
   "bgImage": "bg/leather.gif"
  },
  "videos": [
   {
    "id": "GTtzB17SKwQ",
    "artist": "Skinny Puppy",
    "title": "Assimilate",
    "dur": 472,
    "views": 2139574,
    "pop": "Indie"
   },
   {
    "id": "VEAuMiKqP-4",
    "artist": "Depeche Mode",
    "title": "Behind The Wheel",
    "dur": 251,
    "views": 42320150,
    "pop": "Mainstream"
   },
   {
    "id": "ao-Sahfy7Hg",
    "artist": "Nine Inch Nails",
    "title": "Head Like A Hole",
    "dur": 272,
    "views": 27207507,
    "pop": "Mainstream"
   },
   {
    "id": "5QML71sBu1E",
    "artist": "Placebo",
    "title": "Taste In Men",
    "dur": 239,
    "views": 5492497,
    "pop": "Indie"
   },
   {
    "id": "cGvZyrhObrg",
    "artist": "Depeche Mode",
    "title": "In Your Room",
    "dur": 290,
    "views": 24440654,
    "pop": "Mainstream"
   },
   {
    "id": "amR6-neQBPE",
    "artist": "Siouxsie and the Banshees",
    "title": "Happy House",
    "dur": 231,
    "views": 17826671,
    "pop": "Mainstream"
   },
   {
    "id": "XqQfB1TOE3E",
    "artist": "Nitzer Ebb",
    "title": "I Give To You",
    "dur": 265,
    "views": 218612,
    "pop": "Underground"
   },
   {
    "id": "Qxqq5vahHKk",
    "artist": "Bauhaus",
    "title": "She's In Parties",
    "dur": 229,
    "views": 9605267,
    "pop": "Indie"
   },
   {
    "id": "ENISCG2a15g",
    "artist": "Clock DVA",
    "title": "The Hacker",
    "year": 1989,
    "dur": 230,
    "views": 172726,
    "pop": "Underground"
   },
   {
    "id": "aArkIaPqV3c",
    "artist": "The Sisters of Mercy",
    "title": "This Corrosion",
    "year": 1987,
    "dur": 257,
    "views": 1615377,
    "pop": "Indie"
   },
   {
    "id": "8YomqbrjUPs",
    "artist": "Clan of Xymox",
    "title": "A Day",
    "year": 1985,
    "dur": 247,
    "views": 8612,
    "pop": "Dungeon"
   },
   {
    "id": "hbbbark8k7w",
    "artist": "Boy Harsher",
    "title": "Fate",
    "year": 2018,
    "director": "Bryan M. Ferguson",
    "dur": 258,
    "views": 11087749,
    "pop": "Mainstream"
   },
   {
    "id": "m1cRGVaJF7Y",
    "artist": "Front 242",
    "title": "Headhunter",
    "year": 1988,
    "director": "Anton Corbijn",
    "dur": 206,
    "views": 10102417,
    "pop": "Mainstream"
   },
   {
    "id": "91GTuZWCQmY",
    "artist": "Molchat Doma",
    "title": "Sudno",
    "year": 2019,
    "dur": 149,
    "views": 53257994,
    "pop": "Mainstream"
   },
   {
    "id": "Yqn9fXzYWoo",
    "artist": "Drab Majesty",
    "title": "39 By Design",
    "year": 2016,
    "dur": 342,
    "views": 1565980,
    "pop": "Indie"
   },
   {
    "id": "TnpwuRlXbhk",
    "artist": "Killing Joke",
    "title": "Love Like Blood",
    "year": 1985,
    "dur": 272,
    "views": 23098879,
    "pop": "Mainstream"
   },
   {
    "id": "LWz0JC7afNQ",
    "artist": "Echo & the Bunnymen",
    "title": "The Killing Moon",
    "year": 1984,
    "dur": 294,
    "views": 58078611,
    "pop": "Mainstream"
   },
   {
    "id": "tkOr12AQpnU",
    "artist": "New Order",
    "title": "Bizarre Love Triangle",
    "year": 1986,
    "dur": 231,
    "views": 38670339,
    "pop": "Mainstream"
   },
   {
    "id": "u_am1vSFMI0",
    "artist": "DAF",
    "title": "Als wär’s das letzte Mal (live, Berlin 2018)",
    "year": 2018,
    "type": "Live performance",
    "dur": 237,
    "views": 9235,
    "pop": "Dungeon"
   },
   {
    "id": "dTISF4ZwjMg",
    "artist": "Ministry",
    "title": "Every Day Is Halloween",
    "year": 1984,
    "dur": 319,
    "views": 811680,
    "pop": "Underground"
   },
   {
    "id": "xPnWOem7jok",
    "artist": "Covenant",
    "title": "Dead Stars",
    "year": 2000,
    "dur": 294,
    "views": 5691874,
    "pop": "Indie"
   },
   {
    "id": "SQhjT0B9ZBU",
    "artist": "The Mission",
    "title": "Wasteland",
    "year": 1987,
    "dur": 242,
    "views": 14239,
    "pop": "Dungeon"
   },
   {
    "id": "B8jXAwnP9m8",
    "artist": "Xmal Deutschland",
    "title": "Incubus Succubus",
    "year": 1983,
    "type": "Visualizer",
    "dur": 321,
    "views": 13613,
    "pop": "Dungeon"
   },
   {
    "id": "ImyPz4tqPFU",
    "artist": "Kælan Mikla",
    "title": "Kalt",
    "year": 2015,
    "dur": 241,
    "views": 2444792,
    "pop": "Indie"
   },
   {
    "id": "4WzNvsREvX4",
    "artist": "Boy Harsher",
    "title": "Westerners",
    "year": 2017,
    "director": "Una Blue",
    "dur": 242,
    "views": 502448,
    "pop": "Underground"
   },
   {
    "id": "3_2GlKk08xQ",
    "artist": "Nitzer Ebb",
    "title": "Murderous",
    "year": 1987,
    "dur": 232,
    "views": 2793936,
    "pop": "Indie"
   },
   {
    "id": "zRPP8JfdX5s",
    "artist": "Liaisons Dangereuses",
    "title": "Los Niños Del Parque",
    "year": 1981,
    "type": "Visualizer",
    "dur": 303,
    "views": 211178,
    "pop": "Underground"
   },
   {
    "id": "94L_nMh-co0",
    "artist": "The Cure",
    "title": "One Hundred Years (live, Live 8 Paris 2005)",
    "year": 2005,
    "type": "Live performance",
    "dur": 415,
    "views": 104645,
    "pop": "Underground"
   },
   {
    "id": "UmFFTkjs-O0",
    "artist": "The Cure",
    "title": "Pictures Of You",
    "year": 1990,
    "director": "Tim Pope",
    "dur": 504,
    "views": 130697147,
    "pop": "Mainstream"
   },
   {
    "id": "7ZsQdLlvuk4",
    "artist": "The Cure",
    "title": "Fascination Street",
    "year": 1989,
    "director": "Tim Pope",
    "dur": 270,
    "views": 23133024,
    "pop": "Mainstream"
   },
   {
    "id": "cWOvVuZ6HuQ",
    "artist": "SPK",
    "title": "Metal Dance (original 7\")",
    "year": 1983,
    "type": "Visualizer",
    "dur": 289,
    "views": 145518,
    "pop": "Underground"
   },
   {
    "id": "JUx0PGVI_QA",
    "artist": "SPK",
    "title": "Flesh and Steel",
    "year": 1984,
    "type": "Visualizer",
    "dur": 322,
    "views": 28654,
    "pop": "Dungeon"
   },
   {
    "id": "QrrEo3hZABU",
    "artist": "Nine Inch Nails",
    "title": "Down in It",
    "year": 1989,
    "director": "Eric Zimmerman",
    "dur": 235,
    "views": 5205669,
    "pop": "Indie"
   },
   {
    "id": "kuoFiIFkdAA",
    "artist": "Nine Inch Nails",
    "title": "Wish",
    "year": 1992,
    "director": "Peter Christopherson",
    "dur": 225,
    "views": 11572440,
    "pop": "Mainstream",
    "until": "2026-12-08T17:24:00Z"
   },
   {
    "id": "GHPkJkBS1vE",
    "artist": "Nine Inch Nails",
    "title": "March of the Pigs",
    "year": 1994,
    "director": "Peter Christopherson",
    "dur": 184,
    "views": 5029686,
    "pop": "Indie"
   },
   {
    "id": "PTFwQP86BRs",
    "artist": "Nine Inch Nails",
    "title": "Closer (Director's Cut)",
    "year": 1994,
    "director": "Mark Romanek",
    "dur": 282,
    "views": 51734790,
    "pop": "Mainstream"
   },
   {
    "id": "P6eYUoA9Di8",
    "artist": "Nine Inch Nails",
    "title": "Hurt",
    "year": 1995,
    "director": "Simon Maxwell",
    "dur": 316,
    "views": 27766,
    "pop": "Dungeon"
   },
   {
    "id": "G4lTMOmH8Dw",
    "artist": "Nine Inch Nails",
    "title": "Into the Void",
    "year": 2000,
    "director": "Walter Stern",
    "dur": 252,
    "views": 7131446,
    "pop": "Indie"
   },
   {
    "id": "omWQzYycyJk",
    "artist": "Nine Inch Nails",
    "title": "Starsuckers, Inc.",
    "year": 2000,
    "director": "Robert Hales",
    "dur": 253,
    "views": 2670506,
    "pop": "Indie"
   },
   {
    "id": "GBFwXoyjU2E",
    "artist": "Nine Inch Nails",
    "title": "Deep",
    "year": 2001,
    "director": "Enda McCallion",
    "dur": 240,
    "views": 5398049,
    "pop": "Indie"
   },
   {
    "id": "xwhBRJStz7w",
    "artist": "Nine Inch Nails",
    "title": "The Hand That Feeds",
    "year": 2005,
    "director": "Rob Sheridan",
    "dur": 222,
    "views": 40514902,
    "pop": "Mainstream"
   },
   {
    "id": "qSsRt_1l740",
    "artist": "Nine Inch Nails",
    "title": "Survivalism",
    "year": 2007,
    "director": "Rob Sheridan, Alex Lieu & Trent Reznor",
    "dur": 227,
    "views": 4019386,
    "pop": "Indie"
   },
   {
    "id": "1RN6pT3zL44",
    "artist": "Nine Inch Nails",
    "title": "Came Back Haunted",
    "year": 2013,
    "director": "David Lynch",
    "dur": 256,
    "views": 7385562,
    "pop": "Indie"
   },
   {
    "id": "ZeSN4PntOos",
    "artist": "Boy Harsher",
    "title": "Motion",
    "year": 2017,
    "director": "MJ Bernier",
    "dur": 237,
    "views": 2958525,
    "pop": "Indie"
   },
   {
    "id": "YdZwVbPMtvQ",
    "artist": "Boy Harsher",
    "title": "Send Me a Vision",
    "year": 2019,
    "dur": 306,
    "views": 1702008,
    "pop": "Indie"
   },
   {
    "id": "6Tu7ZjmdSYc",
    "artist": "Boy Harsher",
    "title": "Pain",
    "year": 2016,
    "type": "Visualizer",
    "dur": 440,
    "views": 2854307,
    "pop": "Indie"
   },
   {
    "id": "13zBeWHNXDU",
    "artist": "Boy Harsher",
    "title": "Tower",
    "year": 2021,
    "type": "Visualizer",
    "dur": 209,
    "views": 559498,
    "pop": "Underground"
   },
   {
    "id": "3vfzZg7hl7Y",
    "artist": "Boy Harsher",
    "title": "Machina (feat. Mariana Saldaña)",
    "year": 2022,
    "dur": 272,
    "views": 3294120,
    "pop": "Indie"
   },
   {
    "id": "oYz-8ElDHBQ",
    "artist": "Boy Harsher",
    "title": "Jeans",
    "year": 2026,
    "director": "Boy Harsher",
    "dur": 216,
    "views": 360812,
    "pop": "Underground"
   },
   {
    "id": "CxDwfZ_ftvg",
    "artist": "Boy Harsher",
    "title": "Hard Beat",
    "year": 2026,
    "dur": 235,
    "views": 552613,
    "pop": "Underground"
   },
   {
    "id": "3aXGJZmOxBM",
    "artist": "Front 242",
    "title": "Welcome to Paradise",
    "year": 1988,
    "type": "Visualizer",
    "dur": 304,
    "views": 117145,
    "pop": "Underground"
   },
   {
    "id": "hnaZ83UD6Z0",
    "artist": "Boy Harsher",
    "title": "Autonomy (feat. Lucy & Cooper B. Handy)",
    "year": 2022,
    "dur": 290,
    "views": 2736119,
    "pop": "Indie"
   },
   {
    "id": "n4oFcaVY8iQ",
    "artist": "Front 242",
    "title": "Tragedy >For You<",
    "year": 1990,
    "director": "Anton Corbijn",
    "dur": 274,
    "views": 3976384,
    "pop": "Indie"
   },
   {
    "id": "SiubPx6tjSk",
    "artist": "Front 242",
    "title": "Rhythm of Time",
    "year": 1991,
    "director": "Peter Christopherson",
    "dur": 226,
    "views": 921,
    "pop": "Dungeon"
   },
   {
    "id": "rhJZrRV5YKo",
    "artist": "Bauhaus",
    "title": "Ziggy Stardust",
    "year": 1982,
    "dur": 193,
    "views": 5087113,
    "pop": "Indie"
   },
   {
    "id": "OMOKpcY12jI",
    "artist": "Bauhaus",
    "title": "Bela Lugosi's Dead (Riverside)",
    "year": 1982,
    "type": "Live performance",
    "dur": 371,
    "views": 840052,
    "pop": "Underground"
   },
   {
    "id": "sCluiViSnNA",
    "artist": "Bauhaus",
    "title": "Telegram Sam",
    "year": 1980,
    "dur": 133,
    "views": 371248,
    "pop": "Underground"
   },
   {
    "id": "AXlFjRcV0FY",
    "artist": "Bauhaus",
    "title": "Ziggy Stardust (Top of the Pops)",
    "year": 1982,
    "type": "Live performance",
    "dur": 191,
    "views": 116392,
    "pop": "Underground"
   },
   {
    "id": "duR7mRzx-M8",
    "artist": "Bauhaus",
    "title": "Lagartija Nick",
    "year": 1982,
    "dur": 202,
    "views": 358211,
    "pop": "Underground"
   },
   {
    "id": "YRNu8S-YoMM",
    "artist": "Bauhaus",
    "title": "Dark Entries",
    "year": 1980,
    "dur": 198,
    "views": 423620,
    "pop": "Underground"
   },
   {
    "id": "dRG40b2UI38",
    "artist": "Bauhaus",
    "title": "Bite My Hip",
    "year": 2018,
    "type": "Visualizer",
    "dur": 172,
    "views": 7750044,
    "pop": "Indie"
   },
   {
    "id": "2FReAJa_7L8",
    "artist": "Bauhaus",
    "title": "The Passion of Lovers",
    "year": 1981,
    "type": "Visualizer",
    "dur": 231,
    "views": 1014432,
    "pop": "Indie"
   },
   {
    "id": "s4toCYyP5aw",
    "artist": "Bauhaus",
    "title": "Kick in the Eye",
    "year": 1981,
    "type": "Visualizer",
    "dur": 218,
    "views": 70824,
    "pop": "Dungeon"
   },
   {
    "id": "UEI2-fUAxkU",
    "artist": "Bauhaus",
    "title": "Spirit",
    "year": 1982,
    "type": "Visualizer",
    "dur": 226,
    "views": 1754,
    "pop": "Dungeon"
   },
   {
    "id": "k8CJGFMa4pY",
    "artist": "Front 242",
    "title": "Religion",
    "year": 1993,
    "dur": 214,
    "views": 7027,
    "pop": "Dungeon"
   },
   {
    "id": "io46cpsWDew",
    "artist": "Front 242",
    "title": "Animal",
    "year": 1993,
    "dur": 229,
    "views": 90140,
    "pop": "Dungeon"
   },
   {
    "id": "XP7TxTAmKXU",
    "artist": "The Chameleons",
    "title": "Up the Down Escalator (Generation 80, Belgian TV)",
    "year": 1983,
    "type": "Live performance",
    "dur": 258,
    "views": 69727,
    "pop": "Dungeon"
   },
   {
    "id": "snSULNyVHC4",
    "artist": "The Chameleons",
    "title": "Swamp Thing",
    "year": 1986,
    "type": "Visualizer",
    "dur": 357,
    "views": 561266,
    "pop": "Underground"
   },
   {
    "id": "_iLPE9303lg",
    "artist": "The Chameleons",
    "title": "Tears",
    "year": 1986,
    "type": "Visualizer",
    "dur": 308,
    "views": 151189,
    "pop": "Underground"
   },
   {
    "id": "__XFTCHte90",
    "artist": "The Chameleons",
    "title": "Soul in Isolation",
    "year": 1986,
    "type": "Visualizer",
    "dur": 448,
    "views": 90276,
    "pop": "Dungeon"
   },
   {
    "id": "AZBbrvetWCE",
    "artist": "The Chameleons",
    "title": "Second Skin",
    "year": 1983,
    "type": "Visualizer",
    "dur": 411,
    "views": 448292,
    "pop": "Underground"
   },
   {
    "id": "tLR3Q47-gMg",
    "artist": "The Chameleons",
    "title": "Don't Fall",
    "year": 1983,
    "type": "Visualizer",
    "dur": 247,
    "views": 826815,
    "pop": "Underground"
   },
   {
    "id": "p0lVAvwOW2Y",
    "artist": "The Chameleons",
    "title": "Up the Down Escalator",
    "year": 1983,
    "type": "Visualizer",
    "dur": 238,
    "views": 36034,
    "pop": "Dungeon"
   },
   {
    "id": "3nY_lIuAGIs",
    "artist": "The Chameleons",
    "title": "Singing Rule Britannia",
    "year": 1985,
    "type": "Visualizer",
    "dur": 258,
    "views": 100928,
    "pop": "Underground"
   },
   {
    "id": "XVk8hDyeIXc",
    "artist": "Chris & Cosey",
    "title": "October (Love Song)",
    "year": 1983,
    "type": "Visualizer",
    "dur": 234,
    "views": 30192,
    "pop": "Dungeon"
   },
   {
    "id": "RYoQx82y91s",
    "artist": "Chris & Cosey",
    "title": "Walking Through Heaven",
    "year": 1984,
    "type": "Visualizer",
    "dur": 313,
    "views": 45075,
    "pop": "Dungeon"
   },
   {
    "id": "s9sVxsypyEM",
    "artist": "Chris & Cosey",
    "title": "Driving Blind",
    "year": 1984,
    "type": "Visualizer",
    "dur": 391,
    "views": 33087,
    "pop": "Dungeon"
   },
   {
    "id": "yuX_WTKFjFc",
    "artist": "Chris & Cosey",
    "title": "Talk to Me",
    "year": 1984,
    "type": "Visualizer",
    "dur": 342,
    "views": 24628,
    "pop": "Dungeon"
   },
   {
    "id": "n75CSW8kylo",
    "artist": "Covenant",
    "title": "Call the Ships to Port",
    "year": 2002,
    "type": "Visualizer",
    "dur": 296,
    "views": 1653538,
    "pop": "Indie"
   },
   {
    "id": "grMCijvIqOA",
    "artist": "Covenant",
    "title": "Like Tears in Rain",
    "year": 2000,
    "type": "Visualizer",
    "dur": 352,
    "views": 332052,
    "pop": "Underground"
   },
   {
    "id": "1t2xXfXC4QM",
    "artist": "Qual",
    "title": "How Many Graves?",
    "year": 2018,
    "dur": 277,
    "views": 107472,
    "pop": "Underground"
   },
   {
    "id": "JOCq8gseuZo",
    "artist": "Qual",
    "title": "Come With Me",
    "year": 2025,
    "director": "William Maybelline",
    "dur": 234,
    "views": 25488,
    "pop": "Dungeon"
   },
   {
    "id": "m8xm80WjHnw",
    "artist": "Qual",
    "title": "Inject Your Mind",
    "year": 2019,
    "type": "Visualizer",
    "dur": 340,
    "views": 28668,
    "pop": "Dungeon"
   },
   {
    "id": "pD24NW4A3CI",
    "artist": "Qual",
    "title": "Equinox of Death",
    "year": 2021,
    "type": "Visualizer",
    "dur": 298,
    "views": 4565,
    "pop": "Dungeon"
   },
   {
    "id": "BOgAxJO1WMc",
    "artist": "Years of Denial",
    "title": "Life Is a Theater",
    "year": 2020,
    "director": "Unn",
    "dur": 230,
    "views": 3990,
    "pop": "Dungeon"
   },
   {
    "id": "41Ry43Ow8jg",
    "artist": "Years of Denial",
    "title": "Dancing with Demons",
    "year": 2023,
    "dur": 353,
    "views": 181432,
    "pop": "Underground"
   },
   {
    "id": "it47TBjmXT8",
    "artist": "Years of Denial",
    "title": "Devil in a Skirt",
    "year": 2025,
    "dur": 341,
    "views": 1017462,
    "pop": "Indie"
   },
   {
    "id": "J-rAH3S688Q",
    "artist": "Years of Denial",
    "title": "We Are the Party",
    "year": 2025,
    "dur": 360,
    "views": 77407,
    "pop": "Dungeon"
   },
   {
    "id": "A6qmSBlhNik",
    "artist": "Molchat Doma",
    "title": "Discoteque",
    "year": 2020,
    "director": "Alexey Terehoff",
    "dur": 236,
    "views": 1956097,
    "pop": "Indie"
   },
   {
    "id": "c69eHlQrKaY",
    "artist": "Molchat Doma",
    "title": "Kletka",
    "year": 2018,
    "dur": 279,
    "views": 37212015,
    "pop": "Mainstream"
   },
   {
    "id": "Fg2CvKG39Rc",
    "artist": "Molchat Doma",
    "title": "Toska",
    "year": 2018,
    "director": "blood.doves",
    "dur": 189,
    "views": 10639014,
    "pop": "Mainstream"
   },
   {
    "id": "x1U1Ue_5kq8",
    "artist": "Killing Joke",
    "title": "Eighties",
    "year": 1984,
    "dur": 232,
    "views": 15448130,
    "pop": "Mainstream"
   },
   {
    "id": "skUUVejxDZc",
    "artist": "Killing Joke",
    "title": "Pandemonium",
    "year": 1994,
    "dur": 216,
    "views": 485796,
    "pop": "Underground"
   },
   {
    "id": "y5ooHJtMsGY",
    "artist": "Christian Death",
    "title": "Romeo's Distress",
    "year": 1982,
    "type": "Visualizer",
    "dur": 196,
    "views": 4421873,
    "pop": "Indie"
   },
   {
    "id": "n4AVrAruFhM",
    "artist": "Christian Death",
    "title": "Spiritual Cramp",
    "year": 1982,
    "type": "Visualizer",
    "dur": 202,
    "views": 123739,
    "pop": "Underground"
   },
   {
    "id": "vzYLV2nWyQ8",
    "artist": "Christian Death",
    "title": "Cavity – First Communion",
    "year": 1982,
    "type": "Visualizer",
    "dur": 248,
    "views": 464788,
    "pop": "Underground"
   },
   {
    "id": "iWDGtCj9A1M",
    "artist": "Silent Servant",
    "title": "Sampler 1 B1 (Regis Edit)",
    "year": 2010,
    "type": "Visualizer",
    "dur": 309,
    "views": 2536,
    "pop": "Dungeon"
   },
   {
    "id": "9PVBwPkXCio",
    "artist": "Silent Servant",
    "title": "Invocation of Lust",
    "year": 2012,
    "type": "Visualizer",
    "dur": 325,
    "views": 18912,
    "pop": "Dungeon"
   },
   {
    "id": "ffNBMegYS1c",
    "artist": "Silent Servant",
    "title": "A Path Eternal",
    "year": 2012,
    "type": "Visualizer",
    "dur": 230,
    "views": 4700,
    "pop": "Dungeon"
   },
   {
    "id": "TdRUzT6Eci0",
    "artist": "Silent Servant",
    "title": "M-90",
    "type": "Visualizer",
    "dur": 276,
    "views": 2627,
    "pop": "Dungeon",
    "until": "2026-12-08T14:22:00Z"
   },
   {
    "id": "s4prQ11orEM",
    "artist": "Joy Division",
    "title": "She's Lost Control (Reimagined)",
    "year": 2020,
    "director": "Lorraine Nicholson",
    "dur": 234,
    "views": 1770819,
    "pop": "Indie"
   },
   {
    "id": "fjWvi4jWSfM",
    "artist": "SPK",
    "title": "Junk Funk",
    "year": 1984,
    "dur": 360,
    "views": 21829,
    "pop": "Dungeon"
   },
   {
    "id": "dG_9Vuu-egs",
    "artist": "Crash Course in Science",
    "title": "Cardboard Lamb",
    "year": 1981,
    "dur": 150,
    "views": 18464,
    "pop": "Dungeon"
   },
   {
    "id": "w6BxtJxM2yk",
    "artist": "Crash Course in Science",
    "title": "Flying Turns",
    "year": 1981,
    "dur": 181,
    "views": 1508,
    "pop": "Dungeon"
   },
   {
    "id": "hAef9rxiuBo",
    "artist": "Staatseinde",
    "title": "Grauw",
    "year": 2023,
    "dur": 251,
    "views": 2570,
    "pop": "Dungeon"
   },
   {
    "id": "cnvUQBXN1vQ",
    "artist": "Staatseinde",
    "title": "Playmobil",
    "year": 2012,
    "dur": 232,
    "views": 372,
    "pop": "Dungeon"
   },
   {
    "id": "H9Ft8Ivfg0A",
    "artist": "Staatseinde",
    "title": "Midtsommernatt",
    "year": 2024,
    "dur": 282,
    "views": 2375,
    "pop": "Dungeon"
   },
   {
    "id": "83Io5fWI_eQ",
    "artist": "Staatseinde",
    "title": "Ruimtevaart Vooruit (2022 Refix)",
    "year": 2022,
    "dur": 358,
    "views": 1318,
    "pop": "Dungeon"
   },
   {
    "id": "bIIGKV27FaY",
    "artist": "Grauzone",
    "title": "Eisbär",
    "year": 1981,
    "dur": 299,
    "views": 4396385,
    "pop": "Indie"
   },
   {
    "id": "4-TMBz2e7-I",
    "artist": "The Vanishing",
    "title": "Lovesick",
    "year": 2004,
    "director": "Michele Armstrong & Scott F. Moffett",
    "dur": 258,
    "views": 315681,
    "pop": "Underground"
   },
   {
    "id": "Q48xx5NZg18",
    "artist": "Absolute Body Control",
    "title": "Figures",
    "year": 1983,
    "dur": 237,
    "views": 25329,
    "pop": "Dungeon"
   },
   {
    "id": "LmW9JzYW8I8",
    "artist": "Linear Movement",
    "title": "Night in June",
    "year": 2010,
    "dur": 280,
    "views": 190548,
    "pop": "Underground"
   },
   {
    "id": "Giy_tSmnaZI",
    "artist": "Opera Multi Steel",
    "title": "Ils s'éloignent",
    "year": 2010,
    "dur": 203,
    "views": 1609,
    "pop": "Dungeon"
   },
   {
    "id": "nbdKcjCi2N4",
    "artist": "Bal Paré",
    "title": "Palais d'Amour",
    "year": 1985,
    "dur": 215,
    "views": 331,
    "pop": "Dungeon"
   },
   {
    "id": "wlQ759valHM",
    "artist": "Eleven Pond",
    "title": "Watching Trees",
    "year": 1986,
    "dur": 316,
    "views": 23191,
    "pop": "Dungeon"
   },
   {
    "id": "hqADlwtIM_U",
    "artist": "End of Data",
    "title": "Dans votre monde",
    "year": 2010,
    "dur": 264,
    "views": 17202,
    "pop": "Dungeon"
   },
   {
    "id": "gxr2Y2G0HKI",
    "artist": "The Actor",
    "title": "Lights",
    "year": 1982,
    "dur": 273,
    "views": 4302,
    "pop": "Dungeon"
   },
   {
    "id": "r58GHxePCac",
    "artist": "oto",
    "title": "Anyway",
    "year": 2010,
    "dur": 302,
    "views": 403568,
    "pop": "Underground"
   },
   {
    "id": "cvjcn2OQDM0",
    "artist": "Ruth",
    "title": "Polaroïd/Roman/Photo",
    "year": 1985,
    "dur": 303,
    "views": 678,
    "pop": "Dungeon"
   },
   {
    "id": "h5U0v5aZ1rI",
    "artist": "Stereo",
    "title": "Somewhere in the Night",
    "year": 1982,
    "dur": 301,
    "views": 8328,
    "pop": "Dungeon"
   },
   {
    "id": "lVYl32t9uNE",
    "artist": "The Neon Judgement",
    "title": "The Fashion Party",
    "year": 1983,
    "dur": 315,
    "views": 192930,
    "pop": "Underground"
   },
   {
    "id": "-bfykw4KnX8",
    "artist": "Land of Giants",
    "title": "Cannibal Dolls",
    "year": 2010,
    "dur": 210,
    "views": 3018,
    "pop": "Dungeon"
   },
   {
    "id": "QoQ1eIuggwI",
    "artist": "Days of Sorrow",
    "title": "Travel",
    "year": 1984,
    "dur": 311,
    "views": 23787,
    "pop": "Dungeon"
   },
   {
    "id": "ryqQfzQxqyA",
    "artist": "Twilight Ritual",
    "title": "Closed Circuit",
    "year": 2010,
    "dur": 342,
    "views": 2218,
    "pop": "Dungeon"
   },
   {
    "id": "7_ep5Wob2OI",
    "artist": "Ultra Sunn",
    "title": "Keep Your Eyes Peeled (live at Elysée Montmartre)",
    "year": 2026,
    "type": "Live performance",
    "dur": 247,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Hrtp9ZKC5Bs",
    "artist": "Ultra Sunn",
    "title": "The Beast in You",
    "year": 2025,
    "dur": 234,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "XluyXH-evFE",
    "artist": "Ultra Sunn",
    "title": "Can You Believe It",
    "year": 2022,
    "dur": 313,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "cW_d8cwsx2Y",
    "artist": "Ultra Sunn",
    "title": "Silver Smile",
    "year": 2021,
    "dur": 358,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "xWCzpqSDwWg",
    "artist": "Ultra Sunn",
    "title": "Distress",
    "year": 2021,
    "dur": 263,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "VHU6-jqEowo",
    "artist": "Kontravoid",
    "title": "Losing Game (feat. Chelsey Crowley)",
    "year": 2024,
    "dur": 245,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "IVbw_r2ocQg",
    "artist": "Kontravoid",
    "title": "For What It Is",
    "year": 2024,
    "dur": 244,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "nXeUAN457s8",
    "artist": "Kontravoid",
    "title": "Maskerade",
    "year": 2021,
    "dur": 257,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "oSb5rWR_IWA",
    "artist": "Kontravoid",
    "title": "Cost of Life",
    "year": 2019,
    "dur": 266,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "exD-oGci-9M",
    "artist": "Kontravoid",
    "title": "Too Deep",
    "year": 2019,
    "dur": 272,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "KtJsA8CyRmM",
    "artist": "Kontravoid",
    "title": "Turn Away",
    "year": 2019,
    "dur": 256,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "l7WsWrVdLds",
    "artist": "Kontravoid",
    "title": "Native State",
    "year": 2012,
    "dur": 152,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "63i5Sbr7_tc",
    "artist": "KANGA",
    "title": "Magnolia",
    "year": 2023,
    "dur": 175,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "MGhOfAengqM",
    "artist": "KANGA",
    "title": "Home",
    "year": 2021,
    "dur": 255,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "G5qEt9NGnFY",
    "artist": "KANGA",
    "title": "Moscow",
    "year": 2021,
    "dur": 224,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "FRt_oECmyX8",
    "artist": "KANGA",
    "title": "Godless",
    "year": 2020,
    "dur": 220,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "EiPeIMfdf_w",
    "artist": "Lebanon Hanover",
    "title": "Torture Rack",
    "year": 2025,
    "dur": 292,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "mkR4wjPC_0c",
    "artist": "Lebanon Hanover",
    "title": "Hard Drug",
    "year": 2022,
    "dur": 286,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Db1FMuEHQbs",
    "artist": "Lebanon Hanover",
    "title": "Come Kali Come",
    "year": 2021,
    "dur": 393,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "7UKOE7FaHL4",
    "artist": "Lebanon Hanover",
    "title": "Digital Ocean",
    "year": 2020,
    "dur": 264,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "ahJGWww1jNc",
    "artist": "Lebanon Hanover",
    "title": "The Last Thing",
    "year": 2020,
    "dur": 339,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "RsZLD3Hycw8",
    "artist": "Lebanon Hanover",
    "title": "Gallowdance",
    "year": 2013,
    "dur": 263,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "_c0KJdWgRNQ",
    "artist": "Sextile",
    "title": "Crash",
    "year": 2023,
    "dur": 206,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "hSu495tKzAA",
    "artist": "Sextile",
    "title": "Modern Weekend / Contortion",
    "year": 2022,
    "dur": 375,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "MfqupIIP_DM",
    "artist": "Sextile",
    "title": "Hazing",
    "year": 2019,
    "dur": 220,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "4PR_9beuFDk",
    "artist": "Sextile",
    "title": "Disco",
    "year": 2018,
    "dur": 210,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "P1fAhTcHEds",
    "artist": "Sextile",
    "title": "One Of These",
    "year": 2017,
    "dur": 147,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "lFPN_YyBhrQ",
    "artist": "Sextile",
    "title": "Visions of You",
    "year": 2015,
    "dur": 270,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "YPhoE9yz-nI",
    "artist": "Light Asylum",
    "title": "Heart of Dust",
    "year": 2012,
    "dur": 241,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "TTk3R--Heug",
    "artist": "Light Asylum",
    "title": "Skull Fuct",
    "year": 2011,
    "dur": 318,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "yJ6uoSm4XQU",
    "artist": "Light Asylum",
    "title": "A Certain Person",
    "year": 2011,
    "dur": 274,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "su8Zl6rHryU",
    "artist": "Minuit Machine",
    "title": "Lion in a Cage",
    "year": 2022,
    "dur": 260,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "50mx7YLrRWU",
    "artist": "Minuit Machine",
    "title": "So Hard (live in Berlin)",
    "year": 2023,
    "type": "Live performance",
    "dur": 286,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "fDYEN0UdyZU",
    "artist": "Minuit Machine",
    "title": "Prey/Hunter",
    "year": 2020,
    "dur": 224,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "3qcYOoprSoo",
    "artist": "Minuit Machine",
    "title": "Love Is God",
    "year": 2014,
    "dur": 222,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "8HMJs_khxfo",
    "artist": "Selofan",
    "title": "Nichts",
    "year": 2021,
    "dur": 239,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "5eAfFFhj2QM",
    "artist": "Selofan",
    "title": "Auf Deiner Haut",
    "year": 2020,
    "dur": 220,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "1l2kfp6CuuQ",
    "artist": "Selofan",
    "title": "I Am Addicted",
    "year": 2018,
    "dur": 181,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "U9GNqQEwc7w",
    "artist": "Selofan",
    "title": "Give Me A Reason",
    "year": 2018,
    "dur": 257,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "eHXaWAglXX4",
    "artist": "Selofan",
    "title": "Sto Skotadi",
    "year": 2016,
    "dur": 195,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "B54XuMrcFpg",
    "artist": "Nuovo Testamento",
    "title": "Dream On",
    "year": 2025,
    "dur": 215,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "k0UHIX0LzT0",
    "artist": "Nuovo Testamento",
    "title": "Picture Perfect",
    "year": 2025,
    "dur": 163,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "WARsRgYa8Go",
    "artist": "Nuovo Testamento",
    "title": "Heartbeat (live at Fabric)",
    "year": 2024,
    "type": "Live performance",
    "dur": 231,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "ldZPLUhXEXw",
    "artist": "Nuovo Testamento",
    "title": "The Searcher",
    "year": 2021,
    "dur": 245,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "7UB04TajbiY",
    "artist": "Nuovo Testamento",
    "title": "Gold",
    "year": 2019,
    "dur": 260,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "-XEavwcHU78",
    "artist": "Twin Tribes",
    "title": "Monolith",
    "year": 2023,
    "dur": 270,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Lu0RQF0xQUI",
    "artist": "Twin Tribes",
    "title": "Shadows (Audiotree Live)",
    "year": 2025,
    "type": "Live performance",
    "dur": 205,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "aGSKrC7dGcY",
    "artist": "Depeche Mode",
    "title": "Enjoy the Silence",
    "year": 1990,
    "type": "Music video",
    "dur": 280,
    "views": 585679001,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "u1xrNaTO1bI",
    "artist": "Depeche Mode",
    "title": "Personal Jesus",
    "year": 1989,
    "type": "Music video",
    "dur": 226,
    "views": 223348156,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "snILjFUkk_A",
    "artist": "Depeche Mode",
    "title": "Never Let Me Down Again",
    "year": 1987,
    "type": "Music video",
    "dur": 266,
    "views": 134912763,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "M2VBmHOYpV8",
    "artist": "Depeche Mode",
    "title": "Policy of Truth",
    "year": 1990,
    "type": "Music video",
    "dur": 249,
    "views": 128800665,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "MHRabky4Ajc",
    "artist": "Depeche Mode",
    "title": "Strangelove",
    "year": 1987,
    "type": "Music video",
    "dur": 290,
    "views": 81321215,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "IsvfofcIE1Q",
    "artist": "Depeche Mode",
    "title": "Master and Servant",
    "year": 1984,
    "type": "Music video",
    "dur": 230,
    "views": 21952658,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "GrC_yuzO-Ss",
    "artist": "Depeche Mode",
    "title": "Walking in My Shoes",
    "year": 1993,
    "type": "Music video",
    "dur": 318,
    "views": 43585407,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "iIyrLRixMs8",
    "artist": "Depeche Mode",
    "title": "Ghosts Again",
    "year": 2023,
    "type": "Music video",
    "dur": 237,
    "views": 42840181,
    "from": "2026-12-09T13:50:00Z"
   }
  ]
 },
 {
  "id": "dungeon",
  "name": "Dungeon",
  "tagline": "The weird, the dark, and the eerie",
  "curator": "",
  "theme": {
   "bg": "#0a0a0a",
   "ink": "#bdbdbd",
   "logo": "harsh",
   "accent": "#e8e8e8",
   "bgFade": 0.6,
   "bgImage": "bg/dungeon.gif"
  },
  "videos": [
   {
    "id": "07PpcCt90TY",
    "artist": "Laibach",
    "title": "Država",
    "year": 1986,
    "director": "Daniel Landin",
    "dur": 295,
    "views": 629565,
    "pop": "Underground"
   },
   {
    "id": "nIvMmTsZVLo",
    "artist": "Ethel Cain",
    "title": "Punish",
    "year": 2024,
    "director": "Hayden Anhedonia & Silken Weinberg",
    "dur": 400,
    "views": 1358716,
    "pop": "Indie"
   },
   {
    "id": "j-5QuSd3TOQ",
    "artist": "Nine Inch Nails",
    "title": "Something I Can Never Have",
    "year": 2002,
    "director": "Rob Sheridan",
    "type": "Live performance",
    "dur": 394,
    "views": 276699,
    "pop": "Underground"
   },
   {
    "id": "46u_Ggsub1A",
    "artist": "Chelsea Wolfe",
    "title": "Carrion Flowers",
    "year": 2015,
    "dur": 293,
    "views": 1783445,
    "pop": "Indie"
   },
   {
    "id": "jNOMv1B9di4",
    "artist": "Haus Arafna",
    "title": "Colony Collapse",
    "year": 2010,
    "dur": 224,
    "views": 205,
    "pop": "Dungeon"
   },
   {
    "id": "-qxa91EwFco",
    "artist": "Death Grips",
    "title": "Beware",
    "dur": 353,
    "views": 9365433,
    "pop": "Indie"
   },
   {
    "id": "HRcgQ_e3w4g",
    "artist": "Throbbing Gristle",
    "title": "Discipline (live)",
    "dur": 535,
    "views": 812892,
    "pop": "Underground"
   },
   {
    "id": "Xs6m9HeWXck",
    "artist": "Swans",
    "title": "Oxygen (live at Pitchfork 2013)",
    "year": 2013,
    "type": "Live performance",
    "dur": 580,
    "views": 764245,
    "pop": "Underground"
   },
   {
    "id": "sESn4nuSDWE",
    "artist": "Lingua Ignota",
    "title": "Do You Doubt Me Traitor (live)",
    "year": 2019,
    "type": "Live performance",
    "dur": 556,
    "views": 166389,
    "pop": "Underground"
   },
   {
    "id": "MaxmYOjNXzQ",
    "artist": "Pharmakon",
    "title": "Somatic",
    "year": 2017,
    "dur": 166,
    "views": 35931,
    "pop": "Dungeon"
   },
   {
    "id": "eZ2lBvcUMYs",
    "artist": "Godflesh",
    "title": "Christbait Rising",
    "year": 1989,
    "dur": 326,
    "views": 39808,
    "pop": "Dungeon"
   },
   {
    "id": "Ri8gHEURCmA",
    "artist": "Deafheaven",
    "title": "Dream House (live, Paris 2013)",
    "year": 2013,
    "type": "Live performance",
    "dur": 612,
    "views": 107153,
    "pop": "Underground"
   },
   {
    "id": "CweBj4pvcfg",
    "artist": "Einstürzende Neubauten",
    "title": "Halber Mensch",
    "year": 1985,
    "director": "Sogo Ishii",
    "dur": 3376,
    "views": 225657,
    "pop": "Underground"
   },
   {
    "id": "zFwPBhKwZLc",
    "artist": "Portishead",
    "title": "Machine Gun",
    "year": 2008,
    "dur": 273,
    "views": 340483,
    "pop": "Underground"
   },
   {
    "id": "ED1qih0yXpE",
    "artist": "Author & Punisher",
    "title": "Thrush",
    "year": 2025,
    "director": "Lucile Lejoly",
    "dur": 349,
    "views": 41361,
    "pop": "Dungeon"
   },
   {
    "id": "npOmrRkrpIc",
    "artist": "Puce Mary",
    "title": "Live at Ende Tymes X",
    "year": 2019,
    "type": "Live set",
    "dur": 1091,
    "views": 1643,
    "pop": "Dungeon"
   },
   {
    "id": "7ek3K0HhzCk",
    "artist": "Sunn O)))",
    "title": "Troubled Air",
    "year": 2019,
    "type": "Visualizer",
    "dur": 706,
    "views": 114105,
    "pop": "Underground"
   },
   {
    "id": "fR_8gpJCT4I",
    "artist": "Merzbow",
    "title": "Boiler Room Tokyo",
    "year": 2014,
    "type": "Live set",
    "dur": 1305,
    "views": 657280,
    "pop": "Underground"
   },
   {
    "id": "LfsFqGplG6w",
    "artist": "Coil",
    "title": "Tainted Love",
    "year": 1985,
    "director": "Peter Christopherson",
    "dur": 394,
    "views": 9100,
    "pop": "Dungeon"
   },
   {
    "id": "sXZDdQMKaDo",
    "artist": "Emperor",
    "title": "I Am the Black Wizards (live)",
    "type": "Live performance",
    "dur": 329,
    "views": 220984,
    "pop": "Underground"
   },
   {
    "id": "HCysz_0Hicg",
    "artist": "Behemoth",
    "title": "Ov Fire and the Void",
    "year": 2009,
    "dur": 309,
    "views": 1744287,
    "pop": "Indie"
   },
   {
    "id": "m-sf8tGXWss",
    "artist": "Wolves in the Throne Room",
    "title": "Primal Chasm (Gift of Fire)",
    "year": 2021,
    "dur": 264,
    "views": 192627,
    "pop": "Underground"
   },
   {
    "id": "nPNlvTBkgjI",
    "artist": "Lustmord & Karin Park",
    "title": "Live at Wrocław Industrial Festival",
    "year": 2024,
    "type": "Live set",
    "dur": 600,
    "views": 1287,
    "pop": "Dungeon"
   },
   {
    "id": "mseqFqoamVw",
    "artist": "Prurient",
    "title": "Live at Saint Vitus",
    "year": 2015,
    "type": "Live set",
    "dur": 2707,
    "views": 15778,
    "pop": "Dungeon"
   },
   {
    "id": "iqQsI3ZKGrU",
    "artist": "Uniform",
    "title": "The Shadow of God’s Hand",
    "year": 2020,
    "dur": 234,
    "views": 10488,
    "pop": "Dungeon"
   },
   {
    "id": "M7JjLix4FYI",
    "artist": "Earth",
    "title": "Full Performance (Live on KEXP)",
    "year": 2023,
    "type": "Live set",
    "dur": 1952,
    "views": 206504,
    "pop": "Underground"
   },
   {
    "id": "CKChJ0lIkkU",
    "artist": "The Body",
    "title": "The Myth Arc",
    "year": 2016,
    "dur": 286,
    "views": 49012,
    "pop": "Dungeon"
   },
   {
    "id": "6YmFe0eBSJA",
    "artist": "Godflesh",
    "title": "Living/Ending",
    "year": 2026,
    "type": "Visualizer",
    "dur": 315,
    "views": 67237,
    "pop": "Dungeon"
   },
   {
    "id": "evbnln8Pfkw",
    "artist": "Throbbing Gristle",
    "title": "Dream Machine",
    "year": 1979,
    "type": "Visualizer",
    "dur": 465,
    "views": 13340,
    "pop": "Dungeon"
   },
   {
    "id": "2xxTQ-xZRwQ",
    "artist": "SPK",
    "title": "Slogun",
    "year": 1979,
    "type": "Visualizer",
    "dur": 375,
    "views": 17551,
    "pop": "Dungeon"
   },
   {
    "id": "hJ93UfpES2w",
    "artist": "SPK",
    "title": "Mekano (full 7\", 1979)",
    "year": 1979,
    "type": "Visualizer",
    "dur": 775,
    "views": 32873,
    "pop": "Dungeon"
   },
   {
    "id": "8oW-d71G78M",
    "artist": "Godflesh",
    "title": "Avalanche Master Song",
    "year": 1990,
    "dur": 329,
    "views": 21196,
    "pop": "Dungeon"
   },
   {
    "id": "ra9bprHxcqE",
    "artist": "Godflesh",
    "title": "Slavestate",
    "year": 1991,
    "dur": 247,
    "views": 159350,
    "pop": "Underground"
   },
   {
    "id": "xT0puCcvHZU",
    "artist": "Godflesh",
    "title": "Crush My Soul",
    "year": 1995,
    "dur": 268,
    "views": 330567,
    "pop": "Underground"
   },
   {
    "id": "jjlBOPLWZyw",
    "artist": "Author & Punisher",
    "title": "Terrorbird",
    "year": 2012,
    "dur": 276,
    "views": 308649,
    "pop": "Underground"
   },
   {
    "id": "wwnbz0IQGvc",
    "artist": "Author & Punisher",
    "title": "Shame",
    "year": 2015,
    "dur": 331,
    "views": 68724,
    "pop": "Dungeon"
   },
   {
    "id": "X5a7df6O5PE",
    "artist": "Coil",
    "title": "Windowpane",
    "year": 1990,
    "director": "Peter Christopherson",
    "dur": 345,
    "views": 3045,
    "pop": "Dungeon"
   },
   {
    "id": "49MYJkEazIg",
    "artist": "Chelsea Wolfe",
    "title": "Feral Love",
    "year": 2013,
    "dur": 228,
    "views": 3461351,
    "pop": "Indie"
   },
   {
    "id": "2sb5TszDqYE",
    "artist": "Chelsea Wolfe",
    "title": "16 Psyche",
    "year": 2017,
    "dur": 259,
    "views": 2158949,
    "pop": "Indie"
   },
   {
    "id": "sWehEZQzvPA",
    "artist": "Chelsea Wolfe",
    "title": "Spun",
    "year": 2017,
    "dur": 328,
    "views": 733159,
    "pop": "Underground"
   },
   {
    "id": "L0o2GraeMlo",
    "artist": "Chelsea Wolfe",
    "title": "Whispers in the Echo Chamber",
    "year": 2023,
    "director": "George Gallardo Kattah",
    "dur": 257,
    "views": 703871,
    "pop": "Underground"
   },
   {
    "id": "JTm1aClf-fg",
    "artist": "Chelsea Wolfe",
    "title": "Tunnel Lights",
    "year": 2023,
    "director": "George Gallardo Kattah",
    "dur": 269,
    "views": 466521,
    "pop": "Underground"
   },
   {
    "id": "a4KJRuADHQE",
    "artist": "Chelsea Wolfe",
    "title": "Everything Turns Blue",
    "year": 2024,
    "dur": 272,
    "views": 310745,
    "pop": "Underground"
   },
   {
    "id": "Sa37foVGI84",
    "artist": "Chelsea Wolfe",
    "title": "Place in the Sun (Unbound)",
    "year": 2024,
    "dur": 273,
    "views": 237800,
    "pop": "Underground"
   },
   {
    "id": "jOeJ9CTEZ-A",
    "artist": "Ethel Cain",
    "title": "Perverts",
    "year": 2025,
    "director": "Hayden Anhedonia",
    "type": "Visualizer",
    "dur": 726,
    "views": 216383,
    "pop": "Underground"
   },
   {
    "id": "HLABpljsrIk",
    "artist": "Ethel Cain",
    "title": "Vacillator",
    "year": 2025,
    "director": "Hayden Anhedonia & Silken Weinberg",
    "dur": 465,
    "views": 783107,
    "pop": "Underground"
   },
   {
    "id": "qvIURYg4qY4",
    "artist": "Ethel Cain",
    "title": "Thatorchia",
    "year": 2025,
    "director": "Hayden Anhedonia",
    "type": "Visualizer",
    "dur": 465,
    "views": 128517,
    "pop": "Underground"
   },
   {
    "id": "fjWvi4jWSfM",
    "artist": "SPK",
    "title": "Junk Funk",
    "year": 1984,
    "dur": 360,
    "views": 21829,
    "pop": "Dungeon"
   },
   {
    "id": "WuoVbIOiT74",
    "artist": "SPK",
    "title": "Breathless",
    "year": 1987,
    "dur": 173,
    "views": 44275,
    "pop": "Dungeon"
   },
   {
    "id": "p9NhTaa7lGA",
    "artist": "Godflesh",
    "title": "Mothra",
    "year": 1992,
    "dur": 287,
    "views": 59825,
    "pop": "Dungeon"
   },
   {
    "id": "dO3schSBOw0",
    "artist": "Author & Punisher",
    "title": "Void, Null, Alive",
    "year": 2015,
    "dur": 300,
    "views": 113463,
    "pop": "Underground"
   },
   {
    "id": "pBGj6QKUi3k",
    "artist": "Coil",
    "title": "Love's Secret Domain (2006 edit)",
    "year": 1991,
    "director": "Peter Christopherson",
    "dur": 251,
    "views": 3358,
    "pop": "Dungeon"
   },
   {
    "id": "qENlUoCwNH8",
    "artist": "Coil",
    "title": "The Snow (Answers Come in Dreams II)",
    "year": 1991,
    "director": "Peter Christopherson",
    "dur": 247,
    "views": 32181,
    "pop": "Dungeon"
   },
   {
    "id": "SnkDpUbsqLE",
    "artist": "Ethel Cain",
    "title": "Onanist",
    "year": 2025,
    "director": "Hayden Anhedonia",
    "type": "Visualizer",
    "dur": 384,
    "views": 233156,
    "pop": "Underground"
   },
   {
    "id": "kulXopdL4yg",
    "artist": "Ethel Cain",
    "title": "Etienne",
    "year": 2025,
    "director": "Hayden Anhedonia",
    "type": "Visualizer",
    "dur": 523,
    "views": 206061,
    "pop": "Underground"
   },
   {
    "id": "QrrEo3hZABU",
    "artist": "Nine Inch Nails",
    "title": "Down in It",
    "year": 1989,
    "director": "Eric Zimmerman",
    "dur": 235,
    "views": 5205669,
    "pop": "Indie"
   },
   {
    "id": "ao-Sahfy7Hg",
    "artist": "Nine Inch Nails",
    "title": "Head Like a Hole",
    "year": 1990,
    "director": "Eric Zimmerman",
    "dur": 272,
    "views": 27207507,
    "pop": "Mainstream"
   },
   {
    "id": "kuoFiIFkdAA",
    "artist": "Nine Inch Nails",
    "title": "Wish",
    "year": 1992,
    "director": "Peter Christopherson",
    "dur": 225,
    "views": 11572440,
    "pop": "Mainstream",
    "until": "2026-12-08T17:24:00Z"
   },
   {
    "id": "GHPkJkBS1vE",
    "artist": "Nine Inch Nails",
    "title": "March of the Pigs",
    "year": 1994,
    "director": "Peter Christopherson",
    "dur": 184,
    "views": 5029686,
    "pop": "Indie"
   },
   {
    "id": "P6eYUoA9Di8",
    "artist": "Nine Inch Nails",
    "title": "Hurt",
    "year": 1995,
    "director": "Simon Maxwell",
    "dur": 316,
    "views": 27766,
    "pop": "Dungeon"
   },
   {
    "id": "G4lTMOmH8Dw",
    "artist": "Nine Inch Nails",
    "title": "Into the Void",
    "year": 2000,
    "director": "Walter Stern",
    "dur": 252,
    "views": 7131446,
    "pop": "Indie"
   },
   {
    "id": "GBFwXoyjU2E",
    "artist": "Nine Inch Nails",
    "title": "Deep",
    "year": 2001,
    "director": "Enda McCallion",
    "dur": 240,
    "views": 5398049,
    "pop": "Indie"
   },
   {
    "id": "9pKFp5cQwjM",
    "artist": "She Past Away",
    "title": "Ritüel (The Soft Moon Remix)",
    "year": 2019,
    "dur": 260,
    "views": 158207,
    "pop": "Underground"
   },
   {
    "id": "05hAQWiX4F4",
    "artist": "Behemoth",
    "title": "O Father O Satan O Sun!",
    "year": 2014,
    "dur": 504,
    "views": 3999417,
    "pop": "Indie"
   },
   {
    "id": "Cx01fOYsc6E",
    "artist": "Behemoth",
    "title": "Ora Pro Nobis Lucifer",
    "year": 2014,
    "dur": 393,
    "views": 11545229,
    "pop": "Mainstream"
   },
   {
    "id": "SnTL1L8a6YI",
    "artist": "Behemoth",
    "title": "Blow Your Trumpets Gabriel",
    "year": 2013,
    "dur": 298,
    "views": 7237521,
    "pop": "Indie"
   },
   {
    "id": "OGGwv3Zjq88",
    "artist": "Behemoth",
    "title": "The Satanist",
    "year": 2014,
    "director": "Andrzej Dragan",
    "dur": 281,
    "views": 5343541,
    "pop": "Indie"
   },
   {
    "id": "Dhfy9TPga-c",
    "artist": "Behemoth",
    "title": "Bartzabel",
    "year": 2018,
    "dur": 321,
    "views": 17414667,
    "pop": "Mainstream"
   },
   {
    "id": "g7yxjTcM7Bs",
    "artist": "Behemoth",
    "title": "Wolves ov Siberia",
    "year": 2018,
    "dur": 201,
    "views": 1245232,
    "pop": "Indie"
   },
   {
    "id": "HKWqzjQAv14",
    "artist": "Behemoth",
    "title": "Ecclesia Diabolica Catholica",
    "year": 2018,
    "dur": 325,
    "views": 5372805,
    "pop": "Indie"
   },
   {
    "id": "1EdUjlawLJM",
    "artist": "Joy Division",
    "title": "Atmosphere",
    "year": 1988,
    "director": "Anton Corbijn",
    "dur": 272,
    "views": 20652744,
    "pop": "Mainstream"
   },
   {
    "id": "GDhNyE6GC2U",
    "artist": "Coil",
    "title": "Ostia (The Death of Pasolini)",
    "year": 1986,
    "type": "Visualizer",
    "dur": 384,
    "views": 16506,
    "pop": "Dungeon"
   },
   {
    "id": "FT0UW88DJ1U",
    "artist": "Coil",
    "title": "Further Back and Faster",
    "year": 1991,
    "type": "Visualizer",
    "dur": 477,
    "views": 39120,
    "pop": "Dungeon"
   },
   {
    "id": "bM7NhrBV988",
    "artist": "Coil",
    "title": "Things Happen",
    "year": 1991,
    "type": "Visualizer",
    "dur": 262,
    "views": 39573,
    "pop": "Dungeon"
   },
   {
    "id": "F4IVeVnSyjA",
    "artist": "Coil",
    "title": "Amber Rain",
    "year": 2005,
    "type": "Visualizer",
    "dur": 313,
    "views": 44908,
    "pop": "Dungeon"
   },
   {
    "id": "yye87QfPsWA",
    "artist": "Nurse With Wound",
    "title": "Salt Marie Celeste",
    "year": 2003,
    "type": "Visualizer",
    "dur": 3718,
    "views": 9547,
    "pop": "Dungeon"
   },
   {
    "id": "QfqxQZMvid8",
    "artist": "Nurse With Wound",
    "title": "Soliloquy for Lilith 1",
    "year": 1988,
    "type": "Visualizer",
    "dur": 1077,
    "views": 15098,
    "pop": "Dungeon"
   },
   {
    "id": "a4_jJ_Zi9eE",
    "artist": "Nurse With Wound",
    "title": "Rock'n Roll Station",
    "year": 1994,
    "type": "Visualizer",
    "dur": 399,
    "views": 24906,
    "pop": "Dungeon"
   },
   {
    "id": "XX1530GNc6U",
    "artist": "Electric Wizard",
    "title": "See You in Hell",
    "year": 2017,
    "director": "Marek Steven",
    "dur": 418,
    "views": 1732903,
    "pop": "Indie"
   },
   {
    "id": "FSySb9yGhdA",
    "artist": "Electric Wizard",
    "title": "Funeralopolis",
    "year": 2000,
    "type": "Visualizer",
    "dur": 524,
    "views": 1961428,
    "pop": "Indie"
   },
   {
    "id": "4rWsvW14u9o",
    "artist": "Electric Wizard",
    "title": "Dopethrone",
    "year": 2000,
    "type": "Visualizer",
    "dur": 637,
    "views": 1581970,
    "pop": "Indie"
   },
   {
    "id": "pV_6WYwYkr8",
    "artist": "Electric Wizard",
    "title": "We Hate You",
    "year": 2000,
    "type": "Visualizer",
    "dur": 309,
    "views": 483638,
    "pop": "Underground"
   },
   {
    "id": "K71wJXO6Fls",
    "artist": "Electric Wizard",
    "title": "Return Trip",
    "year": 1997,
    "type": "Visualizer",
    "dur": 603,
    "views": 436314,
    "pop": "Underground"
   },
   {
    "id": "hThAlY3Q2Kw",
    "artist": "Dead Can Dance",
    "title": "The Host of Seraphim",
    "year": 1988,
    "type": "Visualizer",
    "dur": 379,
    "views": 6789433,
    "pop": "Indie"
   },
   {
    "id": "ariSCwZp_Lc",
    "artist": "Dead Can Dance",
    "title": "Yulunga (Spirit Dance)",
    "year": 1993,
    "type": "Visualizer",
    "dur": 416,
    "views": 705926,
    "pop": "Underground"
   },
   {
    "id": "w5Oug2Iy3Mk",
    "artist": "Dead Can Dance",
    "title": "Cantara",
    "year": 1987,
    "type": "Visualizer",
    "dur": 353,
    "views": 204661,
    "pop": "Underground"
   },
   {
    "id": "MOUcFkKgprA",
    "artist": "Dead Can Dance",
    "title": "The Carnival Is Over",
    "year": 1993,
    "type": "Visualizer",
    "dur": 329,
    "views": 462153,
    "pop": "Underground"
   },
   {
    "id": "pgPLzgSvC-U",
    "artist": "Dead Can Dance",
    "title": "Sanvean",
    "year": 1994,
    "type": "Visualizer",
    "dur": 239,
    "views": 23641,
    "pop": "Dungeon"
   },
   {
    "id": "nj6YamxIv4o",
    "artist": "Merzbow",
    "title": "Woodpecker No. 1",
    "year": 1996,
    "type": "Visualizer",
    "dur": 403,
    "views": 197115,
    "pop": "Underground"
   },
   {
    "id": "02dYpw8Ac9o",
    "artist": "Merzbow",
    "title": "Spiral Blast",
    "year": 1996,
    "type": "Visualizer",
    "dur": 271,
    "views": 53300,
    "pop": "Dungeon"
   },
   {
    "id": "vya3Q9I12yc",
    "artist": "Merzbow",
    "title": "My Station Rock",
    "year": 1996,
    "type": "Visualizer",
    "dur": 295,
    "views": 26866,
    "pop": "Dungeon"
   },
   {
    "id": "-CpHe7xTpuY",
    "artist": "Merzbow",
    "title": "Worms Plastic Earthbound",
    "year": 1996,
    "type": "Visualizer",
    "dur": 1493,
    "views": 32014,
    "pop": "Dungeon"
   },
   {
    "id": "QDI5rg4ggyc",
    "artist": "Pharmakon",
    "title": "Crawling on Bruised Knees",
    "year": 2013,
    "dur": 396,
    "views": 27603,
    "pop": "Dungeon"
   },
   {
    "id": "OMQK8yYuGKs",
    "artist": "Pharmakon",
    "title": "Ache",
    "year": 2013,
    "dur": 424,
    "views": 11914,
    "pop": "Dungeon"
   },
   {
    "id": "Q3ixwADEPBM",
    "artist": "Pharmakon",
    "title": "Pitted",
    "year": 2013,
    "dur": 359,
    "views": 7528,
    "pop": "Dungeon"
   },
   {
    "id": "ufAaT-1ys34",
    "artist": "Pharmakon",
    "title": "Milkweed / It Hangs Heavy",
    "year": 2013,
    "dur": 435,
    "views": 18522,
    "pop": "Dungeon"
   },
   {
    "id": "UUeFkP9jTpM",
    "artist": "Pharmakon",
    "title": "Primitive Struggle",
    "year": 2014,
    "dur": 130,
    "views": 4700,
    "pop": "Dungeon"
   },
   {
    "id": "FF2k0w8qEfY",
    "artist": "Pharmakon",
    "title": "Body Betrays Itself",
    "year": 2014,
    "dur": 305,
    "views": 17268,
    "pop": "Dungeon"
   },
   {
    "id": "ivsyrwVSvCg",
    "artist": "Pharmakon",
    "title": "Vacuum",
    "year": 2014,
    "dur": 92,
    "views": 8402,
    "pop": "Dungeon"
   },
   {
    "id": "DFgZqSDRHFI",
    "artist": "Pharmakon",
    "title": "Bestial Burden (short film)",
    "year": 2014,
    "director": "Nina Hartmann & Margaret Chardiet",
    "dur": 962,
    "views": 20113,
    "pop": "Dungeon"
   },
   {
    "id": "unew_Dxz_3c",
    "artist": "Pharmakon",
    "title": "WITHER AND WARP",
    "year": 2024,
    "dur": 520,
    "views": 7463,
    "pop": "Dungeon"
   },
   {
    "id": "uJy3oyjV2io",
    "artist": "Pharmakon",
    "title": "METHANAL DOLL",
    "year": 2024,
    "dur": 321,
    "views": 2864,
    "pop": "Dungeon"
   },
   {
    "id": "LkiQF6hZEmQ",
    "artist": "Lana Del Rabies",
    "title": "He Won't Speak My Name",
    "year": 2016,
    "dur": 182,
    "views": 1191,
    "pop": "Dungeon"
   },
   {
    "id": "4Nug0_QEQkQ",
    "artist": "Lana Del Rabies",
    "title": "Denial",
    "year": 2016,
    "dur": 143,
    "views": 1160,
    "pop": "Dungeon"
   },
   {
    "id": "bbwiZcMAjCQ",
    "artist": "Lana Del Rabies",
    "title": "Ghost",
    "year": 2018,
    "dur": 340,
    "views": 2667,
    "pop": "Dungeon"
   },
   {
    "id": "WeMQQDzmKno",
    "artist": "Lana Del Rabies",
    "title": "Vicious End",
    "year": 2018,
    "dur": 214,
    "views": 3602,
    "pop": "Dungeon"
   },
   {
    "id": "dnfJsCJG7B4",
    "artist": "Lana Del Rabies",
    "title": "Unwilling",
    "year": 2018,
    "dur": 216,
    "views": 2383,
    "pop": "Dungeon"
   },
   {
    "id": "5dyFFLtzYq4",
    "artist": "Lana Del Rabies",
    "title": "Hallowed is The Earth",
    "year": 2023,
    "dur": 273,
    "views": 16363,
    "pop": "Dungeon"
   },
   {
    "id": "nW5Jl96S8vc",
    "artist": "Lana Del Rabies",
    "title": "Prayers of Consequence",
    "year": 2023,
    "dur": 236,
    "views": 13155,
    "pop": "Dungeon"
   },
   {
    "id": "6akYGYyu33Y",
    "artist": "Lana Del Rabies",
    "title": "Master",
    "year": 2023,
    "dur": 453,
    "views": 2785,
    "pop": "Dungeon"
   },
   {
    "id": "xoguQNbdPH0",
    "artist": "Lana Del Rabies",
    "title": "Mourning",
    "year": 2023,
    "dur": 558,
    "views": 1699,
    "pop": "Dungeon"
   },
   {
    "id": "RvT9c9Je5tA",
    "artist": "Lana Del Rabies",
    "title": "Annihilate",
    "year": 2026,
    "director": "Lana Del Rabies / Sam An",
    "dur": 195,
    "views": 17415,
    "pop": "Dungeon"
   },
   {
    "id": "emL_ANlGvEw",
    "artist": "Throbbing Gristle",
    "title": "Zyklon B Zombie",
    "year": 1977,
    "dur": 232,
    "views": 7988,
    "pop": "Dungeon"
   },
   {
    "id": "WiWGzn39v54",
    "artist": "Throbbing Gristle",
    "title": "Hamburger Lady",
    "year": 1978,
    "dur": 250,
    "views": 133554,
    "pop": "Underground"
   },
   {
    "id": "XMHVfDT5CWg",
    "artist": "Throbbing Gristle",
    "title": "Subhuman",
    "year": 1978,
    "dur": 173,
    "views": 4485,
    "pop": "Dungeon"
   },
   {
    "id": "XvVjQNIpstQ",
    "artist": "Throbbing Gristle",
    "title": "United",
    "year": 1978,
    "dur": 244,
    "views": 10889,
    "pop": "Dungeon"
   },
   {
    "id": "T4e7zUZuvHs",
    "artist": "Throbbing Gristle",
    "title": "Hot on the Heels of Love",
    "year": 1979,
    "dur": 261,
    "views": 132188,
    "pop": "Underground"
   },
   {
    "id": "ipGtdaY7gxE",
    "artist": "Throbbing Gristle",
    "title": "Persuasion",
    "year": 1979,
    "dur": 394,
    "views": 46702,
    "pop": "Dungeon"
   },
   {
    "id": "P6rwX9pwpoI",
    "artist": "Throbbing Gristle",
    "title": "Convincing People",
    "year": 1979,
    "dur": 290,
    "views": 66878,
    "pop": "Dungeon"
   },
   {
    "id": "9MY4AUnZdpo",
    "artist": "Throbbing Gristle",
    "title": "What a Day",
    "year": 1979,
    "dur": 276,
    "views": 43778,
    "pop": "Dungeon"
   },
   {
    "id": "rRqRb-LIU6s",
    "artist": "Throbbing Gristle",
    "title": "Six Six Sixties",
    "year": 1979,
    "dur": 126,
    "views": 39032,
    "pop": "Dungeon"
   },
   {
    "id": "EeOOI5M9gtg",
    "artist": "Throbbing Gristle",
    "title": "Still Walking",
    "year": 1979,
    "dur": 289,
    "views": 58858,
    "pop": "Dungeon"
   },
   {
    "id": "vqnbC8WAACA",
    "artist": "Chris Carter",
    "title": "Solidit",
    "year": 1980,
    "dur": 231,
    "views": 5904,
    "pop": "Dungeon"
   },
   {
    "id": "BPez_Uu-iVk",
    "artist": "Chris Carter",
    "title": "Beat",
    "dur": 283,
    "views": 2707,
    "pop": "Dungeon"
   },
   {
    "id": "-biwRNJZWWo",
    "artist": "Chris Carter",
    "title": "Convicting People",
    "dur": 290,
    "views": 3347,
    "pop": "Dungeon"
   },
   {
    "id": "PMV5vkA6TEM",
    "artist": "Chris Carter",
    "title": "Durlin",
    "year": 2018,
    "dur": 178,
    "views": 2716,
    "pop": "Dungeon"
   },
   {
    "id": "ZSueu7SWrFc",
    "artist": "Chris Carter",
    "title": "Modularity",
    "year": 2018,
    "dur": 289,
    "views": 8771,
    "pop": "Dungeon"
   },
   {
    "id": "_hhQRC0piPo",
    "artist": "Chris Carter",
    "title": "Arts Vetus",
    "year": 2018,
    "dur": 179,
    "views": 1216,
    "pop": "Dungeon"
   },
   {
    "id": "hVacWMJurbM",
    "artist": "Chris Carter",
    "title": "Lab Test",
    "year": 2018,
    "dur": 195,
    "views": 2061,
    "pop": "Dungeon"
   },
   {
    "id": "29WBZTecFEw",
    "artist": "Chris Carter",
    "title": "Uysring (Daniel Avery Remix)",
    "year": 2018,
    "dur": 404,
    "views": 4863,
    "pop": "Dungeon"
   },
   {
    "id": "4GVrjeOyOHU",
    "artist": "Chris Carter",
    "title": "Blissters (Radiophonic Workshop Remix)",
    "year": 2018,
    "dur": 198,
    "views": 1702,
    "pop": "Dungeon"
   },
   {
    "id": "9RpWRQ1V_BA",
    "artist": "Coil",
    "title": "Red Queen",
    "year": 1999,
    "dur": 658,
    "views": 29101,
    "pop": "Dungeon"
   },
   {
    "id": "bGuQbRFxZ74",
    "artist": "Coil",
    "title": "Are You Shivering?",
    "year": 1999,
    "dur": 577,
    "views": 55362,
    "pop": "Dungeon"
   },
   {
    "id": "NJwXooDlpNk",
    "artist": "Coil",
    "title": "The Dreamer Is Still Asleep",
    "year": 1999,
    "dur": 600,
    "views": 39505,
    "pop": "Dungeon"
   },
   {
    "id": "kI8Jf4rQdY0",
    "artist": "Coil",
    "title": "Fire of the Mind",
    "year": 2005,
    "dur": 314,
    "views": 197908,
    "pop": "Underground"
   },
   {
    "id": "W5zlA1xmuno",
    "artist": "Coil",
    "title": "The Last Amethyst Deceiver",
    "year": 2005,
    "dur": 612,
    "views": 89816,
    "pop": "Dungeon"
   },
   {
    "id": "6wEtG9sEpQI",
    "artist": "Coil",
    "title": "Tattooed Man",
    "year": 2005,
    "dur": 394,
    "views": 124110,
    "pop": "Underground"
   },
   {
    "id": "oQzbEfHqoSg",
    "artist": "Coil",
    "title": "Triple Sun",
    "year": 2005,
    "dur": 227,
    "views": 117147,
    "pop": "Underground"
   },
   {
    "id": "fnDQWVu2G6s",
    "artist": "Coil",
    "title": "It's in My Blood",
    "year": 2005,
    "dur": 292,
    "views": 59024,
    "pop": "Dungeon"
   },
   {
    "id": "5u7e5_ACHuc",
    "artist": "Coil",
    "title": "Heaven's Blade",
    "year": 2005,
    "dur": 254,
    "views": 53535,
    "pop": "Dungeon"
   },
   {
    "id": "6lDCNHJqZ84",
    "artist": "Coil",
    "title": "Going Up",
    "year": 2005,
    "dur": 510,
    "views": 233577,
    "pop": "Underground"
   },
   {
    "id": "HpMHH_W8G9s",
    "artist": "Anna von Hausswolff",
    "title": "Stardust",
    "year": 2025,
    "dur": 406,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "UKqqRhscRIQ",
    "artist": "Anna von Hausswolff",
    "title": "Struggle with the Beast (live at Way Out West)",
    "year": 2026,
    "type": "Live performance",
    "dur": 570,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Nre0hcDz5TI",
    "artist": "Anna von Hausswolff",
    "title": "The Mysterious Vanishing of Electra",
    "year": 2018,
    "dur": 368,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "dMcrDG-De8c",
    "artist": "Anna von Hausswolff",
    "title": "Ugly and Vengeful (official live video)",
    "year": 2018,
    "type": "Live performance",
    "dur": 1160,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Rzzx_6ivTB0",
    "artist": "Anna von Hausswolff",
    "title": "Mountains Crave",
    "year": 2012,
    "dur": 255,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Fr9_3vHuoBA",
    "artist": "Anna von Hausswolff",
    "title": "Epitaph of Theodor",
    "year": 2012,
    "dur": 334,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "jTfCvMEG8e4",
    "artist": "Emma Ruth Rundle",
    "title": "Enough",
    "year": 2026,
    "dur": 389,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "6vtnNt9TTMA",
    "artist": "Emma Ruth Rundle",
    "title": "In My Afterlife",
    "year": 2023,
    "dur": 310,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "OPZNE0_gnH0",
    "artist": "Emma Ruth Rundle",
    "title": "The Company",
    "year": 2021,
    "dur": 256,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Pn12FvaaRMI",
    "artist": "Emma Ruth Rundle",
    "title": "Blooms of Oblivion",
    "year": 2021,
    "dur": 369,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "GtMi0c7ka5s",
    "artist": "Emma Ruth Rundle",
    "title": "You Don't Have to Cry",
    "year": 2019,
    "dur": 353,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "wDlJ7BBPJw0",
    "artist": "Emma Ruth Rundle",
    "title": "Real Big Sky",
    "year": 2016,
    "dur": 526,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "RVtwUxQ1TeA",
    "artist": "Zola Jesus",
    "title": "Siphon",
    "year": 2017,
    "dur": 230,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "S4s-kGT5bFo",
    "artist": "Zola Jesus",
    "title": "Exhumed",
    "year": 2017,
    "dur": 228,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "KHX1dU3f8qU",
    "artist": "Zola Jesus",
    "title": "Nail",
    "year": 2015,
    "dur": 188,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "As-issfZ2-Q",
    "artist": "Zola Jesus",
    "title": "Dangerous Days",
    "year": 2014,
    "dur": 240,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "qHRFqjGCUvU",
    "artist": "Zola Jesus",
    "title": "Seekir",
    "year": 2012,
    "dur": 225,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "HY9WUZZrTpw",
    "artist": "Zola Jesus",
    "title": "Vessel",
    "year": 2011,
    "dur": 318,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "ah8QWamNXWk",
    "artist": "Zola Jesus",
    "title": "Night",
    "year": 2010,
    "dur": 237,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "v1dJ14oOous",
    "artist": "Gazelle Twin",
    "title": "Glory",
    "year": 2018,
    "dur": 311,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "anM7ZcNBoFw",
    "artist": "Gazelle Twin",
    "title": "Hobby Horse",
    "year": 2018,
    "dur": 246,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "opfewQ2eab8",
    "artist": "Gazelle Twin",
    "title": "Exorcise",
    "year": 2014,
    "dur": 278,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "NMiPD6EqbyQ",
    "artist": "Gazelle Twin",
    "title": "Anti Body",
    "year": 2014,
    "dur": 213,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "O-MYIR407r0",
    "artist": "Gazelle Twin",
    "title": "GUTS",
    "year": 2014,
    "dur": 184,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "t01dYTecfS8",
    "artist": "Gazelle Twin",
    "title": "I Am Shell I Am Bone",
    "year": 2011,
    "dur": 290,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "534uNzGoR1s",
    "artist": "Daughters",
    "title": "Less Sex",
    "year": 2018,
    "dur": 336,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "tSl4w6PXVbY",
    "artist": "Daughters",
    "title": "Satan in the Wait",
    "year": 2018,
    "dur": 427,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "yIgp8XglX3s",
    "artist": "Divide and Dissolve",
    "title": "Withholding",
    "year": 2025,
    "dur": 200,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "8QNy4Gq-B7E",
    "artist": "Divide and Dissolve",
    "title": "Grief",
    "year": 2025,
    "dur": 86,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "35RyOQhTqzI",
    "artist": "Divide and Dissolve",
    "title": "Provenance",
    "year": 2025,
    "dur": 289,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "XjoPfrzqdos",
    "artist": "Divide and Dissolve",
    "title": "Want",
    "year": 2023,
    "dur": 124,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Eht6ylrIuJQ",
    "artist": "Divide and Dissolve",
    "title": "Indignation",
    "year": 2023,
    "dur": 403,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "VmnyHU5NwH0",
    "artist": "Divide and Dissolve",
    "title": "Blood Quantum",
    "year": 2023,
    "dur": 295,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "H9U5v4Y8fYI",
    "artist": "King Dude",
    "title": "Forty Fives Say Six Six Six",
    "year": 2020,
    "dur": 166,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "O4Piq0sEqUg",
    "artist": "King Dude",
    "title": "Deal With the Devil",
    "year": 2016,
    "dur": 361,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "5kiOQHwqqZQ",
    "artist": "King Dude",
    "title": "Death Won't Take Me",
    "year": 2015,
    "dur": 275,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "6vIoQA0tIh0",
    "artist": "King Dude",
    "title": "I Know You're Mine",
    "year": 2012,
    "dur": 68,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "J28EsJOYIjc",
    "artist": "King Dude",
    "title": "Holy Land",
    "year": 2012,
    "dur": 207,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "PdkcZlmwrYw",
    "artist": "Boris",
    "title": "She Is Burning",
    "year": 2022,
    "dur": 246,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "x-LM2XaU1LE",
    "artist": "Boris",
    "title": "Beyond Good and Evil",
    "year": 2022,
    "dur": 246,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "LplwOft0d44",
    "artist": "Boris",
    "title": "Drowning by Numbers",
    "year": 2021,
    "dur": 296,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "SPUtiYRGy9Q",
    "artist": "Boris",
    "title": "Not Surprised (with Uniform)",
    "year": 2023,
    "dur": 314,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "uaupeaPVavs",
    "artist": "Backxwash",
    "title": "Only Dust Remains",
    "year": 2025,
    "dur": 280,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "ay22L0-8xxc",
    "artist": "Backxwash",
    "title": "Wake Up",
    "year": 2024,
    "dur": 437,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "tMZeCnJNTWY",
    "artist": "Esben and the Witch",
    "title": "A Kaleidoscope",
    "year": 2023,
    "dur": 321,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Sj_pyCMvX4s",
    "artist": "Esben and the Witch",
    "title": "True Mirror",
    "year": 2023,
    "dur": 298,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "HRBlcefrWbs",
    "artist": "Esben and the Witch",
    "title": "The Wolf's Sun",
    "year": 2016,
    "dur": 679,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "cnfx0cij2rw",
    "artist": "Esben and the Witch",
    "title": "When That Head Splits",
    "year": 2013,
    "dur": 272,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "w61LU6AvvPo",
    "artist": "Esben and the Witch",
    "title": "Deathwaltz",
    "year": 2013,
    "dur": 298,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "VP0Nv_ivTaw",
    "artist": "Esben and the Witch",
    "title": "Marching Song",
    "year": 2010,
    "dur": 240,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "WvgixsYAUvE",
    "artist": "Witch Club Satan",
    "title": "You Wildflower",
    "year": 2025,
    "type": "Music video",
    "dur": 216,
    "views": 331011,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "4Ls7yOBaEp0",
    "artist": "Witch Club Satan",
    "title": "Fresh Blood, Fresh Pussy",
    "year": 2024,
    "type": "Music video",
    "dur": 247,
    "views": 186835,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "__H6LvwmZ4M",
    "artist": "Witch Club Satan",
    "title": "Blod",
    "year": 2023,
    "type": "Music video",
    "dur": 161,
    "views": 206916,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "HhY98JxFxOA",
    "artist": "Witch Club Satan",
    "title": "Hysteria",
    "year": 2022,
    "type": "Music video",
    "dur": 217,
    "views": 69640,
    "from": "2026-12-09T13:50:00Z"
   },
   {
    "id": "8j6ITxbzktE",
    "artist": "Witch Club Satan",
    "title": "Live in St. Paul, Minnesota (Hi8 tour film)",
    "year": 2026,
    "type": "Live performance",
    "dur": 2328,
    "views": 75272,
    "from": "2026-12-09T13:50:00Z"
   }
  ]
 },
 {
  "id": "strobe",
  "name": "Strobe",
  "tagline": "Techno sets.",
  "curator": "",
  "theme": {
   "bg": "#f4f4f4",
   "ink": "#0a0a0a",
   "logo": "expanded",
   "accent": "#0a0a0a",
   "bgFade": 0.45,
   "bgImage": "bg/strobe.gif",
   "logoInk": "#000000",
   "logoTexture": true
  },
  "videos": [
   {
    "id": "VEaVhHxDIzY",
    "artist": "Jeff Mills",
    "title": "The Bells",
    "year": 2017,
    "type": "Visualizer",
    "dur": 286,
    "views": 169443,
    "pop": "Underground"
   },
   {
    "id": "BxswjGQvqX8",
    "artist": "Paula Temple",
    "title": "Hybrid live set, Dour 2016",
    "year": 2016,
    "type": "Live set",
    "dur": 126,
    "views": 12168,
    "pop": "Dungeon"
   },
   {
    "id": "Ww9VtKqprUY",
    "artist": "Surgeon",
    "title": "Boiler Room x Dekmantel (live)",
    "year": 2014,
    "type": "Live set",
    "dur": 3297,
    "views": 957572,
    "pop": "Underground"
   },
   {
    "id": "NUOlLkVfjDE",
    "artist": "Blawan",
    "title": "Boiler Room London",
    "year": 2012,
    "type": "Live set",
    "dur": 3931,
    "views": 579349,
    "pop": "Underground"
   },
   {
    "id": "ZyOqiIKoMQw",
    "artist": "Ellen Allien",
    "title": "Boiler Room Berlin",
    "year": 2012,
    "type": "Live set",
    "dur": 4247,
    "views": 800476,
    "pop": "Underground"
   },
   {
    "id": "ic7P_qWkdE8",
    "artist": "Marcel Dettmann",
    "title": "Boiler Room Berlin",
    "year": 2012,
    "type": "Live set",
    "dur": 3564,
    "views": 629726,
    "pop": "Underground"
   },
   {
    "id": "1Ndpi6xph_U",
    "artist": "Robert Hood",
    "title": "Junction 2: Connections",
    "year": 2020,
    "type": "Live set",
    "dur": 6364,
    "views": 20620,
    "pop": "Dungeon"
   },
   {
    "id": "vQANrgpnztw",
    "artist": "SPFDJ",
    "title": "Boiler Room Berlin: Intrepid Skin",
    "year": 2022,
    "type": "Live set",
    "dur": 3417,
    "views": 1808495,
    "pop": "Indie"
   },
   {
    "id": "XyUmOeBUasA",
    "artist": "DVS1",
    "title": "Boiler Room x Decibel Festival",
    "year": 2012,
    "type": "Live set",
    "dur": 2984,
    "views": 597660,
    "pop": "Underground"
   },
   {
    "id": "jQRI3b2SX8c",
    "artist": "Len Faki",
    "title": "Boiler Room Berlin",
    "year": 2014,
    "type": "Live set",
    "dur": 5573,
    "views": 9106638,
    "pop": "Indie"
   },
   {
    "id": "WiOG0Ov12wY",
    "artist": "Rødhåd",
    "title": "Boiler Room Berlin 5th Birthday",
    "year": 2015,
    "type": "Live set",
    "dur": 3535,
    "views": 639059,
    "pop": "Underground"
   },
   {
    "id": "Ko0hAh1iriE",
    "artist": "VTSS",
    "title": "Boiler Room x Dekmantel",
    "year": 2022,
    "type": "Live set",
    "dur": 3706,
    "views": 1581923,
    "pop": "Indie"
   },
   {
    "id": "E4lxtEzoQ3c",
    "artist": "Kobosil",
    "title": "Boiler Room Berlin",
    "year": 2013,
    "type": "Live set",
    "dur": 3576,
    "views": 95795,
    "pop": "Dungeon"
   },
   {
    "id": "bTcAdNWqR_s",
    "artist": "Héctor Oaks",
    "title": "Boiler Room x Instytut",
    "year": 2021,
    "type": "Live set",
    "dur": 3582,
    "views": 641565,
    "pop": "Underground"
   },
   {
    "id": "RLkhnHkaSAE",
    "artist": "Dax J",
    "title": "Boiler Room x Eristoff \"Into the Dark\"",
    "year": 2018,
    "type": "Live set",
    "dur": 7279,
    "views": 1074016,
    "pop": "Indie"
   },
   {
    "id": "FdOfhuYW_OI",
    "artist": "Tham",
    "title": "Hoer x Griessmuehle - Tham / December 31 / 3pm-4pm",
    "year": 2020,
    "dur": 3615,
    "views": 4924566,
    "pop": "Indie"
   },
   {
    "id": "w0qeZ1fpWwU",
    "artist": "The Brvtalist (Mercury 200)",
    "title": "HÖR Berlin, February 2020",
    "year": 2020,
    "type": "Live set",
    "dur": 3582,
    "views": 1702996,
    "pop": "Indie"
   },
   {
    "id": "cQzr_eteoa8",
    "artist": "Private Persons (Locked Club)",
    "title": "HÖR Berlin, October 2019",
    "year": 2019,
    "type": "Live set",
    "dur": 3728,
    "views": 1678995,
    "pop": "Indie"
   },
   {
    "id": "5lthiQoQiRA",
    "artist": "SPFDJ",
    "title": "HÖR Berlin: Herrensauna showcase, July 2020",
    "year": 2020,
    "type": "Live set",
    "dur": 3506,
    "views": 743753,
    "pop": "Underground"
   },
   {
    "id": "A1omqHbZKqg",
    "artist": "Elen Payne",
    "title": "HÖR Berlin: Cruelmachine showcase, July 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3352,
    "views": 433785,
    "pop": "Underground"
   },
   {
    "id": "cfFrWPL9Acg",
    "artist": "Rebekah",
    "title": "HÖR Berlin: Go Hard or Go Hardcore showcase, 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3345,
    "views": 266941,
    "pop": "Underground"
   },
   {
    "id": "2uxyN1WMvMU",
    "artist": "BLANKA",
    "title": "HÖR Berlin: Room Trax showcase, 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3337,
    "views": 226145,
    "pop": "Underground"
   },
   {
    "id": "AOzdoA35oY0",
    "artist": "KUKO",
    "title": "HÖR Berlin: Adrenaline showcase, October 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3280,
    "views": 637707,
    "pop": "Underground"
   },
   {
    "id": "zOyRFv7MdnY",
    "artist": "Laure Croft",
    "title": "HÖR Berlin, February 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3308,
    "views": 127935,
    "pop": "Underground"
   },
   {
    "id": "nEL1SWIX_9k",
    "artist": "Mindmistake",
    "title": "HÖR Berlin: Go Hard or Go Hardcore showcase, April 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3360,
    "views": 677603,
    "pop": "Underground"
   },
   {
    "id": "e47mfhwFwuo",
    "artist": "Héctor Oaks",
    "title": "HÖR Berlin, May 2025",
    "year": 2025,
    "type": "Live set",
    "dur": 3353,
    "views": 257048,
    "pop": "Underground",
    "until": "2026-12-08T21:04:00Z"
   },
   {
    "id": "biC8Ril1sNE",
    "artist": "Tigerhead",
    "title": "HÖR Berlin, 2025",
    "year": 2025,
    "type": "Live set",
    "dur": 3339,
    "views": 61101,
    "pop": "Dungeon"
   },
   {
    "id": "cfVwQQHEgwQ",
    "artist": "Ancient Methods",
    "title": "HÖR Berlin, November 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3250,
    "views": 49750,
    "pop": "Dungeon"
   },
   {
    "id": "-QHfM2cXjAo",
    "artist": "Elen Payne",
    "title": "HÖR Berlin: Kindcrime showcase, December 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3488,
    "views": 506193,
    "pop": "Underground"
   },
   {
    "id": "MaOSVCO3FWc",
    "artist": "Kaufmann",
    "title": "HÖR Berlin: Carbon showcase, 2025",
    "year": 2025,
    "type": "Live set",
    "dur": 3345,
    "views": 118084,
    "pop": "Underground"
   },
   {
    "id": "MQ_DPeYrsJc",
    "artist": "Jane",
    "title": "HÖR Berlin: Cruelmachine showcase, July 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3354,
    "views": 55641,
    "pop": "Dungeon"
   },
   {
    "id": "6nDp9Qw7HSo",
    "artist": "Franky B",
    "title": "HÖR Berlin: Go Hard or Go Hardcore showcase, 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3252,
    "views": 55877,
    "pop": "Dungeon"
   },
   {
    "id": "GKiRe-rPOEY",
    "artist": "Angioma",
    "title": "HÖR Berlin: Room Trax showcase, 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3325,
    "views": 7318,
    "pop": "Dungeon"
   },
   {
    "id": "OkIpjnWj1_0",
    "artist": "Volpe",
    "title": "HÖR Berlin: Room Trax showcase, 2024",
    "year": 2024,
    "type": "Live set",
    "dur": 3235,
    "views": 16252,
    "pop": "Dungeon"
   },
   {
    "id": "WvyvwlowHWM",
    "artist": "Yousuke Yukimatsu",
    "title": "HÖR Berlin: Midnight Shift showcase",
    "type": "Live set",
    "dur": 3258,
    "views": 5549444,
    "pop": "Indie"
   },
   {
    "id": "bC9_OKu6nBQ",
    "artist": "Function",
    "title": "Boiler Room Berlin live set",
    "year": 2014,
    "type": "Live set",
    "dur": 4210,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "LkY8BZMOHrI",
    "artist": "Etapp Kyle",
    "title": "HÖR Berlin, October 2021",
    "year": 2021,
    "type": "Live set",
    "dur": 3218,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "aq49MJa_J50",
    "artist": "Nastya Muravyova",
    "title": "Boiler Room Kyiv x Cxema",
    "year": 2018,
    "type": "Live set",
    "dur": 3936,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "x9VYKrtziSg",
    "artist": "Sama' Abdulhadi",
    "title": "Boiler Room: Palestine",
    "year": 2018,
    "type": "Live set",
    "dur": 3536,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "JB_ak949TgE",
    "artist": "Dasha Rush",
    "title": "Paral·lel Festival 2026",
    "year": 2026,
    "type": "Live set",
    "dur": 10853,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "SFe1gfRb8xo",
    "artist": "CLTX b2b Sara Landry",
    "title": "BCCO Tower Invites #4",
    "year": 2022,
    "type": "Live set",
    "dur": 3525,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "yf0k7kquvmw",
    "artist": "Rrose",
    "title": "Technokunst 001 release event, Kassa Budapest",
    "year": 2025,
    "type": "Live set",
    "dur": 7409,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "t4lr-wDisS0",
    "artist": "Phase Fatale",
    "title": "SECTION., September 2025",
    "year": 2025,
    "type": "Live set",
    "dur": 3705,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "_UYEOeyRm4E",
    "artist": "SNTS",
    "title": "Boiler Room Berlin live set",
    "year": 2015,
    "type": "Live set",
    "dur": 3795,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "cvwbwu-hXyY",
    "artist": "She's Hearing Voices",
    "title": "HÖR Berlin: aufnahme + wiedergabe 15 years, February 2026",
    "year": 2026,
    "type": "Live set",
    "dur": 3167,
    "views": 10215,
    "from": "2026-12-09T13:50:00Z"
   }
  ]
 },
 {
  "id": "robots",
  "name": "Robots",
  "tagline": "Electro.",
  "curator": "",
  "theme": {
   "bg": "#2130ff",
   "ink": "#f4f6ff",
   "logo": "pixel",
   "accent": "#d8ff2e",
   "bgFade": 0.35,
   "bgImage": "bg/robots.gif"
  },
  "videos": [
   {
    "id": "OFoxh3dhp_Y",
    "artist": "DJ Assault",
    "title": "Sex On The Beach",
    "dur": 219,
    "views": 345772,
    "pop": "Underground"
   },
   {
    "id": "68d8GRgiec4",
    "artist": "Kraftwerk",
    "title": "The Robots",
    "year": 1978,
    "type": "Visualizer",
    "dur": 373,
    "views": 2869060,
    "pop": "Indie"
   },
   {
    "id": "Bh9I5k8NeeE",
    "artist": "Cybotron",
    "title": "Clear",
    "year": 1983,
    "type": "Visualizer",
    "dur": 292,
    "views": 8009,
    "pop": "Dungeon"
   },
   {
    "id": "9J3lwZjHenA",
    "artist": "Afrika Bambaataa & The Soulsonic Force",
    "title": "Planet Rock",
    "year": 1982,
    "dur": 239,
    "views": 21823127,
    "pop": "Mainstream"
   },
   {
    "id": "6mGD2oIlzN4",
    "artist": "Egyptian Lover",
    "title": "Egypt, Egypt",
    "year": 1984,
    "dur": 408,
    "views": 1076,
    "pop": "Dungeon"
   },
   {
    "id": "OdJy_g1G7Ho",
    "artist": "Helena Hauff",
    "title": "Boiler Room x Dekmantel",
    "year": 2017,
    "type": "Live set",
    "dur": 3462,
    "views": 1056607,
    "pop": "Indie"
   },
   {
    "id": "4913D3PgkhM",
    "artist": "DJ Stingray",
    "title": "Boiler Room x Dekmantel",
    "year": 2016,
    "type": "Live set",
    "dur": 3424,
    "views": 144032,
    "pop": "Underground"
   },
   {
    "id": "oRSijEW_cDM",
    "artist": "Gesaffelstein",
    "title": "Pursuit",
    "year": 2013,
    "dur": 210,
    "views": 10731266,
    "pop": "Mainstream"
   },
   {
    "id": "qmsbP13xu6k",
    "artist": "Mr. Oizo",
    "title": "Flat Beat",
    "year": 1999,
    "director": "Quentin Dupieux",
    "dur": 187,
    "views": 74336552,
    "pop": "Mainstream"
   },
   {
    "id": "0S43IwBF0uM",
    "artist": "The Chemical Brothers",
    "title": "Star Guitar",
    "year": 2002,
    "director": "Michel Gondry",
    "dur": 239,
    "views": 16232719,
    "pop": "Mainstream"
   },
   {
    "id": "grGqWwGAdq8",
    "artist": "Dopplereffekt",
    "title": "Live at the British Library",
    "year": 2023,
    "type": "Live set",
    "dur": 277,
    "views": 1228,
    "pop": "Dungeon"
   },
   {
    "id": "GHhD4PD75zY",
    "artist": "Herbie Hancock",
    "title": "Rockit",
    "year": 1983,
    "director": "Godley & Creme",
    "dur": 203,
    "views": 19773431,
    "pop": "Mainstream"
   },
   {
    "id": "Yxep-gS-Btg",
    "artist": "Yellow Magic Orchestra",
    "title": "Rydeen",
    "year": 1980,
    "dur": 258,
    "views": 7925827,
    "pop": "Indie"
   },
   {
    "id": "3dS-9iHxpl4",
    "artist": "Model 500",
    "title": "Live, Boiler Room x Eristoff",
    "year": 2019,
    "type": "Live set",
    "dur": 3388,
    "views": 37608,
    "pop": "Dungeon"
   },
   {
    "id": "WU9NnK6-CaI",
    "artist": "Aux 88",
    "title": "Live @ Kontaktor",
    "year": 2019,
    "type": "Live set",
    "dur": 3363,
    "views": 38590,
    "pop": "Dungeon"
   },
   {
    "id": "D2IQakYHsnE",
    "artist": "Anthony Rother",
    "title": "Live 2019 (Electro)",
    "year": 2019,
    "type": "Live set",
    "dur": 3819,
    "views": 56480,
    "pop": "Dungeon"
   },
   {
    "id": "TvD90NRDM-o",
    "artist": "Legowelt",
    "title": "808 Live Set, Boiler Room Santiago",
    "year": 2018,
    "type": "Live set",
    "dur": 3784,
    "views": 319718,
    "pop": "Underground"
   },
   {
    "id": "u3pNroSUBbA",
    "artist": "Galaxian",
    "title": "Boiler Room live set",
    "type": "Live set",
    "dur": 3402,
    "views": 20178,
    "pop": "Dungeon"
   },
   {
    "id": "ep4-fFfEahE",
    "artist": "Ceephax Acid Crew",
    "title": "Boiler Room Manchester Live Set",
    "year": 2017,
    "type": "Live set",
    "dur": 3632,
    "views": 269286,
    "pop": "Underground"
   },
   {
    "id": "5J7AOS_7_uk",
    "artist": "Zapp & Roger",
    "title": "More Bounce to the Ounce (live 1998)",
    "year": 1998,
    "type": "Live performance",
    "dur": 205,
    "views": 73149,
    "pop": "Dungeon"
   },
   {
    "id": "tIAZTV_sYtk",
    "artist": "I-F",
    "title": "Space Invaders Are Smoking Grass",
    "dur": 367,
    "views": 1201963,
    "pop": "Indie"
   },
   {
    "id": "zz3-ZUG4_18",
    "artist": "Daft Punk",
    "title": "Rollin' & Scratchin' (live, Los Angeles 1997)",
    "dur": 518,
    "views": 131653,
    "pop": "Underground"
   },
   {
    "id": "VubH7FuW6TQ",
    "artist": "Daft Punk",
    "title": "Indo Silver Club",
    "dur": 275,
    "views": 1253958,
    "pop": "Indie"
   },
   {
    "id": "mmi60Bd4jSs",
    "artist": "Daft Punk",
    "title": "Da Funk",
    "year": 1997,
    "director": "Spike Jonze",
    "dur": 334,
    "views": 41558548,
    "pop": "Mainstream"
   },
   {
    "id": "K0HSD_i2DvA",
    "artist": "Daft Punk",
    "title": "Around the World",
    "year": 1997,
    "director": "Michel Gondry",
    "dur": 242,
    "views": 142990649,
    "pop": "Mainstream"
   },
   {
    "id": "DBHipNYuAZk",
    "artist": "Daft Punk",
    "title": "Burnin'",
    "year": 1997,
    "director": "Seb Janiak",
    "dur": 225,
    "views": 7147308,
    "pop": "Indie"
   },
   {
    "id": "uURB-vo9rZ4",
    "artist": "Daft Punk",
    "title": "Revolution 909",
    "year": 1998,
    "director": "Roman Coppola",
    "dur": 234,
    "views": 12512375,
    "pop": "Mainstream"
   },
   {
    "id": "6TOXw9zQCAc",
    "artist": "Daft Punk",
    "title": "Fresh",
    "year": 1998,
    "dur": 242,
    "views": 2636139,
    "pop": "Indie"
   },
   {
    "id": "FGBhQbmPwH8",
    "artist": "Daft Punk",
    "title": "One More Time",
    "year": 2000,
    "director": "Leiji Matsumoto",
    "dur": 321,
    "views": 627365691,
    "pop": "Mainstream"
   },
   {
    "id": "L93-7vRfxNs",
    "artist": "Daft Punk",
    "title": "Aerodynamic",
    "year": 2001,
    "director": "Leiji Matsumoto",
    "dur": 213,
    "views": 50767578,
    "pop": "Mainstream"
   },
   {
    "id": "FxzBvqY5PP0",
    "artist": "Daft Punk",
    "title": "Digital Love",
    "year": 2001,
    "director": "Leiji Matsumoto",
    "dur": 265,
    "views": 36760093,
    "pop": "Mainstream"
   },
   {
    "id": "gAjR4_CbPpQ",
    "artist": "Daft Punk",
    "title": "Harder, Better, Faster, Stronger",
    "year": 2001,
    "director": "Leiji Matsumoto",
    "dur": 223,
    "views": 164729521,
    "pop": "Mainstream"
   },
   {
    "id": "sOS9aOIXPEk",
    "artist": "Daft Punk",
    "title": "Something About Us",
    "year": 2003,
    "director": "Leiji Matsumoto",
    "dur": 228,
    "views": 112139680,
    "pop": "Mainstream"
   },
   {
    "id": "dKJfJMMsqX4",
    "artist": "Daft Punk",
    "title": "Face to Face",
    "year": 2003,
    "director": "Leiji Matsumoto",
    "dur": 238,
    "views": 27639865,
    "pop": "Mainstream"
   },
   {
    "id": "sFZjqVnWBhc",
    "artist": "Daft Punk",
    "title": "Robot Rock",
    "year": 2005,
    "director": "Daft Punk",
    "dur": 197,
    "views": 63518084,
    "pop": "Mainstream"
   },
   {
    "id": "D8K90hX4PrE",
    "artist": "Daft Punk",
    "title": "Technologic",
    "year": 2005,
    "director": "Daft Punk",
    "dur": 176,
    "views": 43196407,
    "pop": "Mainstream"
   },
   {
    "id": "StACmxSQKY8",
    "artist": "Daft Punk",
    "title": "Television Rules the Nation",
    "year": 2005,
    "dur": 193,
    "views": 1730959,
    "pop": "Indie"
   },
   {
    "id": "QwRlt1XyOg0",
    "artist": "Daft Punk",
    "title": "The Prime Time of Your Life",
    "year": 2006,
    "director": "Tony Gardner",
    "dur": 245,
    "views": 4235782,
    "pop": "Indie"
   },
   {
    "id": "a5uQMwRMHcs",
    "artist": "Daft Punk",
    "title": "Instant Crush (feat. Julian Casablancas)",
    "year": 2013,
    "director": "Warren Fu",
    "dur": 340,
    "views": 921699990,
    "pop": "Mainstream"
   },
   {
    "id": "NF-kLy44Hls",
    "artist": "Daft Punk",
    "title": "Lose Yourself to Dance (feat. Pharrell Williams & Nile Rodgers)",
    "year": 2013,
    "dur": 250,
    "views": 253796339,
    "pop": "Mainstream"
   },
   {
    "id": "ZbbTmR6Xaag",
    "artist": "Daft Punk",
    "title": "Contact",
    "year": 2025,
    "director": "Epic Games & Magnopus",
    "dur": 288,
    "views": 4032662,
    "pop": "Indie"
   },
   {
    "id": "GEnx9xS79Lc",
    "artist": "Kraftwerk",
    "title": "The Model",
    "year": 1978,
    "dur": 219,
    "views": 5682239,
    "pop": "Indie"
   },
   {
    "id": "QVKs1gIIjyk",
    "artist": "Kraftwerk",
    "title": "Computer Love",
    "year": 1981,
    "dur": 251,
    "views": 6907,
    "pop": "Dungeon"
   },
   {
    "id": "6ozWOe9WEU8",
    "artist": "Kraftwerk",
    "title": "Pocket Calculator",
    "year": 1981,
    "dur": 232,
    "views": 68603,
    "pop": "Dungeon"
   },
   {
    "id": "rTe7U92ecX8",
    "artist": "Kraftwerk",
    "title": "Tour de France",
    "year": 1983,
    "dur": 193,
    "views": 662125,
    "pop": "Underground"
   },
   {
    "id": "JNl6-Lt6ETY",
    "artist": "Kraftwerk",
    "title": "Musique Non Stop",
    "year": 1986,
    "director": "Rebecca Allen",
    "dur": 253,
    "views": 111,
    "pop": "Dungeon"
   },
   {
    "id": "28f6znYxFfM",
    "artist": "Yellow Magic Orchestra",
    "title": "Technopolis",
    "year": 1979,
    "dur": 134,
    "views": 1635074,
    "pop": "Indie"
   },
   {
    "id": "tYQfsdZrR28",
    "artist": "Yellow Magic Orchestra",
    "title": "Firecracker (live at NHK Hall, 1980)",
    "year": 1980,
    "type": "Live performance",
    "dur": 280,
    "views": 539,
    "pop": "Dungeon"
   },
   {
    "id": "bIieWn42beY",
    "artist": "Yellow Magic Orchestra",
    "title": "Behind the Mask (Live at the Greek Theatre, 1979)",
    "year": 1979,
    "type": "Live performance",
    "dur": 213,
    "views": 1166595,
    "pop": "Indie"
   },
   {
    "id": "YkTyQ0kgmzs",
    "artist": "Afrika Bambaataa & The Soulsonic Force",
    "title": "Renegades of Funk",
    "year": 1983,
    "dur": 353,
    "views": 1440471,
    "pop": "Indie"
   },
   {
    "id": "cqXLFt3Yfcg",
    "artist": "Afrika Bambaataa & The Soulsonic Force",
    "title": "Unity Part 1 (with James Brown)",
    "year": 1984,
    "type": "Visualizer",
    "dur": 205,
    "views": 4586,
    "pop": "Dungeon"
   },
   {
    "id": "bPgbINQMKOM",
    "artist": "Egyptian Lover",
    "title": "Freak-A-Holic",
    "year": 1986,
    "type": "Visualizer",
    "dur": 277,
    "views": 81779,
    "pop": "Dungeon"
   },
   {
    "id": "yfeVYNEFzOY",
    "artist": "Egyptian Lover",
    "title": "Girls",
    "year": 1984,
    "type": "Visualizer",
    "dur": 425,
    "views": 289552,
    "pop": "Underground"
   },
   {
    "id": "ZoF8ZraJTS4",
    "artist": "Egyptian Lover",
    "title": "Computer Love (Sweet Dreams)",
    "year": 1984,
    "type": "Visualizer",
    "dur": 194,
    "views": 117206,
    "pop": "Underground"
   },
   {
    "id": "VsBRhM0TCGg",
    "artist": "Egyptian Lover",
    "title": "The Lover",
    "year": 1984,
    "type": "Visualizer",
    "dur": 331,
    "views": 77388,
    "pop": "Dungeon"
   },
   {
    "id": "hBRW1Kbu5Q0",
    "artist": "Egyptian Lover",
    "title": "Cyborg",
    "year": 1986,
    "type": "Visualizer",
    "dur": 333,
    "views": 116972,
    "pop": "Underground"
   },
   {
    "id": "wdbf7-tlDV8",
    "artist": "Drexciya",
    "title": "Bubble Metropolis",
    "year": 1993,
    "type": "Visualizer",
    "dur": 355,
    "views": 53960,
    "pop": "Dungeon"
   },
   {
    "id": "3QOjXdie30I",
    "artist": "Drexciya",
    "title": "Positron Island",
    "year": 1993,
    "type": "Visualizer",
    "dur": 246,
    "views": 8058,
    "pop": "Dungeon"
   },
   {
    "id": "R9hFNUIiUKg",
    "artist": "Drexciya",
    "title": "Aquabahn",
    "year": 1995,
    "type": "Visualizer",
    "dur": 129,
    "views": 22712,
    "pop": "Dungeon"
   },
   {
    "id": "tF9rKnOqWfk",
    "artist": "Drexciya",
    "title": "Andreaen Sand Dunes",
    "year": 1999,
    "type": "Visualizer",
    "dur": 377,
    "views": 289427,
    "pop": "Underground"
   },
   {
    "id": "BeMs83vo8CE",
    "artist": "Drexciya",
    "title": "Digital Tsunami",
    "year": 2002,
    "type": "Visualizer",
    "dur": 382,
    "views": 40726,
    "pop": "Dungeon"
   },
   {
    "id": "mwM7LrMdupc",
    "artist": "Drexciya",
    "title": "Welcome to Drexciya",
    "year": 1992,
    "type": "Visualizer",
    "dur": 135,
    "views": 21501,
    "pop": "Dungeon"
   },
   {
    "id": "swKfiRjUuIY",
    "artist": "Drexciya",
    "title": "Take Your Mind",
    "year": 1992,
    "type": "Visualizer",
    "dur": 163,
    "views": 9516,
    "pop": "Dungeon"
   },
   {
    "id": "h7CZM77cxow",
    "artist": "Drexciya",
    "title": "You Don't Know",
    "type": "Visualizer",
    "dur": 354,
    "views": 91435,
    "pop": "Dungeon"
   },
   {
    "id": "Dv-uZoJO3Kw",
    "artist": "Drexciya",
    "title": "Black Sea (Aqualung Version)",
    "year": 2015,
    "type": "Visualizer",
    "dur": 398,
    "views": 1403,
    "pop": "Dungeon"
   },
   {
    "id": "9_hlcb727JI",
    "artist": "Japanese Telecom",
    "title": "Japanese Animation",
    "dur": 211,
    "views": 68676,
    "pop": "Dungeon"
   },
   {
    "id": "5tznHYcwEKU",
    "artist": "Japanese Telecom",
    "title": "Remote Transmitter",
    "year": 2001,
    "type": "Visualizer",
    "dur": 360,
    "views": 468,
    "pop": "Dungeon"
   },
   {
    "id": "HGVMx_ib2Pw",
    "artist": "Japanese Telecom",
    "title": "Cigarette Lighter",
    "year": 2001,
    "type": "Visualizer",
    "dur": 246,
    "views": 530,
    "pop": "Dungeon"
   },
   {
    "id": "pE-WdRD8IJ0",
    "artist": "Japanese Telecom",
    "title": "Virtual Geisha (She Interacts) / Japanese Matrix",
    "year": 2001,
    "type": "Visualizer",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "pE-WdRD8IJ0",
    "artist": "Japanese Telecom",
    "title": "Virtual Geisha (She Interacts) / Japanese Matrix",
    "year": 2001,
    "type": "Visualizer",
    "dur": 285,
    "views": 4071,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "CSQDOiyACCM",
    "artist": "Japanese Telecom",
    "title": "Kubi",
    "type": "Visualizer",
    "dur": 191,
    "views": 2962,
    "pop": "Dungeon"
   },
   {
    "id": "xFuSdO_-Esg",
    "artist": "DJ Stingray",
    "title": "Boiler Room Cologne",
    "type": "Live set",
    "dur": 3550,
    "views": 205207,
    "pop": "Underground"
   },
   {
    "id": "g4-sacPhr_g",
    "artist": "DJ Stingray",
    "title": "SECTION. presents DJ Stingray 313",
    "year": 2026,
    "type": "Live set",
    "dur": 3597,
    "views": 64588,
    "pop": "Dungeon"
   },
   {
    "id": "5F6Mvl6pimk",
    "artist": "DJ Stingray",
    "title": "b2b DJ Mell G, RA Live @ Listen Festival",
    "year": 2025,
    "type": "Live set",
    "dur": 3815,
    "views": 32067,
    "pop": "Dungeon"
   },
   {
    "id": "s25JnECb_3Y",
    "artist": "I-F",
    "title": "Boiler Room x Dekmantel DJ set",
    "year": 2017,
    "type": "Live set",
    "dur": 3431,
    "views": 80601,
    "pop": "Dungeon"
   },
   {
    "id": "bxCFaKHNOp8",
    "artist": "I-F",
    "title": "Boiler Room x Expedition Festival Rotterdam",
    "year": 2014,
    "type": "Live set",
    "dur": 4168,
    "views": 204198,
    "pop": "Underground"
   },
   {
    "id": "VikpaKuk4hI",
    "artist": "I-F",
    "title": "Secret Desire (Vox)",
    "type": "Visualizer",
    "dur": 297,
    "views": 7168,
    "pop": "Dungeon"
   },
   {
    "id": "3lQ1I0eceBo",
    "artist": "I-F",
    "title": "Playstation No.1 (Instrumental)",
    "type": "Visualizer",
    "dur": 305,
    "views": 19773,
    "pop": "Dungeon"
   },
   {
    "id": "2CXq1rsoojo",
    "artist": "Miss Kittin & The Hacker",
    "title": "1982",
    "year": 1997,
    "dur": 188,
    "views": 7242,
    "pop": "Dungeon"
   },
   {
    "id": "Q38CTU6BlRk",
    "artist": "Miss Kittin & The Hacker",
    "title": "Frank Sinatra",
    "year": 1997,
    "dur": 234,
    "views": 611,
    "pop": "Dungeon"
   },
   {
    "id": "qLVhctlfiWk",
    "artist": "Miss Kittin & The Hacker",
    "title": "Stock Exchange",
    "year": 2001,
    "type": "Visualizer",
    "dur": 350,
    "views": 185,
    "pop": "Dungeon"
   },
   {
    "id": "OBvKtcZqk-8",
    "artist": "Miss Kittin & The Hacker",
    "title": "19",
    "year": 2022,
    "director": "Régis Brochier",
    "dur": 237,
    "views": 337616,
    "pop": "Underground"
   },
   {
    "id": "Q008_iKQHvg",
    "artist": "Miss Kittin & The Hacker",
    "title": "Ostbahnhof",
    "year": 2022,
    "type": "Visualizer",
    "dur": 317,
    "views": 303123,
    "pop": "Underground"
   },
   {
    "id": "tx77D-hrIr4",
    "artist": "Miss Kittin",
    "title": "Maneki Neko",
    "year": 2013,
    "director": "San Charoenchai",
    "dur": 177,
    "views": 594991,
    "pop": "Underground"
   },
   {
    "id": "oko3X25GcFI",
    "artist": "Miss Kittin",
    "title": "Professional Distortion",
    "year": 2008,
    "dur": 237,
    "views": 166498,
    "pop": "Underground"
   },
   {
    "id": "HCRXf_D0y7U",
    "artist": "Miss Kittin",
    "title": "Requiem for a Hit",
    "year": 2004,
    "type": "Visualizer",
    "dur": 312,
    "views": 17746,
    "pop": "Dungeon"
   },
   {
    "id": "wd5zVMBVCII",
    "artist": "The Hacker",
    "title": "Fadin' Away",
    "year": 2000,
    "type": "Visualizer",
    "dur": 335,
    "views": 661380,
    "pop": "Underground"
   },
   {
    "id": "8Jo0p2m0A8A",
    "artist": "The Hacker",
    "title": "Fadin' Away (Dima aka Vitalic Remix)",
    "year": 2000,
    "type": "Visualizer",
    "dur": 336,
    "views": 366558,
    "pop": "Underground"
   },
   {
    "id": "mMJ3NyyvgHE",
    "artist": "The Hacker",
    "title": "Nothing Lasts",
    "year": 2000,
    "type": "Visualizer",
    "dur": 393,
    "views": 11795,
    "pop": "Dungeon"
   },
   {
    "id": "ICpr951WlJc",
    "artist": "The Hacker",
    "title": "We Come Alive (with Rein)",
    "year": 2026,
    "type": "Visualizer",
    "dur": 201,
    "views": 4089,
    "pop": "Dungeon"
   },
   {
    "id": "xcdOBLH_AXs",
    "artist": "Model 500",
    "title": "No UFO's (Vocal)",
    "year": 1985,
    "type": "Visualizer",
    "dur": 259,
    "views": 42304,
    "pop": "Dungeon"
   },
   {
    "id": "Hs5uqACOY1E",
    "artist": "Model 500",
    "title": "Night Drive (Thru-Babylon)",
    "year": 1985,
    "type": "Visualizer",
    "dur": 369,
    "views": 120540,
    "pop": "Underground"
   },
   {
    "id": "KBz0sCLdJR4",
    "artist": "Model 500",
    "title": "Time Space Transmat",
    "year": 1985,
    "type": "Visualizer",
    "dur": 370,
    "views": 8110,
    "pop": "Dungeon"
   },
   {
    "id": "sFJXda3KjbM",
    "artist": "Model 500",
    "title": "Sound of Stereo",
    "year": 1993,
    "type": "Visualizer",
    "dur": 412,
    "views": 5950,
    "pop": "Dungeon"
   },
   {
    "id": "WHnrZz1DH9I",
    "artist": "Model 500",
    "title": "Techno Music (M500 Version)",
    "year": 1993,
    "type": "Visualizer",
    "dur": 337,
    "views": 8848,
    "pop": "Dungeon"
   },
   {
    "id": "Y43yVCqhMKU",
    "artist": "Model 500",
    "title": "Neptune",
    "year": 1994,
    "type": "Visualizer",
    "dur": 745,
    "views": 16658,
    "pop": "Dungeon"
   },
   {
    "id": "Pb_697GBaxE",
    "artist": "Objekt",
    "title": "Boiler Room x Dekmantel Festival DJ Set",
    "type": "Live set",
    "dur": 3655,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "FJ64aHHzSEg",
    "artist": "DJ Godfather",
    "title": "Boiler Room St Petersburg x Present Perfect Festival DJ Set",
    "type": "Live set",
    "dur": 5282,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "-a0Gaz84ITI",
    "artist": "Jensen Interceptor",
    "title": "Boiler Room x Glitch Festival Day 2",
    "type": "Live set",
    "dur": 3767,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "lc92F5O8HZc",
    "artist": "Umwelt",
    "title": "Boiler Room Berlin DJ Set",
    "type": "Live set",
    "dur": 3594,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "SRmTv45Wteo",
    "artist": "Volvox b2b UMFANG",
    "title": "Boiler Room x Dekmantel Festival DJ Set",
    "type": "Live set",
    "dur": 5226,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "AL0SmOVGyV4",
    "artist": "DMX Krew",
    "title": "Boiler Room Collections",
    "type": "Live set",
    "dur": 5457,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "QJSbISx8dCU",
    "artist": "DJ Hell",
    "title": "Boiler Room Berlin DJ Set",
    "type": "Live set",
    "dur": 3637,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "TdRUzT6Eci0",
    "artist": "Silent Servant",
    "title": "M-90",
    "type": "Visualizer",
    "dur": 276,
    "views": 2627,
    "from": "2026-12-08T14:22:00Z"
   }
  ]
 },
 {
  "id": "hyper",
  "name": "Hyper",
  "tagline": "Music of the future.",
  "curator": "",
  "theme": {
   "bg": "#00d1b2",
   "ink": "#041a16",
   "logo": "wide",
   "accent": "#ffffff",
   "bgFade": 0.35,
   "bgImage": "bg/hyper.gif"
  },
  "videos": [
   {
    "id": "GDiYXYgYraY",
    "artist": "Shygirl",
    "title": "Alyse",
    "year": 2026,
    "dur": 348,
    "views": 212861,
    "pop": "Underground"
   },
   {
    "id": "h-9UvrLyj3k",
    "artist": "Aphex Twin",
    "title": "Come to Daddy",
    "year": 1997,
    "director": "Chris Cunningham",
    "dur": 351,
    "views": 4072624,
    "pop": "Indie"
   },
   {
    "id": "ev3vENli7wQ",
    "artist": "Autechre",
    "title": "Gantz Graf",
    "year": 2002,
    "director": "Alex Rutterford",
    "dur": 235,
    "views": 507142,
    "pop": "Underground"
   },
   {
    "id": "9JE6rUwfckI",
    "artist": "Björk",
    "title": "All Is Full of Love",
    "year": 1999,
    "director": "Chris Cunningham",
    "dur": 256,
    "views": 598582,
    "pop": "Underground",
    "until": "2026-12-08T20:04:00Z"
   },
   {
    "id": "pcHI5d5ZK7w",
    "artist": "Eartheater",
    "title": "Wasp In The Fig",
    "dur": 224,
    "views": 138434,
    "pop": "Underground"
   },
   {
    "id": "m_S0qCeA-pc",
    "artist": "SOPHIE",
    "title": "It's Okay to Cry",
    "year": 2017,
    "dur": 232,
    "views": 5806931,
    "pop": "Indie"
   },
   {
    "id": "KNmyFPPGoL4",
    "artist": "FITNESSS",
    "title": "F44/Doubt",
    "dur": 183,
    "views": 15520,
    "pop": "Dungeon"
   },
   {
    "id": "rtYrwiKISBw",
    "artist": "Ouri",
    "title": "Paris (ft. Oli XL)",
    "dur": 202,
    "views": 89271,
    "pop": "Dungeon"
   },
   {
    "id": "STP4cCpyScE",
    "artist": "Oklou",
    "title": "Obvious",
    "dur": 166,
    "views": 1173735,
    "pop": "Indie"
   },
   {
    "id": "bV-hSgL1R74",
    "artist": "Orbital",
    "title": "Halcyon",
    "dur": 567,
    "views": 24481973,
    "pop": "Mainstream"
   },
   {
    "id": "TbJE-KVZvTA",
    "artist": "Charli xcx",
    "title": "Forever",
    "dur": 242,
    "views": 6575764,
    "pop": "Indie",
    "until": "2026-12-08T17:16:00Z"
   },
   {
    "id": "afhy9n3e-uQ",
    "artist": "Tiffany Day",
    "title": "Everything I've Ever Wanted",
    "dur": 316,
    "views": 907145,
    "pop": "Underground",
    "until": "2026-12-08T17:16:00Z"
   },
   {
    "id": "gfGz4MTQ28I",
    "artist": "Arca",
    "title": "Nonbinary",
    "year": 2020,
    "director": "Frederik Heyman",
    "dur": 140,
    "views": 1433505,
    "pop": "Indie"
   },
   {
    "id": "td-e4i2BL_Q",
    "artist": "Oneohtrix Point Never",
    "title": "Sticky Drama",
    "year": 2015,
    "director": "Jon Rafman",
    "dur": 347,
    "views": 653553,
    "pop": "Underground"
   },
   {
    "id": "r4sROgbaeOs",
    "artist": "Holly Herndon",
    "title": "Eternal",
    "year": 2019,
    "director": "Mathew Dryhurst",
    "dur": 304,
    "views": 519795,
    "pop": "Underground"
   },
   {
    "id": "GlhV-OKHecI",
    "artist": "Squarepusher",
    "title": "Terminal Slam",
    "year": 2020,
    "director": "Daito Manabe",
    "dur": 333,
    "views": 1739566,
    "pop": "Indie"
   },
   {
    "id": "EBAzlNJonO8",
    "artist": "Fever Ray",
    "title": "If I Had a Heart",
    "year": 2009,
    "director": "Andreas Nilsson",
    "dur": 245,
    "views": 42676124,
    "pop": "Mainstream"
   },
   {
    "id": "mWzZnxPAQhs",
    "artist": "The Knife",
    "title": "Silent Shout",
    "year": 2006,
    "director": "Andreas Nilsson",
    "dur": 292,
    "views": 752661,
    "pop": "Underground"
   },
   {
    "id": "nhbGVa0Y60w",
    "artist": "Machine Girl",
    "title": "Psychic Attack",
    "year": 2024,
    "director": "Zev Deans",
    "dur": 267,
    "views": 1264353,
    "pop": "Indie"
   },
   {
    "id": "4sk0uDbM5lc",
    "artist": "Jon Hopkins",
    "title": "Emerald Rush",
    "year": 2018,
    "dur": 203,
    "views": 4696737,
    "pop": "Indie"
   },
   {
    "id": "hTGJfRPLe08",
    "artist": "Jamie xx",
    "title": "Gosh",
    "year": 2016,
    "director": "Romain Gavras",
    "dur": 323,
    "views": 34270105,
    "pop": "Mainstream"
   },
   {
    "id": "u7K72X4eo_s",
    "artist": "Massive Attack",
    "title": "Teardrop",
    "year": 1998,
    "director": "Walter Stern",
    "dur": 285,
    "views": 120603085,
    "pop": "Mainstream"
   },
   {
    "id": "W25FTlO42VY",
    "artist": "Caterina Barbieri",
    "title": "Modular live set, Boiler Room x Genelec",
    "year": 2018,
    "type": "Live set",
    "dur": 2656,
    "views": 383065,
    "pop": "Underground"
   },
   {
    "id": "5ntcVE3AQsg",
    "artist": "Floating Points",
    "title": "Silhouettes",
    "year": 2015,
    "dur": 232,
    "views": 732125,
    "pop": "Underground"
   },
   {
    "id": "k3J4d4RbeWc",
    "artist": "Ryoji Ikeda",
    "title": "Data.Matrix (live, Sónar 2010)",
    "year": 2010,
    "type": "Live performance",
    "dur": 538,
    "views": 395745,
    "pop": "Underground"
   },
   {
    "id": "A7ZxRs45tTg",
    "artist": "Bicep",
    "title": "Glue",
    "year": 2017,
    "dur": 285,
    "views": 73254587,
    "pop": "Mainstream"
   },
   {
    "id": "IGhTIwRhcUk",
    "artist": "Baseck",
    "title": "BASS IN YA FACE",
    "year": 2025,
    "director": "Strangeloop",
    "dur": 218,
    "views": 744,
    "pop": "Dungeon"
   },
   {
    "id": "xouLR3XcFWQ",
    "artist": "Bicep & Clark",
    "title": "Viper (feat. Saskia)",
    "year": 2026,
    "dur": 286,
    "views": 286581,
    "pop": "Underground"
   },
   {
    "id": "gWNbcZ4ZHms",
    "artist": "Andy Stott",
    "title": "New Romantic",
    "year": 2016,
    "type": "Visualizer",
    "dur": 339,
    "views": 100429,
    "pop": "Underground"
   },
   {
    "id": "EkmvXOQtmXk",
    "artist": "Andy Stott",
    "title": "Numb",
    "year": 2012,
    "type": "Visualizer",
    "dur": 390,
    "views": 116002,
    "pop": "Underground"
   },
   {
    "id": "Y42h12_o7Kk",
    "artist": "Andy Stott",
    "title": "Leaving",
    "year": 2012,
    "type": "Visualizer",
    "dur": 223,
    "views": 37522,
    "pop": "Dungeon"
   },
   {
    "id": "26J3HSWZXkQ",
    "artist": "Andy Stott",
    "title": "Hatch The Plan",
    "year": 2012,
    "type": "Visualizer",
    "dur": 520,
    "views": 7335,
    "pop": "Dungeon"
   },
   {
    "id": "5ZT3gTu4Sjw",
    "artist": "Aphex Twin",
    "title": "Windowlicker (Director's Version)",
    "year": 1999,
    "director": "Chris Cunningham",
    "dur": 642,
    "views": 2140042,
    "pop": "Indie"
   },
   {
    "id": "V7qEG56zxdo",
    "artist": "Aphex Twin",
    "title": "Korg Funk 5",
    "year": 2025,
    "director": "Nadia Lee Cohen",
    "dur": 230,
    "views": 1028937,
    "pop": "Indie"
   },
   {
    "id": "ibKOKHkd0jw",
    "artist": "Skream",
    "title": "Floral",
    "year": 2022,
    "type": "Visualizer",
    "dur": 297,
    "views": 29615,
    "pop": "Dungeon"
   },
   {
    "id": "6ro1aHvhGec",
    "artist": "Aphex Twin",
    "title": "Vordhosbn",
    "year": 2001,
    "type": "Visualizer",
    "dur": 291,
    "views": 1079031,
    "pop": "Indie"
   },
   {
    "id": "A-Pkx37kYf4",
    "artist": "Aphex Twin",
    "title": "Nannou",
    "year": 1999,
    "director": "Laurent Briet",
    "dur": 253,
    "views": 633856,
    "pop": "Underground"
   },
   {
    "id": "h614MVKd278",
    "artist": "Blackhaine",
    "title": "Saddleworth",
    "dur": 295,
    "views": 37661,
    "pop": "Dungeon"
   },
   {
    "id": "yXnwXxhIVT8",
    "artist": "Iceboy Violet",
    "title": "Even The Pigeons Look Like Opps",
    "dur": 155,
    "views": 235,
    "pop": "Dungeon"
   },
   {
    "id": "9O4vG1hDx9c",
    "artist": "Iceboy Violet",
    "title": "Wounded Coogi",
    "year": 2023,
    "director": "Zane Crowther",
    "dur": 180,
    "views": 10994,
    "pop": "Dungeon"
   },
   {
    "id": "d8T5dMi4qr8",
    "artist": "Eartheater",
    "title": "Crushing",
    "year": 2023,
    "dur": 315,
    "views": 883654,
    "pop": "Underground"
   },
   {
    "id": "_IpR57fwW44",
    "artist": "Eartheater",
    "title": "Volcano",
    "year": 2020,
    "director": "Rick Farin & Claire Cochran",
    "dur": 278,
    "views": 256477,
    "pop": "Underground"
   },
   {
    "id": "Q3ONfnUoZl0",
    "artist": "Eartheater",
    "title": "Below the Clavicle",
    "year": 2024,
    "dur": 238,
    "views": 154604,
    "pop": "Underground"
   },
   {
    "id": "wMGyY6ufADE",
    "artist": "Eartheater",
    "title": "Scripture",
    "year": 2021,
    "dur": 254,
    "views": 715224,
    "pop": "Underground"
   },
   {
    "id": "16jqD-SZ-B0",
    "artist": "Eartheater",
    "title": "Faith Consuming Hope",
    "year": 2020,
    "dur": 290,
    "views": 612648,
    "pop": "Underground"
   },
   {
    "id": "hP9imbh4SoE",
    "artist": "Eartheater",
    "title": "Curtains",
    "year": 2018,
    "dur": 183,
    "views": 19071,
    "pop": "Dungeon"
   },
   {
    "id": "cAi9tHXGRak",
    "artist": "Eartheater",
    "title": "Mitosis",
    "year": 2021,
    "type": "Visualizer",
    "dur": 148,
    "views": 18612368,
    "pop": "Mainstream"
   },
   {
    "id": "u4KxEma_NDQ",
    "artist": "Eartheater",
    "title": "Pure Smile Snake Venom",
    "year": 2023,
    "dur": 217,
    "views": 2417040,
    "pop": "Indie"
   },
   {
    "id": "Z1qOadiBk-U",
    "artist": "Eartheater",
    "title": "Clean Break",
    "year": 2023,
    "type": "Visualizer",
    "dur": 189,
    "views": 51459,
    "pop": "Dungeon"
   },
   {
    "id": "WM4HA-VysZ4",
    "artist": "Eartheater",
    "title": "Sugarcane Switch",
    "year": 2023,
    "type": "Visualizer",
    "dur": 251,
    "views": 79905,
    "pop": "Dungeon"
   },
   {
    "id": "o84Mggq6RuM",
    "artist": "Eartheater",
    "title": "Peripheral",
    "year": 2018,
    "director": "Eartheater",
    "dur": 192,
    "views": 197587,
    "pop": "Underground"
   },
   {
    "id": "JOY95uuX8HU",
    "artist": "Eartheater",
    "title": "Inhale Baby (feat. Odwalla1221)",
    "year": 2018,
    "type": "Visualizer",
    "dur": 182,
    "views": 21710,
    "pop": "Dungeon"
   },
   {
    "id": "Gwv0liUD8c4",
    "artist": "Eartheater",
    "title": "Crown Jewel",
    "year": 2026,
    "director": "Justin Conte",
    "dur": 69,
    "views": 947,
    "pop": "Dungeon"
   },
   {
    "id": "L2oTh2bUc_k",
    "artist": "Eartheater",
    "title": "Face in the Moon",
    "year": 2023,
    "type": "Visualizer",
    "dur": 286,
    "views": 78709,
    "pop": "Dungeon"
   },
   {
    "id": "NIlHsiGkAY4",
    "artist": "Eartheater",
    "title": "Supersoaker",
    "year": 2019,
    "type": "Visualizer",
    "dur": 185,
    "views": 782966,
    "pop": "Underground"
   },
   {
    "id": "-icgM6KsDkA",
    "artist": "Eartheater",
    "title": "Solid Liquid Gas",
    "year": 2019,
    "type": "Visualizer",
    "dur": 245,
    "views": 560273,
    "pop": "Underground"
   },
   {
    "id": "IuVeQv6Z2H0",
    "artist": "Eartheater",
    "title": "High Tide",
    "year": 2019,
    "type": "Visualizer",
    "dur": 180,
    "views": 280183,
    "pop": "Underground"
   },
   {
    "id": "bp5xmAsuXnA",
    "artist": "Eartheater",
    "title": "Preservation",
    "year": 2019,
    "type": "Visualizer",
    "dur": 221,
    "views": 168358,
    "pop": "Underground"
   },
   {
    "id": "bdNueA8TbzE",
    "artist": "Eartheater",
    "title": "Peripheral (album version)",
    "year": 2018,
    "type": "Visualizer",
    "dur": 185,
    "views": 45213,
    "pop": "Dungeon"
   },
   {
    "id": "a9dbM2zx2wM",
    "artist": "Björk",
    "title": "Army of Me",
    "year": 1995,
    "director": "Michel Gondry",
    "dur": 274,
    "views": 32173,
    "pop": "Dungeon",
    "until": "2026-12-08T20:04:00Z"
   },
   {
    "id": "-TS6tWNG6bA",
    "artist": "Björk",
    "title": "Human Behaviour",
    "year": 1993,
    "director": "Michel Gondry",
    "dur": 266,
    "views": 39054,
    "pop": "Dungeon"
   },
   {
    "id": "nL7hsvPPQzE",
    "artist": "Björk",
    "title": "Venus as a Boy",
    "year": 1993,
    "director": "Sophie Muller",
    "dur": 287,
    "views": 503634,
    "pop": "Underground"
   },
   {
    "id": "mQnEpd5xc4o",
    "artist": "Björk",
    "title": "Pagan Poetry",
    "year": 2001,
    "director": "Nick Knight",
    "dur": 249,
    "views": 6947,
    "pop": "Dungeon"
   },
   {
    "id": "MjRNFaNUfr4",
    "artist": "Björk",
    "title": "Triumph of a Heart",
    "year": 2005,
    "director": "Spike Jonze",
    "dur": 331,
    "views": 8054,
    "pop": "Dungeon"
   },
   {
    "id": "yHMlpQoOWX0",
    "artist": "Björk",
    "title": "Nature Is Ancient",
    "year": 2002,
    "director": "Lynn Fox",
    "dur": 261,
    "views": 6012,
    "pop": "Dungeon"
   },
   {
    "id": "VtVxwro56Ow",
    "artist": "Björk",
    "title": "It's Oh So Quiet",
    "year": 1995,
    "director": "Spike Jonze",
    "dur": 240,
    "views": 408,
    "pop": "Dungeon"
   },
   {
    "id": "JNJv-Ebi67I",
    "artist": "Björk",
    "title": "Bachelorette",
    "year": 1997,
    "director": "Michel Gondry",
    "dur": 319,
    "views": 4348575,
    "pop": "Indie"
   },
   {
    "id": "IgmFmxnKTFc",
    "artist": "Björk",
    "title": "Big Time Sensuality (The Fluke Minimix)",
    "year": 1993,
    "director": "Stéphane Sednaoui",
    "dur": 302,
    "views": 82999,
    "pop": "Dungeon"
   },
   {
    "id": "jdqe9XJrA5g",
    "artist": "Björk",
    "title": "Possibly Maybe",
    "year": 1996,
    "director": "Stéphane Sednaoui",
    "dur": 320,
    "views": 3932,
    "pop": "Dungeon"
   },
   {
    "id": "qlv3ZzFd_xg",
    "artist": "Björk",
    "title": "Hunter",
    "year": 1998,
    "director": "Paul White",
    "dur": 226,
    "views": 19202,
    "pop": "Dungeon"
   },
   {
    "id": "AGjGh74n_9U",
    "artist": "Björk",
    "title": "Isobel",
    "year": 1995,
    "director": "Michel Gondry",
    "dur": 256,
    "views": 1285160,
    "pop": "Indie"
   },
   {
    "id": "vMdIxPnM5hA",
    "artist": "Björk",
    "title": "Play Dead",
    "year": 1993,
    "director": "Danny Cannon",
    "dur": 241,
    "views": 1381777,
    "pop": "Indie"
   },
   {
    "id": "EpLL4AiojFI",
    "artist": "Björk",
    "title": "Hidden Place",
    "year": 2001,
    "director": "Inez van Lamsweerde & Vinoodh Matadin",
    "dur": 263,
    "views": 276589,
    "pop": "Underground"
   },
   {
    "id": "4P5xSntVWQE",
    "artist": "Björk",
    "title": "Declare Independence",
    "year": 2007,
    "director": "Michel Gondry",
    "dur": 262,
    "views": 1009162,
    "pop": "Indie"
   },
   {
    "id": "MSV3ujF5uuc",
    "artist": "Björk",
    "title": "Crystalline",
    "year": 2011,
    "director": "Michel Gondry",
    "dur": 246,
    "views": 145818,
    "pop": "Underground"
   },
   {
    "id": "5Onwb4-mEpQ",
    "artist": "Björk",
    "title": "Wanderlust",
    "year": 2008,
    "director": "Encyclopedia Pictura",
    "dur": 459,
    "views": 290043,
    "pop": "Underground"
   },
   {
    "id": "w5tV-mNNUxY",
    "artist": "Björk",
    "title": "Stonemilker",
    "year": 2015,
    "director": "Andrew Thomas Huang",
    "dur": 405,
    "views": 353962,
    "pop": "Underground"
   },
   {
    "id": "6VrqR_GfvzE",
    "artist": "Björk",
    "title": "Arisen My Senses",
    "year": 2017,
    "director": "Jesse Kanda",
    "dur": 305,
    "views": 2489760,
    "pop": "Indie"
   },
   {
    "id": "paT-4nW3h7s",
    "artist": "Caterina Barbieri",
    "title": "Broken Melody",
    "year": 2022,
    "dur": 300,
    "views": 110420,
    "pop": "Underground"
   },
   {
    "id": "km6DIApaX-4",
    "artist": "Caterina Barbieri",
    "title": "At Your Gamut",
    "year": 2022,
    "type": "Visualizer",
    "dur": 427,
    "views": 86141,
    "pop": "Dungeon"
   },
   {
    "id": "2_OC6hh6Tqs",
    "artist": "Caterina Barbieri",
    "title": "Swirls of You",
    "year": 2023,
    "type": "Visualizer",
    "dur": 335,
    "views": 16616,
    "pop": "Dungeon"
   },
   {
    "id": "r3uxTe7K1rg",
    "artist": "Caterina Barbieri",
    "title": "Perennial Fantas",
    "year": 2023,
    "type": "Visualizer",
    "dur": 469,
    "views": 12589,
    "pop": "Dungeon"
   },
   {
    "id": "dPLZ3y74pTg",
    "artist": "Caterina Barbieri",
    "title": "Alphabet of Light",
    "year": 2023,
    "type": "Visualizer",
    "dur": 411,
    "views": 17004,
    "pop": "Dungeon"
   },
   {
    "id": "jy8Y_wE67zU",
    "artist": "Caterina Barbieri",
    "title": "Life at Altitude",
    "year": 2022,
    "type": "Visualizer",
    "dur": 470,
    "views": 22458,
    "pop": "Dungeon"
   },
   {
    "id": "ek7xKCbehDk",
    "artist": "Caterina Barbieri",
    "title": "Memory Leak",
    "year": 2023,
    "type": "Visualizer",
    "dur": 79,
    "views": 17974,
    "pop": "Dungeon"
   },
   {
    "id": "dGfYTu8ltXE",
    "artist": "Caterina Barbieri",
    "title": "Impatience, Magma (with Bendik Giske)",
    "year": 2026,
    "type": "Visualizer",
    "dur": 676,
    "views": 12382,
    "pop": "Dungeon"
   },
   {
    "id": "9VkoC78lRns",
    "artist": "Caterina Barbieri",
    "title": "Alignment, Orbits (with Bendik Giske)",
    "year": 2026,
    "type": "Visualizer",
    "dur": 467,
    "views": 10394,
    "pop": "Dungeon"
   },
   {
    "id": "TGHCk_tzPJw",
    "artist": "Caterina Barbieri",
    "title": "Math of You",
    "year": 2023,
    "type": "Visualizer",
    "dur": 340,
    "views": 22581,
    "pop": "Dungeon"
   },
   {
    "id": "VCsl3PuCmG4",
    "artist": "Caterina Barbieri",
    "title": "Fantas",
    "year": 2019,
    "dur": 632,
    "views": 4549,
    "pop": "Dungeon"
   },
   {
    "id": "I5w69tUeZYI",
    "artist": "Caterina Barbieri",
    "title": "Terminal Clock",
    "year": 2022,
    "type": "Visualizer",
    "dur": 302,
    "views": 8082,
    "pop": "Dungeon"
   },
   {
    "id": "Zezlrfy2N1M",
    "artist": "Caterina Barbieri",
    "title": "Knot of Spirit (with Lyra Pramuk)",
    "year": 2021,
    "type": "Visualizer",
    "dur": 619,
    "views": 14317,
    "pop": "Dungeon"
   },
   {
    "id": "BjqPrKeAMD0",
    "artist": "Caterina Barbieri",
    "title": "The Landscape Listens",
    "year": 2022,
    "type": "Visualizer",
    "dur": 498,
    "views": 18894,
    "pop": "Dungeon"
   },
   {
    "id": "D6u5ysozMLo",
    "artist": "Caterina Barbieri",
    "title": "Fantas Variation for Voices",
    "year": 2021,
    "type": "Visualizer",
    "dur": 461,
    "views": 4038,
    "pop": "Dungeon"
   },
   {
    "id": "Bb6pcFO_tvc",
    "artist": "Caterina Barbieri",
    "title": "Pinnacles of You",
    "year": 2019,
    "type": "Visualizer",
    "dur": 348,
    "views": 10000,
    "pop": "Dungeon"
   },
   {
    "id": "I_3mCDJ_iWc",
    "artist": "Holly Herndon",
    "title": "Home",
    "year": 2014,
    "dur": 375,
    "views": 353936,
    "pop": "Underground"
   },
   {
    "id": "nHujh3yA3BE",
    "artist": "Holly Herndon",
    "title": "Chorus",
    "year": 2014,
    "director": "Akihiko Taniguchi",
    "dur": 407,
    "views": 782200,
    "pop": "Underground"
   },
   {
    "id": "sc9OjL6Mjqo",
    "artist": "Holly Herndon",
    "title": "Godmother (with Jlin, feat. Spawn)",
    "year": 2018,
    "dur": 170,
    "views": 265996,
    "pop": "Underground"
   },
   {
    "id": "rvNqNgHAEys",
    "artist": "Holly Herndon",
    "title": "Frontier",
    "year": 2019,
    "type": "Visualizer",
    "dur": 271,
    "views": 258677,
    "pop": "Underground"
   },
   {
    "id": "QM_nsa7kmjk",
    "artist": "Holly Herndon",
    "title": "Unequal",
    "year": 2015,
    "type": "Visualizer",
    "dur": 312,
    "views": 8815,
    "pop": "Dungeon"
   },
   {
    "id": "TGfWlCmDw1A",
    "artist": "Holly Herndon",
    "title": "Interference",
    "year": 2015,
    "type": "Visualizer",
    "dur": 282,
    "views": 26160,
    "pop": "Dungeon"
   },
   {
    "id": "dA4tU93PRKE",
    "artist": "Holly Herndon",
    "title": "New Ways To Love",
    "year": 2015,
    "type": "Visualizer",
    "dur": 278,
    "views": 6142,
    "pop": "Dungeon"
   },
   {
    "id": "TD7isODYgpU",
    "artist": "Holly Herndon",
    "title": "Lonely At The Top",
    "year": 2015,
    "type": "Visualizer",
    "dur": 272,
    "views": 109873,
    "pop": "Underground"
   },
   {
    "id": "dF7NapXb8yM",
    "artist": "Holly Herndon",
    "title": "An Exit",
    "year": 2015,
    "type": "Visualizer",
    "dur": 299,
    "views": 14224,
    "pop": "Dungeon"
   },
   {
    "id": "etQ1Bheuv0k",
    "artist": "Holly Herndon",
    "title": "DAO",
    "year": 2015,
    "type": "Visualizer",
    "dur": 253,
    "views": 12099,
    "pop": "Dungeon"
   },
   {
    "id": "jzvGbIJJ1sg",
    "artist": "Holly Herndon",
    "title": "Movement",
    "year": 2012,
    "type": "Visualizer",
    "dur": 294,
    "views": 2836,
    "pop": "Dungeon"
   },
   {
    "id": "GpLtjjKjZWg",
    "artist": "Holly Herndon",
    "title": "Jolene (feat. Holly+)",
    "year": 2022,
    "type": "Visualizer",
    "dur": 186,
    "views": 3293,
    "pop": "Dungeon"
   },
   {
    "id": "8cHddLEL3sY",
    "artist": "Holly Herndon",
    "title": "Fear, Uncertainty, Doubt",
    "year": 2019,
    "type": "Visualizer",
    "dur": 192,
    "views": 38407,
    "pop": "Dungeon"
   },
   {
    "id": "kgxzbleRg2g",
    "artist": "Holly Herndon",
    "title": "Alienation",
    "year": 2019,
    "type": "Visualizer",
    "dur": 224,
    "views": 34799,
    "pop": "Dungeon"
   },
   {
    "id": "M53ZKU6iPE8",
    "artist": "Holly Herndon",
    "title": "Extreme Love",
    "year": 2019,
    "type": "Visualizer",
    "dur": 155,
    "views": 23649,
    "pop": "Dungeon"
   },
   {
    "id": "p5KJ3jQGOho",
    "artist": "Holly Herndon",
    "title": "SWIM",
    "year": 2019,
    "type": "Visualizer",
    "dur": 279,
    "views": 19788,
    "pop": "Dungeon"
   },
   {
    "id": "Sjl94xTWo6A",
    "artist": "Holly Herndon",
    "title": "Crawler",
    "year": 2019,
    "type": "Visualizer",
    "dur": 358,
    "views": 14775,
    "pop": "Dungeon"
   },
   {
    "id": "ZFe0Bcngp64",
    "artist": "Holly Herndon",
    "title": "Birth",
    "year": 2019,
    "type": "Visualizer",
    "dur": 75,
    "views": 47257,
    "pop": "Dungeon"
   },
   {
    "id": "UBJ9mm7sYQI",
    "artist": "Holly Herndon",
    "title": "Fade",
    "year": 2012,
    "type": "Visualizer",
    "dur": 389,
    "views": 13775,
    "pop": "Dungeon"
   },
   {
    "id": "6NLEp6awMQQ",
    "artist": "Jamie xx",
    "title": "KILL DEM",
    "year": 2022,
    "dur": 223,
    "views": 2985722,
    "pop": "Indie"
   },
   {
    "id": "EmvUY_RgsG0",
    "artist": "Jamie xx",
    "title": "Waited All Night (feat. Romy & Oliver Sim)",
    "year": 2024,
    "director": "Connor Campbell",
    "dur": 209,
    "views": 741929,
    "pop": "Underground"
   },
   {
    "id": "DtHpJLKpWrg",
    "artist": "Jamie xx",
    "title": "LET'S DO IT AGAIN",
    "year": 2022,
    "type": "Visualizer",
    "dur": 230,
    "views": 2154848,
    "pop": "Indie"
   },
   {
    "id": "wk28cgCG3Ho",
    "artist": "Jamie xx",
    "title": "All Under One Roof Raving",
    "year": 2014,
    "type": "Visualizer",
    "dur": 360,
    "views": 5248771,
    "pop": "Indie"
   },
   {
    "id": "rcaf9pBdhrw",
    "artist": "Jamie xx",
    "title": "Idontknow",
    "year": 2020,
    "type": "Visualizer",
    "dur": 322,
    "views": 4523839,
    "pop": "Indie"
   },
   {
    "id": "xeKSdJqFM6o",
    "artist": "Jamie xx",
    "title": "Baddy On The Floor (feat. Honey Dijon)",
    "year": 2024,
    "director": "CC Studios",
    "dur": 223,
    "views": 1147155,
    "pop": "Indie"
   },
   {
    "id": "rx2Eg3tDtGs",
    "artist": "Jamie xx",
    "title": "Hold Tight",
    "year": 2017,
    "type": "Visualizer",
    "dur": 245,
    "views": 26890,
    "pop": "Dungeon"
   },
   {
    "id": "yhXTwIH0e4U",
    "artist": "Jamie xx",
    "title": "Loud Places (feat. Romy)",
    "year": 2015,
    "type": "Visualizer",
    "dur": 284,
    "views": 4133568,
    "pop": "Indie"
   },
   {
    "id": "9xO_sZsrf7s",
    "artist": "Jamie xx",
    "title": "Sleep Sound",
    "year": 2015,
    "type": "Visualizer",
    "dur": 233,
    "views": 586385,
    "pop": "Underground"
   },
   {
    "id": "6rMTLK2xutM",
    "artist": "Jamie xx",
    "title": "Girl",
    "year": 2014,
    "type": "Visualizer",
    "dur": 242,
    "views": 78858,
    "pop": "Dungeon"
   },
   {
    "id": "ayfGcnqGShg",
    "artist": "Jamie xx",
    "title": "Still Summer",
    "year": 2024,
    "type": "Visualizer",
    "dur": 206,
    "views": 526149,
    "pop": "Underground"
   },
   {
    "id": "onUx_GApX-o",
    "artist": "Jamie xx",
    "title": "Treat Each Other Right",
    "year": 2024,
    "type": "Visualizer",
    "dur": 241,
    "views": 347365,
    "pop": "Underground"
   },
   {
    "id": "27VkGzrtHio",
    "artist": "Jamie xx",
    "title": "Dafodil (feat. Kelsey Lu, John Glacier & Panda Bear)",
    "year": 2024,
    "type": "Visualizer",
    "dur": 213,
    "views": 216212,
    "pop": "Underground"
   },
   {
    "id": "tsL_4xLJ7so",
    "artist": "Jamie xx",
    "title": "Life (feat. Robyn)",
    "year": 2024,
    "type": "Visualizer",
    "dur": 203,
    "views": 179307,
    "pop": "Underground"
   },
   {
    "id": "hHbQwZ4NnaE",
    "artist": "Jamie xx",
    "title": "Breather",
    "year": 2024,
    "type": "Visualizer",
    "dur": 377,
    "views": 314316,
    "pop": "Underground"
   },
   {
    "id": "vvQhVfBXmM0",
    "artist": "Jamie xx",
    "title": "F.U. (feat. Erykah Badu)",
    "year": 2024,
    "type": "Visualizer",
    "dur": 217,
    "views": 94866,
    "pop": "Dungeon"
   },
   {
    "id": "NpiZompj1Hk",
    "artist": "Jamie xx",
    "title": "Far Nearer",
    "year": 2011,
    "type": "Visualizer",
    "dur": 411,
    "views": 373668,
    "pop": "Underground"
   },
   {
    "id": "Fc1ypKkPbmk",
    "artist": "Jamie xx",
    "title": "Stranger in a Room (feat. Oliver Sim)",
    "year": 2015,
    "type": "Visualizer",
    "dur": 178,
    "views": 227247,
    "pop": "Underground"
   },
   {
    "id": "iCdJAYup7xg",
    "artist": "Iceboy Violet",
    "title": "VANITY (with Jennifer Walton)",
    "year": 2021,
    "director": "Laila Majid",
    "dur": 168,
    "views": 13450,
    "pop": "Dungeon"
   },
   {
    "id": "bdWZNgAywWI",
    "artist": "Iceboy Violet",
    "title": "Fragmentary (Eraser) (with Nueen)",
    "year": 2024,
    "director": "Mimi Bow",
    "dur": 185,
    "views": 8582,
    "pop": "Dungeon"
   },
   {
    "id": "5hCJeKv99U0",
    "artist": "Iceboy Violet",
    "title": "Black Gold (with Florence Sinclair)",
    "year": 2023,
    "director": "Rawtape",
    "dur": 95,
    "views": 13006,
    "pop": "Dungeon"
   },
   {
    "id": "VaoqKXBf54s",
    "artist": "Iceboy Violet",
    "title": "Pixel Petals (with Nueen)",
    "year": 2024,
    "director": "Filipe Baptista",
    "dur": 185,
    "views": 5882,
    "pop": "Dungeon"
   },
   {
    "id": "q26RE7TCZBY",
    "artist": "Iceboy Violet",
    "title": "Closer (with Nueen)",
    "year": 2024,
    "dur": 189,
    "views": 12273,
    "pop": "Dungeon"
   },
   {
    "id": "_Z4w0Tr6EwM",
    "artist": "Iceboy Violet",
    "title": "Lillith (feat. Blackhaine & Daemon)",
    "year": 2022,
    "type": "Visualizer",
    "dur": 202,
    "views": 2235,
    "pop": "Dungeon"
   },
   {
    "id": "3F3Xh7unX3I",
    "artist": "Iceboy Violet",
    "title": "Are U Connected",
    "year": 2022,
    "type": "Visualizer",
    "dur": 138,
    "views": 3742,
    "pop": "Dungeon"
   },
   {
    "id": "R9PhFmHbaF4",
    "artist": "Iceboy Violet",
    "title": "Emley lights us moor (with aya)",
    "year": 2021,
    "type": "Visualizer",
    "dur": 180,
    "views": 1341,
    "pop": "Dungeon"
   },
   {
    "id": "M28ytN6An9k",
    "artist": "Iceboy Violet",
    "title": "Sweet (I'm Free) (with Rainy Miller, Space Afrika & RenzNiro)",
    "year": 2023,
    "type": "Visualizer",
    "dur": 215,
    "views": 891,
    "pop": "Dungeon"
   },
   {
    "id": "m1ce20_tHfU",
    "artist": "Iceboy Violet",
    "title": "AIOA (with Older Brother) (Metrist Retrace)",
    "year": 2024,
    "type": "Visualizer",
    "dur": 249,
    "views": 934,
    "pop": "Dungeon"
   },
   {
    "id": "b-YvuvTeIno",
    "artist": "Iceboy Violet",
    "title": "Heartbreak of a Broken Stitch (with Nueen & Harriet Morley)",
    "year": 2024,
    "type": "Visualizer",
    "dur": 160,
    "views": 1473,
    "pop": "Dungeon"
   },
   {
    "id": "6aYbioMSr6A",
    "artist": "Blackhaine",
    "title": "Consumer",
    "year": 2026,
    "director": "Elena Isolini",
    "dur": 228,
    "views": 39765,
    "pop": "Dungeon"
   },
   {
    "id": "KFv_l4DPM_k",
    "artist": "Blackhaine",
    "title": "The Wind",
    "year": 2026,
    "dur": 254,
    "views": 15158,
    "pop": "Dungeon"
   },
   {
    "id": "cqLYfwDKYZ0",
    "artist": "Blackhaine",
    "title": "B£E (with Space Afrika)",
    "year": 2021,
    "dur": 180,
    "views": 68295,
    "pop": "Dungeon"
   },
   {
    "id": "PoCVMNdZQwQ",
    "artist": "Blackhaine",
    "title": "Womb",
    "year": 2020,
    "type": "Live performance",
    "dur": 165,
    "views": 4058,
    "pop": "Dungeon"
   },
   {
    "id": "MYzii4efE3M",
    "artist": "Blackhaine",
    "title": "I'm Only Here",
    "year": 2020,
    "type": "Live performance",
    "dur": 470,
    "views": 6481,
    "pop": "Dungeon"
   },
   {
    "id": "iqX1I8ql0XA",
    "artist": "Blackhaine",
    "title": "Be Right Now / We Walk Away",
    "year": 2024,
    "dur": 308,
    "views": 23431,
    "pop": "Dungeon"
   },
   {
    "id": "t2Cr-IkaMrI",
    "artist": "Blackhaine",
    "title": "Stained Materials",
    "year": 2022,
    "type": "Visualizer",
    "dur": 264,
    "views": 4352,
    "pop": "Dungeon"
   },
   {
    "id": "baCHLa7KRSA",
    "artist": "Blackhaine",
    "title": "Saints in the Wethouse",
    "year": 2026,
    "type": "Visualizer",
    "dur": 490,
    "views": 1528,
    "pop": "Dungeon"
   },
   {
    "id": "It49zaNhinU",
    "artist": "Blackhaine",
    "title": "Black Lights on the M6",
    "year": 2020,
    "type": "Visualizer",
    "dur": 146,
    "views": 5435,
    "pop": "Dungeon"
   },
   {
    "id": "qmh6f7mm2Gk",
    "artist": "Blackhaine",
    "title": "Pavements",
    "year": 2022,
    "type": "Visualizer",
    "dur": 345,
    "views": 4690,
    "pop": "Dungeon"
   },
   {
    "id": "P8QKFkJGYt0",
    "artist": "Blackhaine",
    "title": "Death in June",
    "year": 2020,
    "type": "Visualizer",
    "dur": 175,
    "views": 2846,
    "pop": "Dungeon"
   },
   {
    "id": "HAGwejZ8olY",
    "artist": "Blackhaine",
    "title": "The Fall (feat. Iceboy Violet)",
    "year": 2020,
    "type": "Visualizer",
    "dur": 197,
    "views": 2586,
    "pop": "Dungeon"
   },
   {
    "id": "2vala-FjSLk",
    "artist": "Blackhaine",
    "title": "Throat",
    "year": 2021,
    "dur": 156,
    "views": 337,
    "pop": "Dungeon"
   },
   {
    "id": "qmlJveN9IkI",
    "artist": "Oneohtrix Point Never",
    "title": "Boring Angel",
    "year": 2013,
    "dur": 258,
    "views": 760703,
    "pop": "Underground"
   },
   {
    "id": "1UztCDH2xuQ",
    "artist": "Oneohtrix Point Never",
    "title": "Animals (Director's Cut)",
    "year": 2016,
    "dur": 243,
    "views": 892329,
    "pop": "Underground"
   },
   {
    "id": "uvDzaQOSZ3E",
    "artist": "Oneohtrix Point Never",
    "title": "Problem Areas",
    "year": 2013,
    "director": "Takeshi Murata",
    "dur": 187,
    "views": 603194,
    "pop": "Underground"
   },
   {
    "id": "qMQJF-7Y2h0",
    "artist": "Oneohtrix Point Never",
    "title": "Black Snow",
    "year": 2018,
    "director": "Daniel Lopatin",
    "dur": 254,
    "views": 810710,
    "pop": "Underground"
   },
   {
    "id": "iTjn1d-d2II",
    "artist": "Oneohtrix Point Never",
    "title": "MYRIAD",
    "year": 2018,
    "dur": 124,
    "views": 163920,
    "pop": "Underground"
   },
   {
    "id": "LVO8fbXmPlc",
    "artist": "Oneohtrix Point Never",
    "title": "g.o.d. flame",
    "year": 2015,
    "dur": 44,
    "views": 53315,
    "pop": "Dungeon"
   },
   {
    "id": "6iKPkxfljBY",
    "artist": "Oneohtrix Point Never",
    "title": "Lost But Never Alone",
    "year": 2020,
    "dur": 265,
    "views": 845032,
    "pop": "Underground"
   },
   {
    "id": "ePd98MUEFJ0",
    "artist": "Oneohtrix Point Never",
    "title": "I Bite Through It",
    "year": 2015,
    "type": "Visualizer",
    "dur": 198,
    "views": 670,
    "pop": "Dungeon"
   },
   {
    "id": "w5azY0dH67U",
    "artist": "Oneohtrix Point Never",
    "title": "Long Road Home",
    "year": 2020,
    "dur": 228,
    "views": 678776,
    "pop": "Underground"
   },
   {
    "id": "gSg1Jir1leI",
    "artist": "Oneohtrix Point Never",
    "title": "Cherry Blue",
    "year": 2025,
    "type": "Visualizer",
    "dur": 260,
    "views": 37804,
    "pop": "Dungeon"
   },
   {
    "id": "dQpLiqke4Is",
    "artist": "Oneohtrix Point Never",
    "title": "Nil Admirari",
    "year": 2010,
    "type": "Visualizer",
    "dur": 307,
    "views": 17630,
    "pop": "Dungeon"
   },
   {
    "id": "Ctk3n1V4VP0",
    "artist": "Oneohtrix Point Never",
    "title": "Returnal",
    "year": 2010,
    "type": "Visualizer",
    "dur": 282,
    "views": 18705,
    "pop": "Dungeon"
   },
   {
    "id": "w1X5r5hkSdk",
    "artist": "Oneohtrix Point Never",
    "title": "Andro",
    "year": 2011,
    "type": "Visualizer",
    "dur": 235,
    "views": 115812,
    "pop": "Underground"
   },
   {
    "id": "c5u7IYJBdc0",
    "artist": "Oneohtrix Point Never",
    "title": "Chrome Country (KCRW Session)",
    "year": 2019,
    "type": "Visualizer",
    "dur": 309,
    "views": 1878,
    "pop": "Dungeon"
   },
   {
    "id": "TzZ6-OqjoIg",
    "artist": "Oneohtrix Point Never",
    "title": "The Pure and the Damned (feat. Iggy Pop)",
    "year": 2017,
    "director": "Safdie Brothers",
    "dur": 282,
    "views": 1158103,
    "pop": "Indie"
   },
   {
    "id": "SLfWKghJTWs",
    "artist": "Oneohtrix Point Never",
    "title": "Measuring Ruins",
    "year": 2025,
    "type": "Visualizer",
    "dur": 185,
    "views": 111114,
    "pop": "Underground"
   },
   {
    "id": "XVvxdy67pos",
    "artist": "Oneohtrix Point Never",
    "title": "D.I.S.",
    "year": 2025,
    "type": "Visualizer",
    "dur": 213,
    "views": 25738,
    "pop": "Dungeon"
   },
   {
    "id": "QC9WT_BdJfo",
    "artist": "Oneohtrix Point Never",
    "title": "Still Life (Excerpt)",
    "year": 2013,
    "director": "Nate Boyce",
    "dur": 168,
    "views": 21955,
    "pop": "Dungeon"
   },
   {
    "id": "zVX7lYDCbaQ",
    "artist": "Oneohtrix Point Never",
    "title": "Mutant Standard",
    "year": 2015,
    "type": "Visualizer",
    "dur": 487,
    "views": 15292,
    "pop": "Dungeon"
   },
   {
    "id": "-dRHPGyF614",
    "artist": "Autechre",
    "title": "Montreal",
    "year": 1994,
    "type": "Visualizer",
    "dur": 436,
    "views": 102649,
    "pop": "Underground"
   },
   {
    "id": "dmslZ4ZB13E",
    "artist": "Autechre",
    "title": "Eutow",
    "year": 1995,
    "type": "Visualizer",
    "dur": 256,
    "views": 561581,
    "pop": "Underground"
   },
   {
    "id": "ViwZRYk9P7M",
    "artist": "Autechre",
    "title": "Dael",
    "year": 1995,
    "type": "Visualizer",
    "dur": 400,
    "views": 103509,
    "pop": "Underground"
   },
   {
    "id": "G_jyeolji_8",
    "artist": "Autechre",
    "title": "Rae",
    "year": 1998,
    "type": "Visualizer",
    "dur": 440,
    "views": 55,
    "pop": "Dungeon"
   },
   {
    "id": "NXhhDQ2hm9Y",
    "artist": "Autechre",
    "title": "AE_LIVE_ZAGREB_061116",
    "year": 2016,
    "type": "Live set",
    "dur": 3997,
    "views": 17125,
    "pop": "Dungeon"
   },
   {
    "id": "c5PVSafTLXE",
    "artist": "Autechre",
    "title": "Second Bad Vilbel",
    "year": 1995,
    "director": "Chris Cunningham",
    "dur": 231,
    "views": 1474,
    "pop": "Dungeon"
   },
   {
    "id": "cLzwNmfYOaU",
    "artist": "Autechre",
    "title": "Basscadet",
    "year": 1993,
    "type": "Visualizer",
    "dur": 324,
    "views": 52231,
    "pop": "Dungeon"
   },
   {
    "id": "FTVf5BC4LV8",
    "artist": "Autechre",
    "title": "Cichli",
    "year": 1997,
    "type": "Visualizer",
    "dur": 533,
    "views": 29800,
    "pop": "Dungeon"
   },
   {
    "id": "dnZAedxwVlQ",
    "artist": "Autechre",
    "title": "Altibzz",
    "year": 2008,
    "type": "Visualizer",
    "dur": 173,
    "views": 107740,
    "pop": "Underground"
   },
   {
    "id": "mdhtm6qjmhU",
    "artist": "Autechre",
    "title": "Flutter",
    "year": 1994,
    "type": "Visualizer",
    "dur": 600,
    "views": 42616,
    "pop": "Dungeon"
   },
   {
    "id": "0zXKcOVB-1w",
    "artist": "Autechre",
    "title": "Acroyear2",
    "year": 1998,
    "type": "Visualizer",
    "dur": 520,
    "views": 3770,
    "pop": "Dungeon"
   },
   {
    "id": "UJ76iblZcZ8",
    "artist": "Autechre",
    "title": "Teartear",
    "year": 1994,
    "type": "Visualizer",
    "dur": 406,
    "views": 48825,
    "pop": "Dungeon"
   },
   {
    "id": "0nijTPtDfDs",
    "artist": "Autechre",
    "title": "Yulquen",
    "year": 1994,
    "type": "Visualizer",
    "dur": 397,
    "views": 65444,
    "pop": "Dungeon"
   },
   {
    "id": "2JxhPX_xFhA",
    "artist": "Autechre",
    "title": "y7",
    "year": 2010,
    "type": "Visualizer",
    "dur": 309,
    "views": 11381,
    "pop": "Dungeon"
   },
   {
    "id": "MWCSw_cNxKc",
    "artist": "Squarepusher",
    "title": "Come On My Selector",
    "year": 1997,
    "director": "Chris Cunningham",
    "dur": 445,
    "views": 791349,
    "pop": "Underground"
   },
   {
    "id": "Ou609cWSFHM",
    "artist": "Squarepusher",
    "title": "Iambic 9 Poetry",
    "year": 2004,
    "type": "Visualizer",
    "dur": 416,
    "views": 24566,
    "pop": "Dungeon"
   },
   {
    "id": "s0AOTdzyiLg",
    "artist": "Squarepusher",
    "title": "Beep Street",
    "year": 1997,
    "type": "Visualizer",
    "dur": 398,
    "views": 638051,
    "pop": "Underground"
   },
   {
    "id": "9XaB_LmlqL0",
    "artist": "Squarepusher",
    "title": "Tommib",
    "year": 2001,
    "type": "Visualizer",
    "dur": 80,
    "views": 119359,
    "pop": "Underground"
   },
   {
    "id": "cAvdRtOdRcM",
    "artist": "Squarepusher",
    "title": "K2 Central",
    "year": 2026,
    "dur": 275,
    "views": 127851,
    "pop": "Underground"
   },
   {
    "id": "Mp0JLqc8oTQ",
    "artist": "Squarepusher",
    "title": "Theme From Ernest Borgnine",
    "year": 1996,
    "type": "Visualizer",
    "dur": 477,
    "views": 309069,
    "pop": "Underground"
   },
   {
    "id": "wiycAAoaK2k",
    "artist": "Squarepusher",
    "title": "Squarepusher Theme",
    "year": 1996,
    "type": "Visualizer",
    "dur": 382,
    "views": 332782,
    "pop": "Underground"
   },
   {
    "id": "v8PvoUkcjE4",
    "artist": "Squarepusher",
    "title": "My Red Hot Car (Girl)",
    "year": 2001,
    "type": "Visualizer",
    "dur": 301,
    "views": 29984,
    "pop": "Dungeon"
   },
   {
    "id": "I3t1QjTM8tk",
    "artist": "Squarepusher",
    "title": "Rustic Raver",
    "year": 1997,
    "type": "Visualizer",
    "dur": 309,
    "views": 58293,
    "pop": "Dungeon"
   },
   {
    "id": "RPN9H1xsOhs",
    "artist": "Squarepusher",
    "title": "Nervelevers",
    "year": 2020,
    "type": "Visualizer",
    "dur": 330,
    "views": 34178,
    "pop": "Dungeon"
   },
   {
    "id": "jRVkh7gpY1E",
    "artist": "Squarepusher",
    "title": "Vortrack",
    "year": 2020,
    "type": "Visualizer",
    "dur": 328,
    "views": 10201,
    "pop": "Dungeon"
   },
   {
    "id": "Zqy_AtKKRC8",
    "artist": "Squarepusher",
    "title": "Stor Eiglass",
    "year": 2015,
    "type": "Visualizer",
    "dur": 273,
    "views": 22366,
    "pop": "Dungeon"
   },
   {
    "id": "I3e1YCLV9bA",
    "artist": "Squarepusher",
    "title": "Hello Meow (live at KOKO, London)",
    "year": 2006,
    "type": "Live performance",
    "dur": 136,
    "views": 232621,
    "pop": "Underground"
   },
   {
    "id": "sjybzwxORz0",
    "artist": "Squarepusher",
    "title": "Dark Steering",
    "year": 2012,
    "dur": 412,
    "views": 145385,
    "pop": "Underground"
   },
   {
    "id": "XyUSykPVlYc",
    "artist": "Squarepusher",
    "title": "303 Scopem Hard (live at Hackney Empire, 2012)",
    "year": 2012,
    "director": "The Film Atelier",
    "type": "Live performance",
    "dur": 308,
    "views": 31686,
    "pop": "Dungeon"
   },
   {
    "id": "e_Ue_P7vcRE",
    "artist": "Aphex Twin",
    "title": "Blackbox Life Recorder 21f",
    "year": 2023,
    "dur": 269,
    "views": 2542803,
    "pop": "Indie"
   },
   {
    "id": "38RMZ9H7Cg8",
    "artist": "Aphex Twin",
    "title": "On",
    "year": 1993,
    "director": "Jarvis Cocker",
    "dur": 228,
    "views": 1793152,
    "pop": "Indie"
   },
   {
    "id": "SqayDnQ2wmw",
    "artist": "Aphex Twin",
    "title": "T69 Collapse",
    "year": 2018,
    "director": "Weirdcore",
    "dur": 319,
    "views": 5831354,
    "pop": "Indie"
   },
   {
    "id": "KFeUBOJgaLU",
    "artist": "Aphex Twin",
    "title": "Ventolin",
    "year": 1995,
    "director": "Steven Doughton & Gavin Wilson",
    "dur": 276,
    "views": 753559,
    "pop": "Underground"
   },
   {
    "id": "9_-99eBBhFc",
    "artist": "Aphex Twin",
    "title": "Donkey Rhubarb",
    "year": 1995,
    "dur": 232,
    "views": 486903,
    "pop": "Underground"
   },
   {
    "id": "RUAJ8KLGqis",
    "artist": "Aphex Twin",
    "title": "minipops 67 [120.2][source field mix]",
    "year": 2014,
    "type": "Visualizer",
    "dur": 288,
    "views": 3812000,
    "pop": "Indie"
   },
   {
    "id": "sWcLccMuCA8",
    "artist": "Aphex Twin",
    "title": "Xtal",
    "year": 1992,
    "type": "Visualizer",
    "dur": 294,
    "views": 16976973,
    "pop": "Mainstream"
   },
   {
    "id": "OtAweb0IV14",
    "artist": "Aphex Twin",
    "title": "Pulsewidth",
    "year": 1992,
    "type": "Visualizer",
    "dur": 229,
    "views": 5706168,
    "pop": "Indie"
   },
   {
    "id": "uxTdTaNIUxo",
    "artist": "Aphex Twin",
    "title": "Avril 14th",
    "year": 2001,
    "type": "Visualizer",
    "dur": 126,
    "views": 3741055,
    "pop": "Indie"
   },
   {
    "id": "-yNHlKAzyVA",
    "artist": "Aphex Twin",
    "title": "Flim",
    "year": 1997,
    "type": "Visualizer",
    "dur": 178,
    "views": 4422713,
    "pop": "Indie"
   },
   {
    "id": "6yy-Es6rp3U",
    "artist": "Aphex Twin",
    "title": "Girl/Boy Song",
    "year": 1996,
    "type": "Visualizer",
    "dur": 293,
    "views": 387665,
    "pop": "Underground"
   },
   {
    "id": "UoNlG9g1E2E",
    "artist": "Aphex Twin",
    "title": "#3",
    "year": 1994,
    "type": "Visualizer",
    "dur": 465,
    "views": 282660,
    "pop": "Underground"
   },
   {
    "id": "BoIr6gBMzw8",
    "artist": "Aphex Twin",
    "title": "Ageispolis",
    "year": 1992,
    "dur": 338,
    "views": 1663,
    "pop": "Dungeon"
   },
   {
    "id": "ulj5UJ5GHvE",
    "artist": "Aphex Twin",
    "title": "Alberto Balsalm",
    "year": 1995,
    "type": "Visualizer",
    "dur": 311,
    "views": 8847874,
    "pop": "Indie"
   },
   {
    "id": "Xxk-ryO6J2I",
    "artist": "Aphex Twin",
    "title": "Heliosphan",
    "year": 1992,
    "type": "Visualizer",
    "dur": 294,
    "views": 3521324,
    "pop": "Indie"
   },
   {
    "id": "FwaxQho_65g",
    "artist": "Alessandro Cortini",
    "title": "Verde",
    "year": 2021,
    "dur": 324,
    "views": 40580,
    "pop": "Dungeon"
   },
   {
    "id": "H74JhRzCPC4",
    "artist": "Alessandro Cortini",
    "title": "Lo Specchio",
    "year": 2021,
    "dur": 336,
    "views": 32694,
    "pop": "Dungeon"
   },
   {
    "id": "wK_o5MMkK7k",
    "artist": "Alessandro Cortini",
    "title": "Batticuore",
    "year": 2019,
    "type": "Visualizer",
    "dur": 315,
    "views": 7115,
    "pop": "Dungeon"
   },
   {
    "id": "U4QCSjUJiYE",
    "artist": "Alessandro Cortini",
    "title": "Chiaroscuro",
    "year": 2021,
    "type": "Visualizer",
    "dur": 477,
    "views": 2749,
    "pop": "Dungeon"
   },
   {
    "id": "bU3hss6UDME",
    "artist": "Alessandro Cortini",
    "title": "Corri",
    "year": 2021,
    "type": "Visualizer",
    "dur": 258,
    "views": 3223,
    "pop": "Dungeon"
   },
   {
    "id": "pu_GOPqgKe4",
    "artist": "Oklou",
    "title": "family and friends",
    "year": 2024,
    "type": "Visualizer",
    "dur": 177,
    "views": 2102,
    "pop": "Dungeon"
   },
   {
    "id": "haEH7C1lpNI",
    "artist": "Oklou",
    "title": "harvest sky (ft. underscores)",
    "year": 2024,
    "type": "Visualizer",
    "dur": 234,
    "views": 1087590,
    "pop": "Indie"
   },
   {
    "id": "qs9b2qhsSvc",
    "artist": "Oklou",
    "title": "galore",
    "year": 2020,
    "dur": 170,
    "views": 316757,
    "pop": "Underground"
   },
   {
    "id": "PwXOgzmTbVU",
    "artist": "Arca",
    "title": "Desafío",
    "year": 2017,
    "director": "Jesse Kanda",
    "dur": 257,
    "views": 1480643,
    "pop": "Indie"
   },
   {
    "id": "0WKWZ9y-dvU",
    "artist": "Arca",
    "title": "Reverie",
    "year": 2017,
    "director": "Jesse Kanda",
    "dur": 197,
    "views": 3004396,
    "pop": "Indie"
   },
   {
    "id": "AZKPd3k6O6A",
    "artist": "Arca",
    "title": "Mequetrefe",
    "year": 2020,
    "director": "Carlos Sáez, Arca, Kynan Puru Watt",
    "dur": 142,
    "views": 2783255,
    "pop": "Indie"
   },
   {
    "id": "RDzyyTHLQfo",
    "artist": "Arca",
    "title": "KLK (feat. Rosalía)",
    "year": 2020,
    "type": "Visualizer",
    "dur": 228,
    "views": 6495207,
    "pop": "Indie"
   },
   {
    "id": "7iedUG5Kpis",
    "artist": "Floating Points",
    "title": "Del Oro",
    "year": 2024,
    "dur": 375,
    "views": 234009,
    "pop": "Underground"
   },
   {
    "id": "WezWspsKgpM",
    "artist": "Floating Points",
    "title": "Anasickmodular",
    "year": 2019,
    "director": "Hamill Industries",
    "dur": 281,
    "views": 294538,
    "pop": "Underground"
   },
   {
    "id": "JFd7t7rFbCY",
    "artist": "Floating Points",
    "title": "Problems",
    "year": 2022,
    "dur": 185,
    "views": 148910,
    "pop": "Underground"
   },
   {
    "id": "MWLpR6Fsc6Q",
    "artist": "Floating Points",
    "title": "Birth4000",
    "year": 2023,
    "type": "Visualizer",
    "dur": 287,
    "views": 420762,
    "pop": "Underground"
   },
   {
    "id": "CSEKLX6OUFI",
    "artist": "Floating Points",
    "title": "Last Bloom",
    "year": 2019,
    "type": "Visualizer",
    "dur": 354,
    "views": 41178,
    "pop": "Dungeon"
   },
   {
    "id": "c8TB_7tDMKQ",
    "artist": "Baseck",
    "title": "TIME TO PARTY",
    "year": 2022,
    "director": "Derek Holguin (Lucid Interval)",
    "dur": 269,
    "views": 5239,
    "pop": "Dungeon"
   },
   {
    "id": "i347xRkq62k",
    "artist": "Aura T-09 & Baseck",
    "title": "West Coast (Pt. 1)",
    "year": 2022,
    "director": "Recsoverto & Julien Marmar",
    "dur": 224,
    "views": 10053,
    "pop": "Dungeon"
   },
   {
    "id": "EDg52ePLVHE",
    "artist": "Baseck",
    "title": "145",
    "year": 2019,
    "type": "Visualizer",
    "dur": 257,
    "views": 2605,
    "pop": "Dungeon"
   },
   {
    "id": "mVcosr0RSV8",
    "artist": "Baseck",
    "title": "L.I.F.E.",
    "year": 2019,
    "type": "Visualizer",
    "dur": 257,
    "views": 2549,
    "pop": "Dungeon"
   },
   {
    "id": "FrXCRcFSkpk",
    "artist": "Machine Girl",
    "title": "Ass2Mars",
    "year": 2024,
    "director": "Sandy Loaf",
    "dur": 230,
    "views": 364076,
    "pop": "Underground"
   },
   {
    "id": "4HolYenvF6w",
    "artist": "Machine Girl",
    "title": "Until I Die",
    "year": 2024,
    "director": "Bryan M. Ferguson",
    "dur": 249,
    "views": 896524,
    "pop": "Underground"
   },
   {
    "id": "ESZ_O0_anJU",
    "artist": "Machine Girl",
    "title": "Come On Baby, Scrape My Data",
    "year": 2025,
    "dur": 194,
    "views": 704307,
    "pop": "Underground"
   },
   {
    "id": "nh5TjC3ZIDg",
    "artist": "Machine Girl",
    "title": "Rabbit Season",
    "year": 2025,
    "dur": 247,
    "views": 215644,
    "pop": "Underground"
   },
   {
    "id": "R5tW_pjzRY8",
    "artist": "Machine Girl",
    "title": "Dread Architect (feat. Drumcorps)",
    "year": 2025,
    "dur": 302,
    "views": 115011,
    "pop": "Underground"
   },
   {
    "id": "dVsdh98eapI",
    "artist": "Machine Girl",
    "title": "Krystle (URL Cyber Palace Mix)",
    "year": 2014,
    "dur": 216,
    "views": 1635019,
    "pop": "Indie"
   },
   {
    "id": "baYqvk5Db80",
    "artist": "Machine Girl",
    "title": "Ghost",
    "year": 2014,
    "dur": 186,
    "views": 5594277,
    "pop": "Indie"
   },
   {
    "id": "Il_51tSLadg",
    "artist": "Machine Girl",
    "title": "Mchngrl vs Wlfgrl",
    "year": 2017,
    "dur": 311,
    "views": 438788,
    "pop": "Underground"
   },
   {
    "id": "NbkAdwgPCwo",
    "artist": "Machine Girl",
    "title": "Devil Speak",
    "year": 2020,
    "dur": 205,
    "views": 152949,
    "pop": "Underground"
   },
   {
    "id": "r6DU15rWnJs",
    "artist": "Ninajirachi",
    "title": "It's You (feat. daine)",
    "year": 2026,
    "director": "Aria Z",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "r6DU15rWnJs",
    "artist": "Ninajirachi",
    "title": "It's You (feat. daine)",
    "year": 2026,
    "director": "Aria Z",
    "dur": 173,
    "views": 542549,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "p2ZdeIKJA8c",
    "artist": "Ninajirachi",
    "title": "Infohazard",
    "year": 2025,
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "p2ZdeIKJA8c",
    "artist": "Ninajirachi",
    "title": "Infohazard",
    "year": 2025,
    "dur": 274,
    "views": 2326839,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "MxekyGtqcNE",
    "artist": "Ninajirachi",
    "title": "iPod Touch",
    "year": 2025,
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "MxekyGtqcNE",
    "artist": "Ninajirachi",
    "title": "iPod Touch",
    "year": 2025,
    "dur": 241,
    "views": 2238926,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "HWl1Tu9oZmY",
    "artist": "Ninajirachi",
    "title": "Fuck My Computer",
    "year": 2025,
    "director": "Ball Bass John",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "HWl1Tu9oZmY",
    "artist": "Ninajirachi",
    "title": "Fuck My Computer",
    "year": 2025,
    "director": "Ball Bass John",
    "dur": 193,
    "views": 525179,
    "from": "2026-12-08T03:27:00Z",
    "until": "2026-12-08T03:38:00Z"
   },
   {
    "id": "K9AJIlVE0YA",
    "artist": "Ninajirachi",
    "title": "All I Am",
    "year": 2025,
    "director": "Passive Kneeling",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "K9AJIlVE0YA",
    "artist": "Ninajirachi",
    "title": "All I Am",
    "year": 2025,
    "director": "Passive Kneeling",
    "dur": 193,
    "views": 786261,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "KmnBVtosVik",
    "artist": "Ninajirachi",
    "title": "Ice u out (feat. Kota Banks)",
    "year": 2025,
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "KmnBVtosVik",
    "artist": "Ninajirachi",
    "title": "Ice u out (feat. Kota Banks)",
    "year": 2025,
    "dur": 205,
    "views": 263370,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "bmjouiS2lQs",
    "artist": "Ninajirachi",
    "title": "girl EDM",
    "year": 2024,
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "bmjouiS2lQs",
    "artist": "Ninajirachi",
    "title": "girl EDM",
    "year": 2024,
    "dur": 192,
    "views": 235973,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "MTN6TPORuaM",
    "artist": "Ninajirachi",
    "title": "Wayside",
    "year": 2023,
    "director": "Passive Kneeling",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "MTN6TPORuaM",
    "artist": "Ninajirachi",
    "title": "Wayside",
    "year": 2023,
    "director": "Passive Kneeling",
    "dur": 149,
    "views": 425003,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "Mdg9mmkoTOM",
    "artist": "Ninajirachi",
    "title": "Things I Never Nu",
    "year": 2022,
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "Mdg9mmkoTOM",
    "artist": "Ninajirachi",
    "title": "Things I Never Nu",
    "year": 2022,
    "dur": 229,
    "views": 25031,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "Y-rlbZpyaQM",
    "artist": "Ninajirachi",
    "title": "Petroleum",
    "year": 2022,
    "director": "Passive Kneeling",
    "dur": 240,
    "until": "2026-12-08T03:27:00Z"
   },
   {
    "id": "Y-rlbZpyaQM",
    "artist": "Ninajirachi",
    "title": "Petroleum",
    "year": 2022,
    "director": "Passive Kneeling",
    "dur": 203,
    "views": 54933,
    "from": "2026-12-08T03:27:00Z"
   },
   {
    "id": "GxpyBH2y-ms",
    "artist": "yeule",
    "title": "Click",
    "year": 2026,
    "dur": 325,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "UH00kvJE87s",
    "artist": "yeule",
    "title": "VV",
    "year": 2025,
    "dur": 245,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "XjUKQSmGw-U",
    "artist": "yeule",
    "title": "Evangelic Girl is a Gun",
    "year": 2025,
    "dur": 198,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "mjjMoG4-s28",
    "artist": "yeule",
    "title": "Poison Arrow",
    "year": 2019,
    "dur": 282,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "IYky8WReM10",
    "artist": "yeule",
    "title": "Pretty Bones",
    "year": 2019,
    "dur": 195,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "53kRp2XJ-PI",
    "artist": "Sega Bodega",
    "title": "Set Me Free, I'm an Animal",
    "year": 2024,
    "dur": 217,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Wditpd0AvjI",
    "artist": "Sega Bodega",
    "title": "I Need Nothing From You",
    "year": 2021,
    "dur": 218,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "lWCXhmr9C9s",
    "artist": "Sega Bodega",
    "title": "Make U Stay (with Låpsley)",
    "year": 2020,
    "dur": 258,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "FxJMDnF4MGM",
    "artist": "Sega Bodega",
    "title": "Raising Hell",
    "year": 2020,
    "dur": 189,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "5U-3Hh7Zky8",
    "artist": "Sega Bodega",
    "title": "Salv Goes to Hollywood",
    "year": 2020,
    "dur": 185,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "IF3Yvb7-jWM",
    "artist": "Sega Bodega",
    "title": "U Suck",
    "year": 2019,
    "dur": 211,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "3hPjbc6wRfA",
    "artist": "Iglooghost",
    "title": "Big Protector",
    "year": 2021,
    "dur": 241,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "TP0FX9GDoiU",
    "artist": "Iglooghost",
    "title": "Clear Tamei",
    "year": 2020,
    "dur": 262,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "-Drym71SeOY",
    "artist": "Iglooghost",
    "title": "Amu",
    "year": 2020,
    "dur": 286,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "TzF1h6h2OtQ",
    "artist": "Iglooghost",
    "title": "Yellowfours",
    "year": 2014,
    "dur": 90,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "zVvxbZWD32c",
    "artist": "Iglooghost",
    "title": "Peanut.smoker",
    "year": 2014,
    "dur": 134,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "JqtcsYgn9s4",
    "artist": "Kelly Lee Owens",
    "title": "Higher",
    "year": 2024,
    "dur": 221,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "_EpmtYUfphI",
    "artist": "Kelly Lee Owens",
    "title": "Love You Got",
    "year": 2024,
    "dur": 278,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "bfLZOgjFsHc",
    "artist": "Kelly Lee Owens",
    "title": "One (live in Sydney)",
    "year": 2022,
    "type": "Live performance",
    "dur": 233,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "53EWchMsij8",
    "artist": "Kelly Lee Owens",
    "title": "On",
    "year": 2020,
    "dur": 314,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "4kW0vbVEIXE",
    "artist": "Kelly Lee Owens",
    "title": "Melt!",
    "year": 2020,
    "dur": 214,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "FdDf2Ib4B64",
    "artist": "Kelly Lee Owens",
    "title": "Anxi",
    "year": 2017,
    "dur": 232,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Ad8UKVPIKI4",
    "artist": "Danny L Harle",
    "title": "Laa",
    "year": 2026,
    "dur": 239,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "8cvrx8SLO7g",
    "artist": "Danny L Harle",
    "title": "≋C≋",
    "year": 2025,
    "dur": 110,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "u6dW0g4WgY0",
    "artist": "Danny L Harle",
    "title": "Ashes of Love (feat. Caroline Polachek)",
    "year": 2016,
    "dur": 209,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "CrFcxR4Y6C0",
    "artist": "Danny L Harle",
    "title": "Super Natural (feat. Carly Rae Jepsen)",
    "year": 2016,
    "dur": 228,
    "from": "2026-12-08T03:38:00Z",
    "until": "2026-12-09T12:52:00Z"
   },
   {
    "id": "GZZOeOnXm20",
    "artist": "Coucou Chloe",
    "title": "WIZZ",
    "year": 2021,
    "dur": 176,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "XP8Hp3j01io",
    "artist": "Coucou Chloe",
    "title": "GECKO",
    "year": 2019,
    "dur": 165,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Ah9dtVqji_s",
    "artist": "Lyra Pramuk",
    "title": "Oracle",
    "year": 2025,
    "dur": 170,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Kp5Wp1hiw_c",
    "artist": "Lyra Pramuk",
    "title": "Meridian",
    "year": 2025,
    "dur": 287,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "xIn0HhZ7_94",
    "artist": "Lyra Pramuk",
    "title": "New Moon (live in MAGMA SLIT)",
    "year": 2022,
    "type": "Live performance",
    "dur": 539,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Uc6sREBaGa4",
    "artist": "Amnesia Scanner",
    "title": "AS Disco",
    "year": 2024,
    "dur": 243,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "cNpPs0gn5Mc",
    "artist": "Amnesia Scanner",
    "title": "AS Over",
    "year": 2024,
    "dur": 207,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "N8mT3-YvmxE",
    "artist": "Amnesia Scanner",
    "title": "AS Going (feat. LYZZA)",
    "year": 2020,
    "dur": 202,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "5CEmVTzmzpw",
    "artist": "Amnesia Scanner",
    "title": "AS A.W.O.L",
    "year": 2018,
    "dur": 210,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "qFLwScpaR-o",
    "artist": "Ecco2k",
    "title": "Echo",
    "year": 2026,
    "dur": 198,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "25A5Y0_qHCc",
    "artist": "Ecco2k",
    "title": "Aldehydes and Ketones",
    "year": 2026,
    "dur": 242,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "4An4oR035j8",
    "artist": "Ecco2k",
    "title": "Amygdala (with bladee)",
    "year": 2022,
    "dur": 202,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "xPTh0Ndk-UY",
    "artist": "Ecco2k",
    "title": "Security!",
    "year": 2020,
    "dur": 156,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Rs_kavGKeHI",
    "artist": "Ecco2k",
    "title": "Peroxide",
    "year": 2020,
    "dur": 218,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "TAFekxeTAwE",
    "artist": "Marina Herlop",
    "title": "miu (live)",
    "year": 2021,
    "type": "Live performance",
    "dur": 243,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "0mpB8wuBJhI",
    "artist": "Marina Herlop",
    "title": "La Alhambra (live)",
    "year": 2024,
    "type": "Live performance",
    "dur": 316,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "loB0kmz_0MM",
    "artist": "Björk",
    "title": "Jóga",
    "dur": 194,
    "views": 6129739,
    "from": "2026-12-08T20:04:00Z"
   },
   {
    "id": "jPeheoBa2_Y",
    "artist": "Björk",
    "title": "Army of Me",
    "year": 1995,
    "director": "Michel Gondry",
    "dur": 267,
    "views": 16274427,
    "from": "2026-12-08T20:04:00Z"
   },
   {
    "id": "6CSiU0j_lFA",
    "artist": "Björk",
    "title": "Hyperballad",
    "year": 1996,
    "director": "Michel Gondry",
    "dur": 239,
    "views": 4923264,
    "from": "2026-12-08T20:04:00Z"
   },
   {
    "id": "u0cS1FaKPWY",
    "artist": "Björk",
    "title": "All Is Full of Love",
    "year": 1999,
    "director": "Chris Cunningham",
    "dur": 250,
    "views": 5303904,
    "from": "2026-12-08T20:04:00Z"
   }
  ]
 },
 {
  "id": "paracetamol",
  "name": "Paracetamol",
  "tagline": "Healing music: ambient, classical, slow and sweet.",
  "curator": "",
  "theme": {
   "bg": "#a9d6e5",
   "ink": "#0d2630",
   "logo": "bubbles",
   "accent": "#ffffff",
   "bgFade": 0.45,
   "bgTile": 320,
   "bgImage": "bg/paracetamol.gif",
   "logoInk": "#15759e",
   "logoShadow": "#80d9ff"
  },
  "videos": [
   {
    "id": "A2zKARkpDW4",
    "artist": "Boards of Canada",
    "title": "Dayvan Cowboy",
    "year": 2006,
    "dur": 276,
    "views": 5441419,
    "pop": "Indie"
   },
   {
    "id": "z9tECKZ60zk",
    "artist": "Ryuichi Sakamoto",
    "title": "Merry Christmas Mr. Lawrence (Playing the Piano 2022)",
    "year": 2022,
    "type": "Live performance",
    "dur": 353,
    "views": 28499953,
    "pop": "Mainstream"
   },
   {
    "id": "NSzjzjT6WV4",
    "artist": "Arvo Pärt",
    "title": "Spiegel im Spiegel (Max Ruisi & Siwan Rhys)",
    "year": 2026,
    "director": "Jessie Rodger",
    "type": "Live performance",
    "dur": 639,
    "views": 765,
    "pop": "Dungeon"
   },
   {
    "id": "OlaTeXX3uH8",
    "artist": "Brian Eno",
    "title": "An Ending (Ascent)",
    "year": 2019,
    "dur": 261,
    "views": 3631624,
    "pop": "Indie"
   },
   {
    "id": "ViHikTJ5niI",
    "artist": "Laraaji",
    "title": "Flow Goes The Universe (live, Sydney Opera House)",
    "year": 2025,
    "type": "Live performance",
    "dur": 1325,
    "views": 710,
    "pop": "Dungeon"
   },
   {
    "id": "TdBq4ogAc5A",
    "artist": "Rafael Anton Irrisari",
    "title": "Peripeteia",
    "year": 2020,
    "dur": 2550,
    "views": 15503,
    "pop": "Dungeon"
   },
   {
    "id": "mjnAE5go9dI",
    "artist": "William Basinski",
    "title": "The Disintegration Loops",
    "year": 2002,
    "dur": 3816,
    "views": 2481064,
    "pop": "Indie"
   },
   {
    "id": "Qe115KOzhnY",
    "artist": "Stars of the Lid",
    "title": "Tippy's Demise (live, Holy Trinity Church, Leeds)",
    "year": 2008,
    "type": "Live performance",
    "dur": 600,
    "views": 2002,
    "pop": "Dungeon"
   },
   {
    "id": "-_sMbeZFeU8",
    "artist": "Grouper",
    "title": "Live at FORM Arcosanti",
    "year": 2018,
    "type": "Live set",
    "dur": 2713,
    "views": 8493,
    "pop": "Dungeon"
   },
   {
    "id": "8gkpp7dn2j8",
    "artist": "Tim Hecker",
    "title": "Virginal I / The Piano Drop (live, Pitchfork 2012)",
    "year": 2012,
    "type": "Live performance",
    "dur": 520,
    "views": 37404,
    "pop": "Dungeon"
   },
   {
    "id": "TO8kwMJuSvU",
    "artist": "Hiroshi Yoshimura",
    "title": "Green",
    "year": 1986,
    "type": "Visualizer",
    "dur": 314,
    "views": 222411,
    "pop": "Underground"
   },
   {
    "id": "ZXJWO2FQ16c",
    "artist": "Steve Reich",
    "title": "Music for 18 Musicians (eighth blackbird)",
    "year": 2011,
    "type": "Live set",
    "dur": 3956,
    "views": 2736500,
    "pop": "Indie"
   },
   {
    "id": "kLe42LkN-mo",
    "artist": "Julianna Barwick",
    "title": "Inspirit",
    "year": 2020,
    "dur": 248,
    "views": 170179,
    "pop": "Underground"
   },
   {
    "id": "DuOTVW7p1cU",
    "artist": "Midori Takada",
    "title": "Solo drum piece (live, Barbican 2017)",
    "year": 2017,
    "type": "Live performance",
    "dur": 197,
    "views": 4380,
    "pop": "Dungeon"
   },
   {
    "id": "Q5H9ouV4Uds",
    "artist": "Harold Budd & Laraaji",
    "title": "Live in a cave, Lanzarote 1989",
    "year": 1989,
    "type": "Live performance",
    "dur": 979,
    "views": 39288,
    "pop": "Dungeon"
   },
   {
    "id": "rJqoviiatHQ",
    "artist": "William Basinski",
    "title": "El Camino Real 1.8",
    "type": "Visualizer",
    "dur": 405,
    "views": 1371,
    "pop": "Dungeon"
   },
   {
    "id": "cbWH7oYFGJ8",
    "artist": "William Basinski",
    "title": "El Camino Real 1.1",
    "type": "Visualizer",
    "dur": 255,
    "views": 7186,
    "pop": "Dungeon"
   },
   {
    "id": "pOIMQeFPfL8",
    "artist": "William Basinski",
    "title": "El Camino Real 1.2",
    "type": "Visualizer",
    "dur": 285,
    "views": 2345,
    "pop": "Dungeon"
   },
   {
    "id": "S6OJmcu-Epg",
    "artist": "William Basinski",
    "title": "El Camino Real 1.3",
    "type": "Visualizer",
    "dur": 319,
    "views": 2192,
    "pop": "Dungeon"
   },
   {
    "id": "hfBrnH3-aJQ",
    "artist": "William Basinski",
    "title": "El Camino Real 1.4",
    "type": "Visualizer",
    "dur": 320,
    "views": 3889,
    "pop": "Dungeon"
   },
   {
    "id": "-RBGG9WoYw8",
    "artist": "William Basinski",
    "title": "El Camino Real 1.5",
    "type": "Visualizer",
    "dur": 299,
    "views": 1931,
    "pop": "Dungeon"
   },
   {
    "id": "ktMKgzHnERo",
    "artist": "William Basinski",
    "title": "El Camino Real 1.6",
    "type": "Visualizer",
    "dur": 177,
    "views": 4727,
    "pop": "Dungeon"
   },
   {
    "id": "79yVk9_M91c",
    "artist": "William Basinski",
    "title": "El Camino Real 1.7",
    "type": "Visualizer",
    "dur": 320,
    "views": 1377,
    "pop": "Dungeon"
   },
   {
    "id": "kj5kTX00QbA",
    "artist": "William Basinski",
    "title": "El Camino Real 1.9",
    "type": "Visualizer",
    "dur": 620,
    "views": 1355,
    "pop": "Dungeon"
   },
   {
    "id": "iThhLjlzOxk",
    "artist": "William Basinski",
    "title": "El Camino Real",
    "type": "Visualizer",
    "dur": 3000,
    "views": 72685,
    "pop": "Dungeon"
   },
   {
    "id": "o4R9w-AKHxI",
    "artist": "Autechre",
    "title": "Overand",
    "type": "Visualizer",
    "dur": 454,
    "views": 60361,
    "pop": "Dungeon"
   },
   {
    "id": "l2QKkABbFPk",
    "artist": "Rafael Anton Irisarri",
    "title": "Displacement",
    "type": "Visualizer",
    "dur": 252,
    "views": 401126,
    "pop": "Underground"
   },
   {
    "id": "F5SykQQzJ28",
    "artist": "Lawrence English",
    "title": "Even The Horizon Knows Its Bounds (excerpt II) (feat. Chris Abrahams & Jim O'Rourke)",
    "type": "Visualizer",
    "dur": 260,
    "views": 968,
    "pop": "Dungeon"
   },
   {
    "id": "cI9aTVOOkyI",
    "artist": "Siavash Amini",
    "title": "What Wind Whispered To The Trees",
    "type": "Visualizer",
    "dur": 388,
    "views": 342,
    "pop": "Dungeon"
   },
   {
    "id": "QiDbkQkb9mA",
    "artist": "Ryuichi Sakamoto",
    "title": "Life, Life (immersion 2023)",
    "type": "Visualizer",
    "dur": 262,
    "views": 7686,
    "pop": "Dungeon"
   },
   {
    "id": "ZFXwlZx4MGY",
    "artist": "Dead Can Dance",
    "title": "Ascension",
    "type": "Visualizer",
    "dur": 185,
    "views": 270061,
    "pop": "Underground"
   },
   {
    "id": "EP1P0EnEBn8",
    "artist": "Dalhous",
    "title": "Transference",
    "type": "Visualizer",
    "dur": 256,
    "views": 883,
    "pop": "Dungeon"
   },
   {
    "id": "rRKx5fabdf4",
    "artist": "Bobby Krlic",
    "title": "Attestupan",
    "type": "Visualizer",
    "dur": 212,
    "views": 123803,
    "pop": "Underground"
   },
   {
    "id": "uCaWHlhD-0A",
    "artist": "Oneohtrix Point Never",
    "title": "Months",
    "type": "Visualizer",
    "dur": 186,
    "views": 7067,
    "pop": "Dungeon"
   },
   {
    "id": "fjTjln54Phc",
    "artist": "Tim Hecker",
    "title": "Whitecaps of White Noise I",
    "type": "Visualizer",
    "dur": 450,
    "views": 54828,
    "pop": "Dungeon"
   },
   {
    "id": "b236Lg3PYAw",
    "artist": "Tim Hecker",
    "title": "Dungeoneering",
    "type": "Visualizer",
    "dur": 325,
    "views": 159668,
    "pop": "Underground"
   },
   {
    "id": "6Sh2JrFZLiA",
    "artist": "Thomas Köner",
    "title": "Montenegro Hour Eleven",
    "type": "Visualizer",
    "dur": 299,
    "views": 1040,
    "pop": "Dungeon"
   },
   {
    "id": "Zw73vBHNinA",
    "artist": "Thomas Köner",
    "title": "Century Park Shanghai",
    "type": "Visualizer",
    "dur": 307,
    "views": 545,
    "pop": "Dungeon"
   },
   {
    "id": "rgWjxXlbj78",
    "artist": "Dali Muru & The Polyphonic Swarm",
    "title": "Un Cavretico",
    "type": "Visualizer",
    "dur": 267,
    "views": 147,
    "pop": "Dungeon"
   },
   {
    "id": "qVttsRMbXv8",
    "artist": "Low Flung",
    "title": "Oil in the Mangroves, Pt. 2",
    "type": "Visualizer",
    "dur": 1224,
    "views": 155,
    "pop": "Dungeon"
   },
   {
    "id": "8CD5EhwFkMM",
    "artist": "Enya",
    "title": "Dan y Dŵr (2009 Remaster)",
    "type": "Visualizer",
    "dur": 103,
    "views": 277952,
    "pop": "Underground"
   },
   {
    "id": "_zy6QHuyCds",
    "artist": "Enya",
    "title": "Eclipse (2009 Remaster)",
    "type": "Visualizer",
    "dur": 93,
    "views": 363165,
    "pop": "Underground"
   },
   {
    "id": "SSfiN0vVXqA",
    "artist": "Yann Novak",
    "title": "Snowfall",
    "type": "Visualizer",
    "dur": 3600,
    "views": 474,
    "pop": "Dungeon"
   },
   {
    "id": "xNpuXF5rwXs",
    "artist": "Ian William Craig",
    "title": "Drifting to Void on All Sides",
    "type": "Visualizer",
    "dur": 255,
    "views": 872,
    "pop": "Dungeon"
   },
   {
    "id": "1Wb95euPuSc",
    "artist": "Joe Hisaishi",
    "title": "HANA-BI",
    "type": "Visualizer",
    "dur": 223,
    "views": 872463,
    "pop": "Underground"
   },
   {
    "id": "xbdwnEc3EcE",
    "artist": "Alva Noto",
    "title": "Xerrox Monophaser 2",
    "type": "Visualizer",
    "dur": 332,
    "views": 22950,
    "pop": "Dungeon"
   },
   {
    "id": "i8FAq6OgWpI",
    "artist": "Coil",
    "title": "Queens Of The Circulating Library",
    "type": "Visualizer",
    "dur": 2965,
    "views": 10623,
    "pop": "Dungeon"
   },
   {
    "id": "oQZ0fbEnOyU",
    "artist": "Robin Guthrie & Harold Budd",
    "title": "Bordeaux",
    "type": "Visualizer",
    "dur": 1287,
    "views": 364599,
    "pop": "Underground"
   },
   {
    "id": "a1uxPMCxiZk",
    "artist": "Abul Mogard & Rafael Anton Irisarri",
    "title": "Over the Domes",
    "type": "Visualizer",
    "dur": 508,
    "views": 4156,
    "pop": "Dungeon"
   },
   {
    "id": "WzwLZKCvA3o",
    "artist": "Brian Eno",
    "title": "New Space Music (Bonus Track)",
    "type": "Visualizer",
    "dur": 3686,
    "views": 272012,
    "pop": "Underground"
   },
   {
    "id": "GV6LjklKmuY",
    "artist": "Retrovex Ambient",
    "title": "Nostalgic Soundscapes S02E03 | Dimensions | PS2 Console inspired Retro Ambient",
    "type": "Visualizer",
    "dur": 3616,
    "views": 125436,
    "pop": "Underground"
   },
   {
    "id": "SM4tQcUt_mQ",
    "artist": "Boards of Canada",
    "title": "Roygbiv",
    "year": 1998,
    "type": "Visualizer",
    "dur": 150,
    "views": 1737005,
    "pop": "Indie"
   },
   {
    "id": "2SvTeJrAlV0",
    "artist": "Boards of Canada",
    "title": "Turquoise Hexagon Sun",
    "year": 1998,
    "type": "Visualizer",
    "dur": 308,
    "views": 1033307,
    "pop": "Indie"
   },
   {
    "id": "6_lzNFjqGiw",
    "artist": "Boards of Canada",
    "title": "Olson",
    "year": 1998,
    "type": "Visualizer",
    "dur": 92,
    "views": 1272837,
    "pop": "Indie"
   },
   {
    "id": "YSi78g2CXCM",
    "artist": "Boards of Canada",
    "title": "Music Is Math",
    "year": 2002,
    "type": "Visualizer",
    "dur": 322,
    "views": 1001390,
    "pop": "Indie"
   },
   {
    "id": "f2ToXTd14dg",
    "artist": "Boards of Canada",
    "title": "Reach for the Dead",
    "year": 2013,
    "type": "Visualizer",
    "dur": 288,
    "views": 644157,
    "pop": "Underground"
   },
   {
    "id": "ShW8YyueC1s",
    "artist": "Tim Hecker",
    "title": "In the Fog I",
    "year": 2011,
    "type": "Visualizer",
    "dur": 293,
    "views": 106961,
    "pop": "Underground"
   },
   {
    "id": "wMDO-bCVkJg",
    "artist": "Tim Hecker",
    "title": "In the Fog II",
    "year": 2011,
    "type": "Visualizer",
    "dur": 362,
    "views": 137675,
    "pop": "Underground"
   },
   {
    "id": "RETmsiIMTWg",
    "artist": "Tim Hecker",
    "title": "Hatred of Music I",
    "year": 2011,
    "type": "Visualizer",
    "dur": 372,
    "views": 94934,
    "pop": "Dungeon"
   },
   {
    "id": "dh9aJabs-E4",
    "artist": "Tim Hecker",
    "title": "This Life",
    "year": 2018,
    "type": "Visualizer",
    "dur": 523,
    "views": 41720,
    "pop": "Dungeon"
   },
   {
    "id": "JAmjpJ0C6RU",
    "artist": "Tim Hecker",
    "title": "In Death Valley",
    "year": 2018,
    "type": "Visualizer",
    "dur": 337,
    "views": 29861,
    "pop": "Dungeon"
   },
   {
    "id": "xgfw18oEksY",
    "artist": "Ulrich Schnauss",
    "title": "On My Own",
    "year": 2003,
    "type": "Visualizer",
    "dur": 400,
    "views": 46676,
    "pop": "Dungeon"
   },
   {
    "id": "UCKDvzyUq_M",
    "artist": "Ulrich Schnauss",
    "title": "A Strangely Isolated Place",
    "year": 2003,
    "type": "Visualizer",
    "dur": 644,
    "views": 24589,
    "pop": "Dungeon"
   },
   {
    "id": "ShkxpZzciU8",
    "artist": "Ulrich Schnauss",
    "title": "Monday - Paracetamol",
    "year": 2003,
    "type": "Visualizer",
    "dur": 481,
    "views": 77008,
    "pop": "Dungeon"
   },
   {
    "id": "vfH9DiWrxNo",
    "artist": "Ulrich Schnauss",
    "title": "Gone Forever",
    "year": 2003,
    "type": "Visualizer",
    "dur": 501,
    "views": 205239,
    "pop": "Underground"
   },
   {
    "id": "SaP60O1UQJA",
    "artist": "Ulrich Schnauss",
    "title": "Knuddelmaus",
    "year": 2001,
    "type": "Visualizer",
    "dur": 424,
    "views": 108385,
    "pop": "Underground"
   },
   {
    "id": "3Jb2hxXJq4g",
    "artist": "Thomas Köner",
    "title": "Permafrost",
    "year": 1993,
    "type": "Visualizer",
    "dur": 610,
    "views": 20015,
    "pop": "Dungeon"
   },
   {
    "id": "wmdxogx91gg",
    "artist": "Thomas Köner",
    "title": "Nuuk (Air)",
    "year": 2010,
    "type": "Visualizer",
    "dur": 291,
    "views": 23093,
    "pop": "Dungeon"
   },
   {
    "id": "L9Whe0uZGCw",
    "artist": "Thomas Köner",
    "title": "Nuuk (Night)",
    "year": 2010,
    "type": "Visualizer",
    "dur": 256,
    "views": 15557,
    "pop": "Dungeon"
   },
   {
    "id": "muV_905EwrQ",
    "artist": "Willix",
    "title": "blue_pool [1 Hour Loop]",
    "year": 2023,
    "type": "Visualizer",
    "dur": 3601,
    "views": 7917,
    "pop": "Dungeon"
   },
   {
    "id": "T3RZrjS_8rQ",
    "artist": "Klaus Schulze",
    "title": "Wahnfried 1883",
    "year": 1975,
    "type": "Visualizer",
    "dur": 1725,
    "views": 46250,
    "pop": "Dungeon"
   },
   {
    "id": "QoEsxQlXZAg",
    "artist": "Klaus Schulze",
    "title": "Bayreuth Return",
    "year": 1975,
    "type": "Visualizer",
    "dur": 1831,
    "views": 34924,
    "pop": "Dungeon"
   },
   {
    "id": "Xp2xpfWV6IM",
    "artist": "Klaus Schulze",
    "title": "Floating",
    "year": 1976,
    "type": "Visualizer",
    "dur": 1607,
    "views": 57519,
    "pop": "Dungeon"
   },
   {
    "id": "BA7WnfnzWzg",
    "artist": "Klaus Schulze",
    "title": "Crystal Lake",
    "year": 1977,
    "type": "Visualizer",
    "dur": 1751,
    "views": 78834,
    "pop": "Dungeon"
   },
   {
    "id": "hl8PG6MOUKw",
    "artist": "Klaus Schulze",
    "title": "Ludwig II. von Bayern",
    "year": 1978,
    "type": "Visualizer",
    "dur": 1724,
    "views": 8523,
    "pop": "Dungeon"
   },
   {
    "id": "XeGyDi9Gbbw",
    "artist": "Klaus Schulze",
    "title": "Dune",
    "year": 1979,
    "type": "Visualizer",
    "dur": 1808,
    "views": 15233,
    "pop": "Dungeon"
   },
   {
    "id": "vbPmmtWyyI0",
    "artist": "Klaus Schulze",
    "title": "Mediterranean Pads",
    "year": 1990,
    "type": "Visualizer",
    "dur": 856,
    "views": 15,
    "pop": "Dungeon"
   },
   {
    "id": "nEp8RU6BouE",
    "artist": "Klaus Schulze",
    "title": "Welcome to the Moog Brothers",
    "year": 1996,
    "type": "Visualizer",
    "dur": 388,
    "views": 66,
    "pop": "Dungeon"
   },
   {
    "id": "1A0jxHaX6IE",
    "artist": "Klaus Schulze",
    "title": "Totemfeuer (Live)",
    "year": 2015,
    "type": "Visualizer",
    "dur": 219,
    "views": 856,
    "pop": "Dungeon"
   },
   {
    "id": "E5dpZ_z1uQg",
    "artist": "Klaus Schulze",
    "title": "Osiris Pt. 1",
    "year": 2022,
    "director": "Simone Reifegerste (artwork animation)",
    "type": "Visualizer",
    "dur": 388,
    "views": 247764,
    "pop": "Underground"
   },
   {
    "id": "LgwBNJGATrU",
    "artist": "Iasos",
    "title": "Crystal Vista",
    "year": 1981,
    "director": "Iasos",
    "dur": 1788,
    "views": 410064,
    "pop": "Underground"
   },
   {
    "id": "1nsV7igv0Kc",
    "artist": "Love Spirals Downwards",
    "title": "Ladonna Dissima",
    "year": 1992,
    "type": "Visualizer",
    "dur": 273,
    "views": 9705,
    "pop": "Dungeon"
   },
   {
    "id": "wIKfYCr6DCk",
    "artist": "Love Spirals Downwards",
    "title": "Scatter January",
    "year": 1992,
    "type": "Visualizer",
    "dur": 252,
    "views": 9147,
    "pop": "Dungeon"
   },
   {
    "id": "M3-YJGFtyVc",
    "artist": "Love Spirals Downwards",
    "title": "Will You Fade",
    "year": 1994,
    "type": "Visualizer",
    "dur": 266,
    "views": 42626,
    "pop": "Dungeon"
   },
   {
    "id": "AdY7wW9e9t0",
    "artist": "Love Spirals Downwards",
    "title": "Kykeon",
    "year": 1994,
    "type": "Visualizer",
    "dur": 287,
    "views": 3321,
    "pop": "Dungeon"
   },
   {
    "id": "2BqVRGER68o",
    "artist": "Love Spirals Downwards",
    "title": "Ipomoea",
    "year": 1996,
    "type": "Visualizer",
    "dur": 63,
    "views": 1936,
    "pop": "Dungeon"
   },
   {
    "id": "kSIPBUyqF50",
    "artist": "Love Spirals Downwards",
    "title": "Delta",
    "year": 1996,
    "type": "Visualizer",
    "dur": 245,
    "views": 5957,
    "pop": "Dungeon"
   },
   {
    "id": "5eAlIILzw9I",
    "artist": "Love Spirals Downwards",
    "title": "City Moon",
    "year": 1998,
    "type": "Visualizer",
    "dur": 255,
    "views": 370975,
    "pop": "Underground"
   },
   {
    "id": "YICX-DOmYqo",
    "artist": "Love Spirals Downwards",
    "title": "Nova",
    "year": 1998,
    "type": "Visualizer",
    "dur": 348,
    "views": 47744,
    "pop": "Dungeon"
   },
   {
    "id": "1BSFv3Y3pgI",
    "artist": "Love Spirals Downwards",
    "title": "Psyche",
    "year": 1998,
    "type": "Visualizer",
    "dur": 259,
    "views": 2867,
    "pop": "Dungeon"
   },
   {
    "id": "uWkXptyg95s",
    "artist": "Love Spirals Downwards",
    "title": "Strange Air",
    "year": 2026,
    "type": "Visualizer",
    "dur": 206,
    "views": 3443,
    "pop": "Dungeon"
   },
   {
    "id": "Udf9ovoRir8",
    "artist": "GAS",
    "title": "Zauberberg 1",
    "year": 1997,
    "type": "Visualizer",
    "dur": 703,
    "views": 42974,
    "pop": "Dungeon"
   },
   {
    "id": "FWiV6hQqpfw",
    "artist": "GAS",
    "title": "Zauberberg 4",
    "year": 1997,
    "dur": 371,
    "views": 2480,
    "pop": "Dungeon"
   },
   {
    "id": "nlO60F14V2s",
    "artist": "GAS",
    "title": "Königsforst 1",
    "year": 1998,
    "director": "Sebastian Kökow",
    "dur": 582,
    "views": 912,
    "pop": "Dungeon"
   },
   {
    "id": "ZxKSFtgqAA4",
    "artist": "GAS",
    "title": "Königsforst 2",
    "year": 1998,
    "type": "Visualizer",
    "dur": 837,
    "views": 4754,
    "pop": "Dungeon"
   },
   {
    "id": "ESt3Ug_cq6Y",
    "artist": "GAS",
    "title": "Pop 6",
    "year": 2000,
    "type": "Visualizer",
    "dur": 559,
    "views": 29757,
    "pop": "Dungeon"
   },
   {
    "id": "r_O6EUyf6xs",
    "artist": "GAS",
    "title": "Pop 7",
    "year": 2000,
    "type": "Visualizer",
    "dur": 876,
    "views": 33147,
    "pop": "Dungeon"
   },
   {
    "id": "Ofjh4wj7bZs",
    "artist": "GAS",
    "title": "Narkopop 1",
    "year": 2017,
    "type": "Visualizer",
    "dur": 293,
    "views": 20266,
    "pop": "Dungeon"
   },
   {
    "id": "AgtbF35jf-4",
    "artist": "GAS",
    "title": "Narkopop",
    "year": 2017,
    "type": "Visualizer",
    "dur": 4278,
    "views": 56818,
    "pop": "Dungeon"
   },
   {
    "id": "O1WYvRe8DhU",
    "artist": "GAS",
    "title": "Der Lange Marsch 1",
    "year": 2021,
    "type": "Visualizer",
    "dur": 367,
    "views": 33121,
    "pop": "Dungeon"
   },
   {
    "id": "45KIlKUV5Ho",
    "artist": "GAS",
    "title": "Der Lange Marsch 4",
    "year": 2021,
    "type": "Visualizer",
    "dur": 294,
    "views": 10373,
    "pop": "Dungeon"
   },
   {
    "id": "K0eLGXinXrE",
    "artist": "Iasos",
    "title": "Crystal Love",
    "year": 1979,
    "type": "Visualizer",
    "dur": 1735,
    "views": 20555,
    "pop": "Dungeon"
   },
   {
    "id": "TFhaphpvaWE",
    "artist": "Hammock",
    "title": "Unspoken",
    "year": 2016,
    "dur": 272,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "7VjdYyT-DRk",
    "artist": "Hammock",
    "title": "Everything and Nothing",
    "year": 2016,
    "dur": 238,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "dh7WPfmlzBA",
    "artist": "Hammock",
    "title": "One Another",
    "year": 2012,
    "dur": 479,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "c4bfmXe7r9s",
    "artist": "Hania Rani",
    "title": "Home",
    "year": 2020,
    "dur": 289,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "E_5vYiLLh8k",
    "artist": "Hania Rani",
    "title": "Leaving",
    "year": 2020,
    "dur": 302,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "_071NQKAxjs",
    "artist": "Hania Rani",
    "title": "Sun",
    "year": 2019,
    "dur": 330,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "9R1vOdO0Gwk",
    "artist": "Hania Rani",
    "title": "Eden",
    "year": 2019,
    "dur": 295,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "l0yRNQj2_tc",
    "artist": "Hania Rani",
    "title": "Glass",
    "year": 2019,
    "dur": 355,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "J5oZ80Daduc",
    "artist": "Hania Rani",
    "title": "Live at Les Invalides, Paris (Cercle)",
    "year": 2022,
    "type": "Live set",
    "dur": 6300,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "hs1yXpaDgiE",
    "artist": "Nils Frahm",
    "title": "Says",
    "year": 2013,
    "dur": 499,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "LNyJ96w7A7U",
    "artist": "Nils Frahm",
    "title": "Hammers",
    "year": 2014,
    "dur": 214,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "xLNeZogTsK8",
    "artist": "Nils Frahm",
    "title": "Says (live on KEXP)",
    "year": 2013,
    "type": "Live performance",
    "dur": 569,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "izhGLGPmvIU",
    "artist": "Nils Frahm",
    "title": "Live at Montreux Jazz Festival 2015",
    "year": 2015,
    "type": "Live set",
    "dur": 3870,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "eAbUH3v1Sz8",
    "artist": "Kelly Moran",
    "title": "Echo in the Field",
    "year": 2025,
    "dur": 283,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "-RkSl3a0OWA",
    "artist": "Kelly Moran",
    "title": "Don't Trust Mirrors (in-studio)",
    "year": 2025,
    "type": "Live performance",
    "dur": 300,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "w7J72eGze6Q",
    "artist": "Kelly Moran",
    "title": "Limonium",
    "year": 2017,
    "dur": 129,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "FH_OCqcGm8Q",
    "artist": "A Winged Victory for the Sullen",
    "title": "Retour au Champs de Mars (live in London 2020)",
    "year": 2020,
    "type": "Live performance",
    "dur": 379,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Z-FgWIBJTkE",
    "artist": "A Winged Victory for the Sullen",
    "title": "Atomos VI",
    "year": 2014,
    "dur": 390,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "6XgKlkGGZJk",
    "artist": "Sarah Davachi",
    "title": "Interlude V: Harmonic, for Woodwinds",
    "year": 2026,
    "dur": 596,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "gKwZuYA7Lfk",
    "artist": "Sarah Davachi",
    "title": "Songs of the Smile's Fig: III. Follies",
    "year": 2026,
    "dur": 311,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "AF3uKyGv86M",
    "artist": "Sarah Davachi",
    "title": "Instrumental I (Stingray Classical session)",
    "year": 2021,
    "type": "Live performance",
    "dur": 1016,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "TWvDLd2ZcTU",
    "artist": "Ana Roxanne",
    "title": "Consolación",
    "year": 2023,
    "type": "Visualizer",
    "dur": 531,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "ddIGkAtdLYc",
    "artist": "Ana Roxanne",
    "title": "Ooh Baby Baby (live at Union Station)",
    "year": 2019,
    "type": "Live performance",
    "dur": 274,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Tnf1Bu_JlG8",
    "artist": "Loscil",
    "title": "candling",
    "year": 2025,
    "dur": 324,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "ZS6KgmzVMrk",
    "artist": "Loscil",
    "title": "In Threes",
    "year": 2014,
    "dur": 358,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "X4Usv_D8oj0",
    "artist": "Loscil",
    "title": "Sea Island Murders",
    "year": 2014,
    "dur": 507,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "Gr1Tp4ZkDQ8",
    "artist": "Rachika Nayar",
    "title": "memory as miniatures",
    "year": 2021,
    "dur": 171,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "RJfW3xsWXWw",
    "artist": "Rachika Nayar",
    "title": "clarity",
    "year": 2021,
    "dur": 140,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "ahnjVFvVHGI",
    "artist": "Rachika Nayar",
    "title": "Losing Too Is Still Ours",
    "year": 2021,
    "dur": 417,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "M_V-XFfShOg",
    "artist": "Rachika Nayar",
    "title": "Behold",
    "year": 2018,
    "dur": 333,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "H1Um2O9Vsr4",
    "artist": "Kara-Lis Coverdale",
    "title": "Daze",
    "year": 2025,
    "dur": 316,
    "from": "2026-12-08T03:38:00Z"
   },
   {
    "id": "pZ6viB_htwE",
    "artist": "Kara-Lis Coverdale",
    "title": "Touch Me & Die",
    "year": 2015,
    "dur": 207,
    "from": "2026-12-08T03:38:00Z"
   }
  ]
 }
];
window.LINEUP_VERSION = "20261209133937877782-1467";
