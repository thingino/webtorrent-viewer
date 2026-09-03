// Polish strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("pl", {
  // page
  page_title: "thingino · Udostępnianie na żywo",
  header_title: "Udostępnianie na żywo",

  // key row
  key_label: "Klucz udostępniania",
  key_ph: "Wklej lub wpisz klucz…",
  key_hint_enter: "Podaj klucz, aby się połączyć",
  key_hint_short: "Klucz za krótki (minimum 8 znaków)",

  // controls
  stream_main: "Strumień główny",
  stream_sub: "Strumień pomocniczy",
  btn_connect: "Połącz",
  btn_disconnect: "Rozłącz",
  btn_unmute: "Włącz dźwięk",
  btn_mute: "Wycisz",
  btn_talk: "Mów",
  btn_stop_talk: "Przestań mówić",
  btn_change_key: "Zmień klucz",

  // status badge
  st_ready: "Gotowe",
  st_computing: "Obliczanie klucza…",
  st_gathering: "Zbieranie kandydatów ICE…",
  st_tracker_attempt: "Łączenie z trackerem (próba {n}/3)…",
  st_tracker_failed: "Nie udało się połączyć z trackerem",
  st_waiting: "Oczekiwanie na kamerę…",
  st_connecting: "Łączenie…",
  st_tracker_gone: "Tracker rozłączony",
  st_disconnected: "Rozłączono",
  st_mic_error: "Mikrofon: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "uruchamianie",
  ice_checking: "sprawdzanie",
  ice_connected: "połączono",
  ice_completed: "połączono",
  ice_failed: "połączenie nieudane",
  ice_disconnected: "utracono połączenie",
  ice_closed: "zamknięto",

  // settings
  gear_title: "Ustawienia",
  settings_title: "Ustawienia",
  settings_lang: "Język",
  btn_close: "Zamknij",
  setting_help_label: "Pokaż podpowiedzi: najedź na dowolny element, aby zobaczyć wskazówkę.",

  // about dialog
  about_title: "O programie",
  about_what: "Udostępnianie na żywo pokazuje kamerę thingino w czasie rzeczywistym, prosto z kamery do tej przeglądarki. Obraz płynie bezpośrednio między urządzeniami przez WebRTC, więc żaden serwer pośredniczący nie przechowuje twojego strumienia.",
  about_key: "Klucz udostępniania pozwala obu stronom odnaleźć się przez publiczne trackery WebTorrent. Podróżuje we fragmencie odnośnika, części po znaku <code>#</code>, której przeglądarki nigdy nie wysyłają na serwer: ten, kto hostuje tę stronę, nigdy nie pozna twojego klucza.",
  about_project: "thingino to wolne oprogramowanie o otwartym kodzie dla kamer IP opartych na układach Ingenic, tworzone przez społeczność wolontariuszy.",
  about_hints: "Podpowiedzi po najechaniu na dowolny element można włączyć w Ustawieniach.",
  about_links: "Linki projektu",
  about_site: "Strona projektu thingino",
  about_wiki: "Dokumentacja i wiki kamer",
  about_firmware: "Źródła firmware'u thingino",
  about_telegram: "Grupa na Telegramie",
  about_discord: "Serwer Discord",
  about_source: "Kod tej przeglądarki",
  about_version: "Wersja przeglądarki",

  // help balloons
  help_about: "Czym jest udostępnianie na żywo, jak podróżuje klucz i gdzie mieszka projekt.",
  help_settings: "Ustawienia: język interfejsu i podpowiedzi.",
  help_lang: "Zmień język interfejsu (wykrywany automatycznie z przeglądarki).",
  help_status: "Co robi teraz połączenie: szuka kamery, negocjuje albo przesyła obraz.",
  help_key: "Klucz udostępniania kamery. Podróżuje wyłącznie w adresie tej strony, po znaku #, więc żaden serwer go nie widzi.",
  help_stream: "Którego z dwóch koderów kamery użyć: strumień główny w pełnej rozdzielczości, pomocniczy mniejszy i lżejszy.",
  help_connect: "Ogłoś się na trackerach i poczekaj na odpowiedź kamery. Łączenie może potrwać kilka sekund.",
  help_mute: "Dźwięk startuje wyciszony, bo przeglądarki nie odtwarzają same filmów z dźwiękiem.",
  help_talk: "Mów przez głośnik kamery, używając swojego mikrofonu. Przeglądarka poprosi o pozwolenie.",
  help_change_key: "Zapomnij ten klucz i podaj inny, aby obejrzeć inną kamerę.",
});
