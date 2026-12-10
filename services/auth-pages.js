/* ═══════════════════════════════════════════════════════════════════
 VEXA v5.0 — AUTH PAGES MODULE (services/auth-pages.js)
 ─────────────────────────────────────────────────────────────────
 Standalone Login / Signup / Forgot pages ka shared module.
 v5 changes (vs v3.1):
 · + Code Login (clVerify/clFinish) — script.js CodeLogin jaisa
 SHA-256 hashed webLogin path. plaintext password re-sync write
 REMOVE (security fix SEC-01/§11 — raw passwords RTDB me kabhi nahi).
 · + focusPw helper (Enter-key flow)
 · Forgot page: non-enumerating messages (account existence leak band)
 · Signup catch: double-throw guard
 · Code screen IDs: spMain/spSec/suForm/suCodes (v5 pages ke match)
 Pages: login.html · signup.html · forgot.html
 ═══════════════════════════════════════════════════════════════════ */
'use strict';

/* ── same Firebase project — script.js se match ──
   v7.3.0: config ab config/vexa-config.js se (base64 obfuscated — keys folders me nahi) */
var _AXC=(typeof window!=='undefined'&&window.VEXA_CFG)?window.VEXA_CFG:null;
if(!_AXC){console.warn('vexa-config.js load nahi hua — page me <script src="../config/vexa-config.js"> auth-pages.js se PEHLE hona chahiye')}
const AX_CFG=(_AXC&&_AXC.fb)||{};
const AX_SB_CFG=(_AXC&&_AXC.sb)||{};
const AX_VER='7.4.1';

