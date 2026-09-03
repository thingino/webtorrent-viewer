// Portuguese strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("pt", {
  // page
  page_title: "thingino · Partilha ao vivo",
  header_title: "Partilha ao vivo",

  // key row
  key_label: "Chave de partilha",
  key_ph: "Cole ou escreva a chave…",
  key_hint_enter: "Introduza uma chave para ligar",
  key_hint_short: "Chave demasiado curta (mínimo 8 caracteres)",

  // controls
  stream_main: "Fluxo principal",
  stream_sub: "Fluxo secundário",
  btn_connect: "Ligar",
  btn_disconnect: "Desligar",
  btn_unmute: "Ativar som",
  btn_mute: "Silenciar",
  btn_talk: "Falar",
  btn_stop_talk: "Parar de falar",
  btn_change_key: "Mudar chave",

  // status badge
  st_ready: "Pronto",
  st_computing: "A calcular a chave…",
  st_gathering: "A reunir candidatos ICE…",
  st_tracker_attempt: "A ligar ao rastreador (tentativa {n}/3)…",
  st_tracker_failed: "Não foi possível ligar ao rastreador",
  st_waiting: "À espera da câmera…",
  st_connecting: "A ligar…",
  st_tracker_gone: "Rastreador desligado",
  st_disconnected: "Desligado",
  st_mic_error: "Microfone: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "a iniciar",
  ice_checking: "a verificar",
  ice_connected: "ligado",
  ice_completed: "ligado",
  ice_failed: "falha na ligação",
  ice_disconnected: "ligação perdida",
  ice_closed: "fechado",

  // settings
  gear_title: "Configurações",
  settings_title: "Configurações",
  settings_lang: "Idioma",
  btn_close: "Fechar",
  setting_help_label: "Mostra as dicas de ajuda: passe o cursor sobre qualquer controle para ver uma dica.",

  // about dialog
  about_title: "Sobre",
  about_what: "A partilha ao vivo mostra uma câmera thingino no momento, diretamente da câmera para este navegador. O vídeo viaja de par para par por WebRTC, por isso nenhum servidor no meio guarda a sua transmissão.",
  about_key: "A chave de partilha é o que permite que os dois se encontrem através de rastreadores públicos WebTorrent. Viaja no fragmento da ligação, a parte depois do <code>#</code>, que os navegadores nunca enviam a um servidor web: quem aloja esta página nunca fica a saber a sua chave.",
  about_project: "O thingino é um firmware livre e de código aberto para câmeras IP baseadas em Ingenic, feito por uma comunidade de voluntários.",
  about_hints: "As dicas ao passar o cursor por cada controle podem ser ativadas em Configurações.",
  about_links: "Links do projeto",
  about_site: "Site do projeto thingino",
  about_wiki: "Documentação e wiki das câmeras",
  about_firmware: "Código-fonte do firmware thingino",
  about_telegram: "Grupo do Telegram",
  about_discord: "Servidor do Discord",
  about_source: "Código deste visualizador",
  about_version: "Versão do visualizador",

  // help balloons
  help_about: "O que é a partilha ao vivo, como viaja a chave e onde vive o projeto.",
  help_settings: "Configurações: idioma da interface e dicas de ajuda.",
  help_lang: "Troca o idioma da interface (detectado automaticamente do seu navegador).",
  help_status: "O que a ligação está a fazer agora: encontrar a câmera, negociar ou transmitir.",
  help_key: "A chave de partilha da câmera. Só viaja no endereço desta página, depois do #, por isso nenhum servidor web a vê.",
  help_stream: "Qual dos dois codificadores da câmera usar: o fluxo principal em resolução total, o secundário mais pequeno e leve.",
  help_connect: "Anunciar-se nos rastreadores e esperar que a câmera responda. Ligar pode demorar alguns segundos.",
  help_mute: "O som começa desligado, porque os navegadores não reproduzem sozinhos vídeo com áudio.",
  help_talk: "Fale pelo altifalante da câmera com o seu microfone. O navegador vai pedir permissão.",
  help_change_key: "Esquecer esta chave e introduzir outra, para ver uma câmera diferente.",
});
