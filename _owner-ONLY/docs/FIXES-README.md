# Vexa Chat — Website Code Fixes v6.4.2

Tumhari website (HTML/JS) code me 3 bugs the — APK ka masla nahi tha. Ye dono files
**replace** karo aur apne repo (AnimeTubePro/vexa-chat) me **push** kar do:

| File | Kya hai |
|---|---|
| `script.js` | Fixed website code (poori file — purani ke jagah upload karo) |
| `index.html` | Sirf version number badla hai (`?v=6.4.2` cache-bust ke liye) |

Deploy kaise kare: GitHub repo → `script.js` aur `index.html` upload (replace) → commit.
Website pe users ka purana cache auto-clear ho jayega (built-in cache watchdog me
version 6.4.2 set hai — pehli load par ek baar auto-reload hoga).

---

## Fix 1 — Reels play nahi ho rahe the 🔴

**Root cause (code bug):** Reel videos **sound ke saath** autoplay hote the. Mobile
Chrome / Android WebView sound-wala autoplay **block** karte hain — `video.play()`
silently reject hota tha aur code us error ko chup ke nigal jata tha. Result: reel
hamesha frozen/poster par atki rehti thi.

**Fix (Instagram/YouTube style):**
- Pehle sound ke saath play try hota hai
- Reject ho to **auto-mute karke dobara play** — muted autoplay har jagah allowed hai,
  isliye reel ab 100% chalegi
- Mute button ka icon + "vexaReelMute" setting automatic sync hote hain
- Video load fail ho to black screen ke bajaye clear message ("Video load nahi hua —
  internet check karo") dikhega
- `preload="auto"` — reel ab jaldi load hogi
- Viewer khulte hi pehli reel turant play hoti hai (IntersectionObserver ka wait nahi)

## Fix 2 — Upload me error aa raha tha 🔴

**Root cause (design bug):** Reel ke liye **2.8MB se bada video reject** ho jata tha —
aur phone se record hue videos almost hamesha 2.8MB se bade hote hain. Isliye sabko
upload error aata tha.

**Fix:**
- 2.8MB se bada video ab **auto-compress** hota hai (canvas + MediaRecorder, VP8/Opus
  webm, max 480px, target ≤2.6MB) — compress progress bhi dikhta hai
- Ek pass me na fit ho to ek aur chhota retry pass (360p) chalta hai
- Compress ke baad hi upload hota hai — "size limit" wala error khatam
- Compress possible na ho (purana browser) tabhi purana clear error message aata hai
- 90-sec limit waisi hi hai (browser me trim nahi hota)

**Dhyan do:** ye fix sirf **app-side** size limit handle karta hai. Agar Supabase
bucket hi galat configured hai (bucket not found / RLS / mime error), to wahi purana
"Storage Check → Fix SQL" wala flow chalao — wo setup ka masla hai, code ka nahi.

## Fix 3 — Video call: camera nahi chalta, call screen nahi dikhti 🔴

**Root cause (code bug):** `Calls.start()` me **pehle** mic/camera permission maanga
jata tha aur **uske baad** call screen khulti thi. Permission fail (block/camera busy)
hote hi code wapas return kar deta tha → **call screen khulti hi nahi thi**, sirf ek
toast aata tha. Isliye lagta tha "call screen nahi dikh raha + camera kaam nahi karta".

**Fix:**
- Ab **pehle call screen khulti hai** ("Connecting…"), **phir** mic/camera maanga jata hai
- Permission fail ho to bhi screen khuli rehti hai: exact reason likha dikhta hai
  (permission block / device nahi mila / camera doosre app me busy) + **Retry** aur
  **End** buttons milte hain
- Camera request ab **front camera** (`facingMode:'user'`) maangta hai — pehle
  `video:true` se Android par aksar **back camera** khulta tha, isliye "camera kaam
  nahi karta" lagta tha; constraint fail ho to plain request pe fallback
- Accept karte waqt permission fail ho to bhi clear reason dikhta hai
- Mic/Camera API missing ho to bhi clear message (crash nahi)

**APK side note:** APK me camera/mic ke liye Android runtime permission + WebView
`onPermissionRequest` pehle se granted hai. Pehli baar video call karte waqt Android
ka system popup aayega — **Allow** karna zaroori hai. Block kar diya ho to app info →
Permissions → Camera + Microphone allow karo.

---

## Verify bhi kiya gaya

- `node --check` — script.js syntax OK
- Live browser test (headless Chromium):
  - Reel viewer: `paused:false` (video chal raha hai, auto-mute fallback ne kaam kiya)
  - `Posts.compressVideo()`: real file → valid webm output ✓
  - Call screen: permission fail hone par bhi `screenOpen:true` + Retry/End buttons ✓
  - Console me zero errors
- Version: `Ver.CURRENT` = `6.4.2` (cache watchdog + `script.js?v=6.4.2`)

## Files changed (git diff stat)

```
 index.html |   2 +-
 script.js  | 205 +++++++++++++++++++++++++++++++++++++++++++++++++++++++------
 2 files changed, 187 insertions(+), 20 deletions(-)
```
