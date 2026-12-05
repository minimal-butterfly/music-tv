// Channel lineup, generated from the "Music TV programming" Sheet (4 Dec 2026).
// Every row with a YouTube link is included unless its status is "Removed".
// A channel with no videos stays hidden until it gets some.
//
// dur = length in seconds. Unknown lengths fall back to DEFAULT_DUR until you run
// menu -> "Measure all channels" once and save the result as durations.js.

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
   "logo": "bubble",
   "bgImage": "bg/divas.gif",
   "bgTile": 192,
   "bgFade": 0.4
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
    "director": "Randy Barbato",
    "dur": 249
   },
   {
    "id": "mhHrrVlshQ8",
    "artist": "MARINA",
    "title": "Electra Heart",
    "year": 2012,
    "dur": 204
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
    "year": 2026,
    "dur": 215
   },
   {
    "id": "3cV6pnvCVM4",
    "artist": "Peaches",
    "title": "Fuck the Pain Away",
    "year": 2000,
    "dur": 249,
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
    "year": 1996,
    "dur": 305
   },
   {
    "id": "WJW-VvmRKsE",
    "artist": "Charli xcx",
    "title": "360",
    "dur": 264
   },
   {
    "id": "l227G1KSWks",
    "artist": "Kelela",
    "title": "Frontline",
    "dur": 341
   },
   {
    "id": "4zEQJrggKgk",
    "artist": "Caroline Polachek",
    "title": "Billions",
    "dur": 295
   },
   {
    "id": "VIKQBN6mckQ",
    "artist": "Rochelle Jordan",
    "title": "Doing It Too",
    "dur": 203
   },
   {
    "id": "OAwaNWGLM0c",
    "artist": "Janet Jackson",
    "title": "Rhythm Nation",
    "dur": 266
   },
   {
    "id": "f5qICl3Fr3w",
    "artist": "Gwen Stefani",
    "title": "What You Waiting For?",
    "dur": 319
   },
   {
    "id": "Mzybwwf2HoQ",
    "artist": "Britney Spears",
    "title": "I'm A Slave 4 U",
    "dur": 203
   },
   {
    "id": "hsm4poTWjMs",
    "artist": "Cardi B",
    "title": "WAP (feat. Megan Thee Stallion)",
    "dur": 252
   },
   {
    "id": "loB0kmz_0MM",
    "artist": "Björk",
    "title": "Jóga",
    "dur": 194
   },
   {
    "id": "wZ2njttY3BA",
    "artist": "FKA twigs",
    "title": "Striptease",
    "dur": 327
   },
   {
    "id": "UmPgMc3R8zg",
    "artist": "Stevie Nicks",
    "title": "Edge of Seventeen",
    "dur": 513
   },
   {
    "id": "Zh4t2TaeA38",
    "artist": "Tinashe",
    "title": "Melatonin",
    "dur": 229
   },
   {
    "id": "pHCdS7O248g",
    "artist": "Blondie",
    "title": "Rapture",
    "dur": 297
   },
   {
    "id": "PVGVoT339-c",
    "artist": "Kelela",
    "title": "the bridge (feat. PinkPantheress)",
    "dur": 273
   },
   {
    "id": "9yEjT_pIkhU",
    "artist": "Bat For Lashes",
    "title": "Daniel",
    "dur": 226
   },
   {
    "id": "CcNo07Xp8aQ",
    "artist": "Robyn",
    "title": "Dancing On My Own",
    "dur": 247
   },
   {
    "id": "_KztNIg4cvE",
    "artist": "Crystal Waters",
    "title": "Gypsy Woman (She's Homeless)",
    "dur": 225
   },
   {
    "id": "hxgcz_6GKX0",
    "artist": "Caroline Polachek",
    "title": "Welcome To My Island",
    "dur": 236
   },
   {
    "id": "w_HA5Czhtx4",
    "artist": "Tori Amos",
    "title": "Cornflake Girl",
    "dur": 235
   },
   {
    "id": "Omrp4QR_Rpo",
    "artist": "Kylie Minogue",
    "title": "Slow",
    "dur": 241
   },
   {
    "id": "63vqob-MljQ",
    "artist": "Kylie Minogue",
    "title": "Come Into My World",
    "dur": 255
   },
   {
    "id": "GEPVHz-VC54",
    "artist": "Marion",
    "title": "I Go To Sleep",
    "dur": 155
   },
   {
    "id": "NbxqtbqyoRk",
    "artist": "Fiona Apple",
    "title": "Fast As You Can",
    "dur": 236
   },
   {
    "id": "8mGBaXPlri8",
    "artist": "t.A.T.u.",
    "title": "All The Things She Said",
    "dur": 227
   },
   {
    "id": "TGwZ7MNtBFU",
    "artist": "Gwen Stefani",
    "title": "Cool",
    "dur": 247
   },
   {
    "id": "nAerTAjLpF0",
    "artist": "Grace Jones",
    "title": "Slave to the Rhythm",
    "year": 1985,
    "director": "Jean-Paul Goude",
    "dur": 289
   },
   {
    "id": "ysIl0qMK1ps",
    "artist": "Róisín Murphy",
    "title": "Overpowered",
    "year": 2007,
    "dur": 236
   },
   {
    "id": "qeMFqkcPYcg",
    "artist": "Eurythmics",
    "title": "Sweet Dreams (Are Made of This)",
    "year": 1983,
    "dur": 215
   },
   {
    "id": "JtH68PJIQLE",
    "artist": "Grimes",
    "title": "Oblivion",
    "year": 2012,
    "director": "Emily Kai Bock & Claire Boucher",
    "dur": 252
   },
   {
    "id": "kEmWsCJzIs4",
    "artist": "Shygirl",
    "title": "Firefly",
    "year": 2022,
    "dur": 206
   },
   {
    "id": "4TYv2PhG89A",
    "artist": "Sade",
    "title": "Smooth Operator",
    "year": 1984,
    "director": "Julien Temple",
    "dur": 258
   },
   {
    "id": "i3Jv9fNPjgk",
    "artist": "Azealia Banks",
    "title": "'212",
    "year": 2011,
    "dur": 206
   },
   {
    "id": "FPoKiGQzbSQ",
    "artist": "Missy Elliott",
    "title": "Get Ur Freak On",
    "year": 2001,
    "director": "Dave Meyers",
    "dur": 245
   },
   {
    "id": "HG7I4oniOyA",
    "artist": "Annie Lennox",
    "title": "Why",
    "year": 1992,
    "director": "Sophie Muller",
    "dur": 293
   },
   {
    "id": "Rht7rBHuXW8",
    "artist": "ROSALÍA",
    "title": "Malamente",
    "year": 2018,
    "dur": 168
   },
   {
    "id": "4Rg3sAb8Id8",
    "artist": "Christina Aguilera",
    "title": "Dirrty (feat. Redman)",
    "year": 2002,
    "director": "David LaChapelle",
    "dur": 283
   },
   {
    "id": "CsJi7OQBJYA",
    "artist": "Shygirl",
    "title": "Coochie (a bedtime story)",
    "year": 2022,
    "dur": 203
   },
   {
    "id": "w24EE2ns2UM",
    "artist": "Tinashe",
    "title": "Crash Out",
    "year": 2026,
    "dur": 199
   },
   {
    "id": "ICGSngMW_18",
    "artist": "Tinashe",
    "title": "Nobody Wanna Dance Anymore",
    "year": 2026,
    "dur": 189,
    "type": "Visualizer"
   },
   {
    "id": "2D-UTGXnTdc",
    "artist": "Ayesha Erotica & Mo Beats",
    "title": "Yummy (Righteous Remix)",
    "dur": 193,
    "type": "Visualizer"
   },
   {
    "id": "6E-_ArdP4uM",
    "artist": "CupcakKe",
    "title": "UFO",
    "year": 2025,
    "dur": 163
   },
   {
    "id": "-GY9DWIfpwc",
    "artist": "Moloko",
    "title": "The Time Is Now",
    "year": 2000,
    "dur": 269
   },
   {
    "id": "3sB4Iv_tM7U",
    "artist": "ADÉLA",
    "title": "Nicole Kidman",
    "year": 2026,
    "dur": 221
   },
   {
    "id": "CS_jXiUmHLk",
    "artist": "Janet Jackson",
    "title": "Velvet Rope",
    "year": 1997,
    "dur": 296,
    "type": "Visualizer"
   },
   {
    "id": "uznTHSEgx4U",
    "artist": "Janet Jackson",
    "title": "Got 'Til It's Gone (feat. Q-Tip & Joni Mitchell)",
    "year": 1997,
    "dur": 251
   },
   {
    "id": "Q-gu1KETjVY",
    "artist": "Janet Jackson",
    "title": "The Pleasure Principle",
    "year": 1987,
    "dur": 312
   },
   {
    "id": "ujnq2v6R02U",
    "artist": "Janet Jackson",
    "title": "Nasty",
    "year": 1986,
    "dur": 270
   },
   {
    "id": "XS088Opj9o0",
    "artist": "Madonna",
    "title": "Frozen",
    "year": 1998,
    "director": "Chris Cunningham",
    "dur": 329
   },
   {
    "id": "EDwb9jOVRtU",
    "artist": "Madonna",
    "title": "Hung Up",
    "year": 2005,
    "director": "Johan Renck",
    "dur": 334
   },
   {
    "id": "D3zkX-Am4o4",
    "artist": "Madonna",
    "title": "Danceteria",
    "year": 2026,
    "dur": 237,
    "type": "Visualizer"
   },
   {
    "id": "hKW5SWt9N0I",
    "artist": "Slayyyter",
    "title": "James Dean",
    "year": 2023,
    "dur": 148
   },
   {
    "id": "pyr-sdFxd2M",
    "artist": "Ayesha Erotica & Slayyyter",
    "title": "BFF",
    "year": 2018,
    "dur": 191
   },
   {
    "id": "cOqr_x_9fMc",
    "artist": "Madonna",
    "title": "Everybody",
    "year": 1982,
    "director": "Ed Steinberg",
    "dur": 359
   },
   {
    "id": "pufec0Hps00",
    "artist": "Madonna",
    "title": "Burning Up",
    "year": 1983,
    "director": "Steve Barron",
    "dur": 220
   },
   {
    "id": "ThHz9wlBeLU",
    "artist": "Madonna",
    "title": "Lucky Star",
    "year": 1984,
    "director": "Arthur Pierson",
    "dur": 242
   },
   {
    "id": "rSaC-YbSDpo",
    "artist": "Madonna",
    "title": "Borderline",
    "year": 1984,
    "director": "Mary Lambert",
    "dur": 241
   },
   {
    "id": "s__rX_WL100",
    "artist": "Madonna",
    "title": "Like a Virgin",
    "year": 1984,
    "director": "Mary Lambert",
    "dur": 230
   },
   {
    "id": "6p-lDYPR2P8",
    "artist": "Madonna",
    "title": "Material Girl",
    "year": 1985,
    "director": "Mary Lambert",
    "dur": 285
   },
   {
    "id": "DHutZXREZ0E",
    "artist": "Madonna",
    "title": "Crazy for You",
    "year": 1985,
    "director": "Harold Becker",
    "dur": 238
   },
   {
    "id": "52iW3lcpK5M",
    "artist": "Madonna",
    "title": "Into the Groove",
    "year": 1985,
    "director": "Susan Seidelman",
    "dur": 231
   },
   {
    "id": "mWtpd8mS5jw",
    "artist": "Madonna",
    "title": "Dress You Up",
    "year": 1985,
    "director": "Daniel Kleinman",
    "dur": 282
   },
   {
    "id": "IzAO9A9GjgI",
    "artist": "Madonna",
    "title": "Live to Tell",
    "year": 1986,
    "director": "James Foley",
    "dur": 275
   },
   {
    "id": "G333Is7VPOg",
    "artist": "Madonna",
    "title": "Papa Don't Preach",
    "year": 1986,
    "director": "James Foley",
    "dur": 318
   },
   {
    "id": "snsTmi9N9Gs",
    "artist": "Madonna",
    "title": "Open Your Heart",
    "year": 1986,
    "director": "Jean-Baptiste Mondino",
    "dur": 272
   },
   {
    "id": "hprvTQTLdrc",
    "artist": "Madonna",
    "title": "Express Yourself",
    "year": 1989,
    "director": "David Fincher",
    "dur": 300
   },
   {
    "id": "vSycbDch2Es",
    "artist": "Madonna",
    "title": "Dear Jessie",
    "year": 1989,
    "director": "Derek Hayes",
    "dur": 266
   },
   {
    "id": "GuJQSAiODqI",
    "artist": "Madonna",
    "title": "Vogue",
    "year": 1990,
    "director": "David Fincher",
    "dur": 293
   },
   {
    "id": "KaOftMiyDp0",
    "artist": "Madonna",
    "title": "Holiday",
    "year": 1983,
    "dur": 224
   },
   {
    "id": "ypokLDY_j6M",
    "artist": "Madonna",
    "title": "Gambler",
    "year": 1985,
    "director": "Harold Becker",
    "dur": 225
   },
   {
    "id": "P51LunEV3Sk",
    "artist": "Madonna",
    "title": "True Blue",
    "year": 1986,
    "director": "James Foley",
    "dur": 242
   },
   {
    "id": "zpzdgmqIHOQ",
    "artist": "Madonna",
    "title": "La Isla Bonita",
    "year": 1987,
    "director": "Mary Lambert",
    "dur": 241
   },
   {
    "id": "r0qDBYiOBrc",
    "artist": "Madonna",
    "title": "Who's That Girl",
    "year": 1987,
    "director": "Peter Rosenthal",
    "dur": 225
   },
   {
    "id": "8q2WS6ahCnY",
    "artist": "Madonna",
    "title": "Cherish",
    "year": 1989,
    "director": "Herb Ritts",
    "dur": 278
   },
   {
    "id": "qvVvN0QvzTk",
    "artist": "Madonna",
    "title": "Oh Father",
    "year": 1989,
    "director": "David Fincher",
    "dur": 293
   },
   {
    "id": "Np_Y740aReI",
    "artist": "Madonna",
    "title": "Justify My Love",
    "year": 1990,
    "director": "Jean-Baptiste Mondino",
    "dur": 299
   },
   {
    "id": "WyhdvRWEWRw",
    "artist": "Madonna",
    "title": "Erotica",
    "year": 1992,
    "director": "Fabien Baron",
    "dur": 320
   },
   {
    "id": "sJV29ZQIUhs",
    "artist": "Madonna",
    "title": "Deeper and Deeper",
    "year": 1992,
    "director": "Bobby Woods",
    "dur": 350
   },
   {
    "id": "OsHnROYjdgo",
    "artist": "Madonna",
    "title": "Bad Girl",
    "year": 1993,
    "director": "David Fincher",
    "dur": 364
   },
   {
    "id": "P0kJ3r9j5MQ",
    "artist": "Madonna",
    "title": "Fever",
    "year": 1993,
    "director": "Stéphane Sednaoui",
    "dur": 249
   },
   {
    "id": "15kWlTrpt5k",
    "artist": "Madonna",
    "title": "Rain",
    "year": 1993,
    "director": "Mark Romanek",
    "dur": 275
   },
   {
    "id": "R0cfZczo4yk",
    "artist": "Madonna",
    "title": "I'll Remember",
    "year": 1994,
    "director": "Alek Keshishian",
    "dur": 248
   },
   {
    "id": "EPHUZenprKc",
    "artist": "Madonna",
    "title": "Secret",
    "year": 1994,
    "director": "Melodie McDaniel",
    "dur": 271
   },
   {
    "id": "XDeiovnCv1o",
    "artist": "Madonna",
    "title": "Take a Bow",
    "year": 1994,
    "director": "Michael Haussman",
    "dur": 275
   },
   {
    "id": "CSaFgAwnRSc",
    "artist": "Madonna",
    "title": "Bedtime Story",
    "year": 1995,
    "director": "Mark Romanek",
    "dur": 266
   },
   {
    "id": "XPL_qGqSJxA",
    "artist": "Madonna",
    "title": "Human Nature",
    "year": 1995,
    "director": "Jean-Baptiste Mondino",
    "dur": 274
   },
   {
    "id": "zyFzpBAZICc",
    "artist": "Madonna",
    "title": "You'll See",
    "year": 1995,
    "director": "Michael Haussman",
    "dur": 259
   },
   {
    "id": "x3ov9USxVxY",
    "artist": "Madonna",
    "title": "Ray of Light",
    "year": 1998,
    "director": "Jonas Åkerlund",
    "dur": 307
   },
   {
    "id": "6rsdGjNWiIw",
    "artist": "Madonna",
    "title": "Drowned World/Substitute for Love",
    "year": 1998,
    "director": "Walter Stern",
    "dur": 298
   },
   {
    "id": "NHydngA5C4E",
    "artist": "Madonna",
    "title": "The Power of Good-Bye",
    "year": 1998,
    "director": "Matthew Rolston",
    "dur": 252
   },
   {
    "id": "cAVx9RKaLPU",
    "artist": "Madonna",
    "title": "Nothing Really Matters",
    "year": 1999,
    "director": "Johan Renck",
    "dur": 282
   },
   {
    "id": "Sdz2oW0NMFk",
    "artist": "Madonna",
    "title": "Music",
    "year": 2000,
    "director": "Jonas Åkerlund",
    "dur": 287
   },
   {
    "id": "gLFWRDsx5AI",
    "artist": "Madonna",
    "title": "Don't Tell Me",
    "year": 2000,
    "director": "Jean-Baptiste Mondino",
    "dur": 279
   },
   {
    "id": "Dsh0TfIKhoE",
    "artist": "Madonna",
    "title": "Beautiful Stranger",
    "year": 1999,
    "director": "Brett Ratner",
    "dur": 275
   },
   {
    "id": "X4RDB-mMDJg",
    "artist": "Madonna",
    "title": "American Pie",
    "year": 2000,
    "director": "Philipp Stölzl",
    "dur": 275
   },
   {
    "id": "qYwgG2oyUbA",
    "artist": "Madonna",
    "title": "What It Feels Like for a Girl",
    "year": 2001,
    "director": "Guy Ritchie",
    "dur": 275
   },
   {
    "id": "VlbaJA7aO9M",
    "artist": "Madonna",
    "title": "Die Another Day",
    "year": 2002,
    "director": "Traktor",
    "dur": 268
   },
   {
    "id": "LYduJw5LyFM",
    "artist": "Madonna",
    "title": "American Life",
    "year": 2003,
    "director": "Jonas Åkerlund",
    "dur": 233
   },
   {
    "id": "uaNLvjCkYDE",
    "artist": "Madonna",
    "title": "Hollywood",
    "year": 2003,
    "director": "Jean-Baptiste Mondino",
    "dur": 240
   },
   {
    "id": "YUtvUFsPA6Y",
    "artist": "Madonna",
    "title": "Love Profusion",
    "year": 2004,
    "director": "Luc Besson",
    "dur": 229
   },
   {
    "id": "rdccTOcX7o4",
    "artist": "Madonna",
    "title": "Sorry",
    "year": 2006,
    "director": "Jamie King",
    "dur": 286
   },
   {
    "id": "ObjtMmTRyrM",
    "artist": "Madonna",
    "title": "Get Together",
    "year": 2006,
    "director": "Eugene Riecansky",
    "dur": 238
   },
   {
    "id": "Rx0mYN32Kps",
    "artist": "Madonna",
    "title": "Jump",
    "year": 2006,
    "director": "Jonas Åkerlund & Brett Capseed",
    "dur": 213
   },
   {
    "id": "aAQZPBwz2CI",
    "artist": "Madonna",
    "title": "4 Minutes (feat. Justin Timberlake & Timbaland)",
    "year": 2008,
    "director": "Jonas & François",
    "dur": 245
   },
   {
    "id": "aQRLSBUNupg",
    "artist": "Madonna",
    "title": "Give It 2 Me (feat. Pharrell)",
    "year": 2008,
    "director": "Tom Munro & Nathan Rissman",
    "dur": 254
   },
   {
    "id": "Hf42_fRUOAs",
    "artist": "Madonna",
    "title": "Miles Away",
    "year": 2009,
    "director": "Nathan Rissman",
    "dur": 231
   },
   {
    "id": "lWTDR6ztcnQ",
    "artist": "Madonna",
    "title": "Celebration",
    "year": 2009,
    "director": "Jonas Åkerlund",
    "dur": 229
   },
   {
    "id": "tYkwziTrv5o",
    "artist": "Madonna",
    "title": "Girl Gone Wild",
    "year": 2012,
    "director": "Mert and Marcus",
    "dur": 231
   },
   {
    "id": "KVhgGWzJzfM",
    "artist": "Madonna",
    "title": "Turn Up the Radio",
    "year": 2012,
    "director": "Tom Munro",
    "dur": 313
   },
   {
    "id": "u9h7Teiyvc8",
    "artist": "Madonna",
    "title": "Living for Love",
    "year": 2015,
    "director": "J.A.C.K.",
    "dur": 246
   },
   {
    "id": "GgDxv0Qg_Rg",
    "artist": "Madonna",
    "title": "Ghosttown",
    "year": 2015,
    "director": "Jonas Åkerlund",
    "dur": 328
   },
   {
    "id": "7hPMmzKs62w",
    "artist": "Madonna",
    "title": "Bitch I'm Madonna (feat. Nicki Minaj)",
    "year": 2015,
    "director": "Jonas Åkerlund",
    "dur": 243
   },
   {
    "id": "KpBEtsrwng4",
    "artist": "Madonna",
    "title": "Crave (feat. Swae Lee)",
    "year": 2019,
    "director": "Nuno Xico",
    "dur": 262
   },
   {
    "id": "6Uagw4zser8",
    "artist": "Madonna",
    "title": "Dark Ballet",
    "year": 2019,
    "director": "Emmanuel Adjei",
    "dur": 376
   },
   {
    "id": "zv-sdTOw5cs",
    "artist": "Madonna",
    "title": "God Control",
    "year": 2019,
    "director": "Jonas Åkerlund",
    "dur": 502
   },
   {
    "id": "8g-tXgvJlBQ",
    "artist": "Madonna",
    "title": "Angel",
    "year": 1985,
    "dur": 146
   },
   {
    "id": "MksQE6RveJw",
    "artist": "Madonna",
    "title": "The Look of Love",
    "year": 1987,
    "director": "James Foley",
    "dur": 228
   },
   {
    "id": "RhXDO2a3-sE",
    "artist": "Madonna",
    "title": "This Used to Be My Playground",
    "year": 1992,
    "director": "Alek Keshishian",
    "dur": 296
   },
   {
    "id": "5Mln4XgMPmM",
    "artist": "Madonna",
    "title": "I Want You (feat. Massive Attack)",
    "year": 1995,
    "director": "Earle Sebastian",
    "dur": 384
   },
   {
    "id": "TY1UdLLw7TQ",
    "artist": "Madonna",
    "title": "Love Don't Live Here Anymore",
    "year": 1996,
    "director": "Jean-Baptiste Mondino",
    "dur": 280
   },
   {
    "id": "lTLq2bIrndU",
    "artist": "Madonna",
    "title": "You Must Love Me",
    "year": 1996,
    "director": "Alan Parker",
    "dur": 193
   },
   {
    "id": "KD_1Z8iUDho",
    "artist": "Madonna",
    "title": "Don't Cry for Me Argentina",
    "year": 1996,
    "director": "Alan Parker",
    "dur": 330
   },
   {
    "id": "3I_PTstznZk",
    "artist": "Madonna",
    "title": "Hey You",
    "year": 2007,
    "director": "Madonna & Johan Söderberg",
    "dur": 274
   },
   {
    "id": "qOJB-6fVMEQ",
    "artist": "Madonna",
    "title": "I Rise",
    "year": 2019,
    "director": "Peter Matkiwsky"
   },
   {
    "id": "nU2eApGw_TU",
    "artist": "Madonna",
    "title": "Batuka",
    "year": 2019,
    "director": "Emmanuel Adjei",
    "dur": 361
   },
   {
    "id": "aYQW2VyTURk",
    "artist": "Madonna",
    "title": "Hung Up on Tokischa",
    "year": 2022,
    "director": "Sasha Kasiuha",
    "dur": 210
   },
   {
    "id": "EHrt-gFgvXo",
    "artist": "Madonna",
    "title": "Bring Your Love (with Sabrina Carpenter)",
    "year": 2026,
    "director": "TORSO",
    "dur": 246
   },
   {
    "id": "vmI3BB86RZs",
    "artist": "Janet Jackson",
    "title": "Dream Street",
    "year": 1984,
    "director": "Debbie Allen",
    "dur": 239
   },
   {
    "id": "r9uizdKZAGE",
    "artist": "Janet Jackson",
    "title": "What Have You Done for Me Lately",
    "year": 1986,
    "director": "Brian Jones & Piers Ashworth",
    "dur": 230
   },
   {
    "id": "EaleKN9GQ54",
    "artist": "Janet Jackson",
    "title": "When I Think of You",
    "year": 1986,
    "director": "Julien Temple",
    "dur": 286
   },
   {
    "id": "GPTK7LOj24k",
    "artist": "Janet Jackson",
    "title": "Let's Wait Awhile",
    "year": 1987,
    "director": "Dominic Sena",
    "dur": 310
   },
   {
    "id": "IVF0zcqr9Dg",
    "artist": "Janet Jackson",
    "title": "Miss You Much",
    "year": 1989,
    "director": "Dominic Sena",
    "dur": 261
   },
   {
    "id": "UFX3gQHIroU",
    "artist": "Janet Jackson",
    "title": "Escapade",
    "year": 1990,
    "director": "Peter Smillie",
    "dur": 288
   },
   {
    "id": "JgeAUejUZhg",
    "artist": "Janet Jackson",
    "title": "Alright",
    "year": 1990,
    "director": "Julien Temple",
    "dur": 448
   },
   {
    "id": "-5ecZWwO_hQ",
    "artist": "Janet Jackson",
    "title": "Come Back to Me",
    "year": 1990,
    "director": "Dominic Sena",
    "dur": 322
   },
   {
    "id": "qH-rPt1ftSo",
    "artist": "Janet Jackson",
    "title": "Black Cat",
    "year": 1990,
    "director": "Wayne Isham",
    "dur": 302
   },
   {
    "id": "n0dqk6Vybeo",
    "artist": "Janet Jackson",
    "title": "Love Will Never Do (Without You)",
    "year": 1990,
    "director": "Herb Ritts",
    "dur": 291
   },
   {
    "id": "LH8xbDGv7oY",
    "artist": "Janet Jackson",
    "title": "Control",
    "year": 1986,
    "director": "Mary Lambert",
    "dur": 545
   },
   {
    "id": "asm1cdhoTeM",
    "artist": "Janet Jackson",
    "title": "The Best Things in Life Are Free (with Luther Vandross)",
    "year": 1992,
    "director": "Paris Barclay",
    "dur": 168
   },
   {
    "id": "2b_KfAGiglc",
    "artist": "Janet Jackson",
    "title": "That's the Way Love Goes",
    "year": 1993,
    "director": "René Elizondo Jr.",
    "dur": 322
   },
   {
    "id": "DwSc-BLyLuw",
    "artist": "Janet Jackson",
    "title": "If (All Dance Version)",
    "year": 1993,
    "director": "Dominic Sena",
    "dur": 316
   },
   {
    "id": "qUHtwV8wkOU",
    "artist": "Janet Jackson",
    "title": "Again",
    "year": 1993,
    "director": "René Elizondo Jr.",
    "dur": 225
   },
   {
    "id": "2KqPDeMCrIQ",
    "artist": "Janet Jackson",
    "title": "Because of Love",
    "year": 1994,
    "director": "Beth McCarthy-Miller"
   },
   {
    "id": "rrQrxtT3WfQ",
    "artist": "Janet Jackson",
    "title": "Any Time, Any Place",
    "year": 1994,
    "director": "Keir McFarlane",
    "dur": 287
   },
   {
    "id": "utxsSg1n_SQ",
    "artist": "Janet Jackson",
    "title": "You Want This",
    "year": 1994,
    "dur": 315
   },
   {
    "id": "eADpxPUq_0w",
    "artist": "Janet Jackson",
    "title": "Whoops Now",
    "year": 1995,
    "director": "Yuri Elizondo",
    "dur": 203
   },
   {
    "id": "0P4A1K4lXDo",
    "artist": "Janet Jackson",
    "title": "Scream (with Michael Jackson)",
    "year": 1995,
    "director": "Mark Romanek",
    "dur": 288
   },
   {
    "id": "AtoyLKHmy1c",
    "artist": "Janet Jackson",
    "title": "Runaway",
    "year": 1995,
    "director": "Marcus Nispel",
    "dur": 219
   },
   {
    "id": "DLjtdiNLK10",
    "artist": "Janet Jackson",
    "title": "Twenty Foreplay",
    "year": 1996,
    "director": "Keir McFarlane",
    "dur": 260
   },
   {
    "id": "7SXKHiPQPhk",
    "artist": "Janet Jackson",
    "title": "Together Again",
    "year": 1997,
    "director": "Seb Janiak",
    "dur": 256
   },
   {
    "id": "euWjl-dBG9w",
    "artist": "Janet Jackson",
    "title": "I Get Lonely",
    "year": 1998,
    "director": "Paul Hunter",
    "dur": 284
   },
   {
    "id": "sO2-iFjjht4",
    "artist": "Janet Jackson",
    "title": "Go Deep",
    "year": 1998,
    "director": "Jonathan Dayton & Valerie Faris",
    "dur": 274
   },
   {
    "id": "p7AAGXetiXs",
    "artist": "Janet Jackson",
    "title": "You",
    "year": 1998,
    "director": "David Mallet",
    "dur": 247
   },
   {
    "id": "VjuHhfVoGkg",
    "artist": "Janet Jackson",
    "title": "Every Time",
    "year": 1998,
    "director": "Matthew Rolston & Howard Schatz",
    "dur": 260
   },
   {
    "id": "pXaZXcvxDu0",
    "artist": "Janet Jackson",
    "title": "Doesn't Really Matter",
    "year": 2000,
    "director": "Joseph Kahn"
   },
   {
    "id": "J551f-TyqjY",
    "artist": "Janet Jackson",
    "title": "All for You",
    "year": 2001,
    "director": "Dave Meyers",
    "dur": 275
   },
   {
    "id": "jWd9IgPktA4",
    "artist": "Janet Jackson",
    "title": "Someone to Call My Lover",
    "year": 2001,
    "director": "Francis Lawrence",
    "dur": 274
   },
   {
    "id": "iYxxAARt2Gc",
    "artist": "Janet Jackson",
    "title": "Just a Little While",
    "year": 2004,
    "director": "Dave Meyers",
    "dur": 251
   },
   {
    "id": "txzzpvGjMgM",
    "artist": "Janet Jackson",
    "title": "All Nite (Don't Stop)",
    "year": 2004,
    "director": "Francis Lawrence",
    "dur": 269
   },
   {
    "id": "PYCAvP57MzA",
    "artist": "Janet Jackson",
    "title": "Call on Me (feat. Nelly)",
    "year": 2006,
    "director": "Hype Williams",
    "dur": 234
   },
   {
    "id": "bHaEgO1FMeA",
    "artist": "Janet Jackson",
    "title": "So Excited (feat. Khia)",
    "year": 2006,
    "director": "Joseph Kahn",
    "dur": 208
   },
   {
    "id": "wU0ucfoBcXM",
    "artist": "Janet Jackson",
    "title": "Feedback",
    "year": 2008,
    "director": "Saam Farahmand",
    "dur": 243
   },
   {
    "id": "XY7Qc_VMKmk",
    "artist": "Janet Jackson",
    "title": "Rock with U",
    "year": 2008,
    "dur": 232
   },
   {
    "id": "nbZAyU1hz4k",
    "artist": "Janet Jackson",
    "title": "Make Me",
    "year": 2009,
    "director": "Robert Hales",
    "dur": 220
   },
   {
    "id": "u1zkbt89ecI",
    "artist": "Janet Jackson",
    "title": "Nothing",
    "year": 2010,
    "director": "Tim Palen",
    "dur": 248
   },
   {
    "id": "2_t0ffY3JvE",
    "artist": "Janet Jackson",
    "title": "No Sleeep (feat. J. Cole)",
    "year": 2015,
    "director": "Dave Meyers",
    "dur": 271
   },
   {
    "id": "apWCDxj0jtg",
    "artist": "Janet Jackson",
    "title": "Dammn Baby",
    "year": 2016,
    "dur": 197
   },
   {
    "id": "seh_fZJqB94",
    "artist": "Janet Jackson",
    "title": "Made for Now (with Daddy Yankee)",
    "year": 2018,
    "dur": 213
   },
   {
    "id": "Hce2pQvJ6eA",
    "artist": "Janet Jackson",
    "title": "I Want You",
    "year": 2004,
    "dur": 217
   },
   {
    "id": "7InTkBxPtK4",
    "artist": "Tate McRae",
    "title": "Sports car",
    "year": 2025,
    "dur": 187
   },
   {
    "id": "VCLxJd1d84s",
    "artist": "The Pussycat Dolls",
    "title": "Buttons (feat. Snoop Dogg)",
    "year": 2006,
    "dur": 236
   },
   {
    "id": "TGmM2l39LEs",
    "artist": "Charli xcx",
    "title": "Nuclear Seasons",
    "year": 2012,
    "dur": 235
   },
   {
    "id": "ABhDiXbUaBE",
    "artist": "Charli xcx",
    "title": "Break the Rules",
    "year": 2014,
    "dur": 206
   },
   {
    "id": "AOPMlIIg_38",
    "artist": "Charli xcx",
    "title": "Boom Clap",
    "year": 2014,
    "dur": 177
   },
   {
    "id": "3fkt91iye4c",
    "artist": "Charli xcx",
    "title": "Breaking Up",
    "year": 2014,
    "dur": 209
   },
   {
    "id": "qfAqtFuGjWM",
    "artist": "Charli xcx",
    "title": "Vroom Vroom",
    "year": 2016,
    "dur": 202
   },
   {
    "id": "mPRy1B4t5YA",
    "artist": "Charli xcx",
    "title": "Boys",
    "year": 2017,
    "dur": 167
   },
   {
    "id": "6-v1b9waHWY",
    "artist": "Charli xcx",
    "title": "1999 (with Troye Sivan)",
    "year": 2018,
    "dur": 209
   },
   {
    "id": "chSZCtLrgz8",
    "artist": "Charli xcx",
    "title": "Gone (with Christine and the Queens)",
    "year": 2019,
    "dur": 249
   },
   {
    "id": "kjAuUXdSFaM",
    "artist": "Charli xcx",
    "title": "Good Ones",
    "year": 2021,
    "dur": 169
   },
   {
    "id": "dhYM5zMvFQk",
    "artist": "Charli xcx",
    "title": "Used to Know Me",
    "year": 2022,
    "dur": 175
   },
   {
    "id": "cwZ1L_0QLjw",
    "artist": "Charli xcx",
    "title": "Von dutch",
    "year": 2024,
    "director": "TORSO",
    "dur": 214
   },
   {
    "id": "huGd4efgdPA",
    "artist": "Charli xcx",
    "title": "Guess (feat. Billie Eilish)",
    "year": 2024,
    "dur": 161
   },
   {
    "id": "CPWxExGk7PM",
    "artist": "Charli xcx",
    "title": "Apple",
    "year": 2024,
    "dur": 155,
    "type": "Visualizer"
   },
   {
    "id": "oftolPu9qp4",
    "artist": "PinkPantheress",
    "title": "Boy's a liar Pt. 2 (with Ice Spice)",
    "year": 2023,
    "dur": 136
   },
   {
    "id": "QrcrrIlKen0",
    "artist": "PinkPantheress",
    "title": "I must apologise",
    "year": 2021,
    "dur": 109,
    "type": "Visualizer"
   },
   {
    "id": "fd6tyv8GowY",
    "artist": "PinkPantheress",
    "title": "Capable of love",
    "year": 2023,
    "director": "Aidan Zamiri",
    "dur": 248
   },
   {
    "id": "6ztwSTu5B8A",
    "artist": "PinkPantheress",
    "title": "Mosquito",
    "year": 2023,
    "dur": 159
   },
   {
    "id": "eiPX0qqT_Nk",
    "artist": "PinkPantheress",
    "title": "Nice to meet you (feat. Central Cee)",
    "year": 2023,
    "dur": 174
   },
   {
    "id": "IrEFKJnl1H8",
    "artist": "PinkPantheress",
    "title": "Tonight",
    "year": 2025,
    "dur": 177
   },
   {
    "id": "TFWXqLSr4ZM",
    "artist": "PinkPantheress",
    "title": "Illegal",
    "year": 2025,
    "dur": 153
   },
   {
    "id": "X18av7mN7Rw",
    "artist": "PinkPantheress",
    "title": "Romeo",
    "year": 2025,
    "dur": 185
   },
   {
    "id": "qRAJowgHqxA",
    "artist": "PinkPantheress",
    "title": "Girl Like Me",
    "year": 2026,
    "dur": 157
   },
   {
    "id": "c18441Eh_WE",
    "artist": "Kylie Minogue",
    "title": "Can't Get You Out of My Head",
    "year": 2001,
    "director": "Dawn Shadforth"
   },
   {
    "id": "t1DWBKk5xHQ",
    "artist": "Kylie Minogue",
    "title": "Spinning Around",
    "year": 2000,
    "director": "Dawn Shadforth"
   },
   {
    "id": "p6Cnazi_Fi0",
    "artist": "Kylie Minogue",
    "title": "Padam Padam",
    "year": 2023
   },
   {
    "id": "wf421JsG004",
    "artist": "Kylie Minogue",
    "title": "Love at First Sight",
    "year": 2002,
    "director": "Johan Renck"
   },
   {
    "id": "frv6FOt1BNI",
    "artist": "Kylie Minogue",
    "title": "All the Lovers",
    "year": 2010,
    "director": "Joseph Kahn"
   },
   {
    "id": "2Frd6BIE1_k",
    "artist": "Kylie Minogue",
    "title": "I Should Be So Lucky",
    "year": 1987,
    "director": "Chris Langman"
   },
   {
    "id": "POWsFzSFLCE",
    "artist": "Kylie Minogue",
    "title": "The Loco-Motion",
    "year": 1988
   },
   {
    "id": "tto_nmsND_o",
    "artist": "Kylie Minogue",
    "title": "Better the Devil You Know",
    "year": 1990
   },
   {
    "id": "lDpnjE1LUvE",
    "artist": "Nick Cave & The Bad Seeds feat. Kylie Minogue",
    "title": "Where the Wild Roses Grow",
    "year": 1995
   },
   {
    "id": "G6yC4KXGixE",
    "artist": "Lil' Kim feat. Lil' Cease",
    "title": "Crush On You",
    "year": 1997
   },
   {
    "id": "-1pMMIe4hb4",
    "artist": "Kate Bush",
    "title": "Wuthering Heights (Version 1)",
    "year": 1978
   },
   {
    "id": "6xckBwPdo1c",
    "artist": "Kate Bush",
    "title": "Babooshka",
    "year": 1980
   },
   {
    "id": "M2Wa0LdCsvM",
    "artist": "Kate Bush",
    "title": "The Dreaming",
    "year": 1982
   },
   {
    "id": "pllRW9wETzw",
    "artist": "Kate Bush",
    "title": "Cloudbusting",
    "year": 1985
   },
   {
    "id": "VerK4zwMRQw",
    "artist": "Kate Bush",
    "title": "Hounds of Love",
    "year": 1986
   },
   {
    "id": "NTUcoR8_pyE",
    "artist": "Kate Bush",
    "title": "Experiment IV",
    "year": 1986
   },
   {
    "id": "h1DDndY0FLI",
    "artist": "Kate Bush",
    "title": "The Sensual World",
    "year": 1989
   },
   {
    "id": "UXzx--YefD8",
    "artist": "Kate Bush",
    "title": "This Woman's Work",
    "year": 1989
   },
   {
    "id": "C-u5WLJ9Yk4",
    "artist": "Britney Spears",
    "title": "...Baby One More Time",
    "year": 1998,
    "director": "Nigel Dick"
   },
   {
    "id": "CduA0TULnow",
    "artist": "Britney Spears",
    "title": "Oops!...I Did It Again",
    "year": 2000,
    "director": "Nigel Dick"
   },
   {
    "id": "LOZuxwVk7TU",
    "artist": "Britney Spears",
    "title": "Toxic",
    "year": 2004,
    "director": "Joseph Kahn"
   },
   {
    "id": "8YzabSdk7ZA",
    "artist": "Britney Spears",
    "title": "Everytime",
    "year": 2004,
    "director": "David LaChapelle"
   },
   {
    "id": "dIOH8Trfas4",
    "artist": "Britney Spears",
    "title": "My Prerogative",
    "year": 2004
   },
   {
    "id": "elueA2rofoo",
    "artist": "Britney Spears",
    "title": "Gimme More",
    "year": 2007
   },
   {
    "id": "u4FF6MpcsRw",
    "artist": "Britney Spears",
    "title": "Piece of Me",
    "year": 2007
   },
   {
    "id": "rMqayQ-U74s",
    "artist": "Britney Spears",
    "title": "Womanizer (Director's Cut)",
    "year": 2008,
    "director": "Joseph Kahn"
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
   "accent": "#ff6a1f",
   "logo": "stencil",
   "bgImage": "bg/feedback.gif",
   "bgFade": 0.35
  },
  "videos": [
   {
    "id": "6dBt3mJtgJc",
    "artist": "Joy Division",
    "title": "Transmission",
    "year": 1979,
    "dur": 192
   },
   {
    "id": "WPpDyIJdasg",
    "artist": "Deftones",
    "title": "Change (In the House of Flies)",
    "year": 2000,
    "dur": 237
   },
   {
    "id": "ImKY6TZEyrI",
    "artist": "Mazzy Star",
    "title": "Fade Into You",
    "year": 1993,
    "director": "Kevin Kerslake",
    "dur": 261
   },
   {
    "id": "GpBFOJ3R0M4",
    "artist": "Garbage",
    "title": "Only Happy When It Rains",
    "year": 1995,
    "director": "Samuel Bayer",
    "dur": 242
   },
   {
    "id": "xD5No_JRrZw",
    "artist": "Type O Negative",
    "title": "Love You To Death",
    "dur": 290
   },
   {
    "id": "1gxZIL4zpIQ",
    "artist": "Deftones",
    "title": "Back To School (Mini Maggit)",
    "dur": 258
   },
   {
    "id": "jgjBNhhbOjU",
    "artist": "Curve",
    "title": "Horror Head"
   },
   {
    "id": "IZ3i80B0qKg",
    "artist": "Kim Gordon",
    "title": "BYE BYE",
    "dur": 276
   },
   {
    "id": "O_IIAYZL1R4",
    "artist": "Deftones",
    "title": "Digital Bath",
    "dur": 253
   },
   {
    "id": "2eBZqmL8ehg",
    "artist": "Sneaker Pimps",
    "title": "6 Underground",
    "dur": 236
   },
   {
    "id": "aW2PcOyAWwM",
    "artist": "Cat Power",
    "title": "Cross Bones Style",
    "dur": 208
   },
   {
    "id": "tSRYvYN1ayw",
    "artist": "Lamb",
    "title": "Gorecki",
    "dur": 227
   },
   {
    "id": "7EgB__YratE",
    "artist": "The Jesus and Mary Chain",
    "title": "Just Like Honey",
    "dur": 182
   },
   {
    "id": "9ygsixNsPSc",
    "artist": "Ministry",
    "title": "N.W.O.",
    "dur": 330
   },
   {
    "id": "1HasXw1gyqw",
    "artist": "Sepultura",
    "title": "Roots Bloody Roots",
    "dur": 248
   },
   {
    "id": "9r7X3f2gFz4",
    "artist": "Talking Heads",
    "title": "Girlfriend Is Better",
    "dur": 312
   },
   {
    "id": "2Chgc6vwmuo",
    "artist": "Ministry",
    "title": "Stigmata",
    "dur": 543
   },
   {
    "id": "4D2qcbu26gs",
    "artist": "The Stone Roses",
    "title": "I Wanna Be Adored",
    "dur": 274
   },
   {
    "id": "iWIADZKU9dw",
    "artist": "Flyleaf",
    "title": "I'm So Sick",
    "dur": 175
   },
   {
    "id": "WZWFcjNCHAw",
    "artist": "Helena Baz",
    "title": "The Floor",
    "dur": 240
   },
   {
    "id": "gU7tX5YJghc",
    "artist": "My Bloody Valentine",
    "title": "Soon",
    "year": 1990,
    "director": "Angus Cameron",
    "dur": 208
   },
   {
    "id": "SDTSUwIZdMk",
    "artist": "Sonic Youth",
    "title": "Kool Thing",
    "year": 1990,
    "dur": 248
   },
   {
    "id": "lbq4G1TjKYg",
    "artist": "PJ Harvey",
    "title": "Down by the Water",
    "year": 1995,
    "dur": 190
   },
   {
    "id": "tPgf_btTFlc",
    "artist": "Pixies",
    "title": "Here Comes Your Man",
    "year": 1989,
    "dur": 199
   },
   {
    "id": "O3dWBLoU--E",
    "artist": "Hole",
    "title": "Celebrity Skin",
    "year": 1998,
    "dur": 164
   },
   {
    "id": "4aeETEoNfOg",
    "artist": "The Smashing Pumpkins",
    "title": "'1979",
    "year": 1996,
    "director": "Jonathan Dayton & Valerie Faris",
    "dur": 261
   },
   {
    "id": "6KnYw4EwYGc",
    "artist": "Cocteau Twins",
    "title": "Heaven or Las Vegas",
    "year": 1990,
    "dur": 231
   },
   {
    "id": "oIFLtNYI3Ls",
    "artist": "Radiohead",
    "title": "Just",
    "year": 1995,
    "director": "Jamie Thraves",
    "dur": 245
   },
   {
    "id": "fxvkI9MTQw4",
    "artist": "The Breeders",
    "title": "Cannonball",
    "year": 1993,
    "dur": 224
   },
   {
    "id": "MQSnDo5jPMM",
    "artist": "Bikini Kill",
    "title": "Rebel Girl (live 1994)",
    "year": 1994,
    "dur": 325,
    "type": "Live performance"
   },
   {
    "id": "xM-FpzLASA4",
    "artist": "Fontaines D.C.",
    "title": "Boys in the Better Land (Reading 2022)",
    "year": 2022,
    "dur": 359,
    "type": "Live performance"
   },
   {
    "id": "z71df68qLp0",
    "artist": "Wolf Alice",
    "title": "Moaning Lisa Smile",
    "year": 2015,
    "dur": 169
   },
   {
    "id": "xTgKRCXybSM",
    "artist": "A Perfect Circle",
    "title": "Judith",
    "year": 2000,
    "director": "David Fincher",
    "dur": 246
   },
   {
    "id": "u9MAg9E5K3w",
    "artist": "A Perfect Circle",
    "title": "3 Libras",
    "year": 2000,
    "dur": 219
   },
   {
    "id": "KUiFBp6cCV8",
    "artist": "A Perfect Circle",
    "title": "Thinking of You",
    "year": 2001,
    "dur": 278
   },
   {
    "id": "s-GsLh6dazI",
    "artist": "A Perfect Circle",
    "title": "Weak and Powerless",
    "year": 2003,
    "dur": 197
   },
   {
    "id": "KO3l733WRN0",
    "artist": "A Perfect Circle",
    "title": "The Outsider (Director's Cut)",
    "year": 2004,
    "dur": 248
   },
   {
    "id": "dunKAwRN3P8",
    "artist": "A Perfect Circle",
    "title": "Imagine",
    "year": 2004
   },
   {
    "id": "vFw9fHN6Bhc",
    "artist": "A Perfect Circle",
    "title": "Passive",
    "year": 2004,
    "dur": 255
   },
   {
    "id": "SDvfbvuJtS8",
    "artist": "A Perfect Circle",
    "title": "The Doomed",
    "year": 2017,
    "dur": 282
   },
   {
    "id": "BIsH686xWl0",
    "artist": "A Perfect Circle",
    "title": "Disillusioned",
    "year": 2018,
    "dur": 367
   },
   {
    "id": "-aOyAvbj2Fg",
    "artist": "A Perfect Circle",
    "title": "TalkTalk",
    "year": 2018,
    "dur": 256
   },
   {
    "id": "UkHSmDxX1t4",
    "artist": "A Perfect Circle",
    "title": "So Long, and Thanks for All the Fish",
    "year": 2018,
    "director": "Kyle Cogan"
   },
   {
    "id": "Q8C7Ke-62ok",
    "artist": "Sonic Youth",
    "title": "Teen Age Riot",
    "year": 1988,
    "director": "Sonic Youth",
    "dur": 256
   },
   {
    "id": "7XdYnh729IQ",
    "artist": "Sonic Youth",
    "title": "Dirty Boots",
    "year": 1990,
    "director": "Tamra Davis",
    "dur": 306
   },
   {
    "id": "3-jp4hk7VIU",
    "artist": "Sonic Youth",
    "title": "Mildred Pierce",
    "year": 1990,
    "director": "Dave Markey",
    "dur": 128
   },
   {
    "id": "N3gN9Up6hmc",
    "artist": "Sonic Youth",
    "title": "100%",
    "year": 1992,
    "director": "Spike Jonze & Tamra Davis",
    "dur": 154
   },
   {
    "id": "WS5-uNL9h_Q",
    "artist": "Sonic Youth",
    "title": "Drunken Butterfly",
    "year": 1992,
    "dur": 182
   },
   {
    "id": "Y21VecIIdBI",
    "artist": "Sonic Youth",
    "title": "Superstar",
    "year": 1994,
    "director": "Dave Markey",
    "dur": 248
   },
   {
    "id": "2CXD8PK6Djc",
    "artist": "Sonic Youth",
    "title": "Sunday",
    "year": 1998,
    "director": "Harmony Korine",
    "dur": 240
   },
   {
    "id": "rP3ovD8ZSS4",
    "artist": "Sonic Youth",
    "title": "Incinerate",
    "year": 2006,
    "dur": 293
   },
   {
    "id": "y2Gf0MmRz9g",
    "artist": "Sonic Youth",
    "title": "Death Valley '69 (with Lydia Lunch)",
    "year": 1985,
    "director": "Richard Kern & Judith Barry",
    "dur": 321
   },
   {
    "id": "Y8MFqJ22kSs",
    "artist": "Sonic Youth",
    "title": "Disappearer",
    "year": 1990,
    "director": "Tony Oursler",
    "dur": 250
   },
   {
    "id": "reSOp1domrU",
    "artist": "Sonic Youth",
    "title": "Tunic (Song for Karen)",
    "year": 1990,
    "director": "Tony Oursler",
    "dur": 384
   },
   {
    "id": "eWzIlCJAw-o",
    "artist": "Sonic Youth",
    "title": "Youth Against Fascism",
    "year": 1992,
    "director": "Nick Egan",
    "dur": 219
   },
   {
    "id": "RIIEbrMXs20",
    "artist": "Sonic Youth",
    "title": "Sugar Kane",
    "year": 1992,
    "director": "Nick Egan",
    "dur": 301
   },
   {
    "id": "8JGBNkLM9_8",
    "artist": "Sonic Youth",
    "title": "Bull in the Heather",
    "year": 1994,
    "director": "Tamra Davis",
    "dur": 182
   },
   {
    "id": "fJWJcSTPNpM",
    "artist": "Sonic Youth",
    "title": "Little Trouble Girl",
    "year": 1995,
    "director": "Mark Romanek",
    "dur": 265
   },
   {
    "id": "dPgkeQkjD8w",
    "artist": "Ike Yard",
    "title": "Night After Night",
    "year": 1982,
    "dur": 210,
    "type": "Visualizer"
   },
   {
    "id": "2CL5qx22bOg",
    "artist": "Ike Yard",
    "title": "M. Kurtz",
    "year": 1982,
    "dur": 338,
    "type": "Visualizer"
   },
   {
    "id": "qxw3LY0QCA0",
    "artist": "Ike Yard",
    "title": "NCR",
    "year": 1982,
    "dur": 313,
    "type": "Visualizer"
   },
   {
    "id": "NL-BHfLhnFg",
    "artist": "Ike Yard",
    "title": "Loss",
    "year": 1982,
    "dur": 454,
    "type": "Visualizer"
   },
   {
    "id": "TGqROBZhQuU",
    "artist": "Ike Yard",
    "title": "Kino",
    "year": 1982,
    "dur": 428,
    "type": "Visualizer"
   },
   {
    "id": "WtLY5kWtr7E",
    "artist": "Ike Yard",
    "title": "War=Strong",
    "year": 1981,
    "type": "Visualizer"
   },
   {
    "id": "dn3j6-yQKWQ",
    "artist": "Nine Inch Nails",
    "title": "The Perfect Drug",
    "year": 1997,
    "director": "Mark Romanek",
    "dur": 251
   },
   {
    "id": "SnMyroAH0rg",
    "artist": "Nine Inch Nails",
    "title": "As Alive As You Need Me to Be",
    "year": 2025,
    "dur": 228
   },
   {
    "id": "6ODNxy3YOPU",
    "artist": "Sepultura",
    "title": "Refuse/Resist",
    "year": 1993
   },
   {
    "id": "NiwqRSCWw2g",
    "artist": "Sepultura",
    "title": "Ratamahatta",
    "year": 1996
   },
   {
    "id": "c7Z8Ww1EmMk",
    "artist": "Sepultura",
    "title": "Dead Embryonic Cells",
    "year": 1991
   },
   {
    "id": "6BOHpjIZyx0",
    "artist": "Sepultura",
    "title": "Arise",
    "year": 1991
   },
   {
    "id": "0K4J90s1A2M",
    "artist": "Sepultura",
    "title": "Slave New World",
    "year": 1994
   },
   {
    "id": "3mbvWn1EY6g",
    "artist": "Motörhead",
    "title": "Ace of Spades",
    "year": 1980
   },
   {
    "id": "2m3s3ahr9NI",
    "artist": "Motörhead",
    "title": "Iron Fist",
    "year": 1982
   },
   {
    "id": "LZ5fIKmn1ok",
    "artist": "Motörhead",
    "title": "Killed by Death",
    "year": 1984
   },
   {
    "id": "Wh3t49NsWBA",
    "artist": "Motörhead",
    "title": "Eat the Rich",
    "year": 1987
   },
   {
    "id": "vFwYJYl5GUQ",
    "artist": "Type O Negative",
    "title": "Black No. 1 (Little Miss Scare-All)",
    "year": 1993
   },
   {
    "id": "3sMALbhJU6M",
    "artist": "Type O Negative",
    "title": "Christian Woman",
    "year": 1993
   },
   {
    "id": "KgkBWZXVLyk",
    "artist": "Type O Negative",
    "title": "My Girlfriend's Girlfriend",
    "year": 1996
   },
   {
    "id": "NJ3aiM8K6D0",
    "artist": "Type O Negative",
    "title": "Everything Dies",
    "year": 1999
   },
   {
    "id": "B1zCN0YhW1s",
    "artist": "Slipknot",
    "title": "Wait and Bleed",
    "year": 1999
   },
   {
    "id": "ZPUZwriSX4M",
    "artist": "Slipknot",
    "title": "Spit It Out",
    "year": 1999
   },
   {
    "id": "6fVE8kSM43I",
    "artist": "Slipknot",
    "title": "Duality",
    "year": 2004
   },
   {
    "id": "qw2LU1yS7aw",
    "artist": "Slipknot",
    "title": "Before I Forget",
    "year": 2004
   },
   {
    "id": "5abamRO41fE",
    "artist": "Slipknot",
    "title": "Psychosocial",
    "year": 2008
   },
   {
    "id": "LXEKuttVRIo",
    "artist": "Slipknot",
    "title": "Snuff",
    "year": 2009
   },
   {
    "id": "WNAAqvsJnwE",
    "artist": "Garbage",
    "title": "Stupid Girl",
    "year": 1996,
    "director": "Samuel Bayer"
   },
   {
    "id": "ypr18UmxOas",
    "artist": "Garbage",
    "title": "I Think I'm Paranoid",
    "year": 1998
   },
   {
    "id": "BRsPpAWiFiw",
    "artist": "Garbage",
    "title": "Cherry Lips (Go Baby Go!)",
    "year": 2001,
    "director": "Joseph Kahn"
   },
   {
    "id": "TOypSnKFHrE",
    "artist": "The Strokes",
    "title": "Last Nite",
    "year": 2001
   },
   {
    "id": "LPAVDHo1Elc",
    "artist": "The Strokes",
    "title": "12:51",
    "year": 2003
   },
   {
    "id": "b8-tXG8KrWs",
    "artist": "The Strokes",
    "title": "Reptilia",
    "year": 2004
   },
   {
    "id": "GoltwBHXCx8",
    "artist": "The Strokes",
    "title": "Juicebox",
    "year": 2006
   },
   {
    "id": "pT68FS3YbQ4",
    "artist": "The Strokes",
    "title": "You Only Live Once",
    "year": 2006
   },
   {
    "id": "zuuObGsB0No",
    "artist": "Joy Division",
    "title": "Love Will Tear Us Apart",
    "year": 1980
   },
   {
    "id": "1EdUjlawLJM",
    "artist": "Joy Division",
    "title": "Atmosphere",
    "year": 1988,
    "director": "Anton Corbijn"
   },
   {
    "id": "s4prQ11orEM",
    "artist": "Joy Division",
    "title": "She's Lost Control (Reimagined)",
    "year": 2020,
    "director": "Lorraine Nicholson"
   },
   {
    "id": "s-5Xgw6d3h0",
    "artist": "Cocteau Twins",
    "title": "Pearly-Dewdrops' Drops",
    "year": 1984
   },
   {
    "id": "NhGoZLudKyk",
    "artist": "Cocteau Twins",
    "title": "Carolyn's Fingers",
    "year": 1988
   },
   {
    "id": "L_Tj4bJ0VFw",
    "artist": "Cocteau Twins",
    "title": "Iceblink Luck",
    "year": 1990
   },
   {
    "id": "yWi89zyss2E",
    "artist": "Cocteau Twins",
    "title": "Evangeline",
    "year": 1993
   },
   {
    "id": "sTQleXn0B1k",
    "artist": "Cocteau Twins",
    "title": "Bluebeard",
    "year": 1993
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
   "logo": "gothic",
   "bgImage": "bg/leather.gif",
   "bgTile": 128,
   "bgFade": 0.4
  },
  "videos": [
   {
    "id": "GTtzB17SKwQ",
    "artist": "Skinny Puppy",
    "title": "Assimilate",
    "dur": 472
   },
   {
    "id": "VEAuMiKqP-4",
    "artist": "Depeche Mode",
    "title": "Behind The Wheel",
    "dur": 251
   },
   {
    "id": "ao-Sahfy7Hg",
    "artist": "Nine Inch Nails",
    "title": "Head Like A Hole",
    "dur": 272
   },
   {
    "id": "5QML71sBu1E",
    "artist": "Placebo",
    "title": "Taste In Men",
    "dur": 239
   },
   {
    "id": "cGvZyrhObrg",
    "artist": "Depeche Mode",
    "title": "In Your Room",
    "dur": 290
   },
   {
    "id": "amR6-neQBPE",
    "artist": "Siouxsie and the Banshees",
    "title": "Happy House",
    "dur": 231
   },
   {
    "id": "XqQfB1TOE3E",
    "artist": "Nitzer Ebb",
    "title": "I Give To You",
    "dur": 265
   },
   {
    "id": "Qxqq5vahHKk",
    "artist": "Bauhaus",
    "title": "She's In Parties",
    "dur": 229
   },
   {
    "id": "ENISCG2a15g",
    "artist": "Clock DVA",
    "title": "The Hacker",
    "year": 1989,
    "dur": 230
   },
   {
    "id": "aArkIaPqV3c",
    "artist": "The Sisters of Mercy",
    "title": "This Corrosion",
    "year": 1987,
    "dur": 257
   },
   {
    "id": "8YomqbrjUPs",
    "artist": "Clan of Xymox",
    "title": "A Day",
    "year": 1985,
    "dur": 247
   },
   {
    "id": "hbbbark8k7w",
    "artist": "Boy Harsher",
    "title": "Fate",
    "year": 2018,
    "director": "Bryan M. Ferguson",
    "dur": 258
   },
   {
    "id": "m1cRGVaJF7Y",
    "artist": "Front 242",
    "title": "Headhunter",
    "year": 1988,
    "director": "Anton Corbijn"
   },
   {
    "id": "91GTuZWCQmY",
    "artist": "Molchat Doma",
    "title": "Sudno",
    "year": 2019,
    "dur": 149
   },
   {
    "id": "Yqn9fXzYWoo",
    "artist": "Drab Majesty",
    "title": "39 By Design",
    "year": 2016,
    "dur": 342
   },
   {
    "id": "TnpwuRlXbhk",
    "artist": "Killing Joke",
    "title": "Love Like Blood",
    "year": 1985,
    "dur": 272
   },
   {
    "id": "LWz0JC7afNQ",
    "artist": "Echo & the Bunnymen",
    "title": "The Killing Moon",
    "year": 1984,
    "dur": 294
   },
   {
    "id": "tkOr12AQpnU",
    "artist": "New Order",
    "title": "Bizarre Love Triangle",
    "year": 1986,
    "dur": 231
   },
   {
    "id": "u_am1vSFMI0",
    "artist": "DAF",
    "title": "Als wär’s das letzte Mal (live, Berlin 2018)",
    "year": 2018,
    "dur": 237,
    "type": "Live performance"
   },
   {
    "id": "dTISF4ZwjMg",
    "artist": "Ministry",
    "title": "Every Day Is Halloween",
    "year": 1984,
    "dur": 319
   },
   {
    "id": "xPnWOem7jok",
    "artist": "Covenant",
    "title": "Dead Stars",
    "year": 2000,
    "dur": 294
   },
   {
    "id": "SQhjT0B9ZBU",
    "artist": "The Mission",
    "title": "Wasteland",
    "year": 1987,
    "dur": 242
   },
   {
    "id": "B8jXAwnP9m8",
    "artist": "Xmal Deutschland",
    "title": "Incubus Succubus",
    "year": 1983,
    "dur": 321,
    "type": "Visualizer"
   },
   {
    "id": "ImyPz4tqPFU",
    "artist": "Kælan Mikla",
    "title": "Kalt",
    "year": 2015,
    "dur": 241
   },
   {
    "id": "4WzNvsREvX4",
    "artist": "Boy Harsher",
    "title": "Westerners",
    "year": 2017,
    "director": "Una Blue",
    "dur": 242
   },
   {
    "id": "3_2GlKk08xQ",
    "artist": "Nitzer Ebb",
    "title": "Murderous",
    "year": 1987,
    "dur": 232
   },
   {
    "id": "zRPP8JfdX5s",
    "artist": "Liaisons Dangereuses",
    "title": "Los Niños Del Parque",
    "year": 1981,
    "dur": 303,
    "type": "Visualizer"
   },
   {
    "id": "94L_nMh-co0",
    "artist": "The Cure",
    "title": "One Hundred Years (live, Live 8 Paris 2005)",
    "year": 2005,
    "dur": 415,
    "type": "Live performance"
   },
   {
    "id": "UmFFTkjs-O0",
    "artist": "The Cure",
    "title": "Pictures Of You",
    "year": 1990,
    "director": "Tim Pope",
    "dur": 504
   },
   {
    "id": "7ZsQdLlvuk4",
    "artist": "The Cure",
    "title": "Fascination Street",
    "year": 1989,
    "director": "Tim Pope",
    "dur": 270
   },
   {
    "id": "cWOvVuZ6HuQ",
    "artist": "SPK",
    "title": "Metal Dance (original 7\")",
    "year": 1983,
    "dur": 289,
    "type": "Visualizer"
   },
   {
    "id": "JUx0PGVI_QA",
    "artist": "SPK",
    "title": "Flesh and Steel",
    "year": 1984,
    "dur": 322,
    "type": "Visualizer"
   },
   {
    "id": "QrrEo3hZABU",
    "artist": "Nine Inch Nails",
    "title": "Down in It",
    "year": 1989,
    "director": "Eric Zimmerman",
    "dur": 235
   },
   {
    "id": "kuoFiIFkdAA",
    "artist": "Nine Inch Nails",
    "title": "Wish",
    "year": 1992,
    "director": "Peter Christopherson",
    "dur": 225
   },
   {
    "id": "GHPkJkBS1vE",
    "artist": "Nine Inch Nails",
    "title": "March of the Pigs",
    "year": 1994,
    "director": "Peter Christopherson",
    "dur": 184
   },
   {
    "id": "PTFwQP86BRs",
    "artist": "Nine Inch Nails",
    "title": "Closer (Director's Cut)",
    "year": 1994,
    "director": "Mark Romanek",
    "dur": 282
   },
   {
    "id": "P6eYUoA9Di8",
    "artist": "Nine Inch Nails",
    "title": "Hurt",
    "year": 1995,
    "director": "Simon Maxwell",
    "dur": 316
   },
   {
    "id": "P9BfvPjsXXw",
    "artist": "Nine Inch Nails",
    "title": "We're in This Together",
    "year": 1999,
    "director": "Mark Pellington",
    "dur": 378
   },
   {
    "id": "G4lTMOmH8Dw",
    "artist": "Nine Inch Nails",
    "title": "Into the Void",
    "year": 2000,
    "director": "Walter Stern",
    "dur": 252
   },
   {
    "id": "omWQzYycyJk",
    "artist": "Nine Inch Nails",
    "title": "Starsuckers, Inc.",
    "year": 2000,
    "director": "Robert Hales",
    "dur": 253
   },
   {
    "id": "GBFwXoyjU2E",
    "artist": "Nine Inch Nails",
    "title": "Deep",
    "year": 2001,
    "director": "Enda McCallion",
    "dur": 240
   },
   {
    "id": "xwhBRJStz7w",
    "artist": "Nine Inch Nails",
    "title": "The Hand That Feeds",
    "year": 2005,
    "director": "Rob Sheridan",
    "dur": 222
   },
   {
    "id": "wwvLlEtxX3o",
    "artist": "Nine Inch Nails",
    "title": "Only",
    "year": 2005,
    "director": "David Fincher",
    "dur": 267
   },
   {
    "id": "qSsRt_1l740",
    "artist": "Nine Inch Nails",
    "title": "Survivalism",
    "year": 2007,
    "director": "Rob Sheridan, Alex Lieu & Trent Reznor",
    "dur": 227
   },
   {
    "id": "1RN6pT3zL44",
    "artist": "Nine Inch Nails",
    "title": "Came Back Haunted",
    "year": 2013,
    "director": "David Lynch",
    "dur": 256
   },
   {
    "id": "ZeSN4PntOos",
    "artist": "Boy Harsher",
    "title": "Motion",
    "year": 2017,
    "director": "MJ Bernier",
    "dur": 237
   },
   {
    "id": "YdZwVbPMtvQ",
    "artist": "Boy Harsher",
    "title": "Send Me a Vision",
    "year": 2019,
    "dur": 306
   },
   {
    "id": "6Tu7ZjmdSYc",
    "artist": "Boy Harsher",
    "title": "Pain",
    "year": 2016,
    "dur": 440,
    "type": "Visualizer"
   },
   {
    "id": "13zBeWHNXDU",
    "artist": "Boy Harsher",
    "title": "Tower",
    "year": 2021,
    "dur": 209,
    "type": "Visualizer"
   },
   {
    "id": "3vfzZg7hl7Y",
    "artist": "Boy Harsher",
    "title": "Machina (feat. Mariana Saldaña)",
    "year": 2022,
    "dur": 272
   },
   {
    "id": "oYz-8ElDHBQ",
    "artist": "Boy Harsher",
    "title": "Jeans",
    "year": 2026,
    "director": "Boy Harsher",
    "dur": 216
   },
   {
    "id": "CxDwfZ_ftvg",
    "artist": "Boy Harsher",
    "title": "Hard Beat",
    "year": 2026,
    "dur": 235
   },
   {
    "id": "3aXGJZmOxBM",
    "artist": "Front 242",
    "title": "Welcome to Paradise",
    "year": 1988,
    "dur": 304,
    "type": "Visualizer"
   },
   {
    "id": "hnaZ83UD6Z0",
    "artist": "Boy Harsher",
    "title": "Autonomy (feat. Lucy & Cooper B. Handy)",
    "year": 2022,
    "dur": 290
   },
   {
    "id": "n4oFcaVY8iQ",
    "artist": "Front 242",
    "title": "Tragedy >For You<",
    "year": 1990,
    "director": "Anton Corbijn",
    "dur": 274
   },
   {
    "id": "SiubPx6tjSk",
    "artist": "Front 242",
    "title": "Rhythm of Time",
    "year": 1991,
    "director": "Peter Christopherson",
    "dur": 226
   },
   {
    "id": "rhJZrRV5YKo",
    "artist": "Bauhaus",
    "title": "Ziggy Stardust",
    "year": 1982,
    "dur": 193
   },
   {
    "id": "OMOKpcY12jI",
    "artist": "Bauhaus",
    "title": "Bela Lugosi's Dead (Riverside)",
    "year": 1982,
    "dur": 371,
    "type": "Live performance"
   },
   {
    "id": "sCluiViSnNA",
    "artist": "Bauhaus",
    "title": "Telegram Sam",
    "year": 1980,
    "dur": 133
   },
   {
    "id": "AXlFjRcV0FY",
    "artist": "Bauhaus",
    "title": "Ziggy Stardust (Top of the Pops)",
    "year": 1982,
    "dur": 191,
    "type": "Live performance"
   },
   {
    "id": "duR7mRzx-M8",
    "artist": "Bauhaus",
    "title": "Lagartija Nick",
    "year": 1982,
    "dur": 202
   },
   {
    "id": "YRNu8S-YoMM",
    "artist": "Bauhaus",
    "title": "Dark Entries",
    "year": 1980,
    "dur": 198
   },
   {
    "id": "dRG40b2UI38",
    "artist": "Bauhaus",
    "title": "Bite My Hip",
    "year": 2018,
    "dur": 172,
    "type": "Visualizer"
   },
   {
    "id": "2FReAJa_7L8",
    "artist": "Bauhaus",
    "title": "The Passion of Lovers",
    "year": 1981,
    "dur": 231,
    "type": "Visualizer"
   },
   {
    "id": "s4toCYyP5aw",
    "artist": "Bauhaus",
    "title": "Kick in the Eye",
    "year": 1981,
    "dur": 218,
    "type": "Visualizer"
   },
   {
    "id": "UEI2-fUAxkU",
    "artist": "Bauhaus",
    "title": "Spirit",
    "year": 1982,
    "dur": 226,
    "type": "Visualizer"
   },
   {
    "id": "k8CJGFMa4pY",
    "artist": "Front 242",
    "title": "Religion",
    "year": 1993,
    "dur": 214
   },
   {
    "id": "io46cpsWDew",
    "artist": "Front 242",
    "title": "Animal",
    "year": 1993,
    "dur": 229
   },
   {
    "id": "XP7TxTAmKXU",
    "artist": "The Chameleons",
    "title": "Up the Down Escalator (Generation 80, Belgian TV)",
    "year": 1983,
    "dur": 258,
    "type": "Live performance"
   },
   {
    "id": "snSULNyVHC4",
    "artist": "The Chameleons",
    "title": "Swamp Thing",
    "year": 1986,
    "dur": 357,
    "type": "Visualizer"
   },
   {
    "id": "_iLPE9303lg",
    "artist": "The Chameleons",
    "title": "Tears",
    "year": 1986,
    "dur": 308,
    "type": "Visualizer"
   },
   {
    "id": "__XFTCHte90",
    "artist": "The Chameleons",
    "title": "Soul in Isolation",
    "year": 1986,
    "dur": 448,
    "type": "Visualizer"
   },
   {
    "id": "AZBbrvetWCE",
    "artist": "The Chameleons",
    "title": "Second Skin",
    "year": 1983,
    "dur": 411,
    "type": "Visualizer"
   },
   {
    "id": "tLR3Q47-gMg",
    "artist": "The Chameleons",
    "title": "Don't Fall",
    "year": 1983,
    "dur": 247,
    "type": "Visualizer"
   },
   {
    "id": "p0lVAvwOW2Y",
    "artist": "The Chameleons",
    "title": "Up the Down Escalator",
    "year": 1983,
    "dur": 238,
    "type": "Visualizer"
   },
   {
    "id": "3nY_lIuAGIs",
    "artist": "The Chameleons",
    "title": "Singing Rule Britannia",
    "year": 1985,
    "dur": 258,
    "type": "Visualizer"
   },
   {
    "id": "XVk8hDyeIXc",
    "artist": "Chris & Cosey",
    "title": "October (Love Song)",
    "year": 1983,
    "type": "Visualizer"
   },
   {
    "id": "RYoQx82y91s",
    "artist": "Chris & Cosey",
    "title": "Walking Through Heaven",
    "year": 1984,
    "type": "Visualizer"
   },
   {
    "id": "s9sVxsypyEM",
    "artist": "Chris & Cosey",
    "title": "Driving Blind",
    "year": 1984,
    "type": "Visualizer"
   },
   {
    "id": "yuX_WTKFjFc",
    "artist": "Chris & Cosey",
    "title": "Talk to Me",
    "year": 1984,
    "type": "Visualizer"
   },
   {
    "id": "n75CSW8kylo",
    "artist": "Covenant",
    "title": "Call the Ships to Port",
    "year": 2002,
    "type": "Visualizer"
   },
   {
    "id": "grMCijvIqOA",
    "artist": "Covenant",
    "title": "Like Tears in Rain",
    "year": 2000,
    "type": "Visualizer"
   },
   {
    "id": "1t2xXfXC4QM",
    "artist": "Qual",
    "title": "How Many Graves?",
    "year": 2018
   },
   {
    "id": "JOCq8gseuZo",
    "artist": "Qual",
    "title": "Come With Me",
    "year": 2025,
    "director": "William Maybelline"
   },
   {
    "id": "m8xm80WjHnw",
    "artist": "Qual",
    "title": "Inject Your Mind",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "pD24NW4A3CI",
    "artist": "Qual",
    "title": "Equinox of Death",
    "year": 2021,
    "type": "Visualizer"
   },
   {
    "id": "BOgAxJO1WMc",
    "artist": "Years of Denial",
    "title": "Life Is a Theater",
    "year": 2020,
    "director": "Unn"
   },
   {
    "id": "41Ry43Ow8jg",
    "artist": "Years of Denial",
    "title": "Dancing with Demons",
    "year": 2023
   },
   {
    "id": "it47TBjmXT8",
    "artist": "Years of Denial",
    "title": "Devil in a Skirt",
    "year": 2025
   },
   {
    "id": "J-rAH3S688Q",
    "artist": "Years of Denial",
    "title": "We Are the Party",
    "year": 2025
   },
   {
    "id": "A6qmSBlhNik",
    "artist": "Molchat Doma",
    "title": "Discoteque",
    "year": 2020,
    "director": "Alexey Terehoff"
   },
   {
    "id": "c69eHlQrKaY",
    "artist": "Molchat Doma",
    "title": "Kletka",
    "year": 2018
   },
   {
    "id": "Fg2CvKG39Rc",
    "artist": "Molchat Doma",
    "title": "Toska",
    "year": 2018,
    "director": "blood.doves"
   },
   {
    "id": "x1U1Ue_5kq8",
    "artist": "Killing Joke",
    "title": "Eighties",
    "year": 1984
   },
   {
    "id": "skUUVejxDZc",
    "artist": "Killing Joke",
    "title": "Pandemonium",
    "year": 1994
   },
   {
    "id": "y5ooHJtMsGY",
    "artist": "Christian Death",
    "title": "Romeo's Distress",
    "year": 1982,
    "type": "Visualizer"
   },
   {
    "id": "n4AVrAruFhM",
    "artist": "Christian Death",
    "title": "Spiritual Cramp",
    "year": 1982,
    "type": "Visualizer"
   },
   {
    "id": "vzYLV2nWyQ8",
    "artist": "Christian Death",
    "title": "Cavity – First Communion",
    "year": 1982,
    "type": "Visualizer"
   },
   {
    "id": "iWDGtCj9A1M",
    "artist": "Silent Servant",
    "title": "Sampler 1 B1 (Regis Edit)",
    "year": 2010,
    "type": "Visualizer"
   },
   {
    "id": "9PVBwPkXCio",
    "artist": "Silent Servant",
    "title": "Invocation of Lust",
    "year": 2012,
    "type": "Visualizer"
   },
   {
    "id": "ffNBMegYS1c",
    "artist": "Silent Servant",
    "title": "A Path Eternal",
    "year": 2012,
    "type": "Visualizer"
   },
   {
    "id": "TdRUzT6Eci0",
    "artist": "Silent Servant",
    "title": "M-90",
    "type": "Visualizer"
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
   "accent": "#e8e8e8",
   "logo": "harsh",
   "bgImage": "bg/dungeon.gif",
   "bgFade": 0.6
  },
  "videos": [
   {
    "id": "07PpcCt90TY",
    "artist": "Laibach",
    "title": "Država",
    "year": 1986,
    "director": "Daniel Landin",
    "dur": 295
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
    "dur": 394,
    "type": "Live performance"
   },
   {
    "id": "46u_Ggsub1A",
    "artist": "Chelsea Wolfe",
    "title": "Carrion Flowers",
    "year": 2015,
    "dur": 293
   },
   {
    "id": "jNOMv1B9di4",
    "artist": "Haus Arafna",
    "title": "Colony Collapse",
    "year": 2010,
    "dur": 224
   },
   {
    "id": "-qxa91EwFco",
    "artist": "Death Grips",
    "title": "Beware",
    "dur": 353
   },
   {
    "id": "HRcgQ_e3w4g",
    "artist": "Throbbing Gristle",
    "title": "Discipline (live)",
    "dur": 535
   },
   {
    "id": "Xs6m9HeWXck",
    "artist": "Swans",
    "title": "Oxygen (live at Pitchfork 2013)",
    "year": 2013,
    "dur": 580,
    "type": "Live performance"
   },
   {
    "id": "sESn4nuSDWE",
    "artist": "Lingua Ignota",
    "title": "Do You Doubt Me Traitor (live)",
    "year": 2019,
    "dur": 556,
    "type": "Live performance"
   },
   {
    "id": "MaxmYOjNXzQ",
    "artist": "Pharmakon",
    "title": "Somatic",
    "year": 2017,
    "dur": 166
   },
   {
    "id": "eZ2lBvcUMYs",
    "artist": "Godflesh",
    "title": "Christbait Rising",
    "year": 1989,
    "dur": 326
   },
   {
    "id": "Ri8gHEURCmA",
    "artist": "Deafheaven",
    "title": "Dream House (live, Paris 2013)",
    "year": 2013,
    "dur": 612,
    "type": "Live performance"
   },
   {
    "id": "CweBj4pvcfg",
    "artist": "Einstürzende Neubauten",
    "title": "Halber Mensch",
    "year": 1985,
    "director": "Sogo Ishii",
    "dur": 3376
   },
   {
    "id": "zFwPBhKwZLc",
    "artist": "Portishead",
    "title": "Machine Gun",
    "year": 2008,
    "dur": 273
   },
   {
    "id": "ED1qih0yXpE",
    "artist": "Author & Punisher",
    "title": "Thrush",
    "year": 2025,
    "director": "Lucile Lejoly",
    "dur": 349
   },
   {
    "id": "npOmrRkrpIc",
    "artist": "Puce Mary",
    "title": "Live at Ende Tymes X",
    "year": 2019,
    "dur": 1091,
    "type": "Live set"
   },
   {
    "id": "7ek3K0HhzCk",
    "artist": "Sunn O)))",
    "title": "Troubled Air",
    "year": 2019,
    "dur": 706,
    "type": "Visualizer"
   },
   {
    "id": "fR_8gpJCT4I",
    "artist": "Merzbow",
    "title": "Boiler Room Tokyo",
    "year": 2014,
    "dur": 1305,
    "type": "Live set"
   },
   {
    "id": "LfsFqGplG6w",
    "artist": "Coil",
    "title": "Tainted Love",
    "year": 1985,
    "director": "Peter Christopherson",
    "dur": 394
   },
   {
    "id": "sXZDdQMKaDo",
    "artist": "Emperor",
    "title": "I Am the Black Wizards (live)",
    "dur": 329,
    "type": "Live performance"
   },
   {
    "id": "HCysz_0Hicg",
    "artist": "Behemoth",
    "title": "Ov Fire and the Void",
    "year": 2009,
    "dur": 309
   },
   {
    "id": "m-sf8tGXWss",
    "artist": "Wolves in the Throne Room",
    "title": "Primal Chasm (Gift of Fire)",
    "year": 2021,
    "dur": 264
   },
   {
    "id": "nPNlvTBkgjI",
    "artist": "Lustmord & Karin Park",
    "title": "Live at Wrocław Industrial Festival",
    "year": 2024,
    "dur": 600,
    "type": "Live set"
   },
   {
    "id": "mseqFqoamVw",
    "artist": "Prurient",
    "title": "Live at Saint Vitus",
    "year": 2015,
    "dur": 2707,
    "type": "Live set"
   },
   {
    "id": "iqQsI3ZKGrU",
    "artist": "Uniform",
    "title": "The Shadow of God’s Hand",
    "year": 2020,
    "dur": 234
   },
   {
    "id": "M7JjLix4FYI",
    "artist": "Earth",
    "title": "Full Performance (Live on KEXP)",
    "year": 2023,
    "dur": 1952,
    "type": "Live set"
   },
   {
    "id": "CKChJ0lIkkU",
    "artist": "The Body",
    "title": "The Myth Arc",
    "year": 2016,
    "dur": 286
   },
   {
    "id": "6YmFe0eBSJA",
    "artist": "Godflesh",
    "title": "Living/Ending",
    "year": 2026,
    "dur": 308,
    "type": "Visualizer"
   },
   {
    "id": "evbnln8Pfkw",
    "artist": "Throbbing Gristle",
    "title": "Dream Machine",
    "year": 1979,
    "dur": 465,
    "type": "Visualizer"
   },
   {
    "id": "2xxTQ-xZRwQ",
    "artist": "SPK",
    "title": "Slogun",
    "year": 1979,
    "dur": 375,
    "type": "Visualizer"
   },
   {
    "id": "hJ93UfpES2w",
    "artist": "SPK",
    "title": "Mekano (full 7\", 1979)",
    "year": 1979,
    "dur": 775,
    "type": "Visualizer"
   },
   {
    "id": "8oW-d71G78M",
    "artist": "Godflesh",
    "title": "Avalanche Master Song",
    "year": 1990,
    "dur": 329
   },
   {
    "id": "ra9bprHxcqE",
    "artist": "Godflesh",
    "title": "Slavestate",
    "year": 1991,
    "dur": 247
   },
   {
    "id": "xT0puCcvHZU",
    "artist": "Godflesh",
    "title": "Crush My Soul",
    "year": 1995,
    "dur": 268
   },
   {
    "id": "jjlBOPLWZyw",
    "artist": "Author & Punisher",
    "title": "Terrorbird",
    "year": 2012,
    "dur": 276
   },
   {
    "id": "wwnbz0IQGvc",
    "artist": "Author & Punisher",
    "title": "Shame",
    "year": 2015,
    "dur": 331
   },
   {
    "id": "X5a7df6O5PE",
    "artist": "Coil",
    "title": "Windowpane",
    "year": 1990,
    "director": "Peter Christopherson",
    "dur": 345
   },
   {
    "id": "49MYJkEazIg",
    "artist": "Chelsea Wolfe",
    "title": "Feral Love",
    "year": 2013,
    "dur": 228
   },
   {
    "id": "2sb5TszDqYE",
    "artist": "Chelsea Wolfe",
    "title": "16 Psyche",
    "year": 2017,
    "dur": 259
   },
   {
    "id": "sWehEZQzvPA",
    "artist": "Chelsea Wolfe",
    "title": "Spun",
    "year": 2017,
    "dur": 328
   },
   {
    "id": "L0o2GraeMlo",
    "artist": "Chelsea Wolfe",
    "title": "Whispers in the Echo Chamber",
    "year": 2023,
    "director": "George Gallardo Kattah",
    "dur": 257
   },
   {
    "id": "JTm1aClf-fg",
    "artist": "Chelsea Wolfe",
    "title": "Tunnel Lights",
    "year": 2023,
    "director": "George Gallardo Kattah",
    "dur": 269
   },
   {
    "id": "a4KJRuADHQE",
    "artist": "Chelsea Wolfe",
    "title": "Everything Turns Blue",
    "year": 2024,
    "dur": 272
   },
   {
    "id": "Sa37foVGI84",
    "artist": "Chelsea Wolfe",
    "title": "Place in the Sun (Unbound)",
    "year": 2024,
    "dur": 273
   },
   {
    "id": "jOeJ9CTEZ-A",
    "artist": "Ethel Cain",
    "title": "Perverts",
    "year": 2025,
    "director": "Hayden Anhedonia",
    "dur": 726,
    "type": "Visualizer"
   },
   {
    "id": "HLABpljsrIk",
    "artist": "Ethel Cain",
    "title": "Vacillator",
    "year": 2025,
    "director": "Hayden Anhedonia & Silken Weinberg",
    "dur": 465
   },
   {
    "id": "qvIURYg4qY4",
    "artist": "Ethel Cain",
    "title": "Thatorchia",
    "year": 2025,
    "director": "Hayden Anhedonia",
    "dur": 465,
    "type": "Visualizer"
   },
   {
    "id": "fjWvi4jWSfM",
    "artist": "SPK",
    "title": "Junk Funk",
    "year": 1984,
    "dur": 360
   },
   {
    "id": "WuoVbIOiT74",
    "artist": "SPK",
    "title": "Breathless",
    "year": 1987,
    "dur": 173
   },
   {
    "id": "p9NhTaa7lGA",
    "artist": "Godflesh",
    "title": "Mothra",
    "year": 1992,
    "dur": 287
   },
   {
    "id": "dO3schSBOw0",
    "artist": "Author & Punisher",
    "title": "Void, Null, Alive",
    "year": 2015,
    "dur": 300
   },
   {
    "id": "pBGj6QKUi3k",
    "artist": "Coil",
    "title": "Love's Secret Domain (2006 edit)",
    "year": 1991,
    "director": "Peter Christopherson",
    "dur": 251
   },
   {
    "id": "qENlUoCwNH8",
    "artist": "Coil",
    "title": "The Snow (Answers Come in Dreams II)",
    "year": 1991,
    "director": "Peter Christopherson",
    "dur": 247
   },
   {
    "id": "SnkDpUbsqLE",
    "artist": "Ethel Cain",
    "title": "Onanist",
    "year": 2025,
    "director": "Hayden Anhedonia",
    "dur": 384,
    "type": "Visualizer"
   },
   {
    "id": "kulXopdL4yg",
    "artist": "Ethel Cain",
    "title": "Etienne",
    "year": 2025,
    "director": "Hayden Anhedonia",
    "dur": 523,
    "type": "Visualizer"
   },
   {
    "id": "QrrEo3hZABU",
    "artist": "Nine Inch Nails",
    "title": "Down in It",
    "year": 1989,
    "director": "Eric Zimmerman",
    "dur": 235
   },
   {
    "id": "ao-Sahfy7Hg",
    "artist": "Nine Inch Nails",
    "title": "Head Like a Hole",
    "year": 1990,
    "director": "Eric Zimmerman",
    "dur": 272
   },
   {
    "id": "kuoFiIFkdAA",
    "artist": "Nine Inch Nails",
    "title": "Wish",
    "year": 1992,
    "director": "Peter Christopherson",
    "dur": 225
   },
   {
    "id": "GHPkJkBS1vE",
    "artist": "Nine Inch Nails",
    "title": "March of the Pigs",
    "year": 1994,
    "director": "Peter Christopherson",
    "dur": 184
   },
   {
    "id": "PTFwQP86BRs",
    "artist": "Nine Inch Nails",
    "title": "Closer (Director's Cut)",
    "year": 1994,
    "director": "Mark Romanek",
    "dur": 282
   },
   {
    "id": "P6eYUoA9Di8",
    "artist": "Nine Inch Nails",
    "title": "Hurt",
    "year": 1995,
    "director": "Simon Maxwell",
    "dur": 316
   },
   {
    "id": "P9BfvPjsXXw",
    "artist": "Nine Inch Nails",
    "title": "We're in This Together",
    "year": 1999,
    "director": "Mark Pellington",
    "dur": 378
   },
   {
    "id": "G4lTMOmH8Dw",
    "artist": "Nine Inch Nails",
    "title": "Into the Void",
    "year": 2000,
    "director": "Walter Stern",
    "dur": 252
   },
   {
    "id": "omWQzYycyJk",
    "artist": "Nine Inch Nails",
    "title": "Starsuckers, Inc.",
    "year": 2000,
    "director": "Robert Hales",
    "dur": 253
   },
   {
    "id": "GBFwXoyjU2E",
    "artist": "Nine Inch Nails",
    "title": "Deep",
    "year": 2001,
    "director": "Enda McCallion",
    "dur": 240
   },
   {
    "id": "xwhBRJStz7w",
    "artist": "Nine Inch Nails",
    "title": "The Hand That Feeds",
    "year": 2005,
    "director": "Rob Sheridan",
    "dur": 222
   },
   {
    "id": "wwvLlEtxX3o",
    "artist": "Nine Inch Nails",
    "title": "Only",
    "year": 2005,
    "director": "David Fincher",
    "dur": 267
   },
   {
    "id": "qSsRt_1l740",
    "artist": "Nine Inch Nails",
    "title": "Survivalism",
    "year": 2007,
    "director": "Rob Sheridan, Alex Lieu & Trent Reznor",
    "dur": 227
   },
   {
    "id": "1RN6pT3zL44",
    "artist": "Nine Inch Nails",
    "title": "Came Back Haunted",
    "year": 2013,
    "director": "David Lynch",
    "dur": 256
   },
   {
    "id": "9pKFp5cQwjM",
    "artist": "She Past Away",
    "title": "Ritüel (The Soft Moon Remix)",
    "year": 2019,
    "dur": 260
   },
   {
    "id": "05hAQWiX4F4",
    "artist": "Behemoth",
    "title": "O Father O Satan O Sun!",
    "year": 2014
   },
   {
    "id": "Cx01fOYsc6E",
    "artist": "Behemoth",
    "title": "Ora Pro Nobis Lucifer",
    "year": 2014
   },
   {
    "id": "SnTL1L8a6YI",
    "artist": "Behemoth",
    "title": "Blow Your Trumpets Gabriel",
    "year": 2013
   },
   {
    "id": "OGGwv3Zjq88",
    "artist": "Behemoth",
    "title": "The Satanist",
    "year": 2014,
    "director": "Andrzej Dragan"
   },
   {
    "id": "Dhfy9TPga-c",
    "artist": "Behemoth",
    "title": "Bartzabel",
    "year": 2018
   },
   {
    "id": "g7yxjTcM7Bs",
    "artist": "Behemoth",
    "title": "Wolves ov Siberia",
    "year": 2018
   },
   {
    "id": "HKWqzjQAv14",
    "artist": "Behemoth",
    "title": "Ecclesia Diabolica Catholica",
    "year": 2018
   },
   {
    "id": "GDhNyE6GC2U",
    "artist": "Coil",
    "title": "Ostia (The Death of Pasolini)",
    "year": 1986,
    "type": "Visualizer"
   },
   {
    "id": "FT0UW88DJ1U",
    "artist": "Coil",
    "title": "Further Back and Faster",
    "year": 1991,
    "type": "Visualizer"
   },
   {
    "id": "bM7NhrBV988",
    "artist": "Coil",
    "title": "Things Happen",
    "year": 1991,
    "type": "Visualizer"
   },
   {
    "id": "F4IVeVnSyjA",
    "artist": "Coil",
    "title": "Amber Rain",
    "year": 2005,
    "type": "Visualizer"
   },
   {
    "id": "yye87QfPsWA",
    "artist": "Nurse With Wound",
    "title": "Salt Marie Celeste",
    "year": 2003,
    "type": "Visualizer"
   },
   {
    "id": "QfqxQZMvid8",
    "artist": "Nurse With Wound",
    "title": "Soliloquy for Lilith 1",
    "year": 1988,
    "type": "Visualizer"
   },
   {
    "id": "a4_jJ_Zi9eE",
    "artist": "Nurse With Wound",
    "title": "Rock'n Roll Station",
    "year": 1994,
    "type": "Visualizer"
   },
   {
    "id": "XX1530GNc6U",
    "artist": "Electric Wizard",
    "title": "See You in Hell",
    "year": 2017,
    "director": "Marek Steven"
   },
   {
    "id": "FSySb9yGhdA",
    "artist": "Electric Wizard",
    "title": "Funeralopolis",
    "year": 2000,
    "type": "Visualizer"
   },
   {
    "id": "4rWsvW14u9o",
    "artist": "Electric Wizard",
    "title": "Dopethrone",
    "year": 2000,
    "type": "Visualizer"
   },
   {
    "id": "pV_6WYwYkr8",
    "artist": "Electric Wizard",
    "title": "We Hate You",
    "year": 2000,
    "type": "Visualizer"
   },
   {
    "id": "K71wJXO6Fls",
    "artist": "Electric Wizard",
    "title": "Return Trip",
    "year": 1997,
    "type": "Visualizer"
   },
   {
    "id": "hThAlY3Q2Kw",
    "artist": "Dead Can Dance",
    "title": "The Host of Seraphim",
    "year": 1988,
    "type": "Visualizer"
   },
   {
    "id": "ariSCwZp_Lc",
    "artist": "Dead Can Dance",
    "title": "Yulunga (Spirit Dance)",
    "year": 1993,
    "type": "Visualizer"
   },
   {
    "id": "w5Oug2Iy3Mk",
    "artist": "Dead Can Dance",
    "title": "Cantara",
    "year": 1987,
    "type": "Visualizer"
   },
   {
    "id": "MOUcFkKgprA",
    "artist": "Dead Can Dance",
    "title": "The Carnival Is Over",
    "year": 1993,
    "type": "Visualizer"
   },
   {
    "id": "pgPLzgSvC-U",
    "artist": "Dead Can Dance",
    "title": "Sanvean",
    "year": 1994,
    "type": "Visualizer"
   },
   {
    "id": "nj6YamxIv4o",
    "artist": "Merzbow",
    "title": "Woodpecker No. 1",
    "year": 1996,
    "type": "Visualizer"
   },
   {
    "id": "02dYpw8Ac9o",
    "artist": "Merzbow",
    "title": "Spiral Blast",
    "year": 1996,
    "type": "Visualizer"
   },
   {
    "id": "vya3Q9I12yc",
    "artist": "Merzbow",
    "title": "My Station Rock",
    "year": 1996,
    "type": "Visualizer"
   },
   {
    "id": "-CpHe7xTpuY",
    "artist": "Merzbow",
    "title": "Worms Plastic Earthbound",
    "year": 1996,
    "type": "Visualizer"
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
   "logo": "wide",
   "bgImage": "bg/strobe.gif",
   "bgFade": 0.45
  },
  "videos": [
   {
    "id": "N098hQN6fPE",
    "artist": "Jeff Mills",
    "title": "The Bells (live, Barbican 2017)",
    "year": 2017,
    "dur": 324,
    "type": "Live performance"
   },
   {
    "id": "BxswjGQvqX8",
    "artist": "Paula Temple",
    "title": "Hybrid live set, Dour 2016",
    "year": 2016,
    "dur": 126,
    "type": "Live set"
   },
   {
    "id": "Ww9VtKqprUY",
    "artist": "Surgeon",
    "title": "Boiler Room x Dekmantel (live)",
    "year": 2014,
    "dur": 3297,
    "type": "Live set"
   },
   {
    "id": "NUOlLkVfjDE",
    "artist": "Blawan",
    "title": "Boiler Room London",
    "year": 2012,
    "dur": 3931,
    "type": "Live set"
   },
   {
    "id": "ZyOqiIKoMQw",
    "artist": "Ellen Allien",
    "title": "Boiler Room Berlin",
    "year": 2012,
    "dur": 4247,
    "type": "Live set"
   },
   {
    "id": "ic7P_qWkdE8",
    "artist": "Marcel Dettmann",
    "title": "Boiler Room Berlin",
    "year": 2012,
    "dur": 3564,
    "type": "Live set"
   },
   {
    "id": "1Ndpi6xph_U",
    "artist": "Robert Hood",
    "title": "Junction 2: Connections",
    "year": 2020,
    "dur": 6364,
    "type": "Live set"
   },
   {
    "id": "vQANrgpnztw",
    "artist": "SPFDJ",
    "title": "Boiler Room Berlin: Intrepid Skin",
    "year": 2022,
    "dur": 4372,
    "type": "Live set"
   },
   {
    "id": "XyUmOeBUasA",
    "artist": "DVS1",
    "title": "Boiler Room x Decibel Festival",
    "year": 2012,
    "dur": 2984,
    "type": "Live set"
   },
   {
    "id": "jQRI3b2SX8c",
    "artist": "Len Faki",
    "title": "Boiler Room Berlin",
    "year": 2014,
    "dur": 5573,
    "type": "Live set"
   },
   {
    "id": "WiOG0Ov12wY",
    "artist": "Rødhåd",
    "title": "Boiler Room Berlin 5th Birthday",
    "year": 2015,
    "dur": 3535,
    "type": "Live set"
   },
   {
    "id": "Ko0hAh1iriE",
    "artist": "VTSS",
    "title": "Boiler Room x Dekmantel",
    "year": 2022,
    "dur": 3706,
    "type": "Live set"
   },
   {
    "id": "E4lxtEzoQ3c",
    "artist": "Kobosil",
    "title": "Boiler Room Berlin",
    "year": 2013,
    "dur": 3576,
    "type": "Live set"
   },
   {
    "id": "bTcAdNWqR_s",
    "artist": "Héctor Oaks",
    "title": "Boiler Room x Instytut",
    "year": 2021,
    "dur": 3582,
    "type": "Live set"
   },
   {
    "id": "RLkhnHkaSAE",
    "artist": "Dax J",
    "title": "Boiler Room x Eristoff \"Into the Dark\"",
    "year": 2018,
    "dur": 7279,
    "type": "Live set"
   },
   {
    "id": "FdOfhuYW_OI",
    "artist": "Tham",
    "title": "Hoer x Griessmuehle - Tham / December 31 / 3pm-4pm",
    "year": 2020,
    "dur": 3614
   },
   {
    "id": "w0qeZ1fpWwU",
    "artist": "The Brvtalist (Mercury 200)",
    "title": "HÖR Berlin, February 2020",
    "year": 2020,
    "dur": 3582,
    "type": "Live set"
   },
   {
    "id": "cQzr_eteoa8",
    "artist": "Private Persons (Locked Club)",
    "title": "HÖR Berlin, October 2019",
    "year": 2019,
    "dur": 3728,
    "type": "Live set"
   },
   {
    "id": "5lthiQoQiRA",
    "artist": "SPFDJ",
    "title": "HÖR Berlin: Herrensauna showcase, July 2020",
    "year": 2020,
    "dur": 3506,
    "type": "Live set"
   },
   {
    "id": "A1omqHbZKqg",
    "artist": "Elen Payne",
    "title": "HÖR Berlin: Cruelmachine showcase, July 2024",
    "year": 2024,
    "dur": 3352,
    "type": "Live set"
   },
   {
    "id": "cfFrWPL9Acg",
    "artist": "Rebekah",
    "title": "HÖR Berlin: Go Hard or Go Hardcore showcase, 2024",
    "year": 2024,
    "dur": 3345,
    "type": "Live set"
   },
   {
    "id": "2uxyN1WMvMU",
    "artist": "BLANKA",
    "title": "HÖR Berlin: Room Trax showcase, 2024",
    "year": 2024,
    "dur": 3337,
    "type": "Live set"
   },
   {
    "id": "AOzdoA35oY0",
    "artist": "KUKO",
    "title": "HÖR Berlin: Adrenaline showcase, October 2024",
    "year": 2024,
    "dur": 3280,
    "type": "Live set"
   },
   {
    "id": "zOyRFv7MdnY",
    "artist": "Laure Croft",
    "title": "HÖR Berlin, February 2024",
    "year": 2024,
    "dur": 3308,
    "type": "Live set"
   },
   {
    "id": "nEL1SWIX_9k",
    "artist": "Mindmistake",
    "title": "HÖR Berlin: Go Hard or Go Hardcore showcase, April 2024",
    "year": 2024,
    "dur": 3360,
    "type": "Live set"
   },
   {
    "id": "e47mfhwFwuo",
    "artist": "Héctor Oaks",
    "title": "HÖR Berlin, May 2025",
    "year": 2025,
    "dur": 3353,
    "type": "Live set"
   },
   {
    "id": "biC8Ril1sNE",
    "artist": "Tigerhead",
    "title": "HÖR Berlin, 2025",
    "year": 2025,
    "dur": 3339,
    "type": "Live set"
   },
   {
    "id": "cfVwQQHEgwQ",
    "artist": "Ancient Methods",
    "title": "HÖR Berlin, November 2024",
    "year": 2024,
    "dur": 3250,
    "type": "Live set"
   },
   {
    "id": "-QHfM2cXjAo",
    "artist": "Elen Payne",
    "title": "HÖR Berlin: Kindcrime showcase, December 2024",
    "year": 2024,
    "dur": 3488,
    "type": "Live set"
   },
   {
    "id": "MaOSVCO3FWc",
    "artist": "Kaufmann",
    "title": "HÖR Berlin: Carbon showcase, 2025",
    "year": 2025,
    "dur": 3345,
    "type": "Live set"
   },
   {
    "id": "MQ_DPeYrsJc",
    "artist": "Jane",
    "title": "HÖR Berlin: Cruelmachine showcase, July 2024",
    "year": 2024,
    "dur": 3354,
    "type": "Live set"
   },
   {
    "id": "6nDp9Qw7HSo",
    "artist": "Franky B",
    "title": "HÖR Berlin: Go Hard or Go Hardcore showcase, 2024",
    "year": 2024,
    "dur": 3252,
    "type": "Live set"
   },
   {
    "id": "GKiRe-rPOEY",
    "artist": "Angioma",
    "title": "HÖR Berlin: Room Trax showcase, 2024",
    "year": 2024,
    "dur": 3325,
    "type": "Live set"
   },
   {
    "id": "OkIpjnWj1_0",
    "artist": "Volpe",
    "title": "HÖR Berlin: Room Trax showcase, 2024",
    "year": 2024,
    "dur": 3235,
    "type": "Live set"
   },
   {
    "id": "WvyvwlowHWM",
    "artist": "Yousuke Yukimatsu",
    "title": "HÖR Berlin: Midnight Shift showcase",
    "dur": 3258,
    "type": "Live set"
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
   "accent": "#d8ff2e",
   "logo": "wide",
   "bgImage": "bg/robots.gif",
   "bgFade": 0.35
  },
  "videos": [
   {
    "id": "OFoxh3dhp_Y",
    "artist": "DJ Assault",
    "title": "Sex On The Beach",
    "dur": 219
   },
   {
    "id": "dU2ilEANNjA",
    "artist": "Kraftwerk",
    "title": "The Robots",
    "year": 1978
   },
   {
    "id": "Bh9I5k8NeeE",
    "artist": "Cybotron",
    "title": "Clear",
    "year": 1983,
    "dur": 292,
    "type": "Visualizer"
   },
   {
    "id": "9J3lwZjHenA",
    "artist": "Afrika Bambaataa & The Soulsonic Force",
    "title": "Planet Rock",
    "year": 1982,
    "dur": 239
   },
   {
    "id": "6mGD2oIlzN4",
    "artist": "Egyptian Lover",
    "title": "Egypt, Egypt",
    "year": 1984,
    "dur": 408
   },
   {
    "id": "OdJy_g1G7Ho",
    "artist": "Helena Hauff",
    "title": "Boiler Room x Dekmantel",
    "year": 2017,
    "dur": 3462,
    "type": "Live set"
   },
   {
    "id": "4913D3PgkhM",
    "artist": "DJ Stingray",
    "title": "Boiler Room x Dekmantel",
    "year": 2016,
    "dur": 3424,
    "type": "Live set"
   },
   {
    "id": "oRSijEW_cDM",
    "artist": "Gesaffelstein",
    "title": "Pursuit",
    "year": 2013
   },
   {
    "id": "qmsbP13xu6k",
    "artist": "Mr. Oizo",
    "title": "Flat Beat",
    "year": 1999,
    "director": "Quentin Dupieux",
    "dur": 187
   },
   {
    "id": "0S43IwBF0uM",
    "artist": "The Chemical Brothers",
    "title": "Star Guitar",
    "year": 2002,
    "director": "Michel Gondry",
    "dur": 239
   },
   {
    "id": "grGqWwGAdq8",
    "artist": "Dopplereffekt",
    "title": "Live at the British Library",
    "year": 2023,
    "dur": 277,
    "type": "Live set"
   },
   {
    "id": "GHhD4PD75zY",
    "artist": "Herbie Hancock",
    "title": "Rockit",
    "year": 1983,
    "director": "Godley & Creme",
    "dur": 203
   },
   {
    "id": "Yxep-gS-Btg",
    "artist": "Yellow Magic Orchestra",
    "title": "Rydeen",
    "year": 1980,
    "dur": 258
   },
   {
    "id": "3dS-9iHxpl4",
    "artist": "Model 500",
    "title": "Live, Boiler Room x Eristoff",
    "year": 2019,
    "dur": 3388,
    "type": "Live set"
   },
   {
    "id": "WU9NnK6-CaI",
    "artist": "Aux 88",
    "title": "Live @ Kontaktor",
    "year": 2019,
    "dur": 3363,
    "type": "Live set"
   },
   {
    "id": "D2IQakYHsnE",
    "artist": "Anthony Rother",
    "title": "Live 2019 (Electro)",
    "year": 2019,
    "dur": 3819,
    "type": "Live set"
   },
   {
    "id": "TvD90NRDM-o",
    "artist": "Legowelt",
    "title": "808 Live Set, Boiler Room Santiago",
    "year": 2018,
    "dur": 3784,
    "type": "Live set"
   },
   {
    "id": "u3pNroSUBbA",
    "artist": "Galaxian",
    "title": "Boiler Room live set",
    "dur": 3402,
    "type": "Live set"
   },
   {
    "id": "ep4-fFfEahE",
    "artist": "Ceephax Acid Crew",
    "title": "Boiler Room Manchester Live Set",
    "year": 2017,
    "dur": 3632,
    "type": "Live set"
   },
   {
    "id": "5J7AOS_7_uk",
    "artist": "Zapp & Roger",
    "title": "More Bounce to the Ounce (live 1998)",
    "year": 1998,
    "dur": 205,
    "type": "Live performance"
   },
   {
    "id": "tIAZTV_sYtk",
    "artist": "I-F",
    "title": "Space Invaders Are Smoking Grass",
    "dur": 367
   },
   {
    "id": "zz3-ZUG4_18",
    "artist": "Daft Punk",
    "title": "Rollin' & Scratchin' (live, Los Angeles 1997)",
    "dur": 518
   },
   {
    "id": "VubH7FuW6TQ",
    "artist": "Daft Punk",
    "title": "Indo Silver Club",
    "dur": 275
   },
   {
    "id": "mmi60Bd4jSs",
    "artist": "Daft Punk",
    "title": "Da Funk",
    "year": 1997,
    "director": "Spike Jonze",
    "dur": 334
   },
   {
    "id": "K0HSD_i2DvA",
    "artist": "Daft Punk",
    "title": "Around the World",
    "year": 1997,
    "director": "Michel Gondry",
    "dur": 242
   },
   {
    "id": "DBHipNYuAZk",
    "artist": "Daft Punk",
    "title": "Burnin'",
    "year": 1997,
    "director": "Seb Janiak",
    "dur": 225
   },
   {
    "id": "uURB-vo9rZ4",
    "artist": "Daft Punk",
    "title": "Revolution 909",
    "year": 1998,
    "director": "Roman Coppola",
    "dur": 234
   },
   {
    "id": "6TOXw9zQCAc",
    "artist": "Daft Punk",
    "title": "Fresh",
    "year": 1998,
    "dur": 242
   },
   {
    "id": "FGBhQbmPwH8",
    "artist": "Daft Punk",
    "title": "One More Time",
    "year": 2000,
    "director": "Leiji Matsumoto",
    "dur": 321
   },
   {
    "id": "L93-7vRfxNs",
    "artist": "Daft Punk",
    "title": "Aerodynamic",
    "year": 2001,
    "director": "Leiji Matsumoto",
    "dur": 213
   },
   {
    "id": "FxzBvqY5PP0",
    "artist": "Daft Punk",
    "title": "Digital Love",
    "year": 2001,
    "director": "Leiji Matsumoto",
    "dur": 265
   },
   {
    "id": "gAjR4_CbPpQ",
    "artist": "Daft Punk",
    "title": "Harder, Better, Faster, Stronger",
    "year": 2001,
    "director": "Leiji Matsumoto",
    "dur": 223
   },
   {
    "id": "sOS9aOIXPEk",
    "artist": "Daft Punk",
    "title": "Something About Us",
    "year": 2003,
    "director": "Leiji Matsumoto",
    "dur": 228
   },
   {
    "id": "dKJfJMMsqX4",
    "artist": "Daft Punk",
    "title": "Face to Face",
    "year": 2003,
    "director": "Leiji Matsumoto",
    "dur": 238
   },
   {
    "id": "sFZjqVnWBhc",
    "artist": "Daft Punk",
    "title": "Robot Rock",
    "year": 2005,
    "director": "Daft Punk",
    "dur": 197
   },
   {
    "id": "D8K90hX4PrE",
    "artist": "Daft Punk",
    "title": "Technologic",
    "year": 2005,
    "director": "Daft Punk",
    "dur": 176
   },
   {
    "id": "StACmxSQKY8",
    "artist": "Daft Punk",
    "title": "Television Rules the Nation",
    "year": 2005,
    "dur": 193
   },
   {
    "id": "QwRlt1XyOg0",
    "artist": "Daft Punk",
    "title": "The Prime Time of Your Life",
    "year": 2006,
    "director": "Tony Gardner",
    "dur": 245
   },
   {
    "id": "a5uQMwRMHcs",
    "artist": "Daft Punk",
    "title": "Instant Crush (feat. Julian Casablancas)",
    "year": 2013,
    "director": "Warren Fu",
    "dur": 340
   },
   {
    "id": "NF-kLy44Hls",
    "artist": "Daft Punk",
    "title": "Lose Yourself to Dance (feat. Pharrell Williams & Nile Rodgers)",
    "year": 2013,
    "dur": 250
   },
   {
    "id": "ZbbTmR6Xaag",
    "artist": "Daft Punk",
    "title": "Contact",
    "year": 2025,
    "director": "Epic Games & Magnopus",
    "dur": 288
   },
   {
    "id": "GEnx9xS79Lc",
    "artist": "Kraftwerk",
    "title": "The Model",
    "year": 1978,
    "dur": 219
   },
   {
    "id": "QVKs1gIIjyk",
    "artist": "Kraftwerk",
    "title": "Computer Love",
    "year": 1981,
    "dur": 251
   },
   {
    "id": "6ozWOe9WEU8",
    "artist": "Kraftwerk",
    "title": "Pocket Calculator",
    "year": 1981,
    "dur": 232
   },
   {
    "id": "rTe7U92ecX8",
    "artist": "Kraftwerk",
    "title": "Tour de France",
    "year": 1983,
    "dur": 193
   },
   {
    "id": "JNl6-Lt6ETY",
    "artist": "Kraftwerk",
    "title": "Musique Non Stop",
    "year": 1986,
    "director": "Rebecca Allen",
    "dur": 253
   },
   {
    "id": "28f6znYxFfM",
    "artist": "Yellow Magic Orchestra",
    "title": "Technopolis",
    "year": 1979
   },
   {
    "id": "QGRzouEKxWc",
    "artist": "Yellow Magic Orchestra",
    "title": "Technopolis / Rydeen (Yoru no Hit Studio, 1980)",
    "year": 1980,
    "type": "Live performance"
   },
   {
    "id": "tYQfsdZrR28",
    "artist": "Yellow Magic Orchestra",
    "title": "Firecracker (live at NHK Hall, 1980)",
    "year": 1980,
    "dur": 280,
    "type": "Live performance"
   },
   {
    "id": "NhefSjvWF8w",
    "artist": "Yellow Magic Orchestra",
    "title": "Behind the Mask",
    "year": 1979,
    "type": "Visualizer"
   },
   {
    "id": "YkTyQ0kgmzs",
    "artist": "Afrika Bambaataa & The Soulsonic Force",
    "title": "Renegades of Funk",
    "year": 1983,
    "dur": 353
   },
   {
    "id": "cqXLFt3Yfcg",
    "artist": "Afrika Bambaataa & The Soulsonic Force",
    "title": "Unity Part 1 (with James Brown)",
    "year": 1984,
    "dur": 205,
    "type": "Visualizer"
   },
   {
    "id": "2Pjyu6BpJF0",
    "artist": "Egyptian Lover",
    "title": "Freak-A-Holic",
    "year": 1986
   },
   {
    "id": "yfeVYNEFzOY",
    "artist": "Egyptian Lover",
    "title": "Girls",
    "year": 1984,
    "dur": 425,
    "type": "Visualizer"
   },
   {
    "id": "ZoF8ZraJTS4",
    "artist": "Egyptian Lover",
    "title": "Computer Love (Sweet Dreams)",
    "year": 1984,
    "dur": 194,
    "type": "Visualizer"
   },
   {
    "id": "VsBRhM0TCGg",
    "artist": "Egyptian Lover",
    "title": "The Lover",
    "year": 1984,
    "dur": 331,
    "type": "Visualizer"
   },
   {
    "id": "hBRW1Kbu5Q0",
    "artist": "Egyptian Lover",
    "title": "Cyborg",
    "year": 1986,
    "dur": 333,
    "type": "Visualizer"
   },
   {
    "id": "wdbf7-tlDV8",
    "artist": "Drexciya",
    "title": "Bubble Metropolis",
    "year": 1993,
    "dur": 355,
    "type": "Visualizer"
   },
   {
    "id": "3QOjXdie30I",
    "artist": "Drexciya",
    "title": "Positron Island",
    "year": 1993,
    "dur": 246,
    "type": "Visualizer"
   },
   {
    "id": "R9hFNUIiUKg",
    "artist": "Drexciya",
    "title": "Aquabahn",
    "year": 1995,
    "dur": 129,
    "type": "Visualizer"
   },
   {
    "id": "tF9rKnOqWfk",
    "artist": "Drexciya",
    "title": "Andreaen Sand Dunes",
    "year": 1999,
    "dur": 377,
    "type": "Visualizer"
   },
   {
    "id": "BeMs83vo8CE",
    "artist": "Drexciya",
    "title": "Digital Tsunami",
    "year": 2002,
    "dur": 382,
    "type": "Visualizer"
   },
   {
    "id": "mwM7LrMdupc",
    "artist": "Drexciya",
    "title": "Welcome to Drexciya",
    "year": 1992,
    "dur": 135,
    "type": "Visualizer"
   },
   {
    "id": "swKfiRjUuIY",
    "artist": "Drexciya",
    "title": "Take Your Mind",
    "year": 1992,
    "dur": 163,
    "type": "Visualizer"
   },
   {
    "id": "h7CZM77cxow",
    "artist": "Drexciya",
    "title": "You Don't Know",
    "dur": 354,
    "type": "Visualizer"
   },
   {
    "id": "Dv-uZoJO3Kw",
    "artist": "Drexciya",
    "title": "Black Sea (Aqualung Version)",
    "year": 2015,
    "dur": 398,
    "type": "Visualizer"
   },
   {
    "id": "9_hlcb727JI",
    "artist": "Japanese Telecom",
    "title": "Japanese Animation",
    "dur": 211
   },
   {
    "id": "5tznHYcwEKU",
    "artist": "Japanese Telecom",
    "title": "Remote Transmitter",
    "year": 2001,
    "dur": 360,
    "type": "Visualizer"
   },
   {
    "id": "HGVMx_ib2Pw",
    "artist": "Japanese Telecom",
    "title": "Cigarette Lighter",
    "year": 2001,
    "dur": 246,
    "type": "Visualizer"
   },
   {
    "id": "mIJcVBhtdDU",
    "artist": "Japanese Telecom",
    "title": "Japanese Matrix",
    "year": 2001,
    "dur": 15,
    "type": "Visualizer"
   },
   {
    "id": "CSQDOiyACCM",
    "artist": "Japanese Telecom",
    "title": "Kubi",
    "dur": 191,
    "type": "Visualizer"
   },
   {
    "id": "xFuSdO_-Esg",
    "artist": "DJ Stingray",
    "title": "Boiler Room Cologne",
    "dur": 3550,
    "type": "Live set"
   },
   {
    "id": "g4-sacPhr_g",
    "artist": "DJ Stingray",
    "title": "SECTION. presents DJ Stingray 313",
    "year": 2026,
    "dur": 3597,
    "type": "Live set"
   },
   {
    "id": "5F6Mvl6pimk",
    "artist": "DJ Stingray",
    "title": "b2b DJ Mell G, RA Live @ Listen Festival",
    "year": 2025,
    "dur": 3815,
    "type": "Live set"
   },
   {
    "id": "s25JnECb_3Y",
    "artist": "I-F",
    "title": "Boiler Room x Dekmantel DJ set",
    "year": 2017,
    "dur": 3431,
    "type": "Live set"
   },
   {
    "id": "bxCFaKHNOp8",
    "artist": "I-F",
    "title": "Boiler Room x Expedition Festival Rotterdam",
    "year": 2014,
    "dur": 4168,
    "type": "Live set"
   },
   {
    "id": "xlXFHyOpfsQ",
    "artist": "I-F",
    "title": "Secret Desire",
    "type": "Visualizer"
   },
   {
    "id": "3lQ1I0eceBo",
    "artist": "I-F",
    "title": "Playstation No.1 (Instrumental)",
    "type": "Visualizer"
   },
   {
    "id": "2CXq1rsoojo",
    "artist": "Miss Kittin & The Hacker",
    "title": "1982",
    "year": 1997,
    "dur": 188
   },
   {
    "id": "Q38CTU6BlRk",
    "artist": "Miss Kittin & The Hacker",
    "title": "Frank Sinatra",
    "year": 1997,
    "dur": 234
   },
   {
    "id": "qLVhctlfiWk",
    "artist": "Miss Kittin & The Hacker",
    "title": "Stock Exchange",
    "year": 2001,
    "dur": 350,
    "type": "Visualizer"
   },
   {
    "id": "OBvKtcZqk-8",
    "artist": "Miss Kittin & The Hacker",
    "title": "19",
    "year": 2022,
    "director": "Régis Brochier",
    "dur": 237
   },
   {
    "id": "Q008_iKQHvg",
    "artist": "Miss Kittin & The Hacker",
    "title": "Ostbahnhof",
    "year": 2022,
    "dur": 317,
    "type": "Visualizer"
   },
   {
    "id": "tx77D-hrIr4",
    "artist": "Miss Kittin",
    "title": "Maneki Neko",
    "year": 2013,
    "director": "San Charoenchai",
    "dur": 177
   },
   {
    "id": "oko3X25GcFI",
    "artist": "Miss Kittin",
    "title": "Professional Distortion",
    "year": 2008,
    "dur": 237
   },
   {
    "id": "HCRXf_D0y7U",
    "artist": "Miss Kittin",
    "title": "Requiem for a Hit",
    "year": 2004,
    "dur": 312,
    "type": "Visualizer"
   },
   {
    "id": "wd5zVMBVCII",
    "artist": "The Hacker",
    "title": "Fadin' Away",
    "year": 2000,
    "dur": 335,
    "type": "Visualizer"
   },
   {
    "id": "8Jo0p2m0A8A",
    "artist": "The Hacker",
    "title": "Fadin' Away (Dima aka Vitalic Remix)",
    "year": 2000,
    "dur": 336,
    "type": "Visualizer"
   },
   {
    "id": "mMJ3NyyvgHE",
    "artist": "The Hacker",
    "title": "Nothing Lasts",
    "year": 2000,
    "dur": 393,
    "type": "Visualizer"
   },
   {
    "id": "ICpr951WlJc",
    "artist": "The Hacker",
    "title": "We Come Alive (with Rein)",
    "year": 2026,
    "dur": 201,
    "type": "Visualizer"
   },
   {
    "id": "xcdOBLH_AXs",
    "artist": "Model 500",
    "title": "No UFO's (Vocal)",
    "year": 1985,
    "type": "Visualizer"
   },
   {
    "id": "Hs5uqACOY1E",
    "artist": "Model 500",
    "title": "Night Drive (Thru-Babylon)",
    "year": 1985,
    "type": "Visualizer"
   },
   {
    "id": "KBz0sCLdJR4",
    "artist": "Model 500",
    "title": "Time Space Transmat",
    "year": 1985,
    "type": "Visualizer"
   },
   {
    "id": "sFJXda3KjbM",
    "artist": "Model 500",
    "title": "Sound of Stereo",
    "year": 1993,
    "type": "Visualizer"
   },
   {
    "id": "WHnrZz1DH9I",
    "artist": "Model 500",
    "title": "Techno Music (M500 Version)",
    "year": 1993,
    "type": "Visualizer"
   },
   {
    "id": "Y43yVCqhMKU",
    "artist": "Model 500",
    "title": "Neptune",
    "year": 1994,
    "type": "Visualizer"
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
   "logo": "wide",
   "bgImage": "bg/hyper.gif",
   "bgFade": 0.35
  },
  "videos": [
   {
    "id": "h-9UvrLyj3k",
    "artist": "Aphex Twin",
    "title": "Come to Daddy",
    "year": 1997,
    "director": "Chris Cunningham",
    "dur": 351
   },
   {
    "id": "ev3vENli7wQ",
    "artist": "Autechre",
    "title": "Gantz Graf",
    "year": 2002,
    "director": "Alex Rutterford",
    "dur": 235
   },
   {
    "id": "9JE6rUwfckI",
    "artist": "Björk",
    "title": "All Is Full of Love",
    "year": 1999,
    "director": "Chris Cunningham",
    "dur": 256
   },
   {
    "id": "pcHI5d5ZK7w",
    "artist": "Eartheater",
    "title": "Wasp In The Fig",
    "dur": 224
   },
   {
    "id": "m_S0qCeA-pc",
    "artist": "SOPHIE",
    "title": "It's Okay to Cry",
    "year": 2017,
    "dur": 232
   },
   {
    "id": "KNmyFPPGoL4",
    "artist": "FITNESSS",
    "title": "F44/Doubt",
    "dur": 183
   },
   {
    "id": "rtYrwiKISBw",
    "artist": "Ouri",
    "title": "Paris (ft. Oli XL)",
    "dur": 202
   },
   {
    "id": "STP4cCpyScE",
    "artist": "Oklou",
    "title": "Obvious",
    "dur": 166
   },
   {
    "id": "bV-hSgL1R74",
    "artist": "Orbital",
    "title": "Halcyon",
    "dur": 567
   },
   {
    "id": "TbJE-KVZvTA",
    "artist": "Charli xcx",
    "title": "Forever",
    "dur": 242
   },
   {
    "id": "afhy9n3e-uQ",
    "artist": "Tiffany Day",
    "title": "Everything I've Ever Wanted",
    "dur": 316
   },
   {
    "id": "gfGz4MTQ28I",
    "artist": "Arca",
    "title": "Nonbinary",
    "year": 2020,
    "director": "Frederik Heyman",
    "dur": 140
   },
   {
    "id": "td-e4i2BL_Q",
    "artist": "Oneohtrix Point Never",
    "title": "Sticky Drama",
    "year": 2015,
    "director": "Jon Rafman",
    "dur": 347
   },
   {
    "id": "r4sROgbaeOs",
    "artist": "Holly Herndon",
    "title": "Eternal",
    "year": 2019,
    "director": "Mathew Dryhurst",
    "dur": 304
   },
   {
    "id": "GlhV-OKHecI",
    "artist": "Squarepusher",
    "title": "Terminal Slam",
    "year": 2020,
    "director": "Daito Manabe",
    "dur": 278
   },
   {
    "id": "EBAzlNJonO8",
    "artist": "Fever Ray",
    "title": "If I Had a Heart",
    "year": 2009,
    "director": "Andreas Nilsson",
    "dur": 245
   },
   {
    "id": "mWzZnxPAQhs",
    "artist": "The Knife",
    "title": "Silent Shout",
    "year": 2006,
    "director": "Andreas Nilsson",
    "dur": 292
   },
   {
    "id": "nhbGVa0Y60w",
    "artist": "Machine Girl",
    "title": "Psychic Attack",
    "year": 2024,
    "director": "Zev Deans",
    "dur": 267
   },
   {
    "id": "4sk0uDbM5lc",
    "artist": "Jon Hopkins",
    "title": "Emerald Rush",
    "year": 2018,
    "dur": 203
   },
   {
    "id": "hTGJfRPLe08",
    "artist": "Jamie xx",
    "title": "Gosh",
    "year": 2016,
    "director": "Romain Gavras",
    "dur": 323
   },
   {
    "id": "u7K72X4eo_s",
    "artist": "Massive Attack",
    "title": "Teardrop",
    "year": 1998,
    "director": "Walter Stern",
    "dur": 285
   },
   {
    "id": "W25FTlO42VY",
    "artist": "Caterina Barbieri",
    "title": "Modular live set, Boiler Room x Genelec",
    "year": 2018,
    "dur": 2656,
    "type": "Live set"
   },
   {
    "id": "5ntcVE3AQsg",
    "artist": "Floating Points",
    "title": "Silhouettes",
    "year": 2015,
    "dur": 232
   },
   {
    "id": "k3J4d4RbeWc",
    "artist": "Ryoji Ikeda",
    "title": "Data.Matrix (live, Sónar 2010)",
    "year": 2010,
    "dur": 538,
    "type": "Live performance"
   },
   {
    "id": "A7ZxRs45tTg",
    "artist": "Bicep",
    "title": "Glue",
    "year": 2017,
    "dur": 285
   },
   {
    "id": "IGhTIwRhcUk",
    "artist": "Baseck",
    "title": "BASS IN YA FACE",
    "year": 2025,
    "director": "Strangeloop",
    "dur": 218
   },
   {
    "id": "xouLR3XcFWQ",
    "artist": "Bicep & Clark",
    "title": "Viper (feat. Saskia)",
    "year": 2026,
    "dur": 272
   },
   {
    "id": "gWNbcZ4ZHms",
    "artist": "Andy Stott",
    "title": "New Romantic",
    "year": 2016,
    "dur": 339,
    "type": "Visualizer"
   },
   {
    "id": "EkmvXOQtmXk",
    "artist": "Andy Stott",
    "title": "Numb",
    "year": 2012,
    "dur": 390,
    "type": "Visualizer"
   },
   {
    "id": "Y42h12_o7Kk",
    "artist": "Andy Stott",
    "title": "Leaving",
    "year": 2012,
    "dur": 223,
    "type": "Visualizer"
   },
   {
    "id": "26J3HSWZXkQ",
    "artist": "Andy Stott",
    "title": "Hatch The Plan",
    "year": 2012,
    "dur": 520,
    "type": "Visualizer"
   },
   {
    "id": "5ZT3gTu4Sjw",
    "artist": "Aphex Twin",
    "title": "Windowlicker (Director's Version)",
    "year": 1999,
    "director": "Chris Cunningham"
   },
   {
    "id": "V7qEG56zxdo",
    "artist": "Aphex Twin",
    "title": "Korg Funk 5",
    "year": 2025,
    "director": "Nadia Lee Cohen",
    "dur": 230
   },
   {
    "id": "ibKOKHkd0jw",
    "artist": "Skream",
    "title": "Floral",
    "year": 2022,
    "dur": 297,
    "type": "Visualizer"
   },
   {
    "id": "6ro1aHvhGec",
    "artist": "Aphex Twin",
    "title": "Vordhosbn",
    "year": 2001,
    "dur": 291,
    "type": "Visualizer"
   },
   {
    "id": "A-Pkx37kYf4",
    "artist": "Aphex Twin",
    "title": "Nannou",
    "year": 1999,
    "director": "Laurent Briet",
    "dur": 253
   },
   {
    "id": "h614MVKd278",
    "artist": "Blackhaine",
    "title": "Saddleworth",
    "dur": 295
   },
   {
    "id": "yXnwXxhIVT8",
    "artist": "Iceboy Violet",
    "title": "Even The Pigeons Look Like Opps",
    "dur": 155
   },
   {
    "id": "9O4vG1hDx9c",
    "artist": "Iceboy Violet",
    "title": "Wounded Coogi",
    "year": 2023,
    "director": "Zane Crowther",
    "dur": 180
   },
   {
    "id": "d8T5dMi4qr8",
    "artist": "Eartheater",
    "title": "Crushing",
    "year": 2023
   },
   {
    "id": "_IpR57fwW44",
    "artist": "Eartheater",
    "title": "Volcano",
    "year": 2020,
    "director": "Rick Farin & Claire Cochran"
   },
   {
    "id": "Q3ONfnUoZl0",
    "artist": "Eartheater",
    "title": "Below the Clavicle",
    "year": 2024
   },
   {
    "id": "wMGyY6ufADE",
    "artist": "Eartheater",
    "title": "Scripture",
    "year": 2021
   },
   {
    "id": "16jqD-SZ-B0",
    "artist": "Eartheater",
    "title": "Faith Consuming Hope",
    "year": 2020
   },
   {
    "id": "hP9imbh4SoE",
    "artist": "Eartheater",
    "title": "Curtains",
    "year": 2018
   },
   {
    "id": "cAi9tHXGRak",
    "artist": "Eartheater",
    "title": "Mitosis",
    "year": 2021,
    "type": "Visualizer"
   },
   {
    "id": "u4KxEma_NDQ",
    "artist": "Eartheater",
    "title": "Pure Smile Snake Venom",
    "year": 2023
   },
   {
    "id": "Z1qOadiBk-U",
    "artist": "Eartheater",
    "title": "Clean Break",
    "year": 2023,
    "type": "Visualizer"
   },
   {
    "id": "WM4HA-VysZ4",
    "artist": "Eartheater",
    "title": "Sugarcane Switch",
    "year": 2023,
    "type": "Visualizer"
   },
   {
    "id": "o84Mggq6RuM",
    "artist": "Eartheater",
    "title": "Peripheral",
    "year": 2018,
    "director": "Eartheater"
   },
   {
    "id": "JOY95uuX8HU",
    "artist": "Eartheater",
    "title": "Inhale Baby (feat. Odwalla1221)",
    "year": 2018,
    "type": "Visualizer"
   },
   {
    "id": "Gwv0liUD8c4",
    "artist": "Eartheater",
    "title": "Crown Jewel",
    "year": 2026,
    "director": "Justin Conte"
   },
   {
    "id": "L2oTh2bUc_k",
    "artist": "Eartheater",
    "title": "Face in the Moon",
    "year": 2023,
    "type": "Visualizer"
   },
   {
    "id": "NIlHsiGkAY4",
    "artist": "Eartheater",
    "title": "Supersoaker",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "-icgM6KsDkA",
    "artist": "Eartheater",
    "title": "Solid Liquid Gas",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "IuVeQv6Z2H0",
    "artist": "Eartheater",
    "title": "High Tide",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "bp5xmAsuXnA",
    "artist": "Eartheater",
    "title": "Preservation",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "bdNueA8TbzE",
    "artist": "Eartheater",
    "title": "Peripheral (album version)",
    "year": 2018,
    "type": "Visualizer"
   },
   {
    "id": "a9dbM2zx2wM",
    "artist": "Björk",
    "title": "Army of Me",
    "year": 1995,
    "director": "Michel Gondry"
   },
   {
    "id": "-TS6tWNG6bA",
    "artist": "Björk",
    "title": "Human Behaviour",
    "year": 1993,
    "director": "Michel Gondry"
   },
   {
    "id": "nL7hsvPPQzE",
    "artist": "Björk",
    "title": "Venus as a Boy",
    "year": 1993,
    "director": "Sophie Muller"
   },
   {
    "id": "mQnEpd5xc4o",
    "artist": "Björk",
    "title": "Pagan Poetry",
    "year": 2001,
    "director": "Nick Knight"
   },
   {
    "id": "MjRNFaNUfr4",
    "artist": "Björk",
    "title": "Triumph of a Heart",
    "year": 2005,
    "director": "Spike Jonze"
   },
   {
    "id": "yHMlpQoOWX0",
    "artist": "Björk",
    "title": "Nature Is Ancient",
    "year": 2002,
    "director": "Lynn Fox"
   },
   {
    "id": "VtVxwro56Ow",
    "artist": "Björk",
    "title": "It's Oh So Quiet",
    "year": 1995,
    "director": "Spike Jonze"
   },
   {
    "id": "JNJv-Ebi67I",
    "artist": "Björk",
    "title": "Bachelorette",
    "year": 1997,
    "director": "Michel Gondry"
   },
   {
    "id": "IgmFmxnKTFc",
    "artist": "Björk",
    "title": "Big Time Sensuality (The Fluke Minimix)",
    "year": 1993,
    "director": "Stéphane Sednaoui"
   },
   {
    "id": "jdqe9XJrA5g",
    "artist": "Björk",
    "title": "Possibly Maybe",
    "year": 1996,
    "director": "Stéphane Sednaoui"
   },
   {
    "id": "qlv3ZzFd_xg",
    "artist": "Björk",
    "title": "Hunter",
    "year": 1998,
    "director": "Paul White"
   },
   {
    "id": "AGjGh74n_9U",
    "artist": "Björk",
    "title": "Isobel",
    "year": 1995,
    "director": "Michel Gondry"
   },
   {
    "id": "9ep57VrDPOo",
    "artist": "Björk",
    "title": "Play Dead",
    "year": 1993,
    "director": "Danny Cannon"
   },
   {
    "id": "EpLL4AiojFI",
    "artist": "Björk",
    "title": "Hidden Place",
    "year": 2001,
    "director": "Inez van Lamsweerde & Vinoodh Matadin"
   },
   {
    "id": "4P5xSntVWQE",
    "artist": "Björk",
    "title": "Declare Independence",
    "year": 2007,
    "director": "Michel Gondry"
   },
   {
    "id": "MSV3ujF5uuc",
    "artist": "Björk",
    "title": "Crystalline",
    "year": 2011,
    "director": "Michel Gondry"
   },
   {
    "id": "5Onwb4-mEpQ",
    "artist": "Björk",
    "title": "Wanderlust",
    "year": 2008,
    "director": "Encyclopedia Pictura"
   },
   {
    "id": "w5tV-mNNUxY",
    "artist": "Björk",
    "title": "Stonemilker",
    "year": 2015,
    "director": "Andrew Thomas Huang"
   },
   {
    "id": "6VrqR_GfvzE",
    "artist": "Björk",
    "title": "Arisen My Senses",
    "year": 2017,
    "director": "Jesse Kanda"
   },
   {
    "id": "paT-4nW3h7s",
    "artist": "Caterina Barbieri",
    "title": "Broken Melody",
    "year": 2022
   },
   {
    "id": "km6DIApaX-4",
    "artist": "Caterina Barbieri",
    "title": "At Your Gamut",
    "year": 2022,
    "type": "Visualizer"
   },
   {
    "id": "2_OC6hh6Tqs",
    "artist": "Caterina Barbieri",
    "title": "Swirls of You",
    "year": 2023,
    "type": "Visualizer"
   },
   {
    "id": "r3uxTe7K1rg",
    "artist": "Caterina Barbieri",
    "title": "Perennial Fantas",
    "year": 2023,
    "type": "Visualizer"
   },
   {
    "id": "dPLZ3y74pTg",
    "artist": "Caterina Barbieri",
    "title": "Alphabet of Light",
    "year": 2023,
    "type": "Visualizer"
   },
   {
    "id": "jy8Y_wE67zU",
    "artist": "Caterina Barbieri",
    "title": "Life at Altitude",
    "year": 2022,
    "type": "Visualizer"
   },
   {
    "id": "ek7xKCbehDk",
    "artist": "Caterina Barbieri",
    "title": "Memory Leak",
    "year": 2023,
    "type": "Visualizer"
   },
   {
    "id": "dGfYTu8ltXE",
    "artist": "Caterina Barbieri",
    "title": "Impatience, Magma (with Bendik Giske)",
    "year": 2026,
    "type": "Visualizer"
   },
   {
    "id": "9VkoC78lRns",
    "artist": "Caterina Barbieri",
    "title": "Alignment, Orbits (with Bendik Giske)",
    "year": 2026,
    "type": "Visualizer"
   },
   {
    "id": "TGHCk_tzPJw",
    "artist": "Caterina Barbieri",
    "title": "Math of You",
    "year": 2023,
    "type": "Visualizer"
   },
   {
    "id": "VCsl3PuCmG4",
    "artist": "Caterina Barbieri",
    "title": "Fantas",
    "year": 2019
   },
   {
    "id": "I5w69tUeZYI",
    "artist": "Caterina Barbieri",
    "title": "Terminal Clock",
    "year": 2022,
    "type": "Visualizer"
   },
   {
    "id": "Zezlrfy2N1M",
    "artist": "Caterina Barbieri",
    "title": "Knot of Spirit (with Lyra Pramuk)",
    "year": 2021,
    "type": "Visualizer"
   },
   {
    "id": "BjqPrKeAMD0",
    "artist": "Caterina Barbieri",
    "title": "The Landscape Listens",
    "year": 2022,
    "type": "Visualizer"
   },
   {
    "id": "D6u5ysozMLo",
    "artist": "Caterina Barbieri",
    "title": "Fantas Variation for Voices",
    "year": 2021,
    "type": "Visualizer"
   },
   {
    "id": "Bb6pcFO_tvc",
    "artist": "Caterina Barbieri",
    "title": "Pinnacles of You",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "I_3mCDJ_iWc",
    "artist": "Holly Herndon",
    "title": "Home",
    "year": 2014
   },
   {
    "id": "nHujh3yA3BE",
    "artist": "Holly Herndon",
    "title": "Chorus",
    "year": 2014,
    "director": "Akihiko Taniguchi"
   },
   {
    "id": "sc9OjL6Mjqo",
    "artist": "Holly Herndon",
    "title": "Godmother (with Jlin, feat. Spawn)",
    "year": 2018
   },
   {
    "id": "rvNqNgHAEys",
    "artist": "Holly Herndon",
    "title": "Frontier",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "QM_nsa7kmjk",
    "artist": "Holly Herndon",
    "title": "Unequal",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "TGfWlCmDw1A",
    "artist": "Holly Herndon",
    "title": "Interference",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "dA4tU93PRKE",
    "artist": "Holly Herndon",
    "title": "New Ways To Love",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "TD7isODYgpU",
    "artist": "Holly Herndon",
    "title": "Lonely At The Top",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "dF7NapXb8yM",
    "artist": "Holly Herndon",
    "title": "An Exit",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "etQ1Bheuv0k",
    "artist": "Holly Herndon",
    "title": "DAO",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "jzvGbIJJ1sg",
    "artist": "Holly Herndon",
    "title": "Movement",
    "year": 2012,
    "type": "Visualizer"
   },
   {
    "id": "GpLtjjKjZWg",
    "artist": "Holly Herndon",
    "title": "Jolene (feat. Holly+)",
    "year": 2022,
    "type": "Visualizer"
   },
   {
    "id": "8cHddLEL3sY",
    "artist": "Holly Herndon",
    "title": "Fear, Uncertainty, Doubt",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "kgxzbleRg2g",
    "artist": "Holly Herndon",
    "title": "Alienation",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "M53ZKU6iPE8",
    "artist": "Holly Herndon",
    "title": "Extreme Love",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "p5KJ3jQGOho",
    "artist": "Holly Herndon",
    "title": "SWIM",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "Sjl94xTWo6A",
    "artist": "Holly Herndon",
    "title": "Crawler",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "ZFe0Bcngp64",
    "artist": "Holly Herndon",
    "title": "Birth",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "UBJ9mm7sYQI",
    "artist": "Holly Herndon",
    "title": "Fade",
    "year": 2012,
    "type": "Visualizer"
   },
   {
    "id": "6NLEp6awMQQ",
    "artist": "Jamie xx",
    "title": "KILL DEM",
    "year": 2022
   },
   {
    "id": "EmvUY_RgsG0",
    "artist": "Jamie xx",
    "title": "Waited All Night (feat. Romy & Oliver Sim)",
    "year": 2024,
    "director": "Connor Campbell"
   },
   {
    "id": "DtHpJLKpWrg",
    "artist": "Jamie xx",
    "title": "LET'S DO IT AGAIN",
    "year": 2022,
    "type": "Visualizer"
   },
   {
    "id": "wk28cgCG3Ho",
    "artist": "Jamie xx",
    "title": "All Under One Roof Raving",
    "year": 2014,
    "type": "Visualizer"
   },
   {
    "id": "rcaf9pBdhrw",
    "artist": "Jamie xx",
    "title": "Idontknow",
    "year": 2020,
    "type": "Visualizer"
   },
   {
    "id": "xeKSdJqFM6o",
    "artist": "Jamie xx",
    "title": "Baddy On The Floor (feat. Honey Dijon)",
    "year": 2024,
    "director": "CC Studios"
   },
   {
    "id": "rx2Eg3tDtGs",
    "artist": "Jamie xx",
    "title": "Hold Tight",
    "year": 2017,
    "type": "Visualizer"
   },
   {
    "id": "IkUKFdacHvo",
    "artist": "Jamie xx",
    "title": "I Know There's Gonna Be (Good Times) (feat. Young Thug & Popcaan)",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "yhXTwIH0e4U",
    "artist": "Jamie xx",
    "title": "Loud Places (feat. Romy)",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "9xO_sZsrf7s",
    "artist": "Jamie xx",
    "title": "Sleep Sound",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "6rMTLK2xutM",
    "artist": "Jamie xx",
    "title": "Girl",
    "year": 2014,
    "type": "Visualizer"
   },
   {
    "id": "ayfGcnqGShg",
    "artist": "Jamie xx",
    "title": "Still Summer",
    "year": 2024,
    "type": "Visualizer"
   },
   {
    "id": "onUx_GApX-o",
    "artist": "Jamie xx",
    "title": "Treat Each Other Right",
    "year": 2024,
    "type": "Visualizer"
   },
   {
    "id": "27VkGzrtHio",
    "artist": "Jamie xx",
    "title": "Dafodil (feat. Kelsey Lu, John Glacier & Panda Bear)",
    "year": 2024,
    "type": "Visualizer"
   },
   {
    "id": "tsL_4xLJ7so",
    "artist": "Jamie xx",
    "title": "Life (feat. Robyn)",
    "year": 2024,
    "type": "Visualizer"
   },
   {
    "id": "hHbQwZ4NnaE",
    "artist": "Jamie xx",
    "title": "Breather",
    "year": 2024,
    "type": "Visualizer"
   },
   {
    "id": "vvQhVfBXmM0",
    "artist": "Jamie xx",
    "title": "F.U. (feat. Erykah Badu)",
    "year": 2024,
    "type": "Visualizer"
   },
   {
    "id": "NpiZompj1Hk",
    "artist": "Jamie xx",
    "title": "Far Nearer",
    "year": 2011,
    "type": "Visualizer"
   },
   {
    "id": "Fc1ypKkPbmk",
    "artist": "Jamie xx",
    "title": "Stranger in a Room (feat. Oliver Sim)",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "iCdJAYup7xg",
    "artist": "Iceboy Violet",
    "title": "VANITY (with Jennifer Walton)",
    "year": 2021,
    "director": "Laila Majid"
   },
   {
    "id": "bdWZNgAywWI",
    "artist": "Iceboy Violet",
    "title": "Fragmentary (Eraser) (with Nueen)",
    "year": 2024,
    "director": "Mimi Bow"
   },
   {
    "id": "5hCJeKv99U0",
    "artist": "Iceboy Violet",
    "title": "Black Gold (with Florence Sinclair)",
    "year": 2023,
    "director": "Rawtape"
   },
   {
    "id": "VaoqKXBf54s",
    "artist": "Iceboy Violet",
    "title": "Pixel Petals (with Nueen)",
    "year": 2024,
    "director": "Filipe Baptista"
   },
   {
    "id": "q26RE7TCZBY",
    "artist": "Iceboy Violet",
    "title": "Closer (with Nueen)",
    "year": 2024
   },
   {
    "id": "_Z4w0Tr6EwM",
    "artist": "Iceboy Violet",
    "title": "Lillith (feat. Blackhaine & Daemon)",
    "year": 2022,
    "type": "Visualizer"
   },
   {
    "id": "3F3Xh7unX3I",
    "artist": "Iceboy Violet",
    "title": "Are U Connected",
    "year": 2022,
    "type": "Visualizer"
   },
   {
    "id": "R9PhFmHbaF4",
    "artist": "Iceboy Violet",
    "title": "Emley lights us moor (with aya)",
    "year": 2021,
    "type": "Visualizer"
   },
   {
    "id": "M28ytN6An9k",
    "artist": "Iceboy Violet",
    "title": "Sweet (I'm Free) (with Rainy Miller, Space Afrika & RenzNiro)",
    "year": 2023,
    "type": "Visualizer"
   },
   {
    "id": "m1ce20_tHfU",
    "artist": "Iceboy Violet",
    "title": "AIOA (with Older Brother) (Metrist Retrace)",
    "year": 2024,
    "type": "Visualizer"
   },
   {
    "id": "b-YvuvTeIno",
    "artist": "Iceboy Violet",
    "title": "Heartbreak of a Broken Stitch (with Nueen & Harriet Morley)",
    "year": 2024,
    "type": "Visualizer"
   },
   {
    "id": "6aYbioMSr6A",
    "artist": "Blackhaine",
    "title": "Consumer",
    "year": 2026,
    "director": "Elena Isolini"
   },
   {
    "id": "KFv_l4DPM_k",
    "artist": "Blackhaine",
    "title": "The Wind",
    "year": 2026
   },
   {
    "id": "cqLYfwDKYZ0",
    "artist": "Blackhaine",
    "title": "B£E (with Space Afrika)",
    "year": 2021
   },
   {
    "id": "PoCVMNdZQwQ",
    "artist": "Blackhaine",
    "title": "Womb",
    "year": 2020,
    "type": "Live performance"
   },
   {
    "id": "MYzii4efE3M",
    "artist": "Blackhaine",
    "title": "I'm Only Here",
    "year": 2020,
    "type": "Live performance"
   },
   {
    "id": "iqX1I8ql0XA",
    "artist": "Blackhaine",
    "title": "Be Right Now / We Walk Away",
    "year": 2024
   },
   {
    "id": "t2Cr-IkaMrI",
    "artist": "Blackhaine",
    "title": "Stained Materials",
    "year": 2022,
    "type": "Visualizer"
   },
   {
    "id": "baCHLa7KRSA",
    "artist": "Blackhaine",
    "title": "Saints in the Wethouse",
    "year": 2026,
    "type": "Visualizer"
   },
   {
    "id": "It49zaNhinU",
    "artist": "Blackhaine",
    "title": "Black Lights on the M6",
    "year": 2020,
    "type": "Visualizer"
   },
   {
    "id": "qmh6f7mm2Gk",
    "artist": "Blackhaine",
    "title": "Pavements",
    "year": 2022,
    "type": "Visualizer"
   },
   {
    "id": "P8QKFkJGYt0",
    "artist": "Blackhaine",
    "title": "Death in June",
    "year": 2020,
    "type": "Visualizer"
   },
   {
    "id": "HAGwejZ8olY",
    "artist": "Blackhaine",
    "title": "The Fall (feat. Iceboy Violet)",
    "year": 2020,
    "type": "Visualizer"
   },
   {
    "id": "2vala-FjSLk",
    "artist": "Blackhaine",
    "title": "Throat",
    "year": 2021
   },
   {
    "id": "qmlJveN9IkI",
    "artist": "Oneohtrix Point Never",
    "title": "Boring Angel",
    "year": 2013
   },
   {
    "id": "1UztCDH2xuQ",
    "artist": "Oneohtrix Point Never",
    "title": "Animals (Director's Cut)",
    "year": 2016
   },
   {
    "id": "uvDzaQOSZ3E",
    "artist": "Oneohtrix Point Never",
    "title": "Problem Areas",
    "year": 2013,
    "director": "Takeshi Murata"
   },
   {
    "id": "qMQJF-7Y2h0",
    "artist": "Oneohtrix Point Never",
    "title": "Black Snow",
    "year": 2018,
    "director": "Daniel Lopatin"
   },
   {
    "id": "iTjn1d-d2II",
    "artist": "Oneohtrix Point Never",
    "title": "MYRIAD",
    "year": 2018
   },
   {
    "id": "LVO8fbXmPlc",
    "artist": "Oneohtrix Point Never",
    "title": "g.o.d. flame",
    "year": 2015
   },
   {
    "id": "6iKPkxfljBY",
    "artist": "Oneohtrix Point Never",
    "title": "Lost But Never Alone",
    "year": 2020
   },
   {
    "id": "ePd98MUEFJ0",
    "artist": "Oneohtrix Point Never",
    "title": "I Bite Through It",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "w5azY0dH67U",
    "artist": "Oneohtrix Point Never",
    "title": "Long Road Home",
    "year": 2020
   },
   {
    "id": "gSg1Jir1leI",
    "artist": "Oneohtrix Point Never",
    "title": "Cherry Blue",
    "year": 2025,
    "type": "Visualizer"
   },
   {
    "id": "dQpLiqke4Is",
    "artist": "Oneohtrix Point Never",
    "title": "Nil Admirari",
    "year": 2010,
    "type": "Visualizer"
   },
   {
    "id": "Ctk3n1V4VP0",
    "artist": "Oneohtrix Point Never",
    "title": "Returnal",
    "year": 2010,
    "type": "Visualizer"
   },
   {
    "id": "w1X5r5hkSdk",
    "artist": "Oneohtrix Point Never",
    "title": "Andro",
    "year": 2011,
    "type": "Visualizer"
   },
   {
    "id": "c5u7IYJBdc0",
    "artist": "Oneohtrix Point Never",
    "title": "Chrome Country (KCRW Session)",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "TzZ6-OqjoIg",
    "artist": "Oneohtrix Point Never",
    "title": "The Pure and the Damned (feat. Iggy Pop)",
    "year": 2017,
    "director": "Safdie Brothers"
   },
   {
    "id": "SLfWKghJTWs",
    "artist": "Oneohtrix Point Never",
    "title": "Measuring Ruins",
    "year": 2025,
    "type": "Visualizer"
   },
   {
    "id": "XVvxdy67pos",
    "artist": "Oneohtrix Point Never",
    "title": "D.I.S.",
    "year": 2025,
    "type": "Visualizer"
   },
   {
    "id": "QC9WT_BdJfo",
    "artist": "Oneohtrix Point Never",
    "title": "Still Life (Excerpt)",
    "year": 2013,
    "director": "Nate Boyce"
   },
   {
    "id": "zVX7lYDCbaQ",
    "artist": "Oneohtrix Point Never",
    "title": "Mutant Standard",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "-dRHPGyF614",
    "artist": "Autechre",
    "title": "Montreal",
    "year": 1994,
    "type": "Visualizer"
   },
   {
    "id": "dmslZ4ZB13E",
    "artist": "Autechre",
    "title": "Eutow",
    "year": 1995,
    "type": "Visualizer"
   },
   {
    "id": "ViwZRYk9P7M",
    "artist": "Autechre",
    "title": "Dael",
    "year": 1995,
    "type": "Visualizer"
   },
   {
    "id": "G_jyeolji_8",
    "artist": "Autechre",
    "title": "Rae",
    "year": 1998,
    "type": "Visualizer"
   },
   {
    "id": "NXhhDQ2hm9Y",
    "artist": "Autechre",
    "title": "AE_LIVE_ZAGREB_061116",
    "year": 2016,
    "type": "Live set"
   },
   {
    "id": "c5PVSafTLXE",
    "artist": "Autechre",
    "title": "Second Bad Vilbel",
    "year": 1995,
    "director": "Chris Cunningham"
   },
   {
    "id": "cLzwNmfYOaU",
    "artist": "Autechre",
    "title": "Basscadet",
    "year": 1993,
    "type": "Visualizer"
   },
   {
    "id": "FTVf5BC4LV8",
    "artist": "Autechre",
    "title": "Cichli",
    "year": 1997,
    "type": "Visualizer"
   },
   {
    "id": "dnZAedxwVlQ",
    "artist": "Autechre",
    "title": "Altibzz",
    "year": 2008,
    "type": "Visualizer"
   },
   {
    "id": "mdhtm6qjmhU",
    "artist": "Autechre",
    "title": "Flutter",
    "year": 1994,
    "type": "Visualizer"
   },
   {
    "id": "0zXKcOVB-1w",
    "artist": "Autechre",
    "title": "Acroyear2",
    "year": 1998,
    "type": "Visualizer"
   },
   {
    "id": "UJ76iblZcZ8",
    "artist": "Autechre",
    "title": "Teartear",
    "year": 1994,
    "type": "Visualizer"
   },
   {
    "id": "0nijTPtDfDs",
    "artist": "Autechre",
    "title": "Yulquen",
    "year": 1994,
    "type": "Visualizer"
   },
   {
    "id": "2JxhPX_xFhA",
    "artist": "Autechre",
    "title": "y7",
    "year": 2010,
    "type": "Visualizer"
   },
   {
    "id": "MWCSw_cNxKc",
    "artist": "Squarepusher",
    "title": "Come On My Selector",
    "year": 1997,
    "director": "Chris Cunningham"
   },
   {
    "id": "Ou609cWSFHM",
    "artist": "Squarepusher",
    "title": "Iambic 9 Poetry",
    "year": 2004,
    "type": "Visualizer"
   },
   {
    "id": "s0AOTdzyiLg",
    "artist": "Squarepusher",
    "title": "Beep Street",
    "year": 1997,
    "type": "Visualizer"
   },
   {
    "id": "9XaB_LmlqL0",
    "artist": "Squarepusher",
    "title": "Tommib",
    "year": 2001,
    "type": "Visualizer"
   },
   {
    "id": "cAvdRtOdRcM",
    "artist": "Squarepusher",
    "title": "K2 Central",
    "year": 2026
   },
   {
    "id": "Mp0JLqc8oTQ",
    "artist": "Squarepusher",
    "title": "Theme From Ernest Borgnine",
    "year": 1996,
    "type": "Visualizer"
   },
   {
    "id": "wiycAAoaK2k",
    "artist": "Squarepusher",
    "title": "Squarepusher Theme",
    "year": 1996,
    "type": "Visualizer"
   },
   {
    "id": "v8PvoUkcjE4",
    "artist": "Squarepusher",
    "title": "My Red Hot Car (Girl)",
    "year": 2001,
    "type": "Visualizer"
   },
   {
    "id": "I3t1QjTM8tk",
    "artist": "Squarepusher",
    "title": "Rustic Raver",
    "year": 1997,
    "type": "Visualizer"
   },
   {
    "id": "RPN9H1xsOhs",
    "artist": "Squarepusher",
    "title": "Nervelevers",
    "year": 2020,
    "type": "Visualizer"
   },
   {
    "id": "jRVkh7gpY1E",
    "artist": "Squarepusher",
    "title": "Vortrack",
    "year": 2020,
    "type": "Visualizer"
   },
   {
    "id": "Zqy_AtKKRC8",
    "artist": "Squarepusher",
    "title": "Stor Eiglass",
    "year": 2015,
    "type": "Visualizer"
   },
   {
    "id": "I3e1YCLV9bA",
    "artist": "Squarepusher",
    "title": "Hello Meow (live at KOKO, London)",
    "year": 2006,
    "type": "Live performance"
   },
   {
    "id": "sjybzwxORz0",
    "artist": "Squarepusher",
    "title": "Dark Steering",
    "year": 2012
   },
   {
    "id": "XyUSykPVlYc",
    "artist": "Squarepusher",
    "title": "303 Scopem Hard (live at Hackney Empire, 2012)",
    "year": 2012,
    "director": "The Film Atelier",
    "type": "Live performance"
   },
   {
    "id": "e_Ue_P7vcRE",
    "artist": "Aphex Twin",
    "title": "Blackbox Life Recorder 21f",
    "year": 2023
   },
   {
    "id": "38RMZ9H7Cg8",
    "artist": "Aphex Twin",
    "title": "On",
    "year": 1993,
    "director": "Jarvis Cocker"
   },
   {
    "id": "SqayDnQ2wmw",
    "artist": "Aphex Twin",
    "title": "T69 Collapse",
    "year": 2018,
    "director": "Weirdcore"
   },
   {
    "id": "KFeUBOJgaLU",
    "artist": "Aphex Twin",
    "title": "Ventolin",
    "year": 1995,
    "director": "Steven Doughton & Gavin Wilson"
   },
   {
    "id": "9_-99eBBhFc",
    "artist": "Aphex Twin",
    "title": "Donkey Rhubarb",
    "year": 1995
   },
   {
    "id": "RUAJ8KLGqis",
    "artist": "Aphex Twin",
    "title": "minipops 67 [120.2][source field mix]",
    "year": 2014,
    "type": "Visualizer"
   },
   {
    "id": "sWcLccMuCA8",
    "artist": "Aphex Twin",
    "title": "Xtal",
    "year": 1992,
    "type": "Visualizer"
   },
   {
    "id": "OtAweb0IV14",
    "artist": "Aphex Twin",
    "title": "Pulsewidth",
    "year": 1992,
    "type": "Visualizer"
   },
   {
    "id": "uxTdTaNIUxo",
    "artist": "Aphex Twin",
    "title": "Avril 14th",
    "year": 2001,
    "type": "Visualizer"
   },
   {
    "id": "-yNHlKAzyVA",
    "artist": "Aphex Twin",
    "title": "Flim",
    "year": 1997,
    "type": "Visualizer"
   },
   {
    "id": "6yy-Es6rp3U",
    "artist": "Aphex Twin",
    "title": "Girl/Boy Song",
    "year": 1996,
    "type": "Visualizer"
   },
   {
    "id": "UoNlG9g1E2E",
    "artist": "Aphex Twin",
    "title": "#3",
    "year": 1994,
    "type": "Visualizer"
   },
   {
    "id": "BoIr6gBMzw8",
    "artist": "Aphex Twin",
    "title": "Ageispolis",
    "year": 1992
   },
   {
    "id": "ulj5UJ5GHvE",
    "artist": "Aphex Twin",
    "title": "Alberto Balsalm",
    "year": 1995,
    "type": "Visualizer"
   },
   {
    "id": "Xxk-ryO6J2I",
    "artist": "Aphex Twin",
    "title": "Heliosphan",
    "year": 1992,
    "type": "Visualizer"
   },
   {
    "id": "FwaxQho_65g",
    "artist": "Alessandro Cortini",
    "title": "Verde",
    "year": 2021
   },
   {
    "id": "H74JhRzCPC4",
    "artist": "Alessandro Cortini",
    "title": "Lo Specchio",
    "year": 2021
   },
   {
    "id": "wK_o5MMkK7k",
    "artist": "Alessandro Cortini",
    "title": "Batticuore",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "U4QCSjUJiYE",
    "artist": "Alessandro Cortini",
    "title": "Chiaroscuro",
    "year": 2021,
    "type": "Visualizer"
   },
   {
    "id": "bU3hss6UDME",
    "artist": "Alessandro Cortini",
    "title": "Corri",
    "year": 2021,
    "type": "Visualizer"
   },
   {
    "id": "bqoRBIKJc2g",
    "artist": "Oklou",
    "title": "family and friends",
    "year": 2024
   },
   {
    "id": "haEH7C1lpNI",
    "artist": "Oklou",
    "title": "harvest sky (ft. underscores)",
    "year": 2024,
    "type": "Visualizer"
   },
   {
    "id": "qs9b2qhsSvc",
    "artist": "Oklou",
    "title": "galore",
    "year": 2020
   },
   {
    "id": "PwXOgzmTbVU",
    "artist": "Arca",
    "title": "Desafío",
    "year": 2017,
    "director": "Jesse Kanda"
   },
   {
    "id": "0WKWZ9y-dvU",
    "artist": "Arca",
    "title": "Reverie",
    "year": 2017,
    "director": "Jesse Kanda"
   },
   {
    "id": "AZKPd3k6O6A",
    "artist": "Arca",
    "title": "Mequetrefe",
    "year": 2020,
    "director": "Carlos Sáez, Arca, Kynan Puru Watt"
   },
   {
    "id": "RDzyyTHLQfo",
    "artist": "Arca",
    "title": "KLK (feat. Rosalía)",
    "year": 2020,
    "type": "Visualizer"
   },
   {
    "id": "7iedUG5Kpis",
    "artist": "Floating Points",
    "title": "Del Oro",
    "year": 2024
   },
   {
    "id": "WezWspsKgpM",
    "artist": "Floating Points",
    "title": "Anasickmodular",
    "year": 2019,
    "director": "Hamill Industries"
   },
   {
    "id": "JFd7t7rFbCY",
    "artist": "Floating Points",
    "title": "Problems",
    "year": 2022
   },
   {
    "id": "MWLpR6Fsc6Q",
    "artist": "Floating Points",
    "title": "Birth4000",
    "year": 2023,
    "type": "Visualizer"
   },
   {
    "id": "CSEKLX6OUFI",
    "artist": "Floating Points",
    "title": "Last Bloom",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "c8TB_7tDMKQ",
    "artist": "Baseck",
    "title": "TIME TO PARTY",
    "year": 2022,
    "director": "Derek Holguin (Lucid Interval)"
   },
   {
    "id": "i347xRkq62k",
    "artist": "Aura T-09 & Baseck",
    "title": "West Coast (Pt. 1)",
    "year": 2022,
    "director": "Recsoverto & Julien Marmar"
   },
   {
    "id": "EDg52ePLVHE",
    "artist": "Baseck",
    "title": "145",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "mVcosr0RSV8",
    "artist": "Baseck",
    "title": "L.I.F.E.",
    "year": 2019,
    "type": "Visualizer"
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
   "logo": "bubble",
   "bgImage": "bg/paracetamol.gif",
   "bgTile": 320,
   "bgFade": 0.45
  },
  "videos": [
   {
    "id": "A2zKARkpDW4",
    "artist": "Boards of Canada",
    "title": "Dayvan Cowboy",
    "year": 2006,
    "dur": 276
   },
   {
    "id": "z9tECKZ60zk",
    "artist": "Ryuichi Sakamoto",
    "title": "Merry Christmas Mr. Lawrence (Playing the Piano 2022)",
    "year": 2022,
    "dur": 353,
    "type": "Live performance"
   },
   {
    "id": "NSzjzjT6WV4",
    "artist": "Arvo Pärt",
    "title": "Spiegel im Spiegel (Max Ruisi & Siwan Rhys)",
    "year": 2026,
    "director": "Jessie Rodger",
    "dur": 639,
    "type": "Live performance"
   },
   {
    "id": "OlaTeXX3uH8",
    "artist": "Brian Eno",
    "title": "An Ending (Ascent)",
    "year": 2019,
    "dur": 261
   },
   {
    "id": "ViHikTJ5niI",
    "artist": "Laraaji",
    "title": "Flow Goes The Universe (live, Sydney Opera House)",
    "year": 2025,
    "dur": 1325,
    "type": "Live performance"
   },
   {
    "id": "TdBq4ogAc5A",
    "artist": "Rafael Anton Irrisari",
    "title": "Peripeteia",
    "year": 2020,
    "dur": 2550
   },
   {
    "id": "mjnAE5go9dI",
    "artist": "William Basinski",
    "title": "The Disintegration Loops",
    "year": 2002,
    "dur": 3816
   },
   {
    "id": "Qe115KOzhnY",
    "artist": "Stars of the Lid",
    "title": "Tippy's Demise (live, Holy Trinity Church, Leeds)",
    "year": 2008,
    "dur": 600,
    "type": "Live performance"
   },
   {
    "id": "-_sMbeZFeU8",
    "artist": "Grouper",
    "title": "Live at FORM Arcosanti",
    "year": 2018,
    "dur": 2713,
    "type": "Live set"
   },
   {
    "id": "8gkpp7dn2j8",
    "artist": "Tim Hecker",
    "title": "Virginal I / The Piano Drop (live, Pitchfork 2012)",
    "year": 2012,
    "dur": 520,
    "type": "Live performance"
   },
   {
    "id": "TO8kwMJuSvU",
    "artist": "Hiroshi Yoshimura",
    "title": "Green",
    "year": 1986,
    "dur": 314,
    "type": "Visualizer"
   },
   {
    "id": "ZXJWO2FQ16c",
    "artist": "Steve Reich",
    "title": "Music for 18 Musicians (eighth blackbird)",
    "year": 2011,
    "dur": 3956,
    "type": "Live set"
   },
   {
    "id": "kLe42LkN-mo",
    "artist": "Julianna Barwick",
    "title": "Inspirit",
    "year": 2020,
    "dur": 248
   },
   {
    "id": "DuOTVW7p1cU",
    "artist": "Midori Takada",
    "title": "Solo drum piece (live, Barbican 2017)",
    "year": 2017,
    "dur": 197,
    "type": "Live performance"
   },
   {
    "id": "Q5H9ouV4Uds",
    "artist": "Harold Budd & Laraaji",
    "title": "Live in a cave, Lanzarote 1989",
    "year": 1989,
    "dur": 979,
    "type": "Live performance"
   },
   {
    "id": "rJqoviiatHQ",
    "artist": "William Basinski",
    "title": "El Camino Real 1.8",
    "dur": 405,
    "type": "Visualizer"
   },
   {
    "id": "cbWH7oYFGJ8",
    "artist": "William Basinski",
    "title": "El Camino Real 1.1",
    "dur": 255,
    "type": "Visualizer"
   },
   {
    "id": "pOIMQeFPfL8",
    "artist": "William Basinski",
    "title": "El Camino Real 1.2",
    "dur": 285,
    "type": "Visualizer"
   },
   {
    "id": "S6OJmcu-Epg",
    "artist": "William Basinski",
    "title": "El Camino Real 1.3",
    "dur": 319,
    "type": "Visualizer"
   },
   {
    "id": "hfBrnH3-aJQ",
    "artist": "William Basinski",
    "title": "El Camino Real 1.4",
    "dur": 320,
    "type": "Visualizer"
   },
   {
    "id": "-RBGG9WoYw8",
    "artist": "William Basinski",
    "title": "El Camino Real 1.5",
    "dur": 299,
    "type": "Visualizer"
   },
   {
    "id": "ktMKgzHnERo",
    "artist": "William Basinski",
    "title": "El Camino Real 1.6",
    "dur": 177,
    "type": "Visualizer"
   },
   {
    "id": "79yVk9_M91c",
    "artist": "William Basinski",
    "title": "El Camino Real 1.7",
    "dur": 320,
    "type": "Visualizer"
   },
   {
    "id": "kj5kTX00QbA",
    "artist": "William Basinski",
    "title": "El Camino Real 1.9",
    "dur": 620,
    "type": "Visualizer"
   },
   {
    "id": "iThhLjlzOxk",
    "artist": "William Basinski",
    "title": "El Camino Real",
    "dur": 3000,
    "type": "Visualizer"
   },
   {
    "id": "o4R9w-AKHxI",
    "artist": "Autechre",
    "title": "Overand",
    "dur": 454,
    "type": "Visualizer"
   },
   {
    "id": "l2QKkABbFPk",
    "artist": "Rafael Anton Irisarri",
    "title": "Displacement",
    "dur": 252,
    "type": "Visualizer"
   },
   {
    "id": "F5SykQQzJ28",
    "artist": "Lawrence English",
    "title": "Even The Horizon Knows Its Bounds (excerpt II) (feat. Chris Abrahams & Jim O'Rourke)",
    "dur": 260,
    "type": "Visualizer"
   },
   {
    "id": "cI9aTVOOkyI",
    "artist": "Siavash Amini",
    "title": "What Wind Whispered To The Trees",
    "dur": 388,
    "type": "Visualizer"
   },
   {
    "id": "QiDbkQkb9mA",
    "artist": "Ryuichi Sakamoto",
    "title": "Life, Life (immersion 2023)",
    "dur": 262,
    "type": "Visualizer"
   },
   {
    "id": "ZFXwlZx4MGY",
    "artist": "Dead Can Dance",
    "title": "Ascension",
    "dur": 185,
    "type": "Visualizer"
   },
   {
    "id": "EP1P0EnEBn8",
    "artist": "Dalhous",
    "title": "Transference",
    "dur": 256,
    "type": "Visualizer"
   },
   {
    "id": "rRKx5fabdf4",
    "artist": "Bobby Krlic",
    "title": "Attestupan",
    "dur": 212,
    "type": "Visualizer"
   },
   {
    "id": "uCaWHlhD-0A",
    "artist": "Oneohtrix Point Never",
    "title": "Months",
    "dur": 186,
    "type": "Visualizer"
   },
   {
    "id": "fjTjln54Phc",
    "artist": "Tim Hecker",
    "title": "Whitecaps of White Noise I",
    "dur": 450,
    "type": "Visualizer"
   },
   {
    "id": "b236Lg3PYAw",
    "artist": "Tim Hecker",
    "title": "Dungeoneering",
    "dur": 325,
    "type": "Visualizer"
   },
   {
    "id": "6Sh2JrFZLiA",
    "artist": "Thomas Köner",
    "title": "Montenegro Hour Eleven",
    "dur": 299,
    "type": "Visualizer"
   },
   {
    "id": "Zw73vBHNinA",
    "artist": "Thomas Köner",
    "title": "Century Park Shanghai",
    "dur": 307,
    "type": "Visualizer"
   },
   {
    "id": "rgWjxXlbj78",
    "artist": "Dali Muru & The Polyphonic Swarm",
    "title": "Un Cavretico",
    "dur": 267,
    "type": "Visualizer"
   },
   {
    "id": "qVttsRMbXv8",
    "artist": "Low Flung",
    "title": "Oil in the Mangroves, Pt. 2",
    "dur": 1224,
    "type": "Visualizer"
   },
   {
    "id": "8CD5EhwFkMM",
    "artist": "Enya",
    "title": "Dan y Dŵr (2009 Remaster)",
    "dur": 103,
    "type": "Visualizer"
   },
   {
    "id": "_zy6QHuyCds",
    "artist": "Enya",
    "title": "Eclipse (2009 Remaster)",
    "dur": 93,
    "type": "Visualizer"
   },
   {
    "id": "SSfiN0vVXqA",
    "artist": "Yann Novak",
    "title": "Snowfall",
    "dur": 3600,
    "type": "Visualizer"
   },
   {
    "id": "xNpuXF5rwXs",
    "artist": "Ian William Craig",
    "title": "Drifting to Void on All Sides",
    "dur": 255,
    "type": "Visualizer"
   },
   {
    "id": "1Wb95euPuSc",
    "artist": "Joe Hisaishi",
    "title": "HANA-BI",
    "dur": 223,
    "type": "Visualizer"
   },
   {
    "id": "xbdwnEc3EcE",
    "artist": "Alva Noto",
    "title": "Xerrox Monophaser 2",
    "dur": 332,
    "type": "Visualizer"
   },
   {
    "id": "i8FAq6OgWpI",
    "artist": "Coil",
    "title": "Queens Of The Circulating Library",
    "dur": 2965,
    "type": "Visualizer"
   },
   {
    "id": "oQZ0fbEnOyU",
    "artist": "Robin Guthrie & Harold Budd",
    "title": "Bordeaux",
    "dur": 1287,
    "type": "Visualizer"
   },
   {
    "id": "a1uxPMCxiZk",
    "artist": "Abul Mogard & Rafael Anton Irisarri",
    "title": "Over the Domes",
    "dur": 508,
    "type": "Visualizer"
   },
   {
    "id": "WzwLZKCvA3o",
    "artist": "Brian Eno",
    "title": "New Space Music (Bonus Track)",
    "dur": 3686,
    "type": "Visualizer"
   },
   {
    "id": "GV6LjklKmuY",
    "artist": "Retrovex Ambient",
    "title": "Nostalgic Soundscapes S02E03 | Dimensions | PS2 Console inspired Retro Ambient",
    "dur": 3616,
    "type": "Visualizer"
   },
   {
    "id": "SM4tQcUt_mQ",
    "artist": "Boards of Canada",
    "title": "Roygbiv",
    "year": 1998,
    "type": "Visualizer"
   },
   {
    "id": "2SvTeJrAlV0",
    "artist": "Boards of Canada",
    "title": "Turquoise Hexagon Sun",
    "year": 1998,
    "type": "Visualizer"
   },
   {
    "id": "6_lzNFjqGiw",
    "artist": "Boards of Canada",
    "title": "Olson",
    "year": 1998,
    "type": "Visualizer"
   },
   {
    "id": "YSi78g2CXCM",
    "artist": "Boards of Canada",
    "title": "Music Is Math",
    "year": 2002,
    "type": "Visualizer"
   },
   {
    "id": "f2ToXTd14dg",
    "artist": "Boards of Canada",
    "title": "Reach for the Dead",
    "year": 2013,
    "type": "Visualizer"
   },
   {
    "id": "ShW8YyueC1s",
    "artist": "Tim Hecker",
    "title": "In the Fog I",
    "year": 2011,
    "type": "Visualizer"
   },
   {
    "id": "wMDO-bCVkJg",
    "artist": "Tim Hecker",
    "title": "In the Fog II",
    "year": 2011,
    "type": "Visualizer"
   },
   {
    "id": "RETmsiIMTWg",
    "artist": "Tim Hecker",
    "title": "Hatred of Music I",
    "year": 2011,
    "type": "Visualizer"
   },
   {
    "id": "dh9aJabs-E4",
    "artist": "Tim Hecker",
    "title": "This Life",
    "year": 2018,
    "type": "Visualizer"
   },
   {
    "id": "JAmjpJ0C6RU",
    "artist": "Tim Hecker",
    "title": "In Death Valley",
    "year": 2018,
    "type": "Visualizer"
   },
   {
    "id": "xgfw18oEksY",
    "artist": "Ulrich Schnauss",
    "title": "On My Own",
    "year": 2003,
    "type": "Visualizer"
   },
   {
    "id": "UCKDvzyUq_M",
    "artist": "Ulrich Schnauss",
    "title": "A Strangely Isolated Place",
    "year": 2003,
    "type": "Visualizer"
   },
   {
    "id": "ShkxpZzciU8",
    "artist": "Ulrich Schnauss",
    "title": "Monday - Paracetamol",
    "year": 2003,
    "type": "Visualizer"
   },
   {
    "id": "vfH9DiWrxNo",
    "artist": "Ulrich Schnauss",
    "title": "Gone Forever",
    "year": 2003,
    "type": "Visualizer"
   },
   {
    "id": "SaP60O1UQJA",
    "artist": "Ulrich Schnauss",
    "title": "Knuddelmaus",
    "year": 2001,
    "type": "Visualizer"
   },
   {
    "id": "3Jb2hxXJq4g",
    "artist": "Thomas Köner",
    "title": "Permafrost",
    "year": 1993,
    "type": "Visualizer"
   },
   {
    "id": "wmdxogx91gg",
    "artist": "Thomas Köner",
    "title": "Nuuk (Air)",
    "year": 2010,
    "type": "Visualizer"
   },
   {
    "id": "L9Whe0uZGCw",
    "artist": "Thomas Köner",
    "title": "Nuuk (Night)",
    "year": 2010,
    "type": "Visualizer"
   }
  ]
 }
];
