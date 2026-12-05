# VEXA — AnimeTubePro Studio

<p align="center">
  <img src="logo-v44.png" alt="VEXA logo" width="112">
</p>

<h1 align="center">VEXA</h1>
<p align="center"><strong>BEYOND SOCIAL. BEYOND 2050.</strong></p>
<p align="center">A social, messaging and communication web app by AnimeTubePro Studio.</p>

<p align="center">
  <a href="https://animetubepro.github.io/vexa-chat/">🌐 Open VEXA Live Website</a> ·
  <a href="https://www.mediafire.com/file/wa0l16rgnyd0y5v/app-release.apk/file">📱 Download VEXA Android APK</a> ·
  <a href="https://github.com/AnimeTubePro/vexa-chat">Source Repository</a> ·
  <a href="CHANGES.md">Changelog</a>
</p>

## Official links

| Resource | Link |
|---|---|
| **VEXA Live Website** | https://animetubepro.github.io/vexa-chat/ |
| **Android APK download** | https://betadrop.app/i/FtLFYJ |
| **GitHub source code** | https://github.com/AnimeTubePro/vexa-chat |

> **APK link note:** The MediaFire URL above is the fallback APK URL currently hardcoded in `script.js`. The app can replace this link at runtime using the Firebase `versionApp/apkUrl` setting. If the owner updates the APK URL in Firebase, update this README link as well so the public download link stays current.

---

## Version status

The repository currently contains three version indicators that do not fully match:

| Source | Version shown |
|---|---:|
| `script.js` runtime version (`Ver.CURRENT`) | **6.4.2** |
| `script.js` cache watchdog | **6.4.2** |
| `package.json` | **6.4.1** |
| Latest entry in `CHANGES.md` | **6.4.1** |
| Main page metadata / visible product branding | **VEXA v5.0** |

**README version reference:** This README describes the current runtime as **v6.4.2**, because that is the version set in `script.js`. The package metadata, changelog and visible v5.0 branding should be synchronized in a future version update. Do not assume these labels are interchangeable.

## About

VEXA brings social features and communication tools together in one browser-based application. The project includes a social feed, user profiles, messaging, group conversations, voice/video call interfaces, local discovery, games, account tools and backup/recovery interfaces.

**Live application:** https://animetubepro.github.io/vexa-chat/

## Features

### Social and discovery
- Home/feed and post/reel areas
- User profiles and username-based discovery
- Search, follow and profile customization flows
- Notifications
- Optional local discovery / Local Scan

### Messaging
- Direct conversations
- Group creation and member management
- Group messages with sender names
- Unread indicators and group notifications
- Message reply, reaction, archive, mute and lock-related UI
- Chat view integrated into `index.html`

### Calls and sharing
- Voice and video call interfaces
- Screen-sharing interface
- Conversation file-sharing flows
- Google Drive integration in the project

### Personalization and utilities
- Responsive desktop and mobile layouts
- UI mode and navigation controls
- Games area
- App-lock interface
- Privacy and settings views

### Account and backup tools
- Sign-in and account creation pages
- Forgot/recovery entry point
- `.vexa` vault/backup interface
- Temporary-access and recovery-related flows
- Separate owner/staff project areas

> Feature interfaces may depend on Firebase configuration, database rules, Supabase configuration, OAuth setup, browser permissions and deployment settings. A visible button or screen alone does not confirm that its connected service is configured or operational.

## Latest documented changes

See [`CHANGES.md`](CHANGES.md) for the full history.

### v6.4.1 — 5 December 2026
- Fixed modal scrolling by correcting modal content overflow behavior.
- Added safer icon/title rendering so SVG markup is rendered as icons instead of appearing as raw text.
- Improved top-bar title and notification text rendering.
- Updated version metadata and asset cache versions.

### v6.4.0 — 5 December 2026
- Added group chat creation and member management.
- Added group messages, sender names, unread indicators and group notifications.
- Improved vertical scrolling and touch behavior across scrollable areas.
- Fixed icon rendering and related display issues.

### Runtime code note
The current `script.js` sets `Ver.CURRENT` and its cache watchdog to **6.4.2**. The changelog currently documents through v6.4.1, so consult the actual source and changelog before treating 6.4.2 as a fully documented release.

