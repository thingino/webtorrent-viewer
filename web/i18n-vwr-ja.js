// Japanese strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("ja", {
  // page
  page_title: "thingino · ライブ共有",
  header_title: "ライブ共有",

  // key row
  key_label: "共有キー",
  key_ph: "共有キーを貼り付けるか入力…",
  key_hint_enter: "接続するにはキーを入力してください",
  key_hint_short: "キーが短すぎます（8文字以上）",

  // controls
  stream_main: "メインストリーム",
  stream_sub: "サブストリーム",
  btn_connect: "接続",
  btn_disconnect: "切断",
  btn_unmute: "ミュート解除",
  btn_mute: "ミュート",
  btn_talk: "通話",
  btn_stop_talk: "通話を終了",
  btn_change_key: "キーを変更",

  // status badge
  st_ready: "準備完了",
  st_computing: "共有キーを計算中…",
  st_gathering: "ICE候補を収集中…",
  st_tracker_attempt: "トラッカーに接続中（{n}/3回目）…",
  st_tracker_failed: "トラッカーに接続できませんでした",
  st_waiting: "カメラを待機中…",
  st_connecting: "接続中…",
  st_tracker_gone: "トラッカーが切断されました",
  st_disconnected: "切断されました",
  st_mic_error: "マイク: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "開始中",
  ice_checking: "確認中",
  ice_connected: "接続済み",
  ice_completed: "接続済み",
  ice_failed: "接続に失敗",
  ice_disconnected: "接続が切れました",
  ice_closed: "終了",

  // settings
  gear_title: "設定",
  settings_title: "設定",
  settings_lang: "言語",
  btn_close: "閉じる",
  setting_help_label: "ヘルプヒントを表示：任意のコントロールにカーソルを合わせるとヒントが表示されます。",

  // about dialog
  about_title: "情報",
  about_what: "ライブ共有は thingino カメラの映像をその場で、カメラからこのブラウザへ直接映します。映像は WebRTC でピアツーピアに流れるので、あいだに立って配信を預かるサーバーはありません。",
  about_key: "共有キーは、両者が公開 WebTorrent トラッカーを通じて互いを見つけるためのものです。キーはリンクのフラグメント、<code>#</code> より後ろの部分に載っており、ブラウザはその部分をウェブサーバーへ送りません。つまり、このページを配信している側があなたのキーを知ることはありません。",
  about_project: "thingino は Ingenic 系チップの IP カメラ向けの自由でオープンソースなファームウェアで、有志のコミュニティが開発しています。",
  about_hints: "各コントロールのホバーヒントは設定から有効にできます。",
  about_links: "プロジェクトのリンク",
  about_site: "thingino プロジェクトサイト",
  about_wiki: "ドキュメントとカメラ wiki",
  about_firmware: "thingino ファームウェアのソース",
  about_telegram: "Telegram グループ",
  about_discord: "Discord サーバー",
  about_source: "このビューアのソース",
  about_version: "ビューアのバージョン",

  // help balloons
  help_about: "ライブ共有とは何か、キーがどう運ばれるか、プロジェクトはどこにあるか。",
  help_settings: "設定: インターフェースの言語とヘルプヒント。",
  help_lang: "インターフェースの言語を切り替えます（ブラウザから自動検出）。",
  help_status: "接続がいま何をしているか。カメラの探索、ネゴシエーション、または配信中。",
  help_key: "カメラの共有キー。このページのアドレスの # より後ろにしか載らないため、どのウェブサーバーにも見えません。",
  help_stream: "カメラの2つのエンコーダーのどちらを取得するか。メインストリームはフル解像度、サブストリームは小さく軽量です。",
  help_connect: "トラッカーに告知し、カメラの応答を待ちます。接続には数秒かかることがあります。",
  help_mute: "音声は最初オフです。音のある動画をブラウザが自動再生しないためです。",
  help_talk: "マイクを使ってカメラのスピーカーから話しかけます。ブラウザが許可を求めます。",
  help_change_key: "このキーを忘れて別のキーを入力し、別のカメラを見ます。",
});
