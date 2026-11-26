/* thingino Live Share viewer.
 *
 * Connects to a camera running raptor's rwd through public WebTorrent
 * trackers: the share key hashes to an info_hash, the viewer announces a
 * stripped SDP offer there, the camera answers. The key travels only in the
 * URL fragment, so it never reaches any web server.
 *
 * Moved out of the raptor repo (rwd/share.html); this file is the inline
 * script from there, extracted so the page can carry script-src 'self'.
 * Behavior changes on the way out: none, other than the Connect button
 * wearing .btn-outline-thingino and the onclick attributes becoming listeners.
 */

const DEBUG = new URLSearchParams(location.search).has('debug');
function dbg(...a) { if (DEBUG) console.log('%c[RWD]', 'color:#0af', ...a); }
function dbgSdp(label, sdp) {
  if (!DEBUG) return;
  console.groupCollapsed('%c[RWD]%c ' + label, 'color:#0af', 'color:#aaa');
  const codecs = [], ice = [];
  for (const l of sdp.split('\r\n')) {
    if (l.startsWith('a=rtpmap:')) codecs.push(l);
    if (l.startsWith('a=candidate:')) ice.push(l);
  }
  if (codecs.length) console.log('Codecs:\n' + codecs.join('\n'));
  if (ice.length) console.log('ICE candidates:\n' + ice.join('\n'));
  console.log(sdp);
  console.groupEnd();
}

const TRACKERS = [
  'wss://tracker.openwebtorrent.com',
  'wss://tracker.webtorrent.dev'
];

let pc = null, ws = null, micStream = null, micSender = null, statsIv = null;

const v        = document.getElementById('v');
const btn      = document.getElementById('btn');
const st       = document.getElementById('status');
const muteBtn  = document.getElementById('mute');
const talkBtn  = document.getElementById('talk');
const keyRow   = document.getElementById('key-row');
const keyInput = document.getElementById('key-input');

const keyHint  = document.getElementById('key-hint');

const params = new URLSearchParams(location.hash.slice(1));
let shareKey = params.get('key') ?? '';

const chkeyBtn = document.getElementById('chkey');

if (!shareKey || shareKey.length < 8) {
  keyRow.classList.remove('d-none');
  btn.disabled = true;
} else {
  chkeyBtn.classList.remove('d-none');
}

keyInput.addEventListener('input', () => {
  shareKey = keyInput.value.trim();
  const valid = shareKey.length >= 8;
  btn.disabled = !valid;
  chkeyBtn.classList.toggle('d-none', !valid);
  keyHint.textContent = valid ? '' : I18N.t(shareKey.length ? 'key_hint_short' : 'key_hint_enter');
  if (valid) {
    location.replace('#key=' + encodeURIComponent(shareKey));
    setStatus('st_ready');
  }
});

function changeKey() {
  if (pc) stop();
  shareKey = '';
  keyInput.value = '';
  keyRow.classList.remove('d-none');
  keyInput.focus();
  btn.disabled = true;
  chkeyBtn.classList.add('d-none');
  keyHint.textContent = I18N.t('key_hint_enter');
  location.replace('#');
  setStatus('st_ready');
}

let statusNow = { key: 'st_ready', params: null, variant: 'secondary', spin: false };

function setStatus(key, variant = 'secondary', spin = false, params = null) {
  statusNow = { key, params, variant, spin };
  renderStatus();
}

function renderStatus() {
  const { key, params, variant, spin } = statusNow;
  // A browser could report an ICE state we have no name for; show it as it
  // came rather than printing the key we failed to find.
  let text = I18N.t(key, params || undefined);
  if (text === key && key.startsWith('ice_')) text = key.slice(4);
  dbg('status:', text);
  st.innerHTML = spin
    ? `<span class="spinner-border spinner-border-sm me-1" role="status"></span>${text}`
    : text;
  st.className = `badge bg-${variant} ms-auto`;
}

function startStats() {
  if (!DEBUG || statsIv) return;
  statsIv = setInterval(async () => {
    if (!pc) return;
    const s = await pc.getStats();
    s.forEach(r => {
      if (r.type === 'inbound-rtp' && r.kind === 'video')
        dbg('video:', r.framesPerSecond + 'fps', Math.round((r.bytesReceived || 0) * 8 / 1000) + 'kbit total', 'lost:' + r.packetsLost);
      if (r.type === 'inbound-rtp' && r.kind === 'audio')
        dbg('audio:', 'lost:' + r.packetsLost, 'jitter:' + r.jitter);
      if (r.type === 'candidate-pair' && r.state === 'succeeded')
        dbg('rtt:', r.currentRoundTripTime + 's');
    });
  }, 5000);
}
function stopStats() { clearInterval(statsIv); statsIv = null; }

