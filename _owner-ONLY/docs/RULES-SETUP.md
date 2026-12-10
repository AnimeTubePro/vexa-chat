# VEXA — RULES SETUP GUIDE (v7.3.5 GOLD)

## Firebase Realtime Database Rules (DB paths — account/message/follow/call)

1. Firebase Console → apna project (vexa-b3a1d) → **Build → Realtime Database**
2. **Rules** tab kholo
3. `rules/database.rules.json` (ya zip ke root wala) ka **poora content** paste karo
4. **Publish** dabao — done ✓

### Verify (app me):
- Naya account banao → koi error nahi aana chahiye
- Message bhejo → deliver + seen tick
- Follow/unfollow karo → turant ho
- Call karo → ring → accept → end (ek side se cut = dono side cut)
- Reel/post upload → v7.3.1 SQL bhi chahiye (REEL-FIX/SUPABASE-FIX.sql)

### Common errors:
| Error | Matlab | Fix |
|---|---|---|
| permission denied | rules publish nahi hue / purane hain | Upar wale steps dobara |
| Index not defined | orderByChild par .indexOn missing | min.json wala file paste karo (same rules) |
| Client is offline | net/RTDB connection | internet check, app restart |

## Supabase Storage (reel/post/avatar buckets)
- Alag cheez hai — 3 projects ke SQL Editor me `REEL-FIX/SUPABASE-FIX.sql` ke
  sections chalao (Section 1 → project-2, 2 → project-3, 3 → project-1)

## Firebase Storage Rules (fallback uploads)
- Firebase Console → Storage → Rules → zip ke `rules/storage.rules` paste → Publish
