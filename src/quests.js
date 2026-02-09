// Bilingual quest data – shortcuts are universal, descriptions are localized
// Structure: { de: "...", en: "..." } for all user-facing text

export const WEEKS = [
  {
    title: { de: "Überleben & Orientierung", en: "Survival & Orientation" },
    icon: "🧭",
    colorKey: "blue",
    days: [
      {
        title: { de: "Das Fundament", en: "The Foundation" },
        desc: { de: "Die 3 wichtigsten Shortcuts lernen", en: "Learn the 3 most important shortcuts" },
        quests: [
          { type: "learn", shortcut: "Super + Space", action: { de: "Application Launcher", en: "Application Launcher" }, xp: 10 },
          { type: "learn", shortcut: "Super + Alt + Space", action: { de: "Omarchy Menü", en: "Omarchy Menu" }, xp: 10 },
          { type: "learn", shortcut: "Super + Return", action: { de: "Terminal öffnen", en: "Open terminal" }, xp: 10 },
          { type: "quiz", question: { de: "Wie öffnest du den Application Launcher?", en: "How do you open the Application Launcher?" }, answer: "Super + Space", options: ["Super + Return", "Super + Space", "Ctrl + Space", "Alt + Space"], xp: 20 },
          { type: "challenge", text: { de: "Öffne Terminal, Browser und Dateimanager – nur per Tastatur!", en: "Open terminal, browser and file manager – keyboard only!" }, xp: 30 },
        ],
      },
      {
        title: { de: "Fenster-Basics", en: "Window Basics" },
        desc: { de: "Fenster schließen, bewegen und tauschen", en: "Close, move and swap windows" },
        quests: [
          { type: "learn", shortcut: "Super + W", action: { de: "Fenster schließen", en: "Close window" }, xp: 10 },
          { type: "learn", shortcut: "Super + Arrow", action: { de: "Fokus wechseln", en: "Move focus" }, xp: 10 },
          { type: "learn", shortcut: "Super + Shift + Arrow", action: { de: "Fenster tauschen", en: "Swap windows" }, xp: 10 },
          { type: "learn", shortcut: "Super + J", action: { de: "Layout wechseln (H/V)", en: "Toggle layout (H/V)" }, xp: 10 },
          { type: "quiz", question: { de: "Wie schließt du ein Fenster?", en: "How do you close a window?" }, answer: "Super + W", options: ["Alt + F4", "Super + W", "Ctrl + W", "Super + Q"], xp: 20 },
          { type: "challenge", text: { de: "Öffne 3 Fenster, ordne sie um und schließe sie – alles per Tastatur!", en: "Open 3 windows, rearrange and close them – all by keyboard!" }, xp: 30 },
        ],
      },
      {
        title: { de: "Workspaces", en: "Workspaces" },
        desc: { de: "Zwischen Arbeitsbereichen navigieren", en: "Navigate between workspaces" },
        quests: [
          { type: "learn", shortcut: "Super + 1/2/3/4", action: { de: "Zu Workspace springen", en: "Jump to workspace" }, xp: 10 },
          { type: "learn", shortcut: "Shift + Super + 1/2/3/4", action: { de: "Fenster verschieben", en: "Move window to workspace" }, xp: 10 },
          { type: "learn", shortcut: "Super + Alt + Tab", action: { de: "Nächster Workspace", en: "Next workspace" }, xp: 10 },
          { type: "quiz", question: { de: "Wie verschiebst du ein Fenster zu Workspace 3?", en: "How do you move a window to workspace 3?" }, answer: "Shift + Super + 3", options: ["Super + 3", "Shift + Super + 3", "Ctrl + 3", "Alt + 3"], xp: 20 },
          { type: "challenge", text: { de: "WS1 = Terminal, WS2 = Browser, WS3 = Editor einrichten. Flüssig wechseln!", en: "Set up WS1 = Terminal, WS2 = Browser, WS3 = Editor. Switch fluently!" }, xp: 30 },
        ],
      },
      {
        title: { de: "Clipboard Mastery", en: "Clipboard Mastery" },
        desc: { de: "Einheitliches Copy & Paste überall", en: "Unified copy & paste everywhere" },
        quests: [
          { type: "learn", shortcut: "Super + C", action: { de: "Kopieren", en: "Copy" }, xp: 10 },
          { type: "learn", shortcut: "Super + V", action: { de: "Einfügen", en: "Paste" }, xp: 10 },
          { type: "learn", shortcut: "Super + X", action: { de: "Ausschneiden", en: "Cut" }, xp: 10 },
          { type: "learn", shortcut: "Super + Ctrl + V", action: { de: "Clipboard-Verlauf", en: "Clipboard history" }, xp: 10 },
          { type: "quiz", question: { de: "Wie öffnest du den Clipboard-Verlauf?", en: "How do you open the clipboard history?" }, answer: "Super + Ctrl + V", options: ["Super + V", "Super + Ctrl + V", "Ctrl + Shift + V", "Super + Alt + V"], xp: 20 },
          { type: "challenge", text: { de: "Kopiere Text aus dem Browser ins Terminal über den Clipboard-Verlauf!", en: "Copy text from browser to terminal via clipboard history!" }, xp: 30 },
        ],
      },
      {
        title: { de: "App-Shortcuts", en: "App Shortcuts" },
        desc: { de: "Apps blitzschnell starten", en: "Launch apps instantly" },
        quests: [
          { type: "learn", shortcut: "Super + Shift + B", action: { de: "Browser", en: "Browser" }, xp: 10 },
          { type: "learn", shortcut: "Super + Shift + F", action: { de: "Dateimanager", en: "File manager" }, xp: 10 },
          { type: "learn", shortcut: "Super + N", action: { de: "Neovim", en: "Neovim" }, xp: 10 },
          { type: "learn", shortcut: "Super + M", action: { de: "Spotify", en: "Spotify" }, xp: 10 },
          { type: "learn", shortcut: "Super + Shift + T", action: { de: "btop (Activity Monitor)", en: "btop (Activity Monitor)" }, xp: 10 },
          { type: "quiz", question: { de: "Wie startest du den Browser?", en: "How do you launch the browser?" }, answer: "Super + Shift + B", options: ["Super + B", "Super + Shift + B", "Ctrl + B", "Alt + B"], xp: 20 },
        ],
      },
      {
        title: { de: "Fenster-Feintuning", en: "Window Fine-Tuning" },
        desc: { de: "Floating, Fullscreen, Größen anpassen", en: "Floating, fullscreen, resize" },
        quests: [
          { type: "learn", shortcut: "Super + T", action: { de: "Tiling / Floating", en: "Tiling / Floating" }, xp: 10 },
          { type: "learn", shortcut: "F11", action: { de: "Vollbild", en: "Fullscreen" }, xp: 10 },
          { type: "learn", shortcut: "Super + O", action: { de: "Sticky Floating", en: "Sticky Floating" }, xp: 10 },
          { type: "learn", shortcut: "Super + Equal/Minus", action: { de: "Fenster vergrößern/verkleinern", en: "Grow/shrink window" }, xp: 10 },
          { type: "quiz", question: { de: "Wie machst du ein Fenster floating?", en: "How do you make a window floating?" }, answer: "Super + T", options: ["Super + F", "Super + T", "Super + O", "Alt + T"], xp: 20 },
          { type: "challenge", text: { de: "Mach ein Terminal floating, schieb es rum, dann zurück zu Tiling!", en: "Make a terminal floating, move it around, then back to tiling!" }, xp: 30 },
        ],
      },
      {
        title: { de: "🏆 Woche 1 Boss", en: "🏆 Week 1 Boss" },
        desc: { de: "Alles zusammen – ohne Cheat Sheet!", en: "Everything combined – no cheat sheet!" },
        quests: [
          { type: "quiz", question: { de: "Application Launcher öffnen?", en: "Open Application Launcher?" }, answer: "Super + Space", options: ["Super + Space", "Super + Return", "Super + Alt + Space", "Ctrl + Space"], xp: 15 },
          { type: "quiz", question: { de: "Fenster zu Workspace 2 verschieben?", en: "Move window to workspace 2?" }, answer: "Shift + Super + 2", options: ["Super + 2", "Shift + Super + 2", "Alt + 2", "Ctrl + 2"], xp: 15 },
          { type: "quiz", question: { de: "Clipboard-Verlauf öffnen?", en: "Open clipboard history?" }, answer: "Super + Ctrl + V", options: ["Super + V", "Super + Ctrl + V", "Ctrl + V", "Super + Alt + V"], xp: 15 },
          { type: "quiz", question: { de: "Browser starten?", en: "Launch browser?" }, answer: "Super + Shift + B", options: ["Super + B", "Super + Shift + B", "Ctrl + Shift + B", "Alt + B"], xp: 15 },
          { type: "quiz", question: { de: "Fenster schließen?", en: "Close window?" }, answer: "Super + W", options: ["Alt + F4", "Super + Q", "Super + W", "Ctrl + W"], xp: 15 },
          { type: "challenge", text: { de: "Kompletter Workflow: Terminal → Browser → Dateimanager, umsortieren, WS wechseln, alles schließen!", en: "Full workflow: Terminal → Browser → File manager, rearrange, switch WS, close all!" }, xp: 50 },
        ],
      },
    ],
  },
  {
    title: { de: "Terminal & Shell Power", en: "Terminal & Shell Power" },
    icon: "⚡",
    colorKey: "green",
    days: [
      {
        title: { de: "Ghostty Basics", en: "Ghostty Basics" },
        desc: { de: "Tabs & Splits im Terminal meistern", en: "Master terminal tabs & splits" },
        quests: [
          { type: "learn", shortcut: "Ctrl + Shift + T", action: { de: "Neuer Tab", en: "New tab" }, xp: 10 },
          { type: "learn", shortcut: "Ctrl + Shift + E", action: { de: "Split unten", en: "Split below" }, xp: 10 },
          { type: "learn", shortcut: "Ctrl + Shift + O", action: { de: "Split rechts", en: "Split right" }, xp: 10 },
          { type: "learn", shortcut: "Ctrl + Alt + Arrows", action: { de: "Zwischen Splits", en: "Navigate splits" }, xp: 10 },
          { type: "learn", shortcut: "Alt + 1/2/3", action: { de: "Zu Tab springen", en: "Jump to tab" }, xp: 10 },
          { type: "quiz", question: { de: "Wie erstellst du einen Split rechts?", en: "How do you create a split on the right?" }, answer: "Ctrl + Shift + O", options: ["Ctrl + Shift + E", "Ctrl + Shift + O", "Ctrl + O", "Super + O"], xp: 20 },
        ],
      },
      {
        title: { de: "Fuzzy Finding", en: "Fuzzy Finding" },
        desc: { de: "Dateien und Befehle blitzschnell finden", en: "Find files and commands instantly" },
        quests: [
          { type: "learn", shortcut: "ff", action: { de: "Fuzzy File Finder", en: "Fuzzy File Finder" }, xp: 10 },
          { type: "learn", shortcut: "Ctrl + R", action: { de: "Befehlsverlauf durchsuchen", en: "Search command history" }, xp: 10 },
          { type: "quiz", question: { de: "Wie durchsuchst du deinen Befehlsverlauf?", en: "How do you search command history?" }, answer: "Ctrl + R", options: ["Ctrl + H", "Ctrl + R", "Ctrl + F", "Alt + R"], xp: 20 },
          { type: "challenge", text: { de: "Finde 3 Dateien mit ff und einen alten Befehl mit Ctrl+R!", en: "Find 3 files with ff and an old command with Ctrl+R!" }, xp: 30 },
        ],
      },
      {
        title: { de: "Smart Navigation", en: "Smart Navigation" },
        desc: { de: "Zoxide & ripgrep für schnelle Navigation", en: "Zoxide & ripgrep for fast navigation" },
        quests: [
          { type: "learn", shortcut: "cd <partial>", action: { de: "Zoxide Smart-Jump", en: "Zoxide smart jump" }, xp: 10 },
          { type: "learn", shortcut: "rg <text>", action: { de: "ripgrep Textsuche", en: "ripgrep text search" }, xp: 10 },
          { type: "learn", shortcut: "bat <file>", action: { de: "cat mit Highlighting", en: "cat with highlighting" }, xp: 10 },
          { type: "quiz", question: { de: "Welches Tool ersetzt cd mit Smart-Matching?", en: "Which tool replaces cd with smart matching?" }, answer: "Zoxide", options: ["fzf", "Zoxide", "ripgrep", "bat"], xp: 20 },
          { type: "challenge", text: { de: "Durchsuche ein Projekt mit rg und öffne den Treffer mit bat!", en: "Search a project with rg and view the match with bat!" }, xp: 30 },
        ],
      },
      {
        title: { de: "Lazygit", en: "Lazygit" },
        desc: { de: "Git ohne die Kommandozeile", en: "Git without the command line" },
        quests: [
          { type: "learn", shortcut: "lazygit", action: { de: "Git-TUI starten", en: "Start Git TUI" }, xp: 10 },
          { type: "learn", shortcut: "Tab", action: { de: "Zwischen Panels", en: "Switch panels" }, xp: 10 },
          { type: "learn", shortcut: "Space", action: { de: "Dateien stagen", en: "Stage files" }, xp: 10 },
          { type: "learn", shortcut: "c", action: { de: "Commit erstellen", en: "Create commit" }, xp: 10 },
          { type: "learn", shortcut: "p", action: { de: "Push", en: "Push" }, xp: 10 },
          { type: "challenge", text: { de: "Ändere eine Datei, stage, committe und pushe – alles in Lazygit!", en: "Change a file, stage, commit and push – all in Lazygit!" }, xp: 40 },
        ],
      },
      {
        title: { de: "Shell Tools", en: "Shell Tools" },
        desc: { de: "Eingebaute Helfer nutzen", en: "Use built-in helpers" },
        quests: [
          { type: "learn", shortcut: "compress / decompress", action: { de: "tar.gz erstellen/entpacken", en: "Create/extract tar.gz" }, xp: 10 },
          { type: "learn", shortcut: "img2jpg <image>", action: { de: "Bild konvertieren", en: "Convert image" }, xp: 10 },
          { type: "learn", shortcut: "eza", action: { de: "Modernes ls", en: "Modern ls" }, xp: 10 },
          { type: "learn", shortcut: "c", action: { de: "OpenCode (AI) starten", en: "Start OpenCode (AI)" }, xp: 10 },
          { type: "challenge", text: { de: "Komprimiere einen Ordner und dekomprimiere ihn wieder!", en: "Compress a folder and decompress it again!" }, xp: 30 },
        ],
      },
      {
        title: { de: "🏆 Woche 2 Boss", en: "🏆 Week 2 Boss" },
        desc: { de: "Terminal-Meister Prüfung", en: "Terminal Master Exam" },
        quests: [
          { type: "quiz", question: { de: "Split rechts im Terminal?", en: "Split right in terminal?" }, answer: "Ctrl + Shift + O", options: ["Ctrl + Shift + O", "Ctrl + Shift + E", "Ctrl + O", "Super + O"], xp: 15 },
          { type: "quiz", question: { de: "Befehlsverlauf durchsuchen?", en: "Search command history?" }, answer: "Ctrl + R", options: ["Ctrl + R", "Ctrl + H", "Ctrl + F", "Alt + H"], xp: 15 },
          { type: "quiz", question: { de: "Was macht der Befehl rg?", en: "What does the rg command do?" }, answer: { de: "Textsuche in Dateien", en: "Search text in files" }, options: { de: ["Dateien löschen", "Textsuche in Dateien", "Git Reset", "Dateien komprimieren"], en: ["Delete files", "Search text in files", "Git reset", "Compress files"] }, xp: 15 },
          { type: "quiz", question: { de: "Wie startest du OpenCode?", en: "How do you start OpenCode?" }, answer: "c", options: ["opencode", "c", "ai", "oc"], xp: 15 },
          { type: "challenge", text: { de: "2 Splits, in einem ff, im anderen rg, dann Lazygit!", en: "2 splits, ff in one, rg in the other, then Lazygit!" }, xp: 50 },
        ],
      },
    ],
  },
  {
    title: { de: "Neovim Grundlagen", en: "Neovim Fundamentals" },
    icon: "📝",
    colorKey: "purple",
    days: [
      {
        title: { de: "Vim Survival", en: "Vim Survival" },
        desc: { de: "Die 3 Modi verstehen und überleben", en: "Understand the 3 modes and survive" },
        quests: [
          { type: "learn", shortcut: "i", action: { de: "Insert Mode", en: "Insert mode" }, xp: 10 },
          { type: "learn", shortcut: "Esc", action: { de: "Normal Mode", en: "Normal mode" }, xp: 10 },
          { type: "learn", shortcut: ":wq", action: { de: "Speichern & Beenden", en: "Save & quit" }, xp: 10 },
          { type: "learn", shortcut: ":q!", action: { de: "Beenden ohne Speichern", en: "Quit without saving" }, xp: 10 },
          { type: "quiz", question: { de: "Wie verlässt du den Insert Mode?", en: "How do you exit Insert mode?" }, answer: "Esc", options: ["Ctrl + C", "Esc", "q", "Alt + I"], xp: 20 },
          { type: "challenge", text: { de: "Erstelle eine Datei, schreibe 5 Zeilen, speichere und beende!", en: "Create a file, write 5 lines, save and quit!" }, xp: 30 },
        ],
      },
      {
        title: { de: "Vim Bewegung", en: "Vim Movement" },
        desc: { de: "Ohne Pfeiltasten navigieren", en: "Navigate without arrow keys" },
        quests: [
          { type: "learn", shortcut: "h/j/k/l", action: { de: "Links/Unten/Oben/Rechts", en: "Left/Down/Up/Right" }, xp: 10 },
          { type: "learn", shortcut: "w / b", action: { de: "Wort vor / zurück", en: "Word forward / back" }, xp: 10 },
          { type: "learn", shortcut: "0 / $", action: { de: "Zeilenanfang / -ende", en: "Line start / end" }, xp: 10 },
          { type: "learn", shortcut: "gg / G", action: { de: "Dateianfang / -ende", en: "File start / end" }, xp: 10 },
          { type: "quiz", question: { de: "Wie springst du zum Dateiende?", en: "How do you jump to end of file?" }, answer: "G", options: ["gg", "G", "End", "Ctrl + End"], xp: 20 },
        ],
      },
      {
        title: { de: "Vim Bearbeiten", en: "Vim Editing" },
        desc: { de: "Löschen, Kopieren, Einfügen", en: "Delete, copy, paste" },
        quests: [
          { type: "learn", shortcut: "dd", action: { de: "Zeile löschen", en: "Delete line" }, xp: 10 },
          { type: "learn", shortcut: "yy", action: { de: "Zeile kopieren (yank)", en: "Copy line (yank)" }, xp: 10 },
          { type: "learn", shortcut: "p", action: { de: "Einfügen (paste)", en: "Paste" }, xp: 10 },
          { type: "learn", shortcut: "u / Ctrl+R", action: { de: "Undo / Redo", en: "Undo / Redo" }, xp: 10 },
          { type: "learn", shortcut: "o / O", action: { de: "Neue Zeile unten / oben", en: "New line below / above" }, xp: 10 },
          { type: "quiz", question: { de: "Wie löschst du eine komplette Zeile?", en: "How do you delete a full line?" }, answer: "dd", options: ["del", "dd", "Ctrl + D", "D"], xp: 20 },
        ],
      },
      {
        title: { de: "LazyVim Navigation", en: "LazyVim Navigation" },
        desc: { de: "Dateien finden und navigieren", en: "Find and navigate files" },
        quests: [
          { type: "learn", shortcut: "Space Space", action: { de: "Fuzzy File Find", en: "Fuzzy file find" }, xp: 10 },
          { type: "learn", shortcut: "Space E", action: { de: "File Tree an/aus", en: "Toggle file tree" }, xp: 10 },
          { type: "learn", shortcut: "Space S G", action: { de: "Grep in allen Dateien", en: "Grep all files" }, xp: 10 },
          { type: "learn", shortcut: "Ctrl + W W", action: { de: "Sidebar ↔ Editor", en: "Sidebar ↔ Editor" }, xp: 10 },
          { type: "quiz", question: { de: "Wie öffnest du den Fuzzy File Finder?", en: "How do you open fuzzy file find?" }, answer: "Space Space", options: ["Ctrl + P", "Space Space", "Space F", "Ctrl + F"], xp: 20 },
          { type: "challenge", text: { de: "Öffne ein Projekt, finde 3 Dateien per Fuzzy Search!", en: "Open a project, find 3 files via fuzzy search!" }, xp: 30 },
        ],
      },
      {
        title: { de: "LazyVim Tabs & Git", en: "LazyVim Tabs & Git" },
        desc: { de: "Dateien und Git in Neovim", en: "Files and Git in Neovim" },
        quests: [
          { type: "learn", shortcut: "Shift + H / L", action: { de: "Tab links / rechts", en: "Tab left / right" }, xp: 10 },
          { type: "learn", shortcut: "Space B D", action: { de: "Tab schließen", en: "Close tab" }, xp: 10 },
          { type: "learn", shortcut: "Space G G", action: { de: "Lazygit in Neovim", en: "Lazygit in Neovim" }, xp: 10 },
          { type: "learn", shortcut: "A / D / R", action: { de: "Datei anlegen / löschen / umbenennen", en: "Create / delete / rename file" }, xp: 10 },
          { type: "quiz", question: { de: "Wie öffnest du Lazygit in Neovim?", en: "How do you open Lazygit in Neovim?" }, answer: "Space G G", options: ["Space G", "Space G G", ":Git", "Ctrl + G"], xp: 20 },
          { type: "challenge", text: { de: "Datei im File Tree erstellen, bearbeiten, committen!", en: "Create file in file tree, edit it, commit!" }, xp: 40 },
        ],
      },
      {
        title: { de: "🏆 Woche 3 Boss", en: "🏆 Week 3 Boss" },
        desc: { de: "Neovim-Prüfung", en: "Neovim Exam" },
        quests: [
          { type: "quiz", question: { de: "Wie wechselst du in den Insert Mode?", en: "How do you enter Insert mode?" }, answer: "i", options: ["i", "a", "Insert", "Ctrl + I"], xp: 15 },
          { type: "quiz", question: { de: "Zeile kopieren in Vim?", en: "Copy line in Vim?" }, answer: "yy", options: ["Ctrl + C", "yy", "cc", "pp"], xp: 15 },
          { type: "quiz", question: { de: "Fuzzy File Find in LazyVim?", en: "Fuzzy file find in LazyVim?" }, answer: "Space Space", options: ["Space Space", "Ctrl + P", "Space F", "ff"], xp: 15 },
          { type: "quiz", question: { de: "Grep-Suche in allen Dateien?", en: "Grep search all files?" }, answer: "Space S G", options: ["Space G", "Space S G", "Space F G", "Ctrl + G"], xp: 15 },
          { type: "challenge", text: { de: "Neovim → Datei suchen → bearbeiten → Lazygit → committen!", en: "Neovim → find file → edit → Lazygit → commit!" }, xp: 50 },
        ],
      },
    ],
  },
  {
    title: { de: "Fortgeschritten", en: "Advanced" },
    icon: "🚀",
    colorKey: "amber",
    days: [
      {
        title: { de: "Themes & Aussehen", en: "Themes & Appearance" },
        desc: { de: "Omarchy personalisieren", en: "Personalize Omarchy" },
        quests: [
          { type: "learn", shortcut: "Ctrl+Shift+Super+Space", action: { de: "Theme wählen", en: "Pick theme" }, xp: 10 },
          { type: "learn", shortcut: "Ctrl + Super + Space", action: { de: "Nächstes Hintergrundbild", en: "Next wallpaper" }, xp: 10 },
          { type: "learn", shortcut: "Super + Backspace", action: { de: "Transparenz toggle", en: "Toggle transparency" }, xp: 10 },
          { type: "quiz", question: { de: "Wie wechselst du das Theme?", en: "How do you change the theme?" }, answer: "Ctrl+Shift+Super+Space", options: ["Super + T", "Ctrl+Shift+Super+Space", "Super + Alt + T", "Ctrl + T"], xp: 20 },
          { type: "challenge", text: { de: "Probiere 3 Themes und finde deinen Favoriten!", en: "Try 3 themes and find your favorite!" }, xp: 30 },
        ],
      },
      {
        title: { de: "Screenshots & Capture", en: "Screenshots & Capture" },
        desc: { de: "Bildschirm festhalten", en: "Capture your screen" },
        quests: [
          { type: "learn", shortcut: "Print", action: { de: "Region screenshotten", en: "Screenshot region" }, xp: 10 },
          { type: "learn", shortcut: "Shift + Print", action: { de: "Fenster screenshotten", en: "Screenshot window" }, xp: 10 },
          { type: "learn", shortcut: "Alt + Print", action: { de: "Bildschirmaufnahme", en: "Screen recording" }, xp: 10 },
          { type: "learn", shortcut: "Super + Print", action: { de: "Color Picker", en: "Color picker" }, xp: 10 },
          { type: "challenge", text: { de: "2 Screenshots und eine kurze Bildschirmaufnahme!", en: "Take 2 screenshots and a short screen recording!" }, xp: 30 },
        ],
      },
      {
        title: { de: "Konfiguration", en: "Configuration" },
        desc: { de: "Die wichtigsten Config-Dateien", en: "Key config files" },
        quests: [
          { type: "learn", shortcut: "~/.config/hypr/bindings.conf", action: { de: "Tastenkürzel", en: "Keybindings" }, xp: 10 },
          { type: "learn", shortcut: "~/.config/hypr/monitors.conf", action: { de: "Monitor-Setup", en: "Monitor setup" }, xp: 10 },
          { type: "learn", shortcut: "~/.config/hypr/input.conf", action: { de: "Tastatur/Maus", en: "Keyboard/Mouse" }, xp: 10 },
          { type: "quiz", question: { de: "Wo liegen die Keybindings?", en: "Where are keybindings stored?" }, answer: "~/.config/hypr/bindings.conf", options: ["~/.config/hypr/bindings.conf", "~/.config/keybindings", "/etc/hypr/bindings", "~/.bindings"], xp: 20 },
          { type: "challenge", text: { de: "Ändere die Keyboard Repeat Rate in input.conf!", en: "Change keyboard repeat rate in input.conf!" }, xp: 30 },
        ],
      },
      {
        title: { de: "OpenCode & Pakete", en: "OpenCode & Packages" },
        desc: { de: "AI und Paketmanagement", en: "AI and package management" },
        quests: [
          { type: "learn", shortcut: "c", action: { de: "OpenCode starten", en: "Start OpenCode" }, xp: 10 },
          { type: "learn", shortcut: "sudo pacman -S <pkg>", action: { de: "Paket installieren", en: "Install package" }, xp: 10 },
          { type: "learn", shortcut: "sudo pacman -Rns <pkg>", action: { de: "Paket entfernen", en: "Remove package" }, xp: 10 },
          { type: "quiz", question: { de: "Wie installierst du ein Paket?", en: "How do you install a package?" }, answer: "sudo pacman -S <pkg>", options: ["apt install <pkg>", "sudo pacman -S <pkg>", "yum install <pkg>", "brew install <pkg>"], xp: 20 },
          { type: "challenge", text: { de: "Installiere ein Paket und deinstalliere es wieder!", en: "Install a package and remove it again!" }, xp: 30 },
        ],
      },
      {
        title: { de: "🏆 Final Boss", en: "🏆 Final Boss" },
        desc: { de: "Der ultimative Omarchy-Test", en: "The ultimate Omarchy test" },
        quests: [
          { type: "quiz", question: { de: "Alle Hotkeys anzeigen?", en: "Show all hotkeys?" }, answer: "Super + K", options: ["Super + K", "Super + H", "Super + ?", "F1"], xp: 20 },
          { type: "quiz", question: { de: "Theme wechseln?", en: "Change theme?" }, answer: "Ctrl+Shift+Super+Space", options: ["Ctrl+Shift+Super+Space", "Super + T", "Super + Alt + T", "Ctrl + T"], xp: 20 },
          { type: "quiz", question: { de: "Split rechts im Terminal?", en: "Split right in terminal?" }, answer: "Ctrl + Shift + O", options: ["Ctrl + Shift + O", "Ctrl + Shift + E", "Ctrl + O", "Super + O"], xp: 20 },
          { type: "quiz", question: { de: "Fuzzy File Find in Neovim?", en: "Fuzzy file find in Neovim?" }, answer: "Space Space", options: ["Ctrl + P", "Space Space", "Space F", "ff"], xp: 20 },
          { type: "quiz", question: { de: "Wo Keybindings anpassen?", en: "Where to customize keybindings?" }, answer: "~/.config/hypr/bindings.conf", options: ["~/.config/hypr/bindings.conf", "/etc/keybindings.conf", "~/.keybindings", "~/.config/keys"], xp: 20 },
          { type: "challenge", text: { de: "Kompletter Workflow ohne Cheat Sheet: Theme → 3 Workspaces → Splits → Neovim → Lazygit → Screenshot!", en: "Full workflow without cheat sheet: Theme → 3 workspaces → splits → Neovim → Lazygit → screenshot!" }, xp: 100 },
        ],
      },
    ],
  },
];