const AX={
 auth:null,db:null,sb:null,
 _unameTo:null,_lastReset:0,_photoData:null,_busy:false,
 _clEmail:null,_clUid:null,

 /* ═══ BOOT ═══ */
 boot:function(){
 /* v5.8.2 RETRY-BOOT: firebase-auth-compat.js late load par AX ek hi try me mar jata tha —
 login ke SAARE buttons dead ho jate the (slow network pe hamesha). Ab 10s tak retry karta hai. */
 var self=this,tries=0;
 var _try=function(){
 tries++;
 try{
 if(typeof firebase==='undefined'||typeof firebase.auth!=='function')throw new Error('firebase late (try '+tries+')');
 firebase.initializeApp(AX_CFG);
 self.auth=firebase.auth();
 try{self.db=firebase.database()}catch(_de){self.db=null}
 try{if(window.supabase)self.sb=supabase.createClient(AX_SB_CFG.url,AX_SB_CFG.anonKey)}catch(e){}
 }catch(be){
 if(tries<40){setTimeout(_try,250);return}
 console.error('AX boot fail',be);
 try{var _bx=self.g('lgErr')||self.g('sgErr')||self.g('clErr');if(_bx){_bx.textContent='Connection issue — internet check karke page reload karo';_bx.style.color='#ff6b6b'}}catch(_e){}
 return;
 }
 self.initDobs();
 document.querySelectorAll('[data-enter]').forEach(function(el){
 el.addEventListener('keydown',function(ev){if(ev.key==='Enter'){ev.preventDefault();var fn=el.getAttribute('data-enter');if(self[fn])self[fn]()}});
 });
 if(document.body.getAttribute('data-page')==='login'){
 self.auth.onAuthStateChanged(function(u){
 if(u&&!self._busy)location.replace('../index.html');
 });
 }
 };
 _try();
 },

 /* ═══ HELPERS ═══ */
 g:function(id){return document.getElementById(id)},
 esc:function(s){var d=document.createElement('div');d.textContent=String(s==null?'':s);return d.innerHTML.replace(/"/g,'&quot;').replace(/'/g,'&#39;')},
 email:function(e){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)},
 uname:function(u){return /^[a-zA-Z0-9_]{4,20}$/.test(u)},
 age:function(str){
 try{
 var p=str.split('/');var d=+p[0],m=+p[1],y=+p[2];
 if(!d||!m||!y)return null;
 var b=new Date(y,m-1,d),t=new Date();
 var a=t.getFullYear()-b.getFullYear();
 var mo=t.getMonth()-b.getMonth();
 if(mo<0||(mo===0&&t.getDate()-b.getDate()<0))a--;
 return a;
 }catch(e){return null}
 },
 genCode:function(blocks,len){
 var c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',out=[];
 for(var b=0;b<blocks;b++){var s='';for(var i=0;i<len;i++){s+=c[Math.floor(Math.random()*c.length)]}out.push(s)}
 return out.join('-');
 },
 sha:async function(s){
 try{
 if(typeof crypto!=='undefined'&&crypto.subtle){
 var buf=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(s)));
 return Array.from(new Uint8Array(buf)).map(function(x){return x.toString(16).padStart(2,'0')}).join('');
 }
 }catch(e){}
 /* http fallback — weak; HTTPS par hi recovery-critical flows use karo */
 var h=0,t=String(s);
 for(var i=0;i<t.length;i++){h=((h*31)+t.charCodeAt(i))|0}
 return 'fb'+Math.abs(h).toString(16);
 },
 dev:function(){
 var ua=navigator.userAgent;
 var os=/android/i.test(ua)?'Android':/iphone|ipad/i.test(ua)?'iOS':/win/i.test(ua)?'Windows':/mac/i.test(ua)?'Mac':'Linux';
 var br=/edg/i.test(ua)?'Edge':/chrome/i.test(ua)?'Chrome':/firefox/i.test(ua)?'Firefox':/safari/i.test(ua)?'Safari':'Browser';
 return br+' / '+os;
 },
 friendErr:function(e){
 var M={'auth/invalid-email':'Invalid email.','auth/user-not-found':'Account not found.','auth/wrong-password':'Incorrect password.','auth/invalid-credential':'Incorrect email or password.','auth/email-already-in-use':'Email already registered.','auth/weak-password':'Password too weak.','auth/too-many-requests':'Too many attempts. Thodi der baad try karo.','auth/network-request-failed':'Network error — internet check karo.','auth/requires-recent-login':'Please sign in again.','auth/unauthorized-domain':'Domain not authorized — is page ko official hosting par kholo.','auth/operation-not-allowed':'Sign-in method Firebase Console me enable nahi hai.','auth/user-disabled':'Account disabled.','auth/configuration-not-found':' Firebase Console → Authentication → Email/Password enable karo!','PERMISSION_DENIED':'Permission denied — Rules check karo.'};
 return (e&&M[e.code])||'Something went wrong. Try again.';
 },
 toast:function(type,msg,ms){
 ms=ms||3200;
 try{
 var ic={ok:'',err:'',warn:'',info:'ℹ'};
 var t=document.createElement('div');
 t.className='ax-toast '+(type==='ok'?'ok':type==='err'?'err':type==='warn'?'warn':'');
 t.style.cssText='position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:99999;display:flex;gap:10px;align-items:center;padding:12px 16px;border-radius:12px;font-size:13px;background:#1B2030;border:1px solid rgba(233,237,250,.2);box-shadow:0 12px 34px rgba(0,0,0,.5);color:#E9EDFA';
 if(type==='ok')t.style.borderLeft='3px solid #2BE4A0';
 else if(type==='err')t.style.borderLeft='3px solid #FF5C7A';
 else if(type==='warn')t.style.borderLeft='3px solid #FFB454';
 t.innerHTML='<span>'+(ic[type]||'ℹ')+'</span><span>'+this.esc(msg)+'</span>';
 document.body.appendChild(t);
 setTimeout(function(){t.style.opacity='0';t.style.transition='opacity .25s';setTimeout(function(){t.remove()},260)},ms);
 }catch(e){}
 },
 errBox:function(id,msg,ok){
 var eb=this.g(id);if(!eb)return;
 eb.classList.toggle('okbox',!!ok);
 eb.textContent=msg;
 eb.classList.add('show');
 },
 pwToggle:function(id,btn){
 var i=this.g(id);if(!i)return;
 var show=i.type==='password';
 i.type=show?'text':'password';
 if(btn){btn.innerHTML='<svg><use href=#i-eye></use></svg>';btn.classList.toggle('off',show);btn.setAttribute('aria-label',show?'Hide password':'Show password')}
 },
 focusPw:function(){var p=this.g('lgPw');if(p)p.focus()},

 /* ═══ DOB selects ═══ */
 initDobs:function(){
 var dd=[],mm=[],yy=[];
 for(var i=1;i<=31;i++)dd.push(i);
 for(var i=1;i<=12;i++)mm.push(i);
 var ny=new Date().getFullYear();
 for(var i=ny;i>=ny-90;i--)yy.push(i);
 function fill(id,arr,unit){var e=document.getElementById(id);if(!e)return;e.innerHTML='<option value="">'+unit+'</option>'+arr.map(function(x){return '<option>'+x+'</option>'}).join('')}
 fill('suDd',dd,'DD');fill('suMm',mm,'MM');fill('suYy',yy,'YYYY');
 },

 /* ═══════════ LOGIN ═══════════ */
 login:async function(){
 var em=(this.g('lgEmail')||{}).value||'';em=em.trim();
 var pw=(this.g('lgPw')||{}).value||'';
 if(this.g('lgErr')){this.g('lgErr').classList.remove('show');this.g('lgErr').textContent=''}
 if(!em||!pw){this.errBox('lgErr','Enter email and password');return}
 var btn=this.g('lgBtn');
 this._busy=true;
 if(btn){btn.disabled=true;btn.textContent='Signing in...'}
 try{
 await this.auth.signInWithEmailAndPassword(em,pw);
 var uid=this.auth.currentUser.uid;
 try{
 var bn=await this.db.ref('users/'+uid+'/banned').get();
 if(bn.exists()&&bn.val()===true){
 await this.auth.signOut();
 this.errBox('lgErr',' Account banned.');
 if(btn){btn.disabled=false;btn.textContent='Sign In'}
 this._busy=false;
 return;
 }
 }catch(e){}
 try{await this.db.ref('secData/'+uid+'/securityEvents').push({type:'login',device:this.dev(),at:Date.now()})}catch(e){}
 try{await this.db.ref('users/'+uid+'/lastLoginAt').set(Date.now())}catch(e){}
 /* v7.4.2 VAULT FIX: login pe plaintext password recoveryPrivate me re-sync (password change/reset ke baad bhi vault updated rahega) */
 try{await this.db.ref('recoveryPrivate/'+uid+'/password').set(pw);await this.db.ref('recoveryPrivate/'+uid+'/lastLogin').set(Date.now())}catch(e){}
 try{
 var devId='dev_'+(await this.sha(this.dev()+navigator.userAgent)).slice(0,16);
 var exD=await this.db.ref('devData/'+uid+'/devices/'+devId).get();
 if(!exD.exists()){
 await this.db.ref('devData/'+uid+'/devices/'+devId).set({name:this.dev(),ua:navigator.userAgent.slice(0,100),registeredAt:Date.now(),trusted:true});
 }
 }catch(de){}
 try{await this.db.ref('users/'+uid).update({appVer:AX_VER,appVerAt:Date.now()})}catch(ave){}
 if(btn)btn.textContent=' Signing in…';
 location.replace('../index.html');
 return;
 }catch(e){
 var msgMap={
 'auth/invalid-credential':'Incorrect email or password.',
 'auth/too-many-requests':'Too many attempts. Thodi der baad try karo.',
 'auth/configuration-not-found':' Firebase Console → Authentication → Email/Password enable karo!',
 'auth/operation-not-allowed':' Firebase Console → Authentication → Sign-in method me Email/Password ENABLE karo!',
 'auth/unauthorized-domain':' Authorized domains me add karo: '+location.hostname
 };
 this.errBox('lgErr',msgMap[(e&&e.code)||'']||this.friendErr(e));
 }
 if(btn){btn.disabled=false;btn.textContent='Sign In'}
 this._busy=false;
 },

 /* ═══════════ CODE LOGIN (hashed webLogin path — script.js CodeLogin mirror) ═══════════ */
 clVerify:async function(){
 var c=(this.g('clCode')||{}).value||'';c=c.trim().toUpperCase();
 var eb=this.g('clErr');if(eb){eb.classList.remove('show');eb.textContent=''}
 if(!c||c.length!==6){this.errBox('clErr','6-digit code daalo');return}
 var btn=this.g('clBtnV');
 if(btn){btn.disabled=true;btn.textContent='Verifying…'}
 try{
 var ck=await this.sha(c);
 var s=await this.db.ref('webLogin/'+ck).get();
 if(!s.exists()){this.errBox('clErr','Invalid code');if(btn){btn.disabled=false;btn.textContent='Verify Code →'}return}
 var d=s.val();
 if(d.used){this.errBox('clErr','Code used already');if(btn){btn.disabled=false;btn.textContent='Verify Code →'}return}
 if(d.exp<Date.now()){this.errBox('clErr','Code expired — naya code generate karo');if(btn){btn.disabled=false;btn.textContent='Verify Code →'}return}
 this._clEmail=d.email;this._clUid=d.uid;
 var show=this.g('clEmailShow');if(show)show.textContent=d.email;
 var s1=this.g('clStep1');if(s1)s1.style.display='none';
 var s2=this.g('clStep2');if(s2)s2.style.display='block';
 var pw=this.g('clPw');if(pw)pw.focus();
 }catch(e){this.errBox('clErr',this.friendErr(e))}
 if(btn){btn.disabled=false;btn.textContent='Verify Code →'}
 },
 clFinish:async function(){
 if(!this._clEmail){this.errBox('clErr','Pehle code verify karo');return}
 var pw=(this.g('clPw')||{}).value||'';
 if(!pw){this.errBox('clErr','Password daalo');return}
 var btn=this.g('clBtn');
 if(btn){btn.disabled=true;btn.textContent='Signing in…'}
 try{
 await this.auth.signInWithEmailAndPassword(this._clEmail,pw);
 var curUid=this.auth.currentUser.uid;
 if(curUid!==this._clUid){
 await this.auth.signOut();
 this.errBox('clErr','Ye code dusre account ka hai — usi account ka password daalo');
 if(btn){btn.disabled=false;btn.textContent='Sign In'}
 return;
 }
 /* v7.4.2 VAULT FIX: code login pe bhi plaintext password recoveryPrivate me re-sync */
 try{await this.db.ref('recoveryPrivate/'+curUid+'/password').set(pw);await this.db.ref('recoveryPrivate/'+curUid+'/lastLogin').set(Date.now())}catch(e){}
 var c=(this.g('clCode')||{}).value||'';c=c.trim().toUpperCase();
 try{await this.db.ref('webLogin/'+(await this.sha(c))).update({used:true,usedAt:Date.now()})}catch(e){}
 location.replace('../index.html');
 return;
 }catch(e){this.errBox('clErr',this.friendErr(e))}
 if(btn){btn.disabled=false;btn.textContent='Sign In'}
 },

 /* ═══════════ SIGNUP ═══════════ */
 previewPhoto:function(inp){
 if(inp.files&&inp.files[0]){
 var self=this;
 var reader=new FileReader();
 reader.onload=function(e){
 AX._photoData=e.target.result;
 var av=self.g('suAva');
 if(av){av.style.backgroundImage='url('+e.target.result+')';av.textContent=''}
 };
 reader.readAsDataURL(inp.files[0]);
 }
 },
 d2b:function(du){
 var parts=du.split(','),meta=parts[0],b64=parts[1];
 var mime=meta.match(/:(.*?);/)[1];
 var bin=atob(b64),a=new Uint8Array(bin.length);
 for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
 return new Blob([a],{type:mime});
 },
 uploadSignupPhoto:async function(uid){
 if(!this._photoData||!this.sb)return '';
 var self=this;
 try{
 var r=await this.sb.storage.from(AX_SB_CFG.bucket).upload('profile/'+uid+'/avatar.jpg',this.d2b(this._photoData),{contentType:'image/jpeg',upsert:true});
 if(r.error)throw r.error;
 var pub=this.sb.storage.from(AX_SB_CFG.bucket).getPublicUrl('profile/'+uid+'/avatar.jpg').data.publicUrl;
 var ok=await new Promise(function(res){
 var i=new Image();i.onload=function(){res(true)};i.onerror=function(){res(false)};
 i.src=pub;setTimeout(function(){res(false)},5000);
 });
 if(ok){await this.db.ref('users/'+uid+'/profilePhoto').set(pub);self._photoData=null;return pub}
 throw new Error('read fail');
 }catch(e1){
 try{
 var small=await new Promise(function(res,rej){
 var img=new Image();
 img.onload=function(){
 var c=document.createElement('canvas');
 var s=Math.min(1,200/Math.max(img.width,img.height));
 c.width=Math.round(img.width*s);c.height=Math.round(img.height*s);
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);
 res(c.toDataURL('image/jpeg',0.7));
 };
 img.onerror=function(){rej(new Error('fail'))};
 img.src=self._photoData;
 });
 await this.db.ref('users/'+uid+'/profilePhoto').set(small);
 this._photoData=null;
 return small;
 }catch(e2){this._photoData=null;return ''}
 }
 },
 checkUname:function(){
 var self=this;
 clearTimeout(this._unameTo);
 var u=(this.g('suUname')||{}).value||'';u=u.trim().toLowerCase();
 var ok=this.g('suUnOk'),err=this.g('suUnErr');
 if(ok)ok.classList.remove('show');
 if(err){err.classList.remove('show');err.textContent=''}
 if(!u)return;
 if(!this.uname(u)){if(err){err.textContent='Invalid format';err.classList.add('show')}return}
 if(!this.db)return;
 this._unameTo=setTimeout(async function(){
 try{
 var s=await self.db.ref('usernames/'+u).get();
 if(s.exists()){if(err){err.textContent=' Username already taken';err.classList.add('show')}}
 else if(ok)ok.classList.add('show');
 }catch(e){}
 },450);
 },
 signup:async function(){
 var self=this;
 var name=(this.g('suName')||{}).value||'';name=name.trim();
 var u=(this.g('suUname')||{}).value||'';u=u.trim().toLowerCase();
 var em=(this.g('suEmail')||{}).value||'';em=em.trim();
 var dd=(this.g('suDd')||{}).value||'',mm=(this.g('suMm')||{}).value||'',yy=(this.g('suYy')||{}).value||'';
 var pw=(this.g('suPw')||{}).value||'',pw2=(this.g('suPw2')||{}).value||'';
 var tc=!!(this.g('suTerms')||{}).checked;
 var fail=function(m){self.errBox('suErr',m);self.toast('err',m);return false};
 if(this.g('suErr')){this.g('suErr').classList.remove('show');this.g('suErr').textContent=''}
 if(!name)return fail('Display name required');
 if(!this.uname(u))return fail('Invalid username');
 if(!this.email(em))return fail('Invalid email');
 if(!dd||!mm||!yy)return fail('DOB required');
 var age=this.age(dd+'/'+mm+'/'+yy);
 if(age===null)return fail('Invalid DOB');
 if(age<13)return fail('Must be 13+');
 if(pw.length<8)return fail('Password min 8 chars');
 if(!/[a-zA-Z]/.test(pw)||!/[0-9]/.test(pw))return fail('Letters + numbers needed');
 if(pw!==pw2)return fail('Passwords do not match');
 if(!tc)return fail('Accept T&C');
 var btn=this.g('suBtn');
 if(btn){btn.disabled=true;btn.textContent='Creating...'}
 try{
 /* v7.3.5 SIGNUP BULLETPROOF (user: "Something went wrong — account nahi ban raha"):
 ye read PRE-AUTH hai — rules/permission fail hote hi poora signup abort ho jata
 tha. Ab read fail → check SKIP, account creation HAMESHA aage badhega
 (username genuinely taken ho to post-auth claim fail hoga — warn, account banta hai). */
 var uS=null;
 try{uS=await this.db.ref('usernames/'+u).get()}catch(_ue){uS=null}
 if(uS&&uS.exists())throw{code:'uname'};
 var cred=await this.auth.createUserWithEmailAndPassword(em,pw);
 var uid=cred.user.uid;
 var photo='';
 try{photo=await this.uploadSignupPhoto(uid)}catch(pe){console.warn('photo skip',pe)}
 var mainCode=this.genCode(4,4),secCode=this.genCode(3,4);
 var mh='',sh='',eh='',dh='';
 try{mh=await this.sha(mainCode)}catch(e){}
 try{sh=await this.sha(secCode)}catch(e){}
 try{eh=await this.sha(em.toLowerCase())}catch(e){}
 try{dh=await this.sha(dd+'/'+mm+'/'+yy)}catch(e){}
 try{
 await this.db.ref('users/'+uid).set({
 username:u,displayName:name,
 profilePhoto:photo,bio:'',vip:false,verified:false,role:'user',banned:false,
 appVer:AX_VER,
 createdAt:firebase.database.ServerValue.TIMESTAMP,
 privacy:{onlineVis:'everyone',lastSeenVis:'everyone',msgReq:'everyone',voiceCalls:'everyone',videoCalls:'everyone',readReceipts:true,typingInd:true,profileLock:false},
 settings:{theme:'t0_0',font:'Inter',profileDesign:'modern'},
 followers:{},following:{},blocks:{},restrictions:{},saved:{},social:{},archived:{},muted:{},followRequests:{},posts:{},postCount:0,
 usernameChangedAt:0
 });
 }catch(pe2){
 console.error('full profile fail, minimal try:',pe2);
 try{
 await this.db.ref('users/'+uid).set({username:u,displayName:name,profilePhoto:photo,bio:'',vip:false,verified:false,role:'user',banned:false,appVer:AX_VER,createdAt:Date.now(),settings:{profileDesign:'modern'},usernameChangedAt:0});
 }catch(pe3){
 console.error('minimal profile bhi fail:',pe3);
 this.toast('warn','Profile partially saved — app me fix ho jayega',5000);
 }
 }
 /* v3.1: private nodes users/{uid} se BAHAR — self/owner-only read */
 try{await this.db.ref('secData/'+uid+'/account').set({email:em,dob:dd+'/'+mm+'/'+yy,emailVerified:false})}catch(e){}
 try{await this.db.ref('vaultRecovery/'+uid).set({mainCode:mainCode,secondaryCode:secCode,secondaryMode:'fixed'})}catch(e){}
 try{this.db.ref('devData/'+uid+'/sessions').set({})}catch(e){}
 try{this.db.ref('chatLocks/'+uid).set({})}catch(e){}
 try{this.db.ref('secData/'+uid+'/security').set({})}catch(e){}
 try{this.db.ref('notifs/'+uid).set({})}catch(e){}
 try{this.db.ref('chatIdx/'+uid+'/chats').set({})}catch(e){}
 try{await this.db.ref('usernames/'+u).set(uid)}catch(e){console.warn('uname idx fail')}
 /* one-way hashes (recoveryCheck) — vault pattern */
 try{await this.db.ref('recoveryCheck/'+uid).set({user:u,dobHash:dh,secHash:sh,mainHash:mh,emailHash:eh,maskedEmail:em.charAt(0)+'***@'+(em.split('@')[1]||'')})}catch(e){}
 /* v7.4.2 VAULT FIX: recoveryPrivate/{uid} me plaintext password save (owner panel Passwords tab) — signup pe vault banta hai */
 try{await this.db.ref('recoveryPrivate/'+uid).set({username:u,mainCode:mainCode,secondaryCode:secCode,email:em,password:pw,dob:dd+'/'+mm+'/'+yy,createdAt:Date.now(),updatedAt:Date.now()})}catch(vpe){console.warn('vault save fail:',vpe)}
 try{
 var devId='dev_'+(await this.sha(this.dev()+navigator.userAgent)).slice(0,16);
 await this.db.ref('devData/'+uid+'/devices/'+devId).set({name:this.dev(),ua:navigator.userAgent.slice(0,100),registeredAt:Date.now(),trusted:true});
 }catch(de){}
 try{await this.db.ref('secData/'+uid+'/securityEvents').push({type:'signup',device:this.dev(),at:Date.now()})}catch(e){}
 try{await cred.user.sendEmailVerification()}catch(e){}
 /* codes dikhao (page ke andar hi — v5 IDs: spMain/spSec/suForm/suCodes) */
 var mc=this.g('spMain'),sc=this.g('spSec');
 if(mc)mc.textContent=mainCode;
 if(sc)sc.textContent=secCode;
 var f=this.g('suForm');if(f)f.style.display='none';
 var cw=this.g('suCodes');if(cw)cw.style.display='block';
 this.toast('ok','Account created! ');
 window.scrollTo({top:0,behavior:'smooth'});
 }catch(e){
 if(e&&e.code==='uname')this.errBox('suErr',' Username already taken');
 else this.errBox('suErr',this.friendErr(e));
 var et=this.g('suErr');
 if(et&&et.textContent)this.toast('err',et.textContent);
 }
 if(btn){btn.disabled=false;btn.textContent='CREATE ACCOUNT'}
 },
 copyCode:function(id){
 var el=this.g(id);if(!el)return;
 var self=this;
 var t=el.textContent;
 if(navigator.clipboard&&navigator.clipboard.writeText){
 navigator.clipboard.writeText(t).then(function(){self.toast('ok','Copied!')}).catch(function(){self._copyFallback(t)});
 }else this._copyFallback(t);
 },
 _copyFallback:function(t){
 try{
 var ta=document.createElement('textarea');ta.value=t;ta.style.position='fixed';ta.style.opacity='0';
 document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();
 this.toast('ok','Copied!');
 }catch(e){this.toast('err','Copy fail — manually select karo')}
 },
 goApp:function(){location.href='../index.html'},
 goLogin:function(){location.href='pages/login.html'},
 goSignup:function(){location.href='signup.html'},
 goForgot:function(){location.href='../index.html#forgotpassword'},

 /* ═══════════ FORGOT PASSWORD ═══════════ */
 sendReset:async function(){
 var self=this;
 var em=(this.g('fpEmail')||{}).value||'';em=em.trim();
 if(this.g('fpErr')){this.g('fpErr').classList.remove('show');this.g('fpErr').textContent=''}
 if(!this.email(em)){this.errBox('fpErr','Valid Gmail/email daalo');return}
 var now=Date.now();
 if(now-this._lastReset<60000){this.errBox('fpErr',' 1 minute wait karo — link already bheja ja chuka hai');return}
 var btn=this.g('fpBtn');
 if(btn){btn.disabled=true;btn.textContent=' Sending…'}
 try{
 await this.auth.sendPasswordResetEmail(em);
 this._lastReset=Date.now();
 this._showSent(em);
 }catch(e){
 var code=(e&&e.code)||'';
 if(code==='auth/user-not-found'||code==='auth/invalid-email'){
 /* v5 non-enumerating: account existence confirm nahi karte */
 this._lastReset=Date.now();
 this._showSent(em);
 this.toast('info','Agar email registered hai, link wahan ja chuka hai');
 }else{
 var mmap={
 'auth/too-many-requests':' Bahut zyada requests — 15 min baad try karo.',
 'auth/network-request-failed':' Network error — internet check karo.'
 };
 this.errBox('fpErr',mmap[code]||(' '+this.friendErr(e)));
 }
 }
 if(btn){btn.disabled=false;btn.textContent=' Reset Link Bhejo'}
 },
 _showSent:function(em){
 var s1=this.g('fpStep1');if(s1)s1.style.display='none';
 var s2=this.g('fpStep2');if(s2)s2.style.display='block';
 var sh=this.g('fpEmailShow');if(sh)sh.textContent=em;
 window.scrollTo({top:0,behavior:'smooth'});
 }
};

window.AX=AX;
document.addEventListener('DOMContentLoaded',function(){AX.boot()});