/* Strip SDP to only H264 video + Opus audio to reduce size.
 * Public WebTorrent trackers silently drop large messages. */
function stripSdp(sdp) {
  const lines = sdp.split('\r\n');
  const out = [];
  let section = 'session'; // session | video | audio | skip
  let keepPts = new Set();
  let h264Pt = null, opusPt = null;

  // First pass: find H264 and Opus payload types
  for (const l of lines) {
    const m = l.match(/^a=rtpmap:(\d+)\s+(.+)/);
    if (m) {
      const [, pt, codec] = m;
      if (codec.toLowerCase().startsWith('h264/') && !h264Pt) h264Pt = pt;
      if (codec.toLowerCase().startsWith('opus/')  && !opusPt) opusPt = pt;
    }
  }
  if (!h264Pt) return sdp; // fallback: return as-is

  // Second pass: filter
  for (const l of lines) {
    if (l.startsWith('m=video')) {
      section = 'video'; keepPts = new Set([h264Pt]);
      const p = l.split(' ');
      out.push([p[0], p[1], p[2], p[3], h264Pt].join(' '));
      continue;
    }
    if (l.startsWith('m=audio')) {
      if (!opusPt) { section = 'skip'; continue; }
      section = 'audio'; keepPts = new Set([opusPt]);
      const p = l.split(' ');
      out.push([p[0], p[1], p[2], p[3], opusPt].join(' '));
      continue;
    }
    if (l.startsWith('m=')) { section = 'skip'; continue; }
    if (section === 'skip') continue;
    if (section === 'session') { out.push(l); continue; }

    // Filter codec-specific lines by payload type
    const ptMatch = l.match(/^a=(?:rtpmap|fmtp|rtcp-fb):(\d+)/);
    if (ptMatch) {
      if (keepPts.has(ptMatch[1])) out.push(l);
      continue;
    }
    out.push(l);
  }
  return out.join('\r\n');
}

/* Trackers take info_hash, peer_id and offer_id as 20-byte binary strings,
 * one character per byte. */
const binStr = bytes => String.fromCharCode(...bytes);
const hexOf  = bin => Array.from(bin, c => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');

/* SHA-256("raptor:" + key) cut to 20 bytes, as BEP 52 does for v2 info
 * hashes in 20-byte fields; the camera derives the same. */
async function computeInfoHash() {
  const data = new TextEncoder().encode('raptor:' + shareKey);
  const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  const ih = binStr(hash.subarray(0, 20));
  dbg('info_hash:', hexOf(ih));
  return ih;
}

/* The tracker relays offers and answers and could forge either, so each SDP
 * ends with a=x-raptor-auth:<hex>, the HMAC-SHA256 keyed with the share key
 * over "<offer|answer>\n" + hex(offer_id) + "\n" + the SDP without that line.
 * The camera checks ours and signs its answer the same way. */
async function authTag(dir, offerIdHex, sdp) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey('raw', enc.encode(shareKey), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(dir + '\n' + offerIdHex + '\n' + sdp));
  return Array.from(new Uint8Array(mac), b => b.toString(16).padStart(2, '0')).join('');
}

/* The answer without its auth line, or null when the line is missing or wrong */
async function verifiedAnswer(offerIdHex, sdp) {
  const m = sdp.match(/a=x-raptor-auth:([0-9a-f]{64})\r\n/);
  if (!m) return null;
  const rest = sdp.slice(0, m.index) + sdp.slice(m.index + m[0].length);
  return m[1] === await authTag('answer', offerIdHex, rest) ? rest : null;
}

function randomId(len) {
  const cs    = 'abcdefghijklmnopqrstuvwxyz0123456789';
  const limit = 256 - 256 % cs.length; // reject threshold to eliminate modulo bias
  const a     = new Uint8Array(len * 2); // over-provision for rejections
  crypto.getRandomValues(a);
  let s = '', j = 0;
  while (s.length < len) {
    if (j >= a.length) { crypto.getRandomValues(a); j = 0; }
    if (a[j] < limit) s += cs[a[j] % cs.length];
    j++;
  }
  return s;
}

