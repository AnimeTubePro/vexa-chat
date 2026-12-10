# VEXA CHAT — v7.3.8

## Folder structure (compact)
- `index.html` / `chat.html` / `login.html` / `signup.html` / `forgot.html` — app screens
- `pages/` — owner panel (owner.html) + terms/privacy
- `js/` `services/` `css/` `config/` `assets/` — app code + runtime config + media
- `docs/vexa-user-guide.pdf` — normal user guide

## Deploy
Public files host pe upload karo — bas itna. (`?v=` cache-busting already in tags.)

## ⚠️ _owner-ONLY/ — PRIVATE FOLDER (upload na karo!)
Is folder me **critical cheezein** hain jo normal user ko nahi dikhani:
- `rules/` — Firebase DB rules, Storage rules, Supabase policies (CONSOLE me PASTE karo)
- `docs/` — setup guides, APK signing, deployment, full CHANGES log
Ye sirf OWNER ke liye hai — hosting pe public karna mat.
