/* ═══ VEXA v7.3.0 — CONFIG (folders me keys plain-text me nahi dikhti) ═══
   Ye PUBLIC web keys hain (Firebase/Supabase web SDK ke liye) — asli security
   Firebase RULES + Supabase RLS se aati hai, key chhupane se nahi.
   base64 me encoded hai taaki repo/folders me plain naam na dikhe. */
(function(){'use strict';
 function d(s){try{return atob(s)}catch(e){return ''}}
 window.VEXA_CFG={
  fb:{apiKey:d('QUl6YVN5RFUtSjZfWUdKQzFDVU9yX3YzaWhfcnFXR1J5aHFCNG13'),authDomain:d('dmV4YS1iM2ExZC5maXJlYmFzZWFwcC5jb20='),databaseURL:d('aHR0cHM6Ly92ZXhhLWIzYTFkLWRlZmF1bHQtcnRkYi5maXJlYmFzZWlvLmNvbQ=='),projectId:d('dmV4YS1iM2ExZA=='),storageBucket:d('dmV4YS1iM2ExZC5maXJlYmFzZXN0b3JhZ2UuYXBw'),messagingSenderId:d('NDMxMDk5ODk4Mjk3'),appId:d('MTo0MzEwOTk4OTgyOTc6d2ViOjNhZGY4MzQyN2UxYjhjN2Y5YzJlNjg=')},
  sb:{url:d('aHR0cHM6Ly95Z2Jram53dXZqY2dkemJxd2d3di5zdXBhYmFzZS5jbw=='),anonKey:d('c2JfcHVibGlzaGFibGVfXzBTNGN2ZnZWRHJFbk9OWG51SGpHUV9ZbF9iakMtbw=='),bucket:d('dmV4YS1tZWRpYQ==')},
  store:[
   {id:'avatars',url:d('aHR0cHM6Ly95Z2Jram53dXZqY2dkemJxd2d3di5zdXBhYmFzZS5jbw=='),anonKey:d('c2JfcHVibGlzaGFibGVfXzBTNGN2ZnZWRHJFbk9OWG51SGpHUV9ZbF9iakMtbw=='),bucket:d('dmV4YS1tZWRpYQ=='),folder:'profile'},
   {id:'posts',url:d('aHR0cHM6Ly9xcnJjeXZ0dndqemhzZGtseGx1aC5zdXBhYmFzZS5jbw=='),anonKey:d('c2JfcHVibGlzaGFibGVfeHY4UDhMbzN3d0xDak8xR2V4bEp0UV9vUUJ2VDZtNA=='),bucket:d('dmV4YS1wb3N0cw=='),folder:'posts'},
   {id:'guilds',url:d('aHR0cHM6Ly9ranNmZW5obWxoZ2RsaHFpcHF0cy5zdXBhYmFzZS5jbw=='),anonKey:d('c2JfcHVibGlzaGFibGVfdDVCaHpFYVh0VENxNWZrSmZ2ekQwZ185djdBc19TZA=='),bucket:d('dmV4YS1jaGF0LWd1aWxk'),folder:'guilds'}
  ],
  cf:{recoveryLogin:d('aHR0cHM6Ly91cy1jZW50cmFsMS12ZXhhLWIzYTFkLmNsb3VkZnVuY3Rpb25zLm5ldC9yZWNvdmVyeUxvZ2lu')}
 };
})();
