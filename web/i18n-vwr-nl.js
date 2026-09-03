// Dutch strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("nl", {
  // page
  page_title: "thingino · Live delen",
  header_title: "Live delen",

  // key row
  key_label: "Deelsleutel",
  key_ph: "Plak of typ de sleutel…",
  key_hint_enter: "Voer een sleutel in om te verbinden",
  key_hint_short: "Sleutel te kort (minimaal 8 tekens)",

  // controls
  stream_main: "Hoofdstream",
  stream_sub: "Substream",
  btn_connect: "Verbinden",
  btn_disconnect: "Verbreken",
  btn_unmute: "Geluid aan",
  btn_mute: "Dempen",
  btn_talk: "Spreken",
  btn_stop_talk: "Stop met spreken",
  btn_change_key: "Sleutel wijzigen",

  // status badge
  st_ready: "Klaar",
  st_computing: "Sleutel berekenen…",
  st_gathering: "ICE-kandidaten verzamelen…",
  st_tracker_attempt: "Verbinden met tracker (poging {n}/3)…",
  st_tracker_failed: "Verbinden met tracker mislukt",
  st_waiting: "Wachten op de camera…",
  st_connecting: "Verbinden…",
  st_tracker_gone: "Tracker verbroken",
  st_disconnected: "Verbroken",
  st_mic_error: "Microfoon: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "starten",
  ice_checking: "controleren",
  ice_connected: "verbonden",
  ice_completed: "verbonden",
  ice_failed: "verbinding mislukt",
  ice_disconnected: "verbinding verloren",
  ice_closed: "gesloten",

  // settings
  gear_title: "Instellingen",
  settings_title: "Instellingen",
  settings_lang: "Taal",
  btn_close: "Sluiten",
  setting_help_label: "Hulptips tonen: beweeg over een element voor een tip.",

  // about dialog
  about_title: "Over",
  about_what: "Live delen laat een thingino-camera zien terwijl het gebeurt, rechtstreeks van de camera naar deze browser. De video gaat peer-to-peer over WebRTC, dus geen server ertussen houdt je stream vast.",
  about_key: "De deelsleutel is waarmee de twee elkaar vinden via openbare WebTorrent-trackers. Hij reist in het fragment van de link, het deel na de <code>#</code>, dat browsers nooit naar een webserver sturen: wie deze pagina host, komt je sleutel nooit te weten.",
  about_project: "thingino is vrije, opensource firmware voor IP-camera's op Ingenic-chips, gemaakt door een gemeenschap van vrijwilligers.",
  about_hints: "Hints bij het zweven over elk element zet je aan in Instellingen.",
  about_links: "Projectlinks",
  about_site: "thingino-projectsite",
  about_wiki: "Documentatie en camerawiki",
  about_firmware: "Broncode van de thingino-firmware",
  about_telegram: "Telegram-groep",
  about_discord: "Discord-server",
  about_source: "Broncode van deze viewer",
  about_version: "Viewerversie",

  // help balloons
  help_about: "Wat live delen is, hoe de sleutel reist en waar het project woont.",
  help_settings: "Instellingen: taal van de interface en hulptips.",
  help_lang: "Wijzig de taal van de interface (automatisch gedetecteerd uit je browser).",
  help_status: "Wat de verbinding nu doet: de camera zoeken, onderhandelen of streamen.",
  help_key: "De deelsleutel van de camera. Hij reist alleen in het adres van deze pagina, na de #, dus geen enkele webserver ziet hem.",
  help_stream: "Welke van de twee encoders van de camera je ophaalt: de hoofdstream is volledige resolutie, de substream is kleiner en lichter.",
  help_connect: "Meld je aan bij de trackers en wacht tot de camera antwoordt. Verbinden kan een paar seconden duren.",
  help_mute: "Het geluid begint uit, omdat browsers video met geluid niet vanzelf afspelen.",
  help_talk: "Praat terug via de luidspreker van de camera, met je microfoon. De browser vraagt om toestemming.",
  help_change_key: "Deze sleutel vergeten en een andere invoeren, om een andere camera te bekijken.",
});