## Project structure

Important repository paths:

| Path | Purpose |
|---|---|
| `index.html` | Main application entry point |
| `login.html` | Login page |
| `signup.html` | Account creation page |
| `forgot.html` | Recovery entry page |
| `chat.html` | Redirects to the integrated chat view in `index.html` |
| `script.js` | Main application logic and runtime version |
| `style.css` | Main styles |
| `redesign.css` | Additional redesign styles |
| `chat.css` | Chat-related styles |
| `vexa-ui.js` | UI engine and interface controls |
| `vexa-tokens.css` | Design tokens and shared UI styling |
| `services/` | Application service modules |
| `backend/` | Backend-related project files |
| `database/` | Database-related files |
| `database.rules.json` | Firebase Realtime Database rules file |
| `supabase-policies.sql` | Supabase policy SQL |
| `staff/` | Staff tools |
| `game/` | Game-related files |
| `ads/` | Advertising-related files |
| `docs/` | Documentation |
| `owner.html` | Standalone owner panel |
| `panel-vault.js`, `vault-ui.js`, `vexa-drive.js` | Vault and Drive-related modules |
| `CHANGES.md` | Development changelog |
| `vexa-user-guide.pdf` | User guide |

## Run locally

Requirements:
- Python 3 (for the simple local static server)
- A modern browser

Clone the repository and start a local server:

```bash
git clone https://github.com/AnimeTubePro/vexa-chat.git
cd vexa-chat
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

You can also use the repository's configured npm script where Python 3 is installed:

```bash
npm start
```

Some browser capabilities, including geolocation, require a secure context. Use HTTPS for deployed testing; modern browsers generally treat `localhost` as a secure context.

## Deployment checklist

1. Review `CHANGES.md` and the source files being deployed.
2. Confirm the correct Firebase project and Authentication authorized domains.
3. Review `database.rules.json` carefully before applying database rules.
4. Review `supabase-policies.sql` before applying storage policies.
5. Verify OAuth client settings and authorized origins for Google services.
6. Test sign-in, sign-up, direct messaging, group messaging and account recovery.
7. Test the app on desktop and mobile browsers.
8. Verify that all referenced CSS and JavaScript assets load at the intended versions.
9. Synchronize `Ver.CURRENT`, the cache watchdog, `package.json`, changelog entries and visible version labels before publishing a release.

**Important:** Do not blindly deploy example database rules to a production Firebase project. Review read/write permissions and test with ordinary user accounts. Never commit private API keys, OAuth client secrets, service-account files, recovery secrets or user credentials.

## Security and privacy

- Enforce authorization in Firebase rules and trusted backend services; hiding a UI control is not access control.
- Keep private account and recovery data restricted to explicitly authorized workflows.
- Request location, camera and microphone permissions only when the related feature is used.
- Keep Local Scan optional and explain location use clearly.
- Do not store secrets or personal user data in source control.
- Review third-party service permissions before enabling integrations.

## Troubleshooting

| Symptom | Checks |
|---|---|
| Images do not load | Check image URLs, storage access policies, network requests and browser console errors |
| Login or signup fails | Check Firebase Authentication settings and authorized domains |
| Data does not appear | Check Realtime Database paths, rules and browser console |
| Drive connection fails | Check OAuth client ID, authorized origins and redirect configuration |
| Group chat fails | Check deployed JavaScript version and Firebase rules for group data paths |
| Modals do not scroll | Confirm the latest modal overflow styles are deployed |
| Old scripts or styles remain | Check asset query versions and perform a hard refresh |

## Development notes

- Keep desktop and mobile behavior usable and consistent.
- Test changes against both authenticated and signed-out states.
- Re-test database permissions whenever data paths change.
- Update `CHANGES.md` for user-visible changes.
- Keep all version indicators synchronized for each release.

## License

The repository's `package.json` currently declares `UNLICENSED`. No open-source reuse license is granted by this README. Obtain permission from the project owner before redistributing or reusing project code or assets.

---

<p align="center">
  <strong>VEXA — BEYOND SOCIAL. BEYOND 2050.</strong><br>
  AnimeTubePro Studio
</p>
