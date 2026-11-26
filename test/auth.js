// share.js signing must match the camera's (raptor rwd). The vector comes from the
// same formula as rwd's test harness, which checks the camera against it.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const src = fs.readFileSync(path.join(__dirname, '../web/share.js'), 'utf8');
const pick = name => { const m = src.match(new RegExp('(?:async )?function ' + name + '[\\s\\S]*?\\n}\\n')); if (!m) throw new Error(name + ' not found'); return m[0]; };
const shareKey = 'test-share-key';
const binStr = bytes => String.fromCharCode(...bytes);
const hexOf  = bin => Array.from(bin, c => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');
const authTag = eval('(' + pick('authTag') + ')');
const verifiedAnswer = eval('(' + pick('verifiedAnswer') + ')');
let fails = 0;
const check = (name, ok) => { console.log((ok ? 'PASS ' : 'FAIL ') + name); if (!ok) fails++; };
(async () => {
  const oid = hexOf(binStr([0x00, 0x7f, 0x80, 0xff, ...Array.from({ length: 16 }, (_, i) => i)]));
  check('offer tag matches the camera vector',
        await authTag('offer', oid, 'v=0\r\na=x-raptor-stream:1\r\n') === 'c567d745afd69d23e0d997ba97d4af319f7733e286e6a93553035450de6ef964');
  const ans = 'v=0\r\nm=video 9 UDP/TLS/RTP/SAVPF 96\r\n';
  const tag = crypto.createHmac('sha256', shareKey).update('answer\n' + oid + '\n' + ans).digest('hex');
  check('signed answer verified, auth line removed',
        await verifiedAnswer(oid, ans + 'a=x-raptor-auth:' + tag + '\r\n') === ans);
  check('unsigned answer refused', await verifiedAnswer(oid, ans) === null);
  check('answer signed for another offer refused',
        await verifiedAnswer(oid.replace(/^00/, '01'), ans + 'a=x-raptor-auth:' + tag + '\r\n') === null);
  check('altered answer refused',
        await verifiedAnswer(oid, ans.replace('96', '97') + 'a=x-raptor-auth:' + tag + '\r\n') === null);
  process.exit(fails ? 1 : 0);
})();
