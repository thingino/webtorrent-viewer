// Turkish strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("tr", {
  // page
  page_title: "thingino · Canlı Paylaşım",
  header_title: "Canlı Paylaşım",

  // key row
  key_label: "Paylaşım anahtarı",
  key_ph: "Anahtarı yapıştırın veya yazın…",
  key_hint_enter: "Bağlanmak için bir anahtar girin",
  key_hint_short: "Anahtar çok kısa (en az 8 karakter)",

  // controls
  stream_main: "Ana akış",
  stream_sub: "Alt akış",
  btn_connect: "Bağlan",
  btn_disconnect: "Bağlantıyı kes",
  btn_unmute: "Sesi aç",
  btn_mute: "Sesi kapat",
  btn_talk: "Konuş",
  btn_stop_talk: "Konuşmayı bitir",
  btn_change_key: "Anahtarı değiştir",

  // status badge
  st_ready: "Hazır",
  st_computing: "Anahtar hesaplanıyor…",
  st_gathering: "ICE adayları toplanıyor…",
  st_tracker_attempt: "İzleyiciye bağlanılıyor ({n}/3. deneme)…",
  st_tracker_failed: "İzleyiciye bağlanılamadı",
  st_waiting: "Kamera bekleniyor…",
  st_connecting: "Bağlanılıyor…",
  st_tracker_gone: "İzleyici bağlantısı kesildi",
  st_disconnected: "Bağlantı kesildi",
  st_mic_error: "Mikrofon: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "başlıyor",
  ice_checking: "denetleniyor",
  ice_connected: "bağlandı",
  ice_completed: "bağlandı",
  ice_failed: "bağlantı başarısız",
  ice_disconnected: "bağlantı koptu",
  ice_closed: "kapandı",

  // settings
  gear_title: "Ayarlar",
  settings_title: "Ayarlar",
  settings_lang: "Dil",
  btn_close: "Kapat",
  setting_help_label: "Yardım ipuçlarını göster: ipucu için herhangi bir kontrolün üzerine gelin.",

  // about dialog
  about_title: "Hakkında",
  about_what: "Canlı Paylaşım, bir thingino kamerasını olduğu anda, doğrudan kameradan bu tarayıcıya gösterir. Video WebRTC üzerinden uçtan uca akar; arada yayınınızı tutan bir sunucu yoktur.",
  about_key: "Paylaşım anahtarı, ikisinin herkese açık WebTorrent izleyicileri üzerinden birbirini bulmasını sağlar. Bağlantının parça kısmında, <code>#</code> işaretinden sonraki bölümde yolculuk eder; tarayıcılar bu bölümü hiçbir web sunucusuna göndermez, bu yüzden bu sayfayı barındıran kişi anahtarınızı asla öğrenmez.",
  about_project: "thingino, Ingenic tabanlı IP kameralar için özgür ve açık kaynaklı bir yazılımdır, gönüllülerden oluşan bir topluluk tarafından geliştirilir.",
  about_hints: "Her kontrolün üzerine gelince çıkan ipuçları Ayarlar'dan açılabilir.",
  about_links: "Proje bağlantıları",
  about_site: "thingino proje sitesi",
  about_wiki: "Belgeler ve kamera wiki'si",
  about_firmware: "thingino yazılım kaynak kodu",
  about_telegram: "Telegram grubu",
  about_discord: "Discord sunucusu",
  about_source: "Bu görüntüleyicinin kaynağı",
  about_version: "Görüntüleyici sürümü",

  // help balloons
  help_about: "Canlı Paylaşım nedir, anahtar nasıl yolculuk eder ve proje nerede yaşar.",
  help_settings: "Ayarlar: arayüz dili ve yardım ipuçları.",
  help_lang: "Arayüz dilini değiştirir (tarayıcınızdan otomatik algılanır).",
  help_status: "Bağlantının şu an ne yaptığı: kamerayı bulma, anlaşma ya da yayın.",
  help_key: "Kameranın paylaşım anahtarı. Yalnızca bu sayfanın adresinde, # işaretinden sonra yolculuk eder; hiçbir web sunucusu onu görmez.",
  help_stream: "Kameranın iki kodlayıcısından hangisinin alınacağı: ana akış tam çözünürlük, alt akış daha küçük ve hafiftir.",
  help_connect: "İzleyicilere duyuru yap ve kameranın yanıtını bekle. Bağlanmak birkaç saniye sürebilir.",
  help_mute: "Ses kapalı başlar, çünkü tarayıcılar sesli videoyu kendiliğinden oynatmaz.",
  help_talk: "Mikrofonunuzla kameranın hoparlöründen konuşun. Tarayıcı izin isteyecektir.",
  help_change_key: "Bu anahtarı unut ve başka bir tane gir, başka bir kamerayı izlemek için.",
});
