/*
  LISTA PROJEKTÓW / PROJECT LIST
  ------------------------------
  Żeby dodać nowy projekt, skopiuj jeden blok { ... } poniżej, wklej go na końcu listy
  (pamiętaj o przecinku między blokami) i podmień teksty. Strona sama zrobi z niego kartę.

  Teksty piszesz w dwóch językach: { pl: "po polsku", en: "in English" }.
  Jeśli coś jest takie samo w obu językach (np. "Chrome"), wystarczy zwykły tekst "Chrome".

  name      – nazwa projektu
  kind      – krótko, czym jest (np. „Wtyczka do przeglądarki”)
  icon      – adres obrazka/ikony (może być pusty "", wtedy pojawi się pierwsza litera nazwy)
  summary   – jedno–dwa zdania opisu
  features  – kilka najważniejszych funkcji (najlepiej 3–4)
  tags      – krótkie etykiety: platformy, wymagania itp.
  repo      – link do repozytorium na GitHubie
  download  – link do pobrania (możesz usunąć tę linijkę, jeśli nie ma)
  open      – link do strony/aplikacji online, przycisk „Otwórz” (opcjonalnie)
  site      – link do strony projektu, przycisk „Strona projektu” (opcjonalnie)
  shot      – zrzut ekranu na górze karty (opcjonalnie):
              { pl: "img/x-pl.png", en: "img/x-en.png", alt: { pl: "…", en: "…" }, fit: "cover" }
              fit: "cover" – wypełnia całą ramkę (zrzuty stron), "top" – wąski panel przycięty od dołu,
                   "contain" – mały obrazek/GIF w całości, na środku

  PO ZMIANIE TEGO PLIKU uruchom:  node tools/build.js  (albo po prostu wypchnij – GitHub Actions zrobi to sam)
  Skrypt wpisuje karty na stałe do index.html (widać je bez JavaScriptu, w Google i w podglądach linków)
  i pobiera z GitHuba aktualną wersję i datę ostatniej aktualizacji.
*/
window.PROJECTS = [
  {
    name: "TubeControl",
    kind: { pl: "Wtyczka do przeglądarki", en: "Browser extension" },
    icon: "https://raw.githubusercontent.com/Grayekk/tubecontrol/main/icons/icon128.png",
    summary: {
      pl: "Pełna kontrola nad YouTube w jednej lekkiej wtyczce. Ustawiasz raz, a każdy film zachowuje się tak, jak chcesz.",
      en: "Full control over YouTube in one lightweight extension. Set it once and every video behaves the way you want."
    },
    features: [
      { pl: "Domyślna prędkość i jakość, także osobno dla wybranych kanałów", en: "Default speed and quality, also per channel" },
      { pl: "Blokada autostartu, tryb kinowy i miniodtwarzacz w rogu ekranu", en: "Autoplay blocking, theater mode and a corner mini player" },
      { pl: "Łapki w dół, czarna lista kanałów i słów w tytułach", en: "Dislike counts, plus a blocklist for channels and title keywords" },
      { pl: "Własne kolory całego YouTube’a i ukrywanie zbędnych elementów", en: "Custom colors for all of YouTube and hiding the clutter" }
    ],
    tags: ["Brave", "Chrome", "Edge", { pl: "9 języków", en: "9 languages" }],
    shot: {
      pl: "img/tubecontrol-pl.png", en: "img/tubecontrol-en.png", fit: "top",
      alt: { pl: "Panel ustawień TubeControl: domyślna prędkość 1,5×, blokada autostartu i tryb kinowy", en: "TubeControl settings panel: default speed 1.5×, autoplay blocking and theater mode" }
    },
    repo: "https://github.com/Grayekk/tubecontrol",
    download: "https://github.com/Grayekk/tubecontrol/releases/latest"
  },
  {
    name: "WattWatch",
    kind: { pl: "Aplikacja na Windows", en: "Windows app" },
    icon: "https://raw.githubusercontent.com/Grayekk/wattwatch/main/docs/icon.png",
    summary: {
      pl: "Poziom baterii myszy, klawiatury, słuchawek i pada widoczny obok zegara w Windows oraz w małym widgecie na pulpicie.",
      en: "Battery level of your mouse, keyboard, headset and controller, right next to the Windows clock and in a small desktop widget."
    },
    features: [
      { pl: "Myszy, klawiatury i słuchawki Logitech, Razer, SteelSeries, Corsair, HyperX i MCHOSE", en: "Logitech, Razer, SteelSeries, Corsair, HyperX and MCHOSE mice, keyboards and headsets" },
      { pl: "Pady PlayStation, Xbox, 8BitDo i Switch oraz wszystko na Bluetooth", en: "PlayStation, Xbox, 8BitDo and Switch controllers, plus anything on Bluetooth" },
      { pl: "Urządzenia wykrywają się same, bez G HUB, Synapse i innych programów", en: "Devices are detected automatically, no G HUB, Synapse or other vendor apps" },
      { pl: "Szacowany czas pracy i powiadomienia o niskiej baterii", en: "Estimated battery life and low-battery notifications" },
      { pl: "Lekka: około 15 MB pamięci, instalacja jedną komendą", en: "Lightweight: about 15 MB of RAM, installs with one command" }
    ],
    tags: ["Windows 10", "Windows 11", "MIT"],
    shot: {
      pl: "img/wattwatch-pl.gif", en: "img/wattwatch-en.gif", fit: "contain",
      alt: { pl: "Widget WattWatch na pulpicie: bateria myszy, słuchawek, pada i słuchawek dousznych", en: "WattWatch desktop widget: battery of a mouse, headset, controller and earbuds" }
    },
    repo: "https://github.com/Grayekk/wattwatch",
    download: "https://github.com/Grayekk/wattwatch/releases/latest",
    site: "https://grayekk.github.io/wattwatch/"
  },
  {
    name: "GTA VI Tracker",
    kind: { pl: "Aplikacja w przeglądarce", en: "Web app" },
    icon: "https://grayekk.github.io/gta6-tracker/logo-192.png",
    summary: {
      pl: "Notes gracza z Vice City: odhaczaj misje, pilnuj rzeczy, które przepadają, i zbieraj warunki najlepszego zakończenia.",
      en: "A player's notebook from Vice City: tick off missions, keep an eye on missable stuff and collect the conditions for the best ending."
    },
    features: [
      { pl: "Misje fabularne w rozdziałach, z checkboxami i paskiem postępu", en: "Story missions grouped by chapter, with checkboxes and progress bars" },
      { pl: "Warunki najlepszego zakończenia i lista wszystkiego na 100%", en: "Best ending conditions and a full 100% completion checklist" },
      { pl: "Postęp zapisuje się sam w przeglądarce, bez konta i logowania", en: "Progress saves automatically in your browser, no account or login" },
      { pl: "Na telefonie działa jak aplikacja, z jasnym i ciemnym motywem", en: "Works like an app on your phone, with light and dark themes" }
    ],
    tags: [{ pl: "Przeglądarka", en: "Browser" }, { pl: "Telefon", en: "Mobile" }, "PL / EN"],
    shot: {
      pl: "img/gta6-tracker-pl.png", en: "img/gta6-tracker-en.png", fit: "cover",
      alt: { pl: "Strona główna GTA VI Tracker: ogólny postęp i lista rozdziałów", en: "GTA VI Tracker home screen: overall progress and the chapter list" }
    },
    open: "https://grayekk.github.io/gta6-tracker/",
    repo: "https://github.com/Grayekk/gta6-tracker"
  }
];
