// Spanish strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("es", {
  // page
  page_title: "thingino · Emisión en directo",
  header_title: "Emisión en directo",

  // key row
  key_label: "Clave de acceso",
  key_ph: "Pega o escribe la clave…",
  key_hint_enter: "Introduce una clave para conectar",
  key_hint_short: "Clave demasiado corta (mínimo 8 caracteres)",

  // controls
  stream_main: "Flujo principal",
  stream_sub: "Flujo secundario",
  btn_connect: "Conectar",
  btn_disconnect: "Desconectar",
  btn_unmute: "Activar sonido",
  btn_mute: "Silenciar",
  btn_talk: "Hablar",
  btn_stop_talk: "Dejar de hablar",
  btn_change_key: "Cambiar clave",

  // status badge
  st_ready: "Listo",
  st_computing: "Calculando la clave…",
  st_gathering: "Reuniendo candidatos ICE…",
  st_tracker_attempt: "Conectando con el rastreador (intento {n}/3)…",
  st_tracker_failed: "No se pudo conectar con el rastreador",
  st_waiting: "Esperando a la cámara…",
  st_connecting: "Conectando…",
  st_tracker_gone: "Rastreador desconectado",
  st_disconnected: "Desconectado",
  st_mic_error: "Micrófono: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "iniciando",
  ice_checking: "comprobando",
  ice_connected: "conectado",
  ice_completed: "conectado",
  ice_failed: "fallo de conexión",
  ice_disconnected: "conexión perdida",
  ice_closed: "cerrado",

  // settings
  gear_title: "Ajustes",
  settings_title: "Ajustes",
  settings_lang: "Idioma",
  btn_close: "Cerrar",
  setting_help_label: "Muestra sugerencias de ayuda: pasa el cursor sobre cualquier control para ver un consejo.",

  // about dialog
  about_title: "Acerca de",
  about_what: "Emisión en directo muestra una cámara thingino en tiempo real, directamente de la cámara a este navegador. El vídeo viaja de igual a igual por WebRTC, así que ningún servidor intermedio retiene tu emisión.",
  about_key: "La clave de acceso es lo que permite que ambos se encuentren a través de rastreadores públicos de WebTorrent. Viaja en el fragmento del enlace, la parte tras el <code>#</code>, que los navegadores nunca envían a un servidor web: quien aloje esta página jamás conocerá tu clave.",
  about_project: "thingino es firmware libre y de código abierto para cámaras IP basadas en Ingenic, hecho por una comunidad de voluntarios.",
  about_hints: "Las sugerencias al pasar el cursor por cada control se activan en Ajustes.",
  about_links: "Enlaces del proyecto",
  about_site: "Sitio del proyecto thingino",
  about_wiki: "Documentación y wiki de cámaras",
  about_firmware: "Código fuente del firmware thingino",
  about_telegram: "Grupo de Telegram",
  about_discord: "Servidor de Discord",
  about_source: "Código de este visor",
  about_version: "Versión del visor",

  // help balloons
  help_about: "Qué es la emisión en directo, cómo viaja la clave y dónde vive el proyecto.",
  help_settings: "Ajustes: idioma de la interfaz y sugerencias de ayuda.",
  help_lang: "Cambia el idioma de la interfaz (detectado automáticamente de tu navegador).",
  help_status: "Qué está haciendo la conexión ahora mismo: buscar la cámara, negociar o emitir.",
  help_key: "La clave de acceso de la cámara. Solo viaja en la dirección de esta página, tras el #, así que ningún servidor web la ve.",
  help_stream: "Cuál de los dos codificadores de la cámara usar: el flujo principal es a resolución completa, el secundario es más pequeño y ligero.",
  help_connect: "Anunciarse en los rastreadores y esperar a que la cámara responda. Conectar puede tardar unos segundos.",
  help_mute: "El sonido empieza apagado, porque los navegadores no reproducen solos un vídeo con audio.",
  help_talk: "Habla por el altavoz de la cámara con tu micrófono. El navegador te pedirá permiso.",
  help_change_key: "Olvidar esta clave e introducir otra, para ver una cámara distinta.",
});
