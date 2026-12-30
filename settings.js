// TBA settings. The lineup itself lives in the lineup database (Supabase) and is kept out of this public repo:
// the page loads it from there, and if the database can't be reached, from the backup published with the site
// (lineup-backup.json, made by the lineup workflow, never committed) or this browser's last copy. See README.md.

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

// Visitor statistics (GoatCounter, no cookies): the code is the first part of your address, CODE.goatcounter.com.
// Empty = no statistics.
window.GOATCOUNTER = 'tba';
