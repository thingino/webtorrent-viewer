// Ukrainian strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("uk", {
  // page
  page_title: "thingino · Трансляція наживо",
  header_title: "Трансляція наживо",

  // key row
  key_label: "Ключ доступу",
  key_ph: "Вставте або введіть ключ…",
  key_hint_enter: "Введіть ключ, щоб підключитися",
  key_hint_short: "Ключ закороткий (щонайменше 8 символів)",

  // controls
  stream_main: "Основний потік",
  stream_sub: "Додатковий потік",
  btn_connect: "Підключитися",
  btn_disconnect: "Відключитися",
  btn_unmute: "Увімкнути звук",
  btn_mute: "Вимкнути звук",
  btn_talk: "Говорити",
  btn_stop_talk: "Припинити говорити",
  btn_change_key: "Змінити ключ",

  // status badge
  st_ready: "Готово",
  st_computing: "Обчислення ключа…",
  st_gathering: "Збирання кандидатів ICE…",
  st_tracker_attempt: "Підключення до трекера (спроба {n}/3)…",
  st_tracker_failed: "Не вдалося підключитися до трекера",
  st_waiting: "Очікування камери…",
  st_connecting: "Підключення…",
  st_tracker_gone: "Трекер відключено",
  st_disconnected: "Відключено",
  st_mic_error: "Мікрофон: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "запуск",
  ice_checking: "перевірка",
  ice_connected: "підключено",
  ice_completed: "підключено",
  ice_failed: "збій підключення",
  ice_disconnected: "зв'язок втрачено",
  ice_closed: "закрито",

  // settings
  gear_title: "Налаштування",
  settings_title: "Налаштування",
  settings_lang: "Мова",
  btn_close: "Закрити",

  // about dialog
  about_title: "Про сервіс",
  about_what: "Трансляція наживо показує камеру thingino в реальному часі, просто з камери в цей браузер. Відео йде напряму між пристроями через WebRTC, тож жоден сервер посередині не тримає ваш потік.",
  about_key: "Ключ доступу — це те, за чим двоє знаходять одне одного через публічні трекери WebTorrent. Він мандрує у фрагменті посилання, частині після <code>#</code>, яку браузери ніколи не надсилають на вебсервер: той, хто розміщує цю сторінку, ніколи не дізнається вашого ключа.",
  about_project: "thingino є вільною прошивкою з відкритим кодом для IP-камер на чипах Ingenic, яку створює спільнота волонтерів.",
  about_links: "Посилання проєкту",
  about_site: "Сайт проєкту thingino",
  about_wiki: "Документація та вікі по камерах",
  about_firmware: "Вихідний код прошивки thingino",
  about_telegram: "Група в Telegram",
  about_discord: "Сервер Discord",
  about_source: "Код цього переглядача",
  about_version: "Версія переглядача",
});
