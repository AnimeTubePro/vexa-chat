/* ═══════════════════════════════════════════════════════════════════
 VEXA v5.0 — UI Engine (vexa-ui.js)
 ─────────────────────────────────────────────────────────────────
 §10 UI Mode Switcher (auto / desktop / mobile — persisted)
 §07/§08 Desktop sidebar + right panel wiring, mobile bottom-sheet
 §28 Keyboard shortcuts, live nav sync
 §12 Personalized greeting (home)
 §16 VEXA ID mini-card (right panel, non-sensitive fields only)
 Zero dependency on app internals beyond public hooks (V.go, V.g,
 Settings.open, QFab.*, Posts.fabTap, V.openProfile).
 ═══════════════════════════════════════════════════════════════════ */
'use strict';
(function(){
 var LS_MODE='vexaUiMode', LS_SIDE='vexaSideCollapsed';
 var DESKTOP_MIN=1100, TABLET_MIN=720;

 var U5=window.VexaUI5={
 mode:'auto',
 _sheet:null,

 /* ── helpers ── */
 g:function(id){return document.getElementById(id)},
 esc:function(s){var d=document.createElement('div');d.textContent=String(s==null?'':s);return d.innerHTML.replace(/"/g,'&quot;').replace(/'/g,'&#39;')},
 store:function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}},

 /* ═══ §10 MODE ENGINE ═══ */
 loadMode:function(){
 var m=this.store(LS_MODE);
 this.mode=(m==='desktop'||m==='mobile'||m==='auto')?m:'auto';
 },
 viewportClass:function(){
 var w=window.innerWidth||document.documentElement.clientWidth;
 return w>=DESKTOP_MIN?'desktop':(w>=TABLET_MIN?'tablet':'mobile');
 },
 applyMode:function(){
 var eff=(this.mode==='auto')?this.viewportClass():this.mode;
 var b=document.body;
 b.classList.remove('v5-mode-desktop','v5-mode-tablet','v5-mode-mobile');
 b.classList.add('v5-mode-'+eff);
 b.classList.toggle('v5-side-min',this.store(LS_SIDE)==='1');
 this.syncSeg();
 return eff;
 },
 setMode:function(m,persist){
 if(m!=='desktop'&&m!=='mobile'&&m!=='auto')m='auto';
 this.mode=m;
 if(persist!==false)this.store(LS_MODE,m);
 var eff=this.applyMode();
 try{V.toast('info','Interface: '+(m==='auto'?'Auto ('+eff+')':m))}catch(e){}
 },
 cycleMode:function(){
 var order=['auto','desktop','mobile'];
 this.setMode(order[(order.indexOf(this.mode)+1)%order.length]);
 },
 syncSeg:function(){
 var seg=this.g('v5ModeSeg');
 if(!seg)return;
 var self=this;
 seg.querySelectorAll('button[data-m]').forEach(function(bt){
 bt.classList.toggle('sel',bt.getAttribute('data-m')===self.mode);
 bt.setAttribute('aria-pressed',bt.getAttribute('data-m')===self.mode?'true':'false');
 });
 },

 /* ═══ §07 SIDEBAR ═══ */
 toggleSide:function(){
 var min=this.store(LS_SIDE)==='1'?'0':'1';
 this.store(LS_SIDE,min);
 document.body.classList.toggle('v5-side-min',min==='1');
 },
 syncNav:function(sc){
 document.querySelectorAll('.v5ni[data-sc]').forEach(function(n){
 n.classList.toggle('act',n.getAttribute('data-sc')===sc);
 });
 /* overlay sidebar closes after navigation on touch layouts */
 if(document.body.classList.contains('v5-mode-mobile'))return;
 var eff=(this.mode==='auto')?this.viewportClass():this.mode;
 if(eff==='mobile')return;
 },

 /* ═══ §12 GREETING (home) ═══ */
 greeting:function(){
 var w=document.querySelector('#sc-home .pgc');
 if(!w||this.g('v5Greet'))return;
 var h=new Date().getHours();
 var g=h<5?'Late night mode':h<12?'Good morning':h<17?'Good afternoon':h<21?'Good evening':'Good night';
 var d=new Date();
 var days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
 var el=document.createElement('div');
 el.id='v5Greet';el.className='v5r-card';
 el.style.cssText='margin-bottom:14px;animation:v5fadeUp .35s var(--v5-ease)';
 el.innerHTML='<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">'
 +'<div><div style="font-family:var(--v5-font-head);font-weight:700;font-size:18px;color:var(--v5-white)" id="v5GreetTxt">'+this.esc(g)+' </div>'
 +'<div style="font-size:12px;color:var(--v5-silver);margin-top:3px">'+days[d.getDay()]+', '+(d.getMonth()+1)+'/'+d.getDate()+' — private network ready</div></div>'
 +'<button type="button" class="btn bp bsm" onclick="Posts.fabTap()"><svg><use href=#i-spark></use></svg> Create</button></div>';
 w.insertBefore(el,w.firstChild);
 this._fillGreetName();
 },
 _fillGreetName:function(){
 var self=this,tries=0;
 (function poll(){
 var t=self.g('v5GreetTxt');
 if(!t)return;
 var me=window.me||null;
 if(me&&me.displayName){var base=t.textContent.split(',')[0];if(t.textContent.indexOf(me.displayName)<0)t.textContent=base+', '+me.displayName;return}
 if(++tries<10)setTimeout(poll,2000);
 })();
 },

 /* ═══ §16 VEXA ID CARD (right panel) ═══ */
 fillIdCard:function(){
 var un=this.g('v5IdUn'),nm=this.g('v5IdName'),ui=this.g('v5IdUid'),av=this.g('v5IdAva');
 if(!un)return;
 var me=window.me||null,uid=(window.V&&V.uid)||'';
 /* BOOT-FIX: pehle yahan bina-guard firebase.auth() chal raha tha —
 initializeApp se PEHLE call hote hi uncaught FirebaseError aata tha aur
 ID-card poll mar jata tha. Ab apps.length guard + try/catch. */
 if(!uid){
 try{
 if(window.firebase&&firebase.apps&&firebase.apps.length&&firebase.auth().currentUser)uid=firebase.auth().currentUser.uid;
 }catch(e){}
 }
 if(me){
 if(nm)nm.textContent=me.displayName||'User';
 if(un)un.textContent='@'+(me.username||'user');
 if(av&&me.profilePhoto){av.style.backgroundImage='url("'+String(me.profilePhoto).replace(/"/g,'%22')+'")';av.textContent=''}
 else if(av&&!av.textContent)av.textContent=(me.displayName||'U').charAt(0).toUpperCase();
 }
 if(ui&&uid)ui.textContent='UID '+String(uid).slice(0,10)+'…';
 },
 _watchId:function(){
 var self=this,tries=0;
 (function poll(){
 self.fillIdCard();
 /* ID-CARD FIX: me AUR uid dono aaye + card sach me bhara — tab tak poll
 (~60s). Pehle 30s ka sirf `!me` check tha → late login par card "—" rehta */
 var ui=self.g('v5IdUid');
 var done=window.me&&window.V&&V.uid&&ui&&ui.textContent&&ui.textContent.indexOf('—')<0;
 if(!done&&++tries<40)setTimeout(poll,1500);
 })();
 },

 /* ═══ §08 BOTTOM SHEET (mobile mode switcher) ═══ */
 openSheet:function(){
 if(this._sheet){this._sheet.classList.add('open');this.syncSeg();return}
 var self=this;
 var sh=document.createElement('div');
 sh.className='v5-sheet';sh.id='v5Sheet';sh.setAttribute('role','dialog');sh.setAttribute('aria-modal','true');sh.setAttribute('aria-label','Interface mode');
 sh.innerHTML='<div class="v5-sheet-box"><div class="v5-sheet-grip" aria-hidden="true"></div>'
 +'<div class="v5-sheet-title"><svg><use href=#i-monitor></use></svg> Interface Mode</div>'
 +'<div class="v5-modeseg" id="v5ModeSegSheet">'
 +'<button type="button" data-m="auto"> Auto</button>'
 +'<button type="button" data-m="desktop"><svg><use href=#i-monitor></use></svg> Desktop</button>'
 +'<button type="button" data-m="mobile"><svg><use href=#i-monitor></use></svg> Mobile</button>'
 +'</div>'
 +'<div style="font-size:11.5px;color:var(--v5-silver);margin-top:10px">Auto = screen size ke hisaab se adapt. Choice refresh ke baad bhi yaad rehti hai.</div>'
 +'<button type="button" class="btn bo bbk" style="margin-top:14px" id="v5SheetClose">Close</button></div>';
 document.body.appendChild(sh);
 sh.addEventListener('click',function(ev){if(ev.target===sh)self.closeSheet()});
 var cs=this.g('v5SheetClose');if(cs)cs.addEventListener('click',function(){self.closeSheet()});
 sh.querySelectorAll('#v5ModeSegSheet button').forEach(function(bt){
 bt.addEventListener('click',function(){self.setMode(bt.getAttribute('data-m'));self.syncSeg()});
 });
 this._sheet=sh;
 requestAnimationFrame(function(){sh.classList.add('open')});
 this.syncSeg();
 },
 closeSheet:function(){if(this._sheet)this._sheet.classList.remove('open')},

 /* ═══ §28 KEYBOARD SHORTCUTS ═══ */
 keys:function(){
 var self=this;
 var map={'1':'home','2':'posts','3':'search','4':'chat','5':'calls','6':'games','7':'local','8':'notif','9':'police','0':'support'};
 document.addEventListener('keydown',function(e){
 var tag=(e.target&&e.target.tagName||'').toLowerCase();
 var typing=tag==='input'||tag==='textarea'||tag==='select'||(e.target&&e.target.isContentEditable);
 if(e.key==='Escape'){
 if(self._sheet&&self._sheet.classList.contains('open')){self.closeSheet();return}
 try{if(window.V&&V.g('modal').classList.contains('open'))V.mClose()}catch(x){}
 return;
 }
 if(typing)return;
 if(e.altKey&&map[e.key]){e.preventDefault();try{V.go(map[e.key])}catch(x){}return}
 if(e.key==='/'){e.preventDefault();try{V.go('search');var si=V.g('sInput');if(si)si.focus()}catch(x){}}
 });
 },

 /* ═══ BOOT ═══ */
 boot:function(){
 this.loadMode();
 this.applyMode();
 var self=this;
 window.addEventListener('resize',function(){
 if(self.mode==='auto')self.applyMode();
 },{passive:true});
 /* nav sync wrapper around V.go (public hook) */
 try{
 if(window.V&&typeof V.go==='function'){
 var _go=V.go;
 V.go=function(sc){var r=_go.apply(V,arguments);try{self.syncNav(sc)}catch(e){}return r};
 }
 }catch(e){}
 /* sidebar + panel wiring */
 document.querySelectorAll('.v5ni[data-sc]').forEach(function(n){
 n.addEventListener('click',function(){
 var sc=n.getAttribute('data-sc');
 try{
 /* PROFILE FIX: sidebar Profile click sirf blank screen-switch kar raha
 tha — Profile.render() kabhi call nahi hota (mobile bottom-nav me
 openProfile hota hai). Ab sidebar se bhi pura profile render. */
 if(sc==='profile'){V.openProfile(V.uid);return}
 V.go(sc);
 }catch(e){}
 });
 });
 document.querySelectorAll('[data-v5act]').forEach(function(n){
 n.addEventListener('click',function(){
 var act=n.getAttribute('data-v5act');
 try{
 if(act==='settings')Settings.open();
 else if(act==='create')Posts.fabTap();
 else if(act==='profile')V.openProfile(V.uid);
 else if(act==='themes')QFab.themes();
 else if(act==='music')QFab.music();
 else if(act==='calm')QFab.calm();
 else if(act==='links')QFab.links();
 else if(act==='reload')QFab.reload();
 else if(act==='side')self.toggleSide();
 else if(act==='sheet')self.openSheet();
 else if(act==='reels'){V.go('posts');setTimeout(function(){try{Posts.tabSet('reels')}catch(e){}},60)}
 }catch(e){try{V.toast('error','Feature load nahi hui')}catch(x){}}
 });
 });
 var seg=this.g('v5ModeSeg');
 if(seg)seg.querySelectorAll('button[data-m]').forEach(function(bt){
 bt.addEventListener('click',function(){self.setMode(bt.getAttribute('data-m'))});
 });
 this.greeting();
 this.keys();
 this._watchId();
 /* greet name refresh on login */
 try{
 if(window.firebase&&firebase.apps&&firebase.apps.length&&firebase.auth)firebase.auth().onAuthStateChanged(function(u){
 if(!u)return;
 /* ID-CARD FIX: DB profile late aata hai — 0.8/2.5/5s par retry fill */
 [800,2500,5000].forEach(function(t){
 setTimeout(function(){try{self._fillGreetName();self.fillIdCard()}catch(e){}},t);
 });
 });
 }catch(e){}
 }
 };

 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){U5.boot()});
 else U5.boot();
})();
