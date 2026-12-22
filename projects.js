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
  formerly  – dawna nazwa projektu po zmianie nazwy (np. "OwnPDF"), pokazywana na podstronie jako „Wcześniej: …”
  theme     – kolory z logo aplikacji: zmienne CSS ("--accent", "--bg"…), opcjonalnie "--display" – czcionka dużych tytułów.
              Pasek u góry, przyciski, karty i stopka wyglądają na każdej stronie tak samo.
  page      – treść podstrony (wszystko opcjonalne):
    eyebrow, headline (*słowo* = w kolorze), lead, meta – nagłówek
    hero      – obrazek obok nagłówka { src, alt } (domyślnie shot)
    look      – „Tak to wygląda”: { title, sub, items: [ { src, alt, t, d } ], wide: { src, alt } }
    features  – karty funkcji: { title, sub, items: [ { icon, t, d } ] }  (ikony: zobacz FEAT w tools/build.js)
    spotlight – obrazek z listą: { title, sub, img: { src, alt }, points: [ … ], wide: { src, alt } }
    install   – { title, sub, code, steps: [ … ], note }  (note może być listą kilku uwag)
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
    tags: ["Brave", "Chrome", "Edge", "Firefox", { pl: "9 języków", en: "9 languages" }],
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
      eyebrow: { pl: "Darmowa · open source · Brave / Chrome / Edge / Firefox", en: "Free · open source · Brave / Chrome / Edge / Firefox" },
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
        sub: { pl: "Wtyczki nie ma w sklepie Chrome, więc wgrywasz ją z pliku. W Brave, Chrome i Edge to pięć kroków:", en: "The extension isn’t in the Chrome Web Store, so you load it from a file. In Brave, Chrome and Edge it takes five steps:" },
        steps: [
          { pl: "Pobierz **tubecontrol-vX.Y.zip** i rozpakuj go do folderu.", en: "Download **tubecontrol-vX.Y.zip** and unzip it to a folder." },
          { pl: "Otwórz `brave://extensions`, `chrome://extensions` albo `edge://extensions`.", en: "Open `brave://extensions`, `chrome://extensions` or `edge://extensions`." },
          { pl: "Włącz **Tryb programisty** w prawym górnym rogu.", en: "Turn on **Developer mode** in the top-right corner." },
          { pl: "Kliknij **Załaduj rozpakowane** i wskaż rozpakowany folder.", en: "Click **Load unpacked** and pick the unzipped folder." },
          { pl: "Przypnij ikonę TubeControl i otwórz dowolny film na YouTube.", en: "Pin the TubeControl icon and open any YouTube video." }
        ],
        note: [
          { pl: "**Aktualizacja:** gdy na ikonie pojawi się NEW, rozpakuj nową paczkę do tego samego folderu. Wtyczka przeładuje się sama, a ustawienia zostaną.", en: "**Updating:** when the icon shows NEW, unzip the new package into the same folder. The extension reloads itself and keeps your settings." },
          { pl: "**Firefox (128 lub nowszy):** ta sama paczka. Po rozpakowaniu otwórz `about:debugging#/runtime/this-firefox`, kliknij **Tymczasowo wczytaj dodatek…** i wskaż plik `manifest.json`. Wtyczka nie ma jeszcze podpisu Mozilli, więc Firefox usuwa ją po zamknięciu i trzeba ją wtedy wczytać ponownie. Ustawienia zostają.", en: "**Firefox (128 or newer):** the same package. Unzip it, open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on…** and pick `manifest.json`. The extension isn’t signed by Mozilla yet, so Firefox removes it when it closes and you have to load it again. Your settings stay." }
        ]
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
    download: "https://github.com/Grayekk/wattwatch/releases/latest/download/WattWatch.zip",
    slug: "wattwatch",
    // Kolory z logo i strony WattWatch (zielona błyskawica na grafitowym tle)
    theme: {
      "--bg": "#0f1114", "--bg2": "#15181d", "--card": "#1a1e24", "--line": "#262b33",
      "--text": "#e9edf2", "--muted": "#9aa4b1",
      "--accent": "#3dd68c", "--accent-rgb": "61,214,140", "--btn": "#3dd68c", "--btn-hover": "#5ce3a2", "--on-btn": "#07140d",
      "--glow2": "rgba(80,120,255,.10)", "--code": "#cfe9db", "--em": "linear-gradient(100deg,#3dd68c,#7ee8b5)"
    },
    page: {
      eyebrow: { pl: "Darmowa · open source · Windows 10 / 11", en: "Free · open source · Windows 10 / 11" },
      headline: { pl: "Bateria Twoich urządzeń *obok zegara*", en: "Your gear’s battery, *next to the clock*" },
      lead: { pl: "Mysz, słuchawki, klawiatura i pad: procent baterii na pasku zadań i w małym widgecie na pulpicie. Bez G HUB, Synapse, iCUE i innych programów producentów.", en: "Mouse, headset, keyboard and controller: battery percentage in the taskbar and in a small desktop widget. No G HUB, Synapse, iCUE or other vendor software." },
      meta: { pl: "jeden plik .exe · ~15 MB RAM", en: "a single .exe · ~15 MB of RAM" },
      hero: { src: { pl: "img/wattwatch/widget-pl.gif", en: "img/wattwatch/widget-en.gif" }, alt: { pl: "Widget WattWatch: mysz, słuchawki, pad i słuchawki douszne z paskami baterii", en: "WattWatch widget: mouse, headset, controller and earbuds with battery bars" } },
      cmd: {
        intro: { pl: "…albo zainstaluj jedną komendą w cmd / PowerShell (skrót, autostart, bez ostrzeżenia SmartScreen):", en: "…or install with one command in cmd / PowerShell (shortcut, autostart, no SmartScreen warning):" },
        code: "powershell -ExecutionPolicy Bypass -c \"irm https://raw.githubusercontent.com/Grayekk/wattwatch/main/install.ps1 | iex\""
      },
      look: {
        title: { pl: "Tak to wygląda", en: "How it looks" },
        sub: { pl: "Urządzenia wykrywają się same: widzisz to, co masz włączone. Podłączysz pada do ładowania, a poziom rośnie na żywo.", en: "Devices are detected automatically: you see what’s switched on. Plug a controller in to charge and watch the level rise live." },
        items: [
          { src: { pl: "img/wattwatch/widget-pl.gif", en: "img/wattwatch/widget-en.gif" }, alt: { pl: "Widget pełny", en: "Full widget" }, t: { pl: "Widget: pełny", en: "Widget: full" }, d: { pl: "nazwa, stan, szacowany czas pracy", en: "name, status, estimated time left" } },
          { src: { pl: "img/wattwatch/widget-minimal-pl.gif", en: "img/wattwatch/widget-minimal-en.gif" }, alt: { pl: "Widget minimalny", en: "Minimal widget" }, t: { pl: "…albo minimalny", en: "…or minimal" }, d: { pl: "ikona i procent, nic więcej", en: "icon and percentage, nothing else" } },
          { src: "img/wattwatch/tray-icons.gif", alt: { pl: "Ikony na pasku zadań", en: "Taskbar icons" }, t: { pl: "Ikony na pasku zadań", en: "Taskbar icons" }, d: { pl: "logo, procent albo sylwetka wypełniona jak bateria", en: "logo, percentage or a silhouette filled like a battery" } }
        ]
      },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "Mała aplikacja w zasobniku, która nie przeszkadza, a mówi to, co trzeba.", en: "A small tray app that stays out of the way and tells you what matters." },
        items: [
          { icon: "battery", t: { pl: "Pasek zadań", en: "Taskbar" }, d: { pl: "Logo, najniższy poziom albo osobna ikona dla każdego urządzenia. Po najechaniu widać listę.", en: "The logo, the lowest level or one icon per device. Hover for the list." } },
          { icon: "widget", t: { pl: "Widget na pulpicie", en: "Desktop widget" }, d: { pl: "Pełny lub minimalny, pionowo lub poziomo, rozmiar 60-200%. Zawsze na wierzchu, pamięta położenie, chowa się pod kursorem.", en: "Full or minimal, vertical or horizontal, 60-200% size. Always on top, remembers its spot, hides under the cursor." } },
          { icon: "note", t: { pl: "Wygląd widgetu", en: "Widget look" }, d: { pl: "Własna ramka, także w kolorze najniższej baterii, rogi, linie między urządzeniami i tło: pełne, przyciemniona szyba albo żadne.", en: "A custom frame, also colored by the lowest battery, corners, divider lines and a background: solid, smoked glass or none." } },
          { icon: "bolt", t: { pl: "Od razu", en: "Instant" }, d: { pl: "Włączenie urządzenia, Bluetooth czy wybudzenie komputera: nowy odczyt w ~2 s. Wyłączone znikają same.", en: "Device switched on, Bluetooth connects, PC wakes up: new reading in ~2 s. Devices that are off disappear." } },
          { icon: "clock", t: { pl: "Czas pracy", en: "Time left" }, d: { pl: "Szacowany z tempa rozładowania, np. „Mysz · ok. 7 dni”.", en: "Estimated from the discharge rate, e.g. “Mouse · about 7 days left”." } },
          { icon: "bell", t: { pl: "Powiadomienia", en: "Notifications" }, d: { pl: "Niski poziom (10-30%, też osobno dla urządzenia) i „naładowano” na ładowarce.", en: "Low battery (10-30%, also per device) and “charged” on the charger." } },
          { icon: "palette", t: { pl: "Kolor i motyw", en: "Color & theme" }, d: { pl: "8 kolorów akcentu, jasny i ciemny motyw jak w Windows, płynne animacje.", en: "8 accent colors, light and dark theme like Windows, smooth animations." } },
          { icon: "refresh", t: { pl: "Aktualizacje jednym kliknięciem", en: "One-click updates" }, d: { pl: "Baner w menu: pobranie z GitHuba, sprawdzenie SHA-256 i restart.", en: "A banner in the menu: download from GitHub, SHA-256 check and restart." } },
          { icon: "lock", t: { pl: "Prywatna", en: "Private" }, d: { pl: "Bez telemetrii i kont. Jedyne połączenie to sprawdzanie aktualizacji (do wyłączenia).", en: "No telemetry, no accounts. The only network access is the update check (can be turned off)." } }
        ]
      },
      cards: {
        title: { pl: "Obsługiwane urządzenia", en: "Supported devices" },
        nav: { pl: "Urządzenia", en: "Devices" },
        sub: { pl: "Bezpośrednio przez USB, odbiornik albo Bluetooth. Działa obok programów producentów albo całkiem bez nich.", en: "Directly over USB, a receiver or Bluetooth. Works alongside vendor software or entirely without it." },
        items: [
          { t: "Logitech", ok: true, d: { pl: "Myszy i klawiatury (Superlight 2, G502 X PLUS, MX…), słuchawki G733, G PRO X, G935…", en: "Mice & keyboards (Superlight 2, G502 X PLUS, MX…), G733, G PRO X, G935 headsets…" } },
          { t: "Razer", ok: true, d: { pl: "BlackShark V2 Pro, ~45 myszy i klawiatur (Viper, DeathAdder, Basilisk…)", en: "BlackShark V2 Pro, ~45 mice & keyboards (Viper, DeathAdder, Basilisk…)" } },
          { t: "SteelSeries", d: { pl: "Arctis Nova 7 / 5 / 3, Nova Pro Wireless, Arctis 7+ / 7 / 9 / 1, GameBuds, myszy Aerox i Rival 3 Wireless", en: "Arctis Nova 7 / 5 / 3, Nova Pro Wireless, Arctis 7+ / 7 / 9 / 1, GameBuds, Aerox and Rival 3 Wireless mice" } },
          { t: "Corsair", d: { pl: "Void / HS70 Wireless, Virtuoso SE / XT, M65 Ultra, M75, Dark Core Pro SE, K65 PLUS Wireless", en: "Void / HS70 Wireless, Virtuoso SE / XT, M65 Ultra, M75, Dark Core Pro SE, K65 PLUS Wireless" } },
          { t: "PlayStation", d: { pl: "DualSense, DualSense Edge, DualShock 4, przez USB i Bluetooth", en: "DualSense, DualSense Edge, DualShock 4, over USB and Bluetooth" } },
          { t: "8BitDo · Switch", d: { pl: "Ultimate 2, Pro 2 / 3, SN30 / SF30 Pro; Pro Controller i Joy-Con", en: "Ultimate 2, Pro 2 / 3, SN30 / SF30 Pro; Pro Controller and Joy-Con" } },
          { t: "HyperX", ok: true, d: { pl: "Cloud III S Wireless", en: "Cloud III S Wireless" } },
          { t: "MCHOSE", d: { pl: "Myszy M7 / L7 / A7, A7 V2 Pro / Ultra, G7, A5 Pro Max", en: "M7 / L7 / A7, A7 V2 Pro / Ultra, G7, A5 Pro Max mice" } },
          { t: "Xbox · Bluetooth", ok: true, d: { pl: "Pady Xbox i zgodne; wszystko na Bluetooth, czego baterię zna Windows (np. słuchawki douszne)", en: "Xbox and compatible controllers; any Bluetooth device whose battery Windows knows (e.g. earbuds)" } }
        ],
        note: { pl: "Protokoły według dokumentacji i sprawdzonych projektów open source (Solaar, OpenRazer, HeadsetControl, sterowniki Linuksa, SDL, HaloBattery). Twoje urządzenie nie działa? Menu → Urządzenia → „Moje urządzenie nie działa…” przygotuje zgłoszenie.", en: "Protocols follow documentation and proven open source projects (Solaar, OpenRazer, HeadsetControl, Linux drivers, SDL, HaloBattery). Yours doesn’t work? Menu → Devices → “My device isn’t supported…” prepares an issue." }
      },
      spotlight: {
        title: { pl: "Wszystko w jednym menu", en: "Everything in one menu" },
        sub: { pl: "Klik na ikonę obok zegara: menu w stylu Windows 11.", en: "Click the icon next to the clock: a Windows 11 style menu." },
        img: { src: { pl: "img/wattwatch/menu-pl.png", en: "img/wattwatch/menu-en.png" }, alt: { pl: "Menu WattWatch", en: "WattWatch menu" } },
        points: [
          { pl: "**Karty urządzeń**: poziom, ładowanie, szacowany czas pracy", en: "**Device cards**: level, charging, estimated time left" },
          { pl: "**Własne nazwy i kolejność**, ikona i próg niskiej baterii dla każdego urządzenia", en: "**Custom names and order**, icon and low-battery threshold per device" },
          { pl: "**Odświeżanie** od 1 minuty do godziny, a i tak reaguje od razu na zmiany", en: "**Refresh** from 1 minute to an hour, and it still reacts to changes instantly" },
          { pl: "**Polski i angielski**, autostart z Windows", en: "**Polish and English**, start with Windows" }
        ],
        wide: { src: { pl: "img/wattwatch/colors-pl.png", en: "img/wattwatch/colors-en.png" }, alt: { pl: "Menu w sześciu z ośmiu kolorów", en: "The menu in six of the eight colors" } }
      },
      install: {
        title: { pl: "Instalacja", en: "Installation" },
        sub: { pl: "Najprościej jedną komendą. Uprawnienia administratora nie są potrzebne.", en: "The easiest way is one command. No admin rights needed." },
        code: "powershell -ExecutionPolicy Bypass -c \"irm https://raw.githubusercontent.com/Grayekk/wattwatch/main/install.ps1 | iex\"",
        steps: [
          { pl: "Skopiuj komendę i wklej ją w **cmd** albo **PowerShell**.", en: "Copy the command and paste it into **cmd** or **PowerShell**." },
          { pl: "Instalator wrzuca aplikację do `%LOCALAPPDATA%\\Programs\\WattWatch`, dodaje skrót w menu Start i autostart, a potem ją uruchamia.", en: "The installer puts the app in `%LOCALAPPDATA%\\Programs\\WattWatch`, adds a Start menu shortcut and autostart, then runs it." },
          { pl: "Kolejne wersje instalujesz jednym kliknięciem w baner w menu aplikacji.", en: "Later versions install with one click on the banner in the app’s menu." }
        ],
        note: { pl: "**Nie widać ikony obok zegara?** Windows 11 chowa nowe ikony pod strzałką ^. Przeciągnij ją na pasek albo wybierz w menu „Ikony na pasku zadań → Przypnij ikony obok zegara”.", en: "**Icon not next to the clock?** Windows 11 hides new icons under the ^ arrow. Drag it onto the taskbar or use “Taskbar icons → Pin icons next to the clock” in the menu." }
      },
      final: {
        title: { pl: "Gotowe w minutę", en: "Ready in a minute" },
        sub: { pl: "Pobierz, rozpakuj, uruchom. Bez instalatora, bez konta, bez reklam.", en: "Download, unzip, run. No installer, no account, no ads." },
        links: [{ href: "https://github.com/Grayekk/wattwatch/releases/latest/download/WattWatch-lite.exe", t: { pl: "Wersja lite (~530 KB, .NET 10)", en: "Lite version (~530 KB, .NET 10)" } }]
      },
      note: { pl: "WattWatch nie jest powiązany z wymienionymi producentami. Nazwy produktów należą do ich właścicieli.", en: "WattWatch is not affiliated with the brands listed. Product names belong to their respective owners." }
    }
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
    // Kolory z logo: zachód słońca (pomarańcz → róż), morze (turkus), tytuły czcionką trackera (Anton)
    theme: {
      "--bg": "#171014", "--bg2": "#1d1419", "--card": "#24191f", "--line": "#3a2a31",
      "--text": "#f7e9ef", "--muted": "#bba6af",
      "--accent": "#ff5c92", "--accent-rgb": "255,92,146", "--btn": "#d92a64", "--btn-hover": "#e8417a", "--on-btn": "#fff",
      "--glow2": "rgba(60,194,204,.10)", "--code": "#ffd3e2",
      "--em": "linear-gradient(100deg,#ffb36b,#ff9a4a 30%,#ff5a6e 65%,#ff5c92)",
      "--display": "Anton,Impact,sans-serif", "--display-weight": "400", "--display-ls": ".005em",
      fonts: "https://fonts.googleapis.com/css2?family=Anton&display=swap",
      css: ".feat .ic{background:linear-gradient(135deg,rgba(255,154,74,.16),rgba(255,92,146,.16))}"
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
  },
  {
    name: "ClearLink",
    kind: { pl: "Wtyczka do przeglądarki", en: "Browser extension" },
    icon: "https://raw.githubusercontent.com/Grayekk/clearlink/main/icons/icon128.png",
    summary: {
      pl: "Kopiujesz link, a do schowka trafia czysta wersja: bez ?si=, utm_source, fbclid, reflinków i długich ogonów Amazona.",
      en: "Copy a link and a clean version lands in your clipboard: no ?si=, utm_source, fbclid, referral codes or long Amazon tails."
    },
    features: [
      { pl: "Czyści przy Ctrl+C, z przycisków „Udostępnij”, z prawego przycisku i w pasku adresu", en: "Cleans on Ctrl+C, Share buttons, right-click and in the address bar" },
      { pl: "Reguły dla YouTube, Spotify, Instagrama, TikToka, Amazona, Allegro i innych", en: "Rules for YouTube, Spotify, Instagram, TikTok, Amazon, AliExpress and more" },
      { pl: "Wyciąga prawdziwy adres z przekierowań Facebooka, Google i Reddita", en: "Unwraps Facebook, Google and Reddit redirects to the real address" },
      { pl: "Test linku z przekreślonymi śmieciami, wyjątki i licznik wyczyszczonych linków", en: "A link tester with junk crossed out, exceptions and a cleaned-links counter" }
    ],
    tags: ["Brave", "Chrome", "Edge", "Firefox", { pl: "9 języków", en: "9 languages" }],
    shot: {
      pl: "img/clearlink/popup-pl.png", en: "img/clearlink/popup-en.png", fit: "top",
      alt: { pl: "Okienko ClearLink: wtyczka włączona, wyczyszczono 1284 linki", en: "The ClearLink popup: extension on, 1,284 links cleaned" }
    },
    repo: "https://github.com/Grayekk/clearlink",
    download: "https://github.com/Grayekk/clearlink/releases/latest",
    slug: "clearlink",
    // Kolory z logo i okienka wtyczki (zielone ogniwa łańcucha na grafitowym tle)
    theme: {
      "--bg": "#0f0f11", "--bg2": "#151518", "--card": "#1a1a1e", "--line": "#2c2c33",
      "--text": "#ececf1", "--muted": "#a1a1ad",
      "--accent": "#2ecc71", "--accent-rgb": "46,204,113", "--btn": "#1b7a43", "--btn-hover": "#208d4e", "--on-btn": "#fff",
      "--glow2": "rgba(23,145,75,.12)", "--code": "#bff2d4", "--em": "linear-gradient(100deg,#7ee8a8,#2ecc71 55%,#17914b)"
    },
    page: {
      eyebrow: { pl: "Darmowa · open source · Brave / Chrome / Edge / Firefox", en: "Free · open source · Brave / Chrome / Edge / Firefox" },
      headline: { pl: "Kopiujesz link, *wklejasz czysty*", en: "Copy a link, *paste it clean*" },
      lead: { pl: "Do schowka trafia link bez ?si=, utm_source, fbclid, reflinków i długich ogonów Amazona. Przy Ctrl+C, z przycisków „Udostępnij”, z prawego przycisku i w pasku adresu.", en: "Links reach your clipboard without ?si=, utm_source, fbclid, referral codes or long Amazon tails. On Ctrl+C, Share buttons, right-click and in the address bar." },
      meta: { pl: "9 języków · Manifest V3 · czyści lokalnie", en: "9 languages · Manifest V3 · cleans locally" },
      look: {
        title: { pl: "Tak to wygląda", en: "How it looks" },
        sub: { pl: "Okienko z licznikiem i przełącznikiem dla bieżącej strony, test linku i pełny panel ustawień.", en: "A popup with a counter and a per-site switch, a link tester and a full settings panel." },
        items: [
          { src: { pl: "img/clearlink/popup-pl.png", en: "img/clearlink/popup-en.png" }, alt: { pl: "Okienko wtyczki", en: "The extension popup" }, t: { pl: "Okienko", en: "Popup" }, d: { pl: "licznik i „Wyłącz na tej stronie”", en: "a counter and “Turn off on this site”" } },
          { src: { pl: "img/clearlink/test-pl.png", en: "img/clearlink/test-en.png" }, alt: { pl: "Test linku: usunięte parametry są przekreślone", en: "Link tester: removed parameters are crossed out" }, t: { pl: "Test linku", en: "Link tester" }, d: { pl: "usunięte kawałki są przekreślone", en: "removed parts are crossed out" } },
          { src: { pl: "img/clearlink/settings-pl.png", en: "img/clearlink/settings-en.png" }, alt: { pl: "Pełny panel ustawień", en: "The full settings panel" }, t: { pl: "Pełne ustawienia", en: "Full settings" }, d: { pl: "z wyszukiwarką i zwijanymi sekcjami", en: "with search and collapsible sections" } }
        ]
      },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "Usuwa tylko to, co jest na liście znanych śmieci. Parametry potrzebne stronie zawsze zostają.", en: "It removes only known junk. Parameters a site needs always stay." },
        items: [
          { icon: "clipboard", t: { pl: "Ctrl+C", en: "Ctrl+C" }, d: { pl: "Wszystkie linki w zaznaczeniu, także w wersji HTML przy wklejaniu do Worda czy maila.", en: "Every link in the selection, also as HTML when pasting into Word or an email." } },
          { icon: "share", t: { pl: "Przyciski „Udostępnij”", en: "Share buttons" }, d: { pl: "„Kopiuj link” na YouTube, Spotify, Instagramie, TikToku i innych stronach.", en: "“Copy link” on YouTube, Spotify, Instagram, TikTok and other sites." } },
          { icon: "cursor", t: { pl: "Prawy przycisk", en: "Right-click" }, d: { pl: "„Kopiuj adres linku” daje czysty adres, a w menu jest też „Kopiuj czysty link”.", en: "“Copy link address” gives a clean URL, and the menu also has “Copy clean link”." } },
          { icon: "bar", t: { pl: "Pasek adresu", en: "Address bar" }, d: { pl: "Otwierana strona od razu traci utm_source i podobne. Amazon skraca się do /dp/ASIN.", en: "Opened pages drop utm_source and friends right away. Amazon shrinks to /dp/ASIN." } },
          { icon: "link", t: { pl: "Znane śmieci", en: "Known junk" }, d: { pl: "utm_*, fbclid, gclid, msclkid, igsh, si, mc_cid, srsltid i wiele innych.", en: "utm_*, fbclid, gclid, msclkid, igsh, si, mc_cid, srsltid and many more." } },
          { icon: "globe", t: { pl: "Reguły dla serwisów", en: "Per-site rules" }, d: { pl: "YouTube, Spotify, Instagram, TikTok, X, Facebook, Reddit, Amazon, AliExpress, Allegro, eBay, LinkedIn.", en: "YouTube, Spotify, Instagram, TikTok, X, Facebook, Reddit, Amazon, AliExpress, Allegro, eBay, LinkedIn." } },
          { icon: "unwrap", t: { pl: "Przekierowania", en: "Redirects" }, d: { pl: "Z l.facebook.com, google/url i youtube.com/redirect wyciąga prawdziwy adres.", en: "Pulls the real address out of l.facebook.com, google/url and youtube.com/redirect." } },
          { icon: "tag", t: { pl: "Reflinki", en: "Referral codes" }, d: { pl: "tag= na Amazonie, aff_* na AliExpress i kody eBaya. Osobny przełącznik.", en: "tag= on Amazon, aff_* on AliExpress and eBay codes. A separate switch." } },
          { icon: "flask", t: { pl: "Test linku", en: "Link tester" }, d: { pl: "Wklej link i zobacz czystą wersję z przekreślonymi usuniętymi parametrami.", en: "Paste a link and see the clean version with removed parameters crossed out." } },
          { icon: "ban", t: { pl: "Wyjątki", en: "Exceptions" }, d: { pl: "Lista domen, na których nic nie robi, i „Wyłącz na tej stronie”.", en: "A list of domains it leaves alone, and “Turn off on this site”." } },
          { icon: "refresh", t: { pl: "Sama się aktualizuje", en: "Updates itself" }, d: { pl: "NEW na ikonie, gdy wyjdzie nowa wersja, i samo-przeładowanie po wgraniu plików.", en: "NEW on the icon when a new version is out, and a self-reload after you drop in the files." } },
          { icon: "lock", t: { pl: "Prywatna", en: "Private" }, d: { pl: "Czyści lokalnie i niczego nie wysyła. Jedyne połączenie to sprawdzanie wersji.", en: "Cleans locally and sends nothing. The only network request is a version check." } }
        ]
      },
      cards: {
        title: { pl: "Przed i po", en: "Before and after" },
        nav: { pl: "Przed i po", en: "Before & after" },
        sub: { pl: "Tak wyglądają linki, które kopiujesz, i to, co trafia do schowka.", en: "The links you copy, and what lands in your clipboard." },
        items: [
          { t: "YouTube", d: "`youtu.be/dQw4w9WgXcQ?si=Ab3xYz` → `youtu.be/dQw4w9WgXcQ`" },
          { t: "Spotify", d: "`open.spotify.com/track/ID?si=abc` → `open.spotify.com/track/ID`" },
          { t: "Instagram", d: "`instagram.com/reel/C1abc/?igsh=MWx0` → `instagram.com/reel/C1abc/`" },
          { t: { pl: "Sklep z reklamy", en: "A shop from an ad" }, d: "`sklep.pl/produkt?utm_source=fb&utm_medium=cpc&fbclid=IwAR` → `sklep.pl/produkt`" },
          { t: "Amazon", d: "`amazon.pl/Nazwa-Produktu/dp/B0CB6Y5Q8W/ref=sr_1_3?crid=X&keywords=Y&qid=1&tag=ktos-21` → `amazon.pl/dp/B0CB6Y5Q8W`" },
          { t: "Facebook", d: "`l.facebook.com/l.php?u=https%3A%2F%2Fexample.com%2F%3Futm_source%3Dfb` → `example.com/`" }
        ],
        note: { pl: "Parametry potrzebne do działania strony zawsze zostają: `v`, `t` i `list` na YouTube, `q`, `page` i `sort` w wyszukiwarkach, `token` i `code` przy logowaniu. Nieznany parametr też zostaje.", en: "Parameters sites need always stay: `v`, `t` and `list` on YouTube, `q`, `page` and `sort` in search, `token` and `code` for logins. Unknown parameters stay too." }
      },
      spotlight: {
        title: { pl: "Uczciwie: czego nie wyczyści", en: "Honestly: what it can’t clean" },
        sub: { pl: "ClearLink nie łączy się z siecią i działa tylko w przeglądarce, więc ma kilka granic.", en: "ClearLink never goes online and only works in the browser, so it has a few limits." },
        points: [
          { pl: "**Strony przeglądarki i sklep z rozszerzeniami**: tam żadna wtyczka nie może działać", en: "**Browser pages and the extension store**: no extension may run there" },
          { pl: "**Linki skopiowane poza przeglądarką** (Discord, Spotify, system): wklej je w „Test linku”", en: "**Links copied outside the browser** (Discord, Spotify, the system): paste them into “Test a link”" },
          { pl: "**t.co i inne skracacze**: prawdziwy adres zna tylko ich serwer", en: "**t.co and other shorteners**: only their server knows the real address" },
          { pl: "**Dostęp do wszystkich stron** jest potrzebny, bo linki kopiujesz wszędzie. Wtyczka zagląda tylko w to, co właśnie kopiujesz", en: "**Access to all sites** is needed because you copy links everywhere. It only looks at what you’re copying" }
        ]
      },
      install: {
        title: { pl: "Instalacja w minutę", en: "Installed in a minute" },
        sub: { pl: "Wtyczki nie ma w sklepie Chrome, więc wgrywasz ją z pliku. W Brave, Chrome i Edge to pięć kroków:", en: "The extension isn’t in the Chrome Web Store, so you load it from a file. In Brave, Chrome and Edge it takes five steps:" },
        steps: [
          { pl: "Pobierz **clearlink-vX.Y.zip** i rozpakuj go do folderu.", en: "Download **clearlink-vX.Y.zip** and unzip it to a folder." },
          { pl: "Otwórz `brave://extensions`, `chrome://extensions` albo `edge://extensions`.", en: "Open `brave://extensions`, `chrome://extensions` or `edge://extensions`." },
          { pl: "Włącz **Tryb programisty** w prawym górnym rogu.", en: "Turn on **Developer mode** in the top-right corner." },
          { pl: "Kliknij **Załaduj rozpakowane** i wskaż rozpakowany folder.", en: "Click **Load unpacked** and pick the unzipped folder." },
          { pl: "Przypnij ikonę ClearLink i skopiuj dowolny link. Karty otwarte wcześniej odśwież raz (F5).", en: "Pin the ClearLink icon and copy any link. Refresh tabs that were already open (F5)." }
        ],
        note: [
          { pl: "**Aktualizacja:** gdy na ikonie pojawi się NEW, rozpakuj nową paczkę do tego samego folderu. Wtyczka przeładuje się sama w pół minuty, a ustawienia zostaną.", en: "**Updating:** when the icon shows NEW, unzip the new package into the same folder. The extension reloads itself within half a minute and keeps your settings." },
          { pl: "**Firefox (128 lub nowszy):** osobna paczka `clearlink-firefox-vX.Y.xpi`. Zapisz ją na dysku (prawy przycisk → „Zapisz element docelowy jako…”), otwórz `about:debugging#/runtime/this-firefox`, kliknij **Tymczasowo wczytaj dodatek…** i wskaż plik. Paczka nie jest podpisana przez Mozillę, więc działa do zamknięcia przeglądarki.", en: "**Firefox (128 or newer):** a separate package, `clearlink-firefox-vX.Y.xpi`. Save it to disk (right-click → “Save Link As…”), open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on…** and pick the file. It isn’t signed by Mozilla, so it works until you close the browser." }
        ]
      },
      final: {
        title: { pl: "Czyste linki od dziś", en: "Clean links from today" },
        sub: { pl: "Za darmo, bez konta i bez reklam.", en: "Free, no account, no ads." },
        links: [{ href: "https://github.com/Grayekk/clearlink/blob/main/CHANGELOG.md", t: { pl: "Lista zmian", en: "Changelog" } }]
      },
      note: { pl: "ClearLink nie jest powiązany z żadnym z wymienionych serwisów.", en: "ClearLink is not affiliated with any of the services listed." }
    }
  },
  {
    name: "PermaQR",
    kind: { pl: "Aplikacja w przeglądarce", en: "Web app" },
    icon: "https://grayekk.github.io/permaqr/logo-192.png",
    summary: {
      pl: "Darmowy generator kodów QR, które nigdy nie wygasają. Treść jest zapisana w samym kodzie, bez serwera, konta i reklam.",
      en: "A free generator of QR codes that never expire. The content lives in the code itself, with no server, account or ads."
    },
    features: [
      { pl: "9 rodzajów kodów: link, tekst, Wi-Fi, wizytówka, e-mail, SMS, telefon, lokalizacja i wydarzenie", en: "9 code types: link, text, Wi-Fi, contact card, email, SMS, phone, location and event" },
      { pl: "Własne kolory, zaokrąglone moduły i kropki, logo na środku i 5 gotowych stylów", en: "Custom colours, rounded modules and dots, a logo in the middle and 5 ready-made styles" },
      { pl: "PNG do 4096 px, SVG do druku i arkusz A4 z 1-24 kodami", en: "PNG up to 4096 px, SVG for print and an A4 sheet with 1-24 codes" },
      { pl: "Wszystko w przeglądarce, działa offline i na telefonie jak aplikacja", en: "Runs entirely in your browser, works offline and like an app on your phone" }
    ],
    tags: [{ pl: "Przeglądarka", en: "Browser" }, { pl: "Telefon", en: "Mobile" }, "PL / EN", "MIT"],
    shot: {
      pl: "img/permaqr/hero-pl.png", en: "img/permaqr/hero-en.png", fit: "cover",
      alt: { pl: "PermaQR: fioletowy kod QR z linkiem obok formularza", en: "PermaQR: a violet QR code for a link next to the form" }
    },
    open: "https://grayekk.github.io/permaqr/",
    repo: "https://github.com/Grayekk/permaqr",
    slug: "permaqr",
    // Kolory z logo: fioletowy gradient (#9b7dff → #7c5cff → #5233d9) i białe moduły kodu
    theme: {
      "--bg": "#100f16", "--bg2": "#15131d", "--card": "#1b1925", "--line": "#2c2939",
      "--text": "#eeecf6", "--muted": "#a7a3b8",
      "--accent": "#9b7dff", "--accent-rgb": "155,125,255", "--btn": "#7c5cff", "--btn-hover": "#8d70ff", "--on-btn": "#fff",
      "--glow2": "rgba(82,51,217,.14)", "--code": "#dcd2ff", "--em": "linear-gradient(100deg,#c4b3ff,#9b7dff 50%,#7c5cff)"
    },
    page: {
      eyebrow: { pl: "Darmowy · bez rejestracji · działa offline", en: "Free · no sign-up · works offline" },
      headline: { pl: "Kody QR, które *nigdy nie wygasają*", en: "QR codes that *never expire*" },
      lead: { pl: "Treść jest zapisana w samym kodzie i nie przechodzi przez żaden serwer, więc wydrukowany kod działa zawsze. Bez konta, reklam i śledzenia: wszystko dzieje się w Twojej przeglądarce.", en: "The content is stored in the code itself and never goes through a server, so a printed code keeps working forever. No account, ads or tracking: everything happens in your browser." },
      meta: { pl: "9 rodzajów kodów · PNG, SVG i druk A4 · nic nie wysyła", en: "9 code types · PNG, SVG and A4 print · uploads nothing" },
      look: {
        title: { pl: "Tak to wygląda", en: "How it looks" },
        sub: { pl: "Wybierasz rodzaj, wpisujesz treść, a kod rysuje się na żywo obok. Pod spodem widać dokładnie, co jest w nim zapisane.", en: "Pick a type, type the content and the code draws itself live alongside. Below it you see exactly what’s encoded." },
        items: [
          { src: { pl: "img/permaqr/wifi-pl.png", en: "img/permaqr/wifi-en.png" }, alt: { pl: "Kod Wi-Fi: nazwa sieci, zabezpieczenie i hasło", en: "A Wi-Fi code: network name, security and password" }, t: "Wi-Fi", d: { pl: "goście łączą się bez przepisywania hasła", en: "guests connect without typing the password" } },
          { src: { pl: "img/permaqr/vcard-pl.png", en: "img/permaqr/vcard-en.png" }, alt: { pl: "Wizytówka vCard w kodzie z kropek", en: "A vCard contact in a dotted code" }, t: { pl: "Wizytówka", en: "Contact card" }, d: { pl: "z polskimi znakami, dwoma telefonami i adresem", en: "with accents, two phone numbers and an address" } },
          { src: { pl: "img/permaqr/style-pl.png", en: "img/permaqr/style-en.png" }, alt: { pl: "Ustawienia wyglądu kodu", en: "Code style settings" }, t: { pl: "Wygląd", en: "Style" }, d: { pl: "kolory, kształt modułów, narożniki i logo", en: "colours, module shape, corners and a logo" } }
        ]
      },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "Wszystko, czego potrzeba do kodu na wizytówkę, ulotkę, menu czy drzwi kawiarni.", en: "Everything you need for a code on a business card, flyer, menu or café door." },
        items: [
          { icon: "qr", t: { pl: "Kody statyczne", en: "Static codes" }, d: { pl: "Treść jest w samym wzorze kropek. Bez pośredników, bez limitu skanów i bez daty ważności.", en: "The content is in the pattern itself. No middleman, no scan limit and no expiry date." } },
          { icon: "link", t: { pl: "Bezpieczne linki", en: "Safe links" }, d: { pl: "Sam dopisze https:// i ostrzeże przed skracaczami i kodami „dynamicznymi” (bit.ly, qrco.de…).", en: "Adds https:// for you and warns about shorteners and “dynamic” codes (bit.ly, qrco.de…)." } },
          { icon: "phone", t: { pl: "Wi-Fi i wizytówka", en: "Wi-Fi and contacts" }, d: { pl: "Poprawnie zapisane znaki specjalne w haśle, vCard z polskimi znakami.", en: "Special characters in passwords handled properly, vCards with accents." } },
          { icon: "map", t: { pl: "Lokalizacja", en: "Location" }, d: { pl: "Wklej link z Google Maps, a współrzędne wyciągniemy na Twoim urządzeniu.", en: "Paste a Google Maps link and the coordinates are extracted on your device." } },
          { icon: "palette", t: { pl: "Wygląd", en: "Style" }, d: { pl: "Kolory z kontrolą kontrastu, przezroczyste tło, kropki, narożniki i logo na środku.", en: "Colours with a contrast check, transparent background, dots, corners and a centre logo." } },
          { icon: "save", t: { pl: "PNG i SVG", en: "PNG and SVG" }, d: { pl: "PNG do 4096 px, SVG do druku, kopiowanie do schowka i udostępnianie z telefonu.", en: "PNG up to 4096 px, SVG for print, copy to clipboard and share from your phone." } },
          { icon: "grid", t: { pl: "Druk A4", en: "A4 print" }, d: { pl: "1, 4, 12 albo 24 kody na stronie, z podpisem pod spodem.", en: "1, 4, 12 or 24 codes per page, with a caption underneath." } },
          { icon: "check", t: { pl: "Czy się skanuje?", en: "Does it scan?" }, d: { pl: "Przeglądarka sama odczyta kod i porówna treść (Chrome na Androidzie i macOS).", en: "The browser reads the code back and compares the content (Chrome on Android and macOS)." } },
          { icon: "clock", t: { pl: "Historia", en: "History" }, d: { pl: "Ostatnie kody na tym urządzeniu. Hasła Wi-Fi zapisuje tylko, gdy tak zaznaczysz.", en: "Recent codes on this device. Wi-Fi passwords are saved only if you opt in." } },
          { icon: "lock", t: { pl: "Prywatny", en: "Private" }, d: { pl: "Treść, hasła i logo nigdzie nie są wysyłane. Bez konta, ciasteczek i analityki.", en: "Content, passwords and logos are never uploaded. No account, cookies or analytics." } },
          { icon: "moon", t: { pl: "Offline i jak aplikacja", en: "Offline, like an app" }, d: { pl: "Dodaj do ekranu głównego: własna ikona, pełny ekran i działa bez internetu.", en: "Add it to your home screen: its own icon, full screen and works without internet." } },
          { icon: "globe", t: { pl: "Polski i angielski", en: "Polish and English" }, d: { pl: "Przełącznik PL / EN, jasny i ciemny motyw według systemu.", en: "A PL / EN switch, light and dark themes following your system." } }
        ]
      },
      cards: {
        title: { pl: "9 rodzajów kodów", en: "9 code types" },
        nav: { pl: "Rodzaje kodów", en: "Code types" },
        sub: { pl: "Telefon od razu wie, co zrobić po zeskanowaniu: otworzyć stronę, połączyć się z siecią albo zapisać kontakt.", en: "After scanning, the phone knows what to do: open a page, join a network or save a contact." },
        items: [
          { t: "Link", d: { pl: "Strona, menu, formularz. Dopisuje `https://` i ostrzega przed skracaczami.", en: "A website, menu or form. Adds `https://` and warns about shorteners." } },
          { t: { pl: "Tekst", en: "Text" }, d: { pl: "Dowolna treść, z licznikiem znaków i bajtów.", en: "Any text, with a character and byte counter." } },
          { t: "Wi-Fi", d: { pl: "WPA/WEP albo otwarta, także sieć ukryta.", en: "WPA/WEP or open, hidden networks too." } },
          { t: { pl: "Wizytówka", en: "Contact card" }, d: { pl: "vCard 3.0: imię, firma, dwa telefony, e-mail, strona i adres.", en: "vCard 3.0: name, company, two phones, email, website and address." } },
          { t: "E-mail", d: { pl: "Adresat, temat i treść wiadomości gotowe do wysłania.", en: "Recipient, subject and body ready to send." } },
          { t: "SMS", d: { pl: "Numer i treść SMS-a, np. do zgłoszeń czy konkursów.", en: "A number and message, e.g. for sign-ups or contests." } },
          { t: { pl: "Telefon", en: "Phone" }, d: { pl: "Jedno dotknięcie i dzwoni.", en: "One tap and it calls." } },
          { t: { pl: "Lokalizacja", en: "Location" }, d: { pl: "Współrzędne albo link z Google Maps, otwiera mapę w telefonie.", en: "Coordinates or a Google Maps link, opens the map on the phone." } },
          { t: { pl: "Wydarzenie", en: "Event" }, d: { pl: "Termin w kalendarzu, także całodniowy, z miejscem i opisem.", en: "A calendar entry, all-day too, with a place and description." } }
        ],
        note: { pl: "**Uczciwie:** statycznego kodu nie da się zmienić po wydrukowaniu. Jeśli adres ma się zmieniać (menu, cennik), zakoduj link do własnej strony, którą możesz edytować.", en: "**Honestly:** a static code can’t be changed once printed. If the address will change (a menu, a price list), encode a link to your own page that you can edit." }
      },
      spotlight: {
        title: { pl: "Pobierz, wydrukuj, udostępnij", en: "Download, print, share" },
        sub: { pl: "Gotowy kod zabierasz w takiej formie, jakiej potrzebujesz.", en: "Take the finished code in whatever form you need." },
        img: { src: { pl: "img/permaqr/export-pl.png", en: "img/permaqr/export-en.png" }, alt: { pl: "Panel „Pobierz i użyj”", en: "The “Download and use” panel" } },
        points: [
          { pl: "**PNG** od 512 do 4096 px i **SVG** do druku w dowolnym rozmiarze", en: "**PNG** from 512 to 4096 px and **SVG** for print at any size" },
          { pl: "**Najmniejszy zalecany wydruk** podany w centymetrach", en: "**Smallest recommended print** size in centimetres" },
          { pl: "**Arkusz A4** z 1, 4, 12 albo 24 kodami i podpisem", en: "**A4 sheet** with 1, 4, 12 or 24 codes and a caption" },
          { pl: "**Kopiuj obraz** i **Udostępnij** prosto z telefonu", en: "**Copy image** and **Share** straight from your phone" }
        ]
      },
      install: {
        title: { pl: "Jak zacząć", en: "Getting started" },
        sub: { pl: "Nic nie instalujesz. PermaQR działa od razu w przeglądarce.", en: "Nothing to install. PermaQR runs right in your browser." },
        steps: [
          { pl: "Kliknij **Otwórz PermaQR**.", en: "Click **Open PermaQR**." },
          { pl: "Wybierz rodzaj kodu i wpisz treść. Kod pojawi się od razu obok.", en: "Pick a code type and fill in the content. The code appears right alongside." },
          { pl: "Dopasuj wygląd albo wybierz jeden z **gotowych stylów**.", en: "Adjust the style or pick one of the **ready-made styles**." },
          { pl: "Pobierz PNG lub SVG albo wydrukuj arkusz A4. Przed dużym wydrukiem sprawdź kod aparatem.", en: "Download a PNG or SVG, or print an A4 sheet. Check the code with your camera before a big print run." },
          { pl: "Na telefonie wybierz **Dodaj do ekranu głównego** (Safari: Udostępnij, Chrome: menu ⋮).", en: "On your phone, choose **Add to Home Screen** (Safari: Share, Chrome: the ⋮ menu)." }
        ]
      },
      final: {
        title: { pl: "Twój kod, na zawsze", en: "Your code, for good" },
        sub: { pl: "Za darmo, bez konta i bez reklam.", en: "Free, no account, no ads." },
        links: [{ href: "https://github.com/Grayekk/permaqr/blob/main/CHANGELOG.md", t: { pl: "Lista zmian", en: "Changelog" } }]
      },
      note: { pl: "„QR Code” jest zastrzeżonym znakiem towarowym DENSO WAVE INCORPORATED. Generator QR: qrcode.js, Kazuhiko Arase (MIT).", en: "“QR Code” is a registered trademark of DENSO WAVE INCORPORATED. QR generator: qrcode.js by Kazuhiko Arase (MIT)." }
    }
  },
  {
    name: "PageDesk",
    kind: { pl: "Aplikacja w przeglądarce", en: "Web app" },
    icon: "https://grayekk.github.io/pagedesk/icons/icon-192.png",
    summary: {
      pl: "Darmowe narzędzia PDF i zamiana Worda, Excela czy zdjęć na PDF. Wszystko dzieje się w przeglądarce, więc pliki nie opuszczają Twojego urządzenia.",
      en: "Free PDF tools plus Word, Excel and image to PDF conversion. Everything happens in your browser, so your files never leave your device."
    },
    features: [
      { pl: "Łączenie, dzielenie, obracanie i przestawianie stron przeciąganiem", en: "Merge, split, rotate and reorder pages by dragging" },
      { pl: "Word, Excel, PowerPoint i zdjęcia na PDF, a strony PDF na JPG lub PNG", en: "Word, Excel, PowerPoint and images to PDF, and PDF pages to JPG or PNG" },
      { pl: "Numery stron, znak wodny z podglądem i metadane", en: "Page numbers, a watermark with live preview, and metadata" },
      { pl: "Bez wysyłania plików, konta i reklam. Działa offline i na telefonie", en: "No uploads, account or ads. Works offline and on your phone" }
    ],
    tags: [{ pl: "Przeglądarka", en: "Browser" }, { pl: "Telefon", en: "Mobile" }, "PL / EN", "MIT"],
    shot: {
      pl: "img/pagedesk/hero-pl.png", en: "img/pagedesk/hero-en.png", fit: "cover",
      alt: { pl: "PageDesk: stół roboczy z miniaturami stron z trzech plików i panelem pobierania", en: "PageDesk: the workbench with page thumbnails from three files and the download panel" }
    },
    open: "https://grayekk.github.io/pagedesk/",
    repo: "https://github.com/Grayekk/pagedesk",
    slug: "pagedesk",
    formerly: "OwnPDF",
    // Kolory z logo: pomarańczowy gradient (#ffa04d → #ff7a1a → #ea5a06), ciemny brąz #1d1208 na przyciskach
    theme: {
      "--bg": "#110e0b", "--bg2": "#17130f", "--card": "#1e1914", "--line": "#322a22",
      "--text": "#f3eee9", "--muted": "#ada298",
      "--accent": "#ff8a2e", "--accent-rgb": "255,138,46", "--btn": "#ff7a1a", "--btn-hover": "#ff8c38", "--on-btn": "#1d1208",
      "--glow2": "rgba(234,90,6,.12)", "--code": "#ffd2ad", "--em": "linear-gradient(100deg,#ffb877,#ff8a2e 50%,#ff6a0a)"
    },
    page: {
      eyebrow: { pl: "Darmowy · bez wysyłania plików · działa offline", en: "Free · no uploads · works offline" },
      headline: { pl: "Narzędzia PDF, w których *Twój PDF zostaje u Ciebie*", en: "PDF tools where *your PDF stays with you*" },
      lead: { pl: "Popularne serwisy „PDF online” wysyłają umowy, skany dowodów i faktury na swoje serwery. PageDesk robi wszystko w Twojej przeglądarce, więc pliki nie mają dokąd wyjść.", en: "Popular “PDF online” sites upload your contracts, ID scans and invoices to their servers. PageDesk does everything in your browser, so your files have nowhere to go." },
      meta: { pl: "Łączenie, podział, Office → PDF, znak wodny · bez konta i limitów", en: "Merge, split, Office → PDF, watermark · no account or limits" },
      look: {
        title: { pl: "Tak to wygląda", en: "How it looks" },
        sub: { pl: "Pliki wrzucasz na stół roboczy, układasz strony jak karty, a po prawej wybierasz, co z nimi zrobić.", en: "Drop files on the workbench, arrange pages like cards, and pick what to do with them on the right." },
        items: [
          { src: { pl: "img/pagedesk/bench-pl.png", en: "img/pagedesk/bench-en.png" }, alt: { pl: "Stół roboczy z kolorowymi miniaturami stron", en: "The workbench with colour-coded page thumbnails" }, t: { pl: "Stół roboczy", en: "Workbench" }, d: { pl: "każdy plik ma swój kolor, strony przestawiasz przeciąganiem", en: "each file has its colour, drag pages to reorder" } },
          { src: { pl: "img/pagedesk/split-pl.png", en: "img/pagedesk/split-en.png" }, alt: { pl: "Podział PDF według zakresów 1-3, 4-6", en: "Splitting a PDF by ranges 1-3, 4-6" }, t: { pl: "Podział", en: "Split" }, d: { pl: "zakresy, co N stron albo każda strona osobno", en: "ranges, every N pages or one file per page" } },
          { src: { pl: "img/pagedesk/watermark-pl.png", en: "img/pagedesk/watermark-en.png" }, alt: { pl: "Podgląd strony ze znakiem wodnym KOPIA i numerem strony", en: "A page preview with a COPY watermark and a page number" }, t: { pl: "Znak wodny", en: "Watermark" }, d: { pl: "podgląd na żywo, razem z numerami stron", en: "live preview, together with page numbers" } }
        ]
      },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "To, po co zwykle wrzuca się plik do „PDF online”, tylko bez wysyłania go komukolwiek.", en: "What you’d normally upload to a “PDF online” site for, without sending the file to anyone." },
        items: [
          { icon: "grid", t: { pl: "Stół roboczy", en: "Workbench" }, d: { pl: "Przeciągnij pliki albo wklej je Ctrl+V. Strony przestawiasz myszą i palcem.", en: "Drag files in or paste them with Ctrl+V. Reorder pages with a mouse or a finger." } },
          { icon: "copy", t: { pl: "Łączenie i strony", en: "Merge and pages" }, d: { pl: "Łączenie plików, obracanie, usuwanie, duplikowanie, pusta strona i wyodrębnianie.", en: "Merge files, rotate, delete, duplicate, add a blank page and extract." } },
          { icon: "list", t: { pl: "Podział", en: "Split" }, d: { pl: "Według zakresów (`1-3, 5, 8-10`), co N stron albo każda osobno. Kilka plików w ZIP.", en: "By ranges (`1-3, 5, 8-10`), every N pages or one per page. Several files come as a ZIP." } },
          { icon: "phone", t: { pl: "Zdjęcia → PDF", en: "Images → PDF" }, d: { pl: "JPG, PNG i WebP z telefonu: obrót według EXIF, A4 lub Letter, marginesy.", en: "JPG, PNG and WebP from your phone: EXIF rotation, A4 or Letter, margins." } },
          { icon: "save", t: { pl: "PDF → obrazy", en: "PDF → images" }, d: { pl: "Strony jako JPG lub PNG w 72, 150 albo 300 DPI. Wszystkie albo zaznaczone.", en: "Pages as JPG or PNG at 72, 150 or 300 DPI. All of them or just the selected ones." } },
          { icon: "note", t: { pl: "Office → PDF", en: "Office → PDF" }, d: { pl: "Word, Excel, PowerPoint i TXT od razu, w ułamku sekundy, nawet na telefonie.", en: "Word, Excel, PowerPoint and TXT straight away, in a split second, even on a phone." } },
          { icon: "flask", t: { pl: "Dokładna konwersja", en: "Exact conversion" }, d: { pl: "LibreOffice w przeglądarce dla trudnych dokumentów. Pobiera się raz (ok. 150 MB).", en: "LibreOffice in your browser for tricky documents. Downloaded once (about 150 MB)." } },
          { icon: "book", t: { pl: "Numery stron", en: "Page numbers" }, d: { pl: "6 pozycji, 3 formaty, polskie znaki i numeracja od dowolnej strony.", en: "6 positions, 3 formats and numbering from any page and number." } },
          { icon: "shield", t: { pl: "Znak wodny", en: "Watermark" }, d: { pl: "Np. „Kopia dla banku” na skanie dowodu. Kąt, kolor i przezroczystość z podglądem.", en: "E.g. “Copy for the bank” on an ID scan. Angle, colour and opacity with a preview." } },
          { icon: "lock", t: { pl: "Pliki zostają u Ciebie", en: "Files stay with you" }, d: { pl: "Żadne zapytanie sieciowe nie zawiera Twoich plików. Bez konta, ciasteczek i analityki.", en: "No network request ever carries your files. No account, cookies or analytics." } },
          { icon: "moon", t: { pl: "Offline i jak aplikacja", en: "Offline, like an app" }, d: { pl: "Dodaj do ekranu głównego: własna ikona, pełny ekran i działa bez internetu.", en: "Add it to your home screen: its own icon, full screen and works without internet." } },
          { icon: "cursor", t: { pl: "Wygodny", en: "Handy" }, d: { pl: "Cofanie i ponawianie (Ctrl+Z / Ctrl+Y), skróty klawiszowe, własna nazwa pliku.", en: "Undo and redo (Ctrl+Z / Ctrl+Y), keyboard shortcuts and your own file name." } }
        ]
      },
      cards: {
        title: { pl: "Obsługiwane formaty", en: "Supported formats" },
        nav: { pl: "Formaty", en: "Formats" },
        sub: { pl: "Na stół możesz wrzucić kilka plików naraz, różnych rodzajów. Wynik pobierasz jako PDF, a strony także jako JPG lub PNG.", en: "Drop several files at once, of different kinds. Download the result as a PDF, and pages also as JPG or PNG." },
        items: [
          { t: "PDF", d: { pl: "`.pdf` bez konwersji (bez plików chronionych hasłem).", en: "`.pdf` with no conversion (not password-protected files)." } },
          { t: { pl: "Zdjęcia i skany", en: "Photos and scans" }, d: { pl: "`.jpg` `.png` `.webp`, także wklejone Ctrl+V. Jedno zdjęcie to jedna strona.", en: "`.jpg` `.png` `.webp`, pasted with Ctrl+V too. One photo is one page." } },
          { t: "Word", d: { pl: "`.docx` w szybkim i dokładnym silniku.", en: "`.docx` in the fast and the exact engine." } },
          { t: { pl: "Excel i arkusze", en: "Excel and spreadsheets" }, d: { pl: "`.xlsx` `.xlsm` `.xls` `.ods` `.csv` w obu silnikach.", en: "`.xlsx` `.xlsm` `.xls` `.ods` `.csv` in both engines." } },
          { t: "PowerPoint", d: { pl: "`.pptx` w obu silnikach.", en: "`.pptx` in both engines." } },
          { t: { pl: "Zwykły tekst", en: "Plain text" }, d: { pl: "`.txt` w obu silnikach.", en: "`.txt` in both engines." } },
          { t: "OpenDocument", d: { pl: "`.odt` `.odp` tylko w dokładnym silniku.", en: "`.odt` `.odp` in the exact engine only." } },
          { t: { pl: "Starszy Office i RTF", en: "Older Office and RTF" }, d: { pl: "`.doc` `.ppt` `.rtf` tylko w dokładnym silniku.", en: "`.doc` `.ppt` `.rtf` in the exact engine only." } }
        ],
        note: { pl: "**Uczciwie:** PageDesk nie otwiera PDF-ów z hasłem, nie kompresuje PDF-ów, nie edytuje w nich tekstu i nie zamienia PDF na Worda.", en: "**Honestly:** PageDesk doesn’t open password-protected PDFs, compress PDFs, edit text in them or convert PDF to Word." }
      },
      spotlight: {
        title: { pl: "Dodatki przy każdym pobraniu", en: "Extras on every download" },
        sub: { pl: "Ustawiasz raz w zakładce „Dodatki”, a działają przy pobieraniu całości, zaznaczonych stron, podziale i wyodrębnianiu.", en: "Set them once in the “Extras” tab and they apply when you download everything, the selection, a split or an extract." },
        img: { src: { pl: "img/pagedesk/numbers-pl.png", en: "img/pagedesk/numbers-en.png" }, alt: { pl: "Zakładka Dodatki: ustawienia numerów stron", en: "The Extras tab: page number settings" } },
        points: [
          { pl: "**Numery stron:** „1”, „1 / 10” albo „Strona 1 z 10”, w jednym z 6 miejsc", en: "**Page numbers:** “1”, “1 / 10” or “Page 1 of 10”, in one of 6 spots" },
          { pl: "**Znak wodny** na wszystkich stronach albo tylko na zaznaczonych", en: "**Watermark** on every page or only on the selected ones" },
          { pl: "**Metadane:** własny tytuł i autor albo usunięcie wszystkich", en: "**Metadata:** your own title and author, or strip it all" },
          { pl: "**Podgląd** strony z numerem i znakiem wodnym przed pobraniem", en: "**Preview** of a page with its number and watermark before downloading" }
        ]
      },
      install: {
        title: { pl: "Jak zacząć", en: "Getting started" },
        sub: { pl: "Nic nie instalujesz. PageDesk działa od razu w przeglądarce.", en: "Nothing to install. PageDesk runs right in your browser." },
        steps: [
          { pl: "Kliknij **Otwórz PageDesk**.", en: "Click **Open PageDesk**." },
          { pl: "Przeciągnij pliki na stół albo kliknij **Wybierz pliki**.", en: "Drag files onto the workbench or click **Choose files**." },
          { pl: "Ułóż, obróć albo usuń strony. Ctrl+Z cofa każdą zmianę.", en: "Arrange, rotate or delete pages. Ctrl+Z undoes any change." },
          { pl: "Wybierz zakładkę po prawej: **Pobierz**, **Podziel**, **Zdjęcia**, **PDF → obrazy** albo **Dodatki**.", en: "Pick a tab on the right: **Download**, **Split**, **Images**, **PDF → images** or **Extras**." },
          { pl: "Na telefonie wybierz **Dodaj do ekranu głównego** (Safari: Udostępnij, Chrome: menu ⋮).", en: "On your phone, choose **Add to Home Screen** (Safari: Share, Chrome: the ⋮ menu)." }
        ],
        note: { pl: "**Sprawdź to sam:** otwórz PageDesk, włącz tryb samolotowy i dalej łącz, dziel i obracaj. Działa, bo nic nie musi iść przez internet.", en: "**Try it yourself:** open PageDesk, turn on airplane mode and keep merging, splitting and rotating. It works because nothing has to go over the internet." }
      },
      final: {
        title: { pl: "Twój PDF, Twoje urządzenie", en: "Your PDF, your device" },
        sub: { pl: "Za darmo, bez konta, limitów i reklam.", en: "Free, with no account, limits or ads." },
        links: [{ href: "https://github.com/Grayekk/pagedesk/blob/main/CHANGELOG.md", t: { pl: "Lista zmian", en: "Changelog" } }]
      },
      note: { pl: "Biblioteki: pdf-lib, pdf.js (Mozilla), JSZip, SheetJS, docx-to-pdf-wasm i LibreOffice (WebAssembly), każda na własnej licencji.", en: "Libraries: pdf-lib, pdf.js (Mozilla), JSZip, SheetJS, docx-to-pdf-wasm and LibreOffice (WebAssembly), each under its own licence." }
    }
  },
  {
    name: "LoopKit",
    kind: { pl: "Aplikacja w przeglądarce", en: "Web app" },
    icon: "https://grayekk.github.io/loopkit/icons/icon-192.png",
    summary: {
      pl: "Darmowy kreator animowanych GIF-ów i emotek na Discorda i Twitcha. Bez znaku wodnego i konta, a obrazek nie opuszcza Twojego urządzenia.",
      en: "A free animated GIF and emote maker for Discord and Twitch. No watermark or account, and your image never leaves your device."
    },
    features: [
      { pl: "21 efektów jako warstwy i 39 gotowych zestawów, zawsze w płynnej pętli", en: "21 effects as layers and 39 presets, always in a seamless loop" },
      { pl: "Napisy jak w memach z polskimi znakami, kadr, maska koła i tło", en: "Meme captions, crop, circle mask and background" },
      { pl: "Profile Discord i Twitch z licznikiem wagi i „Dopasuj do limitu”", en: "Discord and Twitch profiles with a size counter and “Fit to limit”" },
      { pl: "GIF, MP4, WebM albo klatki PNG. Działa offline i na telefonie", en: "GIF, MP4, WebM or PNG frames. Works offline and on your phone" }
    ],
    tags: [{ pl: "Przeglądarka", en: "Browser" }, { pl: "Telefon", en: "Mobile" }, "PL / EN", "MIT"],
    shot: {
      pl: "img/loopkit/hero-pl.png", en: "img/loopkit/hero-en.png", fit: "cover",
      alt: { pl: "LoopKit: podskakująca buźka z napisem „Kiedy kawa zadziałała” i panel gotowych zestawów", en: "LoopKit: a bouncing smiley captioned “When coffee kicks in” and the presets panel" }
    },
    open: "https://grayekk.github.io/loopkit/",
    repo: "https://github.com/Grayekk/loopkit",
    slug: "loopkit",
    formerly: "OwnGIF",
    // Kolory z logo: różowy gradient (#ff8cc6 → #ff4fa3 → #df1f7c), ciemne wino #2a0716 na przyciskach
    theme: {
      "--bg": "#120d10", "--bg2": "#181115", "--card": "#1f171b", "--line": "#3a2d34",
      "--text": "#f5eef2", "--muted": "#b9a9b2",
      "--accent": "#ff6fb4", "--accent-rgb": "255,111,180", "--btn": "#ff4fa3", "--btn-hover": "#ff69b2", "--on-btn": "#2a0716",
      "--glow2": "rgba(223,31,124,.12)", "--code": "#ffc2e0", "--em": "linear-gradient(100deg,#ffa3d2,#ff4fa3 50%,#e0267f)"
    },
    page: {
      eyebrow: { pl: "Darmowy · bez znaku wodnego · działa offline", en: "Free · no watermark · works offline" },
      headline: { pl: "Animowany GIF z obrazka, *bez znaku wodnego*", en: "An animated GIF from any image, *no watermark*" },
      lead: { pl: "Wrzucasz obrazek, wybierasz ruch, np. obrót, podskok, drżenie albo tęczę, i pobierasz gotową emotkę na Discorda albo Twitcha. Wszystko liczy Twoja przeglądarka, więc obrazek nigdzie nie wychodzi.", en: "Drop in an image, pick a motion such as spin, bounce, shake or rainbow, and download a ready emote for Discord or Twitch. Your browser does all the work, so the image goes nowhere." },
      meta: { pl: "Emotki, memy, pokaz slajdów · bez konta i limitów", en: "Emotes, memes, slideshows · no account or limits" },
      look: {
        title: { pl: "Tak to wygląda", en: "How it looks" },
        sub: { pl: "Po lewej podgląd na żywo, po prawej zakładki: Efekty, Tekst, Kadr i tło, Rozmiar i Zapis.", en: "A live preview on the left, and tabs on the right: Effects, Text, Frame & background, Size and Save." },
        items: [
          { src: { pl: "img/loopkit/presets-pl.png", en: "img/loopkit/presets-en.png" }, alt: { pl: "Panel Efekty z gotowymi zestawami w grupach Emotki i Ruch", en: "The Effects panel with presets grouped into Emotes and Motion" }, t: { pl: "Gotowe zestawy", en: "Presets" }, d: { pl: "39 zestawów jednym kliknięciem, do tego „Losuj”", en: "39 presets in one click, plus “Random”" } },
          { src: { pl: "img/loopkit/text-pl.png", en: "img/loopkit/text-en.png" }, alt: { pl: "Zakładka Tekst: napis u góry i na dole, czcionka i obrys", en: "The Text tab: top and bottom caption, font and outline" }, t: { pl: "Napisy", en: "Captions" }, d: { pl: "jak w memach, 3 czcionki i animacja napisu", en: "meme style, 3 fonts and animated text" } },
          { src: { pl: "img/loopkit/chat-pl.png", en: "img/loopkit/chat-en.png" }, alt: { pl: "Szew pętli i emotka w czacie w rozmiarach 22, 48 i 128 px na ciemnym i jasnym tle", en: "The loop seam and the emote in a chat at 22, 48 and 128 px on dark and light backgrounds" }, t: { pl: "Jak w czacie", en: "As in a chat" }, d: { pl: "płynna pętla i emotka w prawdziwym rozmiarze", en: "a seamless loop and the emote at real size" } }
        ],
        wide: { src: "img/loopkit/demos.gif", alt: { pl: "Przykładowe emotki z LoopKit: podskok, obrót, bicie serca, Rage, kula disco i napis z polskimi znakami", en: "Sample LoopKit emotes: bounce, spin, heartbeat, rage, disco ball and a caption with Polish characters" } }
      },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "Wszystko, czego trzeba do emotki, mema albo awatara, bez instalowania programu.", en: "Everything you need for an emote, a meme or an avatar, with nothing to install." },
        items: [
          { icon: "grid", t: { pl: "Efekty jako warstwy", en: "Effects as layers" }, d: { pl: "21 efektów: obrót, podskok, drżenie, tęcza, Rage, galareta… Kolejność zmieniasz przeciąganiem.", en: "21 effects: spin, bounce, shake, rainbow, rage, jelly… Reorder them by dragging." } },
          { icon: "refresh", t: { pl: "Zawsze płynna pętla", en: "Always a seamless loop" }, d: { pl: "Każdy efekt robi całkowitą liczbę cykli, więc ostatnia klatka przechodzi w pierwszą bez szarpnięcia.", en: "Every effect runs a whole number of cycles, so the last frame flows into the first without a jump." } },
          { icon: "bolt", t: { pl: "Gotowe zestawy", en: "Presets" }, d: { pl: "39 zestawów w pięciu grupach: Emotki, Ruch, Kolor i światło, Memy, Do zdjęć.", en: "39 presets in five groups: Emotes, Motion, Colour & light, Memes, Photos." } },
          { icon: "note", t: { pl: "Napisy jak w memach", en: "Meme captions" }, d: { pl: "Biały tekst z czarnym obrysem u góry i na dole albo w dowolnym miejscu. Polskie znaki działają.", en: "White text with a black outline at the top and bottom, or anywhere. Full Unicode support." } },
          { icon: "palette", t: { pl: "Kadr i tło", en: "Frame and background" }, d: { pl: "Przycinanie, proporcje, maska koła. Tło przezroczyste, w kolorze albo rozmyte z obrazka.", en: "Crop, aspect ratios and a circle mask. A transparent, solid or blurred background." } },
          { icon: "eyeoff", t: { pl: "Bez obwódki", en: "No fringe" }, d: { pl: "Kolor pod krawędziami dobrany do motywu Discorda albo Twitcha, więc wokół emotki nie ma jasnej ramki.", en: "An edge colour matched to the Discord or Twitch theme, so there’s no light halo around the emote." } },
          { icon: "speed", t: { pl: "Dopasuj do limitu", en: "Fit to limit" }, d: { pl: "Licznik wagi pliku i jedno kliknięcie, które zmniejsza GIF tak, żeby zmieścił się w limicie.", en: "A file size counter and one click that shrinks the GIF until it fits the limit." } },
          { icon: "save", t: { pl: "GIF, MP4, WebM, PNG", en: "GIF, MP4, WebM, PNG" }, d: { pl: "Do tego kopiowanie, udostępnianie i paczka Twitch 112, 56 i 28 px w ZIP.", en: "Plus copy, share and a Twitch pack at 112, 56 and 28 px in a ZIP." } },
          { icon: "theater", t: { pl: "Pokaz slajdów", en: "Slideshow" }, d: { pl: "Kilka obrazków z przejściem: cięcie, przenikanie albo przesunięcie.", en: "Several images with a cut, crossfade or slide transition." } },
          { icon: "clipboard", t: { pl: "Projekty", en: "Projects" }, d: { pl: "Zapis do pliku razem z obrazkami. Ostatni projekt wraca po odświeżeniu strony.", en: "Save to a file with the images included. Your last project comes back after a reload." } },
          { icon: "lock", t: { pl: "Obrazek zostaje u Ciebie", en: "Your image stays with you" }, d: { pl: "Strona nie łączy się z żadnym innym adresem. Bez konta, ciasteczek, analityki i reklam.", en: "The page connects to no other address. No account, cookies, analytics or ads." } },
          { icon: "moon", t: { pl: "Offline i jak aplikacja", en: "Offline, like an app" }, d: { pl: "Dodaj do ekranu głównego: własna ikona i działa w trybie samolotowym.", en: "Add it to your home screen: its own icon, and it works in airplane mode." } }
        ]
      },
      cards: {
        title: { pl: "Gotowe profile", en: "Ready-made profiles" },
        nav: { pl: "Profile", en: "Profiles" },
        sub: { pl: "Jedno kliknięcie ustawia rozmiar, długość i limit wagi pod konkretne miejsce.", en: "One click sets the size, length and file size limit for a specific place." },
        items: [
          { t: { pl: "Emotka Discord", en: "Discord emote" }, d: { pl: "`128 × 128` px, plik do `256 KB`.", en: "`128 × 128` px, file up to `256 KB`." } },
          { t: { pl: "Emotka Twitch", en: "Twitch emote" }, d: { pl: "`112 × 112` px, do 60 klatek, `< 1 MB`, paczka 112/56/28 px i ostrzeżenie o miganiu.", en: "`112 × 112` px, up to 60 frames, `< 1 MB`, a 112/56/28 px pack and a flashing warning." } },
          { t: { pl: "Awatar", en: "Avatar" }, d: { pl: "`512 × 512` px, kwadrat albo koło.", en: "`512 × 512` px, square or circle." } },
          { t: { pl: "GIF do wiadomości", en: "GIF for chats" }, d: { pl: "`480` px, do komunikatorów.", en: "`480` px, for messengers." } },
          { t: "Story / TikTok", d: { pl: "MP4 9:16, `720 × 1280` px.", en: "MP4 9:16, `720 × 1280` px." } },
          { t: { pl: "Własne", en: "Custom" }, d: { pl: "Dowolny rozmiar, klatki na sekundę, długość i liczba kolorów.", en: "Any size, frame rate, length and number of colours." } }
        ],
        note: { pl: "**Uczciwie:** GIF ma najwyżej 256 kolorów i nie ma półprzezroczystości, a MP4 i WebM nie mają przezroczystości wcale.", en: "**Honestly:** a GIF has at most 256 colours and no partial transparency, and MP4 and WebM have no transparency at all." }
      },
      spotlight: {
        title: { pl: "Za ciężki? Dopasuj do limitu", en: "Too big? Fit to limit" },
        sub: { pl: "Discord przyjmie emotkę do 256 KB, Twitch do 1 MB. LoopKit pokazuje wagę pliku na bieżąco i sam ją zmniejszy.", en: "Discord takes emotes up to 256 KB, Twitch up to 1 MB. LoopKit shows the file size as you go and shrinks it for you." },
        img: { src: { pl: "img/loopkit/fit-pl.png", en: "img/loopkit/fit-en.png" }, alt: { pl: "Profile, licznik wagi 255 KB z limitu 256 KB i lista zmian po dopasowaniu", en: "Profiles, a size counter at 255 KB of 256 KB and the list of changes after fitting" } },
        points: [
          { pl: "**Licznik wagi** z paskiem i limitem wybranego profilu", en: "**Size counter** with a bar and the chosen profile’s limit" },
          { pl: "**Dopasuj do limitu** zmniejsza kolejno kolory, FPS, długość i rozmiar", en: "**Fit to limit** lowers colours, fps, length and size in turn" },
          { pl: "**Lista zmian** pokazuje, co dokładnie zostało zmienione", en: "**A list of changes** shows exactly what was changed" },
          { pl: "**Paczka Twitch** w trzech rozmiarach, każdy plik w limicie", en: "**Twitch pack** in three sizes, each file within the limit" }
        ]
      },
      install: {
        title: { pl: "Jak zacząć", en: "Getting started" },
        sub: { pl: "Nic nie instalujesz. LoopKit działa od razu w przeglądarce.", en: "Nothing to install. LoopKit runs right in your browser." },
        steps: [
          { pl: "Kliknij **Otwórz LoopKit**.", en: "Click **Open LoopKit**." },
          { pl: "Przeciągnij obrazek, wklej go Ctrl+V albo kliknij jeden z przykładów.", en: "Drag in an image, paste it with Ctrl+V or click one of the examples." },
          { pl: "Wybierz zestaw albo dodaj własne efekty, a w zakładce **Tekst** dopisz napis.", en: "Pick a preset or add your own effects, and add a caption in the **Text** tab." },
          { pl: "W zakładce **Rozmiar** wybierz profil, np. **Emotka Discord**.", en: "In the **Size** tab, pick a profile such as **Discord emote**." },
          { pl: "W zakładce **Zapis** kliknij **Pobierz GIF**.", en: "In the **Save** tab, click **Download GIF**." }
        ],
        note: { pl: "**Sprawdź to sam:** otwórz LoopKit, włącz tryb samolotowy i dalej twórz. Działa, bo nic nie musi iść przez internet.", en: "**Try it yourself:** open LoopKit, turn on airplane mode and keep creating. It works because nothing has to go over the internet." }
      },
      final: {
        title: { pl: "Twoja emotka w minutę", en: "Your emote in a minute" },
        sub: { pl: "Za darmo, bez znaku wodnego, konta i reklam.", en: "Free, with no watermark, account or ads." },
        links: [{ href: "https://github.com/Grayekk/loopkit/blob/main/CHANGELOG.md", t: { pl: "Lista zmian", en: "Changelog" } }]
      },
      note: { pl: "Biblioteki: gifenc, mp4-muxer, webm-muxer i JSZip (MIT). Czcionki Anton, Bebas Neue i Inter (SIL OFL 1.1).", en: "Libraries: gifenc, mp4-muxer, webm-muxer and JSZip (MIT). Fonts: Anton, Bebas Neue and Inter (SIL OFL 1.1)." }
    }
  },
  {
    name: "PureAux",
    kind: { pl: "Aplikacja na Windows", en: "Windows app" },
    icon: "https://raw.githubusercontent.com/Grayekk/pureaux/main/docs/icon.png",
    summary: {
      pl: "Czysty dźwięk z konsoli podłączonej do komputera kablem AUX. Na żywo wycisza szum w ciszy i wycina piski, a dźwięku gry nie rusza.",
      en: "Clean sound from a console plugged into your PC with an AUX cable. Silences hiss in quiet moments and removes whine in real time, leaving game sound alone."
    },
    features: [
      { pl: "Bramka szumów wycina szum w ciszy, a próg może ustawić się sam", en: "A noise gate cuts hiss in silence, and the threshold can set itself" },
      { pl: "Sam znajduje piski i wycina je wąskimi filtrami", en: "Finds whine by itself and removes it with narrow filters" },
      { pl: "Podgląd przed i po filtrach na żywo", en: "Live before and after preview" },
      { pl: "Korektor, głośność do 400% i wyciszanie skrótem, który działa też w grze", en: "Equalizer, volume up to 400% and a mute shortcut that works in games too" }
    ],
    tags: ["Windows 10", "Windows 11", "PL / EN", "MIT"],
    shot: {
      pl: "img/pureaux-pl.png", en: "img/pureaux-en.png", fit: "cover",
      alt: { pl: "Główne okno PureAux: wybór urządzeń i bramka szumów", en: "PureAux main window: devices and the noise gate" }
    },
    repo: "https://github.com/Grayekk/pureaux",
    download: "https://github.com/Grayekk/pureaux/releases/latest/download/PureAux-Setup.exe",
    slug: "pureaux",
    // Kolory z logo: niebiesko-fioletowy gradient (#4f86ff → #5b6cff → #7c4dff) na grafitowym tle aplikacji
    theme: {
      "--bg": "#0e0f16", "--bg2": "#13141d", "--card": "#191a25", "--line": "#2a2c3d",
      "--text": "#eceefa", "--muted": "#a3a6bd",
      "--accent": "#7d8bff", "--accent-rgb": "125,139,255", "--btn": "#5b6cff", "--btn-hover": "#7180ff", "--on-btn": "#fff",
      "--glow2": "rgba(124,77,255,.12)", "--code": "#d3d8ff", "--em": "linear-gradient(100deg,#6aa0ff,#5b6cff 50%,#9a6bff)"
    },
    page: {
      eyebrow: { pl: "Darmowa · open source · Windows 10 / 11", en: "Free · open source · Windows 10 / 11" },
      headline: { pl: "Dźwięk z konsoli przez AUX, *bez szumu*", en: "Console sound over AUX, *without the hiss*" },
      lead: { pl: "Konsola podłączona kablem jack, a w słuchawkach syk, pisk i brzęczenie? To pętla masy i zakłócenia z USB. PureAux przechwytuje dźwięk z tego wejścia, czyści go na żywo i puszcza na słuchawki albo głośniki.", en: "Console plugged in with a jack cable, and your headphones hiss, whine and buzz? That’s a ground loop plus USB interference. PureAux captures that input, cleans it in real time and plays it on your headphones or speakers." },
      meta: { pl: "PlayStation, Xbox, Switch · bez konta i internetu", en: "PlayStation, Xbox, Switch · no account, no internet" },
      hero: { src: { pl: "img/pureaux/main-pl.png", en: "img/pureaux/main-en.png" }, alt: { pl: "Główne okno PureAux: urządzenia, odsłuch, korektor, bramka szumów, usuwanie pisku i podgląd", en: "PureAux main window: devices, monitoring, equalizer, noise gate, whine removal and preview" } },
      cmd: {
        intro: { pl: "…albo zainstaluj jedną komendą w cmd / PowerShell (skrót w menu Start i na pulpicie, bez uprawnień administratora):", en: "…or install with one command in cmd / PowerShell (Start menu and desktop shortcuts, no admin rights):" },
        code: "powershell -ExecutionPolicy Bypass -c \"irm https://raw.githubusercontent.com/Grayekk/pureaux/main/install.ps1 | iex\""
      },
      look: {
        title: { pl: "Tak to wygląda", en: "How it looks" },
        sub: { pl: "Widać, co robi każde ustawienie: zmieniasz je, a podgląd od razu pokazuje efekt.", en: "See what every setting does: change one and the preview shows the effect right away." },
        items: [
          { src: "img/pureaux/demo.gif", alt: { pl: "Podniesienie progu zamyka bramkę, a włączenie usuwania pisku wycina szpilki w widmie", en: "Raising the threshold closes the gate, and turning on whine removal cuts the spikes in the spectrum" }, t: { pl: "Filtry na żywo", en: "Live filters" }, d: { pl: "próg zamyka bramkę, piski znikają z widma", en: "the threshold closes the gate, whine leaves the spectrum" } },
          { src: { pl: "img/pureaux/appearance-pl.png", en: "img/pureaux/appearance-en.png" }, alt: { pl: "Okno Wygląd: tryb, kolor akcentu i język", en: "Appearance window: mode, accent color and language" }, t: { pl: "Wygląd", en: "Appearance" }, d: { pl: "tryb ciemny, jasny albo systemowy, kolor i język", en: "dark, light or system mode, color and language" } }
        ]
      },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "Filtry nie dodają opóźnienia i nie psują dźwięku gry.", en: "The filters add no delay and don’t ruin the game sound." },
        items: [
          { icon: "filter", t: { pl: "Bramka szumów", en: "Noise gate" }, d: { pl: "Wycina szum w ciszy, a dźwięku gry nie zmienia. Otwiera się w 2 ms. Próg przeciągasz na wskaźniku albo ustawiasz automatycznie.", en: "Cuts hiss in silence and leaves game sound untouched. It opens in 2 ms. Drag the threshold on the meter or set it automatically." } },
          { icon: "refresh", t: { pl: "Próg podąża za szumem", en: "Threshold follows the noise" }, d: { pl: "Do włączenia: po zmianie głośności konsoli nie trzeba ustawiać bramki od nowa.", en: "Optional: no need to set the gate again after changing the console volume." } },
          { icon: "ban", t: { pl: "Usuwanie pisku", en: "Whine removal" }, d: { pl: "Po 3 sekundach ciszy znajduje do 6 stałych tonów i wycina je wąskimi filtrami. Reszta dźwięku zostaje.", en: "After 3 seconds of silence it finds up to 6 steady tones and notches them out. The rest of the sound stays." } },
          { icon: "live", t: { pl: "Podgląd przed i po", en: "Before and after" }, d: { pl: "Wykres ostatnich 6 sekund albo widmo z zaznaczonymi wyciętymi piskami.", en: "The last 6 seconds as a graph, or a spectrum with removed whine marked." } },
          { icon: "pause", t: { pl: "Wyciszanie", en: "Mute" }, d: { pl: "Przycisk, klawisz M albo Ctrl+Shift+M, który działa też w grze.", en: "A button, the M key or Ctrl+Shift+M, which works in games too." } },
          { icon: "bar", t: { pl: "Korektor i kanały", en: "Equalizer and channels" }, d: { pl: "Bas, środek i sopran ±12 dB. Mono lub jeden kanał, gdy słychać tylko w jednym uchu.", en: "Bass, mid and treble ±12 dB. Mono or a single channel when you hear it in one ear only." } },
          { icon: "moon", t: { pl: "Tryb nocny", en: "Night mode" }, d: { pl: "Ciche dźwięki głośniej, wybuchy ciszej. Osobny filtr usuwa dudnienie poniżej 40 Hz.", en: "Quiet sounds louder, explosions softer. A separate filter removes rumble below 40 Hz." } },
          { icon: "speed", t: { pl: "Głośność w %", en: "Volume in %" }, d: { pl: "0-400% z szybkimi przyciskami i ogranicznikiem przed przesterowaniem.", en: "0-400% with quick buttons and a limiter against clipping." } },
          { icon: "save", t: { pl: "Nagrywanie", en: "Recording" }, d: { pl: "Zapis dźwięku do WAV jednym kliknięciem.", en: "Record the sound to WAV in one click." } },
          { icon: "palette", t: { pl: "Wygląd i język", en: "Look and language" }, d: { pl: "Tryb ciemny, jasny lub systemowy, 10 kolorów tęczy albo własny. Polski i angielski bez restartu.", en: "Dark, light or system mode, 10 rainbow colors or your own. Polish and English with no restart." } },
          { icon: "check", t: { pl: "Pamięta wszystko", en: "Remembers everything" }, d: { pl: "Urządzenia, głośność i filtry wracają po uruchomieniu. Gdy coś się rozłączy, sam podłącza je z powrotem.", en: "Devices, volume and filters come back when you start. If a device disconnects, it reconnects by itself." } },
          { icon: "lock", t: { pl: "Lokalnie i prywatnie", en: "Local and private" }, d: { pl: "Bez kont, internetu i telemetrii. Darmowy i open source.", en: "No accounts, no internet, no telemetry. Free and open source." } }
        ]
      },
      spotlight: {
        title: { pl: "Ustawiasz raz, potem działa samo", en: "Set it once, then it just works" },
        sub: { pl: "Zatrzymaj grę tak, żeby było cicho, np. pauza w menu bez muzyki.", en: "Make the game silent, e.g. pause in a menu without music." },
        img: { src: { pl: "img/pureaux/main-pl.png", en: "img/pureaux/main-en.png" }, alt: { pl: "Karty Bramka szumów i Usuwanie pisku", en: "The Noise gate and Whine removal cards" } },
        points: [
          { pl: "**Wykryj pisk**: program mierzy ciszę i sam znajduje piski", en: "**Detect whine**: the app measures the silence and finds the whine by itself" },
          { pl: "**Ustaw próg automatycznie** albo przeciągnij linię na pasku bramki tuż nad szum", en: "**Set threshold automatically**, or drag the line on the gate bar just above the noise" },
          { pl: "**Bramka ucina ciche dźwięki?** Przesuń próg w lewo albo wydłuż przytrzymanie i zamykanie", en: "**Gate cutting quiet sounds?** Move the threshold left, or increase hold and release" },
          { pl: "**Filtry włączone** wyłączasz, żeby porównać przed i po", en: "Turn off **Filters on** to compare before and after" }
        ]
      },
      install: {
        title: { pl: "Instalacja", en: "Installation" },
        sub: { pl: "Zwykły instalator. Uprawnienia administratora nie są potrzebne.", en: "A regular installer. No admin rights needed." },
        steps: [
          { pl: "Pobierz **PureAux-Setup.exe**, uruchom go i kliknij **Zainstaluj**. Skróty tworzą się same.", en: "Download **PureAux-Setup.exe**, run it and click **Install**. Shortcuts are created for you." },
          { pl: "Jeśli Windows pokaże „Nieznany wydawca”, kliknij **Więcej informacji → Uruchom mimo to**. Plik nie jest podpisany certyfikatem.", en: "If Windows says “Unknown publisher”, click **More info → Run anyway**. The file isn’t code-signed." },
          { pl: "Jako **Wejście** wybierz urządzenie, pod którym jest konsola (np. **Line In** albo **Mikrofon**), a jako **Odsłuch** to, gdzie ma grać. Kliknij **Start**.", en: "Pick the **Input** your console is on (e.g. **Line In** or **Microphone**) and the **Monitoring** output. Click **Start**." },
          { pl: "Zatrzymaj grę w ciszy i kliknij **Wykryj pisk**, a potem **Ustaw próg automatycznie**. Wszystko zapisuje się samo.", en: "Pause the game in silence and click **Detect whine**, then **Set threshold automatically**. Everything is saved for you." }
        ],
        note: [
          { pl: "**Aktualizacja:** uruchom nowszy instalator, ustawienia zostają. Wolisz bez instalacji? Na GitHubie jest też `PureAux.zip`.", en: "**Updating:** run the newer installer; your settings are kept. Prefer no install? `PureAux.zip` is on GitHub too." },
          { pl: "**Szum dalej przebija?** Najpewniej usunie go izolator pętli masy na jack 3,5 mm (ok. 20-40 zł) wpięty między kabel a komputer. Za darmo: przepnij myszkę do innego portu USB albo podłącz konsolę i komputer do tej samej listwy.", en: "**Still hearing the buzz?** A 3.5 mm ground loop isolator between the cable and the PC fixes it best. For free: move the mouse to another USB port or plug the console and PC into the same power strip." }
        ]
      },
      final: {
        title: { pl: "Czysty dźwięk w minutę", en: "Clean sound in a minute" },
        sub: { pl: "Pobierz, zainstaluj, graj. Bez konta, bez reklam, bez internetu.", en: "Download, install, play. No account, no ads, no internet." },
        links: [{ href: "https://github.com/Grayekk/pureaux/releases", t: { pl: "Wszystkie wersje", en: "All releases" } }]
      },
      note: { pl: "PureAux nie jest powiązany z Sony, Microsoft ani Nintendo. Nazwy produktów należą do ich właścicieli.", en: "PureAux is not affiliated with Sony, Microsoft or Nintendo. Product names belong to their respective owners." }
    }
  },
  {
    name: "PixTrim",
    kind: { pl: "Aplikacja w przeglądarce", en: "Web app" },
    icon: "https://grayekk.github.io/pixtrim/icons/icon-192.png",
    summary: {
      pl: "Kompresja, zmiana rozmiaru i konwersja zdjęć (także HEIC→JPG) oraz usuwanie metadanych i lokalizacji GPS. Wszystko w przeglądarce, pliki nie opuszczają urządzenia.",
      en: "Compress, resize and convert photos (including HEIC→JPG) and strip metadata and GPS location. Runs entirely in your browser; files never leave your device."
    },
    features: [
      { pl: "HEIC z iPhone’a na JPG, a do tego PNG, WebP i AVIF", en: "iPhone HEIC to JPG, plus PNG, WebP and AVIF" },
      { pl: "Kompresja z podglądem przed/po i tryb „Zmieść w X MB”", en: "Compression with a before/after preview and a “Fit into X MB” mode" },
      { pl: "Zmiana rozmiaru z gotowymi presetami i usuwanie EXIF oraz GPS", en: "Resizing with presets, and EXIF and GPS removal" },
      { pl: "Wiele zdjęć naraz, pobieranie w ZIP. Działa offline i na telefonie", en: "Many photos at once, ZIP download. Works offline and on your phone" }
    ],
    tags: [{ pl: "Przeglądarka", en: "Browser" }, { pl: "Telefon", en: "Mobile" }, "PL / EN", "MIT"],
    shot: {
      pl: "img/pixtrim/hero-pl.png", en: "img/pixtrim/hero-en.png", fit: "cover",
      alt: { pl: "PixTrim w ciemnym motywie: lista zdjęć z wagą przed i po, porównanie przed/po i ustawienia formatu", en: "PixTrim in dark mode: a list of photos with sizes before and after, a before/after comparison and format settings" }
    },
    open: "https://grayekk.github.io/pixtrim/",
    repo: "https://github.com/Grayekk/pixtrim",
    slug: "pixtrim",
    // Kolory z logo: turkusowy gradient (#3fe0bd → #0f9f86), ciemna zieleń #06231d na przyciskach
    theme: {
      "--bg": "#0b100f", "--bg2": "#0f1514", "--card": "#151c1a", "--line": "#26312e",
      "--text": "#ecf4f2", "--muted": "#9fb2ad",
      "--accent": "#2fd6b2", "--accent-rgb": "47,214,178", "--btn": "#1ec8a5", "--btn-hover": "#3fe0bd", "--on-btn": "#06231d",
      "--glow2": "rgba(15,159,134,.12)", "--code": "#b8f3e5", "--em": "linear-gradient(100deg,#86f0d8,#3fe0bd 50%,#0f9f86)"
    },
    page: {
      eyebrow: { pl: "Darmowy · bez wysyłania zdjęć · działa offline", en: "Free · no uploads · works offline" },
      headline: { pl: "Lżejsze zdjęcia, *bez Twojej lokalizacji*", en: "Lighter photos, *without your location*" },
      lead: { pl: "Zamieniasz HEIC z iPhone’a na JPG, zmniejszasz wagę i rozmiar, a przy okazji usuwasz metadane z modelem telefonu i współrzędnymi GPS. Wszystko liczy Twoja przeglądarka, więc zdjęcia nie opuszczają urządzenia.", en: "Turn iPhone HEIC into JPG, shrink the file size and dimensions, and strip metadata with your phone model and GPS coordinates along the way. Your browser does all the work, so your photos never leave your device." },
      meta: { pl: "HEIC → JPG, kompresja, rozmiar, EXIF · bez konta i limitów", en: "HEIC → JPG, compression, resize, EXIF · no account or limits" },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "To, po co zwykle wrzuca się zdjęcie do „kompresora online”, tylko bez wysyłania go komukolwiek.", en: "What you’d normally upload to an “online compressor” for, without sending the photo to anyone." },
        items: [
          { icon: "refresh", t: { pl: "Konwersja formatów", en: "Format conversion" }, d: { pl: "Na wejściu JPG, PNG, WebP, AVIF i HEIC, na wyjściu JPG, PNG, WebP i AVIF (jeśli przeglądarka go obsługuje).", en: "JPG, PNG, WebP, AVIF and HEIC in; JPG, PNG, WebP and AVIF out (when your browser supports it)." } },
          { icon: "phone", t: "HEIC → JPG", d: { pl: "Zdjęcia z iPhone’a otwierasz bez dodatkowych programów. Dekoder ładuje się dopiero przy pierwszym pliku HEIC.", en: "Open iPhone photos with no extra software. The decoder loads only for the first HEIC file." } },
          { icon: "speed", t: { pl: "Kompresja", en: "Compression" }, d: { pl: "Suwak jakości, waga przed i po oraz procent oszczędności dla każdego pliku.", en: "A quality slider, size before and after and the percentage saved for every file." } },
          { icon: "theater", t: { pl: "Podgląd przed/po", en: "Before/after preview" }, d: { pl: "Przesuwana linia porównania, obsługiwana myszą, palcem i klawiaturą.", en: "A draggable comparison line that works with a mouse, finger or keyboard." } },
          { icon: "filter", t: { pl: "Zmieść w X MB", en: "Fit into X MB" }, d: { pl: "Podajesz limit w MB lub KB, a PixTrim sam dobiera jakość i w razie potrzeby rozdzielczość.", en: "Set a limit in MB or KB and PixTrim picks the quality, and the resolution if needed." } },
          { icon: "grid", t: { pl: "Zmiana rozmiaru", en: "Resize" }, d: { pl: "Piksele albo procent, kłódka proporcji i presety: Full HD, 1280, awatar 512×512, Instagram 1080.", en: "Pixels or percent, a proportion lock and presets: Full HD, 1280, avatar 512×512, Instagram 1080." } },
          { icon: "map", t: { pl: "EXIF i GPS", en: "EXIF and GPS" }, d: { pl: "Przed zapisem widzisz aparat, datę i lokalizację GPS. Usuwanie metadanych jest domyślnie włączone.", en: "See the camera, date and GPS location before saving. Metadata removal is on by default." } },
          { icon: "list", t: { pl: "Wiele plików", en: "Many files" }, d: { pl: "Ustawienia dla wszystkich zdjęć naraz, a każde może dostać własne.", en: "Settings for all photos at once, and any photo can get its own." } },
          { icon: "save", t: { pl: "Eksport ZIP", en: "ZIP export" }, d: { pl: "Pojedynczy plik albo wszystkie naraz w `PixTrim.zip`, z oryginalnymi nazwami.", en: "A single file or all of them in `PixTrim.zip`, with the original names." } },
          { icon: "lock", t: { pl: "Zdjęcia zostają u Ciebie", en: "Photos stay with you" }, d: { pl: "Strona łączy się tylko z własnymi plikami. Bez konta, ciasteczek, analityki i reklam.", en: "The page connects only to its own files. No account, cookies, analytics or ads." } },
          { icon: "moon", t: { pl: "Offline i jak aplikacja", en: "Offline, like an app" }, d: { pl: "Po pierwszym wczytaniu działa bez internetu. Dodaj do ekranu głównego, żeby mieć własną ikonę.", en: "Works without internet after the first visit. Add it to your home screen for its own icon." } },
          { icon: "globe", t: { pl: "Polski i angielski", en: "Polish and English" }, d: { pl: "Przełącznik PL / EN, wygodny także na telefonie.", en: "A PL / EN switch, comfortable on a phone too." } }
        ]
      },
      cards: {
        title: { pl: "Obsługiwane formaty", en: "Supported formats" },
        nav: { pl: "Formaty", en: "Formats" },
        sub: { pl: "Możesz wrzucić kilka zdjęć naraz, w różnych formatach, przeciągając je, wybierając z dysku albo wklejając Ctrl+V.", en: "Drop several photos at once, in different formats, by dragging, picking from disk or pasting with Ctrl+V." },
        items: [
          { t: "JPG", d: { pl: "`.jpg` `.jpeg` na wejściu i wyjściu. Przezroczyste miejsca wypełnia wybrany kolor tła.", en: "`.jpg` `.jpeg` in and out. Transparent areas get the background colour you pick." } },
          { t: "PNG", d: { pl: "`.png` z przezroczystością, na wejściu i wyjściu.", en: "`.png` with transparency, in and out." } },
          { t: "WebP", d: { pl: "`.webp` na wejściu i wyjściu, zwykle lżejszy od JPG.", en: "`.webp` in and out, usually lighter than JPG." } },
          { t: "AVIF", d: { pl: "`.avif` na wejściu, a na wyjściu tam, gdzie przeglądarka umie go zapisać.", en: "`.avif` in, and out wherever your browser can encode it." } },
          { t: "HEIC / HEIF", d: { pl: "`.heic` `.heif` z iPhone’a, tylko na wejściu.", en: "`.heic` `.heif` from an iPhone, input only." } },
          { t: "GIF", d: { pl: "`.gif` na wejściu, bierze pierwszą klatkę.", en: "`.gif` input, takes the first frame." } }
        ],
        note: { pl: "**Uczciwie:** z animowanego GIF-a PixTrim bierze tylko pierwszą klatkę, a HEIC zapisuje do innego formatu, nie z powrotem do HEIC.", en: "**Honestly:** PixTrim takes only the first frame of an animated GIF, and it saves HEIC to another format, not back to HEIC." }
      },
      spotlight: {
        title: { pl: "Co zdradza Twoje zdjęcie?", en: "What does your photo give away?" },
        sub: { pl: "Zdjęcie z telefonu często zawiera więcej niż obraz. PixTrim pokazuje te dane przed zapisem i domyślnie je usuwa.", en: "A phone photo often carries more than the picture. PixTrim shows that data before saving and removes it by default." },
        img: { src: "img/pixtrim/phone.png", alt: { pl: "PixTrim na telefonie: lista zdjęć ze znaczkami GPS i HEIC oraz wagą przed i po", en: "PixTrim on a phone: a photo list with GPS and HEIC badges and sizes before and after" } },
        points: [
          { pl: "**Lokalizacja GPS:** współrzędne i link do mapy, otwierany dopiero po kliknięciu", en: "**GPS location:** coordinates and a map link that opens only when clicked" },
          { pl: "**Aparat i obiektyw:** model telefonu lub aparatu", en: "**Camera and lens:** the phone or camera model" },
          { pl: "**Data i oprogramowanie**, którym zrobiono lub edytowano zdjęcie", en: "**Date and software** used to take or edit the photo" },
          { pl: "**Orientacja zostaje:** zdjęcie po usunięciu metadanych nie obraca się na bok", en: "**Orientation is kept:** the photo doesn’t turn sideways once the metadata is gone" }
        ]
      },
      install: {
        title: { pl: "Jak zacząć", en: "Getting started" },
        sub: { pl: "Nic nie instalujesz. PixTrim działa od razu w przeglądarce.", en: "Nothing to install. PixTrim runs right in your browser." },
        steps: [
          { pl: "Kliknij **Otwórz PixTrim**.", en: "Click **Open PixTrim**." },
          { pl: "Przeciągnij zdjęcia, wklej je Ctrl+V albo kliknij **Wybierz zdjęcia**.", en: "Drag photos in, paste them with Ctrl+V or click **Choose photos**." },
          { pl: "Wybierz format, jakość albo limit wagi i w razie potrzeby nowy rozmiar.", en: "Pick the format, quality or a size limit, and a new size if needed." },
          { pl: "Sprawdź metadane i podgląd przed/po, a potem pobierz plik albo **wszystko w ZIP**.", en: "Check the metadata and the before/after preview, then download a file or **everything as a ZIP**." },
          { pl: "Na telefonie wybierz **Dodaj do ekranu głównego** (Safari: Udostępnij, Chrome: menu ⋮).", en: "On your phone, choose **Add to Home Screen** (Safari: Share, Chrome: the ⋮ menu)." }
        ],
        note: { pl: "**Sprawdź to sam:** otwórz PixTrim, włącz tryb samolotowy i dalej kompresuj. Działa, bo nic nie musi iść przez internet.", en: "**Try it yourself:** open PixTrim, turn on airplane mode and keep compressing. It works because nothing has to go over the internet." }
      },
      final: {
        title: { pl: "Twoje zdjęcia, Twoje urządzenie", en: "Your photos, your device" },
        sub: { pl: "Za darmo, bez konta, limitów i reklam. Licencja MIT.", en: "Free, with no account, limits or ads. MIT licence." }
      },
      note: { pl: "Biblioteki: exifr i fflate (MIT) oraz libheif-js (LGPL-3.0).", en: "Libraries: exifr and fflate (MIT), and libheif-js (LGPL-3.0)." }
    }
  },
  {
    name: "WaveCut",
    kind: { pl: "Aplikacja w przeglądarce", en: "Web app" },
    icon: "https://grayekk.github.io/wavecut/icons/icon-192.png",
    summary: {
      pl: "Edytor dźwięku: przycinanie, wyciszenia, wyrównanie głośności do -14 LUFS i dzwonki na Androida oraz iPhone’a. Wszystko w przeglądarce, nagrania nie opuszczają urządzenia.",
      en: "An audio editor: trim, fade, match loudness to -14 LUFS and make ringtones for Android and iPhone. Runs entirely in your browser; recordings never leave your device."
    },
    features: [
      { pl: "Otwiera MP3, WAV, M4A, OGG, FLAC i dźwięk z filmów MP4, WebM, MOV", en: "Opens MP3, WAV, M4A, OGG, FLAC and the sound from MP4, WebM, MOV videos" },
      { pl: "Precyzyjne cięcie na wykresie fali, fade in i fade out", en: "Precise trimming on the waveform, fade in and fade out" },
      { pl: "Normalizacja do -14 / -16 LUFS lub -1 dBFS z pomiarem przed i po", en: "Normalize to -14 / -16 LUFS or -1 dBFS with before/after measurements" },
      { pl: "Dzwonek MP3 na Androida i M4R na iPhone’a, eksport MP3, WAV, M4A", en: "MP3 ringtone for Android and M4R for iPhone, export to MP3, WAV, M4A" }
    ],
    tags: [{ pl: "Przeglądarka", en: "Browser" }, { pl: "Telefon", en: "Mobile" }, "PL / EN", "MIT"],
    shot: {
      pl: "img/wavecut/hero.png", en: "img/wavecut/hero.png", fit: "cover",
      alt: { pl: "WaveCut w ciemnym motywie: wykres fali z zaznaczeniem i wyciszeniami, pomiar LUFS przed i po", en: "WaveCut in dark mode: a waveform with a selection and fades, and LUFS measured before and after" }
    },
    open: "https://grayekk.github.io/wavecut/",
    repo: "https://github.com/Grayekk/wavecut",
    slug: "wavecut",
    // Kolory z logo: niebieski gradient (#6fb0ff → #2463e6), granat #04142e na przyciskach
    theme: {
      "--bg": "#0a0d12", "--bg2": "#0e121a", "--card": "#141a24", "--line": "#252e3d",
      "--text": "#eef2f8", "--muted": "#a3aebf",
      "--accent": "#6fb0ff", "--accent-rgb": "111,176,255", "--btn": "#3d8bff", "--btn-hover": "#6fb0ff", "--on-btn": "#04142e",
      "--glow2": "rgba(36,99,230,.14)", "--code": "#c8e0ff", "--em": "linear-gradient(100deg,#b5d6ff,#6fb0ff 50%,#2463e6)"
    },
    page: {
      eyebrow: { pl: "Darmowy · bez wysyłania plików · działa offline", en: "Free · no uploads · works offline" },
      headline: { pl: "Przytnij dźwięk, *nie wysyłając go nikomu*", en: "Trim audio *without sending it anywhere*" },
      lead: { pl: "Przytniesz piosenkę albo nagranie z dyktafonu, dodasz wyciszenie, wyrównasz głośność do standardu Spotify czy podcastu i zrobisz dzwonek na Androida albo iPhone’a. Wszystko liczy Twoja przeglądarka, więc plik nie opuszcza urządzenia.", en: "Trim a song or a voice memo, add fades, match the loudness of Spotify or podcasts and make a ringtone for Android or iPhone. Your browser does all the work, so your file never leaves your device." },
      meta: { pl: "Cięcie, fade, LUFS, dzwonki · bez konta i reklam", en: "Trim, fade, LUFS, ringtones · no account or ads" },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "To, po co zwykle wrzuca się plik do „edytora online”, tylko bez wysyłania go komukolwiek.", en: "What you’d normally upload to an “online editor” for, without sending the file to anyone." },
        items: [
          { icon: "note", t: { pl: "Otwiera prawie wszystko", en: "Opens almost anything" }, d: { pl: "MP3, WAV, M4A/AAC, OGG, FLAC i dźwięk z filmów MP4, WebM i MOV, w oryginalnej częstotliwości. Godzinny plik otwiera się w kilka sekund.", en: "MP3, WAV, M4A/AAC, OGG, FLAC and the sound from MP4, WebM and MOV videos, at the original sample rate. A one-hour file opens in seconds." } },
          { icon: "bar", t: { pl: "Wyraźny wykres fali", en: "A crisp waveform" }, d: { pl: "Przybliżanie kółkiem, dwoma palcami albo przyciskami aż do pojedynczych próbek, przewijanie i podziałka czasu.", en: "Zoom with the wheel, two fingers or buttons down to single samples, with scrolling and a time ruler." } },
          { icon: "cursor", t: { pl: "Precyzyjne cięcie", en: "Precise trimming" }, d: { pl: "Uchwyty pod mysz, palec i rysik albo czas wpisany ręcznie, np. `1:05.250`. Wynik ma dokładnie zaznaczoną długość.", en: "Handles for mouse, finger and pen, or a typed time like `1:05.250`. The output has exactly the length you selected." } },
          { icon: "refresh", t: { pl: "Odsłuch i pętla", en: "Preview and loop" }, d: { pl: "Odsłuchasz samo zaznaczenie, także w pętli. Zmiany wyciszeń i głośności słychać od razu.", en: "Play just the selection, also in a loop. Fade and gain changes are heard right away." } },
          { icon: "speed", t: { pl: "Fade in i fade out", en: "Fade in and fade out" }, d: { pl: "Osobne suwaki od 0 do 10 s. Wyciszenia widać na wykresie fali.", en: "Separate 0–10 s sliders. Fades are drawn on the waveform." } },
          { icon: "filter", t: { pl: "Głośność jak w Spotify", en: "Loudness like Spotify" }, d: { pl: "Normalizacja do -14 LUFS (Spotify, YouTube), -16 LUFS (podcast) albo szczytu -1 dBFS, z pomiarem przed i po.", en: "Normalize to -14 LUFS (Spotify, YouTube), -16 LUFS (podcast) or a -1 dBFS peak, with before/after measurements." } },
          { icon: "bolt", t: { pl: "Wzmocnienie z limiterem", en: "Gain with a limiter" }, d: { pl: "Ręczne podgłośnienie lub ściszenie w dB. Limiter nie dopuści do przesterowania.", en: "Manual gain in dB. The limiter keeps it from clipping." } },
          { icon: "bell", t: { pl: "Kreator dzwonka", en: "Ringtone maker" }, d: { pl: "MP3 na Androida i M4R na iPhone’a, z pilnowaniem limitu 40 s i krótką instrukcją wgrania.", en: "MP3 for Android and M4R for iPhone, with the 40 s limit enforced and short install steps." } },
          { icon: "save", t: { pl: "Eksport", en: "Export" }, d: { pl: "MP3 (128 / 192 / 320 kbps), WAV (16-bit) albo M4A (AAC), z nazwą typu `piosenka_cut.mp3`.", en: "MP3 (128 / 192 / 320 kbps), WAV (16-bit) or M4A (AAC), named like `song_cut.mp3`." } },
          { icon: "lock", t: { pl: "Nagrania zostają u Ciebie", en: "Recordings stay with you" }, d: { pl: "Strona nie łączy się z żadnym innym adresem, pilnuje tego CSP. Bez CDN, analityki, ciasteczek i reklam.", en: "The page connects to no other address, enforced by CSP. No CDN, analytics, cookies or ads." } },
          { icon: "moon", t: { pl: "Offline i jak aplikacja", en: "Offline, like an app" }, d: { pl: "Po dodaniu do ekranu głównego działa w trybie samolotowym. Jasny i ciemny motyw.", en: "Add it to your home screen and it works in airplane mode. Light and dark theme." } },
          { icon: "globe", t: { pl: "Polski i angielski", en: "Polish and English" }, d: { pl: "Przełącznik PL / EN i skróty klawiszowe do wszystkiego, co ważne.", en: "A PL / EN switch and keyboard shortcuts for everything that matters." } }
        ]
      },
      cards: {
        title: { pl: "Skróty klawiszowe", en: "Keyboard shortcuts" },
        nav: { pl: "Skróty", en: "Shortcuts" },
        sub: { pl: "Na komputerze całą edycję zrobisz z klawiatury.", en: "On a computer you can do all the editing from the keyboard." },
        items: [
          { t: { pl: "Spacja", en: "Space" }, d: { pl: "Odtwórz albo pauza.", en: "Play or pause." } },
          { t: "I / O", d: { pl: "Początek albo koniec zaznaczenia w miejscu kursora.", en: "Set the start or end of the selection at the cursor." } },
          { t: "Enter", d: { pl: "Odsłuch samego zaznaczenia.", en: "Play just the selection." } },
          { t: "L", d: { pl: "Włącz lub wyłącz pętlę.", en: "Toggle the loop." } },
          { t: "← →", d: { pl: "Przesuń kursor, z Shift o 0,1 s.", en: "Move the cursor, by 0.1 s with Shift." } },
          { t: "+ / − / 0", d: { pl: "Przybliż, oddal albo pokaż cały plik.", en: "Zoom in, zoom out or show the whole file." } }
        ]
      },
      spotlight: {
        title: { pl: "Dzwonek z ulubionego fragmentu", en: "A ringtone from your favourite part" },
        sub: { pl: "Na telefonie uchwyty są większe, a falę przybliżasz dwoma palcami. Zaznaczasz refren i masz gotowy dzwonek.", en: "On a phone the handles are bigger and you zoom the waveform with two fingers. Select the chorus and your ringtone is ready." },
        img: { src: "img/wavecut/phone.png", alt: { pl: "WaveCut na telefonie w ciemnym motywie: fala z uchwytami pod palec", en: "WaveCut on a phone in dark mode: a waveform with touch-friendly handles" } },
        points: [
          { pl: "**Android:** plik MP3, bez limitu długości", en: "**Android:** an MP3 file with no length limit" },
          { pl: "**iPhone:** plik M4R (AAC). WaveCut pilnuje limitu 40 sekund i proponuje skrócenie zaznaczenia", en: "**iPhone:** an M4R (AAC) file. WaveCut enforces the 40-second limit and offers to shorten the selection" },
          { pl: "**Krótkie wyciszenie na końcu** dodaje się samo", en: "**A short fade-out at the end** is added automatically" },
          { pl: "**Instrukcja wgrania:** na Androidzie, a na iPhonie przez GarageBand albo Finder lub iTunes", en: "**Install steps:** for Android, and for iPhone via GarageBand or Finder/iTunes" }
        ]
      },
      install: {
        title: { pl: "Jak zacząć", en: "Getting started" },
        sub: { pl: "Nic nie instalujesz. WaveCut działa od razu w przeglądarce.", en: "Nothing to install. WaveCut runs right in your browser." },
        steps: [
          { pl: "Kliknij **Otwórz WaveCut**.", en: "Click **Open WaveCut**." },
          { pl: "Przeciągnij plik audio albo film, albo wybierz go z dysku.", en: "Drag in an audio file or a video, or pick one from disk." },
          { pl: "Ustaw uchwyty, dodaj wyciszenia i w razie potrzeby wyrównaj głośność.", en: "Set the handles, add fades and match the loudness if needed." },
          { pl: "Zapisz MP3, WAV lub M4A albo przejdź do zakładki **Dzwonek**.", en: "Save as MP3, WAV or M4A, or switch to the **Ringtone** tab." },
          { pl: "Na telefonie wybierz **Dodaj do ekranu głównego** (Safari: Udostępnij, Chrome: menu ⋮).", en: "On your phone, choose **Add to Home Screen** (Safari: Share, Chrome: the ⋮ menu)." }
        ],
        note: { pl: "**Uczciwie:** cały plik jest dekodowany do pamięci (godzina stereo to ok. 1,3 GB RAM-u). W Firefoksie, bez wbudowanego kodera AAC, WaveCut przy pierwszym zapisie M4A jednorazowo pobiera z tej samej strony FFmpeg (ok. 32 MB).", en: "**Honestly:** the whole file is decoded into memory (about 1.3 GB RAM for one hour of stereo). In Firefox, which lacks a built-in AAC encoder, WaveCut loads FFmpeg (~32 MB) once from the same site on the first M4A save." }
      },
      final: {
        title: { pl: "Twój dźwięk, Twoje urządzenie", en: "Your audio, your device" },
        sub: { pl: "Za darmo, bez konta i reklam. Licencja MIT.", en: "Free, with no account or ads. MIT licence." }
      },
      note: { pl: "Biblioteki: lamejs (LGPL-3.0), mp4-muxer (MIT) oraz ffmpeg.wasm (MIT / GPL-2.0-or-later).", en: "Libraries: lamejs (LGPL-3.0), mp4-muxer (MIT) and ffmpeg.wasm (MIT / GPL-2.0-or-later)." }
    }
  },
  {
    name: "TrimReel",
    kind: { pl: "Aplikacja w przeglądarce", en: "Web app" },
    icon: "https://grayekk.github.io/trimreel/icons/icon-192.png",
    summary: {
      pl: "Przycinanie i kompresja wideo, żeby klip zmieścił się w limicie Discorda (10 MB), WhatsAppa czy e-maila. Wszystko w przeglądarce, film nie opuszcza urządzenia.",
      en: "Trim and compress videos so a clip fits under the Discord (10 MB), WhatsApp or email limit. Runs entirely in your browser; your video never leaves your device."
    },
    features: [
      { pl: "Presety Discord 10 / 50 / 500 MB, WhatsApp 16 MB, e-mail 25 MB albo własny limit", en: "Presets for Discord 10 / 50 / 500 MB, WhatsApp 16 MB, email 25 MB or a custom limit" },
      { pl: "Sam dobiera rozdzielczość i klatki, sprawdza wagę po eksporcie", en: "Picks the resolution and frame rate itself, checks the size after export" },
      { pl: "„Tylko przytnij” bez ponownego kodowania, w ułamek sekundy", en: "“Trim only” without re-encoding, in a fraction of a second" },
      { pl: "Otwiera MP4, MOV, WebM i MKV, eksport MP4 (H.264 + AAC)", en: "Opens MP4, MOV, WebM and MKV, exports MP4 (H.264 + AAC)" }
    ],
    tags: [{ pl: "Przeglądarka", en: "Browser" }, { pl: "Telefon", en: "Mobile" }, "PL / EN", "MIT"],
    shot: {
      pl: "img/trimreel/hero.png", en: "img/trimreel/hero.png", fit: "cover",
      alt: { pl: "TrimReel w ciemnym motywie: podgląd filmu, oś czasu z miniaturami i uchwytami, plan „Zmieść w limicie” dla Discorda 10 MB", en: "TrimReel in dark mode: a video preview, a timeline with thumbnails and handles, and a “Fit the limit” plan for Discord 10 MB" }
    },
    open: "https://grayekk.github.io/trimreel/",
    repo: "https://github.com/Grayekk/trimreel",
    slug: "trimreel",
    // Kolory z logo: złoty gradient (#ffd76a → #f29100), brąz #2a1700 na przyciskach
    theme: {
      "--bg": "#0c0b09", "--bg2": "#12100c", "--card": "#1a1712", "--line": "#2e2a22",
      "--text": "#f6f2ea", "--muted": "#b3ab9c",
      "--accent": "#ffc53d", "--accent-rgb": "255,197,61", "--btn": "#ffb41f", "--btn-hover": "#ffd76a", "--on-btn": "#2a1700",
      "--glow2": "rgba(242,145,0,.14)", "--code": "#ffe2a3", "--em": "linear-gradient(100deg,#ffe7a6,#ffc53d 50%,#f29100)"
    },
    page: {
      eyebrow: { pl: "Darmowy · bez wysyłania plików · działa offline", en: "Free · no uploads · works offline" },
      headline: { pl: "Zmieść klip w limicie, *nie wysyłając go nikomu*", en: "Fit your clip under the limit *without uploading it*" },
      lead: { pl: "Przytniesz nagranie z gry albo z telefonu i zmieścisz je w 10 MB na Discordzie, w WhatsAppie czy w mailu. TrimReel sam dobierze jakość, a całą pracę wykona Twoja przeglądarka, więc film nie opuszcza urządzenia.", en: "Trim a gameplay clip or a phone video and fit it into 10 MB for Discord, WhatsApp or email. TrimReel picks the quality itself and your browser does all the work, so the video never leaves your device." },
      meta: { pl: "Discord, WhatsApp, e-mail · bez konta i reklam", en: "Discord, WhatsApp, email · no account or ads" },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "To, po co zwykle wrzuca się film do „kompresora online”, tylko bez wysyłania go komukolwiek.", en: "What you’d normally upload to an “online compressor” for, without sending the video to anyone." },
        items: [
          { icon: "trophy", t: { pl: "Zmieść w limicie", en: "Fit the limit" }, d: { pl: "Discord 10 MB, Nitro Basic 50 MB, Nitro 500 MB, WhatsApp 16 MB, e-mail 25 MB albo własna wartość. Bitrate liczy się z długości zaznaczenia.", en: "Discord 10 MB, Nitro Basic 50 MB, Nitro 500 MB, WhatsApp 16 MB, email 25 MB or your own value. The bitrate comes from the clip length." } },
          { icon: "list", t: { pl: "Mówi, co wybrał i dlaczego", en: "Explains its choices" }, d: { pl: "Gdy danych na piksel jest za mało, obniża rozdzielczość (1080p → 720p → 480p) albo klatki (60 → 30) i pokazuje powód. Jeśli to nie wystarczy, proponuje „Skróć do ~X s”.", en: "When there are too few bits per pixel it lowers the resolution (1080p → 720p → 480p) or frame rate (60 → 30) and tells you why. If that’s not enough, it suggests “Shorten to ~X s”." } },
          { icon: "check", t: { pl: "Sprawdza wagę po eksporcie", en: "Checks the real size" }, d: { pl: "Gdy plik wyjdzie za duży, koduje jeszcze raz z niższym bitrate (do 4 przejść). Plik ponad limit nigdy nie trafia do pobrania.", en: "If the file comes out too big, it re-encodes at a lower bitrate (up to 4 passes). A file over the limit is never offered for download." } },
          { icon: "bolt", t: { pl: "Tylko przytnij", en: "Trim only" }, d: { pl: "Cięcie bez ponownego kodowania: ułamek sekundy i bez straty jakości. Początek przesuwa się do klatki kluczowej, a TrimReel z góry pokazuje, do której.", en: "A cut without re-encoding: a fraction of a second and no quality loss. The start snaps to a keyframe, and TrimReel shows which one beforehand." } },
          { icon: "cursor", t: { pl: "Oś czasu z miniaturami", en: "A timeline with thumbnails" }, d: { pl: "Uchwyty pod mysz, palec i klawiaturę albo czas wpisany ręcznie, np. `1:05.250`. Przesuwanie o pojedynczą klatkę.", en: "Handles for mouse, finger and keyboard, or a typed time like `1:05.250`. Step one frame at a time." } },
          { icon: "speed", t: { pl: "Szybko, sprzętowo", en: "Fast, hardware-accelerated" }, d: { pl: "Kodowanie przez WebCodecs w tle: minuta 1080p60 do 10 MB w ok. 5 sekund. Pasek postępu, pozostały czas i „Anuluj”.", en: "Encoding with WebCodecs in the background: a minute of 1080p60 down to 10 MB in about 5 seconds. A progress bar, time left and Cancel." } },
          { icon: "bar", t: { pl: "Dźwięk", en: "Sound" }, d: { pl: "Wyciszenie (bez ścieżki dźwiękowej) albo głośność 0–200%. Limiter nie dopuści do przesterowania.", en: "Mute (no audio track) or volume 0–200%. The limiter keeps it from clipping." } },
          { icon: "grid", t: { pl: "Zaawansowane", en: "Advanced" }, d: { pl: "Ręcznie wybrana rozdzielczość, liczba klatek, jakość albo własny bitrate obrazu i dźwięku.", en: "Pick the resolution, frame rate, quality or a custom video and audio bitrate yourself." } },
          { icon: "save", t: { pl: "MP4, które wszędzie działa", en: "MP4 that plays everywhere" }, d: { pl: "H.264 + AAC odtwarza się w podglądzie Discorda, na iPhonie i Androidzie. Pionowe filmy z telefonu zostają pionowe.", en: "H.264 + AAC plays in Discord’s preview, on iPhone and Android. Vertical phone videos stay vertical." } },
          { icon: "lock", t: { pl: "Filmy zostają u Ciebie", en: "Videos stay with you" }, d: { pl: "Strona nie łączy się z żadnym innym adresem, pilnuje tego CSP. Z pliku znikają metadane, np. lokalizacja GPS z telefonu.", en: "The page connects to no other address, enforced by CSP. Metadata such as phone GPS location is stripped from the file." } },
          { icon: "moon", t: { pl: "Offline i jak aplikacja", en: "Offline, like an app" }, d: { pl: "Po dodaniu do ekranu głównego działa bez internetu. Jasny i ciemny motyw.", en: "Add it to your home screen and it works without internet. Light and dark theme." } },
          { icon: "globe", t: { pl: "Polski i angielski", en: "Polish and English" }, d: { pl: "Przełącznik PL / EN i skróty klawiszowe do wszystkiego, co ważne.", en: "A PL / EN switch and keyboard shortcuts for everything that matters." } }
        ]
      },
      cards: {
        title: { pl: "Skróty klawiszowe", en: "Keyboard shortcuts" },
        nav: { pl: "Skróty", en: "Shortcuts" },
        sub: { pl: "Na komputerze przycinanie zrobisz z klawiatury.", en: "On a computer you can do the trimming from the keyboard." },
        items: [
          { t: { pl: "Spacja", en: "Space" }, d: { pl: "Odtwórz albo pauza (w zaznaczeniu do jego końca).", en: "Play or pause (within the selection, to its end)." } },
          { t: "I / O", d: { pl: "Początek albo koniec zaznaczenia w miejscu kursora.", en: "Set the start or end of the selection at the cursor." } },
          { t: "← →", d: { pl: "O jedną klatkę, z Shift o 1 s.", en: "One frame, or 1 s with Shift." } },
          { t: "A", d: { pl: "Zaznacz cały film.", en: "Select the whole video." } },
          { t: "Home / End", d: { pl: "Kursor na początek albo koniec zaznaczenia.", en: "Cursor to the start or end of the selection." } }
        ]
      },
      spotlight: {
        title: { pl: "Klip z telefonu prosto na Discorda", en: "From your phone straight to Discord" },
        sub: { pl: "Na telefonie uchwyty mają 44 px i działają pod palcem. Pionowy film zostaje pionowy.", en: "On a phone the handles are 44 px and work under your finger. A vertical video stays vertical." },
        img: { src: "img/trimreel/phone.png", alt: { pl: "TrimReel na telefonie w ciemnym motywie: pionowy film i oś czasu z uchwytami pod palec", en: "TrimReel on a phone in dark mode: a vertical video and a timeline with touch-friendly handles" } },
        points: [
          { pl: "**MOV z iPhone’a (HEVC)** otwiera się bez konwersji, tam gdzie system to obsługuje", en: "**iPhone MOV (HEVC)** opens without conversion where the system supports it" },
          { pl: "**Lokalizacja GPS** i inne metadane źródła znikają z pliku wynikowego", en: "**GPS location** and other source metadata are stripped from the output" },
          { pl: "**Nazwa pliku** to oryginał z dopiskiem `_discord` albo `_cut`", en: "**The file name** is the original plus `_discord` or `_cut`" },
          { pl: "**Działa bez internetu** po dodaniu do ekranu głównego", en: "**Works offline** once added to your home screen" }
        ]
      },
      install: {
        title: { pl: "Jak zacząć", en: "Getting started" },
        sub: { pl: "Nic nie instalujesz. TrimReel działa od razu w przeglądarce.", en: "Nothing to install. TrimReel runs right in your browser." },
        steps: [
          { pl: "Kliknij **Otwórz TrimReel**.", en: "Click **Open TrimReel**." },
          { pl: "Przeciągnij film albo wybierz go z dysku.", en: "Drag in a video or pick one from disk." },
          { pl: "Ustaw uchwyty początku i końca.", en: "Set the start and end handles." },
          { pl: "Wybierz limit, np. **Discord 10 MB**, i kliknij przycisk eksportu.", en: "Pick a limit, e.g. **Discord 10 MB**, and click the export button." },
          { pl: "Na telefonie wybierz **Dodaj do ekranu głównego** (Safari: Udostępnij, Chrome: menu ⋮).", en: "On your phone, choose **Add to Home Screen** (Safari: Share, Chrome: the ⋮ menu)." }
        ],
        note: { pl: "**Uczciwie:** pliki powyżej ok. 2 GB mogą się nie przetworzyć (pamięć przeglądarki). Bez WebCodecs albo dla rzadkich kodeków (np. Xvid w MKV) TrimReel używa wolniejszego FFmpeg (ok. 32 MB, pobierany raz z tej samej strony). HDR zapisuje się jako SDR.", en: "**Honestly:** files over about 2 GB may fail (browser memory). Without WebCodecs, or for rare codecs (e.g. Xvid in MKV), TrimReel uses the slower FFmpeg (~32 MB, loaded once from the same site). HDR is saved as SDR." }
      },
      final: {
        title: { pl: "Twój film, Twoje urządzenie", en: "Your video, your device" },
        sub: { pl: "Za darmo, bez konta i reklam. Licencja MIT.", en: "Free, with no account or ads. MIT licence." }
      },
      note: { pl: "Biblioteki: Mediabunny (MPL-2.0), @mediabunny/aac-encoder (MPL-2.0 / LGPL-2.1) oraz ffmpeg.wasm (MIT / GPL-2.0-or-later).", en: "Libraries: Mediabunny (MPL-2.0), @mediabunny/aac-encoder (MPL-2.0 / LGPL-2.1) and ffmpeg.wasm (MIT / GPL-2.0-or-later)." }
    }
  },
  {
    name: "Taskbar location per monitor",
    kind: { pl: "Mod do Windhawka (Windows 11)", en: "Windhawk mod (Windows 11)" },
    icon: "https://raw.githubusercontent.com/Grayekk/taskbar-location-per-monitor/main/docs/logo.svg",
    summary: {
      pl: "Pasek zadań z innej strony na każdym monitorze. Windows 11 ma jedno położenie dla wszystkich ekranów, a ten mod pozwala ustawić je osobno.",
      en: "A different taskbar edge on each monitor. Windows 11 has one position for every display; this mod lets you set each one separately."
    },
    features: [
      { pl: "Góra, dół, lewo albo prawo, osobno dla każdego monitora", en: "Top, bottom, left or right, separately for each monitor" },
      { pl: "Monitor i położenie wybierasz z rozwijanych list", en: "Pick the monitor and the location from dropdown lists" },
      { pl: "Stałe numery monitorów, od lewej do prawej, także po uśpieniu", en: "Stable monitor numbers, left to right, even after sleep" },
      { pl: "Lekki: w nowym Windows 11 korzysta z wbudowanego położenia paska", en: "Lightweight: uses the built-in taskbar position on recent Windows 11 builds" }
    ],
    tags: ["Windows 11", "Windhawk", "PL / EN", "GPL-3.0"],
    // Repo nie ma zrzutów ekranu, więc to ilustracja przykładu z README
    shot: {
      pl: "img/taskbar-location-per-monitor/monitors-pl.png", en: "img/taskbar-location-per-monitor/monitors-en.png", fit: "cover",
      alt: { pl: "Ilustracja: cztery monitory, każdy z paskiem zadań z innej strony", en: "Illustration: four monitors, each with the taskbar on a different edge" }
    },
    repo: "https://github.com/Grayekk/taskbar-location-per-monitor",
    download: "https://github.com/Grayekk/taskbar-location-per-monitor/releases/latest/download/taskbar-location-per-monitor.wh.cpp",
    slug: "taskbar-location-per-monitor",
    // Kolory z logo: błękitne ekrany (#35c3ff → #1a5fe0) na granatowym tle (#12305f → #081428)
    theme: {
      "--bg": "#081120", "--bg2": "#0b1729", "--card": "#101f37", "--line": "#1f3556",
      "--text": "#eaf2ff", "--muted": "#9db0cc",
      "--accent": "#35c3ff", "--accent-rgb": "53,195,255", "--btn": "#1a5fe0", "--btn-hover": "#2b70f0", "--on-btn": "#fff",
      "--glow2": "rgba(26,95,224,.16)", "--code": "#c5e9ff", "--em": "linear-gradient(100deg,#5fd2ff,#35c3ff 45%,#4b86ff)"
    },
    page: {
      eyebrow: { pl: "Darmowy · open source · Windows 11", en: "Free · open source · Windows 11" },
      headline: { pl: "Każdy monitor, *inny pasek zadań*", en: "Every monitor, *its own taskbar edge*" },
      lead: { pl: "Windows 11 pozwala ustawić pasek zadań tylko w jednym miejscu, wspólnym dla wszystkich ekranów. Z tym modem każdy monitor może mieć pasek u góry, na dole, z lewej albo z prawej, niezależnie od pozostałych.", en: "Windows 11 lets you choose only one taskbar position, shared by every display. With this mod, each monitor can have its taskbar at the top, bottom, left or right, independently of the others." },
      meta: { pl: "mod do programu Windhawk · x64", en: "a mod for Windhawk · x64" },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "Jedna rzecz, której brakuje w ustawieniach Windowsa.", en: "The one thing missing from Windows settings." },
        items: [
          { icon: "grid", t: { pl: "Osobno dla każdego monitora", en: "Separate for each monitor" }, d: { pl: "Góra, dół, lewo albo prawo. Monitory spoza listy dostają położenie domyślne.", en: "Top, bottom, left or right. Monitors that aren’t listed use the default location." } },
          { icon: "cursor", t: { pl: "Wszystko się wyklikuje", en: "Fully clickable setup" }, d: { pl: "Monitor i położenie wybierasz z rozwijanych list, bez wpisywania czegokolwiek.", en: "Pick the monitor and the location from dropdown lists, with nothing to type." } },
          { icon: "widget", t: { pl: "Identyfikacja monitorów", en: "Identify monitors" }, d: { pl: "Na kilka sekund pokazuje na każdym ekranie jego numer i położenie paska.", en: "Briefly shows each screen’s number and taskbar location on it." } },
          { icon: "list", t: { pl: "Stałe numery", en: "Stable numbers" }, d: { pl: "Monitory są liczone od lewej do prawej. Numery nie zmieniają się po uśpieniu ani przepięciu kabla.", en: "Monitors are counted from left to right. The numbers survive sleep and reconnecting a cable." } },
          { icon: "refresh", t: { pl: "Sam pilnuje pasków", en: "Keeps taskbars in place" }, d: { pl: "Po wybudzeniu, podłączeniu albo przestawieniu monitora ustawia paski na nowo.", en: "When a monitor wakes up, is connected or is moved, it puts the taskbars back." } },
          { icon: "bolt", t: { pl: "Lekki", en: "Lightweight" }, d: { pl: "W nowym Windows 11 korzysta z wbudowanego położenia paska i nie zmienia działania samego paska.", en: "On recent Windows 11 builds it uses the built-in taskbar position and leaves the taskbar’s own behavior alone." } },
          { icon: "globe", t: { pl: "Polski i angielski", en: "Polish and English" }, d: { pl: "Opisy ustawień w obu językach, a napisy identyfikacji w wybranym.", en: "Bilingual setting descriptions, and identify labels in the language you choose." } },
          { icon: "lock", t: { pl: "Otwarty kod", en: "Open source" }, d: { pl: "Cały mod to jeden plik, który sam wklejasz i kompilujesz w Windhawku. Licencja GPL-3.0.", en: "The whole mod is one file that you paste and compile in Windhawk yourself. GPL-3.0 license." } }
        ]
      },
      spotlight: {
        title: { pl: "Ustawienie w minutę", en: "Set up in a minute" },
        sub: { pl: "Po instalacji otwórz zakładkę **Settings** moda w Windhawku.", en: "After installing, open the mod’s **Settings** tab in Windhawk." },
        points: [
          { pl: "**W Windowsie** włącz **Show my taskbar on all displays** (Settings → Personalization → Taskbar → Taskbar behaviors)", en: "**In Windows**, turn on **Show my taskbar on all displays** (Settings → Personalization → Taskbar → Taskbar behaviors)" },
          { pl: "**Default location** to położenie paska na monitorach spoza listy", en: "**Default location** is used by every monitor that isn’t listed" },
          { pl: "**Monitors → Add new item**: dodaj każdy monitor, który ma mieć pasek gdzie indziej", en: "**Monitors → Add new item**: add each monitor that should be different" },
          { pl: "**Identify monitors** podpowie, który monitor to który. Numery idą od lewej do prawej, tak jak monitory stoją w ustawieniach ekranu", en: "**Identify monitors** tells you which is which. Numbers go from left to right, as the monitors are arranged in Display settings" }
        ]
      },
      install: {
        title: { pl: "Instalacja", en: "Installation" },
        sub: { pl: "Potrzebujesz Windows 11 (x64) i darmowego programu Windhawk.", en: "You need Windows 11 (x64) and the free Windhawk app." },
        steps: [
          { pl: "Zainstaluj **Windhawk** ze strony `windhawk.net`.", en: "Install **Windhawk** from `windhawk.net`." },
          { pl: "Pobierz plik moda, otwórz go w Notatniku i skopiuj całą zawartość.", en: "Download the mod file, open it in Notepad and copy everything." },
          { pl: "W Windhawku kliknij **Create a new mod**, usuń przykładowy kod, wklej skopiowany i kliknij **Compile Mod**.", en: "In Windhawk, click **Create a new mod**, replace the sample code with what you copied and click **Compile Mod**." },
          { pl: "Jeśli używasz moda „Taskbar on top for Windows 11” albo jego przeróbki, wyłącz go, żeby się nie gryzły.", en: "If you use “Taskbar on top for Windows 11” or a fork of it, disable it so the two don’t conflict." }
        ],
        note: [
          { pl: "**Warto wiedzieć:** lewa i prawa strona działają tylko w wersjach Windows 11 z wbudowaną opcją **Taskbar position**, w starszych taki pasek zostaje na dole. Po zmianie ustawień paski na pozostałych monitorach tworzą się od nowa, co trwa chwilę. Jeśli animacje, np. podgląd okien, idą w złą stronę, wyłącz **Animation effects** (Settings → Accessibility → Visual effects).", en: "**Good to know:** left and right only work on Windows 11 builds with the built-in **Taskbar position** setting; on older builds such a taskbar stays on the bottom. When settings change, the taskbars on the other monitors are recreated, which takes a moment. If animations such as thumbnail previews go the wrong way, turn off **Animation effects** (Settings → Accessibility → Visual effects)." },
          { pl: "**Aktualizacja z wersji 2.3:** podmień kod w istniejącym modzie. Numery oznaczają teraz kolejność od lewej, a nie `DISPLAYn`, więc włącz **Identify monitors** i sprawdź ustawienia.", en: "**Updating from 2.3:** replace the code in the existing mod. The numbers now mean the order from the left, not `DISPLAYn`, so turn on **Identify monitors** and check your settings." }
        ]
      },
      final: {
        title: { pl: "Ustaw paski po swojemu", en: "Put your taskbars where you want them" },
        sub: { pl: "Za darmo, z otwartym kodem.", en: "Free and open source." },
        links: [{ href: "https://windhawk.net/", t: { pl: "Pobierz Windhawk", en: "Get Windhawk" } }]
      },
      note: { pl: "Na podstawie moda „Taskbar on top for Windows 11” autorstwa m417z, twórcy Windhawka. Obrazek na górze to ilustracja. Projekt nie jest powiązany z Microsoftem.", en: "Based on “Taskbar on top for Windows 11” by m417z, the author of Windhawk. The picture at the top is an illustration. Not affiliated with Microsoft." }
    }
  },
  {
    name: "SiteTrim",
    kind: { pl: "Wtyczka do przeglądarki", en: "Browser extension" },
    icon: "https://raw.githubusercontent.com/Grayekk/sitetrim/main/icons/icon128.png",
    summary: {
      pl: "Odchudza Kicka i Twitcha: wyłącza zbędne animacje i efekty, które obciążają komputer. Animowane emotki zostają.",
      en: "Slims down Kick and Twitch by turning off needless animations and effects that load your computer. Animated emotes stay."
    },
    features: [
      { pl: "Wyłącza poświatę, rozmycia, animacje i przewijane rankingi", en: "Turns off the ambient glow, blur, animations and scrolling leaderboards" },
      { pl: "Polecany stream na stronie głównej nie rusza sam", en: "The featured stream on the home page doesn’t autoplay" },
      { pl: "Krótszy czat na Twitchu i ukrywanie zbędnych elementów", en: "A shorter Twitch chat and hiding the clutter" },
      { pl: "Osobne ustawienia dla każdej strony, zmiany działają od razu", en: "Separate settings for each site, with changes applied instantly" }
    ],
    tags: ["Brave", "Chrome", "Edge", "Firefox", "PL / EN"],
    shot: {
      pl: "img/sitetrim/kick-pl.png", en: "img/sitetrim/kick-en.png", fit: "top",
      alt: { pl: "Okienko SiteTrim z opcjami Kicka: 8 z 18 włączonych", en: "The SiteTrim popup with Kick options: 8 of 18 on" }
    },
    repo: "https://github.com/Grayekk/sitetrim",
    download: "https://github.com/Grayekk/sitetrim/releases/latest",
    slug: "sitetrim",
    formerly: "Kick Optimizer",
    // Kolory z logo (żółto-pomarańczowy gradient #ffd84d → #ffab1a) i okienka wtyczki (grafitowe tło)
    theme: {
      "--bg": "#0f0f11", "--bg2": "#151518", "--card": "#1b1b1f", "--line": "#2c2c33",
      "--text": "#ececf1", "--muted": "#a1a1ad",
      "--accent": "#ffc233", "--accent-rgb": "255,194,51", "--btn": "#ffab1a", "--btn-hover": "#ffbd47", "--on-btn": "#1b1b1f",
      "--glow2": "rgba(255,171,26,.10)", "--code": "#ffe6ad", "--em": "linear-gradient(100deg,#ffd84d,#ffc233 50%,#ffab1a)"
    },
    page: {
      eyebrow: { pl: "Darmowa · open source · Brave / Chrome / Edge / Firefox", en: "Free · open source · Brave / Chrome / Edge / Firefox" },
      headline: { pl: "Kick i Twitch, *tylko lżejsze*", en: "Kick and Twitch, *only lighter*" },
      lead: { pl: "SiteTrim wyłącza zbędne animacje i efekty, które obciążają komputer. Każda strona ma własne ustawienia na kliknięcie, a animowane emotki zostają.", en: "SiteTrim turns off needless animations and effects that load your computer. Each site has its own one-click settings, and animated emotes stay." },
      meta: { pl: "Polski i angielski · Manifest V3 · nie zbiera danych", en: "Polish and English · Manifest V3 · collects no data" },
      look: {
        title: { pl: "Tak to wygląda", en: "How it looks" },
        sub: { pl: "Okienko rozpoznaje stronę z bieżącej karty i pokazuje jej opcje. Zmiany działają od razu, bez odświeżania.", en: "The popup detects the site in the current tab and shows its options. Changes apply instantly, without reloading." },
        items: [
          { src: { pl: "img/sitetrim/kick-pl.png", en: "img/sitetrim/kick-en.png" }, alt: { pl: "Okienko z opcjami Kicka", en: "The popup with Kick options" }, t: "Kick", d: { pl: "18 opcji, 8 włączonych od razu", en: "18 options, 8 on from the start" } },
          { src: { pl: "img/sitetrim/twitch-pl.png", en: "img/sitetrim/twitch-en.png" }, alt: { pl: "Okienko z opcjami Twitcha", en: "The popup with Twitch options" }, t: "Twitch", d: { pl: "14 opcji, 6 włączonych od razu", en: "14 options, 6 on from the start" } },
          { src: { pl: "img/sitetrim/check-pl.png", en: "img/sitetrim/check-en.png" }, alt: { pl: "Przykład ostrzeżenia samokontroli o zmianie na stronie", en: "An example self-check warning about a site change" }, t: { pl: "Samokontrola", en: "Self-check" }, d: { pl: "przykład: strona się zmieniła i opcja może nie działać", en: "example: the site changed and an option may not work" } }
        ]
      },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "Najcięższe efekty wyłącza od razu po instalacji. Resztę włączasz, jeśli chcesz.", en: "The heaviest effects are off right after install. The rest is up to you." },
        items: [
          { icon: "bolt", t: { pl: "Bez poświaty i rozmyć", en: "No glow or blur" }, d: { pl: "Na Kicku znika poświata za odtwarzaczem i rozmyte „szkło” na panelach.", en: "On Kick, the glow behind the player and the blurred glass on panels are gone." } },
          { icon: "pause", t: { pl: "Bez animacji", en: "No animations" }, d: { pl: "Menu reagują od razu, a hype train, konfetti i przewijane rankingi stoją.", en: "Menus react instantly, while the hype train, confetti and scrolling leaderboards stay still." } },
          { icon: "live", t: { pl: "Cisza na głównej", en: "A quiet home page" }, d: { pl: "Polecany stream nie rusza sam. Możesz też usunąć całą karuzelę.", en: "The featured stream doesn’t autoplay. You can also remove the whole carousel." } },
          { icon: "list", t: { pl: "Krótszy czat", en: "Shorter chat" }, d: { pl: "Na Twitchu zostaje 60 ostatnich wiadomości zamiast około 150.", en: "Twitch keeps the last 60 messages instead of about 150." } },
          { icon: "theater", t: { pl: "Czysty film", en: "A clean video" }, d: { pl: "Bez nakładek streamera na Twitchu i z prostymi rogami odtwarzacza na Kicku.", en: "No streamer overlays on Twitch, and square player corners on Kick." } },
          { icon: "eyeoff", t: { pl: "Ukrywanie elementów", en: "Hide elements" }, d: { pl: "Pasek boczny, licznik widzów, KICKs, Bits, Prime, prezenty i ranking.", en: "The sidebar, viewer count, KICKs, Bits, Prime, gifts and leaderboard." } },
          { icon: "palette", t: { pl: "Zwykłe kolory nicków", en: "Plain name colors" }, d: { pl: "Wyłącza animowane „paints” z 7TV na Twitchu.", en: "Turns off animated 7TV paints on Twitch." } },
          { icon: "ban", t: { pl: "Blokada analityki", en: "Analytics blocking" }, d: { pl: "Do włączenia: datazoom na Kicku, comScore i Amazon Ads na Twitchu.", en: "Optional: datazoom on Kick, comScore and Amazon Ads on Twitch." } },
          { icon: "check", t: { pl: "Emotki zostają", en: "Emotes stay" }, d: { pl: "Animowane emotki dalej się ruszają. Film i suby działają jak zawsze.", en: "Animated emotes keep moving. Video and subs work as always." } },
          { icon: "bell", t: { pl: "Samokontrola", en: "Self-check" }, d: { pl: "Gdy strona się zmieni i opcja może nie działać, na ikonie pojawia się „!”.", en: "When a site changes and an option may stop working, the icon shows “!”." } },
          { icon: "refresh", t: { pl: "Sama się przeładuje", en: "Reloads itself" }, d: { pl: "NEW na ikonie, gdy wyjdzie nowa wersja, i przeładowanie po podmianie plików.", en: "NEW on the icon when a version is out, and a reload after you replace the files." } },
          { icon: "lock", t: { pl: "Prywatna", en: "Private" }, d: { pl: "Działa tylko na Kicku i Twitchu. Sama łączy się tylko z GitHubem, by sprawdzić wersję.", en: "Runs only on Kick and Twitch. Its only own request is a version check on GitHub." } }
        ]
      },
      cards: {
        title: { pl: "Ile to daje", en: "How much it helps" },
        nav: { pl: "Pomiary", en: "Measurements" },
        sub: { pl: "Zużycie procesora bez zmian i z wyłączonymi efektami. 100% to jeden cały rdzeń.", en: "CPU use unchanged versus with effects turned off. 100% is one full core." },
        items: [
          { t: { pl: "Kick z poświatą", en: "Kick with ambient mode" }, d: { pl: "Proces GPU przeglądarki: ok. 55% → **ok. 11%**. Karta ze stroną: ok. 16% → **ok. 7%**.", en: "Browser GPU process: about 55% → **about 11%**. The page’s tab: about 16% → **about 7%**." } },
          { t: { pl: "Kick bez poświaty", en: "Kick without ambient mode" }, d: { pl: "Proces GPU przeglądarki: ok. 36% → **ok. 13%**. Karta ze stroną: bez wyraźnej różnicy.", en: "Browser GPU process: about 36% → **about 13%**. The page’s tab: no clear difference." } },
          { t: { pl: "Twitch, szybki czat i hype train", en: "Twitch, busy chat and hype train" }, d: { pl: "Proces GPU przeglądarki: ok. 46% → **10–33%**. Karta ze stroną: ok. 85% → **ok. 45%**.", en: "Browser GPU process: about 46% → **10–33%**. The page’s tab: about 85% → **about 45%**." } },
          { t: { pl: "Twitch, spokojny czat", en: "Twitch, calm chat" }, d: { pl: "Bez wyraźnej różnicy.", en: "No clear difference." } }
        ],
        note: { pl: "**Uczciwie:** to pomiary z jednego komputera (Windows 11, okno 1600×900), więc u Ciebie liczby będą inne. Na samo dekodowanie filmu wtyczka nie ma wpływu.", en: "**Honestly:** these were measured on one computer (Windows 11, 1600×900 window), so your numbers will differ. The extension doesn’t affect video decoding itself." }
      },
      install: {
        title: { pl: "Instalacja w minutę", en: "Installed in a minute" },
        sub: { pl: "Wtyczkę wgrywasz z pliku. W Brave, Chrome i Edge to pięć kroków:", en: "You load the extension from a file. In Brave, Chrome and Edge it takes five steps:" },
        steps: [
          { pl: "Pobierz **sitetrim-vX.Y.zip** i rozpakuj go do folderu.", en: "Download **sitetrim-vX.Y.zip** and unzip it to a folder." },
          { pl: "Otwórz `brave://extensions`, `chrome://extensions` albo `edge://extensions`.", en: "Open `brave://extensions`, `chrome://extensions` or `edge://extensions`." },
          { pl: "Włącz **Tryb programisty**.", en: "Turn on **Developer mode**." },
          { pl: "Kliknij **Załaduj rozpakowane** i wskaż rozpakowany folder.", en: "Click **Load unpacked** and pick the unzipped folder." },
          { pl: "Przypnij ikonę SiteTrim i odśwież otwarte karty Kicka i Twitcha (F5).", en: "Pin the SiteTrim icon and refresh open Kick and Twitch tabs (F5)." }
        ],
        note: [
          { pl: "**Aktualizacja:** gdy na ikonie pojawi się NEW, rozpakuj nową paczkę do tego samego folderu. Wtyczka przeładuje się sama w pół minuty, a ustawienia zostaną. Potem odśwież otwarte karty (F5).", en: "**Updating:** when the icon shows NEW, unzip the new package into the same folder. The extension reloads itself within half a minute and keeps your settings. Then refresh open tabs (F5)." },
          { pl: "**Firefox (140 lub nowszy):** pobierz osobną paczkę `sitetrim-firefox-vX.Y-unsigned.xpi`, otwórz `about:debugging#/runtime/this-firefox`, kliknij **Tymczasowo wczytaj dodatek** i wskaż plik. Paczka nie jest podpisana przez Mozillę, więc działa do zamknięcia przeglądarki. Jeśli przy wydaniu jest też plik bez „unsigned”, wybierz go: instaluje się na stałe.", en: "**Firefox (140 or newer):** download the separate package `sitetrim-firefox-vX.Y-unsigned.xpi`, open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on** and pick the file. It isn’t signed by Mozilla, so it works until you close the browser. If the release also has a file without “unsigned”, use that one: it installs permanently." }
        ]
      },
      final: {
        title: { pl: "Odchudź swoje streamy", en: "Slim down your streams" },
        sub: { pl: "Za darmo, bez konta i bez reklam.", en: "Free, no account, no ads." },
        links: [{ href: "https://github.com/Grayekk/sitetrim/blob/main/CHANGELOG.md", t: { pl: "Lista zmian", en: "Changelog" } }]
      },
      note: { pl: "SiteTrim nie jest powiązany z serwisami Kick i Twitch.", en: "SiteTrim is not affiliated with Kick or Twitch." }
    }
  },
  {
    name: "FullStretch",
    kind: { pl: "Aplikacja na Windows", en: "Windows app" },
    icon: "https://raw.githubusercontent.com/Grayekk/fullstretch/main/docs/icon.png",
    summary: {
      pl: "Rozciąga grę działającą w oknie na cały ekran: 4:3, 5:4, 16:10 albo z czarnymi pasami. Po wyjściu z gry pulpit wraca do normy.",
      en: "Stretches a windowed game to the full screen: 4:3, 5:4, 16:10, or with black bars. When you quit the game, your desktop goes back to normal."
    },
    features: [
      { pl: "Obraz rozciągnięty na cały ekran albo czarne pasy po bokach", en: "Picture stretched to the full screen, or black bars on the sides" },
      { pl: "Osobne ustawienia dla każdej gry, wczytują się same", en: "Separate settings for each game that load by themselves" },
      { pl: "Wybór monitora na mapce i kursor, który nie ucieka z gry", en: "Pick the monitor on a map and keep the cursor inside the game" },
      { pl: "Skrót Ctrl + Alt + F włącza i wyłącza tryb prosto z gry", en: "Ctrl + Alt + F turns it on and off right from the game" }
    ],
    tags: ["Windows 10", "Windows 11", { pl: "Po polsku", en: "Polish interface" }, "MIT"],
    shot: {
      pl: "img/fullstretch/main.png", en: "img/fullstretch/main.png", fit: "cover",
      alt: { pl: "Okno FullStretch: lista gier, obraz rozciągnięty albo z czarnymi pasami, proporcje i mapka monitorów", en: "The FullStretch window: game list, stretched or black bars picture, aspect ratio and monitor map" }
    },
    repo: "https://github.com/Grayekk/fullstretch",
    download: "https://github.com/Grayekk/fullstretch/releases/latest/download/FullStretch.zip",
    slug: "fullstretch",
    // Kolory z logo (pomarańczowo-czerwony gradient #ff8a4c → #e5304a) i z motywu aplikacji (#ff7f4a na #151316)
    theme: {
      "--bg": "#151316", "--bg2": "#1a171c", "--card": "#1f1b21", "--line": "#352f39",
      "--text": "#f5f2f6", "--muted": "#b3aab8",
      "--accent": "#ff7f4a", "--accent-rgb": "255,127,74", "--btn": "#ff7f4a", "--btn-hover": "#ff986c", "--on-btn": "#1f0e0a",
      "--glow2": "rgba(229,48,74,.12)", "--code": "#ffd5c4", "--em": "linear-gradient(100deg,#ff9a5c,#ff7f4a 45%,#f0455a)"
    },
    page: {
      eyebrow: { pl: "Darmowa · open source · Windows 10 / 11", en: "Free · open source · Windows 10 / 11" },
      headline: { pl: "Gra w oknie, *obraz na cały ekran*", en: "Windowed game, *full-screen picture*" },
      lead: { pl: "Chcesz grać na rozciągniętym 4:3, ale gra działa w oknie? FullStretch zdejmuje z okna ramkę, rozciąga je na cały ekran i pilnuje, żeby tak zostało. Po wyjściu z gry pulpit wraca do normy.", en: "Want stretched 4:3, but your game runs in a window? FullStretch removes the window frame, stretches the game to the full screen and keeps it there. When you quit the game, your desktop goes back to normal." },
      meta: { pl: "4:3, 5:4, 16:10, 16:9 · bez konta i internetu", en: "4:3, 5:4, 16:10, 16:9 · interface in Polish only for now" },
      look: {
        title: { pl: "Tak to wygląda", en: "How it looks" },
        sub: { pl: "Wybierasz grę z listy, ustawiasz obraz i klikasz **Uruchom**. Gry na zrzutach są wymyślone.", en: "Pick a game from the list, set up the picture and click **Uruchom** (Start). The games in the screenshots are fictional." },
        items: [
          { src: "img/fullstretch/saved.png", alt: { pl: "Zakładka Zapisane: trzy gry, każda z własnymi ustawieniami obrazu", en: "The Saved tab: three games, each with its own picture settings" }, t: { pl: "Zapisane", en: "Saved games" }, d: { pl: "każda gra po swojemu", en: "each game its own way" } },
          { src: "img/fullstretch/active.png", alt: { pl: "Ekran włączonego trybu: ikona gry, ustawienia i przycisk Wyłącz i przywróć pulpit", en: "The active mode screen: game icon, settings and a button that turns it off and restores the desktop" }, t: { pl: "Włączony tryb", en: "Mode turned on" }, d: { pl: "jeden przycisk przywraca pulpit", en: "one button restores the desktop" } }
        ],
        wide: { src: "img/fullstretch/colors.png", alt: { pl: "FullStretch w ośmiu wersjach: ciemny tryb w kolorze pomarańczowym, zielonym, niebieskim i fioletowym, jasny w czerwonym, żółtym, indygo i czarnym", en: "FullStretch in eight looks: dark mode in orange, green, blue and violet, light mode in red, yellow, indigo and black" } }
      },
      features: {
        title: { pl: "Co potrafi", en: "What it does" },
        sub: { pl: "Ustawiasz raz, a potem po prostu grasz.", en: "Set it up once, then just play." },
        items: [
          { icon: "theater", t: { pl: "Rozciągnięty albo z pasami", en: "Stretched or with bars" }, d: { pl: "Wypełnia cały ekran albo zostawia czarne pasy, bez zmiany rozdzielczości monitora.", en: "Fills the whole screen, or keeps black bars without changing the monitor’s resolution." } },
          { icon: "grid", t: { pl: "Proporcje", en: "Aspect ratios" }, d: { pl: "4:3, 5:4, 16:10 i 16:9, w rozdzielczościach, które obsługuje Twój monitor.", en: "4:3, 5:4, 16:10 and 16:9, in the resolutions your monitor supports." } },
          { icon: "save", t: { pl: "Osobno dla każdej gry", en: "Separate for each game" }, d: { pl: "Obraz, monitor i opcje. Zmienisz je też, gdy gra jest wyłączona.", en: "Picture, monitor and options. You can edit them even when the game isn’t running." } },
          { icon: "map", t: { pl: "Wybór monitora", en: "Pick the monitor" }, d: { pl: "Klikasz go na mapce, a gra się tam przenosi.", en: "Click it on the map and the game moves there." } },
          { icon: "list", t: { pl: "Lista okien", en: "Window list" }, d: { pl: "Z ikonami programów. Gry ze Steama, Epic Games, Riot i innych są na górze.", en: "With app icons. Games from Steam, Epic Games, Riot and others come first." } },
          { icon: "bolt", t: { pl: "Autostart", en: "Auto-start" }, d: { pl: "Tryb włącza się sam po kilku sekundach w oknie gry. FullStretch musi być uruchomiony.", en: "Turns on by itself after a few seconds in the game window. FullStretch has to be running." } },
          { icon: "cursor", t: { pl: "Kursor zostaje w grze", en: "Cursor stays in the game" }, d: { pl: "Nie ucieka na inne monitory. Klawisz Windows go uwalnia, kliknięcie w grę blokuje znowu.", en: "It stays off your other monitors. The Windows key frees it, a click in the game locks it again." } },
          { icon: "widget", t: { pl: "Porządek na pulpicie", en: "A tidy desktop" }, d: { pl: "Okna przestawione przez zmianę rozdzielczości wracają na swoje miejsca.", en: "Windows moved around by the resolution change return to their places." } },
          { icon: "palette", t: { pl: "Kolor i tryb", en: "Color and mode" }, d: { pl: "Ciemny albo jasny tryb i 8 kolorów do wyboru pod przyciskiem Wygląd.", en: "Dark or light mode and 8 colors, under the Wygląd (Look) button." } },
          { icon: "refresh", t: { pl: "Awaryjne przywracanie", en: "Safety net" }, d: { pl: "Pulpit wraca do normy po zamknięciu gry i po awarii programu. Jest też osobny przycisk.", en: "The desktop recovers when the game closes or the app crashes. There’s also a separate button." } },
          { icon: "lock", t: { pl: "Lokalnie i prywatnie", en: "Local and private" }, d: { pl: "Bez kont, internetu i telemetrii. Ustawienia to jeden plik na dysku.", en: "No accounts, no internet, no telemetry. Settings are one file on your disk." } }
        ]
      },
      spotlight: {
        title: { pl: "Dobrze wiedzieć", en: "Good to know" },
        sub: { pl: "Program jest nowy, sprawdzony na Windows 11 na oknach testowych. Napisz, jak działa z Twoją grą.", en: "The app is new and has been tested on Windows 11 with test windows. Let me know how it works with your game." },
        points: [
          { pl: "**Ekran mruga przy włączaniu**, bo w trybie rozciągniętym monitor zmienia rozdzielczość. Z czarnymi pasami nic nie mruga", en: "**The screen flickers when it turns on** because stretched mode changes the monitor’s resolution. With black bars nothing flickers" },
          { pl: "**Widać pasy mimo rozciągania?** W Panelu sterowania NVIDIA lub w ustawieniach AMD wybierz skalowanie „Pełny ekran”", en: "**Bars in stretched mode?** Choose “Full-screen” scaling in the NVIDIA Control Panel or AMD settings" },
          { pl: "**Gra działa jako administrator?** FullStretch też musi i pokaże wtedy odpowiedni przycisk", en: "**Game running as administrator?** FullStretch has to as well, and it will show a button for that" },
          { pl: "**Anti-cheat:** program niczego nie wstrzykuje do gry, ale nie ma gwarancji, jak zareaguje konkretne zabezpieczenie", en: "**Anti-cheat:** nothing is injected into the game, but there’s no guarantee how a particular anti-cheat will react" }
        ]
      },
      install: {
        title: { pl: "Jak zacząć", en: "Getting started" },
        sub: { pl: "Niczego nie trzeba instalować.", en: "There is nothing to install." },
        steps: [
          { pl: "Pobierz **FullStretch.zip**, wypakuj w stałe miejsce i uruchom `FullStretch.exe`.", en: "Download **FullStretch.zip**, unpack it somewhere permanent and run `FullStretch.exe`." },
          { pl: "Jeśli SmartScreen pokaże „Nieznany wydawca”, kliknij **Więcej informacji → Uruchom mimo to**. Plik nie jest podpisany certyfikatem.", en: "If SmartScreen says “Unknown publisher”, click **More info → Run anyway**. The file isn’t code-signed." },
          { pl: "W grze ustaw tryb **okienkowy**. Jeśli ma własny wybór rozdzielczości, ustaw tę samą co w programie.", en: "Set the game to **windowed** mode. If it has its own resolution setting, use the same one as in the app." },
          { pl: "Wybierz grę z listy, a potem obraz, proporcje i rozdzielczość.", en: "Pick the game from the list, then the picture (**Rozciągnięty** = stretched, **Czarne pasy** = black bars), aspect ratio and resolution." },
          { pl: "Kliknij **Uruchom** albo wciśnij **Ctrl + Alt + F** w grze. Ten sam skrót wyłącza tryb.", en: "Click **Uruchom** (Start) or press **Ctrl + Alt + F** in the game. The same shortcut turns it off." }
        ],
        note: { pl: "**Masz już .NET 10 Desktop Runtime?** Wystarczy `FullStretch-lite.exe` (ok. 300 KB) z listy wersji na GitHubie.", en: "**Already have the .NET 10 Desktop Runtime?** `FullStretch-lite.exe` (about 300 KB) from the GitHub releases is enough." }
      },
      final: {
        title: { pl: "Rozciągnij swoją grę", en: "Stretch your game" },
        sub: { pl: "Pobierz, rozpakuj, uruchom. Bez konta, bez reklam, bez internetu.", en: "Download, unzip, run. No account, no ads, no internet." },
        links: [{ href: "https://github.com/Grayekk/fullstretch/releases", t: { pl: "Wszystkie wersje", en: "All releases" } }]
      },
      note: { pl: "FullStretch nie jest powiązany z Microsoft, NVIDIA, AMD ani twórcami gier.", en: "FullStretch is not affiliated with Microsoft, NVIDIA, AMD or any game developer." }
    }
  }
];
