# Translating a game

A translation for VNRevival is a **mod**: a folder with the game's text
in another language, as standard PO files, and a small `mod.json` that
names it. VNRevival reads it next to the game and shows the translated
text in place of the Japanese one. The game's own files are never
changed, so a translation can use any character (`á`, `ñ`, `ü`, `ç`…),
and the voices, pictures and music stay the original ones.

This guide takes **Pure Mail** from its scripts to a translation you can
play: export the text with VNTools-rs, translate it, check it, and
install it in VNRevival. You do not need to know how to program.

## What you need

* **Your copy of Pure Mail** (DVD edition), installed or copied to your
  computer: the folder that holds `PMAIL.EXE` and `PACK/`. The text is
  in `PACK/SCRIPT.DAT`.
* **[VNRevival](/#download) 0.5.0 or newer**, to play the translation
  (0.6.0 or newer for Large PonPon, 0.10.0 or newer for 果てしなく青い,
  1.0.0 or newer for Snow Radish Vacation, 1.1.0 or newer for 妹でいこう！,
  1.2.0 or newer for ぷれじゃ〜ボックス, 1.3.0 or newer for
  サマー・ラディッシュ・バケーション！！, 1.5.0 or newer for サマーラディッシュ２, 1.6.0 or newer for
  マジカル★ユニティー).
* **The `vntools` command** from [VNTools-rs](/vntools/), to export and
  check the text:
  1. Download the package for your system from VNTools-rs's
     [latest release](https://github.com/Yamato6/VNTools-rs/releases/latest)
     and extract it. On Linux take the `.tar.gz`: the AppImage has only
     the window. Nothing has to be installed.
  2. Open a terminal in the folder that holds `vntools` (`vntools.exe` on
     Windows), or put that folder in your `PATH`, and check that it works
     with `vntools --help`. If the system warns about it the first time,
     [VNTools-rs's manual](/vntools/manual/#installing) tells what to do.
  3. Or build it with Rust 1.95 or newer from [rustup.rs](https://rustup.rs/):

     ```sh
     cargo install --git https://github.com/Yamato6/VNTools-rs vntools-cli
     ```

  The VNTools window in the same package can export and check the text
  too, from its *Text…* button; this guide uses the command.
* **A PO editor.** [Poedit](https://poedit.net/) is free and simple;
  Lokalize and OmegaT work too, and Weblate or Crowdin let a team
  translate together in the browser. Any text editor that saves UTF-8
  also works.

## 1. Export the text

Make a folder for your translation, open a terminal in it and run
(with your game's folder in place of `<game>`):

```sh
vntools adv2 text export "<game>/PACK/SCRIPT.DAT" --output text --lang es
```

For example, on Windows:

```sh
vntools adv2 text export "D:\Games\PMAILDVD\PACK\SCRIPT.DAT" --output text --lang es
```

```text
exported 86561 texts from 382 scripts to text
```

`text/` now holds one PO file per script (`start.po`, `pmail.po`,
`hiro01.po`…): 382 files with 86 561 texts. `--lang` is the code of
the language you translate into (`es`, `en`, `pt_BR`…); it is written in
each file's header so editors pick the right spelling checker.

The command never overwrites PO files that already exist, so it cannot
erase your work by accident. `--force` overwrites them: only use it on
an empty or throwaway folder.

## 2. What is in a PO file

Each text of the game is one **message**. With invented text, a few of
them look like this:

```po
#. speaker
#: hiro05.obj:63
msgctxt "hiro05:212"
msgid "【$N0】"
msgstr ""

#. dialogue
#. speaker: 【$N0】
#: hiro05.obj:69
msgctxt "hiro05:9"
msgid "今日はいい天気だな。"
msgstr ""

#. chat
#: hiro05.obj:140
msgctxt "hiro05:31"
msgid "$H0さん、こんばんは！"
msgstr ""
```

| Line | What it is | What you do |
|---|---|---|
| `#.` | How the text is shown (its role) and, for dialogue, who says it | Read it; editors show it as a note |
| `#:` | The script that uses the text | Nothing |
| `msgctxt` | Where the text goes: `hiro05:9` is text 9 of `hiro05.obj` | **Leave it as it is** |
| `msgid` | The original Japanese text | **Leave it as it is** |
| `msgstr` | Your translation | Write here |

The roles tell you where each text appears, which helps with length and
tone:

| Role | Where it appears |
|---|---|
| `dialogue` | The message window: narration and spoken lines (40 001 of them) |
| `speaker` | The name above a message, like `【$N0】` |
| `choice` | An option of a choice |
| `chat` | A line in the in-game PC's chat (8 392) |
| `mail`, `letter` | E-mails and letters on the in-game PC |
| `label` | Labels on screen, such as a mail's subject, sender and date |
| `date`, `clock` | The in-game date, and the clock on the PC's taskbar |
| `chapter` | The name of the current branch, shown in the save slots |
| `history` | Text that only appears in the message history |

Speaker names are repeated in each script that uses them; a PO editor's
translation memory suggests them again once you have translated them.

## 3. Translate

Open a PO file in your editor, and write each translation in `msgstr`.
You can work in any order and in as many sessions as you like: messages
left empty are shown in Japanese, so a partial translation can already
be played.

Rules to keep the game working:

* **Keep the placeholders.** `$M0` is the hero's family name, `$N0` his
  given name and `$H0` his chat handle; the game puts the player's names
  there. They may move inside the sentence (`$H0さん、こんばんは！` →
  `¡Buenas noches, $H0!`), but must not be dropped or translated.
* **Line breaks.** The message window wraps lines by itself, between
  words. In chat, mail and labels, `\n` (a backslash and `n`) starts a
  new line, as in the original; a line break typed in the editor works
  the same way.
* **Fuzzy means unused.** Editors mark guessed or doubtful translations
  as *fuzzy* (*needs work* in Poedit). The game ignores them and shows
  the original until you confirm them.
* **Do not edit `msgctxt` or `msgid`.** They tell VNRevival where each
  text goes, and let it notice a translation made for another version of
  the game.

The full rules are in [VNTools-rs's guide](/vntools/overflow-adv2/#translating).

## 4. Check it

Check your folder against the game whenever you like:

```sh
vntools adv2 text check "<game>/PACK/SCRIPT.DAT" text
```

It prints the progress of each script you have started, the total, and
every problem it finds, such as a lost placeholder:

```text
hiro05:212: placeholders [] differ from the original's ["$N0"]
hiro05           2 / 156     1%
translated 2 of 86561 texts (0%) in 1 scripts
error: 1 problems found
```

Here `【$N0】` was translated as `【Kei】`, so the hero's name would not
change with the player's choice: the fix is to keep `【$N0】`. With no
problems, the last line is the total and nothing else.

## 5. Make it a mod

Next to the `text/` folder, create a file named `mod.json`:

```text
my-translation/
  mod.json
  text/
    start.po
    pmail.po
    …
```

```json
{
  "name": "Español",
  "language": "es",
  "author": "Your name",
  "version": "0.1",
  "description": "Spanish translation of Pure Mail."
}
```

Only `name` is required; it is what players choose in the settings,
followed by `version`. Save the file as UTF-8.

A translation can also give the characters' names in its language: the
hero's default names, EVE's cousin, and the other chat handles. Add a
`names` section as shown in [the manual](/manual/#translations). The
readings of the hero's name stay Japanese, because the voices say them.

## 6. Play it in VNRevival

1. Open VNRevival, go to *Settings → Game* and look under the
   *Translation* row: it shows the mods folder of Pure Mail. It is
   `mods/adv2-pure-mail/` inside VNRevival's user folder, for example
   `%APPDATA%\VNRevival\mods\adv2-pure-mail\` on Windows.
2. Copy your `my-translation` folder into it.
3. Back in *Settings → Game*, click *Translation* (or use the arrow
   keys) until your translation is shown. The change applies from the
   next line of text and is remembered.

While you are still translating, you can skip the copying: start
VNRevival from a terminal and point it at the folder that holds your
mod:

```sh
vnrevival run "<game>" --mods "<folder that holds my-translation>"
```

Started from a terminal, VNRevival also prints the problems it finds in
a mod: a PO file it cannot read, or a text made for another version of
the game. After editing a PO file, open the game again to see the
change.

## 7. Share it

Zip the `my-translation` folder and publish it. Players unzip it into
their mods folder (step 6) and choose it in the settings; they need
their own copy of the game, as for any game in VNRevival.

A translation is your own work, but it contains the game's script.
Share only the PO files and `mod.json`, never the game's files, and
respect the wishes of the game's rights holders.

## Other games

VNTools-rs can also export the text of **Large PonPon**, with
`vntools lpp text export` and `vntools lpp text check` (182 files,
11 605 texts); its rules are in the
[overflow-lpp guide](/vntools/overflow-lpp/#translating). VNRevival 0.6.0
and newer load them like Pure Mail's: a folder with `mod.json` and the
PO files, in the mods folder that *Settings → Game* shows for Large
PonPon.

It exports the text of **果てしなく青い、この空の下で…。** too, from
`DATA2.TCD` in the game's folder, with `vntools tcd3 text export` and
`vntools tcd3 text check` (645 files, 27 911 texts: messages, speaker
names and choices). Ruby, emphasis dots and the game's inline commands
such as `@CR` are explained in the
[topcat-tcd3 guide](/vntools/topcat-tcd3/#translating). The speaker
names are translated once, in `init.po`, so its `mod.json` needs no
`names`. VNRevival 0.10.0 and newer load it from the mods folder that
*Settings → Game* shows for 果てしなく青い.

It also exports the text of **Snow Radish Vacation**, from the same
`PACK/SCRIPT.DAT` as Pure Mail's, with `vntools adv3 text export` and
`vntools adv3 text check` (30 files, 13 409 texts: messages, speaker
names, choices and the titles of the sections, which are also the names
of the scenes in the extras). The game's inline commands only apply to
Japanese text: a translation is shown as written, keeps its line breaks
and wraps between words, as the [manual](/manual/#translations)
explains. Its `mod.json` needs no `names` either. VNRevival 1.0.0 and
newer load it from `mods/adv3-snow-radish-vacation/`, the folder that
*Settings → Game* shows for Snow Radish Vacation.

And it exports the text of **妹でいこう！**, from `pack/SCRIPT.cmp` in
the game's folder, with `vntools mainsystem text export` and
`vntools mainsystem text check` (166 files, 202 120 texts: messages,
the speaker's name of each message, and choices). The main characters'
names are pictures in the original; when a name is translated,
VNRevival writes it in their place, so its `mod.json` needs no `names`
either. VNRevival 1.1.0 and newer load it from `mods/mainsystem/`, the
folder that *Settings → Game* shows for 妹でいこう！.

It exports the text of **ぷれじゃ〜ボックス** as well, from `pack/SCRIPT.DAT`
in the game's folder, with the same `vntools adv2 text export` and
`vntools adv2 text check` as Pure Mail's (73 files, 20 781 texts:
messages, speaker names, choices, the quiz's questions and answers and
the typing game's words). A translation is shown as written, without
the original's inline commands, and wraps between words. A word of the
typing game written as `<漢字:かな>` is still shown as its kanji and
typed as its reading; a word in Latin letters is typed letter by
letter. In `mod.json`, `names` can give the hero's `surname` and `given`
name, and under `pure_mail` the names of the Pure Mail side story, as
the [manual](/manual/#translations) explains. VNRevival 1.2.0 and newer
load it from `mods/pbox/`, the folder that *Settings → Game* shows for
ぷれじゃ〜ボックス.

Last, it exports the text of **サマー・ラディッシュ・バケーション！！**
(Ver1.1), from `PACK/SCRIPT.cmp` in the game's folder, with the same
`vntools mainsystem text export` and `vntools mainsystem text check` as
妹でいこう！'s (150 files, 11 927 texts: messages and choices). Its
scripts are XML, and each text is found by its number in them. The
speakers' names are pictures and are not in the PO files. The hero's
names are written in the messages as `*0` (surname) and `*1` (given
name): keep them where the name goes. In `mod.json`, `names` can give
the hero's `surname` and `given` name; the voices still say his name, as
the [manual](/manual/#translations) explains. VNRevival 1.3.0 and newer
load it from `mods/summer-radish/`, the folder that *Settings → Game*
shows for サマー・ラディッシュ・バケーション！！.

Its sequel, **サマーラディッシュ２**, is exported the same way, from
`PACK/SCRIPT.cmp` in its folder. The game ships update packs beside the
main ones, and `SCRIPT000.cmp` holds most of the scripts it actually
plays: given `SCRIPT.cmp`, `vntools mainsystem text export` and
`vntools mainsystem text check` read the update pack first, as the game
does (56 files, 10 666 texts: messages and choices). The speakers' names
are pictures, as in the first game, and there are no hero's names, so
its `mod.json` needs no `names`. VNRevival 1.5.0 and newer load it from
`mods/summer-radish2/`, the folder that *Settings → Game* shows for
サマーラディッシュ２. It needs `vntools` 1.2.0 or newer.

**マジカル★ユニティー** has no scripts: its scenes and their lines are
in the game's module, `module/M-UNITY.sdll`, and its quiz in
`PACK/QUIZ.cmp`. Give `vntools mainsystem text export` and
`vntools mainsystem text check` the game's folder, the one that holds
`PACK/` and `module/`, and they write two files: `data.po`, the 499
questions and their four answers (keyed `QUIZnnnn/QUESTION` and
`QUIZnnnn/ANSER0` to `3`), and `m-unity.po`, the scenes' lines and the
speakers' names (2 552 texts in all). A question may take three lines
at most; an answer or a scene's line, one. The quiz keeps the
original's layout, so keep the answers short. It needs `vntools` 1.3.0
or newer; VNRevival 1.6.0 and newer load it from `mods/magical-unity/`,
the folder that *Settings → Game* shows for マジカル★ユニティー.
