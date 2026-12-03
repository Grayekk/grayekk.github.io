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

  PODSTRONA PROJEKTU (opcjonalnie) – adres: grayekk.github.io/projekt/<slug>/, w stylu strony WattWatch.
  Projekt z własną stroną (site) i bez slug prowadzi z karty prosto do niej.
  slug      – końcówka adresu, małe litery bez spacji (np. "tubecontrol")
  theme     – kolory z logo aplikacji: zmienne CSS ("--accent", "--bg", "--font"…), fonts (Google Fonts), css (dodatki)
  page      – treść podstrony (wszystko opcjonalne):
    eyebrow, headline (*słowo* = w kolorze), lead, meta – nagłówek
    hero      – obrazek obok nagłówka { src, alt } (domyślnie shot)
    look      – „Tak to wygląda”: { title, sub, items: [ { src, alt, t, d } ] }
    features  – karty funkcji: { title, sub, items: [ { icon, t, d } ] }  (ikony: zobacz FEAT w tools/build.js)
    spotlight – obrazek z listą: { title, sub, img: { src, alt }, points: [ … ], wide: { src, alt } }
    install   – { title, sub, code, steps: [ … ], note }
    final     – przycisk na końcu: { title, sub, links: [ { href, t } ] }
    note      – drobny dopisek na dole
  W tekstach działa **pogrubienie** i `kod`.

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
    download: "https://github.com/Grayekk/tubecontrol/releases/latest",
    slug: "tubecontrol",
    // Kolory z logo i okienka wtyczki (czerwony przycisk YouTube na grafitowym tle)
    theme: {
      "--bg": "#0f0f11", "--bg2": "#151518", "--card": "#1b1b1f", "--line": "#2c2c33",
      "--text": "#ececf1", "--muted": "#a1a1ad",
      "--accent": "#ff4e45", "--accent-rgb": "255,78,69", "--btn": "#d42f26", "--btn-hover": "#e43a30", "--on-btn": "#fff",
      "--glow2": "rgba(255,150,90,.08)", "--code": "#ffd2cf",
      "--em": "linear-gradient(100deg,#ff6b63,#ff4e45 60%,#ff8a5c)"
    },
    page: {
      eyebrow: { pl: "Darmowa · open source · Brave / Chrome / Edge", en: "Free · open source · Brave / Chrome / Edge" },
      headline: { pl: "YouTube *po Twojemu*", en: "YouTube, *your way*" },
      lead: { pl: "Prędkość, jakość, tryb kinowy, miniodtwarzacz, łapki w dół i czarna lista w jednej lekkiej wtyczce. Ustawiasz raz, a każdy film zachowuje się tak, jak chcesz.", en: "Speed, quality, theater mode, a mini player, dislikes and a blocklist in one lightweight extension. Set it once and every video behaves the way you want." },
      meta: { pl: "9 języków · Manifest V3 · nie zbiera danych", en: "9 languages · Manifest V3 · collects no data" },
      hero: { src: "img/tubecontrol/popup.gif", alt: { pl: "Okienko TubeControl: zmiana prędkości i przełączanie opcji", en: "The TubeControl popup: changing speed and toggling options" } },
      look: {
        title: { pl: "Tak to wygląda", en: "How it looks" },
        sub: { pl: "Szybkie okienko do codziennych zmian i pełny panel, gdy chcesz dopracować szczegóły. Wszystko działa od razu, bez odświeżania YouTube.", en: "A quick popup for everyday changes and a full panel when you want to fine-tune. Everything applies instantly, without reloading YouTube." },
        items: [
          { src: "img/tubecontrol/search.gif", alt: { pl: "Wyszukiwanie w panelu ustawień", en: "Searching the settings panel" }, t: { pl: "Panel z wyszukiwarką", en: "Panel with search" }, d: { pl: "wpisz słowo, zostają pasujące opcje", en: "type a word, matching options stay" } },
          { src: "img/tubecontrol/update-pl.png", alt: { pl: "Pasek z informacją o nowej wersji", en: "The new version bar" }, t: { pl: "Nowa wersja", en: "New version" }, d: { pl: "NEW na ikonie i pasek z przyciskiem Pobierz", en: "NEW on the icon and a bar with a Download button" } },
          { src: "img/tubecontrol/lang.gif", alt: { pl: "Zmiana języka wtyczki", en: "Switching the extension language" }, t: { pl: "9 języków", en: "9 languages" }, d: { pl: "wybór na dole okienka", en: "picked at the bottom of the popup" } }
        ]
      },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "Kilkadziesiąt ustawień, które naprawiają to, co na YouTube najbardziej irytuje.", en: "Dozens of settings that fix what’s most annoying about YouTube." },
        items: [
          { icon: "speed", t: { pl: "Prędkość i jakość", en: "Speed and quality" }, d: { pl: "Domyślna prędkość, osobna dla wybranych kanałów i zawsze np. 1080p.", en: "A default speed, a separate one per channel and always e.g. 1080p." } },
          { icon: "pause", t: { pl: "Bez autostartu", en: "No autoplay" }, d: { pl: "Nowe filmy nie ruszają same. Pauza po przełączeniu karty i jeden film naraz.", en: "New videos don’t start on their own. Pause on tab switch and one video at a time." } },
          { icon: "theater", t: { pl: "Tryb kinowy", en: "Theater mode" }, d: { pl: "Zawsze kinowy albo powiększony: film na całą wysokość okna.", en: "Always theater, or enlarged: the video fills the window height." } },
          { icon: "mini", t: { pl: "Miniodtwarzacz", en: "Mini player" }, d: { pl: "Przy przewijaniu film przenosi się do rogu. 5 rozmiarów i 4 położenia.", en: "When you scroll, the video moves to a corner. 5 sizes and 4 positions." } },
          { icon: "live", t: { pl: "Live jak na Twitchu", en: "Twitch-style live" }, d: { pl: "Film na pełną wysokość, czat w pasie obok i przycisk zwijania czatu.", en: "Full-height video, chat in a side column and a collapse button." } },
          { icon: "thumb", t: { pl: "Łapki w dół", en: "Dislikes" }, d: { pl: "Dane z Return YouTube Dislike, własne kolory łapek i dokładna data publikacji.", en: "Data from Return YouTube Dislike, custom thumb colors and the exact upload date." } },
          { icon: "ban", t: { pl: "Czarna lista", en: "Blocklist" }, d: { pl: "Kanały i słowa w tytułach znikają z głównej, wyszukiwania i proponowanych.", en: "Channels and title keywords vanish from home, search and recommendations." } },
          { icon: "eyeoff", t: { pl: "Mniej śmieci", en: "Less clutter" }, d: { pl: "Ukryj Shorts, gry, komentarze, ekrany końcowe i przyciski pod filmem.", en: "Hide Shorts, games, comments, end screens and buttons under the video." } },
          { icon: "palette", t: { pl: "Kolory YouTube", en: "YouTube colors" }, d: { pl: "Własny kolor każdego elementu albo gotowe zestawy: OLED, Grafit, Granat…", en: "Your own color for every element, or presets: OLED, Graphite, Navy…" } },
          { icon: "grid", t: { pl: "Układ siatki", en: "Grid layout" }, d: { pl: "Ile filmów i Shorts w rzędzie na stronie głównej i na kanałach.", en: "How many videos and Shorts per row on home and channel pages." } },
          { icon: "refresh", t: { pl: "Sama się aktualizuje", en: "Updates itself" }, d: { pl: "Powie o nowej wersji, a po wgraniu plików przeładuje się w pół minuty.", en: "Tells you about new versions and reloads itself within half a minute." } },
          { icon: "lock", t: { pl: "Prywatna", en: "Private" }, d: { pl: "Nie zbiera danych. Ustawienia zostają w przeglądarce, z eksportem do pliku.", en: "Collects no data. Settings stay in your browser, with export to a file." } }
        ]
      },
      spotlight: {
        title: { pl: "Wszystko w jednym panelu", en: "Everything in one panel" },
        sub: { pl: "Kliknij ikonę TubeControl, a potem „Wszystkie ustawienia”.", en: "Click the TubeControl icon, then “All settings”." },
        img: { src: "img/tubecontrol/popup-pl.png", alt: { pl: "Całe okienko wtyczki", en: "The whole extension popup" } },
        points: [
          { pl: "**Zwijane sekcje** i wyszukiwarka opcji", en: "**Collapsible sections** and option search" },
          { pl: "**Zmiany od razu** na wszystkich otwartych kartach", en: "**Instant changes** on every open tab" },
          { pl: "**Eksport i import** ustawień oraz przywracanie domyślnych", en: "**Export and import** settings, or restore defaults" },
          { pl: "**„Coś nie działa?”** otwiera zgłoszenie z wpisaną wersją wtyczki", en: "**“Something broken?”** opens a report with your version filled in" }
        ],
        wide: { src: "img/tubecontrol/settings-pl.png", alt: { pl: "Pełny panel ustawień TubeControl", en: "The full TubeControl settings panel" } }
      },
      install: {
        title: { pl: "Instalacja w minutę", en: "Installed in a minute" },
        sub: { pl: "Wtyczki nie ma w sklepie Chrome, więc wgrywasz ją z pliku. To pięć kroków:", en: "The extension isn’t in the Chrome Web Store, so you load it from a file. Five steps:" },
        steps: [
          { pl: "Pobierz **tubecontrol-vX.Y.zip** i rozpakuj go do folderu.", en: "Download **tubecontrol-vX.Y.zip** and unzip it to a folder." },
          { pl: "Otwórz `brave://extensions`, `chrome://extensions` albo `edge://extensions`.", en: "Open `brave://extensions`, `chrome://extensions` or `edge://extensions`." },
          { pl: "Włącz **Tryb programisty** w prawym górnym rogu.", en: "Turn on **Developer mode** in the top-right corner." },
          { pl: "Kliknij **Załaduj rozpakowane** i wskaż rozpakowany folder.", en: "Click **Load unpacked** and pick the unzipped folder." },
          { pl: "Przypnij ikonę TubeControl i otwórz dowolny film na YouTube.", en: "Pin the TubeControl icon and open any YouTube video." }
        ],
        note: { pl: "**Aktualizacja:** gdy na ikonie pojawi się NEW, rozpakuj nową paczkę do tego samego folderu. Wtyczka przeładuje się sama, a ustawienia zostaną.", en: "**Updating:** when the icon shows NEW, unzip the new package into the same folder. The extension reloads itself and keeps your settings." }
      },
      final: {
        title: { pl: "Gotowe w minutę", en: "Ready in a minute" },
        sub: { pl: "Za darmo, bez konta i bez reklam.", en: "Free, no account, no ads." },
        links: [{ href: "https://github.com/Grayekk/tubecontrol/blob/main/CHANGELOG.md", t: { pl: "Lista zmian", en: "Changelog" } }]
      },
      note: { pl: "TubeControl nie jest powiązany z YouTube ani Google. Dane o łapkach w dół: Return YouTube Dislike.", en: "TubeControl is not affiliated with YouTube or Google. Dislike data: Return YouTube Dislike." }
    }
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
    repo: "https://github.com/Grayekk/gta6-tracker",
    slug: "gta6-tracker",
    // Kolory z logo: zachód słońca (pomarańcz → róż), morze (turkus), czcionki trackera Anton + Barlow
    theme: {
      "--bg": "#171014", "--bg2": "#1d1419", "--card": "#24191f", "--line": "#3a2a31",
      "--text": "#f7e9ef", "--muted": "#bba6af",
      "--accent": "#ff5c92", "--accent-rgb": "255,92,146", "--btn": "#d92a64", "--btn-hover": "#e8417a", "--on-btn": "#fff",
      "--glow2": "rgba(60,194,204,.10)", "--code": "#ffd3e2",
      "--em": "linear-gradient(100deg,#ffb36b,#ff9a4a 30%,#ff5a6e 65%,#ff5c92)",
      "--font": "Barlow,system-ui,sans-serif", "--display": "Anton,Impact,sans-serif", "--display-weight": "400", "--display-ls": ".005em",
      fonts: "https://fonts.googleapis.com/css2?family=Anton&family=Barlow:wght@400;500;600;700&display=swap",
      css: ".hero::after{content:'';position:absolute;z-index:-1;top:-160px;right:-140px;width:560px;height:560px;border-radius:50%;opacity:.35;"
        + "background:linear-gradient(#ffd36b,#ff9a4a 45%,#ff5a6e);"
        + "-webkit-mask-image:linear-gradient(#000 0 56%,transparent 56% 60%,#000 60% 67%,transparent 67% 72%,#000 72% 79%,transparent 79% 85%,#000 85% 90%,transparent 90%);"
        + "mask-image:linear-gradient(#000 0 56%,transparent 56% 60%,#000 60% 67%,transparent 67% 72%,#000 72% 79%,transparent 79% 85%,#000 85% 90%,transparent 90%)}"
        + ".feat .ic{background:linear-gradient(135deg,rgba(255,154,74,.16),rgba(255,92,146,.16))}"
    },
    page: {
      eyebrow: { pl: "Darmowy · bez logowania · PL / EN", en: "Free · no login · PL / EN" },
      headline: { pl: "Nie przegap *niczego* w Vice City", en: "Miss *nothing* in Vice City" },
      lead: { pl: "Odhaczaj misje rozdział po rozdziale, pilnuj rzeczy, które przepadają na zawsze, i zbieraj warunki najlepszego zakończenia. W przeglądarce, także na telefonie.", en: "Tick off missions chapter by chapter, watch out for things that are gone for good and collect the conditions for the best ending. In your browser, on your phone too." },
      meta: { pl: "186 pozycji · ponad 60 działów bazy wiedzy · działa bez internetu", en: "186 items · 60+ knowledge base sections · works offline" },
      look: {
        title: { pl: "Tak to wygląda", en: "How it looks" },
        sub: { pl: "Każdy rozdział ma własną listę misji z poradnikami, a najważniejsze warunki zakończenia masz zawsze pod ręką.", en: "Every chapter has its own mission list with guides, and the key ending conditions are always at hand." },
        items: [
          { src: { pl: "img/gta6-tracker/chapter-pl.png", en: "img/gta6-tracker/chapter-en.png" }, alt: { pl: "Rozdział 1: lista misji fabularnych z linkami do poradników", en: "Chapter 1: story missions with guide links" }, t: { pl: "Misje w rozdziałach", en: "Missions by chapter" }, d: { pl: "checkbox, poradniki i notatka przy każdej", en: "a checkbox, guides and a note on each" } },
          { src: { pl: "img/gta6-tracker/ending-pl.png", en: "img/gta6-tracker/ending-en.png" }, alt: { pl: "Warunki najlepszego zakończenia", en: "Best ending conditions" }, t: { pl: "Najlepsze zakończenie", en: "Best ending" }, d: { pl: "6 warunków i licznik oszczędności", en: "6 conditions and a savings counter" } },
          { src: { pl: "img/gta6-tracker/baza-pl.png", en: "img/gta6-tracker/baza-en.png" }, alt: { pl: "Baza wiedzy w kafelkach", en: "The knowledge base as tiles" }, t: { pl: "Baza wiedzy", en: "Knowledge base" }, d: { pl: "ponad 60 działów w kafelkach", en: "60+ sections as tiles" } }
        ]
      },
      features: {
        title: { pl: "Co jest w środku", en: "What’s inside" },
        sub: { pl: "Wszystko, czego potrzebujesz do przejścia gry na 100%, w jednym notesie.", en: "Everything you need for 100% completion, in one notebook." },
        items: [
          { icon: "list", t: { pl: "Moje postępy", en: "My progress" }, d: { pl: "Misje fabularne w rozdziałach, z checkboxami i paskiem postępu.", en: "Story missions by chapter, with checkboxes and progress bars." } },
          { icon: "trophy", t: { pl: "Najlepsze zakończenie", en: "Best ending" }, d: { pl: "Np. 2 000 000 $ w Family Savings do końca rozdziału 5.", en: "E.g. $2,000,000 in Family Savings by the end of chapter 5." } },
          { icon: "check", t: { pl: "Lista 100%", en: "Completion 100%" }, d: { pl: "Fabuła, eksploracja i odkrycia, z minimalnymi liczbami.", en: "Story, exploration and discoveries, with the minimum counts." } },
          { icon: "filter", t: { pl: "Tylko to, co przepada", en: "Only missables" }, d: { pl: "Filtr pokazuje rzeczy do przegapienia i punkty bez powrotu.", en: "A filter for things you can miss and points of no return." } },
          { icon: "note", t: { pl: "Notatki", en: "Notes" }, d: { pl: "Ołówek ✎ przy każdej pozycji. Wyszukiwarka przeszukuje też notatki.", en: "A ✎ pencil on every row. Search looks through your notes too." } },
          { icon: "book", t: { pl: "Baza wiedzy", en: "Knowledge base" }, d: { pl: "Fryzjerzy, tatuaże, ubrania, znajdźki, sejfy, auta i pieniądze.", en: "Barbers, tattoos, clothes, collectibles, safes, cars and money." } },
          { icon: "map", t: { pl: "Poradniki i mapa", en: "Guides and map" }, d: { pl: "Sprawdzone poradniki, także po polsku, i mapa Leonidy.", en: "Hand-picked guides and an interactive map of Leonida." } },
          { icon: "save", t: { pl: "Zapis automatyczny", en: "Auto save" }, d: { pl: "Postęp zostaje w przeglądarce. Bez konta, logowania i serwera.", en: "Progress stays in your browser. No account, login or server." } },
          { icon: "qr", t: { pl: "Kopia i przenoszenie", en: "Backup and sync" }, d: { pl: "Plik .json, kod QR albo link, żeby otworzyć postęp na innym urządzeniu.", en: "A .json file, a QR code or a link to open your progress elsewhere." } },
          { icon: "phone", t: { pl: "Jak aplikacja", en: "Like an app" }, d: { pl: "Dodaj do ekranu głównego: pełny ekran, własna ikona i działa offline.", en: "Add it to your home screen: full screen, its own icon, works offline." } },
          { icon: "moon", t: { pl: "Jasny i ciemny", en: "Light and dark" }, d: { pl: "Motyw dopasowuje się do ustawień systemu.", en: "The theme follows your system settings." } },
          { icon: "globe", t: { pl: "Polski i angielski", en: "Polish and English" }, d: { pl: "Przełącznik PL / EN, a postęp jest wspólny dla obu języków.", en: "A PL / EN switch, with progress shared between both." } }
        ]
      },
      spotlight: {
        title: { pl: "Baza wiedzy w kafelkach", en: "A knowledge base as tiles" },
        sub: { pl: "Ponad 60 działów bazy NiaMeowDB w jednym miejscu, z wyszukiwarką.", en: "60+ NiaMeowDB sections in one place, with search." },
        points: [
          { pl: "**Wygląd:** fryzjerzy, tatuaże, ubrania, gotowe stroje i zegarki", en: "**Looks:** barbers, tattoos, clothes, outfits and watches" },
          { pl: "**Postęp:** znajdźki, sejfy, trofea i lista 100%", en: "**Progress:** collectibles, safes, trophies and the 100% list" },
          { pl: "**Pieniądze, auta i mapa** świata gry", en: "**Money, cars and the map** of the game world" }
        ],
        wide: { src: { pl: "img/gta6-tracker/baza-pl.png", en: "img/gta6-tracker/baza-en.png" }, alt: { pl: "Baza wiedzy GTA VI", en: "GTA VI knowledge base" } }
      },
      install: {
        title: { pl: "Jak zacząć", en: "Getting started" },
        sub: { pl: "Nic nie instalujesz. Tracker działa od razu w przeglądarce.", en: "Nothing to install. The tracker runs right in your browser." },
        steps: [
          { pl: "Kliknij **Otwórz tracker**.", en: "Click **Open the tracker**." },
          { pl: "Język zmienisz przełącznikiem **PL / EN** w prawym górnym rogu.", en: "Switch the language with **PL / EN** in the top-right corner." },
          { pl: "Na telefonie wybierz **Dodaj do ekranu głównego** (Safari: Udostępnij, Chrome: menu ⋮).", en: "On your phone, choose **Add to Home Screen** (Safari: Share, Chrome: the ⋮ menu)." },
          { pl: "Co jakiś czas zrób **Kopię postępu** do pliku albo kodu QR.", en: "Now and then make a **Backup** to a file or a QR code." }
        ]
      },
      final: {
        title: { pl: "Ruszaj do Vice City", en: "Off to Vice City" },
        sub: { pl: "Za darmo, bez konta i bez reklam.", en: "Free, no account, no ads." },
        links: [{ href: "https://grayekk.github.io/gta6-tracker/baza.html", t: { pl: "Baza wiedzy", en: "Knowledge base" } }]
      },
      note: { pl: "Nieoficjalny projekt fanowski. Nie jest powiązany z Rockstar Games ani Take-Two Interactive.", en: "Unofficial fan project. Not affiliated with Rockstar Games or Take-Two Interactive." }
    }
  }
];
