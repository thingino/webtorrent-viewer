// Arabic strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("ar", {
  // page
  page_title: "thingino · مشاركة مباشرة",
  header_title: "مشاركة مباشرة",

  // key row
  key_label: "مفتاح المشاركة",
  key_ph: "الصق المفتاح أو اكتبه…",
  key_hint_enter: "أدخل مفتاحًا للاتصال",
  key_hint_short: "المفتاح قصير جدًا (8 أحرف على الأقل)",

  // controls
  stream_main: "التدفق الرئيسي",
  stream_sub: "التدفق الفرعي",
  btn_connect: "اتصال",
  btn_disconnect: "قطع الاتصال",
  btn_unmute: "تشغيل الصوت",
  btn_mute: "كتم الصوت",
  btn_talk: "تحدّث",
  btn_stop_talk: "إيقاف التحدّث",
  btn_change_key: "تغيير المفتاح",

  // status badge
  st_ready: "جاهز",
  st_computing: "جارٍ حساب المفتاح…",
  st_gathering: "جارٍ جمع مرشحات ICE…",
  st_tracker_attempt: "جارٍ الاتصال بالمتتبِّع (المحاولة {n}/3)…",
  st_tracker_failed: "تعذّر الاتصال بالمتتبِّع",
  st_waiting: "في انتظار الكاميرا…",
  st_connecting: "جارٍ الاتصال…",
  st_tracker_gone: "انقطع الاتصال بالمتتبِّع",
  st_disconnected: "غير متصل",
  st_mic_error: "الميكروفون: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "يبدأ",
  ice_checking: "يتحقق",
  ice_connected: "متصل",
  ice_completed: "متصل",
  ice_failed: "فشل الاتصال",
  ice_disconnected: "فُقد الاتصال",
  ice_closed: "مغلق",

  // settings
  gear_title: "الإعدادات",
  settings_title: "الإعدادات",
  settings_lang: "اللغة",
  btn_close: "إغلاق",
  setting_help_label: "إظهار تلميحات المساعدة: مرّر المؤشر فوق أي عنصر تحكم للحصول على تلميح.",

  // about dialog
  about_title: "حول",
  about_what: "تعرض المشاركة المباشرة كاميرا thingino لحظة بلحظة، من الكاميرا إلى هذا المتصفح مباشرة. ينتقل الفيديو من طرف إلى طرف عبر WebRTC، فلا يوجد خادم في المنتصف يحتفظ ببثك.",
  about_key: "مفتاح المشاركة هو ما يتيح للطرفين أن يجد كل منهما الآخر عبر متتبِّعات WebTorrent العامة. وهو ينتقل داخل جزء الرابط الذي يلي <code>#</code>، وهو جزء لا ترسله المتصفحات إلى أي خادم ويب أبدًا: فمن يستضيف هذه الصفحة لن يعرف مفتاحك قط.",
  about_project: "thingino برنامج ثابت حر ومفتوح المصدر لكاميرات IP المبنية على شرائح Ingenic، يصنعه مجتمع من المتطوعين.",
  about_hints: "يمكن تفعيل تلميحات التمرير لكل عنصر من الإعدادات.",
  about_links: "روابط المشروع",
  about_site: "موقع مشروع thingino",
  about_wiki: "التوثيق وويكي الكاميرات",
  about_firmware: "الشيفرة المصدرية لبرنامج thingino الثابت",
  about_telegram: "مجموعة تيليجرام",
  about_discord: "خادم ديسكورد",
  about_source: "شيفرة هذا العارض",
  about_version: "إصدار العارض",

  // help balloons
  help_about: "ما هي المشاركة المباشرة، وكيف ينتقل المفتاح، وأين يعيش المشروع.",
  help_settings: "الإعدادات: لغة الواجهة وتلميحات المساعدة.",
  help_lang: "بدّل لغة الواجهة (تُكتشف تلقائيًا من متصفحك).",
  help_status: "ما الذي يفعله الاتصال الآن: العثور على الكاميرا أو التفاوض أو البث.",
  help_key: "مفتاح مشاركة الكاميرا. لا ينتقل إلا في عنوان هذه الصفحة، بعد #، فلا يراه أي خادم ويب.",
  help_stream: "أي من مُرمِّزَي الكاميرا تسحب: التدفق الرئيسي بدقة كاملة، والفرعي أصغر وأخف.",
  help_connect: "أعلِن على المتتبِّعات وانتظر رد الكاميرا. قد يستغرق الاتصال بضع ثوانٍ.",
  help_mute: "يبدأ الصوت مكتومًا، لأن المتصفحات لا تشغّل من تلقاء نفسها فيديو له صوت.",
  help_talk: "تحدّث عبر سماعة الكاميرا مستخدمًا ميكروفونك. سيطلب المتصفح الإذن.",
  help_change_key: "انسَ هذا المفتاح وأدخل غيره، لمشاهدة كاميرا أخرى.",
});
