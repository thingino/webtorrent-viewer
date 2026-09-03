// French strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("fr", {
  // page
  page_title: "thingino · Partage en direct",
  header_title: "Partage en direct",

  // key row
  key_label: "Clé de partage",
  key_ph: "Collez ou saisissez la clé…",
  key_hint_enter: "Saisissez une clé pour vous connecter",
  key_hint_short: "Clé trop courte (8 caractères minimum)",

  // controls
  stream_main: "Flux principal",
  stream_sub: "Flux secondaire",
  btn_connect: "Connecter",
  btn_disconnect: "Déconnecter",
  btn_unmute: "Activer le son",
  btn_mute: "Couper le son",
  btn_talk: "Parler",
  btn_stop_talk: "Arrêter de parler",
  btn_change_key: "Changer de clé",

  // status badge
  st_ready: "Prêt",
  st_computing: "Calcul de la clé…",
  st_gathering: "Collecte des candidats ICE…",
  st_tracker_attempt: "Connexion au tracker (tentative {n}/3)…",
  st_tracker_failed: "Échec de la connexion au tracker",
  st_waiting: "En attente de la caméra…",
  st_connecting: "Connexion…",
  st_tracker_gone: "Tracker déconnecté",
  st_disconnected: "Déconnecté",
  st_mic_error: "Micro : {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "démarrage",
  ice_checking: "vérification",
  ice_connected: "connecté",
  ice_completed: "connecté",
  ice_failed: "échec de la connexion",
  ice_disconnected: "connexion perdue",
  ice_closed: "fermé",

  // settings
  gear_title: "Paramètres",
  settings_title: "Paramètres",
  settings_lang: "Langue",
  btn_close: "Fermer",
  setting_help_label: "Affichez les astuces d'aide : survolez n'importe quel contrôle pour un conseil.",

  // about dialog
  about_title: "À propos",
  about_what: "Partage en direct montre une caméra thingino en temps réel, directement de la caméra à ce navigateur. La vidéo circule de pair à pair via WebRTC : aucun serveur intermédiaire ne détient votre flux.",
  about_key: "La clé de partage est ce qui permet aux deux de se trouver via les trackers WebTorrent publics. Elle voyage dans le fragment du lien, la partie après le <code>#</code>, que les navigateurs n'envoient jamais à un serveur web : celui qui héberge cette page n'apprendra jamais votre clé.",
  about_project: "thingino est un firmware libre et open source pour les caméras IP à base d'Ingenic, réalisé par une communauté de bénévoles.",
  about_hints: "Les astuces au survol de chaque contrôle s'activent dans les Paramètres.",
  about_links: "Liens du projet",
  about_site: "Site du projet thingino",
  about_wiki: "Documentation et wiki des caméras",
  about_firmware: "Sources du firmware thingino",
  about_telegram: "Groupe Telegram",
  about_discord: "Serveur Discord",
  about_source: "Sources de cette visionneuse",
  about_version: "Version de la visionneuse",

  // help balloons
  help_about: "Ce qu'est le partage en direct, comment circule la clé et où vit le projet.",
  help_settings: "Paramètres : langue de l'interface et astuces d'aide.",
  help_lang: "Changez la langue de l'interface (détectée automatiquement depuis votre navigateur).",
  help_status: "Ce que fait la connexion en ce moment : trouver la caméra, négocier ou diffuser.",
  help_key: "La clé de partage de la caméra. Elle ne circule que dans l'adresse de cette page, après le #, donc aucun serveur web ne la voit.",
  help_stream: "Lequel des deux encodeurs de la caméra utiliser : le flux principal est en pleine résolution, le flux secondaire est plus petit et plus léger.",
  help_connect: "S'annoncer auprès des trackers et attendre la réponse de la caméra. La connexion peut prendre quelques secondes.",
  help_mute: "Le son démarre coupé, car les navigateurs refusent de lancer seuls une vidéo sonore.",
  help_talk: "Parlez dans le haut-parleur de la caméra avec votre micro. Le navigateur demandera l'autorisation.",
  help_change_key: "Oublier cette clé et en saisir une autre, pour regarder une autre caméra.",
});
