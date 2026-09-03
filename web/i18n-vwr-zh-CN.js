// Simplified Chinese strings for the Live Share viewer. Mirrors i18n-vwr-en.js.
I18N.add("zh-CN", {
  // page
  page_title: "thingino · 实时分享",
  header_title: "实时分享",

  // key row
  key_label: "分享密钥",
  key_ph: "粘贴或输入分享密钥…",
  key_hint_enter: "输入密钥以连接",
  key_hint_short: "密钥太短（至少 8 个字符）",

  // controls
  stream_main: "主码流",
  stream_sub: "子码流",
  btn_connect: "连接",
  btn_disconnect: "断开",
  btn_unmute: "取消静音",
  btn_mute: "静音",
  btn_talk: "对讲",
  btn_stop_talk: "结束对讲",
  btn_change_key: "更换密钥",

  // status badge
  st_ready: "就绪",
  st_computing: "正在计算分享密钥…",
  st_gathering: "正在收集 ICE 候选…",
  st_tracker_attempt: "正在连接 tracker（第 {n}/3 次尝试）…",
  st_tracker_failed: "连接 tracker 失败",
  st_waiting: "等待摄像头…",
  st_connecting: "连接中…",
  st_tracker_gone: "tracker 已断开",
  st_disconnected: "已断开",
  st_mic_error: "麦克风：{msg}",

  // webrtc connection states, as the browser reports them
  ice_new: "启动中",
  ice_checking: "检查中",
  ice_connected: "已连接",
  ice_completed: "已连接",
  ice_failed: "连接失败",
  ice_disconnected: "连接中断",
  ice_closed: "已关闭",

  // settings
  gear_title: "设置",
  settings_title: "设置",
  settings_lang: "语言",
  btn_close: "关闭",
  setting_help_label: "显示帮助提示：将鼠标悬停在任意控件上即可查看提示。",

  // about dialog
  about_title: "关于",
  about_what: "实时分享让你即时看到一台 thingino 摄像头的画面，直接从摄像头到这个浏览器。视频通过 WebRTC 点对点传输，中间没有任何服务器保存你的画面。",
  about_key: "分享密钥让双方通过公共 WebTorrent tracker 找到彼此。它只存在于链接的片段部分，也就是 <code>#</code> 之后的内容，而浏览器从不会把这部分发送给任何 Web 服务器：托管本页的人永远不会知道你的密钥。",
  about_project: "thingino 是面向基于 Ingenic 芯片的 IP 摄像头的自由开源固件，由志愿者社区共同维护。",
  about_hints: "可在设置中开启所有控件的悬停提示。",
  about_links: "项目链接",
  about_site: "thingino 项目网站",
  about_wiki: "文档与摄像头 wiki",
  about_firmware: "thingino 固件源码",
  about_telegram: "Telegram 群组",
  about_discord: "Discord 服务器",
  about_source: "本查看器的源代码",
  about_version: "查看器版本",

  // help balloons
  help_about: "实时分享是什么、密钥如何传递，以及项目在哪里。",
  help_settings: "设置：界面语言和帮助提示。",
  help_lang: "切换界面语言（自动从你的浏览器检测）。",
  help_status: "连接此刻正在做什么：寻找摄像头、协商，还是正在传输画面。",
  help_key: "摄像头的分享密钥。它只存在于本页地址中 # 之后的部分，任何 Web 服务器都看不到它。",
  help_stream: "拉取摄像头两路编码中的哪一路：主码流是完整分辨率，子码流更小更省带宽。",
  help_connect: "向 tracker 发布信息并等待摄像头应答。连接可能需要几秒钟。",
  help_mute: "声音默认关闭，因为浏览器不会自动播放带声音的视频。",
  help_talk: "用你的麦克风通过摄像头的扬声器说话。浏览器会请求授权。",
  help_change_key: "忘掉这个密钥并输入另一个，以观看另一台摄像头。",
});
