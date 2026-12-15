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
  /** The VNTools-rs page that documents the engine's formats. */
  formats: string;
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
    formats: "/vntools/overflow-adv2/formats/",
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
    formats: "/vntools/overflow-lpp/formats/",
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
  {
    slug: "hateshinaku-aoi",
    title: "Hateshinaku Aoi",
    original: "果てしなく青い、この空の下で…。",
    developer: "TOPCAT",
    year: 2000,
    edition: "complete edition (2009)",
    engine: "TOPCAT TCD3",
    status: "ok",
    statusLabel: "Complete",
    statusNote: "Every command its scripts use is implemented and checked against the original program, and tests play it to every heroine's true and bad ending and through the extra story.",
    summary:
      "Kaida Masashi is the only boy among the six last students of Azumi Gakuen, a country school that will close next year, " +
      "when a railway station is built. The story follows their last year together, season by season, from the opening ceremony to winter.",
    cover: "/games/hateshinaku-aoi/yuuka.webp",
    sheet: [
      { label: "Title", value: "果てしなく青い、この空の下で…。 (Hateshinaku Aoi, Kono Sora no Shita de…)" },
      { label: "Developer", value: "TOPCAT (トップキャット)" },
      { label: "Publisher", value: "TOPCAT" },
      { label: "First release", value: "30 June 2000, 1 CD" },
      { label: "Other editions", value: "Memorial edition (10 May 2003, CD), download edition (21 November 2005); PlayStation version どこまでも青く… by KID (21 February 2002)" },
      { label: "Supported edition", value: "Complete edition (完全版), 1 DVD, 30 October 2009" },
      { label: "Platform", value: "Windows" },
      { label: "Resolution", value: "800 × 600, shown at 4:3 in any window; text drawn at the window's resolution" },
      { label: "Text", value: "Horizontal, or vertical in columns as the original's setting allows" },
      { label: "Language", value: "Japanese; fan translations load in VNRevival as mods" },
      { label: "Voices", value: "Fully voiced (complete edition)" },
      { label: "Play time", value: "Medium (about 30 hours)" },
      { label: "Age rating", value: "18+" },
      { label: "Engine", value: "TOPCAT's engine with TCD3 packs (AO_VO.exe)" },
      { label: "Opening movie", value: "MPEG-1 (640 × 480, Layer II audio)" },
    ],
    staff: [
      { role: "Director", names: "Yanagi Masao" },
      { role: "Scenario & planning", names: "Takatori Hyouma" },
      { role: "Character design & art", names: "Takamichi" },
      { role: "Backgrounds", names: "J.C. Staff" },
      { role: "Music", names: "SYUN" },
      { role: "Song", names: "KIYO: \"Nikoensis - Tsuisou\" (opening)" },
    ],
    cast: [
      { name: "Kaida Masashi (protagonist)", jp: "戒田 正士" },
      { name: "Homura Yuuka", jp: "穂村 悠夏", voice: "Chatani Yasura" },
      { name: "Matsukura Asuna", jp: "松倉 明日菜", voice: "Okuyama Ayumi" },
      { name: "Matsukura Ai", jp: "松倉 藍", voice: "Kaneda Mahiru" },
      { name: "Yaguruma Fumino", jp: "八車 文乃", voice: "Kawashima Rino" },
      { name: "Yoshino Amane", jp: "芳野 雨音", voice: "Matsuda Risa" },
    ],
    links: [
      { label: "VNDB", href: "https://vndb.org/v1107" },
      { label: "Wikipedia (ja)", href: "https://ja.wikipedia.org/wiki/%E6%9E%9C%E3%81%A6%E3%81%97%E3%81%AA%E3%81%8F%E9%9D%92%E3%81%84%E3%80%81%E3%81%93%E3%81%AE%E7%A9%BA%E3%81%AE%E4%B8%8B%E3%81%A7%E2%80%A6%E3%80%82" },
    ],
    formats: "/vntools/topcat-tcd3/formats/",
    detect: ["AO_VO.exe", "AO_VO.TSD", "DATA.TCD, DATA2.TCD, DATA3.TCD, DATA4.TCD"],
    files: [
      { file: "DATA2.TCD", holds: "Compiled scripts (.TCT)", count: "660", size: "2.1 MB" },
      { file: "DATA.TCD", holds: "Backgrounds, characters, event pictures, screens (.SPD)", count: "1,467", size: "196 MB" },
      { file: "DATA3.TCD", holds: "Music and sound effects (Ogg Vorbis)", count: "105", size: "95 MB" },
      { file: "DATA4.TCD", holds: "Voices (Ogg Vorbis)", count: "8,593", size: "421 MB" },
      { file: "TITLE.DAT", holds: "Opening movie (MPEG-1)", count: "1", size: "48 MB" },
      { file: "AO_VO.TSD", holds: "Start-up list: the packs to open", count: "1", size: "49 bytes" },
    ],
    works: [
      "Boots like the original from its start-up list and runs its compiled scripts on a reimplemented script machine; automated tests play a published walkthrough to every heroine's true and bad ending, the extra story and the after-stories of the expert clear",
      "The original title with its three bookmarks (栞) and the season select; each bookmark remembers what was decided in each season and changes colour as in the original",
      "The side message window, also written vertically in columns as the original's setting does, and the wide window for events, with ruby, emphasis dots and the original's line breaks",
      "The row of buttons under the window: save, load, quick save and load, system, jump to the next choice, skip, auto, history and hide",
      "The original's settings screen, history, and save and load notebooks",
      "Backgrounds and character pictures with their fades, and the screen effects the scripts use: flashes, quakes and negative",
      "Music, effects and voices, with their loops and fades",
      "The opening movie, decoded by VNTools-rs",
      "CG gallery, music room and scene replay, set up by the game's own extras script; progress and bookmarks are read from the original's SYSTEM.DAT",
      "Translation mods: messages, names and choices in another language, voices kept",
    ],
    missing: [
      "Saves made with the original program cannot be loaded; its progress and bookmarks are read",
      "Settings VNRevival also has (volumes, text speed, auto mode…) are VNRevival's, shown on both settings screens",
      "The opening movie plays the first time the original title is shown, not before VNRevival's menu",
      "A page too large for the original window, with larger text or a translation, gets VNRevival's box and history",
      "Text is drawn in the font chosen in VNRevival's settings, and vertical text uses that font's own vertical forms",
    ],
    shots: [
      { src: "/games/hateshinaku-aoi/seasons.webp", alt: "The season select, with the opening ceremony's summary", caption: "The original season select" },
      { src: "/games/hateshinaku-aoi/yuuka.webp", alt: "Yuuka in front of the school, with her line in the side window", caption: "Yuuka, in the original side window" },
      { src: "/games/hateshinaku-aoi/side-window.webp", alt: "Yuuka speaking, with narration below her line in the side window", caption: "Pages kept in the side window" },
      { src: "/games/hateshinaku-aoi/school.webp", alt: "A teacher in front of the school, with Masashi's line", caption: "Azumi Gakuen" },
      { src: "/games/hateshinaku-aoi/narration.webp", alt: "A schoolgirl in front of the school, with narration in the side window", caption: "Narration, and the row of buttons below" },
      { src: "/games/hateshinaku-aoi/ai.webp", alt: "A schoolgirl in front of the school, with a line from Ai", caption: "Each speaker's name over the line" },
      { src: "/games/hateshinaku-aoi/choice.webp", alt: "A choice of two answers in the side window, on a country road", caption: "Choices in the window" },
    ],
  },
  {
    slug: "snow-radish",
    title: "Snow Radish Vacation",
    original: "Snowラディッシュバケーション!!",
    developer: "0verflow",
    year: 2001,
    edition: "CD edition",
    engine: "OverflowADV3",
    status: "ok",
    statusLabel: "Complete",
    statusNote: "Every command its scripts use and every effect of the original's CPU module is implemented and checked against the original program; tests play a walkthrough to three endings and replay every scene.",
    summary:
      "Kagura and her mother Moegi run the Snow Radish, a drive-in by a road hardly anyone takes any more, deep in snow country. " +
      "Over the winter holiday Moegi's sister Asagi brings her friends to stay, among them Tomaru, the cram-school teacher Kagura once had a crush on. " +
      "The prequel to Summer Radish Vacation, set in the same world as School Days.",
    cover: "/games/snow-radish/kagura.webp",
    sheet: [
      { label: "Title", value: "Snowラディッシュバケーション!! (Snow Radish Vacation!!)" },
      { label: "Developer", value: "0verflow (オーバーフロー)" },
      { label: "Publisher", value: "0verflow" },
      { label: "First release", value: "28 December 2001, 1 CD" },
      { label: "Other editions", value: "Download edition (24 July 2009)" },
      { label: "Supported edition", value: "CD edition (OF_ADV3.EXE of December 2001)" },
      { label: "Platform", value: "Windows" },
      { label: "Resolution", value: "800 × 600, shown at 4:3 in any window; text drawn at the window's resolution" },
      { label: "Language", value: "Japanese; fan translations load in VNRevival as mods" },
      { label: "Voices", value: "Fully voiced" },
      { label: "Play time", value: "Short (about 5 hours)" },
      { label: "Age rating", value: "18+" },
      { label: "Engine", value: "OverflowADV3 (OF_ADV3.EXE), with OverflowADV2's packs" },
      { label: "Related", value: "Prequel to Summer Radish Vacation!! 1 and 2; same world as School Days" },
    ],
    staff: [
      { role: "Scenario", names: "Mathers Numakichi" },
      { role: "Script", names: "Kuzumi Takeyuki" },
      { role: "Graphics", names: "Shizuki Kei, mashue" },
      { role: "Music", names: "Fujiki Kazuhito" },
      { role: "Programming", names: "A,W" },
    ],
    cast: [
      { name: "Inou Kagura (protagonist)", jp: "伊能 神楽", voice: "Haruno Hiyori" },
      { name: "Tomaru", jp: "止" },
      { name: "Inou Moegi", jp: "伊能 萌葱", voice: "Shion Miyabi" },
      { name: "Inou Asagi", jp: "伊能 浅葱", voice: "Ayase Mayu" },
      { name: "Sawagoe Tomoe", jp: "沢越 巴", voice: "Morimoto Reona" },
      { name: "Hazama Hatsuka", jp: "間 初花", voice: "Hinata Yura" },
      { name: "Takatsukasa Arisu", jp: "鷹司 ありす", voice: "Kusayanagi Junko" },
    ],
    links: [
      { label: "VNDB", href: "https://vndb.org/v7054" },
      { label: "Official site (archived)", href: "https://web.archive.org/web/20120219184115/http://www.0verflow.com/html/products/snowradish/index.html" },
    ],
    formats: "/vntools/overflow-adv3/formats/",
    detect: ["OF_ADV3.EXE or OF_ADV3.INI", "PACK/SCRIPT.DAT"],
    files: [
      { file: "PACK/SCRIPT.DAT", holds: "Compiled scripts (.obj)", count: "33", size: "0.4 MB" },
      { file: "PACK/GRAPHIC.DAT", holds: "Backgrounds, event pictures, figures, animations, snow", count: "669", size: "109 MB" },
      { file: "PACK/SOUND.DAT", holds: "Music and sound effects (ADPCM)", count: "123", size: "29 MB" },
      { file: "PACK/VOICE.DAT", holds: "Voices (ADPCM)", count: "4,428", size: "118 MB" },
      { file: "OF_ADV3.INI", holds: "Each speaker's name, font and colour", count: "1", size: "5 KB" },
    ],
    works: [
      "Boots like the original and runs its compiled scripts on a reimplemented script machine; automated tests play a published walkthrough to Kagura's happy ending and the two endings that branch from it, checking the map's clock at every visit, and replay every scene to its end",
      "The original title, whose look changes once you have finished the game, after the opening's snow falling over the logo",
      "The uniform select, each uniform shown under the pointer",
      "The map, with the day, the clock, where each heroine is and how close you are to her, by mouse or with the arrow keys",
      "Messages laid out as the original does: each speaker's style, size and wait marks, its line breaks and four lines a page, in its window with the button bar",
      "The original's choice bars over the stage, with options picked before in green",
      "Backgrounds, event pictures and figures with their tints, and mouths that move with the voice",
      "Every transition, drawn as the original's CPU module draws it: dissolves, mosaic, slides, wipes and figures walking in",
      "Music, effects and voices with the original's fades, at the game's own sound rate",
      "The original's history: the current message in the middle, its bar, voices replayed with a click, and scrolling with the middle button",
      "Scene replay from the scenes the original saved for itself, plus the opening and the staff roll; what was read and picked is taken from the original's SAVE folder",
      "Translation mods: messages, speakers' names, choices and section titles in another language, voices kept",
    ],
    missing: [
      "Saves made with the original program (SAVEALnn.SAV) cannot be loaded; what you read and picked in it is imported, and opens the scenes you reached",
      "The original's gallery and music room could never be reached, so the extras are VNRevival's, filled in as you play",
      "The original title shows only with System → At start set to it; otherwise VNRevival's menu stands in for it",
      "Text is typed at VNRevival's text speed in the font chosen in its settings; larger text takes more pages of the original window",
      "A translation keeps only its line breaks and wraps between words: the original's inline commands apply to Japanese text only",
    ],
    shots: [
      { src: "/games/snow-radish/title.webp", alt: "Snow Radish Vacation's title screen in VNRevival", caption: "The original title screen" },
      { src: "/games/snow-radish/uniform.webp", alt: "Three uniforms to choose from, under PLEASE SELECT UNIFORM", caption: "The uniform select" },
      { src: "/games/snow-radish/kagura.webp", alt: "Kagura in her uniform in front of the snowy drive-in", caption: "Kagura at the Snow Radish" },
      { src: "/games/snow-radish/message.webp", alt: "A line from Kagura in the message window, over a snowy sky", caption: "The original message window" },
      { src: "/games/snow-radish/choice.webp", alt: "A choice of two answers as bars over Kagura", caption: "Choices as bars over the stage" },
      { src: "/games/snow-radish/map.webp", alt: "The map of the drive-in, with the day, the clock and a lit room", caption: "The map, with the day and the clock" },
      { src: "/games/snow-radish/moegi.webp", alt: "Kagura's mother Moegi in a bedroom, with a line in the message window", caption: "Moegi, Kagura's mother" },
      { src: "/games/snow-radish/history.webp", alt: "The original's history over the snowy sky, with its bar of buttons", caption: "The original's history" },
    ],
  },
];
