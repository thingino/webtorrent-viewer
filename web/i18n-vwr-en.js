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
  setting_help_label: "Show help hints: hover any control for a tip.",

  // about dialog
  about_title: "About",
  about_what: "Live Share watches a thingino camera as it happens, straight from the camera to this browser. The video travels peer-to-peer over WebRTC, so no server sits in the middle holding your stream.",
  about_key: "The share key is what lets the two find each other through public WebTorrent trackers. It rides in the link's fragment, the part after the <code>#</code>, which browsers never send to a web server: whoever hosts this page never learns your key.",
  about_project: "thingino is free, open-source firmware for Ingenic-based IP cameras, built by a community of volunteers.",
  about_hints: "Hover hints for every control can be switched on in Settings.",
  about_links: "Project links",
  about_site: "thingino project site",
  about_wiki: "Documentation and camera wiki",
  about_firmware: "thingino firmware source",
  about_telegram: "Telegram group",
  about_discord: "Discord server",
  about_source: "This viewer's source",
  about_version: "Viewer version",

  // help balloons
  help_about: "What Live Share is, how the key travels, and where the project lives.",
  help_settings: "Settings: interface language and help hints.",
  help_lang: "Switch the interface language (auto-detected from your browser).",
  help_status: "What the connection is doing right now: finding the camera, negotiating, or streaming.",
  help_key: "The camera's share key. It only ever travels in this page's address, after the #, so no web server sees it.",
  help_stream: "Which of the camera's two encoders to pull: the main stream is full resolution, the sub stream is smaller and lighter.",
  help_connect: "Announce on the trackers and wait for the camera to answer. Connecting can take a few seconds.",
  help_mute: "Sound starts off, because browsers refuse to autoplay video that has audio.",
  help_talk: "Talk back through the camera's speaker using your microphone. Your browser will ask for permission.",
  help_change_key: "Forget this key and enter another, to watch a different camera.",
});
