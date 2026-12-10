# 🔥 VEXA v7.0.0 — Firebase FULL SETUP (sirf 1 baar, 5 minute)

> v7.0.0 me sab kuch fix ho chuka hai — bas ye steps follow karo, app **zero error** ke saath chalega.
> Old rules deploy nahi the (DB bilkul OPEN tha — **koi bhi aapka pura database padh sakta tha**),
> aur Supabase storage teeno projects dead the (isliye reels/posts upload nahi ho rahe the).
> Ye dono masle is release me solve ho gaye hain.

---

## STEP 1 — Database Rules deploy (⭐ SABSE ZAROORI — security leak band)

**Masla jo tha:** Deployed rules `test mode` (open) par the. Live proof: `vexa-b3a1d-default-rtdb.firebaseio.com/.json` bina login ke pura database de raha tha — `recoveryPrivate` (plaintext passwords), chats, sab kuch public. **Ye turant band hona chahiye.**

**Fix:** Repo ki `rules/database.rules.json` (v7.0.0) deploy karo:

1. GitHub repo → `rules/database.rules.json` file kholo → poora content **copy** karo.
2. Firebase Console → **vexa-b3a1d** project → **Realtime Database** → **Rules** tab.
3. Purane rules **delete karke** naya content **paste** karo → **Publish**.
4. 30 second me live ho jayega.

**v7.0.0 rules me kya fix hai (sab client code se cross-check karke banaya gaya hai):**

| Fix | Kya toota tha | Ab |
|---|---|---|
| World-read | Pura DB bina auth padha ja raha tha | Root `.read:false` — sirf logged-in, uska hi data |
| `notifs` index | Badge query par "index missing" warning | `.indexOn:"read"` sahi jagah (`notifs/$uid/notifications`) |
| `messages` seen | Recipient `seen:true` likhta to **permission denied** (senderId validate) — double-tick kabhi nahi hota tha | Unchanged senderId allowed → seen/delivered/reactions chalenge |
| `notifs` validate | Parent-level `hasChildren` deep push block karta tha | Validate notification-record level par |
| `groupMessages` path | Rules me `groupMessages` tha, client `groupMsgs` likhta tha → **group chat rules-safe kabhi nahi chalta** | Node ab `groupMsgs` hai |
| `groups` owner | Client `{uid:true}` + `owner` field likhta hai, rules `{uid:{role:'owner'}}` maangte the → **group create/add/leave denied** | Rules client ke shape ke hisaab se |
| `users/$uid/reels` | Profile ka reels grid others ke liye **permission denied** | Public read add |
| `users/$uid/restrictions` | Privacy check silently fail | Public read + self write |
| `config/announcement` | Owner announcement rules me tha hi nahi | Add (owner write, sab read) |
| Owner panel | Owner ke panels ko chats/messages reads denied | Owner-role ko read-only grants (write phir bhi participants-only) |
| `gamesAll` | Query index warning | `.indexOn:["p1","p2"]` |

**Deploy ke baad:** app me **re-login** ek baar karo (har user ka `pubUsers` mirror + migration fresh chalega).

---

## STEP 2 — Firebase Storage enable + rules (⭐ REELS/POSTS UPLOAD KA FIX)

**Masla jo tha (live test se confirm):**
- Supabase P1 (vexa-media): RLS policy anon upload block (403)
- Supabase P2 (vexa-posts): **bucket not found** + DatabaseTimeout (project paused)
- Supabase P3 (vexa-chat-guild): **connection fail** (HTTP 000 — unreachable)
- Database me `reels`/`posts` nodes **bilkul khaali** the — matlab kabhi upload succeed hua hi nahi.

**Fix:** v7.0.0 se **sab media Firebase Storage** par jata hai (Firebase already app ka backend hai). Code me auto-fallback bhi hai, par Firebase ek baar enable karna zaroori hai:

1. Firebase Console → **vexa-b3a1d** → left menu → **Storage** → agar pehli baar hai to **"Get started"** dabao → default options OK (1 click).
2. **Storage → Rules** tab → repo ki **`rules/storage.rules`** file ka poora content paste karo → **Publish**.
3. Ho gaya. App me **Settings → 📊 Storage Check** chalao — 3 "FIREBASE STORAGE" rows me ✅ dikhna chahiye.

