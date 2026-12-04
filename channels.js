// Channel lineup, generated from the "Music TV programming" Sheet (4 Dec 2026).
// Every row with a YouTube link is included, whatever its status, so the prototype has enough to play.
// Channels with no videos yet (Strobe, Paracetamol) stay hidden until they get some.
//
// dur = length in seconds. Unknown lengths fall back to DEFAULT_DUR until you run
// menu -> "Measure all channels" once and save the result as durations.js.

window.NETWORK_NAME = 'Untitled TV'; // working title
window.NETWORK_MOTTO = 'No algorithm. Just taste.'; // the line in the middle of the top bar
window.DETOUR_EVERY = 4;     // a detour from another channel after every N videos (per channel: detourEvery)
window.MAX_PER_ARTIST = 1;   // videos per artist per pass through a channel
window.ARTIST_GAP = 3;       // same artist never within this many videos
window.DAY_START_UTC = 5;    // daily reshuffle, 5 = 6:00 Berlin (winter)
window.DEFAULT_DUR = 240;    // used for videos whose length isn't measured yet

window.CHANNELS = [
 {
  "id": "divas",
  "name": "Divas",
  "tagline": "Pop, rock and electronic divas: the icons next to the left-field.",
  "curator": "",
  "theme": {
   "bg": "#ff5aa5",
   "ink": "#140a10",
   "accent": "#fff23a",
   "logo": "bubble"
  },
  "videos": [
   {
    "id": "79fzeNUqQbQ",
    "artist": "Madonna",
    "title": "Like a Prayer",
    "year": 1989,
    "director": "Mary Lambert",
    "dur": 339
   },
   {
    "id": "wp43OdtAAkM",
    "artist": "Kate Bush",
    "title": "Running Up That Hill",
    "year": 1985,
    "director": "David Garfath",
    "dur": 300
   },
   {
    "id": "4nTl4Rmf6AI",
    "artist": "RuPaul",
    "title": "Supermodel (You Better Work)",
    "year": 1993,
    "director": "Randy Barbato"
   },
   {
    "id": "mhHrrVlshQ8",
    "artist": "MARINA",
    "title": "Electra Heart",
    "year": 2012
   },
   {
    "id": "0W-N1DqpmiM",
    "artist": "Slayyyter",
    "title": "DANCE...",
    "year": 2026,
    "director": "Slayyyter",
    "dur": 288
   },
   {
    "id": "zxs0N9_94Zs",
    "artist": "ADÉLA",
    "title": "KGB",
    "year": 2026
   },
   {
    "id": "3cV6pnvCVM4",
    "artist": "Peaches",
    "title": "Fuck the Pain Away",
    "year": 2000,
    "type": "Live performance"
   },
   {
    "id": "dGR65RWwzg8",
    "artist": "Avril Lavigne",
    "title": "I'm With You",
    "year": 2002,
    "dur": 225
   },
   {
    "id": "KKSz4NE6PwY",
    "artist": "Aaliyah",
    "title": "One in a Million",
    "year": 1996
   },
   {
    "id": "WJW-VvmRKsE",
    "artist": "Charli xcx",
    "title": "360",
    "year": 2024
   },
   {
    "id": "l227G1KSWks",
    "artist": "Kelela",
    "title": "Frontline",
    "year": 2018
   },
   {
    "id": "4zEQJrggKgk",
    "artist": "Caroline Polachek",
    "title": "Billions",
    "year": 2022,
    "dur": 296
   },
   {
    "id": "VIKQBN6mckQ",
    "artist": "Rochelle Jordan",
    "title": "Doing It Too",
    "year": 2025
   },
   {
    "id": "OAwaNWGLM0c",
    "artist": "Janet Jackson",
    "title": "Rhythm Nation",
    "year": 1989
   },
   {
    "id": "f5qICl3Fr3w",
    "artist": "Gwen Stefani",
    "title": "What You Waiting For?",
    "year": 2004,
    "dur": 319
   },
   {
    "id": "Mzybwwf2HoQ",
    "artist": "Britney Spears",
    "title": "I'm A Slave 4 U",
    "year": 2001
   },
   {
    "id": "hsm4poTWjMs",
    "artist": "Cardi B",
    "title": "WAP (feat. Megan Thee Stallion)",
    "year": 2020
   },
   {
    "id": "loB0kmz_0MM",
    "artist": "Björk",
    "title": "Jóga",
    "year": 1997,
    "director": "Michel Gondry"
   },
   {
    "id": "7DypKkvstgI",
    "artist": "FKA twigs",
    "title": "Striptease",
    "year": 2025
   },
   {
    "id": "UmPgMc3R8zg",
    "artist": "Stevie Nicks",
    "title": "Edge of Seventeen",
    "year": 1981
   },
   {
    "id": "Zh4t2TaeA38",
    "artist": "Tinashe",
    "title": "Melatonin",
    "year": 2026,
    "dur": 230
   },
   {
    "id": "pHCdS7O248g",
    "artist": "Blondie",
    "title": "Rapture",
    "year": 1981,
    "dur": 298
   },
   {
    "id": "PVGVoT339-c",
    "artist": "Kelela",
    "title": "the bridge (feat. PinkPantheress)",
    "year": 2026,
    "dur": 274
   },
   {
    "id": "9yEjT_pIkhU",
    "artist": "Bat For Lashes",
    "title": "Daniel",
    "year": 2009,
    "dur": 226
   },
   {
    "id": "CcNo07Xp8aQ",
    "artist": "Robyn",
    "title": "Dancing On My Own",
    "year": 2010
   },
   {
    "id": "X9j_IreT5yI",
    "artist": "Moloko",
    "title": "Forever More",
    "year": 2003
   },
   {
    "id": "_KztNIg4cvE",
    "artist": "Crystal Waters",
    "title": "Gypsy Woman (She's Homeless)",
    "year": 1991,
    "dur": 225
   },
   {
    "id": "hxgcz_6GKX0",
    "artist": "Caroline Polachek",
    "title": "Welcome To My Island"
   },
   {
    "id": "w_HA5Czhtx4",
    "artist": "Tori Amos",
    "title": "Cornflake Girl"
   },
   {
    "id": "Omrp4QR_Rpo",
    "artist": "Kylie Minogue",
    "title": "Slow"
   },
   {
    "id": "63vqob-MljQ",
    "artist": "Kylie Minogue",
    "title": "Come Into My World"
   },
   {
    "id": "GEPVHz-VC54",
    "artist": "Marion",
    "title": "I Go To Sleep"
   },
   {
    "id": "NbxqtbqyoRk",
    "artist": "Fiona Apple",
    "title": "Fast As You Can"
   },
   {
    "id": "8mGBaXPlri8",
    "artist": "t.A.T.u.",
    "title": "All The Things She Said"
   },
   {
    "id": "TGwZ7MNtBFU",
    "artist": "Gwen Stefani",
    "title": "Cool"
   }
  ]
 },
 {
  "id": "feedback",
  "name": "Feedback",
  "tagline": "Gritty, noisy rock and indie.",
  "curator": "",
  "theme": {
   "bg": "#120f0c",
   "ink": "#f3efe6",
   "accent": "#ff6a1f",
   "logo": "stencil"
  },
  "videos": [
   {
    "id": "6dBt3mJtgJc",
    "artist": "Joy Division",
    "title": "Transmission",
    "year": 1979
   },
   {
    "id": "WPpDyIJdasg",
    "artist": "Deftones",
    "title": "Change (In the House of Flies)",
    "year": 2000
   },
   {
    "id": "ImKY6TZEyrI",
    "artist": "Mazzy Star",
    "title": "Fade Into You",
    "year": 1993,
    "director": "Kevin Kerslake"
   },
   {
    "id": "GpBFOJ3R0M4",
    "artist": "Garbage",
    "title": "Only Happy When It Rains",
    "year": 1995,
    "director": "Samuel Bayer"
   },
   {
    "id": "xD5No_JRrZw",
    "artist": "Type O Negative",
    "title": "Love You To Death"
   },
   {
    "id": "1gxZIL4zpIQ",
    "artist": "Deftones",
    "title": "Back To School (Mini Maggit)",
    "year": 2000,
    "dur": 258
   },
   {
    "id": "jgjBNhhbOjU",
    "artist": "Curve",
    "title": "Horror Head",
    "year": 1992
   },
   {
    "id": "IZ3i80B0qKg",
    "artist": "Kim Gordon",
    "title": "BYE BYE",
    "year": 2024,
    "director": "Clara Balzary"
   },
   {
    "id": "O_IIAYZL1R4",
    "artist": "Deftones",
    "title": "Digital Bath",
    "year": 2000
   },
   {
    "id": "2eBZqmL8ehg",
    "artist": "Sneaker Pimps",
    "title": "6 Underground",
    "year": 1996,
    "director": "Toby Tremlett",
    "dur": 236
   },
   {
    "id": "aW2PcOyAWwM",
    "artist": "Cat Power",
    "title": "Cross Bones Style",
    "year": 1998,
    "director": "Brett Vapnek",
    "dur": 209
   },
   {
    "id": "tSRYvYN1ayw",
    "artist": "Lamb",
    "title": "Gorecki",
    "year": 1997,
    "dur": 228
   },
   {
    "id": "7EgB__YratE",
    "artist": "The Jesus and Mary Chain",
    "title": "Just Like Honey",
    "year": 1985
   },
   {
    "id": "9ygsixNsPSc",
    "artist": "Ministry",
    "title": "N.W.O."
   },
   {
    "id": "1HasXw1gyqw",
    "artist": "Sepultura",
    "title": "Roots Bloody Roots"
   },
   {
    "id": "9r7X3f2gFz4",
    "artist": "Talking Heads",
    "title": "Girlfriend Is Better"
   },
   {
    "id": "2Chgc6vwmuo",
    "artist": "Ministry",
    "title": "Stigmata",
    "year": 1988
   },
   {
    "id": "4D2qcbu26gs",
    "artist": "The Stone Roses",
    "title": "I Wanna Be Adored"
   },
   {
    "id": "iWIADZKU9dw",
    "artist": "Flyleaf",
    "title": "I'm So Sick"
   },
   {
    "id": "WZWFcjNCHAw",
    "artist": "Helena Baz",
    "title": "The Floor"
   }
  ]
 },
 {
  "id": "leather",
  "name": "Leather",
  "tagline": "Goth paradise. Dark music you dance to.",
  "curator": "",
  "theme": {
   "bg": "#2a0a10",
   "ink": "#f2e6e8",
   "accent": "#c2183c",
   "logo": "gothic"
  },
  "videos": [
   {
    "id": "GTtzB17SKwQ",
    "artist": "Skinny Puppy",
    "title": "Assimilate"
   },
   {
    "id": "VEAuMiKqP-4",
    "artist": "Depeche Mode",
    "title": "Behind The Wheel",
    "year": 1987,
    "director": "Anton Corbijn"
   },
   {
    "id": "xik-y0xlpZ0",
    "artist": "The Cure",
    "title": "A Forest",
    "year": 1980,
    "director": "David G. Hillier"
   },
   {
    "id": "ao-Sahfy7Hg",
    "artist": "Nine Inch Nails",
    "title": "Head Like A Hole"
   },
   {
    "id": "5QML71sBu1E",
    "artist": "Placebo",
    "title": "Taste In Men"
   },
   {
    "id": "cGvZyrhObrg",
    "artist": "Depeche Mode",
    "title": "In Your Room"
   },
   {
    "id": "amR6-neQBPE",
    "artist": "Siouxsie and the Banshees",
    "title": "Happy House"
   },
   {
    "id": "XqQfB1TOE3E",
    "artist": "Nitzer Ebb",
    "title": "I Give To You"
   },
   {
    "id": "Qxqq5vahHKk",
    "artist": "Bauhaus",
    "title": "She's In Parties"
   }
  ]
 },
 {
  "id": "dungeon",
  "name": "Dungeon",
  "tagline": "The darkest music there is.",
  "curator": "",
  "theme": {
   "bg": "#0a0a0a",
   "ink": "#bdbdbd",
   "accent": "#e8e8e8",
   "logo": "harsh"
  },
  "videos": [
   {
    "id": "07PpcCt90TY",
    "artist": "Laibach",
    "title": "Država",
    "year": 1986,
    "director": "Daniel Landin"
   },
   {
    "id": "nIvMmTsZVLo",
    "artist": "Ethel Cain",
    "title": "Punish",
    "year": 2024,
    "director": "Hayden Anhedonia & Silken Weinberg",
    "dur": 400
   },
   {
    "id": "j-5QuSd3TOQ",
    "artist": "Nine Inch Nails",
    "title": "Something I Can Never Have",
    "year": 2002,
    "director": "Rob Sheridan",
    "type": "Live performance"
   },
   {
    "id": "46u_Ggsub1A",
    "artist": "Chelsea Wolfe",
    "title": "Carrion Flowers",
    "year": 2015
   },
   {
    "id": "jNOMv1B9di4",
    "artist": "Haus Arafna",
    "title": "Colony Collapse",
    "year": 2010
   },
   {
    "id": "-qxa91EwFco",
    "artist": "Death Grips",
    "title": "Beware",
    "year": 2011,
    "director": "Flatlander"
   },
   {
    "id": "HRcgQ_e3w4g",
    "artist": "Throbbing Gristle",
    "title": "Discipline (live)",
    "type": "Live performance"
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
   "accent": "#0a0a0a",
   "logo": "wide"
  },
  "detourEvery": 2,
  "videos": []
 },
 {
  "id": "robots",
  "name": "Robots",
  "tagline": "Electro.",
  "curator": "",
  "theme": {
   "bg": "#2130ff",
   "ink": "#f4f6ff",
   "accent": "#d8ff2e",
   "logo": "wide"
  },
  "detourEvery": 2,
  "videos": [
   {
    "id": "tIAZTV_sYtk",
    "artist": "I-F",
    "title": "Space Invaders Are Smoking Grass",
    "year": 1997,
    "dur": 368
   },
   {
    "id": "zz3-ZUG4_18",
    "artist": "Daft Punk",
    "title": "Rollin' & Scratchin' (live, Los Angeles 1997)",
    "year": 1997,
    "type": "Live performance"
   },
   {
    "id": "VubH7FuW6TQ",
    "artist": "Daft Punk",
    "title": "Indo Silver Club",
    "year": 1996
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
   "accent": "#ffffff",
   "logo": "wide"
  },
  "videos": [
   {
    "id": "pcHI5d5ZK7w",
    "artist": "Eartheater",
    "title": "Wasp In The Fig"
   },
   {
    "id": "KNmyFPPGoL4",
    "artist": "FITNESSS",
    "title": "F44/Doubt"
   },
   {
    "id": "rtYrwiKISBw",
    "artist": "Ouri",
    "title": "Paris (ft. Oli XL)",
    "year": 2025,
    "director": "Ouri"
   },
   {
    "id": "STP4cCpyScE",
    "artist": "Oklou",
    "title": "Obvious"
   },
   {
    "id": "bV-hSgL1R74",
    "artist": "Orbital",
    "title": "Halcyon"
   },
   {
    "id": "TbJE-KVZvTA",
    "artist": "Charli xcx",
    "title": "Forever"
   },
   {
    "id": "afhy9n3e-uQ",
    "artist": "Tiffany Day",
    "title": "Everything I've Ever Wanted"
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
   "accent": "#ffffff",
   "logo": "bubble"
  },
  "videos": []
 }
];
