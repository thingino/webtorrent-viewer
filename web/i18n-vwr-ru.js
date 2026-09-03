// Russian strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("ru", {
  // page
  page_title: "thingino · Трансляция вживую",
  header_title: "Трансляция вживую",

  // key row
  key_label: "Ключ доступа",
  key_ph: "Вставьте или введите ключ…",
  key_hint_enter: "Введите ключ, чтобы подключиться",
  key_hint_short: "Ключ слишком короткий (минимум 8 символов)",

  // controls
  stream_main: "Основной поток",
  stream_sub: "Дополнительный поток",
  btn_connect: "Подключиться",
  btn_disconnect: "Отключиться",
  btn_unmute: "Включить звук",
  btn_mute: "Выключить звук",
  btn_talk: "Говорить",
  btn_stop_talk: "Перестать говорить",
  btn_change_key: "Сменить ключ",

  // status badge
  st_ready: "Готово",
  st_computing: "Вычисление ключа…",
  st_gathering: "Сбор кандидатов ICE…",
  st_tracker_attempt: "Подключение к трекеру (попытка {n}/3)…",
  st_tracker_failed: "Не удалось подключиться к трекеру",
  st_waiting: "Ожидание камеры…",
  st_connecting: "Подключение…",
  st_tracker_gone: "Трекер отключён",
  st_disconnected: "Отключено",
  st_mic_error: "Микрофон: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "запуск",
  ice_checking: "проверка",
  ice_connected: "подключено",
  ice_completed: "подключено",
  ice_failed: "сбой подключения",
  ice_disconnected: "связь потеряна",
  ice_closed: "закрыто",

  // settings
  gear_title: "Настройки",
  settings_title: "Настройки",
  settings_lang: "Язык",
  btn_close: "Закрыть",

  // about dialog
  about_title: "О сервисе",
  about_what: "Трансляция вживую показывает камеру thingino в реальном времени, прямо с камеры в этот браузер. Видео идёт напрямую между устройствами по WebRTC, поэтому никакой сервер посередине не держит ваш поток.",
  about_key: "Ключ доступа — это то, по чему двое находят друг друга через публичные трекеры WebTorrent. Он путешествует во фрагменте ссылки, части после <code>#</code>, которую браузеры никогда не отправляют на веб-сервер: тот, кто размещает эту страницу, никогда не узнает ваш ключ.",
  about_project: "thingino является свободной прошивкой с открытым исходным кодом для IP-камер на чипах Ingenic и создаётся сообществом добровольцев.",
  about_links: "Ссылки проекта",
  about_site: "Сайт проекта thingino",
  about_wiki: "Документация и вики по камерам",
  about_firmware: "Исходный код прошивки thingino",
  about_telegram: "Группа в Telegram",
  about_discord: "Сервер Discord",
  about_source: "Код этого просмотрщика",
  about_version: "Версия просмотрщика",
});
