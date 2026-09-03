// German strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("de", {
  // page
  page_title: "thingino · Live-Freigabe",
  header_title: "Live-Freigabe",

  // key row
  key_label: "Freigabeschlüssel",
  key_ph: "Schlüssel einfügen oder eingeben…",
  key_hint_enter: "Schlüssel eingeben, um zu verbinden",
  key_hint_short: "Schlüssel zu kurz (mindestens 8 Zeichen)",

  // controls
  stream_main: "Hauptstream",
  stream_sub: "Substream",
  btn_connect: "Verbinden",
  btn_disconnect: "Trennen",
  btn_unmute: "Ton an",
  btn_mute: "Stumm",
  btn_talk: "Sprechen",
  btn_stop_talk: "Sprechen beenden",
  btn_change_key: "Schlüssel ändern",

  // status badge
  st_ready: "Bereit",
  st_computing: "Schlüssel wird berechnet…",
  st_gathering: "ICE-Kandidaten werden gesammelt…",
  st_tracker_attempt: "Verbindung zum Tracker (Versuch {n}/3)…",
  st_tracker_failed: "Verbindung zum Tracker fehlgeschlagen",
  st_waiting: "Warten auf die Kamera…",
  st_connecting: "Verbinden…",
  st_tracker_gone: "Tracker getrennt",
  st_disconnected: "Getrennt",
  st_mic_error: "Mikrofon: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "startet",
  ice_checking: "prüft",
  ice_connected: "verbunden",
  ice_completed: "verbunden",
  ice_failed: "Verbindung fehlgeschlagen",
  ice_disconnected: "Verbindung verloren",
  ice_closed: "geschlossen",

  // settings
  gear_title: "Einstellungen",
  settings_title: "Einstellungen",
  settings_lang: "Sprache",
  btn_close: "Schließen",
  setting_help_label: "Hilfehinweise anzeigen: fahre über ein beliebiges Element für einen Tipp.",

  // about dialog
  about_title: "Über",
  about_what: "Die Live-Freigabe zeigt eine thingino-Kamera in dem Moment, in dem sie aufnimmt, direkt von der Kamera in diesen Browser. Das Video läuft per WebRTC von Gerät zu Gerät, kein Server dazwischen hält Ihren Stream.",
  about_key: "Der Freigabeschlüssel ist das, woran die beiden einander über öffentliche WebTorrent-Tracker finden. Er reist im Fragment des Links, dem Teil hinter dem <code>#</code>, den Browser nie an einen Webserver senden: wer diese Seite ausliefert, erfährt Ihren Schlüssel nie.",
  about_project: "thingino ist freie, quelloffene Firmware für Ingenic-basierte IP-Kameras, gemacht von einer Gemeinschaft Freiwilliger.",
  about_hints: "Hinweise beim Überfahren jedes Elements lassen sich in den Einstellungen einschalten.",
  about_links: "Projekt-Links",
  about_site: "thingino-Projektseite",
  about_wiki: "Dokumentation und Kamera-Wiki",
  about_firmware: "Quellcode der thingino-Firmware",
  about_telegram: "Telegram-Gruppe",
  about_discord: "Discord-Server",
  about_source: "Quellcode dieses Betrachters",
  about_version: "Betrachter-Version",

  // help balloons
  help_about: "Was die Live-Freigabe ist, wie der Schlüssel reist und wo das Projekt zu Hause ist.",
  help_settings: "Einstellungen: Sprache der Oberfläche und Hilfehinweise.",
  help_lang: "Wechsle die Sprache der Oberfläche (automatisch aus deinem Browser erkannt).",
  help_status: "Was die Verbindung gerade tut: die Kamera finden, aushandeln oder übertragen.",
  help_key: "Der Freigabeschlüssel der Kamera. Er reist nur in der Adresse dieser Seite, hinter dem #, kein Webserver bekommt ihn zu sehen.",
  help_stream: "Welchen der beiden Encoder der Kamera abrufen: der Hauptstream in voller Auflösung, der Substream kleiner und sparsamer.",
  help_connect: "Sich bei den Trackern melden und auf die Antwort der Kamera warten. Das Verbinden kann ein paar Sekunden dauern.",
  help_mute: "Der Ton beginnt stumm, weil Browser Videos mit Ton nicht von selbst abspielen.",
  help_talk: "Sprechen Sie über den Lautsprecher der Kamera, mit Ihrem Mikrofon. Der Browser fragt nach Erlaubnis.",
  help_change_key: "Diesen Schlüssel vergessen und einen anderen eingeben, um eine andere Kamera zu sehen.",
});
