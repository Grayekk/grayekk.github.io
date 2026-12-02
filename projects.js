/*
  LISTA PROJEKTÓW
  ---------------
  Żeby dodać nowy projekt, skopiuj jeden blok { ... } poniżej, wklej go na końcu listy
  (pamiętaj o przecinku między blokami) i podmień teksty. Strona sama zrobi z niego kartę.

  name      – nazwa projektu
  kind      – krótko, czym jest (np. „Wtyczka do przeglądarki”)
  icon      – adres obrazka/ikony (może być pusty "", wtedy pojawi się pierwsza litera nazwy)
  summary   – jedno–dwa zdania opisu
  features  – kilka najważniejszych funkcji (najlepiej 3–4)
  tags      – krótkie etykiety: platformy, wymagania itp.
  repo      – link do repozytorium na GitHubie
  download  – link do pobrania (możesz usunąć tę linijkę, jeśli nie ma)
*/
window.PROJECTS = [
  {
    name: "TubeControl",
    kind: "Wtyczka do przeglądarki",
    icon: "https://raw.githubusercontent.com/Grayekk/tubecontrol/main/icons/icon128.png",
    summary: "Pełna kontrola nad YouTube w jednej lekkiej wtyczce. Ustawiasz raz, a każdy film zachowuje się tak, jak chcesz.",
    features: [
      "Domyślna prędkość i jakość, także osobno dla wybranych kanałów",
      "Blokada autostartu, tryb kinowy i miniodtwarzacz w rogu ekranu",
      "Łapki w dół, czarna lista kanałów i słów w tytułach",
      "Własne kolory całego YouTube’a i ukrywanie zbędnych elementów"
    ],
    tags: ["Brave", "Chrome", "Edge", "9 języków"],
    repo: "https://github.com/Grayekk/tubecontrol",
    download: "https://github.com/Grayekk/tubecontrol/releases/latest"
  },
  {
    name: "WattWatch",
    kind: "Aplikacja na Windows",
    icon: "https://raw.githubusercontent.com/Grayekk/wattwatch/main/docs/icon.png",
    summary: "Poziom baterii myszy, klawiatury, słuchawek i pada widoczny obok zegara w Windows oraz w małym widgecie na pulpicie.",
    features: [
      "Logitech, Razer, HyperX, MCHOSE, pady Xbox i urządzenia Bluetooth",
      "Urządzenia wykrywają się same, bez G HUB, Synapse i innych programów",
      "Szacowany czas pracy i powiadomienia o niskiej baterii",
      "Lekka: około 15 MB pamięci, instalacja jedną komendą"
    ],
    tags: ["Windows 10", "Windows 11", "MIT"],
    repo: "https://github.com/Grayekk/wattwatch",
    download: "https://github.com/Grayekk/wattwatch/releases/latest"
  }
];