async function start() {
  btn.innerHTML = '<i class="bi bi-stop-fill"></i> ' + I18N.t('btn_disconnect');
  btn.classList.replace('btn-outline-thingino', 'btn-outline-danger');
  document.getElementById('stream').disabled = true;
  setStatus('st_computing', 'secondary', true);
  const infoHash = await computeInfoHash();
  const peerId   = '-RV0001-' + randomId(12); // Azureus-style client tag
  const offerId  = binStr(crypto.getRandomValues(new Uint8Array(20)));
  dbg('peerId:', peerId, 'offerId:', hexOf(offerId));

  dbg('creating PeerConnection (WebTorrent relay)');
  pc = new RTCPeerConnection({
    iceServers: [
      { urls: 'stun:stun.l.google.com:19302' },
      { urls: 'stun:stun1.l.google.com:19302' }
    ],
    bundlePolicy: 'max-bundle'
  });
  pc.addTransceiver('video', { direction: 'recvonly' });
  const at = pc.addTransceiver('audio', { direction: 'sendrecv' });

  try {
    const caps = RTCRtpSender.getCapabilities('audio').codecs;
    const pcmu = caps.filter(c => c.mimeType === 'audio/PCMU');
    const opus = caps.filter(c => c.mimeType === 'audio/opus');
    if (pcmu.length) { at.setCodecPreferences([...pcmu, ...opus]); dbg('audio preference: PCMU first, then Opus'); }
  } catch (e) {}

  pc.ontrack = e => {
    dbg('track received:', e.track.kind, e.track.id);
    if (!v.srcObject) v.srcObject = new MediaStream();
    v.srcObject.addTrack(e.track);
    v.muted = true;
    v.play().catch(() => {});
  };

  pc.onicecandidate = e => {
    if (e.candidate) dbg('local ICE:', e.candidate.type, e.candidate.protocol, e.candidate.address + ':' + e.candidate.port);
  };

  pc.oniceconnectionstatechange = () => {
    const state = pc.iceConnectionState;
    dbg('ICE state:', state);
    setStatus('ice_' + state, state === 'connected' || state === 'completed' ? 'success' : 'secondary');
    if (state === 'connected' || state === 'completed') {
      muteBtn.classList.remove('d-none');
      startStats();
    }
    if (state === 'failed' || state === 'disconnected') stop();
  };

  pc.onconnectionstatechange = () => {
    dbg('conn state:', pc.connectionState);
    if (pc.connectionState === 'failed') stop();
  };

  pc.onsignalingstatechange = () => { dbg('signaling:', pc.signalingState); };

  setStatus('st_gathering', 'secondary', true);
  const offer = await pc.createOffer();
  dbgSdp('Local offer', offer.sdp);
  await pc.setLocalDescription(offer);
  await new Promise(r => {
    const timeout = setTimeout(() => { dbg('ICE gathering timeout, proceeding with available candidates'); r(); }, 5000);
    if (pc.iceGatheringState === 'complete') { clearTimeout(timeout); r(); }
    else pc.onicegatheringstatechange = () => { dbg('ICE gathering:', pc.iceGatheringState); if (pc.iceGatheringState === 'complete') { clearTimeout(timeout); r(); } };
  });
  dbgSdp('Offer (with candidates)', pc.localDescription.sdp);

  let connected = false;
  for (let attempt = 1; attempt <= 3 && !connected; attempt++) {
    setStatus('st_tracker_attempt', 'secondary', true, { n: attempt });
    for (const tracker of TRACKERS) {
      dbg('trying tracker:', tracker);
      try {
        const s = new WebSocket(tracker);
        await new Promise((ok, fail) => {
          let done = false;
          const settle = fn => () => { if (!done) { done = true; fn(); } };
          s.onopen  = settle(ok);
          s.onerror = settle(fail);
          s.onclose = settle(fail);
          setTimeout(settle(() => { s.close(); fail(new Error('timeout')); }), 5000);
        });
        ws = s; connected = true;
        dbg('connected to tracker:', tracker);
        break;
      } catch (e) { dbg('tracker failed:', tracker, e.message); continue; }
    }
  }
  if (!connected) {
    setStatus('st_tracker_failed', 'danger');
    stop(); return;
  }

  setStatus('st_waiting', 'warning', true);

  ws.onmessage = async e => {
    let msg;
    try { msg = JSON.parse(e.data); } catch { return; }
    dbg('tracker msg:', Object.keys(msg).join(','), msg.peer_id ? 'from:' + msg.peer_id.slice(0, 8) + '...' : '');
    if (msg.answer?.sdp && pc && msg.offer_id === offerId) {
      const sdp = await verifiedAnswer(hexOf(offerId), msg.answer.sdp);
      if (!sdp) { dbg('answer dropped: not signed with the share key'); return; }
      dbgSdp('Remote answer', sdp);
      await pc.setRemoteDescription({ type: 'answer', sdp });
      if (/a=(sendrecv|recvonly)/.test(sdp)) { dbg('backchannel audio available'); talkBtn.classList.remove('d-none'); }
      setStatus('st_connecting', 'secondary', true);
    }
  };
  ws.onclose = () => {
    dbg('tracker WebSocket closed');
    if (pc && pc.iceConnectionState !== 'connected' && pc.iceConnectionState !== 'completed') {
      setStatus('st_tracker_gone', 'warning');
      stop();
    }
  };

  const streamIdx   = document.getElementById('stream').value;
  // Trackers relay only an offer's type and sdp: the stream choice rides in the SDP
  const trimmed     = stripSdp(pc.localDescription.sdp).replace(/(\r\n)*$/, '\r\n');
  const unsigned    = trimmed + 'a=x-raptor-stream:' + streamIdx + '\r\n';
  const strippedSdp = unsigned + 'a=x-raptor-auth:' + await authTag('offer', hexOf(offerId), unsigned) + '\r\n';
  if (DEBUG) { dbgSdp('Stripped offer (sent to tracker)', strippedSdp); dbg('stripped:', pc.localDescription.sdp.length, '->', strippedSdp.length, 'bytes'); }
  const announce = {
    action: 'announce', info_hash: infoHash, peer_id: peerId,
    numwant: 1, uploaded: 0, downloaded: 0, left: 1,
    offers: [{ offer_id: offerId, offer: { type: 'offer', sdp: strippedSdp } }]
  };
  dbg('announce: stream=' + streamIdx, 'offer_id=' + hexOf(offerId));
  ws.send(JSON.stringify(announce));
}

