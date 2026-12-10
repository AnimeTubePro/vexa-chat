/* ═════════════════════════════════════════════════════════════════════
   VEXA OWNER PANEL X — owner.js v1.0 (v7.4.0 FULL REBUILD · ES2023)
   ─────────────────────────────────────────────────────────────────
   Pura panel scratch se likha — same features, modern code:
   • class-based, #private state, async/await, ?., ??, template literals
   • 13 tabs: dash/users/posts/reels/reports/help/passsend/promo/announce/
     version/recovery/audit/files (Files & Temp manager)
   • Hardened rules (legacy se carried):
     (1) user node pe poora .set() kabhi nahi — EXACT-path .update()
     (2) profile missing → silent auto-repair (#uExist/#uRepair)
     (3) multi-path writes = EK atomic db.ref().update(ups)
     (4) har staff action → uid-tail toast + auditLog push
     (5) login-loop fix: NAMED Firebase app 'VexaPanelApp' (alag persistence)
   ═════════════════════════════════════════════════════════════════════ */
'use strict';

/* ── helpers ── */
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const ago = (ts) => {
  if (!ts) return '—';
  const m = Math.floor((Date.now() - ts) / 60000);
  if (m < 1) return 'abhi';
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h`;
  const d = Math.floor(h / 24);
  if (d < 30) return `${d}d`;
  return new Date(ts).toLocaleDateString();
};
const frErr = (e) => {
  const m = e?.message || String(e || 'error');
  if (/PERMISSION_DENIED|permission/i.test(m)) return 'Permission denied — database rules check karo';
  if (/auth\/invalid-credential|wrong-password|user-not-found/i.test(m)) return 'Galat email ya password';
  if (/auth\/too-many/i.test(m)) return 'Bahut attempts — thodi der baad';
  if (/auth\/network/i.test(m)) return 'Network error — internet check karo';
  return m;
};
function copy(t, msg = 'Copy ho gaya') {
  try { navigator.clipboard.writeText(String(t)); toast(` ${msg}`, true); }
  catch { toast(String(t), false); }
}
function toast(msg, ok) {
  const w = $('toasts');
  const d = document.createElement('div');
  d.className = 'toast' + (ok === false ? ' terr' : ok === true ? ' tok' : '');
  d.textContent = msg;
  w.appendChild(d);
  setTimeout(() => d.classList.add('out'), 3600);
  setTimeout(() => { try { w.removeChild(d); } catch {} }, 4100);
}
const tail = (uid) => `<span class="mono" style="font-size:10px">${esc(String(uid).slice(0, 10))}…</span>`;
const LVL = { moderator: 1, admin: 2, owner: 3 };
const userBadges = (v) =>
  (v.banned ? '<span class="badge b-dn">BANNED</span>' : '')
  + (v.repaired ? '<span class="badge">REPAIRED</span>' : '')
  + (v.tempRecovery ? '<span class="badge">TEMP</span>' : '');

/* ═════════════════ PANEL CLASS ═════════════════ */
class VexaOwnerPanel {
  ROLE = 'owner';
  myUid = null; me = null; myRole = null;
  db = null; auth = null; #app = null; #cfg = null;
  #usersCache = {}; #usersAll = null; #dups = {}; #uq = ''; #missing = null;
  #postsAll = null; #reelsAll = null; #repAll = null; #helpAll = null;
  #promoAll = null; #promoCfg = null; #ver = null;
  #recAll = null; #recq = ''; #audAll = null;
  #pwUsers = null; #pw = null; #pwLastUid = null; #pwTempNew = null;
  #pwTgt = 'main'; #pwTgtList = []; #pwArm = null;
  #pwAll = null; #pwAllShow = false;
  #tab = 'dash';
  #pfItems = []; #pfRefs = null; #pfBusy = false;

  constructor() {
    /* v7.3.0: keys config/ (window.VEXA_CFG) se — obfuscated public web keys */
    this.#cfg = { firebase: window.VEXA_CFG?.fb || {} };
    /* login-loop FIX: NAMED app 'VexaPanelApp' — main app se alag persistence key */
    this.#app = firebase.apps.find((a) => a.name === 'VexaPanelApp') || firebase.initializeApp(this.#cfg.firebase, 'VexaPanelApp');
    this.auth = this.#app.auth();
    this.db = this.#app.database();
  }

  /* ── theme (dark/light, localStorage persist) ── */
  themeToggle() {
    const cur = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.theme = cur;
    try { localStorage.setItem('opx-theme', cur); } catch {}
    toast(cur === 'light' ? ' Light theme ON' : ' Dark theme ON', true);
  }

  /* ── auth + role gate ── */
  init() {
    this.auth.onAuthStateChanged(async (u) => {
      const gate = $('gate'), app = $('app');
      if (!u) { gate.classList.remove('hidden'); app.classList.add('hidden'); this.#gtShow(''); return; }
      try {
        const s = await this.db.ref(`users/${u.uid}`).get();
        const v = s?.exists() ? s.val() : null;
        if (v?.role !== this.ROLE) {
          gate.classList.remove('hidden'); app.classList.add('hidden');
          this.#gtShow(` Ye account "${String(v?.role || 'no-role')}" hai — OWNER panel ke liye authorized nahi. Sahi panel kholo.`);
          try { await this.auth.signOut(); } catch {}
          return;
        }
        this.myUid = u.uid; this.me = v || {}; this.myRole = v.role;
        gate.classList.add('hidden'); app.classList.remove('hidden');
        $('pWho').textContent = `@${v.username || u.uid.slice(0, 8)} · ${v.email || ''}`;
        this.buildTabs(); this.tab('dash');
        toast(` OWNER console ready — @${v.username || '?'}`, true);
      } catch (e) {
        gate.classList.remove('hidden'); app.classList.add('hidden');
        this.#gtShow(` ${frErr(e)}`);
      }
    });
  }
  /* gate states — pehle "session check" dikhta hai; login form tabhi jab session confirm ho */
  #gtShow(err) {
    if ($('gtWait')) $('gtWait').style.display = 'none';
    if ($('gtForm')) $('gtForm').style.display = 'block';
    if ($('gtErr') && err != null) $('gtErr').textContent = err;
  }
  async login() {
    const em = ($('gtEm').value || '').trim(), pw = $('gtPw').value || '';
    const b = $('gtBtn'), er = $('gtErr');
    if (!em || !pw) { er.textContent = 'Email + password dono daalo'; return; }
    b.disabled = true; b.textContent = 'Verify ho raha…'; er.textContent = '';
    try { await this.auth.signInWithEmailAndPassword(em, pw); }
    catch (e) { er.textContent = ` ${frErr(e)}`; b.disabled = false; b.textContent = 'Login as Owner'; }
  }
  logout() { this.auth.signOut().then(() => location.reload()); }

  /* ── tabs ── */
  TABS = [
    { id: 'dash', label: 'Dashboard', min: 1 }, { id: 'users', label: 'Users', min: 1 },
    { id: 'posts', label: 'Posts', min: 1 }, { id: 'reels', label: 'Reels', min: 1 },
    { id: 'reports', label: 'Reports', min: 1 }, { id: 'help', label: 'Help', min: 1 },
    { id: 'passsend', label: 'Pass Send', min: 2 }, { id: 'promo', label: 'Promo', min: 2 },
    { id: 'announce', label: 'Announce', min: 2 }, { id: 'version', label: 'Version', min: 2 },
    { id: 'recovery', label: 'Recovery', min: 3 }, { id: 'audit', label: 'Audit', min: 3 },
    { id: 'files', label: 'Files & Temp', min: 3 },
  ];
  buildTabs() {
    const lv = LVL[this.myRole] || 0;
    $('tabbar').innerHTML = this.TABS.filter((t) => lv >= t.min).map((t) => {
      const count = ['promo', 'help', 'reports'].includes(t.id)
        ? `<span class="pcount" id="${t.id === 'reports' ? 'repCount' : t.id === 'help' ? 'helpCount' : 'promoCount'}" style="display:none">0</span>` : '';
      return `<button class="tp" id="tp_${t.id}" onclick="OP.tab('${t.id}')">${t.label}${count}</button>`;
    }).join('');
  }
  tab(id) {
    this.#tab = id;
    document.querySelectorAll('.tp').forEach((x) => x.classList.remove('on'));
    $('tp_' + id)?.classList.add('on');
    const map = { dash: 'loadStats', users: 'loadUsers', posts: 'loadPosts', reels: 'loadReels', reports: 'loadReports', help: 'loadHelp', promo: 'loadPromo', announce: 'loadAnnounce', version: 'loadVersion', recovery: 'loadRecovery', passsend: 'loadPassSend', audit: 'loadAudit', files: 'pfRender' };
    if (map[id]) this[map[id]]();
  }
  badge(id, n) {
    const el = $(id); if (!el) return;
    if (n > 0) { el.textContent = n > 99 ? '99+' : n; el.style.display = 'inline-block'; }
    else el.style.display = 'none';
  }

  /* ── ui ── */
  modal(title, body, btns) {
    $('mCard').innerHTML = `<div class="mtitle">${title}</div>${body}<div class="mbtns">${btns || '<button class="btn" onclick="OP.mClose()">Band karo</button>'}</div>`;
    $('mWrap').classList.add('show');
  }
  mClose() { $('mWrap').classList.remove('show'); }

  /* ── audit ── */
  audit(action, target, detail) {
    try {
      this.db.ref('auditLog').push({
        at: Date.now(), by: this.myUid, byName: this.me?.username || '', role: this.myRole || this.ROLE,
        action: String(action).slice(0, 40), target: String(target || '').slice(0, 60), detail: String(detail || '').slice(0, 140),
      }).catch(() => {});
    } catch {}
  }

  /* ── user existence + auto-repair (hardened) ── */
  async #uExist(uid, noask) {
    const s = await this.db.ref(`users/${uid}`).get();
    if (s?.exists()) return s.val();
    if (noask) throw { message: 'Profile missing — pehle REPAIR karo' };
    return this.#uRepair(uid);
  }
  async #uRepair(uid) {
    await this.db.ref(`users/${uid}`).update({
      username: 'user' + String(uid).slice(0, 6), displayName: 'User', email: '', dob: '', profilePhoto: '', bio: '',
      vip: false, verified: false, role: 'user', banned: false, appVer: '2.0.1', createdAt: Date.now(),
      recovery: { lockUntil: 0 }, settings: { profileDesign: 'modern' }, repaired: true, repairedAt: Date.now(), repairedBy: `panel-${this.ROLE}`,
    });
    const s = await this.db.ref(`users/${uid}`).get();
    if (!s?.exists()) throw { message: 'REPAIR FAIL — database rules check karo' };
    toast(` Profile auto-repair: ${String(uid).slice(0, 10)}… (user Firebase me tha — node missing tha, ab ban gaya)`, true);
    return s.val();
  }
  async userRepairOpen(uid) {
    try { await this.#uRepair(uid); this.userModal(uid); }
    catch (e) { toast(` ${frErr(e)}`, false); }
  }

  /* ── dup-email badges ── */
  #dupsBadges() {
    const dm = {};
    (this.#usersAll || []).forEach((r) => { const em = (r.v.email || '').toLowerCase(); if (em) dm[em] = (dm[em] || 0) + 1; });
    this.#dups = dm;
  }
  #dupBadge(v) {
    const em = (v.email || '').toLowerCase();
    return (em && this.#dups[em] > 1) ? '<span class="badge">DUP-EMAIL</span>' : '';
  }

  /* ── user modal + ops (hardened) ── */
  async userModal(uid) {
    const s0 = await this.db.ref(`users/${uid}`).get();
    if (!s0?.exists()) {
      const mh = `<div class="snote"> Is UID ka profile node RTDB me nahi mila — par user <b>Firebase AUTH me ho sakta hai</b> (purana / partial signup).<br><span class="mono" style="font-size:10px">UID: ${esc(uid)}</span></div>`
        + `<div class="fld"><button class="btn bg bfull" onclick="OP.userRepairOpen('${uid}')">REPAIR &amp; MANAGE</button></div>`
        + '<div class="snote mt8"> Repair = minimal profile banega (upsert — kuch overwrite nahi) + REPAIRED marker. Missing Scan se SAB missing profiles ek saath repair hote hain.</div>';
      return this.modal(` USER (missing): ${String(uid).slice(0, 10)}…`, mh);
    }
    const v = s0.val(); this.#usersCache[uid] = v;
    const isOwner = (LVL[this.myRole] || 0) >= 3;
    let h = `<div class="snote">@${esc(v.username || '?')} · ${esc(v.email || '—')}${this.#dupBadge(v)}${userBadges(v)}`
      + `<br><span class="mono" style="font-size:10px">UID: ${esc(uid)}</span> <button class="btn bsm" onclick="copy('${uid}','UID copy')">Copy UID</button></div>`;
    h += '<div class="acts">'
      + (LVL[this.myRole] >= 2 ? `<button class="btn bp bsm" onclick="OP.uGrant('${uid}')">Grant / Edit (atomic)</button>` : '')
      + `<button class="btn ${v.banned ? 'bg' : 'bd'} bsm" onclick="OP.uToggle('${uid}','banned',${!v.banned})">${v.banned ? 'Unban' : 'Ban'}</button>`
      + `<button class="btn bw bsm" onclick="OP.uWarn('${uid}')">Warn</button>`
      + (LVL[this.myRole] >= 2 ? `<button class="btn bp bsm" onclick="OP.pwOpen('${uid}')">Pass Send</button>` : '');
    if (isOwner) {
      h += `<button class="btn bp bsm" onclick="OP.uRole('${uid}')">Role Set</button>`
        + `<button class="btn bd bsm" onclick="OP.uDelete('${uid}')">Delete User</button>`;
    }
    h += '</div>';
    h += `<div class="snote mt8">Joined: ${ago(v.createdAt)} · App ver: ${esc(v.appVer || '—')} · Posts: ${v.postCount || 0} · VIP: ${v.vip ? 'YES' : 'no'} · Verified: ${v.verified ? 'YES' : 'no'} · Role: ${esc(v.role || 'user')}</div>`;
    if (LVL[this.myRole] >= 2) {
      h += '<div class="snote mt8"> Grant/Edit — VIP + Verified + Ban' + (isOwner ? ' + Role' : '') + ' SAB ek hi ATOMIC update me. Beech me kuch aur touch nahi hoga.</div>';
    }
    if (v.securityEvents) {
      h += '<div class="sechead">Recent security events</div>';
      Object.values(v.securityEvents).sort((a, b) => (b.at || 0) - (a.at || 0)).slice(0, 6)
        .forEach((e2) => { h += `<div class="cmeta">${esc(e2.type || '?')} · ${esc(e2.device || '')} · ${ago(e2.at)}</div>`; });
    }
    this.modal(` USER: @${esc(v.username || '?')}`, h);
  }
  async uGrant(uid) {
    const v = await this.#uExist(uid);
    const isOwner = (LVL[this.myRole] || 0) >= 3;
    const chk = (id, label, desc, on) => `<label class="chkrow"><input type="checkbox" id="${id}"${on ? ' checked' : ''}><span class="ckl">${label}</span><span class="ckd">${desc}</span></label>`;
    const h = `<div class="snote mb8"> @${esc(v.username || '?')} — changes EK ATOMIC update me jayenge (koi race nahi, beech me kuch aur touch nahi).</div>`
      + chk('ugVip', 'VIP', 'VIP badge + VIP themes', !!v.vip)
      + chk('ugVer', 'Verified', 'blue tick profile pe', !!v.verified)
      + chk('ugBan', 'Banned', 'login block + feed block', !!v.banned)
      + (isOwner ? '<div class="fld"><label class="flbl">Role (owner-only)</label><select class="inp" id="ugRole"><option value="">— change na karo —</option><option value="user">user</option><option value="moderator">moderator</option><option value="admin">admin</option><option value="owner">owner</option></select></div>' : '')
      + '<div class="fld"><label class="flbl">Note (user ki notification me jayega)</label><input class="inp" id="ugNote" placeholder="e.g. giveaway winner — VIP 30d" maxlength="120"></div>'
      + `<div class="fld"><button class="btn bg bfull" onclick="OP.uGrantSave('${uid}')">ATOMIC SAVE</button></div>`;
    this.modal(` GRANT / EDIT — @${esc(v.username || '?')}`, h);
  }
  async uGrantSave(uid) {
    try {
      const v = await this.#uExist(uid, true);
      const ups = {}, chg = [];
      const nv = $('ugVip').checked;
      if (nv !== !!v.vip) { ups[`users/${uid}/vip`] = nv; chg.push(`VIP=${nv ? 'ON' : 'OFF'}`); }
      const ne = $('ugVer').checked;
      if (ne !== !!v.verified) { ups[`users/${uid}/verified`] = ne; chg.push(`Verified=${ne ? 'ON' : 'OFF'}`); }
      const nb = $('ugBan').checked;
      if (nb !== !!v.banned) { ups[`users/${uid}/banned`] = nb; chg.push(`Banned=${nb ? 'ON' : 'OFF'}`); }
      const re = $('ugRole');
      if (re?.value) { ups[`users/${uid}/role`] = re.value; chg.push(`role=${re.value}`); }
      if (!chg.length) return toast('Kuch change nahi hua', false);
      await this.db.ref().update(ups);
      const note = ($('ugNote').value || '').trim();
      try { await this.db.ref(`notifs/${uid}/notifications`).push({ type: 'staff_grant', title: ' Account Update', body: 'Staff ne account update kiya: ' + chg.join(', ') + (note ? ` — ${note.slice(0, 100)}` : ''), read: false, at: Date.now(), by: this.myUid }); } catch {}
      this.audit('grant', uid, chg.join(','));
      toast(` Atomic save: ${chg.join(', ')} — ${tail(uid)}`, true);
      this.mClose(); this.userModal(uid);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }
  async uToggle(uid, key, val) {
    try {
      await this.#uExist(uid, true);
      await this.db.ref().update({ [`users/${uid}/${key}`]: val });
      this.audit(key === 'banned' ? 'ban' : `toggle:${key}`, uid, String(val));
      toast((val ? ' Ban' : ' Unban') + ` ho gaya — ${tail(uid)}`, true);
      this.loadUsers(this.#uq, true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }
  async uWarn(uid) {
    let msg = prompt(' Warning message (user ki notification me jayega):');
    if (msg === null) return;
    msg = String(msg).trim();
    if (!msg) return toast('Message khali hai', false);
    try {
      await this.#uExist(uid, true);
      await this.db.ref(`notifs/${uid}/notifications`).push({ type: 'warn', title: ' Staff Warning', body: msg.slice(0, 200), read: false, at: Date.now(), by: this.myUid });
      this.audit('warn', uid, msg.slice(0, 80));
      toast(` Warning bhej di — ${tail(uid)}`, true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }
  async uRole(uid) {
    let r = prompt(' Naya role (user / moderator / admin / owner):');
    if (r === null) return;
    r = String(r).trim().toLowerCase();
    if (!['user', 'moderator', 'admin', 'owner'].includes(r)) return toast('Invalid role', false);
    try {
      await this.#uExist(uid, true);
      await this.db.ref(`users/${uid}/role`).set(r);
      this.audit('role', uid, r);
      toast(` Role set: ${r} — ${tail(uid)}`, true);
      this.userModal(uid);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }
  async uDelete(uid) {
    if (!confirm(' DELETE user profile? (Firebase AUTH user nahi — sirf RTDB profile + uska data)')) return;
    const p = prompt('Confirm karne ke liye "DELETE" type karo:');
    if (p !== 'DELETE') return toast('Cancel — confirm nahi hua', false);
    try {
      await this.#uExist(uid, true);
      await this.db.ref(`users/${uid}`).remove();
      this.audit('delete', uid, 'profile removed');
      toast(` Profile delete — ${tail(uid)}`, true);
      this.loadUsers(this.#uq, true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }
  async uScanMissing() {
    const c = $('tabContent');
    c.innerHTML = '<div class="empt"><div class="ei">…</div>Scan chal raha hai — usernames index vs users/…</div>';
    try {
      const us = await this.db.ref('users').get();
      const have = {}; us?.forEach((x) => { have[x.key] = 1; });
      const un = await this.db.ref('usernames').get();
      const missing = [];
      un?.forEach((x) => { const uid = x.val(); if (uid && typeof uid === 'string' && !have[uid]) missing.push({ u: x.key, uid }); });
      if (!missing.length) {
        c.innerHTML = '<div class="empt"><div class="ei">✓</div>Sab clean — koi missing profile nahi (usernames index vs users/)</div>';
        return toast(' Sab clean — koi missing profile nahi', true);
      }
      this.#missing = missing;
      let h = `<div class="snote mb8"> <b>${missing.length} missing profiles</b> mile — usernames index me hai par users/ node nahi. Repair = minimal shell (kuch overwrite nahi hota).</div><div class="card" style="max-height:300px;overflow:auto">`;
      missing.slice(0, 60).forEach((m) => { h += `<div class="cmeta mono">@${esc(m.u)} → ${esc(String(m.uid).slice(0, 12))}…</div>`; });
      h += `</div><div class="fld"><button class="btn bg bfull" onclick="OP.uScanFix()">SAB REPAIR (${missing.length}) — ek atomic batch me</button></div>`;
      c.innerHTML = h;
    } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; }
  }
  async uScanFix() {
    const ms = this.#missing || [];
    if (!ms.length) return;
    try {
      const ups = {};
      ms.forEach((m) => { ups[`users/${m.uid}`] = { username: m.u, displayName: m.u, email: '', dob: '', profilePhoto: '', bio: '', vip: false, verified: false, role: 'user', banned: false, appVer: '2.0.1', createdAt: Date.now(), recovery: { lockUntil: 0 }, settings: { profileDesign: 'modern' }, repaired: true, repairedAt: Date.now(), repairedBy: 'panel-scan' }; });
      await this.db.ref().update(ups);
      this.audit('missing_scan_repair', `${ms.length} users`, 'panel-scan batch');
      toast(` ${ms.length} profiles repair ho gaye (atomic batch)`, true);
      this.loadUsers('', true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }

  /* ── DASHBOARD ── */
  async loadStats() {
    const c = $('tabContent');
    c.innerHTML = '<div class="empt"><div class="ei">…</div>Stats load ho rahe…</div>';
    try {
      const [us, ps, rs, rq, hp, rp, va] = await Promise.all([
        this.db.ref('users').get(),
        this.db.ref('posts').get(),
        this.db.ref('reels').get(),
        this.db.ref('promotionRequests').limitToLast(200).get(),
        this.db.ref('helpRequests').limitToLast(200).get(),
        this.db.ref('reports').limitToLast(200).get(),
        this.db.ref('versionApp/latest').get(),
      ]);
      let tot = 0, vip = 0, ban = 0, staff = 0;
      this.#usersCache = {}; this.#usersAll = [];
      us?.forEach((x) => {
        const v = x.val() || {}; tot++;
        this.#usersCache[x.key] = v;
        if (v.vip) vip++; if (v.banned) ban++; if (v.role && v.role !== 'user') staff++;
        this.#usersAll.push({ k: x.key, v });
      });
      this.#dupsBadges();
      let npost = 0; ps?.forEach(() => npost++);
      let nreel = 0; rs?.forEach(() => nreel++);
      let npend = 0; rq?.forEach((x) => { if ((x.val() || {}).status === 'pending') npend++; });
      let nhelp = 0; hp?.forEach((x) => { if (((x.val() || {}).status || 'open') === 'open') nhelp++; });
      let nrep = 0; rp?.forEach((x) => { if (((x.val() || {}).status || 'open') === 'open') nrep++; });
      const vv = va?.val() || {};
      const stat = (n, l) => `<div class="stat"><div class="sn">${n}</div><div class="sl">${l}</div></div>`;
      c.innerHTML = `<div class="statgrid">${stat(tot, 'Users')}${stat(vip, 'VIP')}${stat(ban, 'Banned')}${stat(staff, 'Staff')}${stat(npost, 'Posts')}${stat(nreel, 'Reels')}${stat(nrep, 'Reports open')}${stat(nhelp, 'Help open')}</div>`
        + `<div class="stat mt8">${stat(npend, 'Promo pending')}</div>`
        + (va?.exists() ? `<div class="snote mt8"> Live version: <b class="mono">${esc(vv.ver || '—')}</b>${vv.note ? ' · ' + esc(vv.note) : ''}</div>` : '')
        + `<div class="snote mt8"> Users tab → Missing Scan (gum profiles repair) · Pass Send tab → password/temp id bhejo${(LVL[this.myRole] || 0) >= 3 ? ' · Files &amp; Temp tab → orphan files + sab temp passwords' : ''}</div>`;
      this.badge('repCount', nrep); this.badge('helpCount', nhelp); this.badge('promoCount', npend);
    } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; }
  }

  /* ── USERS ── */
  async loadUsers(q, force) {
    const c = $('tabContent');
    if (force || !this.#usersAll) {
      c.innerHTML = '<div class="empt"><div class="ei">…</div>Users load…</div>';
      try {
        const s = await this.db.ref('users').get();
        this.#usersCache = {}; this.#usersAll = [];
        s?.forEach((x) => { const v = x.val() || {}; this.#usersCache[x.key] = v; this.#usersAll.push({ k: x.key, v }); });
        this.#dupsBadges();
      } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; return; }
    }
    q = (q == null) ? (this.#uq || '') : String(q).toLowerCase();
    this.#uq = q;
    const list = this.#usersAll.filter((r) => {
      if (!q) return true;
      const v = r.v || {};
      return (v.username || '').toLowerCase().includes(q) || (v.displayName || '').toLowerCase().includes(q)
        || (v.email || '').toLowerCase().includes(q) || r.k.toLowerCase().includes(q);
    });
    let h = `<div class="snote mb8"> ${list.length} users${q ? ` (filter: "${esc(q)}")` : ''} — card pe tap = manage</div>`
      + `<div class="searchrow"><input class="inp" id="uQ" placeholder="Username / email / UID…" value="${esc(q)}" onkeydown="if(event.key==='Enter')OP.loadUsers(document.getElementById('uQ').value)"><button class="btn bp" onclick="OP.loadUsers(document.getElementById('uQ').value)">Search</button></div>`
      + '<div class="fld mb8"><button class="btn bw bfull" onclick="OP.uScanMissing()">MISSING SCAN — usernames index vs users/ (gum profiles repair)</button></div>';
    if (!list.length) h += '<div class="empt"><div class="ei">…</div>Koi user nahi mila</div>';
    list.slice(0, 60).forEach((r) => {
      const v = r.v, uid = r.k;
      const ico = v.banned ? '🚫' : v.vip ? '👑' : v.tempRecovery ? '🕒' : '👤';
      h += `<div class="card tap" onclick="OP.userModal('${uid}')"><div class="crow"><div class="cico">${ico}</div><div class="cinfo">`
        + `<div class="cname">@${esc(v.username || '?')}${v.verified ? ' <span style="color:var(--ok)">✓</span>' : ''}${v.vip ? ' 👑' : ''}${this.#dupBadge(v)}${userBadges(v)}</div>`
        + `<div class="cmeta">${esc(v.email || '—')} · ${esc(v.displayName || '')} · <span class="mono" style="font-size:10px">${esc(String(uid).slice(0, 10))}…</span></div>`
        + '</div></div></div>';
    });
    if (list.length > 60) h += `<div class="sm mut">+${list.length - 60} more — search use karo</div>`;
    c.innerHTML = h;
  }
  /* ── POSTS ── */
  async loadPosts(force) {
    const c = $('tabContent');
    if (force || !this.#postsAll) {
      c.innerHTML = '<div class="empt"><div class="ei">…</div>Posts load…</div>';
      try {
        const s = await this.db.ref('posts').limitToLast(150).get();
        const arr = []; s?.forEach((x) => arr.push({ id: x.key, v: x.val() || {} }));
        arr.reverse(); this.#postsAll = arr;
      } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; return; }
    }
    let h = `<div class="snote mb8"> Latest ${Math.min(this.#postsAll.length, 80)} posts — harmful content delete kar sakte ho (LVL2+)</div>`;
    if (!this.#postsAll.length) h += '<div class="empt"><div class="ei">…</div>Koi post nahi</div>';
    this.#postsAll.slice(0, 80).forEach((r) => {
      const v = r.v;
      const txt = String(v.text || v.caption || '').slice(0, 90);
      const lk = (v.likes && typeof v.likes === 'object') ? Object.keys(v.likes).length : (v.likesCount || 0);
      h += `<div class="card"><div class="crow"><div class="cico">🖼️</div><div class="cinfo">`
        + `<div class="cname" style="font-size:12.5px">${esc(txt || '(media post)')}</div>`
        + `<div class="cmeta">by <span class="mono">${esc(String(v.uid || v.userId || '?').slice(0, 10))}…</span> · ${ago(v.createdAt)} · ❤️ ${lk}</div>`
        + '<div class="acts">' + (LVL[this.myRole] >= 2 ? `<button class="btn bd bsm" onclick="OP.postDel('${r.id}')">Delete</button>` : '') + '</div>'
        + '</div></div></div>';
    });
    c.innerHTML = h;
  }
  async postDel(pid) {
    if (!confirm(' Post delete?')) return;
    try {
      await this.db.ref(`posts/${pid}`).remove();
      this.audit('post_del', pid, '');
      toast(` Post delete: ${String(pid).slice(0, 10)}…`, true);
      this.loadPosts(true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }

  /* ── REELS MOD ── */
  async loadReels(force) {
    const c = $('tabContent');
    if (force || !this.#reelsAll) {
      c.innerHTML = '<div class="empt"><div class="ei">…</div>Reels load…</div>';
      try {
        const s = await this.db.ref('reels').limitToLast(150).get();
        const arr = []; s?.forEach((x) => arr.push({ id: x.key, v: x.val() || {} }));
        arr.reverse(); this.#reelsAll = arr;
      } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; return; }
    }
    let h = `<div class="snote mb8"> Latest ${Math.min(this.#reelsAll.length, 80)} reels — delete (LVL2) ya featured promo mark (LVL2)</div>`;
    if (!this.#reelsAll.length) h += '<div class="empt"><div class="ei">…</div>Koi reel nahi</div>';
    this.#reelsAll.slice(0, 80).forEach((r) => {
      const v = r.v;
      const cap = String(v.caption || v.text || '').slice(0, 80);
      h += `<div class="card"><div class="crow"><div class="cico">🎬</div><div class="cinfo">`
        + `<div class="cname" style="font-size:12.5px">${esc(cap || '(reel)')}${v.featured ? ' <span class="badge">FEATURED</span>' : ''}</div>`
        + `<div class="cmeta">by <span class="mono">${esc(String(v.uid || '?').slice(0, 10))}…</span> · ${ago(v.createdAt)} · ❤️ ${v.likesCount || 0} · 💬 ${v.commentsCount || 0}</div>`
        + '<div class="acts">' + (LVL[this.myRole] >= 2
          ? `<button class="btn bd bsm" onclick="OP.reelDel('${r.id}')">Delete</button><button class="btn bw bsm" onclick="OP.reelPromo('${r.id}')">${v.featured ? 'Un-feature' : 'Feature promo'}</button>` : '')
        + '</div></div></div></div>';
    });
    c.innerHTML = h;
  }
  async reelDel(rid) {
    if (!confirm(' Reel delete?')) return;
    try {
      await this.db.ref(`reels/${rid}`).remove();
      this.audit('reel_del', rid, '');
      toast(` Reel delete: ${String(rid).slice(0, 10)}…`, true);
      this.loadReels(true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }
  async reelPromo(rid) {
    const r = (this.#reelsAll || []).find((x) => x.id === rid);
    const feat = r?.v.featured;
    try {
      await this.db.ref(`reels/${rid}/featured`).set(!feat);
      await this.db.ref(`reels/${rid}/featuredAt`).set(Date.now());
      this.audit('reel_promo', rid, feat ? 'un-featured' : 'featured');
      toast((feat ? ' Feature hatadi' : ' Reel featured — feed me highlight hoga') + ` — ${String(rid).slice(0, 10)}…`, true);
      this.loadReels(true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }

  /* ── REPORTS ── */
  async loadReports(force) {
    const c = $('tabContent');
    if (force || !this.#repAll) {
      c.innerHTML = '<div class="empt"><div class="ei">…</div>Reports load…</div>';
      try {
        const s = await this.db.ref('reports').limitToLast(200).get();
        const arr = []; s?.forEach((x) => arr.push({ id: x.key, v: x.val() || {} }));
        arr.sort((a, b) => ((a.v.status === 'open' ? 0 : 1) - (b.v.status === 'open' ? 0 : 1)) || ((b.v.at || b.v.createdAt || 0) - (a.v.at || a.v.createdAt || 0)));
        this.#repAll = arr;
      } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; return; }
    }
    const open = this.#repAll.filter((r) => (r.v.status || 'open') === 'open').length;
    let h = `<div class="snote mb8"> Reports — ${open} open / ${this.#repAll.length} total</div>`;
    if (!this.#repAll.length) h += '<div class="empt"><div class="ei">…</div>Koi report nahi</div>';
    this.#repAll.slice(0, 80).forEach((r) => {
      const v = r.v, st = v.status || 'open';
      h += `<div class="card"><div class="crow"><div class="cico">${st === 'open' ? '🚩' : '✅'}</div><div class="cinfo">`
        + `<div class="cname" style="font-size:12.5px">${esc(v.type || v.reason || 'report')}${st !== 'open' ? ` <span class="badge">${esc(st.toUpperCase())}</span>` : ''}</div>`
        + `<div class="cmeta">${esc(String(v.details || v.body || '').slice(0, 110))}</div>`
        + `<div class="cmeta">by <span class="mono">${esc(String(v.by || v.reporter || '?').slice(0, 10))}…</span> · target: <span class="mono">${esc(String(v.target || v.targetUid || '?').slice(0, 10))}…</span> · ${ago(v.at || v.createdAt)}</div>`
        + '<div class="acts">'
        + (st === 'open' ? `<button class="btn bg bsm" onclick="OP.repResolve('${r.id}')">Resolve</button>` : '')
        + ((v.target || v.targetUid) ? `<button class="btn bsm" onclick="OP.repTarget('${esc(v.target || v.targetUid)}')">Target user</button>` : '')
        + '</div></div></div></div>';
    });
    c.innerHTML = h;
  }
  async repResolve(rid) {
    try {
      await this.db.ref(`reports/${rid}`).update({ status: 'resolved', resolvedBy: this.myUid, resolvedAt: Date.now() });
      this.audit('report_resolve', rid, '');
      toast(` Report resolved — ${String(rid).slice(0, 10)}…`, true);
      this.loadReports(true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }
  repTarget(uid) { this.userModal(uid); }

  /* ── HELP REQUESTS ── */
  async loadHelp(force) {
    const c = $('tabContent');
    if (force || !this.#helpAll) {
      c.innerHTML = '<div class="empt"><div class="ei">…</div>Help requests load…</div>';
      try {
        const s = await this.db.ref('helpRequests').limitToLast(200).get();
        const arr = []; s?.forEach((x) => arr.push({ id: x.key, v: x.val() || {} }));
        arr.sort((a, b) => ((a.v.status === 'open' ? 0 : 1) - (b.v.status === 'open' ? 0 : 1)) || ((b.v.at || 0) - (a.v.at || 0)));
        this.#helpAll = arr;
      } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; return; }
    }
    const open = this.#helpAll.filter((r) => (r.v.status || 'open') === 'open').length;
    let h = `<div class="snote mb8"> Help requests — ${open} open / ${this.#helpAll.length} total</div>`;
    if (!this.#helpAll.length) h += '<div class="empt"><div class="ei">…</div>Koi request nahi</div>';
    this.#helpAll.slice(0, 80).forEach((r) => {
      const v = r.v, st = v.status || 'open';
      h += `<div class="card"><div class="crow"><div class="cico">🆘</div><div class="cinfo">`
        + `<div class="cname" style="font-size:12.5px">${esc(v.subject || v.type || 'help')}</div>`
        + `<div class="cmeta">${esc(String(v.body || v.message || '').slice(0, 110))}</div>`
        + `<div class="cmeta">by <span class="mono">${esc(String(v.uid || '?').slice(0, 10))}…</span> · ${ago(v.at)}</div>`
        + '<div class="acts">' + (st === 'open' ? `<button class="btn bg bsm" onclick="OP.helpAct('${r.id}')">Resolve</button>` : `<span class="cmeta">resolved ${ago(v.resolvedAt)}</span>`) + '</div>'
        + '</div></div></div>';
    });
    c.innerHTML = h;
  }
  async helpAct(hid) {
    try {
      await this.db.ref(`helpRequests/${hid}`).update({ status: 'resolved', resolvedBy: this.myUid, resolvedAt: Date.now() });
      this.audit('help_resolve', hid, '');
      toast(` Help resolved — ${String(hid).slice(0, 10)}…`, true);
      this.loadHelp(true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }

  /* ── PROMO (paid promotion — ads ki jagah) ── */
  async loadPromo(force) {
    const c = $('tabContent');
    if (force || !this.#promoAll || !this.#promoCfg) {
      c.innerHTML = '<div class="empt"><div class="ei">…</div>Promo system load…</div>';
      try {
        const s = await this.db.ref('promotionRequests').limitToLast(200).get();
        const arr = []; s?.forEach((x) => arr.push({ id: x.key, v: x.val() || {} }));
        arr.sort((a, b) => ((a.v.status === 'pending' ? 0 : 1) - (b.v.status === 'pending' ? 0 : 1)) || ((b.v.requestedAt || 0) - (a.v.requestedAt || 0)));
        this.#promoAll = arr;
        const cf = await this.db.ref('config/promotion').get();
        this.#promoCfg = cf?.exists() ? cf.val() : {};
      } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; return; }
    }
    const cfg = this.#promoCfg || {};
    const pend = this.#promoAll.filter((r) => (r.v.status || 'pending') === 'pending');
    const pl = cfg.plans || {};
    const plan = (p, d) => `${esc((pl[p] && pl[p].name) || d)} — ${esc((pl[p] && pl[p].price) || '—')} / ${esc((pl[p] && pl[p].days) || '—')}d`;
    let h = `<div class="snote mb8"> <b>PAID PROMOTION</b> — ads ki jagah users apna content promote karte hain. Pending: <b>${pend.length}</b></div>`
      + `<div class="card"><div class="cname">PROMO PLANS <button class="btn bsm" onclick="OP.promoPlans()">Edit plans</button></div>`
      + `<div class="cmeta mt8">Plan 1: ${plan('p1', 'Starter')}</div>`
      + `<div class="cmeta">Plan 2: ${plan('p2', 'Grow')}</div>`
      + `<div class="cmeta">Plan 3: ${plan('p3', 'Max')}</div>`
      + `<div class="cmeta">Uptime: ${esc(cfg.uptime || '—')} views/day estimate</div></div>`
      + `<div class="sechead">Requests (${this.#promoAll.length})</div>`;
    if (!this.#promoAll.length) h += '<div class="empt"><div class="ei">…</div>Koi promo request nahi</div>';
    this.#promoAll.slice(0, 60).forEach((r) => {
      const v = r.v, st = v.status || 'pending';
      h += `<div class="card"><div class="crow"><div class="cico">${st === 'pending' ? '📣' : st === 'approved' ? '✅' : '🚫'}</div><div class="cinfo">`
        + `<div class="cname" style="font-size:12.5px">${esc(v.plan || 'plan?')} — @${esc(v.username || '?')}${st !== 'pending' ? ` <span class="badge">${esc(st.toUpperCase())}</span>` : ''}</div>`
        + `<div class="cmeta">“${esc(String(v.text || v.promoText || '').slice(0, 110))}”</div>`
        + `<div class="cmeta">by <span class="mono">${esc(String(v.uid || '?').slice(0, 10))}…</span> · ${ago(v.requestedAt)}</div>`
        + '<div class="acts">' + (st === 'pending'
          ? `<button class="btn bg bsm" onclick="OP.promoAct('${r.id}','approved')">Approve</button><button class="btn bd bsm" onclick="OP.promoAct('${r.id}','rejected')">Reject</button>` : '')
        + '</div></div></div></div>';
    });
    c.innerHTML = h;
  }
  async promoAct(rid, st) {
    try {
      const s = await this.db.ref(`promotionRequests/${rid}`).get();
      const v = s?.exists() ? s.val() : {};
      const ups = {
        [`promotionRequests/${rid}/status`]: st,
        [`promotionRequests/${rid}/reviewedBy`]: this.myUid,
        [`promotionRequests/${rid}/reviewedAt`]: Date.now(),
      };
      if (st === 'approved') {
        ups[`config/promotion/live/${rid}`] = { uid: v.uid || '', username: v.username || '', text: v.text || v.promoText || '', plan: v.plan || '', approvedAt: Date.now(), active: true };
        try { await this.db.ref(`notifs/${v.uid || ''}/notifications`).push({ type: 'promo', title: ' Promotion LIVE!', body: 'Aapki paid promotion approve ho gayi — ab feed me dikhegi.', read: false, at: Date.now(), by: this.myUid }); } catch {}
      } else {
        try { await this.db.ref(`notifs/${v.uid || ''}/notifications`).push({ type: 'promo', title: ' Promotion rejected', body: 'Aapki promotion request reject ho gayi. Detail ke liye support se baat karo.', read: false, at: Date.now(), by: this.myUid }); } catch {}
      }
      await this.db.ref().update(ups);
      this.audit('promo', rid, st);
      toast(` Promo ${st} — ${String(rid).slice(0, 10)}…`, true);
      this.loadPromo(true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }
  promoPlans() {
    const pl = (this.#promoCfg || {}).plans || {};
    const inp = (id, lbl, val) => `<div class="fld"><label class="flbl">${lbl}</label><input class="inp" id="${id}" value="${esc(val)}"></div>`;
    const pair = (n, p, d) => inp(`${n}n`, `PLAN ${n.slice(-1)} — name`, p) + `<div style="display:flex;gap:7px"><div class="fld" style="flex:1">${inp(`${n}p`, 'Price', d[0])}</div><div class="fld" style="flex:1">${inp(`${n}d`, 'Days', d[1])}</div></div>`;
    const h = '<div class="snote mb8"> Promo plans — users ko yahi dikhte hain (paid promotion pricing).</div>'
      + pair('pp1', (pl.p1 && pl.p1.name) || 'Starter', [(pl.p1 && pl.p1.price) || '₹49', (pl.p1 && pl.p1.days) || '3'])
      + pair('pp2', (pl.p2 && pl.p2.name) || 'Grow', [(pl.p2 && pl.p2.price) || '₹149', (pl.p2 && pl.p2.days) || '7'])
      + pair('pp3', (pl.p3 && pl.p3.name) || 'Max', [(pl.p3 && pl.p3.price) || '₹399', (pl.p3 && pl.p3.days) || '30'])
      + inp('ppUp', 'Uptime note (reach estimate)', (this.#promoCfg || {}).uptime || '~2000 views/day')
      + '<div class="fld"><button class="btn bg bfull" onclick="OP.promoSave()">SAVE PLANS</button></div>';
    this.modal(' PROMO PLANS', h);
  }
  async promoSave() {
    try {
      const g = (id) => ($(id).value || '').trim();
      const ups = {
        'config/promotion/plans/p1': { name: g('pp1n').slice(0, 30), price: g('pp1p').slice(0, 20), days: g('pp1d').slice(0, 10) },
        'config/promotion/plans/p2': { name: g('pp2n').slice(0, 30), price: g('pp2p').slice(0, 20), days: g('pp2d').slice(0, 10) },
        'config/promotion/plans/p3': { name: g('pp3n').slice(0, 30), price: g('pp3p').slice(0, 20), days: g('pp3d').slice(0, 10) },
        'config/promotion/uptime': g('ppUp').slice(0, 60),
        'config/promotion/updatedAt': Date.now(),
      };
      await this.db.ref().update(ups);
      this.audit('promo_plans', '', 'plans updated');
      toast(' Promo plans save ho gaye', true);
      this.mClose(); this.loadPromo(true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }

  /* ── ANNOUNCE ── */
  async loadAnnounce() {
    const c = $('tabContent');
    c.innerHTML = '<div class="empt"><div class="ei">…</div>Announce load…</div>';
    try {
      const an = await this.db.ref('config/announcement').get();
      const v = an?.exists() ? an.val() : {};
      const h = '<div class="snote mb8"> SAB users ko notification bhejo (ek atomic batch me) + config/announcement update.</div>'
        + (v.title ? `<div class="card"><div class="cname" style="font-size:12.5px">Current: ${esc(v.title)}</div><div class="cmeta">${esc(String(v.body || '').slice(0, 140))} · ${ago(v.at)}</div></div>` : '')
        + '<div class="fld"><label class="flbl">Title</label><input class="inp" id="anT" maxlength="80" placeholder="VEXA update aa gaya!"></div>'
        + '<div class="fld"><label class="flbl">Body</label><textarea class="txta" id="anB" maxlength="300" placeholder="Naya kya hai…"></textarea></div>'
        + '<div class="fld"><button class="btn bg bfull" onclick="OP.announceSend()">SEND TO ALL USERS</button></div>';
      c.innerHTML = h;
    } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; }
  }
  async announceSend() {
    const ti = ($('anT').value || '').trim();
    const bo = ($('anB').value || '').trim();
    if (!ti || !bo) return toast('Title + body dono daalo', false);
    if (!confirm(' SAB users ko bhejein?')) return;
    try {
      const us = await this.db.ref('users').get();
      const ups = {}; let n = 0;
      us?.forEach((x) => {
        const key = this.db.ref(`notifs/${x.key}/notifications`).push().key;
        if (key) { ups[`notifs/${x.key}/notifications/${key}`] = { type: 'announcement', title: ti.slice(0, 90), body: bo.slice(0, 200), read: false, at: Date.now(), by: this.myUid }; n++; }
      });
      ups['config/announcement'] = { title: ti, body: bo, at: Date.now(), by: this.myUid };
      await this.db.ref().update(ups);
      this.audit('announce', '', `${ti} — ${n} users`);
      toast(` ${n} users ko announce bhej diya (atomic batch)`, true);
      this.loadAnnounce();
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }

  /* ── VERSION TOOLS ── */
  async loadVersion(force) {
    const c = $('tabContent');
    if (force || !this.#ver) {
      c.innerHTML = '<div class="empt"><div class="ei">…</div>Version load…</div>';
      try {
        const s = await this.db.ref('versionApp').get();
        this.#ver = s?.exists() ? s.val() : {};
      } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; return; }
    }
    const v = this.#ver || {}, la = v.latest || {};
    const h = '<div class="snote mb8"> App version control — user ke app ko naya version force-update kar sakte ho.</div>'
      + `<div class="card"><div class="cname">LIVE: <span class="mono">${esc(la.ver || '—')}</span></div>`
      + `<div class="cmeta">${esc(la.note || '')} · ${ago(la.at)}</div>`
      + (v.apkUrl ? `<div class="cmeta">APK: <span class="mono" style="font-size:9.5px">${esc(v.apkUrl)}</span></div>` : '')
      + '</div>'
      + '<div class="card"><div class="cname">SET NEW VERSION</div>'
      + `<div class="fld"><label class="flbl">Version (e.g. 2.9.0)</label><input class="inp" id="vrVer" value="${esc(la.ver || '')}"></div>`
      + `<div class="fld"><label class="flbl">Note</label><input class="inp" id="vrNote" maxlength="120" value="${esc(la.note || '')}"></div>`
      + `<div class="fld"><label class="flbl">Min force version (iskem neeche wale block honge — optional)</label><input class="inp" id="vrMin" value="${esc(v.minForce || '')}"></div>`
      + '<div class="fld"><button class="btn bg bfull" onclick="OP.verSave()">SAVE VERSION</button></div>'
      + '<div class="fld"><button class="btn bw bfull" onclick="OP.verBc()">BROADCAST update notification (sab users)</button></div></div>'
      + '<div class="card"><div class="cname">QUICK TOOLS</div>'
      + '<div class="acts mt8"><button class="btn bsm" onclick="OP.adminPrompt()">Role quick-set (UID prompt)</button>'
      + '<button class="btn bsm" onclick="OP.apkPrompt()">APK URL set</button>'
      + '<button class="btn bsm" onclick="OP.recheck()">Recheck</button></div></div>';
    c.innerHTML = h;
  }
  async verSave() {
    try {
      const ver = ($('vrVer').value || '').trim();
      if (!ver) return toast('Version daalo', false);
      const ups = { 'versionApp/latest': { ver, note: ($('vrNote').value || '').slice(0, 120), at: Date.now(), by: this.myUid } };
      const mn = ($('vrMin').value || '').trim();
      if (mn) ups['versionApp/minForce'] = mn;
      await this.db.ref().update(ups);
      this.audit('version_set', ver, '');
      toast(` Version set: ${ver}`, true);
      this.loadVersion(true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }
  async verBc() {
    try {
      const la = (this.#ver && this.#ver.latest) || {};
      if (!la.ver) return toast('Pehle version save karo', false);
      const us = await this.db.ref('users').get();
      const ups = {}; let n = 0;
      us?.forEach((x) => {
        const key = this.db.ref(`notifs/${x.key}/notifications`).push().key;
        if (key) { ups[`notifs/${x.key}/notifications/${key}`] = { type: 'update', title: ` Naya version: ${la.ver}`, body: la.note || 'VEXA update aa gaya — app update kar lo!', read: false, at: Date.now(), by: this.myUid }; n++; }
      });
      await this.db.ref().update(ups);
      this.audit('version_bc', la.ver, `${n} users`);
      toast(` ${n} users ko update notification`, true);
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }
  adminPrompt() {
    const uid = prompt(' ROLE SET — UID daalo:');
    if (!uid) return;
    let r = prompt('Role (user / moderator / admin / owner):');
    if (!r) return;
    r = String(r).trim().toLowerCase();
    if (!['user', 'moderator', 'admin', 'owner'].includes(r)) return toast('Invalid role', false);
    this.uRole(uid.trim());
  }
  apkPrompt() {
    const u = prompt(' APK download URL:', (this.#ver && this.#ver.apkUrl) || '');
    if (u === null) return;
    this.db.ref('versionApp/apkUrl').set(String(u).trim())
      .then(() => { this.audit('apk_url', '', String(u).slice(0, 60)); toast(' APK URL save', true); this.loadVersion(true); })
      .catch((e) => toast(` ${frErr(e)}`, false));
  }
  recheck() {
    this.#ver = null; this.#usersAll = null; this.#pwUsers = null;
    this.loadVersion(true);
    toast(' Recheck — fresh data load ho gaya', true);
  }

  /* ── RECOVERY VAULT (owner) ── */
  async loadRecovery(q, force) {
    const c = $('tabContent');
    if (force || !this.#recAll) {
      c.innerHTML = '<div class="empt"><div class="ei">…</div>Recovery vault load…</div>';
      try {
        const s = await this.db.ref('recoveryPrivate').limitToLast(300).get();
        const arr = []; s?.forEach((x) => arr.push({ id: x.key, v: x.val() || {} }));
        arr.sort((a, b) => (b.v.updatedAt || b.v.createdAt || 0) - (a.v.updatedAt || a.v.createdAt || 0));
        this.#recAll = arr;
      } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; return; }
    }
    q = (q === undefined || q === null) ? (this.#recq || '') : String(q).toLowerCase();
    this.#recq = q;
    const list = this.#recAll.filter((r) => {
      if (!q) return true;
      return (r.v.username || '').toLowerCase().includes(q) || (r.v.email || '').toLowerCase().includes(q);
    });
    let h = `<div class="snote mb8"> Owner-only vault — recoveryPrivate (username/email/password/codes). ${list.length} entries (latest 300).</div>`
      + `<div class="searchrow"><input class="inp" id="rcQ" placeholder="Search username / email…" value="${esc(q)}" onkeydown="if(event.key==='Enter')OP.loadRecovery(document.getElementById('rcQ').value)"><button class="btn bp" onclick="OP.loadRecovery(document.getElementById('rcQ').value)">Search</button></div>`;
    if (!list.length) h += '<div class="empt"><div class="ei">…</div>Koi entry nahi</div>';
    list.slice(0, 50).forEach((r) => {
      const v = r.v;
      h += `<div class="card"><div class="crow"><div class="cico">🔐</div><div class="cinfo">`
        + `<div class="cname">@${esc(v.username || '?')} <span class="mono" style="font-size:10px;color:var(--mut)">${esc(r.id.slice(0, 10))}…</span></div>`
        + `<div class="cmeta">${esc(v.email || '—')} · DOB: ${esc(v.dob || '—')} · pass: <span class="mono">${esc(v.password ? '••••' : '—')}</span> · ${ago(v.updatedAt || v.createdAt)}</div>`
        + '<div class="acts">'
        + (v.password ? `<button class="btn bsm" onclick="OP.recCopy('${r.id}','password')">Password</button>` : '')
        + (v.mainCode ? `<button class="btn bsm" onclick="OP.recCopy('${r.id}','mainCode')">Main Code</button>` : '')
        + (v.secondaryCode ? `<button class="btn bsm" onclick="OP.recCopy('${r.id}','secondaryCode')">Secondary</button>` : '')
        + '</div></div></div></div>';
    });
    c.innerHTML = h;
  }
  recCopy(id, field) {
    const r = (this.#recAll || []).find((x) => x.id === id);
    const v = r ? r.v : {};
    copy(v[field] ?? '', `${field} copied — @${v.username || '?'}`);
  }

  /* ── AUDIT LOG (owner) ── */
  async loadAudit(force) {
    const c = $('tabContent');
    if (force || !this.#audAll) {
      c.innerHTML = '<div class="empt"><div class="ei">…</div>Audit log load…</div>';
      try {
        const s = await this.db.ref('auditLog').limitToLast(150).get();
        const arr = []; s?.forEach((x) => arr.push({ id: x.key, v: x.val() || {} }));
        arr.reverse(); this.#audAll = arr;
      } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; return; }
    }
    let h = '<div class="snote mb8"> Panel ke saare staff actions (grant/ban/delete/promo/announce/version/password_send…) — latest 150.</div>';
    if (!this.#audAll.length) h += '<div class="empt"><div class="ei">…</div>Abhi koi action log nahi — kuch bhi karo, yahan dikhega</div>';
    this.#audAll.slice(0, 100).forEach((r) => {
      const v = r.v;
      h += `<div class="card" style="padding:9px 12px"><div class="crow"><div class="cico" style="font-size:13px">▸</div><div class="cinfo">`
        + `<div class="cname" style="font-size:12px">${esc(v.action || '?')} → <span class="mono" style="font-size:10.5px">${esc(String(v.target || '').slice(0, 24))}</span></div>`
        + `<div class="cmeta">@${esc(v.byName || '?')} (${esc(v.role || '?')})${v.detail ? ' · ' + esc(v.detail) : ''} · ${ago(v.at)}</div>`
        + '</div></div></div>';
    });
    c.innerHTML = h;
  }
  /* ═════════ PASS SEND — 2-COLUMN + TARGET SELECT + CONFIRM ═════════
     1) OLD ID = email+password+DOB+codes (recoveryPrivate vault)
     2) TEMP ID = temp account credentials (naya banao ya existing)
     TEMP RECOVERY VAULT = MAIN ID + SAB linked temp IDs — radio target
     SEND → CONFIRM modal (receiver + preview) → tabhi chat me jata hai
     owner-only niche: SAB KE PASSWORDS (hidden by default, eye toggle) */
  kv(label, val, mono) {
    return `<div class="kv"><span>${label}</span><b class="${mono ? 'mono' : ''}">${esc(val == null || val === '' ? '—' : val)}</b></div>`;
  }
  async loadPassSend() {
    const c = $('tabContent');
    c.innerHTML = '<div class="empt"><div class="ei">…</div>Password Send console load…</div>';
    this.#pwUsers = null;
    try {
      const own = (LVL[this.myRole] || 0) >= 3;
      let h = '<div class="snote mb8"> <b>PASSWORD SEND — 2 COLUMN CONSOLE</b> · <b>1) OLD ID</b> = email + password + DOB + codes · <b>2) TEMP ID</b> = temp account credentials<br><span class="mono" style="font-size:10px">Column 1: user dhundo · Column 2: Send Password + Send Temp Username buttons' + (own ? ' · neeche SAB KE PASSWORDS (owner, hide/show)' : '') + '</span></div>'
        + '<div class="ps2col">'
        + '<div class="card" style="margin:0"><div class="cname">COLUMN 1 — SAARE USERS <span class="mono" style="font-size:10px;color:var(--mut)" id="psCount"></span></div>'
        + '<div class="searchrow mt8"><input class="inp" id="psQ" placeholder="Filter — username / email / UID (khali chhodo = saare users)" oninput="OP.pwSearch(document.getElementById(\'psQ\').value)" onkeydown="if(event.key===\'Enter\')OP.pwSearch(document.getElementById(\'psQ\').value)"><button class="btn bp" onclick="OP.pwSearch(document.getElementById(\'psQ\').value)">Search</button></div>'
        + '<div id="psRes" class="psres"><div class="snote">saare users load ho rahe hain…</div></div>'
        + '</div>'
        + '<div class="card" style="margin:0" id="psRight"><div class="cname">COLUMN 2 — CREDENTIALS + SEND</div><div class="snote mt8"> Pehle Column 1 se user select karo.</div></div>'
        + '</div>';
      if (own) {
        h += '<div class="card" style="margin-top:10px"><div class="cname">SAB KE PASSWORDS <span class="badge">OWNER-ONLY</span> <span class="mono" style="font-size:10px;color:var(--mut)" id="pwaCount"></span></div>'
          + '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:8px">'
          + '<button class="btn bsm" id="pwaEyeAll" onclick="OP.pwAllToggle()">Sab Dikhao</button>'
          + '<input class="inp" id="pwaQ" placeholder="filter username / email…" style="max-width:230px" onkeydown="if(event.key===\'Enter\')OP.pwAllRender(document.getElementById(\'pwaQ\').value)">'
          + '<button class="btn bsm" onclick="OP.pwAllRender(document.getElementById(\'pwaQ\').value)">Search</button>'
          + '</div>'
          + '<div id="psAll" class="mt8"><div class="snote">vault load…</div></div>'
          + '<div class="cmeta mt8"> passwords <b>HIDDEN</b> rehte hain — per-row ya "Sab Dikhao" se dikhte hain, se dobara hide. Copy bhi hai.</div></div>';
      }
      c.innerHTML = h;
      if (own) this.pwAllLoad();
      this.pwRenderAllUsers('');
    } catch (e) { c.innerHTML = `<div class="empt">Fail: ${esc(frErr(e))}</div>`; }
  }
  /* v7.4.1 FIX: Pass Send Column 1 me ab SAARE users upfront dikhte hain (search = live filter).
     Pehle khali box aata tha — search karne pe bhi sirf 12 results cap the. */
  async pwRenderAllUsers(q) {
    const box = $('psRes');
    if (!box) return this.pwFind(q);
    q = String(q || '').trim().toLowerCase().replace(/^@/, '');
    box.innerHTML = '<div class="snote">users load ho rahe hain…</div>';
    try {
      await this.pwUsersAll();
      const all = (this.#pwUsers || []).slice()
        .sort((a, b) => String(a.v.username || '').localeCompare(String(b.v.username || '')));
      const list = q ? all.filter((r) => {
        const v = r.v || {};
        return String(v.username || '').toLowerCase().includes(q) || String(v.displayName || '').toLowerCase().includes(q)
          || String(v.email || '').toLowerCase().includes(q) || r.uid.toLowerCase().includes(q);
      }) : all;
      const cnt = $('psCount');
      if (cnt) cnt.textContent = `· ${list.length}${q ? ' / ' + all.length : ''} users`;
      if (!list.length) {
        box.innerHTML = `<div class="snote"> "${esc(q)}" — koi user nahi mila. Search khali chhodo = saare users. Missing Scan (Users tab) bhi chala sakte ho.</div>`;
        return;
      }
      let h = '';
      list.slice(0, 100).forEach((r) => {
        const v = r.v || {};
        const ico = v.missingProfile ? '🔧' : v.tempRecovery ? '🕒' : v.vip ? '👑' : '👤';
        h += `<div class="card tap" onclick="OP.pwSelect('${r.uid}')"><div class="crow"><div class="cico">${ico}</div><div class="cinfo">`
          + `<div class="cname">@${esc(v.username || '?')}${v.vip ? ' 👑' : ''}${v.verified ? ' ✓' : ''}${v.tempRecovery ? ' TEMP' : ''}${v.banned ? ' 🚫' : ''}${v.missingProfile ? ' <span class="badge">NO PROFILE</span>' : ''}</div>`
          + `<div class="cmeta">${v.missingProfile ? 'profile node missing — tap karke Repair karo (Users tab MISSING SCAN)' : esc(v.email || '—')} · <span class="mono" style="font-size:10px">${esc(String(r.uid).slice(0, 10))}…</span></div>`
          + '</div></div></div>';
      });
      if (list.length > 100) h += `<div class="cmeta">+${list.length - 100} more — upar filter box use karo</div>`;
      box.innerHTML = h;
    } catch (e) { box.innerHTML = `<div class="snote"> ${esc(frErr(e))}</div>`; }
  }
  async pwSearch(q) {
    const box = $('psRes');
    if (!box) return this.pwFind(String(q || '').trim().toLowerCase().replace(/^@/, ''));
    this.pwRenderAllUsers(q);
  }
  async pwFind(u) {
    u = String(u || '').trim().toLowerCase().replace(/^@/, '');
    if (!u) return toast('Username daalo', false);
    try {
      const s = await this.db.ref(`usernames/${u}`).get();
      if (!s?.exists()) return toast(` @${u} usernames index me nahi mila — Users tab me Missing Scan chalao`, false);
      toast(` @${u} mila — UID: ${String(s.val()).slice(0, 10)}…`, true);
      this.pwOpen(s.val());
    } catch (e) { toast(` ${frErr(e)}`, false); }
  }
  pwSelect(uid) {
    const r = $('psRight');
    if (!r) return this.pwOpen(uid);
    r.innerHTML = '<div class="cname">COLUMN 2 — CREDENTIALS + SEND</div><div class="snote mt8">load…</div>';
    this.pwInto(uid, r);
  }
  async pwInto(uid, box) {
    try { box.innerHTML = '<div class="cname">COLUMN 2 — CREDENTIALS + SEND</div>' + (await this.pwLoad(uid)); }
    catch (e) { box.innerHTML = `<div class="snote"> ${esc(frErr(e))}</div>`; }
  }
  async pwOpen(uid) {
    try { this.modal(' PASSWORD SEND', await this.pwLoad(uid)); }
    catch (e) { toast(` ${frErr(e)}`, false); }
  }
  /* v7.4.2 FIX: Pass Send list ab 2 sources ka UNION hai — users/ node + usernames/ index
     (Users tab + Missing Scan jaisa). Pehle sirf users/.get() tha jo stale/partial cache se
     1 hi user de raha tha jabki Users tab me 9 dikhte the.
     .once('value') = guaranteed fresh server read; dono sources merge + dedupe by uid. */
  async pwUsersAll() {
    if (this.#pwUsers) return this.#pwUsers;
    const [us, un] = await Promise.all([
      this.db.ref('users').once('value'),
      this.db.ref('usernames').once('value').catch(() => null),
    ]);
    const map = {};
    us?.forEach((x) => { map[x.key] = { uid: x.key, v: x.val() || {} }; });
    /* usernames index me hai par users/ node nahi (missing profile) — ye bhi list me */
    un?.forEach((x) => {
      const uid = x.val();
      if (uid && typeof uid === 'string' && !map[uid]) map[uid] = { uid, v: { username: x.key, missingProfile: true } };
    });
    this.#pwUsers = Object.values(map);
    return this.#pwUsers;
  }
  pwTempsOf(uid, prof, oldUid) {
    const out = [], seen = {}, mainUid = oldUid || uid;
    let uname = '';
    if (prof) uname = prof.tempRecovery === true ? (prof.origUsername || '') : (prof.username || '');
    (this.#pwUsers || []).forEach((r) => {
      const v = r.v || {};
      if (v.tempRecovery !== true) return;
      if (v.origUid === mainUid || (uname && v.origUsername === uname)) {
        if (!seen[r.uid]) { seen[r.uid] = 1; out.push({ uid: r.uid, v }); }
      }
    });
    if (this.#pwTempNew && !seen[this.#pwTempNew.uid]) out.push({ uid: this.#pwTempNew.uid, v: { username: this.#pwTempNew.user, tempUid: this.#pwTempNew.disp, origUid: mainUid, createdAt: Date.now(), justMade: true } });
    out.sort((a, b) => (b.v.createdAt || 0) - (a.v.createdAt || 0));
    return out;
  }
  pwTgtSet(v) {
    this.#pwTgt = v;
    const o = (this.#pwTgtList || []).find((x) => x.v === v);
    toast(` Target: ${(o && o.label) || v}`, true);
  }
  pwTargetUid() {
    const pw = this.#pw; if (!pw) return null;
    const v = this.#pwTgt || 'main';
    if (v === 'main') return (pw.prof?.tempRecovery === true) ? (pw.oldUid || pw.uid) : pw.uid;
    if (v === 'self') return pw.uid;
    if (String(v).startsWith('T:')) return String(v).slice(2);
    return pw.uid;
  }
  pwTgtName(tuid) {
    const o = (this.#pwTgtList || []).find((x) => x.uid === tuid);
    if (o) return o.label;
    const pw = this.#pw || {};
    return `@${pw.prof?.username || String(tuid || '').slice(0, 8)}`;
  }
  async pwLoad(uid) {
    try {
      if (this.#pwLastUid !== uid) { this.#pwTempNew = null; this.#pwTgt = 'main'; }
      const ps = await this.db.ref(`users/${uid}`).get();
      const prof = ps?.exists() ? ps.val() : null;
      if (!prof) {
        return `<div class="snote"> Is UID ka profile node nahi mila: <span class="mono">${esc(String(uid).slice(0, 14))}…</span></div><div class="fld mt8"><button class="btn bg bfull" onclick="OP.userRepairOpen('${uid}')">REPAIR karo, phir wapas aao</button></div>`;
      }
      this.#pwLastUid = uid;
      const isTemp = prof.tempRecovery === true;
      let oldUid = isTemp ? (prof.origUid || '') : uid;
      if (isTemp && !oldUid && prof.origUsername) {
        try { const os = await this.db.ref(`usernames/${String(prof.origUsername).toLowerCase()}`).get(); if (os?.exists()) oldUid = os.val(); } catch {}
      }
      let vault = null;
      if (oldUid) { try { const vs = await this.db.ref(`recoveryPrivate/${oldUid}`).get(); if (vs?.exists()) vault = vs.val(); } catch {} }
      let tVault = null;
      if (isTemp) { try { const tvs = await this.db.ref(`recoveryPrivate/${uid}`).get(); if (tvs?.exists()) tVault = tvs.val(); } catch {} }
      this.#pw = { uid, prof, oldUid, vault, tempVault: tVault };
      const vp = vault || {};
      const oUser = (oldUid === uid) ? (prof.username || '?') : (vp.username || prof.origUsername || '?');
      const have = !!(vp.email || vp.password || vp.dob);
      try { await this.pwUsersAll(); } catch {}
      const temps = this.pwTempsOf(uid, prof, oldUid);
      this.#pwTgtList = [{ v: 'main', uid: isTemp ? (oldUid || uid) : uid, label: ` @${oUser} — MAIN ID` }];
      temps.forEach((tp) => { if (isTemp && tp.uid === uid) return; this.#pwTgtList.push({ v: `T:${tp.uid}`, uid: tp.uid, label: ` @${tp.v.username || '?'} — ${tp.v.tempUid || 'TEMP ID'}${tp.v.justMade ? ' (naya)' : ''}` }); });
      if (isTemp) this.#pwTgtList.push({ v: 'self', uid, label: ` @${prof.username || '?'} — YE TEMP ID` });
      if (!this.#pwTgt) this.#pwTgt = 'main';
      let h = '<div class="card" style="margin-bottom:8px"><div class="cname">TARGET SELECT — details KISKO bhejni hain?</div>'
        + `<div class="snote mt8" style="padding:6px 10px;font-size:11px">User: <b>@${esc(prof.username || '?')}</b>${isTemp ? ' <span class="badge">TEMP</span>' : ''} · <span class="mono" style="font-size:10px">${esc(String(uid).slice(0, 14))}…</span>${temps.length ? ` · <b>${temps.length} temp ID${temps.length > 1 ? 's' : ''} linked</b>` : ' · koi temp ID linked nahi'}</div>`
        + this.#pwTgtList.map((o) => `<label class="chkrow"><input type="radio" name="pwTgt"${this.#pwTgt === o.v ? ' checked' : ''} onclick="OP.pwTgtSet('${o.v}')"><span class="ckl">${esc(o.label)}</span><span class="ckd mono" style="font-size:9.5px">${esc(String(o.uid).slice(0, 10))}…</span></label>`).join('')
        + '</div>';
      h += `<div class="card" style="margin-bottom:8px"><div class="cname">1) OLD ID SEND${have ? '' : ' <span class="badge b-dn">VAULT EMPTY</span>'}</div>`
        + `<label class="chkrow"><input type="checkbox" id="pwOldChk"${have ? ' checked' : ''}><span class="ckl">Original account details bhejo</span><span class="ckd">email + password + DOB + codes</span></label>`
        + this.kv(' Username', `@${oUser}`)
        + this.kv(' UID', oldUid || '', true)
        + this.kv(' Email', vp.email || prof.origEmail || '', true)
        + this.kv(' Password', vp.password || '', true)
        + (vp.dob ? this.kv(' DOB', vp.dob) : '')
        + (vp.mainCode ? this.kv(' Main Code', vp.mainCode, true) : '')
        + (vp.secondaryCode ? this.kv(' Secondary Code', vp.secondaryCode, true) : '');
      if (!vault) h += '<div class="snote mt8"> recoveryPrivate me is account ki entry nahi mili — password ke bina sirf email/username jayega. (Vault signup pe banta hai — purane users me missing ho sakta hai.)</div>';
      h += '</div>';
      if (isTemp) {
        h += '<div class="card" style="margin-bottom:8px"><div class="cname">2) TEMP ID (already active)</div>'
          + '<label class="chkrow"><input type="checkbox" id="pwTempChk" checked><span class="ckl">Temp account info bhejo</span></label>'
          + this.kv(' Temp Username', `@${prof.username || ''}`, true)
          + this.kv(' Temp UID', prof.tempUid || '', true)
          + this.kv(' Expiry', prof.tempExpiresAt ? new Date(prof.tempExpiresAt).toLocaleDateString() : '')
          + ((this.#pw.tempVault?.password)
            ? (this.kv(' Temp Password (vault)', this.#pw.tempVault.password, true)
              + '<div class="snote mt8"> Temp password <b>recoveryPrivate vault me saved</b> hai — panel band/refresh hone par bhi kabhi lost nahi hoga. Send Temp Username se user ko bhej do.</div>')
            : '<div class="snote mt8"> Temp password vault me nahi mila (purana temp — user ke paas pehle se hai).</div>')
          + '</div>';
      } else {
        h += '<div class="card" style="margin-bottom:8px"><div class="cname">2) TEMP ID SEND</div>'
          + '<label class="chkrow"><input type="checkbox" id="pwTempChk"><span class="ckl">Naya TEMP ID banake bhejo</span><span class="ckd">7 din valid · sirf admin/owner chat · message TEMP account me jayega</span></label>'
          + '<div class="fld"><button class="btn bw bfull" id="pwTempBtn" onclick="OP.pwTempMake()">Naya TEMP ID abhi banao</button></div>';
        if (this.#pwTempNew) {
          const tn = this.#pwTempNew;
          h += this.kv(' Temp Username', `@${tn.user}`, true)
            + this.kv(' Temp UID', tn.disp, true)
            + this.kv(' Temp Password', tn.pass, true)
            + '<div class="snote mt8"> Temp account ban gaya — send buttons se details chat me jayengi.<br> Password <b>recoveryPrivate vault me save ho gaya</b> — panel refresh ke baad bhi SAB KE PASSWORDS me milega.</div>';
        } else {
          h += '<div class="snote mt8">Pehle temp account banao (staff session safe — alag Firebase app), phir Send Temp Username.</div>';
        }
        h += '</div>';
      }
      h += '<div class="fld" style="display:flex;gap:6px;flex-wrap:wrap">'
        + `<button class="btn bp bsm" onclick="OP.pwSendOne('old')">Send Password</button>`
        + `<button class="btn bw bsm" onclick="OP.pwSendOne('temp')">Send Temp Username</button>`
        + `<button class="btn bg bsm" onclick="OP.pwSendBoth()">Send DONO</button>`
        + '</div>'
        + '<div class="cmeta" style="margin-top:6px"> Har send pehle <b>CONFIRM modal</b> dikhayega — target + preview check karke CONFIRM &amp; SEND dabao.</div>'
        + '<div class="fld"><button class="btn bsm" onclick="OP.pwCopyAll()">Copy all (backup)</button></div>';
      return h;
    } catch (e) { return `<div class="snote"> ${esc(frErr(e))}</div>`; }
  }
  pwBuildText(wOld, wTemp) {
    const pw = this.#pw || {}, prof = pw.prof || {}, vp = pw.vault || {};
    let L = ` VEXA LOGIN DETAILS — staff (${this.ROLE || 'staff'}) se\n━━━━━━━━━━━━━━`;
    if (wOld) {
      L += `\n\n 1) OLD ID (original account)`
        + `\n Username: @${(pw.oldUid === pw.uid) ? (prof.username || '?') : (vp.username || prof.origUsername || '?')}`
        + (pw.oldUid ? `\n UID: ${pw.oldUid}` : '')
        + `\n Email: ${vp.email || prof.origEmail || '—'}`
        + `\n Password: ${vp.password || '— (vault me nahi mila)'}`
        + (vp.dob ? `\n DOB: ${vp.dob}` : '')
        + (vp.mainCode ? `\n Main Code: ${vp.mainCode}` : '')
        + (vp.secondaryCode ? `\n Secondary Code: ${vp.secondaryCode}` : '');
    }
    if (wTemp) {
      if (prof.tempRecovery === true) {
        L += `\n\n 2) TEMP ID (temporary account — active)`
          + `\n Temp Username: @${prof.username || ''}`
          + `\n Temp UID: ${prof.tempUid || '—'}`
          + `\n Temp Password: ${this.#pw?.tempVault?.password || '(aapke paas hai — account banate waqt mila tha)'}`
          + (prof.tempExpiresAt ? `\n Expiry: ${new Date(prof.tempExpiresAt).toLocaleDateString()}` : '');
      } else if (this.#pwTempNew) {
        L += `\n\n 2) TEMP ID (naya temporary account)`
          + `\n Temp Username: @${this.#pwTempNew.user}`
          + `\n Temp UID: ${this.#pwTempNew.disp}`
          + `\n Temp Password: ${this.#pwTempNew.pass}`
          + '\n Valid: 7 din (sirf admin/owner se chat)';
      }
    }
    if (wTemp) {
      const tu = (prof.tempRecovery === true) ? (prof.username || '') : ((this.#pwTempNew && this.#pwTempNew.user) || '');
      if (tu) L += `\n\n TEMP ACCOUNT DELETE — future dikat se bachne ke liye (ZAROORI)\nAgar aapko upar ID + password + baaki jaankari mil gayi hai aur aap ORIGINAL account me wapas login ho chuke ho — to ye TEMP account (@${tu}) delete kar do:\n▸ App me Settings kholo → DANGER ZONE\n▸ "Delete Temporary Account" pe tap karo\n▸ "delete" type karo + upar wala TEMP PASSWORD daalo\n▸ Permanently delete dabao — temp account hamesha ke liye khatam\n Isse future me do account / purane login ki koi dikat nahi hogi.`;
    }
    L += '\n\n━━━━━━━━━━━━━━\n PRIVATE — ye details sirf aapke liye hain, kisi se share mat karo.\n Login ke baad Settings ▸ Change Password se naya password laga lo.';
    return L;
  }
  pwCopyAll() {
    const oc = $('pwOldChk'), tc = $('pwTempChk');
    const pw = this.#pw || {};
    const wO = oc ? !!oc.checked : true;
    const wT = tc ? !!tc.checked : ((pw.prof?.tempRecovery === true) || !!this.#pwTempNew);
    copy(this.pwBuildText(!!wO, !!wT), 'Copy ho gaya — kahin paste karke padh lo');
  }
  async pwTempMake() {
    const pw = this.#pw; if (!pw) return;
    const b = $('pwTempBtn');
    if (b) { b.disabled = true; b.textContent = 'Temp account ban raha hai…'; }
    try {
      const prof = pw.prof || {};
      const base = String(prof.origUsername || prof.username || 'user').toLowerCase().replace(/[^a-z0-9_]/g, '').slice(0, 12) || 'user';
      const user = `temp_${base}_${this.#num(4)}`;
      const disp = `TEMP-${base.toUpperCase().slice(0, 10)}-${this.#num(4)}`;
      const temail = `temp.${this.#rand(10)}@vexa-temp.account`;
      const tpass = `${this.#rand(4)}-${this.#rand(4)}`;
      /* staff session safe — NAMED app 'VexaTempApp' (main session touch nahi hota) */
      let app = firebase.apps.find((a) => a.name === 'VexaTempApp') || firebase.initializeApp(this.#cfg.firebase, 'VexaTempApp');
      const cred = await app.auth().createUserWithEmailAndPassword(temail, tpass);
      const nu = cred.user, now = Date.now();
      const profile = {
        displayName: ` @${prof.origUsername || prof.username || 'user'} (Temp)`, username: user, email: temail, role: 'user',
        accountType: 'temp_recovery', tempRecovery: true, tempUid: disp, tempPasswordSet: true,
        origUid: pw.oldUid || '', origUsername: (prof.origUsername || prof.username || ''), origEmail: (prof.origEmail || ''),
        createdAt: now, lastLoginAt: now, tempExpiresAt: now + 7 * 86400000, banned: false,
        createdByStaff: true, createdVia: `panel-${this.ROLE || 'staff'}`,
      };
      await this.db.ref(`users/${nu.uid}`).update(profile);
      try { await this.db.ref(`usernames/${user}`).set(nu.uid); } catch {}
      try { await app.auth().signOut(); } catch {}
      /* TEMP PASSWORD VAULT SAVE — recoveryPrivate/<tempUid> persist (panel refresh par bhi safe) */
      try { await this.db.ref(`recoveryPrivate/${nu.uid}`).set({ username: user, email: temail, password: tpass, tempUid: disp, origUid: pw.oldUid || '', origUsername: (prof.origUsername || prof.username || ''), type: 'temp_recovery', createdAt: now, createdBy: this.myUid || '', createdByRole: (this.ROLE || 'staff') }); } catch {}
      this.#pwTempNew = { uid: nu.uid, user, disp, pass: tpass, email: temail };
      this.audit('temp_id_create', nu.uid, `@${user} for @${prof.username || '?'}`);
      toast(` TEMP ID ready: ${disp}`, true);
      const pr = $('psRight');
      if (pr) this.pwSelect(pw.uid); else this.pwOpen(pw.uid);
    } catch (e) {
      const b2 = $('pwTempBtn');
      if (b2) { b2.disabled = false; b2.textContent = 'Naya TEMP ID abhi banao'; }
      toast(` TEMP fail: ${frErr(e)}`, false);
    }
  }
  async pwSendOne(kind) {
    const pw = this.#pw;
    if (!pw) return toast('Pehle Column 1 se user select karo', false);
    if (kind === 'temp' && pw.prof.tempRecovery !== true && !this.#pwTempNew) return toast('Pehle Naya TEMP ID banao', false);
    await this.pwDeliver(kind === 'old', kind === 'temp');
  }
  async pwSendBoth() {
    const pw = this.#pw;
    if (!pw) return toast('Pehle Column 1 se user select karo', false);
    const wT = (pw.prof.tempRecovery === true) || !!this.#pwTempNew;
    await this.pwDeliver(true, wT);
  }
  /* CONFIRM flow — send buttons pehle CONFIRM modal (receiver + preview); tabhi send */
  async pwDeliver(wOld, wTemp) {
    const pw = this.#pw;
    if (!pw) return toast('Pehle Column 1 se user select karo', false);
    if (!wOld && !wTemp) return toast('Kuch to bhejo — 1) ya 2)', false);
    if (wTemp && pw.prof.tempRecovery !== true && !this.#pwTempNew) return toast('Pehle Naya TEMP ID banao', false);
    const tuid = this.pwTargetUid();
    if (!tuid) return toast('Target select nahi hua', false);
    if (this.#pwTempNew && tuid === this.#pwTempNew.uid) wTemp = true;
    const txt = this.pwBuildText(!!wOld, !!wTemp);
    this.#pwArm = { wOld: !!wOld, wTemp: !!wTemp, tuid };
    this.modal(' CONFIRM — SEND KARNA HAI?',
      `<div class="snote"> <b>Receiver (Target):</b> <b>${esc(this.pwTgtName(tuid))}</b><br><span class="mono" style="font-size:10px">${esc(String(tuid).slice(0, 16))}…</span><br> <b>Kya jayega:</b> <b>${(wOld ? ' OLD ID (email + password + DOB + codes)' : '') + (wOld && wTemp ? ' + ' : '') + (wTemp ? ' TEMP ID details' : '')}</b></div>`
      + `<div class="card mt8" style="margin-bottom:0"><div class="cname">MESSAGE PREVIEW (yahi chat me jayega)</div><pre class="mono" style="white-space:pre-wrap;font-size:10.5px;margin:6px 0 0;word-break:break-word">${esc(txt)}</pre></div>`
      + '<div class="snote mt8"> Target sahi hai? Confirm ke baad message <b>us user ke chat me</b> chala jayega.</div>',
      `<button class="btn bg bfull" onclick="OP.pwConfirmSend()">CONFIRM &amp; SEND</button><button class="btn bds2 bfull" onclick="OP.mClose()">CANCEL</button>`);
  }
  async pwConfirmSend() {
    const a = this.#pwArm; this.#pwArm = null;
    if (!a) { this.mClose(); return toast('Kuch arm nahi hua — dobara send button dabao', false); }
    this.mClose();
    await this.pwDeliverNow(a.wOld, a.wTemp, a.tuid);
  }
  async pwDeliverNow(wOld, wTemp, tuid) {
    const pw = this.#pw;
    if (!pw) return toast('Pehle user select karo', false);
    const isNewTemp = !!(this.#pwTempNew && tuid === this.#pwTempNew.uid);
    const target = tuid || this.pwTargetUid() || pw.uid;
    try {
      const txt = this.pwBuildText(wOld, wTemp);
      const staff = this.myUid;
      const cid = [staff, target].sort().join('_');
      await this.db.ref(`chats/${cid}/participants`).update({ [staff]: true, [target]: true });
      const mid = this.db.ref(`messages/${cid}`).push().key;
      await this.db.ref(`messages/${cid}/${mid}`).set({ senderId: staff, text: txt, type: 'text', createdAt: firebase.database.ServerValue.TIMESTAMP, delivered: true, seen: false });
      await this.db.ref(`chats/${cid}`).update({ lastMessage: ' Login details bheji gayi (password send)', lastSender: staff, updatedAt: firebase.database.ServerValue.TIMESTAMP });
      try { await this.db.ref(`chats/${cid}/unread/${target}`).transaction((n) => (n || 0) + 1); } catch {}
      try { await this.db.ref(`chatIdx/${staff}/chats/${cid}`).update({ peer: target, updatedAt: Date.now() }); } catch {}
      try { await this.db.ref(`notifs/${target}/notifications`).push({ type: 'password_send', title: ' Login details aa gayi', body: 'Staff ne aapke account ki details chat me bheji hain — chat khol ke copy karo.', read: false, at: Date.now(), by: staff }); } catch {}
      this.audit('password_send', target, `old:${wOld ? 'Y' : 'N'} temp:${wTemp ? 'Y' : 'N'}${isNewTemp ? ` new:${this.#pwTempNew.disp}` : ''}`);
      try { navigator.clipboard.writeText(txt); } catch {}
      this.modal(' PASSWORD SENT',
        `<div class="snote"> <b>${(wOld ? ' OLD ID' : '') + (wOld && wTemp ? ' + ' : '') + (wTemp ? ' TEMP ID' : '')}</b> details chat me bhej di gayi.<br> Receiver: <span class="mono" style="font-size:10px">${esc(String(target).slice(0, 14))}…</span>${isNewTemp ? `<br> Naya temp account: <span class="mono">${esc(this.#pwTempNew.disp)}</span> — user isme login karke chat kholega` : ''}</div><div class="snote mt8"> Message clipboard me bhi copy ho gaya hai. User <b>chat unread badge</b> se dekhega.</div>`,
        '<button class="btn bg bfull" onclick="OP.mClose()">Done</button>');
      toast(` Password send ho gaya — ${String(target).slice(0, 10)}…`, true);
    } catch (e) { toast(` Send fail: ${frErr(e)}`, false); }
  }

  /* ── SAB KE PASSWORDS (owner-only; hidden by default) ── */
  async pwAllLoad() {
    try {
      const s = await this.db.ref('recoveryPrivate').limitToLast(500).get();
      const arr = []; s?.forEach((x) => arr.push({ uid: x.key, v: x.val() || {} }));
      arr.sort((a, b) => String(a.v.username || '').localeCompare(String(b.v.username || '')));
      this.#pwAll = arr; this.#pwAllShow = false;
      const el = $('pwaCount');
      if (el) el.textContent = `· ${arr.length} vault entries`;
      this.pwAllRender(($('pwaQ') || {}).value || '');
    } catch (e) { const b = $('psAll'); if (b) b.innerHTML = `<div class="snote"> ${esc(frErr(e))}</div>`; }
  }
  pwAllRender(q) {
    const box = $('psAll'); if (!box) return;
    q = String(q || '').trim().toLowerCase();
    const list = (this.#pwAll || []).filter((r) => {
      if (!q) return true;
      return String(r.v.username || '').toLowerCase().includes(q) || String(r.v.email || '').toLowerCase().includes(q);
    });
    if (!list.length) { box.innerHTML = `<div class="snote"> ${q ? 'koi match nahi' : 'vault khali — users ke signup pe entries banti hain'}</div>`; return; }
    let h = '';
    list.slice(0, 100).forEach((r) => {
      const v = r.v, idd = `pwa_${String(r.uid).replace(/[^A-Za-z0-9]/g, '')}`;
      h += `<div class="crow" style="padding:7px 0;border-bottom:1px dashed var(--bds)"><div class="cico" style="width:30px;height:30px;font-size:13px">🔑</div><div class="cinfo">`
        + `<div class="cname" style="font-size:12.5px">@${esc(v.username || '?')}${(v.type === 'temp_recovery' || v.tempUid) ? ' <span class="badge">TEMP</span>' : ''} <span class="mono" style="font-size:9.5px;color:var(--mut)">${esc(String(r.uid).slice(0, 10))}…</span></div>`
        + `<div class="cmeta">${esc(v.email || '—')}${v.dob ? ` · DOB: ${esc(v.dob)}` : ''}</div>`
        + `<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:3px">`
        + `<span class="mono" id="${idd}" style="font-size:11.5px">${this.#pwAllShow ? esc(v.password || '—') : '••••••••'}</span>`
        + `<button class="btn bsm" onclick="OP.pwOneToggle('${r.uid}')">${this.#pwAllShow ? 'Hide' : 'Dikhao'}</button>`
        + `<button class="btn bsm" onclick="OP.pwCopyOne('${r.uid}')">Copy</button>`
        + '</div></div></div>';
    });
    if (list.length > 100) h += `<div class="cmeta">+${list.length - 100} more — filter use karo</div>`;
    box.innerHTML = h;
  }
  pwOneToggle(uid) {
    const r = (this.#pwAll || []).find((x) => x.uid === uid);
    if (!r) return;
    const v = r.v, idd = `pwa_${String(uid).replace(/[^A-Za-z0-9]/g, '')}`;
    const el = $(idd); if (!el) return;
    const hid = el.textContent.includes('•');
    el.textContent = hid ? (v.password || '—') : '••••••••';
    this.audit('password_view', (v.username || uid), hid ? 'reveal ek password' : 'hide ek password');
    toast(hid ? ` password dikha — @${v.username || '?'}` : ` password hide — @${v.username || '?'}`, true);
  }
  pwAllToggle() {
    this.#pwAllShow = !this.#pwAllShow;
    const b = $('pwaEyeAll');
    if (b) b.textContent = this.#pwAllShow ? 'Sab Hide' : 'Sab Dikhao';
    this.pwAllRender(($('pwaQ') || {}).value || '');
    this.audit('password_view_all', '', this.#pwAllShow ? 'SAB dikhao ON' : 'SAB hide ON');
    toast(this.#pwAllShow ? ' SAB passwords dikh rahe hain (sirf screen pe)' : ' SAB passwords hidden', true);
  }
  pwCopyOne(uid) {
    const r = (this.#pwAll || []).find((x) => x.uid === uid);
    if (r) copy(r.v.password ?? '', `password copy — @${r.v.username || '?'}`);
  }
  #rand(n) {
    const cs = 'abcdefghjkmnpqrstuvwxyz23456789', out = [];
    try { const bb = new Uint8Array(n); crypto.getRandomValues(bb); for (let i = 0; i < n; i++) out.push(cs[bb[i] % cs.length]); }
    catch { for (let i = 0; i < n; i++) out.push(cs[Math.floor(Math.random() * cs.length)]); }
    return out.join('');
  }
  #num(n) { let s = ''; for (let i = 0; i < n; i++) s += String(Math.floor(Math.random() * 10)); return s; }

  /* ═════════ FILES & TEMP MANAGER (v7.4.0 — v7.3.7 features, rebuilt) ═════════
     Orphan scan: FB Storage (profile/posts/reels/songs/chats) + Supabase
     (avatars/posts/guilds) vs DB references → ORPHAN / LINKED
     Delete single + bulk · Connect orphan → user profilePhoto · URL copy
     TEMP ACCOUNTS section: tempVaults passwords (owner-only) + Profile Purge */
  #SB_STORES() {
    /* v7.3.0 config-driven: store[0]=avatars, [1]=posts, [2]=guilds */
    const st = window.VEXA_CFG?.store || [];
    return [
      { name: 'avatars', folder: 'profile', ...(st[0] || {}) },
      { name: 'posts', folder: 'posts', ...(st[1] || {}) },
      { name: 'guilds', folder: 'guilds', ...(st[2] || {}) },
    ].filter((s) => s.url && s.anonKey && s.bucket);
  }
  pfRender() {
    const r = $('tabContent');
    r.innerHTML = `<div class="phead" style="padding:0 0 10px"><b>FILES &amp; TEMP MANAGER</b><span class="mono" style="font-size:11px;color:var(--mut)">v7.4.0</span></div>`
      + '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">'
      + '<button class="btn bsm bp" id="pfScanBtn" onclick="OP.pfScan()">Scan Now</button>'
      + '<button class="btn bsm bd" onclick="OP.pfDelAll()">Delete ALL Orphans</button>'
      + '<button class="btn bsm" onclick="OP.pfRender()">Refresh</button></div>'
      + '<div class="snote">Scan = FB Storage (profile/posts/reels/songs/chats) + Supabase (avatars/posts/guilds) ke saare files vs DB references (users.profilePhoto, posts, reels, messages) → <b>ORPHAN</b> = jis file ka koi connection nahi. <b>chats/</b> files pe safety ke liye sirf single delete (bulk me nahi).</div>'
      + '<div id="pfOut" style="margin-top:10px"><div class="cmeta">Scan karo — results yahan aayenge…</div></div>'
      + '<div class="sechead" style="margin-top:18px">Temp accounts — passwords (owner-only)</div>'
      + '<div id="pfTemp" class="cmeta">loading…</div>';
    this.pfTempLoad();
  }
  #pfHarvest(val, sets) {
    try {
      const str = JSON.stringify(val) || '';
      const urls = str.match(/(https?:\/\/[^\s"'\\]+)/g) || [];
      for (const u of urls) {
        const mm = u.match(/\/o\/([^?"'\s\\]+)/);
        if (mm) { try { sets.fb.add(decodeURIComponent(mm[1])); } catch { sets.fb.add(mm[1]); } continue; }
        const sb = u.match(/\/object\/public\/([^\/\s"'\\]+)\/([^?"'\s\\]+)/);
        if (sb) { (sets.sb[sb[1]] ||= new Set()).add(sb[2]); }
      }
    } catch {}
  }
  async #pfBuildRefs() {
    const sets = { fb: new Set(), sb: {} };
    for (const node of ['users', 'posts', 'reels', 'messages', 'groupMsgs', 'groups']) {
      try {
        const s = await this.db.ref(node).get();
        s?.forEach((x) => this.#pfHarvest(x.val(), sets));
      } catch (e) { console.warn('pf refs', node, e.message); }
    }
    return sets;
  }
  async pfScan() {
    if (this.#pfBusy) return;
    this.#pfBusy = true;
    const btn = $('pfScanBtn');
    if (btn) { btn.disabled = true; btn.textContent = 'Scanning…'; }
    const out = $('pfOut');
    try {
      out.innerHTML = '<div class="cmeta">DB references nikal rahe hain…</div>';
      this.#pfRefs = await this.#pfBuildRefs();
      const items = [];
      /* Firebase Storage */
      for (const prefix of ['profile', 'posts', 'reels', 'songs', 'chats']) {
        try {
          const res = await firebase.storage(this.#app).ref(prefix).listAll();
          res.items.forEach((it) => items.push({ store: 'FB', bucket: '(default)', path: it.fullPath, review: prefix === 'chats' }));
        } catch (e) { console.warn('fb list', prefix, e.message); }
      }
      /* Supabase (REST list — anon key, public-read policies) */
      for (const s of this.#SB_STORES()) {
        let off = 0, got = 0;
        do {
          let rows = null;
          try {
            const xr = new XMLHttpRequest();
            xr.open('POST', `${s.url}/storage/v1/object/list/${s.bucket}`, false);
            xr.setRequestHeader('apikey', s.anonKey);
            xr.setRequestHeader('Authorization', `Bearer ${s.anonKey}`);
            xr.setRequestHeader('Content-Type', 'application/json');
            xr.send(JSON.stringify({ prefix: (s.folder || ''), limit: 1000, offset: off }));
            if (xr.status >= 200 && xr.status < 300) rows = JSON.parse(xr.responseText || '[]');
            else break;
          } catch { break; }
          got = rows.length;
          rows.forEach((row) => items.push({ store: 'SB', bucket: s.bucket, path: row.name, entry: s }));
          off += 1000;
        } while (got === 1000 && off < 5000);
      }
      /* classify */
      items.forEach((it) => {
        const conn = it.store === 'FB' ? this.#pfRefs.fb.has(it.path) : !!(this.#pfRefs.sb[it.bucket]?.has(it.path));
        it.orphan = !conn;
      });
      items.sort((a, b) => (a.orphan === b.orphan ? a.path.localeCompare(b.path) : a.orphan ? -1 : 1));
      this.#pfItems = items;
      const orph = items.filter((x) => x.orphan);
      let h = `<div class="cmeta" style="margin-bottom:8px">Total <b>${items.length}</b> files · <b style="color:var(--dn)">${orph.length} ORPHAN</b> (connected: ${items.length - orph.length})</div>`;
      if (!items.length) h += '<div class="snote">Koi file nahi mili — Scan phir try karo (FB Storage enabled hai? SB keys sahi hain?).</div>';
      h += '<div class="flist">';
      const short = (p) => (p.length > 44 ? p.slice(0, 20) + '…' + p.slice(-22) : p);
      items.forEach((it, w) => {
        h += `<div class="frow">`
          + (it.orphan ? '<span class="tag dn">ORPHAN</span>' : '<span class="tag ok">LINKED</span>')
          + `<span class="mono">${esc(short(it.store + ':' + it.path))}</span>`
          + (it.review ? '<span class="tag wn">review</span>' : '')
          + '<span style="flex:1"></span>'
          + (it.orphan && !it.review ? `<button class="btn bsm" onclick="OP.pfConnect(${w})">Connect</button>` : '')
          + `<button class="btn bsm" onclick="OP.pfCopyUrl(${w})">URL</button>`
          + `<button class="btn bsm bd" onclick="OP.pfDelOne(${w})">Delete</button>`
          + '</div>';
      });
      h += '</div>';
      out.innerHTML = h;
    } catch (e) {
      out.innerHTML = `<div class="snote">Scan fail: ${esc(e.message)} — FB Storage enabled hai? SB keys/buckets sahi hain?</div>`;
    }
    this.#pfBusy = false;
    if (btn) { btn.disabled = false; btn.textContent = 'Scan Now'; }
  }
  pfCopyUrl(i) {
    const it = this.#pfItems[i]; if (!it) return;
    if (it.store === 'FB') {
      firebase.storage(this.#app).ref(it.path).getDownloadURL()
        .then((x) => copy(x, 'URL copied'))
        .catch((e) => toast(e.message, false));
      return;
    }
    copy(`${it.entry.url}/storage/v1/object/public/${it.bucket}/${it.path}`, 'URL copied');
  }
  async pfDelOne(i) {
    const it = this.#pfItems[i]; if (!it) return;
    if (!confirm(`DELETE this file?\n${it.store}: ${it.path}`)) return;
    try {
      if (it.store === 'FB') await firebase.storage(this.#app).ref(it.path).delete();
      else {
        const xr = new XMLHttpRequest();
        xr.open('DELETE', `${it.entry.url}/storage/v1/object/${it.bucket}/${it.path}`, true);
        xr.setRequestHeader('apikey', it.entry.anonKey);
        xr.setRequestHeader('Authorization', `Bearer ${it.entry.anonKey}`);
        xr.onreadystatechange = () => {
          if (xr.readyState === 4) {
            if (xr.status >= 200 && xr.status < 300) toast('Deleted', true);
            else toast(`SB delete fail: ${xr.status}`, false);
          }
        };
        xr.send();
        return;
      }
      toast('Deleted', true);
      it.orphan = false;
      this.pfScan();
    } catch (e) { toast(`Delete fail: ${e.message} (storage.rules Publish hain?)`, false); }
  }
  async pfDelAll() {
    const orph = this.#pfItems.filter((x) => x.orphan && !x.review);
    if (!orph.length) return toast('Koi orphan nahi (pehle Scan karo)', false);
    if (!confirm(`DELETE ${orph.length} orphan files? chats/ files SAFE hain (bulk me nahi). Ye UNDO nahi hota!`)) return;
    const out = $('pfOut');
    let done = 0, fail = 0;
    for (let i = 0; i < orph.length; i++) {
      const it = orph[i];
      try {
        if (it.store === 'FB') await firebase.storage(this.#app).ref(it.path).delete();
        else {
          const xr = new XMLHttpRequest();
          xr.open('DELETE', `${it.entry.url}/storage/v1/object/${it.bucket}/${it.path}`, false);
          xr.setRequestHeader('apikey', it.entry.anonKey);
          xr.setRequestHeader('Authorization', `Bearer ${it.entry.anonKey}`);
          xr.send();
          if (xr.status < 200 || xr.status >= 300) fail++;
        }
        done++;
      } catch { fail++; }
      if (i % 5 === 0 && out) out.innerHTML = `<div class="cmeta">Deleting… ${done}/${orph.length} (fail ${fail})<div class="prog"><i style="width:${Math.round((done / orph.length) * 100)}%"></i></div></div>`;
    }
    toast(`Done: ${done} deleted, ${fail} fail`, true);
    this.pfScan();
  }
  /* connect: orphan file → user profilePhoto */
  pfConnect(i) {
    const it = this.#pfItems[i]; if (!it) return;
    const short = (p) => (p.length > 44 ? p.slice(0, 20) + '…' + p.slice(-22) : p);
    this.modal('Connect File → User',
      `<div class="snote">${esc(short(it.path))}</div>`
      + '<div style="margin-top:10px"><b>Username daalo (@ ke bina):</b><input class="inp" id="pfCu" placeholder="username" style="margin-top:6px"></div>'
      + '<div class="snote" style="margin-top:8px">File ka URL us user ka profilePhoto ban jayega.</div>',
      `<button class="btn bg bfull" onclick="OP.pfConnectGo(${i})">Connect karo</button><button class="btn bfull" onclick="OP.mClose()">Cancel</button>`);
  }
  async pfConnectGo(i) {
    const it = this.#pfItems[i]; if (!it) return;
    let u = ($('pfCu') || {}).value || '';
    u = u.trim().toLowerCase().replace(/^@/, '');
    if (!u) return toast('Username daalo', false);
    try {
      const m = await this.db.ref(`usernames/${u}`).get();
      if (!m?.exists()) return toast(`Username nahi mila: ${u}`, false);
      const uid = m.val();
      const url = it.store === 'SB'
        ? `${it.entry.url}/storage/v1/object/public/${it.bucket}/${it.path}`
        : await firebase.storage(this.#app).ref(it.path).getDownloadURL();
      await this.db.ref(`users/${uid}/profilePhoto`).set(url);
      this.mClose();
      toast(`Connected: @${u} → file`, true);
      this.pfScan();
    } catch (e) { toast(`Connect fail: ${e.message}`, false); }
  }
  /* temp accounts (tempVaults — owner-only read) */
  async pfTempLoad() {
    const el = $('pfTemp'); if (!el) return;
    try {
      const s = await this.db.ref('tempVaults').get();
      if (!s?.exists()) { el.innerHTML = 'Koi temp account nahi — clean.'; return; }
      const rows = []; s.forEach((x) => rows.push({ k: x.key, v: x.val() || {} }));
      let h = '';
      rows.forEach((r) => {
        const d = r.v;
        h += `<div class="frow" style="border:1px solid var(--bds);border-radius:11px;margin-bottom:6px">`
          + `<b>${esc(d.username || '—')}</b>`
          + `<span class="mono">${esc(d.dispUid || r.k.slice(0, 10))}</span>`
          + (d.status === 'purged' ? '<span class="tag wn">PURGED</span>' : `<span class="tag ok">${esc(d.status || 'active')}</span>`)
          + `<span class="mut">PW: <b class="mono">${esc(d.password || '—')}</b></span>`
          + `<span class="mut">${ago(d.createdAt)}</span>`
          + '<span style="flex:1"></span>'
          + `<button class="btn bsm" onclick="copy('${esc(d.password || '')}','Temp password copied')">Copy PW</button>`
          + (d.status !== 'purged' ? `<button class="btn bsm bd" onclick="OP.pfTempPurge('${r.k}')">Profile Purge</button>` : '')
          + '</div>';
      });
      h += '<div class="snote" style="margin-top:8px">Profile Purge = DB profile + tempVault status cleanup. AUTH user ka full delete: user khud Settings ▸ Delete Temporary Account (reauth) — ya expiry (7 din) ke baad staff cleanup.</div>';
      el.innerHTML = h;
    } catch (e) { el.innerHTML = `Temp load fail: ${esc(e.message)} (tempVaults rules Publish hain?)`; }
  }
  async pfTempPurge(uid) {
    if (!confirm(`Purge temp profile?\n${uid}`)) return;
    try {
      await this.db.ref(`users/${uid}`).remove();
      await this.db.ref(`tempVaults/${uid}/status`).set('purged');
      await this.db.ref(`tempVaults/${uid}/purgedAt`).set(Date.now());
      toast('Profile purged', true);
      this.pfTempLoad();
    } catch (e) { toast(`Purge fail: ${e.message}`, false); }
  }
}

/* ── boot ── */
const OP = new VexaOwnerPanel();
window.OP = OP;
OP.init();