export const LEVELS = [
  { name: { de: "Noob", en: "Noob" }, minXP: 0, icon: "🐣" },
  { name: { de: "Lehrling", en: "Apprentice" }, minXP: 100, icon: "🌱" },
  { name: { de: "Navigator", en: "Navigator" }, minXP: 250, icon: "🧭" },
  { name: { de: "Terminal-Nutzer", en: "Terminal User" }, minXP: 450, icon: "💻" },
  { name: { de: "Shell-Krieger", en: "Shell Warrior" }, minXP: 700, icon: "⚔️" },
  { name: { de: "Vim-Padawan", en: "Vim Padawan" }, minXP: 1000, icon: "📝" },
  { name: { de: "Config-Wizard", en: "Config Wizard" }, minXP: 1350, icon: "🧙" },
  { name: { de: "Tiling-Meister", en: "Tiling Master" }, minXP: 1750, icon: "🏗️" },
  { name: { de: "Omarchy Pro", en: "Omarchy Pro" }, minXP: 2200, icon: "🚀" },
  { name: { de: "Keyboard Ninja", en: "Keyboard Ninja" }, minXP: 2800, icon: "🥷" },
];

export const BADGES = [
  { id: "first_quest", name: { de: "Erste Schritte", en: "First Steps" }, icon: "👣", desc: { de: "Erste Quest abgeschlossen", en: "Completed first quest" } },
  { id: "first_day", name: { de: "Tag 1 geschafft", en: "Day 1 Done" }, icon: "📅", desc: { de: "Einen kompletten Tag abgeschlossen", en: "Completed a full day" } },
  { id: "week1", name: { de: "Woche 1 Held", en: "Week 1 Hero" }, icon: "🏅", desc: { de: "Woche 1 komplett", en: "Week 1 complete" } },
  { id: "week2", name: { de: "Terminal-Meister", en: "Terminal Master" }, icon: "⚡", desc: { de: "Woche 2 komplett", en: "Week 2 complete" } },
  { id: "week3", name: { de: "Vim-Lehrling", en: "Vim Apprentice" }, icon: "📝", desc: { de: "Woche 3 komplett", en: "Week 3 complete" } },
  { id: "week4", name: { de: "Omarchy Profi", en: "Omarchy Pro" }, icon: "🏆", desc: { de: "Alle Wochen abgeschlossen", en: "All weeks complete" } },
  { id: "quiz_streak", name: { de: "Quiz-Streak", en: "Quiz Streak" }, icon: "🔥", desc: { de: "5 Quizfragen in Folge richtig", en: "5 quizzes correct in a row" } },
  { id: "perfectday", name: { de: "Perfekter Tag", en: "Perfect Day" }, icon: "⭐", desc: { de: "Alle Quests eines Tages fehlerfrei", en: "All quests in a day without errors" } },
  { id: "xp500", name: { de: "500 XP Club", en: "500 XP Club" }, icon: "💎", desc: { de: "500 XP gesammelt", en: "Collected 500 XP" } },
  { id: "xp1000", name: { de: "1000 XP Legende", en: "1000 XP Legend" }, icon: "👑", desc: { de: "1000 XP gesammelt", en: "Collected 1000 XP" } },
];