function stop() {
  dbg('stopping');
  stopStats(); stopTalk();
  ws?.close(); ws = null;
  pc?.close(); pc = null;
  v.srcObject = null;
  btn.innerHTML = '<i class="bi bi-play-fill"></i> ' + I18N.t('btn_connect');
  btn.classList.replace('btn-outline-danger', 'btn-outline-thingino');
  muteBtn.classList.add('d-none');
  talkBtn.classList.add('d-none');
  document.getElementById('stream').disabled = false;
  if (!st.className.includes('danger')) setStatus('st_disconnected');
}

function toggle() { pc ? stop() : start(); }

function toggleMute() {
  v.muted = !v.muted;
  muteBtn.innerHTML = v.muted
    ? '<i class="bi bi-volume-mute-fill"></i> ' + I18N.t('btn_unmute')
    : '<i class="bi bi-volume-up-fill"></i> ' + I18N.t('btn_mute');
}

async function toggleTalk() {
  if (micStream) { stopTalk(); return; }
  try {
    dbg('requesting microphone');
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
    const track = micStream.getAudioTracks()[0];
    dbg('mic track:', track.label, track.getSettings());
    const txcv  = pc.getTransceivers().find(t => t.receiver.track?.kind === 'audio');
    if (txcv) { txcv.sender.replaceTrack(track); micSender = txcv.sender; }
    else micSender = pc.addTrack(track, micStream);
    talkBtn.innerHTML = '<i class="bi bi-mic-mute-fill"></i> ' + I18N.t('btn_stop_talk');
    talkBtn.classList.replace('btn-outline-secondary', 'btn-danger');
  } catch (e) {
    dbg('mic error:', e);
    setStatus('st_mic_error', 'danger', false, { msg: e.message });
  }
}

function stopTalk() {
  if (micStream) { micStream.getTracks().forEach(t => t.stop()); micStream = null; dbg('mic stopped'); }
  if (micSender && pc) { try { micSender.replaceTrack(null); } catch (e) {} }
  micSender = null;
  talkBtn.innerHTML = '<i class="bi bi-mic-fill"></i> ' + I18N.t('btn_talk');
  talkBtn.classList.replace('btn-danger', 'btn-outline-secondary');
}

/* About: a plain show/hide of static markup, dismissed by either close control,
 * a click on the backdrop, or Escape. The version comes off the footer's own
 * span rather than a second literal, so the deploy job's sed keeps having one
 * string to stamp. */
/* Opt-in help balloons. Off by default; the Settings switch is the only way in.
 * Hover is tracked with elementFromPoint rather than per-element listeners, so
 * z-order is respected and disabled buttons -- exactly the ones a reader asks
 * about -- still resolve. */
let helpMode = localStorage.getItem('viewer.help') === '1';
let helpBalloon = null, helpHover = null;

function hideHelpBalloon() {
  helpHover = null;
  if (helpBalloon) helpBalloon.classList.remove('show');
}

