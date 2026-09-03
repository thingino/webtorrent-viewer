// Italian strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("it", {
  // page
  page_title: "thingino · Condivisione live",
  header_title: "Condivisione live",

  // key row
  key_label: "Chiave di condivisione",
  key_ph: "Incolla o digita la chiave…",
  key_hint_enter: "Inserisci una chiave per connetterti",
  key_hint_short: "Chiave troppo corta (minimo 8 caratteri)",

  // controls
  stream_main: "Flusso principale",
  stream_sub: "Flusso secondario",
  btn_connect: "Connetti",
  btn_disconnect: "Disconnetti",
  btn_unmute: "Attiva audio",
  btn_mute: "Disattiva audio",
  btn_talk: "Parla",
  btn_stop_talk: "Smetti di parlare",
  btn_change_key: "Cambia chiave",

  // status badge
  st_ready: "Pronto",
  st_computing: "Calcolo della chiave…",
  st_gathering: "Raccolta dei candidati ICE…",
  st_tracker_attempt: "Connessione al tracker (tentativo {n}/3)…",
  st_tracker_failed: "Connessione al tracker non riuscita",
  st_waiting: "In attesa della telecamera…",
  st_connecting: "Connessione…",
  st_tracker_gone: "Tracker disconnesso",
  st_disconnected: "Disconnesso",
  st_mic_error: "Microfono: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "avvio",
  ice_checking: "verifica",
  ice_connected: "connesso",
  ice_completed: "connesso",
  ice_failed: "connessione non riuscita",
  ice_disconnected: "connessione persa",
  ice_closed: "chiuso",

  // settings
  gear_title: "Impostazioni",
  settings_title: "Impostazioni",
  settings_lang: "Lingua",
  btn_close: "Chiudi",
  setting_help_label: "Mostra i suggerimenti di aiuto: passa il cursore su qualsiasi controllo per un consiglio.",

  // about dialog
  about_title: "Informazioni",
  about_what: "La condivisione live mostra una telecamera thingino mentre riprende, direttamente dalla telecamera a questo browser. Il video viaggia da pari a pari via WebRTC, quindi nessun server nel mezzo trattiene il tuo flusso.",
  about_key: "La chiave di condivisione è ciò che permette ai due di trovarsi tramite i tracker pubblici WebTorrent. Viaggia nel frammento del link, la parte dopo il <code>#</code>, che i browser non inviano mai a un server web: chi ospita questa pagina non conoscerà mai la tua chiave.",
  about_project: "thingino è un firmware libero e open source per telecamere IP basate su Ingenic, realizzato da una comunità di volontari.",
  about_hints: "I suggerimenti al passaggio del mouse su ogni controllo si attivano nelle Impostazioni.",
  about_links: "Link del progetto",
  about_site: "Sito del progetto thingino",
  about_wiki: "Documentazione e wiki delle telecamere",
  about_firmware: "Sorgenti del firmware thingino",
  about_telegram: "Gruppo Telegram",
  about_discord: "Server Discord",
  about_source: "Codice di questo visualizzatore",
  about_version: "Versione del visualizzatore",

  // help balloons
  help_about: "Cos'è la condivisione live, come viaggia la chiave e dove vive il progetto.",
  help_settings: "Impostazioni: lingua dell'interfaccia e suggerimenti di aiuto.",
  help_lang: "Cambia la lingua dell'interfaccia (rilevata automaticamente dal tuo browser).",
  help_status: "Cosa sta facendo la connessione in questo momento: trovare la telecamera, negoziare o trasmettere.",
  help_key: "La chiave di condivisione della telecamera. Viaggia solo nell'indirizzo di questa pagina, dopo il #, quindi nessun server web la vede.",
  help_stream: "Quale dei due encoder della telecamera usare: il flusso principale è a piena risoluzione, quello secondario è più piccolo e leggero.",
  help_connect: "Annunciarsi ai tracker e attendere la risposta della telecamera. La connessione può richiedere qualche secondo.",
  help_mute: "L'audio parte spento, perché i browser non riproducono da soli un video con audio.",
  help_talk: "Parla dall'altoparlante della telecamera con il tuo microfono. Il browser chiederà il permesso.",
  help_change_key: "Dimentica questa chiave e inseriscine un'altra, per guardare un'altra telecamera.",
});
