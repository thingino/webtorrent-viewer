// English strings for the Live Share viewer: the source of truth the
// other i18n-vwr-<lang>.js files mirror. Keep keys in this order.
I18N.add("en", {
  // page
  page_title: "thingino · Live Share",
  header_title: "Live Share",

  // key row
  key_label: "Share key",
  key_ph: "Paste or type share key…",
  key_hint_enter: "Enter a key to connect",
  key_hint_short: "Key too short (min 8 characters)",

  // controls
  stream_main: "Main stream",
  stream_sub: "Sub stream",
  btn_connect: "Connect",
  btn_disconnect: "Disconnect",
  btn_unmute: "Unmute",
  btn_mute: "Mute",
  btn_talk: "Talk",
  btn_stop_talk: "Stop Talk",
  btn_change_key: "Change Key",

  // status badge
  st_ready: "Ready",
  st_computing: "Computing share key…",
  st_gathering: "Gathering ICE candidates…",
  st_tracker_attempt: "Connecting to tracker (attempt {n}/3)…",
  st_tracker_failed: "Failed to connect to tracker",
  st_waiting: "Waiting for camera…",
  st_connecting: "Connecting…",
  st_tracker_gone: "Tracker disconnected",
  st_disconnected: "Disconnected",
  st_mic_error: "Mic: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "starting",
  ice_checking: "checking",
  ice_connected: "connected",
  ice_completed: "connected",
  ice_failed: "connection failed",
  ice_disconnected: "connection lost",
  ice_closed: "closed",

  // settings
  gear_title: "Settings",
  settings_title: "Settings",
  settings_lang: "Language",
  btn_close: "Close",

  // about dialog
  about_title: "About",
  about_what: "Live Share watches a thingino camera as it happens, straight from the camera to this browser. The video travels peer-to-peer over WebRTC, so no server sits in the middle holding your stream.",
  about_key: "The share key is what lets the two find each other through public WebTorrent trackers. It rides in the link's fragment, the part after the <code>#</code>, which browsers never send to a web server: whoever hosts this page never learns your key.",
  about_project: "thingino is free, open-source firmware for Ingenic-based IP cameras, built by a community of volunteers.",
  about_links: "Project links",
  about_site: "thingino project site",
  about_wiki: "Documentation and camera wiki",
  about_firmware: "thingino firmware source",
  about_telegram: "Telegram group",
  about_discord: "Discord server",
  about_source: "This viewer's source",
  about_version: "Viewer version",
});
