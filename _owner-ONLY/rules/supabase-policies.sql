-- ═════════════════════════════════════════════════════════════════════
-- VEXA — SUPABASE-FIX.sql (v7.3.1) — REEL/POST UPLOAD FAIL ka pakka fix
-- LIVE DIAGNOSIS (Dec 09, 2026 — real bucket tests):
--   vexa-media      (project-1) → video REJECT (image-only) + anon INSERT RLS-deny
--   vexa-posts      (project-2) → BUCKET EXIST HI NAHI KARTA (NoSuchBucket)
--   vexa-chat-guild (project-3) → video/mp4 + webm anon upload ✓, public read ✓
--                                (lekin .mov / audio REJECT — mime list chhoti hai)
-- APP SIDE (v7.3.1): reel/video/song ab guilds bucket (project-3) par route hote
--                    hain — ye SQL server-side buckets ko sahi banata hai.
--
-- KAISE CHALANA HAI: har project ka apna SQL Editor hai (dashboard → SQL Editor).
-- ── PROJECT-2 (qrrcyvtvwjzhsdklxluh.supabase.co) me: SECTION 1 chalao
-- ── PROJECT-3 (kjsfenhmlhgdlhqipqts.supabase.co) me: SECTION 2 chalao
-- ── PROJECT-1 (ygbkjnwuvjcgdzbqwgwv.supabase.co) me: SECTION 3 chalao
-- ═════════════════════════════════════════════════════════════════════

-- ═════════════════════════════════════════════════════════════════
-- SECTION 1 — PROJECT-2 (vexa-posts wala) me chalao
-- Bucket create karo (YEHI MISSING THA — isliye post upload crash → Firebase fallback)
-- ═════════════════════════════════════════════════════════════════
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'vexa-posts', 'vexa-posts', true, 262144000,
  array['image/png','image/jpeg','image/jpg','image/webp','image/gif',
        'video/mp4','video/webm','video/quicktime','video/x-matroska',
        'audio/mpeg','audio/mp4','audio/wav','audio/ogg','audio/aac']
)
on conflict (id) do update
  set public = true,
      file_size_limit = 262144000,
      allowed_mime_types = excluded.allowed_mime_types;

-- RLS: sab padh sake (public playback)
drop policy if exists "vexa_posts_public_read" on storage.objects;
create policy "vexa_posts_public_read"
  on storage.objects for select
  using (bucket_id = 'vexa-posts');

-- RLS: VEXA app (anon key) insert/update/delete kar sake — bucket-scoped
drop policy if exists "vexa_posts_app_insert" on storage.objects;
create policy "vexa_posts_app_insert"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'vexa-posts');

drop policy if exists "vexa_posts_app_update" on storage.objects;
create policy "vexa_posts_app_update"
  on storage.objects for update
  to anon, authenticated
  using (bucket_id = 'vexa-posts');

drop policy if exists "vexa_posts_app_delete" on storage.objects;
create policy "vexa_posts_app_delete"
  on storage.objects for delete
  to anon, authenticated
  using (bucket_id = 'vexa-posts');

-- ═════════════════════════════════════════════════════════════════
-- SECTION 2 — PROJECT-3 (vexa-chat-guild wala) me chalao
-- REELS ka main bucket — video already pass; mime list bada karo
-- (.mov iPhone videos + audio notes + reel thumbnails/images ke liye)
-- ═════════════════════════════════════════════════════════════════
update storage.buckets
  set allowed_mime_types = array['video/mp4','video/webm','video/quicktime','video/x-matroska',
                                 'audio/mpeg','audio/mp4','audio/wav','audio/ogg','audio/aac',
                                 'image/jpeg','image/png','image/webp'],
      file_size_limit = 262144000
  where id = 'vexa-chat-guild';

-- (Policies guilds me already kaam kar rahi hain — live test me anon insert +
--  public read dono pass hue. Phir bhi fallback guard, idempotent:)
drop policy if exists "vexa_guild_public_read" on storage.objects;
create policy "vexa_guild_public_read"
  on storage.objects for select
  using (bucket_id = 'vexa-chat-guild');

drop policy if exists "vexa_guild_app_insert" on storage.objects;
create policy "vexa_guild_app_insert"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'vexa-chat-guild');

-- ═════════════════════════════════════════════════════════════════
-- SECTION 3 — PROJECT-1 (vexa-media / avatars wala) me chalao
-- LIVE TEST: anon INSERT par "row-level security policy" violation —
-- isliye AVATAR upload chupke se fail → Firebase fallback → fail.
-- Image-only bucket hi rakho (app design), par insert allow karo.
-- ═════════════════════════════════════════════════════════════════
update storage.buckets
  set allowed_mime_types = array['image/png','image/jpeg','image/jpg','image/webp','image/gif'],
      file_size_limit = 10485760
  where id = 'vexa-media';

drop policy if exists "vexa_media_public_read" on storage.objects;
create policy "vexa_media_public_read"
  on storage.objects for select
  using (bucket_id = 'vexa-media');

drop policy if exists "vexa_media_app_insert" on storage.objects;
create policy "vexa_media_app_insert"
  on storage.objects for insert
  to anon, authenticated
  with check (bucket_id = 'vexa-media');

drop policy if exists "vexa_media_app_update" on storage.objects;
create policy "vexa_media_app_update"
  on storage.objects for update
  to anon, authenticated
  using (bucket_id = 'vexa-media');

-- ═════════════════════════════════════════════════════════════════
-- VERIFY (har project me chalao):
--   select id, public, allowed_mime_types from storage.buckets;
--   select bucket_id, count(*) from storage.objects group by 1;
-- Phir app me reel post karke dekho — ab 403/404/415 nahi aayega.
-- ═════════════════════════════════════════════════════════════════
