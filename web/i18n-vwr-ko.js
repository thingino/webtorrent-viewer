// Korean strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("ko", {
  // page
  page_title: "thingino · 라이브 공유",
  header_title: "라이브 공유",

  // key row
  key_label: "공유 키",
  key_ph: "공유 키를 붙여넣거나 입력…",
  key_hint_enter: "연결하려면 키를 입력하세요",
  key_hint_short: "키가 너무 짧습니다 (최소 8자)",

  // controls
  stream_main: "메인 스트림",
  stream_sub: "서브 스트림",
  btn_connect: "연결",
  btn_disconnect: "연결 끊기",
  btn_unmute: "음소거 해제",
  btn_mute: "음소거",
  btn_talk: "통화",
  btn_stop_talk: "통화 종료",
  btn_change_key: "키 변경",

  // status badge
  st_ready: "준비됨",
  st_computing: "공유 키 계산 중…",
  st_gathering: "ICE 후보 수집 중…",
  st_tracker_attempt: "트래커에 연결 중 ({n}/3번째 시도)…",
  st_tracker_failed: "트래커에 연결하지 못했습니다",
  st_waiting: "카메라를 기다리는 중…",
  st_connecting: "연결 중…",
  st_tracker_gone: "트래커 연결이 끊겼습니다",
  st_disconnected: "연결 끊김",
  st_mic_error: "마이크: {msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "시작 중",
  ice_checking: "확인 중",
  ice_connected: "연결됨",
  ice_completed: "연결됨",
  ice_failed: "연결 실패",
  ice_disconnected: "연결이 끊겼습니다",
  ice_closed: "닫힘",

  // settings
  gear_title: "설정",
  settings_title: "설정",
  settings_lang: "언어",
  btn_close: "닫기",
  setting_help_label: "도움말 힌트 표시: 아무 컨트롤에나 마우스를 올리면 힌트가 표시됩니다.",

  // about dialog
  about_title: "정보",
  about_what: "라이브 공유는 thingino 카메라의 화면을 실시간으로, 카메라에서 이 브라우저로 곧장 보여 줍니다. 영상은 WebRTC로 기기 간에 바로 흐르므로 중간에서 방송을 붙들고 있는 서버가 없습니다.",
  about_key: "공유 키는 양쪽이 공개 WebTorrent 트래커를 통해 서로를 찾게 해 주는 것입니다. 키는 링크의 프래그먼트, 즉 <code>#</code> 뒤쪽에 실려 다니며 브라우저는 그 부분을 웹 서버로 절대 보내지 않습니다. 이 페이지를 호스팅하는 쪽이 여러분의 키를 알게 될 일은 없습니다.",
  about_project: "thingino는 Ingenic 기반 IP 카메라를 위한 자유 오픈소스 펌웨어로, 자원봉사자 커뮤니티가 만듭니다.",
  about_hints: "모든 컨트롤의 마우스 오버 힌트는 설정에서 켤 수 있습니다.",
  about_links: "프로젝트 링크",
  about_site: "thingino 프로젝트 사이트",
  about_wiki: "문서 및 카메라 위키",
  about_firmware: "thingino 펌웨어 소스",
  about_telegram: "텔레그램 그룹",
  about_discord: "디스코드 서버",
  about_source: "이 뷰어의 소스",
  about_version: "뷰어 버전",

  // help balloons
  help_about: "라이브 공유가 무엇이고, 키가 어떻게 오가며, 프로젝트가 어디에 있는지.",
  help_settings: "설정: 인터페이스 언어와 도움말 힌트.",
  help_lang: "인터페이스 언어를 전환합니다(브라우저에서 자동 감지).",
  help_status: "연결이 지금 하고 있는 일: 카메라 찾기, 협상, 또는 전송 중.",
  help_key: "카메라의 공유 키입니다. 이 페이지 주소의 # 뒤에만 실려 다니므로 어떤 웹 서버도 보지 못합니다.",
  help_stream: "카메라의 두 인코더 중 무엇을 받을지. 메인 스트림은 전체 해상도, 서브 스트림은 더 작고 가볍습니다.",
  help_connect: "트래커에 알리고 카메라의 응답을 기다립니다. 연결에는 몇 초가 걸릴 수 있습니다.",
  help_mute: "소리는 꺼진 채로 시작합니다. 브라우저가 소리 있는 영상을 자동 재생하지 않기 때문입니다.",
  help_talk: "마이크로 카메라 스피커를 통해 말합니다. 브라우저가 권한을 요청합니다.",
  help_change_key: "이 키를 잊고 다른 키를 입력해 다른 카메라를 봅니다.",
});