function showHelpBalloon(el) {
  if (!helpBalloon) {
    helpBalloon = document.createElement('div');
    helpBalloon.className = 'help-balloon';
    document.body.appendChild(helpBalloon);
  }
  helpBalloon.textContent = I18N.t(el.getAttribute('data-help'));
  helpBalloon.classList.add('show');
  const r = el.getBoundingClientRect();
  const bw = helpBalloon.offsetWidth, bh = helpBalloon.offsetHeight;
  const left = Math.min(Math.max(8, r.left), window.innerWidth - bw - 8);
  let top = r.bottom + 9, above = false;
  if (top + bh > window.innerHeight - 8) { top = r.top - bh - 9; above = true; }
  if (top < 8) top = 8;
  helpBalloon.classList.toggle('above', above);
  helpBalloon.style.left = left + 'px';
  helpBalloon.style.top = top + 'px';
}

function applyHelpMode() {
  document.body.classList.toggle('help-on', helpMode);
  const s = document.getElementById('setting-help');
  if (s) s.checked = helpMode;
  // Suppress native title tooltips while help is on so the two do not double
  // up; restore them when it goes off.
  for (const el of document.querySelectorAll('[data-help]')) {
    if (helpMode && el.hasAttribute('title')) {
      el.setAttribute('data-saved-title', el.getAttribute('title'));
      el.removeAttribute('title');
    } else if (!helpMode && el.hasAttribute('data-saved-title')) {
      el.setAttribute('title', el.getAttribute('data-saved-title'));
      el.removeAttribute('data-saved-title');
    }
  }
  if (!helpMode) hideHelpBalloon();
}

document.addEventListener('mousemove', e => {
  if (!helpMode) return;
  const top = document.elementFromPoint(e.clientX, e.clientY);
  const el = top && top.closest ? top.closest('[data-help]') : null;
  if (el) {
    if (el !== helpHover) { helpHover = el; showHelpBalloon(el); }
  } else if (helpHover) {
    hideHelpBalloon();
  }
});

document.getElementById('setting-help').addEventListener('change', e => {
  helpMode = e.target.checked;
  localStorage.setItem('viewer.help', helpMode ? '1' : '0');
  applyHelpMode();
});

const aboutOverlay = document.getElementById('about-overlay');
const showAbout = on => aboutOverlay.classList.toggle('d-none', !on);
document.getElementById('btn-about').addEventListener('click', () => {
  document.getElementById('about-version').textContent =
    document.getElementById('version-num').textContent;
  showAbout(true);
});
document.getElementById('about-close').addEventListener('click', () => showAbout(false));
const settingsOverlay = document.getElementById('settings-overlay');
const showSettings = on => settingsOverlay.classList.toggle('d-none', !on);
document.getElementById('settings-btn').addEventListener('click', () => {
  document.getElementById('setting-help').checked = helpMode;
  showSettings(true);
});
document.getElementById('settings-close').addEventListener('click', () => showSettings(false));
settingsOverlay.addEventListener('click', e => { if (e.target === settingsOverlay) showSettings(false); });
document.getElementById('about-close-x').addEventListener('click', () => showAbout(false));
aboutOverlay.addEventListener('click', e => { if (e.target === aboutOverlay) showAbout(false); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; showAbout(false); showSettings(false); });

/* The onclick= attributes from the inline-script days, as listeners, so the
 * page can carry script-src 'self'. */
btn.addEventListener('click', toggle);
muteBtn.addEventListener('click', toggleMute);
talkBtn.addEventListener('click', toggleTalk);
chkeyBtn.addEventListener('click', changeKey);

I18N.apply();
I18N.selector('lang-slot');
renderStatus();
applyHelpMode();
window.addEventListener('i18nchange', () => {
  I18N.apply();
  renderStatus();
  applyHelpMode();
  hideHelpBalloon();
  // Re-label the controls this file writes; apply() only reaches the markup.
  btn.innerHTML = pc
    ? '<i class="bi bi-stop-fill"></i> ' + I18N.t('btn_disconnect')
    : '<i class="bi bi-play-fill"></i> ' + I18N.t('btn_connect');
  muteBtn.innerHTML = v.muted
    ? '<i class="bi bi-volume-mute-fill"></i> ' + I18N.t('btn_unmute')
    : '<i class="bi bi-volume-up-fill"></i> ' + I18N.t('btn_mute');
  talkBtn.innerHTML = micStream
    ? '<i class="bi bi-mic-mute-fill"></i> ' + I18N.t('btn_stop_talk')
    : '<i class="bi bi-mic-fill"></i> ' + I18N.t('btn_talk');
  if (!shareKey) keyHint.textContent = I18N.t('key_hint_enter');
  else if (shareKey.length < 8) keyHint.textContent = I18N.t('key_hint_short');
});

window.addEventListener('beforeunload', () => { if (pc) stop(); });