**rules/storage.rules kya allow karta hai (koi error nahi):**
- `posts/{uid}/*` — apne post images (≤10MB, image/*) — sab logged-in read
- `reels/{uid}/*` — apne reel videos (≤60MB, video/*) + thumbnails (image/*)
- `profile/{uid}/*` — avatars (sabko read, owner write)
- `songs/{uid}/*` — post songs (≤15MB, audio/*)
- `chats/{anyUid}/*` — chat media (≤60MB)
- Delete: sirf file ka owner (request.resource null delete par)
- **Koi path rule ke bahar = deny** — koi bucket public dump nahi

> APK/WebView me bhi same chalega — Firebase Storage URL `firebasestorage.googleapis.com` hai, koi CORS/RLS drama nahi.

---

## STEP 3 — Authentication enable + reset email (⭐ FORGOT PASSWORD ka email isi se jata hai)

Forgot Password page (`forgot.html`) Firebase ka built-in **Password Reset Email** use karta hai (`sendPasswordResetEmail`) — Firebase khud email bhejta hai, koi server nahi chahiye. Ye kaam karega jab tak console me ye 3 cheezein sahi hain:

1. Firebase Console → **Authentication → Sign-in method** → **Email/Password** → ENABLE (status ON). OFF ho to login/signup bhi fail hoga (error: `configuration-not-found`).
2. **Authentication → Settings → Authorized domains** → apna hosting domain add karo (jaise `animetubepro.github.io`, `yourdomain.com`) — warna `unauthorized-domain` error.
3. **Authentication → Templates → Password reset** → template edit kar sakte ho (sender name VEXA rakho). User email pe reset link dabake naya password set kar leta hai — link ~1 ghante valid.

> Email na aaye to: Spam/Promotions folder check + user ka email registered hai ya nahi (app non-enumerating hai — galat email par bhi "link bhej diya" dikhta hai, ye security feature hai).

## STEP 3b — (Optional) Purana Supabase sahi karna ho to

v7.0.0 me Supabase **sirf fallback** hai — zaroorat nahi. Phir bhi chahiye to:

1. **P2 & P3 projects** Supabase dashboard me kholo → agar "Restore project" / paused dikhe to restore karo (free tier me 1 week inactive hone par pause ho jata hai).
2. P2 me bucket `vexa-posts` (Public ON) banao, P3 me `vexa-chat-guild` (Public ON, MIME khali) banao.
3. `database/supabase-policies.sql` ke sections [2] aur [3] respective project ke SQL Editor me RUN karo.
4. App me Settings → Storage Check se legacy rows green hone chahiye (nahi bhi to app FB se chalta rahega).

---

## STEP 4 — Verify (2 minute)

| Check | Kaise |
|---|---|
| DB leak band | Bina login browser me `https://vexa-b3a1d-default-rtdb.firebaseio.com/.json` → ab `Permission denied` aana chahiye ✅ |
| Storage ready | App → Settings → Storage Check → FB rows ✅ |
| Reel upload | Reels tab → 🎬 Reel Banao → video → post → feed me dikhna chahiye ✅ |
| Post upload | Post create → photos → publish ✅ |
| Video call | 2 devices — call lagao, video/camera dono side dikhna chahiye ✅ (pehli baar Android ka camera/mic popup "Allow" karna) |
| Notification | Message aaye → chat kholo → notification badge aur system notification us chat ke liye turant hat jayenge (one-time seen) ✅ |

---

## Kya badla (developer notes)

- `rules/database.rules.json` — poora rewrite (v7.0.0), har client-path se cross-checked
- `rules/storage.rules` — **naya file** (Firebase Storage)
- `script.js` — v7.0.0:
  - `V.uploadFb()/fbReady()/fbDelete()` — Firebase Storage primary + Supabase fallback
  - Reels: `reels/{uid}/{rid}.{ext}`, Posts: `posts/{uid}/...`, Songs: `songs/{uid}/...`, Avatars: `profile/{uid}/avatar.jpg`
  - **ONE-TIME SEEN**: chat/group kholte hi uske message-notifications read mark (`Notif.seenFrom/seenGroup` + Badges live listener + Android bridge skip + group notifs me `gid` field)
  - **CALLS ICE-FIX**: remote-description se pehle aaye candidates ab queue hote hain (`_rdy` flag) — pehle woh permanently lost ho rahe the (video/audio flow fail ka main reason); + unmuted autoplay block → muted autoplay + tap-to-unmute fallback
  - Storage Check ab Firebase probe karta hai
- `index.html` — firebase-storage-compat SDK + `?v=7.0.0` cache-bust
- `package.json` — 7.0.0

## APK note

Video call ke liye APK me camera/mic runtime permission + WebView `onPermissionRequest` grant zaroori hai (already in build). Pehli call par Android system popup "Allow" karo. Block ho jaye to: App Info → Permissions → Camera + Microphone → Allow.
