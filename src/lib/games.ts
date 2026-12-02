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
    status: "wip",
    statusLabel: "Playable",
    summary:
      "Kei finds it easier to talk to people online than face to face. Every night he chats with EVE, until he finds out " +
      "she is his classmate Midori, who has fallen for his online self, A,W. Set in the same world as School Days.",
    cover: "/img/game.png",
    sheet: [
      { label: "Title", value: "PureMail -ピュアメール-" },
      { label: "Developer", value: "0verflow (オーバーフロー)" },
      { label: "Publisher", value: "0verflow; later editions by AiCherry and GAOH" },
      { label: "First release", value: "25 August 2000, 2 CDs" },
      { label: "Supported edition", value: "DVD edition (PureMail DVD版), 1 DVD, 2 April 2003" },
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
      "The original title menu, with its variants and hover pictures, and messages with speaker colours and voices",
      "Choices, backgrounds, and character sprites placed left, centre or right, tinted for evening and night, moving their mouth while they speak",
      "Transitions with the original timings: cross-fade, the patterned wipes most scene changes use, and the \"morning light\" wipe",
      "Music, sound effects and voices, with their fade-outs",
      "The in-game PC: chat client, mailer, letters, taskbar clock and pop-up animations",
      "The opening movie, the calendar's voices and each ending's staff roll",
      "CG gallery, music room and scene replay, reading progress from the original's saves",
      "Translation mods: the text in another language, with the characters' names in it, voices kept",
    ],
    missing: [
      "Fonts and colours inside the PC's windows are approximations",
      "Saves made with the original program cannot be loaded",
    ],
    shots: [
      { src: "/games/pure-mail/title.webp", alt: "Pure Mail's title screen in VNRevival", caption: "The original title screen" },
      { src: "/games/pure-mail/prologue.webp", alt: "The hero's room in the prologue, with a message", caption: "The prologue" },
      { src: "/games/pure-mail/chat.webp", alt: "A chat with EVE on the in-game PC", caption: "Chatting with EVE on the in-game PC" },
      { src: "/img/game.png", alt: "Pure Mail running in VNRevival", caption: "Characters, voices and the original timings" },
    ],
  },
];
