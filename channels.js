// Channel lineup, generated from the "Music TV programming" Sheet (4 Dec 2026).
// Every row with a YouTube link is included unless its status is "Removed".
// A channel with no videos stays hidden until it gets some.
//
// dur = length in seconds. Unknown lengths fall back to DEFAULT_DUR until you run
// menu -> "Measure all channels" once and save the result as durations.js.

window.NETWORK_NAME = 'Untitled TV'; // working title
window.NETWORK_MOTTO = 'No Algorithm'; // shown in the top bar after the network name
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
    "title": "360"
   },
   {
    "id": "l227G1KSWks",
    "artist": "Kelela",
    "title": "Frontline"
   },
   {
    "id": "4zEQJrggKgk",
    "artist": "Caroline Polachek",
    "title": "Billions"
   },
   {
    "id": "VIKQBN6mckQ",
    "artist": "Rochelle Jordan",
    "title": "Doing It Too"
   },
   {
    "id": "OAwaNWGLM0c",
    "artist": "Janet Jackson",
    "title": "Rhythm Nation"
   },
   {
    "id": "f5qICl3Fr3w",
    "artist": "Gwen Stefani",
    "title": "What You Waiting For?"
   },
   {
    "id": "Mzybwwf2HoQ",
    "artist": "Britney Spears",
    "title": "I'm A Slave 4 U"
   },
   {
    "id": "hsm4poTWjMs",
    "artist": "Cardi B",
    "title": "WAP (feat. Megan Thee Stallion)"
   },
   {
    "id": "loB0kmz_0MM",
    "artist": "Björk",
    "title": "Jóga"
   },
   {
    "id": "wZ2njttY3BA",
    "artist": "FKA twigs",
    "title": "Striptease"
   },
   {
    "id": "UmPgMc3R8zg",
    "artist": "Stevie Nicks",
    "title": "Edge of Seventeen"
   },
   {
    "id": "Zh4t2TaeA38",
    "artist": "Tinashe",
    "title": "Melatonin"
   },
   {
    "id": "pHCdS7O248g",
    "artist": "Blondie",
    "title": "Rapture"
   },
   {
    "id": "PVGVoT339-c",
    "artist": "Kelela",
    "title": "the bridge (feat. PinkPantheress)"
   },
   {
    "id": "9yEjT_pIkhU",
    "artist": "Bat For Lashes",
    "title": "Daniel"
   },
   {
    "id": "CcNo07Xp8aQ",
    "artist": "Robyn",
    "title": "Dancing On My Own"
   },
   {
    "id": "_KztNIg4cvE",
    "artist": "Crystal Waters",
    "title": "Gypsy Woman (She's Homeless)"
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
   },
   {
    "id": "nAerTAjLpF0",
    "artist": "Grace Jones",
    "title": "Slave to the Rhythm",
    "year": 1985,
    "director": "Jean-Paul Goude"
   },
   {
    "id": "ysIl0qMK1ps",
    "artist": "Róisín Murphy",
    "title": "Overpowered",
    "year": 2007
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
    "director": "Emily Kai Bock & Claire Boucher"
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
    "director": "Julien Temple"
   },
   {
    "id": "i3Jv9fNPjgk",
    "artist": "Azealia Banks",
    "title": "'212",
    "year": 2011
   },
   {
    "id": "FPoKiGQzbSQ",
    "artist": "Missy Elliott",
    "title": "Get Ur Freak On",
    "year": 2001,
    "director": "Dave Meyers"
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
    "year": 2018
   },
   {
    "id": "4Rg3sAb8Id8",
    "artist": "Christina Aguilera",
    "title": "Dirrty (feat. Redman)",
    "year": 2002,
    "director": "David LaChapelle"
   },
   {
    "id": "CsJi7OQBJYA",
    "artist": "Shygirl",
    "title": "Coochie (a bedtime story)",
    "year": 2022
   },
   {
    "id": "w24EE2ns2UM",
    "artist": "Tinashe",
    "title": "Crash Out",
    "year": 2026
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
    "year": 2000
   },
   {
    "id": "3sB4Iv_tM7U",
    "artist": "ADÉLA",
    "title": "Nicole Kidman",
    "year": 2026
   },
   {
    "id": "CS_jXiUmHLk",
    "artist": "Janet Jackson",
    "title": "Velvet Rope",
    "year": 1997,
    "type": "Visualizer"
   },
   {
    "id": "uznTHSEgx4U",
    "artist": "Janet Jackson",
    "title": "Got 'Til It's Gone (feat. Q-Tip & Joni Mitchell)",
    "year": 1997
   },
   {
    "id": "Q-gu1KETjVY",
    "artist": "Janet Jackson",
    "title": "The Pleasure Principle",
    "year": 1987
   },
   {
    "id": "ujnq2v6R02U",
    "artist": "Janet Jackson",
    "title": "Nasty",
    "year": 1986
   },
   {
    "id": "XS088Opj9o0",
    "artist": "Madonna",
    "title": "Frozen",
    "year": 1998,
    "director": "Chris Cunningham"
   },
   {
    "id": "EDwb9jOVRtU",
    "artist": "Madonna",
    "title": "Hung Up",
    "year": 2005,
    "director": "Johan Renck"
   },
   {
    "id": "D3zkX-Am4o4",
    "artist": "Madonna",
    "title": "Danceteria",
    "year": 2026,
    "type": "Visualizer"
   },
   {
    "id": "hKW5SWt9N0I",
    "artist": "Slayyyter",
    "title": "James Dean",
    "year": 2023
   },
   {
    "id": "pyr-sdFxd2M",
    "artist": "Ayesha Erotica & Slayyyter",
    "title": "BFF",
    "year": 2018,
    "dur": 215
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
    "title": "Back To School (Mini Maggit)"
   },
   {
    "id": "jgjBNhhbOjU",
    "artist": "Curve",
    "title": "Horror Head"
   },
   {
    "id": "IZ3i80B0qKg",
    "artist": "Kim Gordon",
    "title": "BYE BYE"
   },
   {
    "id": "O_IIAYZL1R4",
    "artist": "Deftones",
    "title": "Digital Bath"
   },
   {
    "id": "2eBZqmL8ehg",
    "artist": "Sneaker Pimps",
    "title": "6 Underground"
   },
   {
    "id": "aW2PcOyAWwM",
    "artist": "Cat Power",
    "title": "Cross Bones Style"
   },
   {
    "id": "tSRYvYN1ayw",
    "artist": "Lamb",
    "title": "Gorecki"
   },
   {
    "id": "7EgB__YratE",
    "artist": "The Jesus and Mary Chain",
    "title": "Just Like Honey"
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
    "title": "Stigmata"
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
   },
   {
    "id": "gU7tX5YJghc",
    "artist": "My Bloody Valentine",
    "title": "Soon",
    "year": 1990,
    "director": "Angus Cameron"
   },
   {
    "id": "SDTSUwIZdMk",
    "artist": "Sonic Youth",
    "title": "Kool Thing",
    "year": 1990
   },
   {
    "id": "lbq4G1TjKYg",
    "artist": "PJ Harvey",
    "title": "Down by the Water",
    "year": 1995
   },
   {
    "id": "tPgf_btTFlc",
    "artist": "Pixies",
    "title": "Here Comes Your Man",
    "year": 1989
   },
   {
    "id": "O3dWBLoU--E",
    "artist": "Hole",
    "title": "Celebrity Skin",
    "year": 1998
   },
   {
    "id": "4aeETEoNfOg",
    "artist": "The Smashing Pumpkins",
    "title": "'1979",
    "year": 1996,
    "director": "Jonathan Dayton & Valerie Faris"
   },
   {
    "id": "6KnYw4EwYGc",
    "artist": "Cocteau Twins",
    "title": "Heaven or Las Vegas",
    "year": 1990
   },
   {
    "id": "oIFLtNYI3Ls",
    "artist": "Radiohead",
    "title": "Just",
    "year": 1995,
    "director": "Jamie Thraves"
   },
   {
    "id": "fxvkI9MTQw4",
    "artist": "The Breeders",
    "title": "Cannonball",
    "year": 1993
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
    "type": "Live performance"
   },
   {
    "id": "z71df68qLp0",
    "artist": "Wolf Alice",
    "title": "Moaning Lisa Smile",
    "year": 2015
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
    "title": "Assimilate"
   },
   {
    "id": "VEAuMiKqP-4",
    "artist": "Depeche Mode",
    "title": "Behind The Wheel"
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
   },
   {
    "id": "ENISCG2a15g",
    "artist": "Clock DVA",
    "title": "The Hacker",
    "year": 1989
   },
   {
    "id": "aArkIaPqV3c",
    "artist": "The Sisters of Mercy",
    "title": "This Corrosion",
    "year": 1987
   },
   {
    "id": "8YomqbrjUPs",
    "artist": "Clan of Xymox",
    "title": "A Day",
    "year": 1985
   },
   {
    "id": "hbbbark8k7w",
    "artist": "Boy Harsher",
    "title": "Fate",
    "year": 2018,
    "director": "Bryan M. Ferguson"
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
    "year": 2019
   },
   {
    "id": "Yqn9fXzYWoo",
    "artist": "Drab Majesty",
    "title": "39 By Design",
    "year": 2016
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
    "year": 1984
   },
   {
    "id": "tkOr12AQpnU",
    "artist": "New Order",
    "title": "Bizarre Love Triangle",
    "year": 1986
   },
   {
    "id": "u_am1vSFMI0",
    "artist": "DAF",
    "title": "Als wär’s das letzte Mal (live, Berlin 2018)",
    "year": 2018,
    "type": "Live performance"
   },
   {
    "id": "dTISF4ZwjMg",
    "artist": "Ministry",
    "title": "Every Day Is Halloween",
    "year": 1984
   },
   {
    "id": "9pKFp5cQwjM",
    "artist": "She Past Away",
    "title": "Ritüel (The Soft Moon Remix)",
    "year": 2019
   },
   {
    "id": "xPnWOem7jok",
    "artist": "Covenant",
    "title": "Dead Stars",
    "year": 2000
   },
   {
    "id": "SQhjT0B9ZBU",
    "artist": "The Mission",
    "title": "Wasteland",
    "year": 1987
   },
   {
    "id": "B8jXAwnP9m8",
    "artist": "Xmal Deutschland",
    "title": "Incubus Succubus",
    "year": 1983,
    "type": "Visualizer"
   },
   {
    "id": "ImyPz4tqPFU",
    "artist": "Kælan Mikla",
    "title": "Kalt",
    "year": 2015
   },
   {
    "id": "4WzNvsREvX4",
    "artist": "Boy Harsher",
    "title": "Westerners",
    "year": 2017,
    "director": "Una Blue"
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
    "type": "Visualizer"
   },
   {
    "id": "94L_nMh-co0",
    "artist": "The Cure",
    "title": "One Hundred Years (live, Live 8 Paris 2005)",
    "year": 2005,
    "type": "Live performance"
   },
   {
    "id": "UmFFTkjs-O0",
    "artist": "The Cure",
    "title": "Pictures Of You",
    "year": 1990,
    "director": "Tim Pope"
   },
   {
    "id": "7ZsQdLlvuk4",
    "artist": "The Cure",
    "title": "Fascination Street",
    "year": 1989,
    "director": "Tim Pope"
   },
   {
    "id": "cWOvVuZ6HuQ",
    "artist": "SPK",
    "title": "Metal Dance (original 7\")",
    "year": 1983,
    "type": "Visualizer"
   },
   {
    "id": "JUx0PGVI_QA",
    "artist": "SPK",
    "title": "Flesh and Steel",
    "year": 1984,
    "type": "Visualizer"
   }
  ]
 },
 {
  "id": "dungeon",
  "name": "Dungeon",
  "tagline": "Music to endure",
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
    "title": "Beware"
   },
   {
    "id": "HRcgQ_e3w4g",
    "artist": "Throbbing Gristle",
    "title": "Discipline (live)"
   },
   {
    "id": "Xs6m9HeWXck",
    "artist": "Swans",
    "title": "Oxygen (live at Pitchfork 2013)",
    "year": 2013,
    "type": "Live performance"
   },
   {
    "id": "sESn4nuSDWE",
    "artist": "Lingua Ignota",
    "title": "Do You Doubt Me Traitor (live)",
    "year": 2019,
    "type": "Live performance"
   },
   {
    "id": "MaxmYOjNXzQ",
    "artist": "Pharmakon",
    "title": "Somatic",
    "year": 2017
   },
   {
    "id": "eZ2lBvcUMYs",
    "artist": "Godflesh",
    "title": "Christbait Rising",
    "year": 1989
   },
   {
    "id": "Ri8gHEURCmA",
    "artist": "Deafheaven",
    "title": "Dream House (live, Paris 2013)",
    "year": 2013,
    "type": "Live performance"
   },
   {
    "id": "CweBj4pvcfg",
    "artist": "Einstürzende Neubauten",
    "title": "Halber Mensch",
    "year": 1985,
    "director": "Sogo Ishii"
   },
   {
    "id": "zFwPBhKwZLc",
    "artist": "Portishead",
    "title": "Machine Gun",
    "year": 2008
   },
   {
    "id": "ED1qih0yXpE",
    "artist": "Author & Punisher",
    "title": "Thrush",
    "year": 2025,
    "director": "Lucile Lejoly"
   },
   {
    "id": "npOmrRkrpIc",
    "artist": "Puce Mary",
    "title": "Live at Ende Tymes X",
    "year": 2019,
    "type": "Live set"
   },
   {
    "id": "7ek3K0HhzCk",
    "artist": "Sunn O)))",
    "title": "Troubled Air",
    "year": 2019,
    "type": "Visualizer"
   },
   {
    "id": "fR_8gpJCT4I",
    "artist": "Merzbow",
    "title": "Boiler Room Tokyo",
    "year": 2014,
    "type": "Live set"
   },
   {
    "id": "LfsFqGplG6w",
    "artist": "Coil",
    "title": "Tainted Love",
    "year": 1985,
    "director": "Peter Christopherson"
   },
   {
    "id": "sXZDdQMKaDo",
    "artist": "Emperor",
    "title": "I Am the Black Wizards (live)",
    "type": "Live performance"
   },
   {
    "id": "HCysz_0Hicg",
    "artist": "Behemoth",
    "title": "Ov Fire and the Void",
    "year": 2009
   },
   {
    "id": "m-sf8tGXWss",
    "artist": "Wolves in the Throne Room",
    "title": "Primal Chasm (Gift of Fire)",
    "year": 2021
   },
   {
    "id": "nPNlvTBkgjI",
    "artist": "Lustmord & Karin Park",
    "title": "Live at Wrocław Industrial Festival",
    "year": 2024,
    "type": "Live set"
   },
   {
    "id": "mseqFqoamVw",
    "artist": "Prurient",
    "title": "Live at Saint Vitus",
    "year": 2015,
    "type": "Live set"
   },
   {
    "id": "iqQsI3ZKGrU",
    "artist": "Uniform",
    "title": "The Shadow of God’s Hand",
    "year": 2020
   },
   {
    "id": "M7JjLix4FYI",
    "artist": "Earth",
    "title": "Full Performance (Live on KEXP)",
    "year": 2023,
    "type": "Live set"
   },
   {
    "id": "CKChJ0lIkkU",
    "artist": "The Body",
    "title": "The Myth Arc",
    "year": 2016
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
    "type": "Visualizer"
   },
   {
    "id": "2xxTQ-xZRwQ",
    "artist": "SPK",
    "title": "Slogun",
    "year": 1979,
    "type": "Visualizer"
   },
   {
    "id": "hJ93UfpES2w",
    "artist": "SPK",
    "title": "Mekano (full 7\", 1979)",
    "year": 1979,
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
    "type": "Live set"
   },
   {
    "id": "ic7P_qWkdE8",
    "artist": "Marcel Dettmann",
    "title": "Boiler Room Berlin",
    "year": 2012,
    "type": "Live set"
   },
   {
    "id": "1Ndpi6xph_U",
    "artist": "Robert Hood",
    "title": "Junction 2: Connections",
    "year": 2020,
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
    "type": "Live set"
   },
   {
    "id": "jQRI3b2SX8c",
    "artist": "Len Faki",
    "title": "Boiler Room Berlin",
    "year": 2014,
    "type": "Live set"
   },
   {
    "id": "WiOG0Ov12wY",
    "artist": "Rødhåd",
    "title": "Boiler Room Berlin 5th Birthday",
    "year": 2015,
    "type": "Live set"
   },
   {
    "id": "Ko0hAh1iriE",
    "artist": "VTSS",
    "title": "Boiler Room x Dekmantel",
    "year": 2022,
    "type": "Live set"
   },
   {
    "id": "E4lxtEzoQ3c",
    "artist": "Kobosil",
    "title": "Boiler Room Berlin",
    "year": 2013,
    "type": "Live set"
   },
   {
    "id": "Bj8425Ma6F8",
    "artist": "Laurent Garnier",
    "title": "Boiler Room x Dekmantel",
    "year": 2013,
    "type": "Live set"
   },
   {
    "id": "bTcAdNWqR_s",
    "artist": "Héctor Oaks",
    "title": "Boiler Room x Instytut",
    "year": 2021,
    "type": "Live set"
   },
   {
    "id": "RLkhnHkaSAE",
    "artist": "Dax J",
    "title": "Boiler Room x Eristoff \"Into the Dark\"",
    "year": 2018,
    "type": "Live set"
   },
   {
    "id": "FdOfhuYW_OI",
    "artist": "Tham",
    "title": "Hoer x Griessmuehle - Tham / December 31 / 3pm-4pm",
    "year": 2020,
    "dur": 3614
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
    "title": "Sex On The Beach"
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
    "type": "Visualizer"
   },
   {
    "id": "9J3lwZjHenA",
    "artist": "Afrika Bambaataa & The Soulsonic Force",
    "title": "Planet Rock",
    "year": 1982
   },
   {
    "id": "6mGD2oIlzN4",
    "artist": "Egyptian Lover",
    "title": "Egypt, Egypt",
    "year": 1984
   },
   {
    "id": "OdJy_g1G7Ho",
    "artist": "Helena Hauff",
    "title": "Boiler Room x Dekmantel",
    "year": 2017,
    "type": "Live set"
   },
   {
    "id": "4913D3PgkhM",
    "artist": "DJ Stingray",
    "title": "Boiler Room x Dekmantel",
    "year": 2016,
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
    "director": "Quentin Dupieux"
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
    "year": 1980
   },
   {
    "id": "3dS-9iHxpl4",
    "artist": "Model 500",
    "title": "Live, Boiler Room x Eristoff",
    "year": 2019,
    "type": "Live set"
   },
   {
    "id": "WU9NnK6-CaI",
    "artist": "Aux 88",
    "title": "Live @ Kontaktor",
    "year": 2019,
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
    "type": "Live set"
   },
   {
    "id": "u3pNroSUBbA",
    "artist": "Galaxian",
    "title": "Boiler Room live set",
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
    "id": "srvOAe2WFmc",
    "artist": "Underground Resistance presents Timeline",
    "title": "Boiler Room live",
    "year": 2015,
    "type": "Live set"
   },
   {
    "id": "5J7AOS_7_uk",
    "artist": "Zapp & Roger",
    "title": "More Bounce to the Ounce (live 1998)",
    "year": 1998,
    "type": "Live performance"
   },
   {
    "id": "tIAZTV_sYtk",
    "artist": "I-F",
    "title": "Space Invaders Are Smoking Grass"
   },
   {
    "id": "zz3-ZUG4_18",
    "artist": "Daft Punk",
    "title": "Rollin' & Scratchin' (live, Los Angeles 1997)"
   },
   {
    "id": "VubH7FuW6TQ",
    "artist": "Daft Punk",
    "title": "Indo Silver Club"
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
    "director": "Chris Cunningham"
   },
   {
    "id": "ev3vENli7wQ",
    "artist": "Autechre",
    "title": "Gantz Graf",
    "year": 2002,
    "director": "Alex Rutterford"
   },
   {
    "id": "9JE6rUwfckI",
    "artist": "Björk",
    "title": "All Is Full of Love",
    "year": 1999,
    "director": "Chris Cunningham"
   },
   {
    "id": "pcHI5d5ZK7w",
    "artist": "Eartheater",
    "title": "Wasp In The Fig"
   },
   {
    "id": "m_S0qCeA-pc",
    "artist": "SOPHIE",
    "title": "It's Okay to Cry",
    "year": 2017
   },
   {
    "id": "KNmyFPPGoL4",
    "artist": "FITNESSS",
    "title": "F44/Doubt"
   },
   {
    "id": "rtYrwiKISBw",
    "artist": "Ouri",
    "title": "Paris (ft. Oli XL)"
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
   },
   {
    "id": "gfGz4MTQ28I",
    "artist": "Arca",
    "title": "Nonbinary",
    "year": 2020,
    "director": "Frederik Heyman"
   },
   {
    "id": "td-e4i2BL_Q",
    "artist": "Oneohtrix Point Never",
    "title": "Sticky Drama",
    "year": 2015,
    "director": "Jon Rafman"
   },
   {
    "id": "r4sROgbaeOs",
    "artist": "Holly Herndon",
    "title": "Eternal",
    "year": 2019,
    "director": "Mathew Dryhurst"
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
    "director": "Andreas Nilsson"
   },
   {
    "id": "mWzZnxPAQhs",
    "artist": "The Knife",
    "title": "Silent Shout",
    "year": 2006,
    "director": "Andreas Nilsson"
   },
   {
    "id": "nhbGVa0Y60w",
    "artist": "Machine Girl",
    "title": "Psychic Attack",
    "year": 2024,
    "director": "Zev Deans"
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
    "director": "Romain Gavras"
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
    "type": "Live set"
   },
   {
    "id": "5ntcVE3AQsg",
    "artist": "Floating Points",
    "title": "Silhouettes",
    "year": 2015
   },
   {
    "id": "k3J4d4RbeWc",
    "artist": "Ryoji Ikeda",
    "title": "Data.Matrix (live, Sónar 2010)",
    "year": 2010,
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
    "director": "Strangeloop"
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
    "type": "Visualizer"
   },
   {
    "id": "EkmvXOQtmXk",
    "artist": "Andy Stott",
    "title": "Numb",
    "year": 2012,
    "type": "Visualizer"
   },
   {
    "id": "Y42h12_o7Kk",
    "artist": "Andy Stott",
    "title": "Leaving",
    "year": 2012,
    "type": "Visualizer"
   },
   {
    "id": "26J3HSWZXkQ",
    "artist": "Andy Stott",
    "title": "Hatch The Plan",
    "year": 2012,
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
    "director": "Nadia Lee Cohen"
   },
   {
    "id": "ibKOKHkd0jw",
    "artist": "Skream",
    "title": "Floral",
    "year": 2022,
    "type": "Visualizer"
   },
   {
    "id": "6ro1aHvhGec",
    "artist": "Aphex Twin",
    "title": "Vordhosbn",
    "year": 2001,
    "type": "Visualizer"
   },
   {
    "id": "A-Pkx37kYf4",
    "artist": "Aphex Twin",
    "title": "Nannou",
    "year": 1999,
    "director": "Laurent Briet"
   },
   {
    "id": "h614MVKd278",
    "artist": "Blackhaine",
    "title": "Saddleworth"
   },
   {
    "id": "yXnwXxhIVT8",
    "artist": "Iceboy Violet",
    "title": "Even The Pigeons Look Like Opps"
   },
   {
    "id": "9O4vG1hDx9c",
    "artist": "Iceboy Violet",
    "title": "Wounded Coogi",
    "year": 2023,
    "director": "Zane Crowther"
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
    "year": 2006
   },
   {
    "id": "z9tECKZ60zk",
    "artist": "Ryuichi Sakamoto",
    "title": "Merry Christmas Mr. Lawrence (Playing the Piano 2022)",
    "year": 2022,
    "type": "Live performance"
   },
   {
    "id": "NSzjzjT6WV4",
    "artist": "Arvo Pärt",
    "title": "Spiegel im Spiegel (Max Ruisi & Siwan Rhys)",
    "year": 2026,
    "director": "Jessie Rodger",
    "type": "Live performance"
   },
   {
    "id": "OlaTeXX3uH8",
    "artist": "Brian Eno",
    "title": "An Ending (Ascent)",
    "year": 2019
   },
   {
    "id": "ViHikTJ5niI",
    "artist": "Laraaji",
    "title": "Flow Goes The Universe (live, Sydney Opera House)",
    "year": 2025,
    "type": "Live performance"
   },
   {
    "id": "TdBq4ogAc5A",
    "artist": "Rafael Anton Irrisari",
    "title": "Peripeteia",
    "year": 2020
   },
   {
    "id": "mjnAE5go9dI",
    "artist": "William Basinski",
    "title": "The Disintegration Loops",
    "year": 2002
   },
   {
    "id": "Qe115KOzhnY",
    "artist": "Stars of the Lid",
    "title": "Tippy's Demise (live, Holy Trinity Church, Leeds)",
    "year": 2008,
    "type": "Live performance"
   },
   {
    "id": "-_sMbeZFeU8",
    "artist": "Grouper",
    "title": "Live at FORM Arcosanti",
    "year": 2018,
    "type": "Live set"
   },
   {
    "id": "8gkpp7dn2j8",
    "artist": "Tim Hecker",
    "title": "Virginal I / The Piano Drop (live, Pitchfork 2012)",
    "year": 2012,
    "type": "Live performance"
   },
   {
    "id": "TO8kwMJuSvU",
    "artist": "Hiroshi Yoshimura",
    "title": "Green",
    "year": 1986,
    "type": "Visualizer"
   },
   {
    "id": "ZXJWO2FQ16c",
    "artist": "Steve Reich",
    "title": "Music for 18 Musicians (eighth blackbird)",
    "year": 2011,
    "type": "Live set"
   },
   {
    "id": "kLe42LkN-mo",
    "artist": "Julianna Barwick",
    "title": "Inspirit",
    "year": 2020
   },
   {
    "id": "DuOTVW7p1cU",
    "artist": "Midori Takada",
    "title": "Solo drum piece (live, Barbican 2017)",
    "year": 2017,
    "type": "Live performance"
   },
   {
    "id": "Q5H9ouV4Uds",
    "artist": "Harold Budd & Laraaji",
    "title": "Live in a cave, Lanzarote 1989",
    "year": 1989,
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
   }
  ]
 }
];
