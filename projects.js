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

  PODSTRONA PROJEKTU (opcjonalnie) – adres: grayekk.github.io/projekt/<slug>/
  slug      – końcówka adresu, małe litery bez spacji (np. "tubecontrol")
  theme     – wygląd podstrony w stylu aplikacji: zmienne CSS ("--accent", "--bg", "--font"…), fonts (link do Google Fonts), css (dodatki)
  page      – dokładny opis, z którego powstaje podstrona. Wszystkie pola w środku są opcjonalne:
    intro     – akapity dłuższego opisu: [ { pl, en }, … ]
    stats     – liczby w pasku pod nagłówkiem: [ { v: "9", l: { pl: "języków", en: "languages" } }, … ]
    groups    – funkcje w grupach: [ { title: {…}, items: [ { t: {…} nazwa, d: {…} opis }, … ] }, … ]
    gallery   – zrzuty: [ { src: "img/…" albo { pl, en }, alt: {…}, cap: {…} podpis, wide: true – na całą szerokość } ]
    table     – tabela: { title: {…}, lead: {…}, head: [ … ], rows: [ [ … ], … ], note: {…} }
    install   – instalacja: { title: {…}, code: "komenda do skopiowania", steps: [ {…}, … ], note: {…} }
    privacy   – prywatność: [ {…}, … ]
    note      – drobny dopisek na dole (np. że projekt nie jest powiązany z producentem)
  W tekstach podstrony działa **pogrubienie** i `kod`.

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
    // Kolory z okienka wtyczki (popup.html)
    theme: {
      "--bg": "#0f0f11", "--surface": "#18181b", "--surface-2": "#202025", "--line": "#2c2c33", "--deep": "#0b0b0d",
      "--text": "#ececf1", "--muted": "#9a9aa6", "--body": "#b4b4bf",
      "--accent": "#ff4e45", "--accent-rgb": "255,78,69", "--accent-text": "#ff6b63",
      "--btn": "#d42f26", "--btn-hover": "#e0362d", "--on-btn": "#fff",
      "--grad": "linear-gradient(90deg,#d42f26,#ff6b63)", "--radius": "14px"
    },
    page: {
      intro: [
        { pl: "TubeControl to lekka wtyczka do Brave, Chrome i Edge, dzięki której YouTube działa tak, jak lubisz. Ustawiasz wszystko raz: każdy film startuje z Twoją prędkością i jakością, nie rusza sam, a z ekranu znika to, czego nie chcesz oglądać.",
          en: "TubeControl is a lightweight extension for Brave, Chrome and Edge that makes YouTube work the way you like. You set it up once: every video starts at your speed and quality, nothing autoplays, and whatever you don’t want to see disappears from the page." },
        { pl: "Zmiany działają od razu na otwartych kartach, bez odświeżania strony. Wtyczka nie zbiera żadnych danych, a gdy na GitHubie pojawi się nowa wersja, sama o tym powie.",
          en: "Changes apply instantly to open tabs, without reloading the page. The extension collects no data, and it tells you itself when a new version is out on GitHub." }
      ],
      stats: [
        { v: "3", l: { pl: "przeglądarki", en: "browsers" } },
        { v: "9", l: { pl: "języków", en: "languages" } },
        { v: "MV3", l: { pl: "Manifest V3", en: "Manifest V3" } },
        { v: "0", l: { pl: "zbieranych danych", en: "data collected" } }
      ],
      groups: [
        { title: { pl: "Odtwarzanie", en: "Playback" }, items: [
          { t: { pl: "Domyślna prędkość", en: "Default speed" }, d: { pl: "Każdy film startuje z wybraną prędkością, a w okienku masz szybkie przyciski.", en: "Every video starts at the speed you pick, with quick buttons in the popup." } },
          { t: { pl: "Prędkość dla kanału", en: "Per-channel speed" }, d: { pl: "Osobna prędkość dla wybranych kanałów, ważniejsza od domyślnej.", en: "A separate speed for chosen channels that overrides the default." } },
          { t: { pl: "Domyślna jakość", en: "Default quality" }, d: { pl: "Na przykład zawsze 1080p, a gdy jej brak, najbliższa niższa.", en: "For example always 1080p, or the closest lower one when it’s missing." } },
          { t: { pl: "Blokada autostartu", en: "Autoplay blocking" }, d: { pl: "Nowe filmy nie ruszają same, z wyjątkami dla playlist i autoodtwarzania.", en: "New videos don’t start on their own, with exceptions for playlists and autoplay." } },
          { t: { pl: "Pauza i wznowienie", en: "Pause and resume" }, d: { pl: "Film zatrzymuje się po przełączeniu karty i rusza po powrocie.", en: "The video pauses when you switch tabs and resumes when you come back." } },
          { t: { pl: "Jeden film naraz", en: "One video at a time" }, d: { pl: "Włączenie filmu w innej karcie zatrzymuje poprzedni. Zatrzymany film może się przyciemniać.", en: "Playing a video in another tab pauses the previous one. A paused video can be dimmed." } }
        ] },
        { title: { pl: "Widok", en: "Layout" }, items: [
          { t: { pl: "Zawsze tryb kinowy", en: "Always theater mode" }, d: { pl: "Także powiększony: film na całą wysokość okna.", en: "Also an enlarged one, with the video filling the window height." } },
          { t: { pl: "Miniodtwarzacz", en: "Mini player" }, d: { pl: "Po przewinięciu w dół film przenosi się do rogu ekranu. 5 rozmiarów i 4 położenia.", en: "When you scroll down, the video moves to a corner. 5 sizes and 4 positions." } },
          { t: { pl: "Transmisje jak na Twitchu", en: "Twitch-style live streams" }, d: { pl: "Film na pełną wysokość, czat w pasie obok i przycisk zwijania czatu.", en: "Full-height video, chat in a side column and a button to collapse it." } },
          { t: { pl: "Układ siatki", en: "Grid layout" }, d: { pl: "Ile filmów, Shorts i gier w rzędzie na stronie głównej i na kanałach.", en: "How many videos, Shorts and games per row on the home page and channels." } }
        ] },
        { title: { pl: "Łapki, komentarze, informacje", en: "Dislikes, comments, info" }, items: [
          { t: { pl: "Łapki w dół", en: "Dislike counts" }, d: { pl: "Szacunkowe dane z Return YouTube Dislike, w kolorach, które sam wybierzesz.", en: "Estimates from Return YouTube Dislike, in colors you choose." } },
          { t: { pl: "Komentarze od najnowszych", en: "Newest comments first" }, d: { pl: "Sortowanie przełącza się samo.", en: "Sorting switches automatically." } },
          { t: { pl: "Dokładna data publikacji", en: "Exact upload date" }, d: { pl: "Pod tytułem filmu, zamiast „3 tygodnie temu”.", en: "Under the video title, instead of “3 weeks ago”." } }
        ] },
        { title: { pl: "Czarna lista i ukrywanie", en: "Blocklist and hiding" }, items: [
          { t: { pl: "Blokowanie kanałów i słów", en: "Block channels and keywords" }, d: { pl: "Jednym kliknięciem. Filmy znikają z głównej, wyszukiwania, subskrypcji i proponowanych.", en: "In one click. Videos vanish from home, search, subscriptions and recommendations." } },
          { t: { pl: "Ukrywanie elementów", en: "Hide elements" }, d: { pl: "Shorts, gry, komentarze, proponowane, ekrany końcowe, czat, sklep twórcy, przyciski pod filmem i filtry tematów.", en: "Shorts, games, comments, recommendations, end screens, chat, the creator shop, buttons under the video and topic filters." } }
        ] },
        { title: { pl: "Kolory YouTube", en: "YouTube colors" }, items: [
          { t: { pl: "Kolor dla każdego elementu", en: "A color for every element" }, d: { pl: "Tło, tekst, linki, górny pasek, logo, wyszukiwarka, menu, przyciski, odtwarzacz i pasek postępu.", en: "Background, text, links, top bar, logo, search box, menu, buttons, player and progress bar." } },
          { t: { pl: "Gotowe zestawy", en: "Ready-made themes" }, d: { pl: "OLED czarny, Grafit, Granat, Fiolet, Las, Sepia i Czerwień.", en: "OLED black, Graphite, Navy, Violet, Forest, Sepia and Red." } }
        ] },
        { title: { pl: "Ustawienia i aktualizacje", en: "Settings and updates" }, items: [
          { t: { pl: "Pełny panel z wyszukiwarką", en: "Full panel with search" }, d: { pl: "Wpisz słowo, a zostaną tylko pasujące opcje. Sekcje można zwijać.", en: "Type a word and only matching options stay. Sections can be collapsed." } },
          { t: { pl: "Eksport i import", en: "Export and import" }, d: { pl: "Ustawienia zapiszesz do pliku i przywrócisz jednym kliknięciem.", en: "Save your settings to a file and restore them in one click." } },
          { t: { pl: "Powiadomienie o nowej wersji", en: "Update notice" }, d: { pl: "Na ikonie pojawia się **NEW**, a w okienku pasek z przyciskami Pobierz i Co nowego.", en: "The icon shows **NEW**, and the popup gets a bar with Download and What’s new buttons." } },
          { t: { pl: "Samo-przeładowanie", en: "Self-reload" }, d: { pl: "Po wgraniu nowych plików wtyczka przeładuje się sama w ciągu pół minuty.", en: "After you drop in the new files, the extension reloads itself within half a minute." } }
        ] }
      ],
      gallery: [
        { src: "img/tubecontrol/search.gif", wide: true,
          alt: { pl: "Wyszukiwanie w panelu ustawień TubeControl", en: "Searching the TubeControl settings panel" },
          cap: { pl: "Pełny panel ustawień: wpisz słowo, a zostaną tylko pasujące opcje", en: "Full settings panel: type a word and only matching options stay" } },
        { src: "img/tubecontrol/popup.gif",
          alt: { pl: "Okienko wtyczki: zmiana prędkości i przełączanie opcji", en: "The popup: changing speed and toggling options" },
          cap: { pl: "Szybkie okienko: prędkość jednym kliknięciem", en: "Quick popup: speed in one click" } },
        { src: "img/tubecontrol/update-pl.png",
          alt: { pl: "Pasek z informacją o nowej wersji", en: "The new version bar" },
          cap: { pl: "Gdy na GitHubie jest nowsza wersja", en: "When a newer version is on GitHub" } },
        { src: "img/tubecontrol/lang.gif",
          alt: { pl: "Zmiana języka: polski, angielski, niemiecki, ukraiński", en: "Switching languages: Polish, English, German, Ukrainian" },
          cap: { pl: "9 języków, wybór na dole okienka", en: "9 languages, picked at the bottom of the popup" } },
        { src: "img/tubecontrol/settings-pl.png", wide: true,
          alt: { pl: "Pełny panel ustawień TubeControl", en: "The full TubeControl settings panel" },
          cap: { pl: "Wszystkie ustawienia w jednym miejscu", en: "All settings in one place" } }
      ],
      install: {
        steps: [
          { pl: "Pobierz plik **tubecontrol-vX.Y.zip** z zakładki Releases (przycisk Pobierz wyżej) i rozpakuj go do folderu.", en: "Download **tubecontrol-vX.Y.zip** from Releases (the Download button above) and unzip it to a folder." },
          { pl: "Otwórz stronę rozszerzeń: `brave://extensions`, `chrome://extensions` albo `edge://extensions`.", en: "Open the extensions page: `brave://extensions`, `chrome://extensions` or `edge://extensions`." },
          { pl: "Włącz **Tryb programisty** w prawym górnym rogu.", en: "Turn on **Developer mode** in the top-right corner." },
          { pl: "Kliknij **Załaduj rozpakowane** i wskaż rozpakowany folder.", en: "Click **Load unpacked** and pick the unzipped folder." },
          { pl: "Przypnij ikonę TubeControl na pasku i otwórz dowolny film na YouTube.", en: "Pin the TubeControl icon to the toolbar and open any YouTube video." }
        ],
        note: { pl: "**Aktualizacja:** gdy na ikonie pojawi się NEW, pobierz nową paczkę i rozpakuj ją do tego samego folderu. Wtyczka przeładuje się sama, a ustawienia zostaną.", en: "**Updating:** when the icon shows NEW, download the new package and unzip it into the same folder. The extension reloads itself and keeps your settings." }
      },
      privacy: [
        { pl: "Wtyczka **nie zbiera żadnych danych** i nigdzie ich nie wysyła.", en: "The extension **collects no data** and sends nothing anywhere." },
        { pl: "Ustawienia są trzymane w pamięci przeglądarki.", en: "Settings are kept in your browser’s storage." },
        { pl: "Łapki w dół: do Return YouTube Dislike idzie tylko identyfikator filmu i tylko wtedy, gdy funkcja jest włączona.", en: "Dislikes: only the video ID goes to Return YouTube Dislike, and only when the feature is on." },
        { pl: "Raz na kilka godzin wtyczka pyta GitHuba o numer najnowszej wersji, bez żadnych informacji o Tobie.", en: "Every few hours the extension asks GitHub for the latest version number, with nothing about you." }
      ],
      note: { pl: "TubeControl nie jest powiązany z YouTube ani Google.", en: "TubeControl is not affiliated with YouTube or Google." }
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
    site: "https://grayekk.github.io/wattwatch/",
    slug: "wattwatch",
    // Kolory i czcionki z aplikacji i jej strony (docs/index.html)
    theme: {
      "--bg": "#0f1114", "--surface": "#1a1e24", "--surface-2": "#20252c", "--line": "#262b33", "--deep": "#15181d",
      "--text": "#e9edf2", "--muted": "#9aa4b1", "--body": "#c4ccd6",
      "--accent": "#3dd68c", "--accent-rgb": "61,214,140", "--accent-text": "#3dd68c",
      "--btn": "#3dd68c", "--btn-hover": "#5ce3a2", "--on-btn": "#07140d",
      "--grad": "linear-gradient(90deg,#3dd68c,#9ef0c4)", "--radius": "14px", "--h1-ls": "-.02em",
      "--font": "\"Segoe UI Variable Text\",\"Segoe UI\",system-ui,-apple-system,Roboto,sans-serif",
      "--display": "\"Segoe UI Variable Display\",\"Segoe UI\",system-ui,-apple-system,Roboto,sans-serif",
      "--mono": "\"Cascadia Code\",\"Cascadia Mono\",Consolas,ui-monospace,monospace"
    },
    page: {
      intro: [
        { pl: "WattWatch pokazuje procent baterii bezprzewodowej myszy, klawiatury, słuchawek i pada obok zegara w Windows oraz w małym widgecie na pulpicie. Koniec z zaglądaniem do kilku programów producentów albo zgadywaniem, czy mysz dotrwa do końca meczu.",
          en: "WattWatch shows the battery level of your wireless mouse, keyboard, headset and controller next to the Windows clock and in a small desktop widget. No more opening several vendor apps or guessing whether your mouse will last the match." },
        { pl: "Nie potrzebuje G HUB, Synapse, iCUE ani GG, ale działa też obok nich. Urządzenia wykrywa sam, odczyt pojawia się około 2 sekundy po włączeniu sprzętu, a cała aplikacja zajmuje około 15 MB pamięci.",
          en: "It doesn’t need G HUB, Synapse, iCUE or GG, but runs fine alongside them. It finds devices on its own, a reading shows up about 2 seconds after you switch one on, and the whole app uses about 15 MB of RAM." }
      ],
      stats: [
        { v: "~15 MB", l: { pl: "pamięci RAM", en: "of RAM" } },
        { v: "~2 s", l: { pl: "do pierwszego odczytu", en: "to the first reading" } },
        { v: "11", l: { pl: "marek i Bluetooth", en: "brands incl. Bluetooth" } },
        { v: "0", l: { pl: "telemetrii i kont", en: "telemetry or accounts" } }
      ],
      groups: [
        { title: { pl: "Na pasku i na pulpicie", en: "Taskbar and desktop" }, items: [
          { t: { pl: "Ikona obok zegara", en: "Icon next to the clock" }, d: { pl: "Logo WattWatch, najniższy poziom baterii albo osobna ikona dla każdego urządzenia. Po najechaniu widać listę.", en: "The WattWatch logo, the lowest battery level or a separate icon per device. Hover to see the list." } },
          { t: { pl: "Widget na pulpicie", en: "Desktop widget" }, d: { pl: "Pełny albo minimalny, przezroczystość 0–50%, zawsze na wierzchu. Pamięta położenie i można go zablokować.", en: "Full or minimal, 0–50% transparency, always on top. It remembers its position and can be locked." } },
          { t: { pl: "Chowa się pod kursorem", en: "Hides under the cursor" }, d: { pl: "Widget nie zasłania gry: znika pod myszą i przepuszcza kliknięcia. Ctrl pokazuje go z powrotem.", en: "The widget stays out of your way: it fades under the mouse and lets clicks through. Hold Ctrl to show it." } }
        ] },
        { title: { pl: "Odczyty i powiadomienia", en: "Readings and alerts" }, items: [
          { t: { pl: "Od razu", en: "Instant" }, d: { pl: "Włączenie urządzenia, podłączenie Bluetooth albo wybudzenie komputera daje nowy odczyt w około 2 sekundy. Wyłączone urządzenia znikają same.", en: "Switching a device on, a Bluetooth connection or waking the PC gives a new reading in about 2 seconds. Devices that are off disappear." } },
          { t: { pl: "Szacowany czas pracy", en: "Estimated time left" }, d: { pl: "Liczony z tempa rozładowania, na przykład „Mysz · ok. 7 dni”.", en: "Worked out from the discharge rate, e.g. “Mouse · about 7 days left”." } },
          { t: { pl: "Powiadomienia", en: "Notifications" }, d: { pl: "Niski poziom (10–30%, także osobno dla urządzenia) i „naładowano” na ładowarce przy 80, 90 albo 100%.", en: "Low battery (10–30%, also per device) and “charged” on the charger at 80, 90 or 100%." } }
        ] },
        { title: { pl: "Wygląd i urządzenia", en: "Look and devices" }, items: [
          { t: { pl: "Kolor aplikacji", en: "App color" }, d: { pl: "Zielony, czerwony, pomarańczowy, żółty, niebieski, indygo, fioletowy albo biały. Jasny i ciemny motyw jak w Windows.", en: "Green, red, orange, yellow, blue, indigo, violet or white. Light and dark theme like Windows." } },
          { t: { pl: "Ustawienia urządzeń", en: "Per-device settings" }, d: { pl: "Własne nazwy, kolejność, ikona (mysz, klawiatura, słuchawki, douszne, pad) oraz pokaż i ukryj.", en: "Custom names, order, icon (mouse, keyboard, headset, earbuds, controller) and show or hide." } },
          { t: { pl: "Język", en: "Language" }, d: { pl: "Polski, angielski albo jak w systemie. Zmiana bez restartu.", en: "Polish, English or same as Windows. Switches without a restart." } }
        ] },
        { title: { pl: "Aktualizacje", en: "Updates" }, items: [
          { t: { pl: "Jedno kliknięcie", en: "One click" }, d: { pl: "Gdy wyjdzie nowa wersja, w menu pojawia się baner. Klik pobiera ją z GitHuba, sprawdza sumę SHA-256 i uruchamia ponownie.", en: "When a new version is out, a banner appears in the menu. One click downloads it from GitHub, checks its SHA-256 and restarts." } },
          { t: { pl: "Zgłoszenie z menu", en: "Reports from the menu" }, d: { pl: "Urządzenie nie działa? Menu → Urządzenia → „Moje urządzenie nie działa…” przygotuje zgłoszenie.", en: "Device not working? Menu → Devices → “My device isn’t supported…” prepares an issue for you." } }
        ] }
      ],
      gallery: [
        { src: { pl: "img/wattwatch/menu-pl.png", en: "img/wattwatch/menu-en.png" },
          alt: { pl: "Menu WattWatch: karty urządzeń z poziomem baterii i czasem pracy", en: "WattWatch menu: device cards with battery level and time left" },
          cap: { pl: "Menu: lewy albo prawy klik na ikonę", en: "Menu: left or right click the icon" } },
        { src: { pl: "img/wattwatch/widget-pl.gif", en: "img/wattwatch/widget-en.gif" },
          alt: { pl: "Pełny widget: nazwy, stan, czas pracy i paski poziomu", en: "Full widget: names, status, time left and level bars" },
          cap: { pl: "Widget pełny", en: "Full widget" } },
        { src: { pl: "img/wattwatch/widget-minimal-pl.gif", en: "img/wattwatch/widget-minimal-en.gif" },
          alt: { pl: "Widget minimalny: ikona i procent", en: "Minimal widget: icon and percentage" },
          cap: { pl: "…albo minimalny", en: "…or minimal" } },
        { src: "img/wattwatch/tray-icons.gif",
          alt: { pl: "Style ikon na pasku: procent albo sylwetka urządzenia wypełniona jak bateria", en: "Tray icon styles: percentage or a device silhouette filled like a battery" },
          cap: { pl: "Ikony na pasku zadań", en: "Taskbar icons" } },
        { src: { pl: "img/wattwatch/colors-pl.png", en: "img/wattwatch/colors-en.png" }, wide: true,
          alt: { pl: "Menu WattWatch w sześciu kolorach", en: "The WattWatch menu in six colors" },
          cap: { pl: "Kolor aplikacji: menu → Kolor aplikacji", en: "App color: menu → App color" } },
        { src: { pl: "img/wattwatch/devices-pl.png", en: "img/wattwatch/devices-en.png" }, wide: true,
          alt: { pl: "Menu Urządzenia z podmenu ustawień jednego urządzenia", en: "The Devices menu with one device’s settings submenu" },
          cap: { pl: "Każde urządzenie z własnymi ustawieniami", en: "Every device with its own settings" } }
      ],
      table: {
        title: { pl: "Obsługiwane urządzenia", en: "Supported devices" },
        lead: { pl: "Modele z ✓ są sprawdzone na prawdziwym sprzęcie. Pozostałe są zrobione według dokumentacji i sprawdzonych projektów open source, ale czekają na testera.", en: "Models marked ✓ are confirmed on real hardware. The rest are built from documentation and proven open source projects, but are still waiting for a tester." },
        head: [{ pl: "Urządzenia", en: "Devices" }, { pl: "Połączenie", en: "Connection" }, { pl: "Status", en: "Status" }],
        rows: [
          [{ pl: "**Logitech**: myszy i klawiatury (G Pro X Superlight 2, G502 X, MX…)", en: "**Logitech** mice & keyboards (G Pro X Superlight 2, G502 X, MX…)" }, "LIGHTSPEED · Unifying · Bolt · USB", "✓ Superlight 2"],
          [{ pl: "**Razer**: myszy i klawiatury, około 45 modeli", en: "**Razer** mice & keyboards, about 45 models" }, "HyperSpeed · dock · USB", { pl: "szukamy testera", en: "tester wanted" }],
          [{ pl: "**Razer**: BlackShark V2 Pro (2023)", en: "**Razer** BlackShark V2 Pro (2023)" }, { pl: "odbiornik 2.4 GHz", en: "2.4 GHz receiver" }, "✓"],
          [{ pl: "**HyperX**: Cloud III S Wireless", en: "**HyperX** Cloud III S Wireless" }, { pl: "odbiornik USB", en: "USB dongle" }, "✓"],
          [{ pl: "**SteelSeries**: myszy Aerox i Rival, słuchawki Arctis i Arctis Nova", en: "**SteelSeries** Aerox and Rival mice, Arctis and Arctis Nova headsets" }, { pl: "odbiornik · stacja bazowa", en: "receiver · base station" }, { pl: "szukamy testera", en: "tester wanted" }],
          [{ pl: "**Corsair**: myszy i klawiatury Slipstream, słuchawki Void, HS70 i Virtuoso", en: "**Corsair** Slipstream mice & keyboards, Void, HS70 and Virtuoso headsets" }, { pl: "odbiornik · USB", en: "receiver · USB" }, { pl: "szukamy testera", en: "tester wanted" }],
          [{ pl: "**Logitech G**: słuchawki G733, G PRO X, G933 / G935, G533…", en: "**Logitech G** headsets G733, G PRO X, G933 / G935, G533…" }, { pl: "odbiornik", en: "receiver" }, { pl: "szukamy testera", en: "tester wanted" }],
          [{ pl: "**MCHOSE**: M7, L7, A7, G7, A5 Pro Max", en: "**MCHOSE** M7, L7, A7, G7, A5 Pro Max" }, { pl: "odbiornik 2.4 GHz · USB", en: "2.4 GHz receiver · USB" }, { pl: "szukamy testera", en: "tester wanted" }],
          [{ pl: "**PlayStation**: DualSense, DualSense Edge, DualShock 4", en: "**PlayStation** DualSense, DualSense Edge, DualShock 4" }, "USB · Bluetooth", { pl: "szukamy testera", en: "tester wanted" }],
          [{ pl: "**Xbox**: Series X|S, One, Elite i zgodne", en: "**Xbox** Series X|S, One, Elite and compatible" }, "Xbox Wireless Adapter · USB", { pl: "szukamy testera", en: "tester wanted" }],
          [{ pl: "**8BitDo**: Ultimate 2, Pro 2 / 3, SN30 / SF30 Pro", en: "**8BitDo** Ultimate 2, Pro 2 / 3, SN30 / SF30 Pro" }, { pl: "odbiornik · USB · Bluetooth", en: "receiver · USB · Bluetooth" }, { pl: "szukamy testera", en: "tester wanted" }],
          [{ pl: "**Nintendo Switch**: Pro Controller i Joy-Cony", en: "**Nintendo Switch** Pro Controller and Joy-Con" }, "Bluetooth", { pl: "szukamy testera", en: "tester wanted" }],
          [{ pl: "**Bluetooth**: wszystko, czego baterię zna Windows", en: "**Bluetooth**: anything Windows knows the battery of" }, "Bluetooth", "✓ QCY MeloBuds N70"]
        ],
        note: { pl: "Masz urządzenie bez ✓? Krótki raport z testu na GitHubie bardzo pomoże, także gdy wszystko działa.", en: "Got a device without ✓? A short test report on GitHub helps a lot, also when everything works." }
      },
      install: {
        code: "powershell -ExecutionPolicy Bypass -c \"irm https://raw.githubusercontent.com/Grayekk/wattwatch/main/install.ps1 | iex\"",
        steps: [
          { pl: "Skopiuj komendę powyżej i wklej ją w **cmd** albo **PowerShell**. Uprawnienia administratora nie są potrzebne.", en: "Copy the command above and paste it into **cmd** or **PowerShell**. No admin rights needed." },
          { pl: "Instalator wrzuca aplikację do `%LOCALAPPDATA%\\Programs\\WattWatch`, dodaje skrót w menu Start i autostart, a potem ją uruchamia.", en: "The installer puts the app in `%LOCALAPPDATA%\\Programs\\WattWatch`, adds a Start menu shortcut and autostart, then runs it." },
          { pl: "Kolejne wersje instalujesz jednym kliknięciem w baner w menu aplikacji.", en: "Later versions install with one click on the banner in the app’s menu." }
        ],
        note: { pl: "**Nie widać ikony obok zegara?** Windows 11 chowa nowe ikony pod strzałką ^. Przeciągnij ją na pasek albo wybierz w menu „Ikony na pasku zadań → Przypnij ikony obok zegara”.", en: "**Icon not next to the clock?** Windows 11 hides new icons under the ^ arrow. Drag it onto the taskbar or use “Taskbar icons → Pin icons next to the clock” in the menu." }
      },
      privacy: [
        { pl: "WattWatch **nie wysyła żadnych danych**. Nie ma telemetrii ani kont.", en: "WattWatch **sends no data anywhere**. No telemetry, no accounts." },
        { pl: "Jedyne połączenie z internetem to sprawdzanie aktualizacji na GitHubie. Wyłączysz je w menu: „Sprawdzaj aktualizacje”.", en: "Its only network access is the update check on GitHub. Turn it off in the menu: “Check for updates”." },
        { pl: "Ustawienia, położenie widgetu i historia baterii są w `%APPDATA%\\WattWatch\\`.", en: "Settings, widget position and battery history live in `%APPDATA%\\WattWatch\\`." },
        { pl: "Kod jest otwarty na licencji MIT.", en: "The code is open source under the MIT license." }
      ],
      note: { pl: "WattWatch nie jest powiązany z wymienionymi producentami ani z Microsoft. Nazwy produktów należą do ich właścicieli.", en: "WattWatch is not affiliated with the brands listed or with Microsoft. Product names belong to their respective owners." }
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
    // Kolory i czcionki z trackera: zachód słońca nad Vice City (Anton + Barlow)
    theme: {
      "--bg": "#171014", "--surface": "#22181d", "--surface-2": "#2b1f25", "--line": "#3a2a31", "--deep": "#120c10",
      "--text": "#f7e9ef", "--muted": "#b9a3ac", "--body": "#e2cfd7",
      "--accent": "#ff5c92", "--accent-rgb": "255,92,146", "--accent-text": "#ff7aa8",
      "--btn": "#d92a64", "--btn-hover": "#e8417a", "--on-btn": "#fff",
      "--grad": "linear-gradient(90deg,#ff8a3d,#ff5c92)", "--radius": "18px", "--h1-ls": ".005em", "--h-ls": ".01em",
      "--font": "Barlow,system-ui,sans-serif", "--display": "Anton,Impact,sans-serif",
      fonts: "https://fonts.googleapis.com/css2?family=Anton&family=Barlow:wght@400;500;600;700&display=swap",
      css: "h1{font-weight:400;background:linear-gradient(100deg,#ffb36b,#ff8a3d 35%,#ff5c92);-webkit-background-clip:text;background-clip:text}"
        + ".group h3,.ideas h2,.stats b{font-weight:400}"
        + "header::after{content:'';position:absolute;z-index:-1;top:-140px;right:-120px;width:560px;height:560px;border-radius:50%;opacity:.45;"
        + "background:linear-gradient(#ffc56b,#ff8a3d 45%,#ff5c92);filter:drop-shadow(0 0 60px rgba(255,92,146,.6));"
        + "-webkit-mask-image:linear-gradient(#000 0 56%,transparent 56% 60%,#000 60% 67%,transparent 67% 72%,#000 72% 79%,transparent 79% 85%,#000 85% 90%,transparent 90%);"
        + "mask-image:linear-gradient(#000 0 56%,transparent 56% 60%,#000 60% 67%,transparent 67% 72%,#000 72% 79%,transparent 79% 85%,#000 85% 90%,transparent 90%)}"
        + ".stats b::after,.section-title h2::before{background:var(--grad)}"
    },
    page: {
      intro: [
        { pl: "GTA VI Tracker to notes gracza z Vice City w przeglądarce. Odhaczasz misje fabularne rozdział po rozdziale, widzisz, ile zostało do końca, i nie przegapisz rzeczy, które przepadają na zawsze.",
          en: "GTA VI Tracker is a player’s notebook from Vice City, right in your browser. Tick off story missions chapter by chapter, see how much is left, and don’t miss the things that are gone for good." },
        { pl: "W jednym miejscu masz też warunki najlepszego zakończenia, listę wszystkiego, czego gra wymaga do 100%, i bazę wiedzy z ponad 60 działami. Nie trzeba się logować ani niczego instalować.",
          en: "In one place you also get the conditions for the best ending, everything the game requires for 100%, and a knowledge base with more than 60 sections. No login and nothing to install." }
      ],
      stats: [
        { v: "186", l: { pl: "pozycji do odhaczenia", en: "items to tick off" } },
        { v: "60+", l: { pl: "działów bazy wiedzy", en: "knowledge base sections" } },
        { v: "PL / EN", l: { pl: "wspólny postęp", en: "shared progress" } },
        { v: "0", l: { pl: "kont i logowania", en: "accounts or logins" } }
      ],
      groups: [
        { title: { pl: "W trackerze", en: "In the tracker" }, items: [
          { t: { pl: "Moje postępy", en: "My progress" }, d: { pl: "Misje fabularne podzielone na rozdziały, z checkboxami i paskiem postępu.", en: "Story missions grouped by chapter, with checkboxes and progress bars." } },
          { t: { pl: "Najlepsze zakończenie", en: "Best ending" }, d: { pl: "Warunki do spełnienia przed końcem fabuły, np. 2 000 000 $ w Family Savings do końca rozdziału 5.", en: "What you need before the story ends, e.g. $2,000,000 in Family Savings by the end of chapter 5." } },
          { t: { pl: "Lista 100%", en: "Completion 100%" }, d: { pl: "Fabuła i zadania, eksploracja i aktywności oraz odkrycia, z minimalnymi liczbami.", en: "Story and jobs, exploration and activities, and discoveries, with the minimum counts." } },
          { t: { pl: "Przydatne strony", en: "Useful links" }, d: { pl: "Sprawdzone poradniki, także po polsku, i interaktywna mapa Leonidy.", en: "Hand-picked guides and an interactive map of Leonida." } }
        ] },
        { title: { pl: "Żeby niczego nie przegapić", en: "So you miss nothing" }, items: [
          { t: { pl: "Tylko to, co przepada", en: "Only missables" }, d: { pl: "Filtr pokazuje wyłącznie rzeczy, które można przegapić, i punkty bez powrotu.", en: "A filter that shows just the things you can miss and the points of no return." } },
          { t: { pl: "Notatki", en: "Notes" }, d: { pl: "Ołówek ✎ przy każdej pozycji otwiera pole na własną notatkę. Wyszukiwarka przeszukuje też notatki.", en: "The ✎ pencil on every row opens a box for your own note. Search looks through notes too." } },
          { t: { pl: "Baza wiedzy", en: "Knowledge base" }, d: { pl: "Ponad 60 działów w kafelkach: fryzjerzy, tatuaże, ubrania, znajdźki, sejfy, auta, pieniądze, mapa i więcej.", en: "60+ sections as tiles: barbers, tattoos, clothes, collectibles, safes, cars, money, the map and more." } }
        ] },
        { title: { pl: "Zapis i kopia postępu", en: "Saving and backup" }, items: [
          { t: { pl: "Zapis automatyczny", en: "Automatic saving" }, d: { pl: "Postęp zapisuje się sam w przeglądarce. Bez konta, logowania i serwera.", en: "Progress saves itself in your browser. No account, no login, no server." } },
          { t: { pl: "Kopia w pliku", en: "File backup" }, d: { pl: "Pobierz plik `.json` i wczytaj go później, np. przed czyszczeniem przeglądarki.", en: "Download a `.json` file and load it later, e.g. before clearing your browser." } },
          { t: { pl: "Kod QR i link", en: "QR code and link" }, d: { pl: "Zeskanuj kod telefonem albo otwórz link na innym urządzeniu, a tracker otworzy się z Twoim postępem.", en: "Scan the code with your phone or open the link on another device, and the tracker opens with your progress." } }
        ] },
        { title: { pl: "Na telefonie", en: "On your phone" }, items: [
          { t: { pl: "Jak aplikacja", en: "Like an app" }, d: { pl: "Po dodaniu do ekranu głównego uruchamia się na pełnym ekranie, z własną ikoną.", en: "Added to your home screen, it opens full screen with its own icon." } },
          { t: { pl: "Działa bez internetu", en: "Works offline" }, d: { pl: "Raz otwarty tracker działa też bez połączenia.", en: "Once opened, the tracker works without a connection too." } },
          { t: { pl: "Jasny i ciemny motyw", en: "Light and dark theme" }, d: { pl: "Dopasowuje się do ustawień systemu.", en: "Follows your system settings." } }
        ] }
      ],
      gallery: [
        { src: { pl: "img/gta6-tracker-pl.png", en: "img/gta6-tracker-en.png" }, wide: true,
          alt: { pl: "Strona główna GTA VI Tracker: ogólny postęp i lista rozdziałów", en: "GTA VI Tracker home screen: overall progress and the chapter list" },
          cap: { pl: "Ogólny postęp i rozdziały", en: "Overall progress and chapters" } },
        { src: { pl: "img/gta6-tracker/baza-pl.png", en: "img/gta6-tracker/baza-en.png" }, wide: true,
          alt: { pl: "Baza wiedzy GTA VI: działy w kafelkach z wyszukiwarką", en: "GTA VI knowledge base: sections as tiles with a search box" },
          cap: { pl: "Baza wiedzy: ponad 60 działów w kafelkach", en: "Knowledge base: 60+ sections as tiles" } }
      ],
      install: {
        title: { pl: "Jak zacząć", en: "Getting started" },
        steps: [
          { pl: "Kliknij **Otwórz** na górze strony. Tracker działa od razu w przeglądarce.", en: "Click **Open** at the top of the page. The tracker runs right in your browser." },
          { pl: "Język zmienisz przełącznikiem **PL / EN** w prawym górnym rogu. Postęp jest wspólny dla obu języków.", en: "Switch the language with **PL / EN** in the top-right corner. Progress is shared between both." },
          { pl: "Na telefonie wybierz **Dodaj do ekranu głównego** (Safari: przycisk Udostępnij, Chrome: menu ⋮).", en: "On your phone, choose **Add to Home Screen** (Safari: the Share button, Chrome: the ⋮ menu)." },
          { pl: "Co jakiś czas zrób **Kopię postępu** do pliku albo kodu QR, żeby nic nie przepadło.", en: "Now and then make a **Backup** to a file or a QR code, so nothing gets lost." }
        ]
      },
      privacy: [
        { pl: "Postęp i notatki zostają **tylko w Twojej przeglądarce**.", en: "Progress and notes stay **only in your browser**." },
        { pl: "Nie ma kont, logowania ani serwera, który by cokolwiek zbierał.", en: "There are no accounts, no login and no server collecting anything." }
      ],
      note: { pl: "Nieoficjalny projekt fanowski. Nie jest powiązany z Rockstar Games ani Take-Two Interactive.", en: "Unofficial fan project. Not affiliated with Rockstar Games or Take-Two Interactive." }
    }
  }
];
