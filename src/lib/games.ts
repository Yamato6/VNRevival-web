// The supported games, shared by the home page, the games list and each game's page.
// Screenshots under /games/<slug>/ live in this repository; /img/ ones are synced
// from VNRevival by scripts/sync-assets.mjs.

export type Status = "ok" | "wip" | "todo";

export interface Shot { src: string; alt: string; caption: string }

export interface Game {
  slug: string;
  title: string;
  original: string;
  developer: string;
  year: number;
  edition: string;
  engine: string;
  status: Status;
  statusLabel: string;
  /** One line under the status in the home page's table. */
  statusNote: string;
  summary: string;
  cover: string;
  /** The technical sheet, in display order. */
  sheet: { label: string; value: string }[];
  /** Main staff, by role. */
  staff: { role: string; names: string }[];
  /** Main characters and their voices. */
  cast: { name: string; jp: string; voice?: string }[];
  /** Where the sheet's facts come from, and other references. */
  links: { label: string; href: string }[];
  /** What the game's folder must hold for VNRevival to recognise it. */
  detect: string[];
  /** The data files of the supported edition. */
  files: { file: string; holds: string; count: string; size: string }[];
  works: string[];
  missing: string[];
  shots: Shot[];
}

export const GAMES: Game[] = [
  {
    slug: "pure-mail",
    title: "Pure Mail",
    original: "ピュアメール",
    developer: "0verflow",
    year: 2000,
    edition: "DVD edition",
    engine: "OverflowADV2",
    status: "ok",
    statusLabel: "Complete",
    statusNote: "Every engine function is implemented and checked against the original program; it plays as close to the original as VNRevival can.",
    summary:
      "Kei finds it easier to talk to people online than face to face. Every night he chats with EVE, until he finds out " +
      "she is his classmate Midori, who has fallen for his online self, A,W. Set in the same world as School Days.",
    cover: "/games/pure-mail/midori.webp",
    sheet: [
      { label: "Title", value: "PureMail -ピュアメール-" },
      { label: "Developer", value: "0verflow (オーバーフロー)" },
      { label: "Publisher", value: "0verflow; later editions by AiCherry and GAOH" },
      { label: "First release", value: "25 August 2000, 2 CDs" },
      { label: "Supported edition", value: "DVD edition (PureMail DVD版), 1 DVD, 2001" },
      { label: "Platform", value: "Windows" },
      { label: "Resolution", value: "800 × 600, shown at 4:3 in any window; text drawn at the window's resolution" },
      { label: "Language", value: "Japanese; fan translations load in VNRevival as mods" },
      { label: "Voices", value: "Partially voiced" },
      { label: "Play time", value: "Long (30–50 hours)" },
      { label: "Age rating", value: "18+" },
      { label: "Engine", value: "OverflowADV2" },
      { label: "Opening movie", value: "Intel Indeo Video 5 (AVI)" },
      { label: "Related anime", value: "Pure Mail (OVA, 2001)" },
    ],
    staff: [
      { role: "Director", names: "Mathers Numakichi" },
      { role: "Scenario", names: "Mathers Numakichi, Kuzumi Takeyuki, GON, Maro☆Guts" },
      { role: "Character design & art", names: "NishiEda" },
      { role: "Music", names: "ZEL" },
      { role: "Songs", names: "Shizuki Ami: \"OPEN THE MIND\" (opening), \"Angelic Feather\" (ending)" },
    ],
    cast: [
      { name: "Ogata Kei (protagonist)", jp: "緒方 佳" },
      { name: "Nagawa Midori", jp: "奈川 碧", voice: "Dynamite Ami" },
      { name: "Ogata Ai", jp: "緒方 藍", voice: "Nene" },
      { name: "Aoba Eri", jp: "青葉 衣里", voice: "Morimoto Reona" },
      { name: "Yuuki Ryouka", jp: "結城 綾華", voice: "Saitou Yoshiko" },
      { name: "Matou Yumi", jp: "真東 悠美", voice: "Haruno Urara" },
      { name: "Sawanaga Miki", jp: "澤永 美紀", voice: "Kojima Chiaki" },
    ],
    links: [
      { label: "VNDB", href: "https://vndb.org/v4215" },
      { label: "Official site (archived)", href: "https://web.archive.org/web/20180817190535/http://www.0verflow.com/html/products/puremail/index.html" },
      { label: "Wikipedia (ja)", href: "https://ja.wikipedia.org/wiki/PureMail_-%E3%83%94%E3%83%A5%E3%82%A2%E3%83%A1%E3%83%BC%E3%83%AB-" },
    ],
    detect: ["PMAIL.EXE", "OF_ADV2.INI", "PACK/SCRIPT.DAT"],
    files: [
      { file: "PACK/SCRIPT.DAT", holds: "Compiled scripts (.obj)", count: "385", size: "2.4 MB" },
      { file: "PACK/GRAPHIC.DAT", holds: "Backgrounds, characters, CGs, animations", count: "2,359", size: "474 MB" },
      { file: "PACK/SOUND.DAT", holds: "Music and sound effects (ADPCM)", count: "544", size: "158 MB" },
      { file: "PACK/VOICE.DAT", holds: "Voices (ADPCM)", count: "15,429", size: "657 MB" },
      { file: "MOVIE/*.AVI", holds: "Opening movie, large and small", count: "2", size: "125 MB" },
    ],
    works: [
      "Boots like the original and runs its compiled scripts on a reimplemented script machine; an automated walk covers the whole game",
      "The original title menu, with its variants and hover pictures, and the chapter's title in the window title",
      "Messages with speaker colours and voices in the original's message window, and choices in its frames, with options picked before in light blue",
      "The original's history: the current message in the middle, its bar, and voices replayed with a click",
      "The hero's name asked at a new game, as the original did, with Japanese input through your system's IME",
      "Choices, backgrounds, and character sprites placed left, centre or right, tinted for evening and night, moving their mouth while they speak",
      "Transitions with the original timings: cross-fade, the patterned wipes most scene changes use, and the \"morning light\" wipe",
      "Music, sound effects and voices, with their fade-outs, and the music lowered while a voice plays, as the original does",
      "The in-game PC: chat client, mailer, letters, taskbar clock and pop-up animations",
      "The opening movie, the calendar's voices and each ending's staff roll",
      "CG gallery, music room and scene replay, reading progress from the original's saves",
      "Translation mods: the text in another language, with the characters' names in it, voices kept",
    ],
    missing: [
      "VNRevival's own load, save, extras and options screens stand in for the original's",
      "Saves made with the original program cannot be loaded; its progress (gallery, scenes, endings) is read",
      "Lines break by VNRevival's rules, not the original's",
    ],
    shots: [
      { src: "/games/pure-mail/title.webp", alt: "Pure Mail's title screen in VNRevival", caption: "The original title screen" },
      { src: "/img/game.png", alt: "Kei's sister Ai in his room, in the original message window", caption: "The prologue, in the original message window" },
      { src: "/games/pure-mail/street.webp", alt: "Ai on the way to school, speaking in the message window", caption: "Each speaker's name and colour" },
      { src: "/games/pure-mail/midori.webp", alt: "Midori in the classroom, speaking in green", caption: "Midori at school" },
      { src: "/games/pure-mail/choice.webp", alt: "A choice of two answers to Midori, in the original's frames", caption: "Choices in the original's frames" },
      { src: "/games/pure-mail/chat.webp", alt: "A chat with EVE on the in-game PC, with a message below it", caption: "Chatting with EVE on the in-game PC" },
      { src: "/games/pure-mail/mail.webp", alt: "The in-game PC announcing a mail from EVE", caption: "A mail from EVE" },
      { src: "/img/history.png", alt: "The original's history over the scene, with its bar", caption: "The original's history, with voices" },
    ],
  },
  {
    slug: "large-ponpon",
    title: "Large PonPon",
    original: "ら～じPonPon",
    developer: "0verflow",
    year: 1999,
    edition: "CD edition",
    engine: "Overflow MAIN.EXE",
    status: "ok",
    statusLabel: "Complete",
    statusNote: "Every engine function is implemented and checked against the original program, and tests play it to every ending. Its MIDI music sounds close to, not exactly like, the original.",
    summary:
      "Ayumu's girlfriend Rurika comes back early from Paris, pregnant, and leaves after a fight. He finds her in a maternity " +
      "ward, where he also meets his childhood friend Yukari and Touri, a married patient. Overflow's first game, set in the same world as Pure Mail.",
    cover: "/games/large-ponpon/rurika.webp",
    sheet: [
      { label: "Title", value: "ら～じPonPon (Large PonPon)" },
      { label: "Developer", value: "0verflow (オーバーフロー)" },
      { label: "Publisher", value: "0verflow" },
      { label: "First release", value: "26 November 1999, 1 CD (first press edition)" },
      { label: "Other editions", value: "Resale (7 May 2001, CD), Overflow Premium Trilogy Box (27 January 2006, DVD), download edition (26 January 2007)" },
      { label: "Supported edition", value: "CD edition; tested with the 1.01I update of MAIN.EXE" },
      { label: "Platform", value: "Windows" },
      { label: "Resolution", value: "800 × 600, shown at 4:3 in any window; text drawn at the window's resolution" },
      { label: "Language", value: "Japanese; fan translations load in VNRevival as mods" },
      { label: "Voices", value: "Partially voiced" },
      { label: "Play time", value: "Short (about 8 hours)" },
      { label: "Age rating", value: "18+" },
      { label: "Engine", value: "Overflow's first engine, MAIN.EXE (\"Main System\")" },
      { label: "Music", value: "MIDI, played through the bundled GeneralUser GS SoundFont" },
      { label: "Related", value: "Same setting as Pure Mail (2000)" },
    ],
    staff: [
      { role: "Director & scenario", names: "Mathers Numakichi" },
      { role: "Scenario assistance", names: "Amano Takashi" },
      { role: "Character design & art", names: "Bou; NishiEda (guest character design)" },
      { role: "Backgrounds", names: "Kawasemi Haruka" },
      { role: "Music", names: "ZEL" },
      { role: "Programming", names: "GON" },
      { role: "Sound production", names: "Atelier Peach" },
    ],
    cast: [
      { name: "Inou Ayumu (protagonist)", jp: "伊能 歩" },
      { name: "Washino Rurika", jp: "鷲野 るり香", voice: "Shion Miyabi" },
      { name: "Nagawa Yukari", jp: "奈川 ゆかり", voice: "Haneda Rika" },
      { name: "Sawagoe Touri", jp: "沢越 桃里", voice: "Nene" },
      { name: "Washino Misaki", jp: "鷲野 美咲", voice: "Kojima Chiaki" },
      { name: "Kirishima Tamie", jp: "キリシマ 民恵", voice: "Amagaki Waka" },
      { name: "Itazaki Kaori", jp: "板崎 かおり", voice: "Iwaizumi Mai" },
      { name: "Shigehara Satsuki", jp: "重原 さつき", voice: "Dynamite Ami" },
    ],
    links: [
      { label: "VNDB", href: "https://vndb.org/v4572" },
      { label: "Official site (archived)", href: "https://web.archive.org/web/20090220012636/http://www.0verflow.com/html/products/lpon/index.html" },
      { label: "Wikipedia (ja)", href: "https://ja.wikipedia.org/wiki/%E3%82%89%E3%80%9C%E3%81%98%E3%83%BBPonPon" },
    ],
    detect: ["MAIN.EXE", "MAINSYS.INI", "PACK/SCRIPT.DAT"],
    files: [
      { file: "PACK/SCRIPT.DAT", holds: "Compiled scripts (.OBJ)", count: "241", size: "0.8 MB" },
      { file: "PACK/GRAPHIC.DAT", holds: "Backgrounds, characters, event pictures, animations", count: "703", size: "279 MB" },
      { file: "PACK/SOUND.DAT", holds: "Voices and sound effects (ADPCM), MIDI music", count: "4,400", size: "121 MB" },
      { file: "MAINSYS.INI", holds: "Settings, default names, fonts", count: "1", size: "4 KB" },
    ],
    works: [
      "Runs its compiled scripts on a reimplemented script machine; automated tests play two published walkthroughs to every ending (Satsuki's over four playthroughs in a row), with their epilogues and staff roll",
      "The original's message window, choices and log, with each character's text colour, speed and size",
      "The original title, the hospital map and the heart menu",
      "Layered scenes with animated mouths, and every transition of the original",
      "Voices for each character, with the original's switches to hear only the ones you want",
      "MIDI music through a bundled SoundFont, and sound effects",
      "The hero's names and the original's options, such as PonPon mode, at a new game and in Settings → Game",
      "CG gallery, music room and scene replay, read from the game's own extras scripts and the original's saves",
      "The playthrough count that some of Kirishima's scenes need, taken from the original's automatic save",
      "Translation mods: the text in another language, voices kept",
    ],
    missing: [
      "The MIDI music sounds close to, not exactly like, the original's synthesizer",
      "VNRevival's own load, save, extras and options screens stand in for the original's",
      "Saves made with the original program cannot be loaded; its progress (gallery, scenes, playthroughs) is read",
      "Lines break by VNRevival's rules, not the original's",
      "Speaker names are shown without their 【】, and a page too tall for the original window gets VNRevival's",
    ],
    shots: [
      { src: "/games/large-ponpon/title.webp", alt: "Large PonPon's title screen in VNRevival", caption: "The original title screen" },
      { src: "/games/large-ponpon/calendar.webp", alt: "The calendar shown at the start of a day", caption: "The calendar between days" },
      { src: "/games/large-ponpon/bookstore.webp", alt: "Kaori in a bookshop, with a line in the message window", caption: "The original message window" },
      { src: "/games/large-ponpon/rurika.webp", alt: "Rurika sitting up in her hospital bed, with a message", caption: "Rurika in the maternity ward" },
      { src: "/games/large-ponpon/yukari.webp", alt: "Yukari on the hospital roof at dusk, with a message", caption: "Yukari on the roof" },
      { src: "/games/large-ponpon/misaki.webp", alt: "Misaki in the waiting room, with a message", caption: "Misaki in the waiting room" },
      { src: "/games/large-ponpon/map.webp", alt: "The map of the hospital and the town", caption: "The original map" },
      { src: "/games/large-ponpon/heart.webp", alt: "The heart menu, with each heroine's hearts", caption: "The heart menu" },
    ],
  },
];
