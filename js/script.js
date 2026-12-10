/* ═══ v6.0.1 CACHE WATCHDOG — stale-cache kill (UPGRADE ke baad pehli load par ek baar auto-reload) ═══
Naya version upload karte waqt YE AUR Ver.CURRENT DONO badlo (same number rakho) */
(function(){
try{
 var V6VER='7.4.1';
 var seen=localStorage.getItem('vexaVer');
 if(seen&&seen!==V6VER){
  localStorage.setItem('vexaVer',V6VER);
  location.replace(location.pathname+'?v='+V6VER+'&t='+Date.now()+location.hash);
  return;
 }
 localStorage.setItem('vexaVer',V6VER);
}catch(e){}
})();

/* <svg><use href=#i-shield></use></svg> SAFETY NET — version lock ho to splash mat chhupao */
window.addEventListener('error',function(e){
 try{console.error('VEXA boot error:',(e&&e.message),'@',(e&&e.filename||'?')+':'+(e&&e.lineno||0),(e&&e.error&&e.error.stack)||'')}catch(x){}
 var el=document.getElementById('splashTx'),sp=document.getElementById('splash');
 if(el&&sp&&!sp.classList.contains('fade')){
 el.dataset.err='1';el.innerHTML='<svg><use href=#i-warn></use></svg> Error: '+((e&&e.message)||'Script error');
 el.style.color='#ff6b6b';
 }
},true);
setTimeout(function(){
 if(typeof Ver!=='undefined'&&Ver._locked)return;
 var s=document.getElementById('splash');
 if(s&&!s.classList.contains('fade')){
 s.classList.add('fade');
 var ab=document.getElementById('authBox'),ap=document.getElementById('app');
 if(ab&&ap&&!ap.classList.contains('act')){
 ab.classList.remove('hidden');
 var cards=document.querySelectorAll('#authBox .acard');
 for(var i=0;i<cards.length;i++){if(cards[i].id==='sLogin'){cards[i].classList.remove('hidden');break}}
 }
 }
},9000);

/* ═══ <svg><use href=#i-link></use></svg> ATP LINKS (APK link Firebase se overwrite hota hai) ═══ */
const ATP_LINKS=[
 {name:'<svg><use href=#i-globe></use></svg> Web Studio',url:'https://animetubepro.github.io/AnimeTubePro-Web-Studio/'},
 {name:'<svg><use href=#i-monitor></use></svg> Download APK',url:'https://betadrop.app/install/?i=FtLFYJ'}
];

/* ═══════════ APP VERSION SYSTEM v6 — Firebase-driven APK link ═══════════ */
const Ver={
 CURRENT:'7.4.1', /* <svg><use href=#i-star></use></svg><svg><use href=#i-star></use></svg> APK BUILD KARTE WAQT YE NUMBER BADLO <svg><use href=#i-star></use></svg><svg><use href=#i-star></use></svg> */
 get:function(){return this.CURRENT},
 cmp:function(a,b){
 var pa=String(a||'').split('.').map(function(x){return parseInt(x,10)||0});
 var pb=String(b||'').split('.').map(function(x){return parseInt(x,10)||0});
 for(var i=0;i<Math.max(pa.length,pb.length);i++){
 var d=(pa[i]||0)-(pb[i]||0);
 if(d)return d;
 }
 return 0;
 },
 _locked:false,_apkUrl:null,
 _isStaff:function(){return !!(me&&['owner','admin','moderator'].indexOf(me.role||'user')>-1)},
 setApkUrl:function(url){
 try{
 if(!this._isStaff()){V.toast('error','Sirf Owner/Admin/Moderator');return}
 if(!url||!/^https?:\/\//i.test(url))return V.toast('error','Valid link daalo (https://...)');
 var ups={};
 ups['versionApp/apkUrl']=url;
 ups['versionApp/apkUrlAt']=Date.now();
 ups['versionApp/apkUrlBy']=me.username||V.uid;
 db.ref().update(ups);
 ATP_LINKS[1].url=url;
 try{ATP.renderLinks()}catch(e){}
 V.toast('success','<svg><use href=#i-link></use></svg> APK link Firebase me update — sabko YAHIN link milega');
 }catch(e){V.toast('error',V.friendErr(e))}
 },
 adminSet:function(v,note,url){
 try{
 if(!this._isStaff()){V.toast('error','Sirf Owner/Admin/Moderator');return}
 if(!v)return V.toast('error','Version number daalo (jaise 2.0.2)');
 if(url&&!/^https?:\/\//i.test(url))return V.toast('error','APK link https:// se shuru hona chahiye');
 var ups={};
 ups['versionApp/latest']=v;
 ups['versionApp/note']=note||'Naya version available hai';
 ups['versionApp/updatedAt']=Date.now();
 ups['versionApp/updatedBy']=me.username||V.uid;
 if(url){ups['versionApp/apkUrl']=url;ups['versionApp/apkUrlAt']=Date.now();ups['versionApp/apkUrlBy']=me.username||V.uid}
 db.ref().update(ups);
 if(url){ATP_LINKS[1].url=url;try{ATP.renderLinks()}catch(e){}}
 V.toast('success',' Latest: '+v+(url?' + APK link update ':''));
 }catch(e){V.toast('error',V.friendErr(e))}
 },
 adminPrompt:function(){
 try{
 if(!this._isStaff())return V.toast('error','Sirf Owner/Admin/Moderator');
 var v=prompt('Latest version number (jaise 2.0.1):');
 if(v===null)return;
 v=v.trim();
 if(!v)return;
 var note=prompt('Note (users ko dikhega — optional):');
 if(note===null)note='';
 var url=prompt('Naya APK download link (optional — Cancel = purana link rahega):');
 this.adminSet(v,(note||'').trim(),url?(url.trim()||null):null);
 }catch(e){}
 },
 apkPrompt:function(){
 try{
 if(!this._isStaff())return V.toast('error','Sirf Owner/Admin/Moderator');
 var cur=ATP_LINKS[1].url;
 var url=prompt('APK download link (Firebase me save hoga — sabko yahi milega):',cur);
 if(url===null)return;
 this.setApkUrl(url.trim());
 }catch(e){}
 },
 showLock:function(latest,note,apkUrl){
 var sp=document.getElementById('splash');
 if(!sp)return;
 this._locked=true;
 var apk=(apkUrl&&/^https?:\/\//i.test(apkUrl))?apkUrl:ATP_LINKS[1].url;
 this._apkUrl=apk;
 ATP_LINKS[1].url=apk;
 sp.classList.remove('fade');
 sp.style.zIndex='10001';
 sp.style.display='flex';
 var hid=function(id){var e=document.getElementById(id);if(e)e.style.display='none'};
 hid('loadBar');hid('loadPct');hid('splashTx');
 if(document.getElementById('loadBar'))document.getElementById('loadBar').parentElement.style.display='none';
 var sk=document.querySelector('.skiphint');if(sk)sk.style.display='none';
 var lt=document.querySelector('.loader-title');if(lt)lt.style.display='none';
 var ls=document.querySelector('.loader-sub');if(ls)ls.style.display='none';
 var lg=document.getElementById('splashLogo');
 if(lg)lg.innerHTML='<svg class="atptri-big" viewBox="0 0 32 32" style="filter:drop-shadow(0 0 22px rgba(255,60,60,.6))"><path d="M16 2 30 29H2Z" fill="#ff4757"/><path d="M16 12l6.5 13h-13Z" fill="#1a0000"/></svg>';
 var old=document.getElementById('verLock');
 if(old&&old.parentElement)old.parentElement.removeChild(old);
 var h=document.createElement('div');
 h.id='verLock';
 h.style.cssText='display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px;text-align:center;max-width:400px';
 h.innerHTML=
 '<div class="f-vibes" style="font-size:clamp(2rem,9vw,3rem);font-weight:400">Update Required</div>'
 +'<div style="font-size:15px;font-weight:800;color:#ff6b6b"><i class=dt-r></i> Aapka Version '+V.esc(this.get())+' PURANA hai</div>'
 +'<div style="font-size:15px;font-weight:800;color:#7dffaf"> Latest: '+V.esc(latest)+'</div>'
 +(note?'<div class="snote" style="max-width:340px"> '+V.esc(note)+'</div>':'')
 +'<div style="font-size:12.5px;color:var(--tx2)"><svg><use href=#i-monitor></use></svg> APK user → Naya APK install karo <svg><use href=#i-lock></use></svg><br><svg><use href=#i-globe></use></svg> Web user → Sirf Reload/Re-login karo </div>'
 +'<button type="button" class="btn bp blg" style="min-width:240px" onclick="window.open(\''+V.esc(apk)+'\',\'_blank\',\'noopener\')"><svg><use href=#i-monitor></use></svg> Naya APK Download karo</button>'
 +'<button type="button" class="btn bg bsm" style="min-width:240px" onclick="location.reload()"><svg><use href=#i-globe></use></svg> Web par ho? Reload karo (auto naya version)</button>'
 +'<button type="button" class="btn bg bsm" onclick="Ver.recheck()"> Update kar liya? Re-check karo</button>'
 +'<div style="font-size:10px;color:var(--tx3)">AnimeTubePro Studio × VEXA · v'+V.esc(this.get())+'</div>';
 sp.appendChild(h);
 },
 _unlock:function(){
 this._locked=false;
 var lk=document.getElementById('verLock');
 if(lk&&lk.parentElement)lk.parentElement.removeChild(lk);
 var shw=function(id){var e=document.getElementById(id);if(e)e.style.display=''};
 shw('loadBar');shw('loadPct');shw('splashTx');
 if(document.getElementById('loadBar'))document.getElementById('loadBar').parentElement.style.display='';
 var sk=document.querySelector('.skiphint');if(sk)sk.style.display='';
 var lt=document.querySelector('.loader-title');if(lt)lt.style.display='';
 var ls=document.querySelector('.loader-sub');if(ls)ls.style.display='';
 var lg=document.getElementById('splashLogo');
 if(lg)lg.innerHTML='<svg class="atptri-big" viewBox="0 0 32 32"><path d="M16 2 30 29H2Z" fill="url(#lgTop)"/><path d="M16 12l6.5 13h-13Z" fill="#04010f"/></svg>';
 var sp=document.getElementById('splash');
 if(sp)sp.style.zIndex='9999';
 },
 recheck:function(){
 var self=this;
 try{
 db.ref('versionApp/latest').get().then(function(s){
 var latest=s.val()||'';
 if(!latest||self.cmp(self.get(),latest)>=0){
 self._unlock();
 V.toast('success','<svg><use href=#i-gift></use></svg> App updated — ab chalega!');
 try{V._authStart()}catch(e){}
 }else{
 V.toast('error','<svg><use href=#i-warn></use></svg> Abhi bhi purana version hai ('+self.get()+') — naya APK install karo',5000);
 }
 }).catch(function(){V.toast('error','Check fail — net dekho')});
 }catch(e){}
 },
 check:function(){
 var self=this;
 try{
 db.ref('versionApp').get().then(function(s){
 var d=s.val()||{};
 var latest=d.latest||'';
 if(d.apkUrl&&/^https:\/\/[\w.-]+(\/[\w./?=&%:#~-]*)?$/i.test(d.apkUrl)){ /* <svg><use href=#i-lock></use></svg>v5 SEC-13 strict URL check */
 ATP_LINKS[1].url=d.apkUrl.replace(/['\\]/g,'');
 try{ATP.renderLinks()}catch(e){}
 }
 if(!latest||self.cmp(self.get(),latest)>=0){
 V._authStart();
 return;
 }
 self.showLock(latest,d.note||'',d.apkUrl||'');
 var wref=db.ref('versionApp');
 var wcb=wref.on('value',function(s2){
 var d2=s2.val()||{};
 var l2=d2.latest||'';
 if(d2.apkUrl&&/^https:\/\/[\w.-]+(\/[\w./?=&%:#~-]*)?$/i.test(d2.apkUrl)){ /* <svg><use href=#i-lock></use></svg>v5 SEC-13 strict URL check */
 ATP_LINKS[1].url=d2.apkUrl.replace(/['\\]/g,'');
 try{ATP.renderLinks()}catch(e){}
 }
 if(!l2||self.cmp(self.get(),l2)>=0){
 wref.off('value',wcb);
 self._unlock();
 V._authStart();
 }else{
 var lk2=document.getElementById('verLock');
 if(lk2&&lk2.parentElement)lk2.parentElement.removeChild(lk2);
 self.showLock(l2,d2.note||'',d2.apkUrl||'');
 }
 });
 }).catch(function(){
 V._authStart();
 });
 }catch(e){V._authStart()}
 }
};

/* ═══ <svg><use href=#i-reel></use></svg> ATP CORE ═══ */
const ATP={
 /* PERF: 4.5s→2s, particles 104→60 (boot fast, low-end smooth) */
 cfg:{loadingSeconds:2,particles:{stars:40,fire:8,bubbles:6,petals:6}},
 exts:['png','jpg','jpeg','webp'],
 loaderDone:false,_fadeQ:false,
 ready:function(fn){
 var boot=function(){setTimeout(fn,0)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);
 else boot();
 },
 loadFirst:function(urls){
 return new Promise(function(res){
 var i=0;
 (function next(){
 if(i>=urls.length)return res(null);
 var im=new Image();
 im.onload=function(){res(urls[i])};
 im.onerror=function(){i++;next()};
 im.src=urls[i];
 })();
 });
 },
 loader:function(){
 var bar=document.getElementById('loadBar'),pct=document.getElementById('loadPct'),sp=document.getElementById('splash');
 if(!sp)return;
 /* v4.5.3: version chip DYNAMIC — Ver.get() se set hota hai, kabhi purana nahi dikhega */
 try{var chip=document.getElementById('splashChip');if(chip)chip.textContent='v'+((typeof Ver!=='undefined'&&Ver.get)?Ver.get():this._ver||'')}catch(e){}
 var self=this,t0=performance.now();
 /* QUICK-BOOT v5.8.5: isi tab me 15MIN ke andar repeat navigation -> splash 700ms (pehli baar full 2s) */
 try{
 var _last=parseInt(sessionStorage.getItem('vexaBootAt')||'0',10)||0;
 var _now=Date.now();
 sessionStorage.setItem('vexaBootAt',String(_now));
 this._quickBoot=(_last>0&&(_now-_last)<900000);
 }catch(e){this._quickBoot=false}
 var DUR=this._quickBoot?700:((this.cfg.loadingSeconds||2)*1000);
 /* SPLASH-FIX: rotating Hinglish status messages (error text ko chhod kar) */
 var MSGS=['<svg><use href=#i-reel></use></svg> Studio boot ho raha hai…','<svg><use href=#i-key></use></svg> Security check…','<svg><use href=#i-cloud></use></svg> Cloud connect…','<svg><use href=#i-spark></use></svg> Magic render ho rahi hai…','<svg><use href=#i-music></use></svg> Sounds load…','<svg><use href=#i-send></use></svg> Engine warm up…',' Almost ready…'];
 var mi=0;
 self._msgT=setInterval(function(){
 var tx=document.getElementById('splashTx'),s3=document.getElementById('splash');
 if(!tx||!s3||s3.classList.contains('fade')){clearInterval(self._msgT);return}
 if(tx.dataset.err)return; /* error messages preserve */
 /* v5.8.2 FIX: textContent par <svg> markup RAW text dikhta tha — innerHTML se render hota hai */
 tx.innerHTML=MSGS[mi++%MSGS.length];
 },650);
 (function tick(){
 var s2=document.getElementById('splash');
 if(!s2)return;
 var p=Math.min(1,(performance.now()-t0)/DUR);
 if(bar)bar.style.width=(p*100).toFixed(1)+'%';
 if(pct)pct.textContent=Math.round(p*100)+'%'; /* v4.5.3: clean — "21%", purana "21% — Loading..." nahi */
 if(p<1&&!s2.classList.contains('fade'))requestAnimationFrame(tick);
 else{
 if(bar)bar.style.width='100%';
 if(pct)pct.textContent='100% ';
 self.loaderDone=true;
 try{clearInterval(self._msgT)}catch(e){}
 if(self._fadeQ){var s=document.getElementById('splash');if(s)s.classList.add('fade')}
 }
 })();
 sp.addEventListener('click',function(){
 var s=document.getElementById('splash');
 if(s&&!s.classList.contains('fade')&&!Ver._locked){
 self.loaderDone=true;
 s.classList.add('fade');
 var ab=document.getElementById('authBox'),ap=document.getElementById('app');
 if(ab&&ap&&!ap.classList.contains('act')){
 ab.classList.remove('hidden');
 var cards=document.querySelectorAll('#authBox .acard');
 for(var i=0;i<cards.length;i++){if(cards[i].id==='sLogin'){cards[i].classList.remove('hidden');break}}
 }
 }
 });
 },
 fx:function(){
 var layer=document.getElementById('fx');if(!layer)return;
 var P=this.cfg.particles,rnd=function(a,b){return Math.random()*b+a};
 var frag=document.createDocumentFragment(),el,i,r,sz;
 for(i=0;i<P.stars;i++){
 el=document.createElement('span');r=Math.random();
 el.className='star'+(r>.85?' cyan':r>.7?' purple':'');
 el.style.cssText='left:'+rnd(0,100)+'%;top:'+rnd(0,75)+'%;width:'+rnd(1,3)+'px;height:'+rnd(1,3)+'px;animation-duration:'+rnd(2,5)+'s;animation-delay:'+rnd(0,4)+'s';
 frag.appendChild(el);
 }
 for(i=0;i<P.fire;i++){
 el=document.createElement('span');el.className='p-fire';sz=rnd(3,9);
 el.style.cssText='left:'+rnd(0,100)+'%;width:'+sz+'px;height:'+(sz*1.4)+'px;--sway:'+rnd(-40,40)+'px;--dur:'+rnd(5,10)+'s;--delay:-'+rnd(0,10)+'s;background:radial-gradient(circle at 50% 80%,#fff6c2,#ffb03a 45%,#ff5a1f 75%,transparent);box-shadow:0 0 10px 2px rgba(255,120,30,.55)';
 frag.appendChild(el);
 }
 for(i=0;i<P.bubbles;i++){
 el=document.createElement('span');el.className='p-bubble';sz=rnd(6,20);
 el.style.cssText='left:'+rnd(0,100)+'%;width:'+sz+'px;height:'+sz+'px;--sway:'+rnd(-30,30)+'px;--dur:'+rnd(9,17)+'s;--delay:-'+rnd(0,15)+'s';
 frag.appendChild(el);
 }
 for(i=0;i<P.petals;i++){
 el=document.createElement('span');el.className='p-petal';
 el.style.cssText='left:'+rnd(0,100)+'%;--sway:'+rnd(-140,140)+'px;--dur:'+rnd(9,16)+'s;--delay:-'+rnd(0,14)+'s';
 frag.appendChild(el);
 }
 layer.appendChild(frag);
 },
 calm:function(){
 var on=false;try{on=localStorage.getItem('vexaCalm')==='1'}catch(e){}
 if(on)document.body.classList.add('calm');
 var btn=document.getElementById('moonBtn');if(!btn)return;
 btn.addEventListener('click',function(){
 document.body.classList.toggle('calm');
 var c=document.body.classList.contains('calm');
 try{localStorage.setItem('vexaCalm',c?'1':'0')}catch(e){}
 try{V.toast('info',c?'<svg><use href=#i-moon></use></svg> Calm mode ON':'<svg><use href=#i-spark></use></svg> Particles ON')}catch(e){}
 });
 },
 bgInit:async function(){
 var saved=null;
 try{saved=JSON.parse(localStorage.getItem(ImgThemes.KEY)||'null')}catch(e){}
 if(saved&&saved.type){
 await ImgThemes.restore();
 if(ImgThemes.current&&ImgThemes.current.url)return;
 }
 /* v7.3.0: background assets/ folder me shift ho gaya (restructure) */
 var burl=await this.loadFirst(this.exts.map(function(e){return 'assets/background.'+e}));
 if(burl){
 var img=document.getElementById('bgImg'),bg=document.getElementById('bg');
 if(img){img.style.backgroundImage='url("'+burl+'")';img.classList.add('on')}
 if(bg)bg.classList.add('custom');
 }
 },
 renderLinks:function(){
 var c=document.getElementById('lnkCard');if(!c)return;
 var h='<div class="lkt"><svg><use href=#i-link></use></svg> AnimeTubePro</div><div class="lkb">';
 /* v6.2.0: link buttons ab colorful — cyan/yellow/green/pink/red/orange cycle */
 var _lc=['bcyan','byel','bgrn','bpnk','brd','borg'];
 ATP_LINKS.forEach(function(l,i){
 h+='<button type="button" class="btn '+_lc[i%_lc.length]+'" onclick="window.open(\''+l.url+'\',\'_blank\',\'noopener\')">'+l.name+'</button>';
 });
 h+='</div>';
 c.innerHTML=h;
 },
 linksModal:function(){
 var h='<div class="snote mb8"><svg><use href=#i-link></use></svg> AnimeTubePro — Web + App links (ek hi jagah)<br><small><svg><use href=#i-monitor></use></svg> APK link Firebase se aata hai — admin update kare to sabko yahi milega</small></div>';
 ATP_LINKS.forEach(function(l){
 h+='<div class="rrow" style="flex-wrap:wrap"><span style="font-weight:800">'+l.name+'</span>'
 +'<span class="sm mut" style="flex-basis:100%;word-break:break-all">'+V.esc(l.url)+'</span>'
 +'<button type="button" class="btn bg bsm" onclick="window.open(\''+l.url+'\',\'_blank\',\'noopener\')">Open ↗</button>'
 +'<button type="button" class="btn bg bsm" onclick="V.copy(\''+l.url+'\',\'Link copied\')"><svg><use href=#i-copy></use></svg> Copy</button></div>';
 });
 V.mOpen('<svg><use href=#i-link></use></svg> ATP Links — Web & App',h);
 },
 vipApply:function(u){
 var vip=!!(u&&(u.vip||u.verified));
 document.body.classList.toggle('vip',vip);
 },
 init:function(){
 var self=this;
 this.ready(function(){
 self.loader();self.fx();self.calm();
 self.bgInit();
 self.renderLinks();
 try{Music.init()}catch(e){console.warn('music init fail',e)}
 });
 }
};
ATP.init();

/* ═══ <svg><use href=#i-music></use></svg> MUSIC v4 — Lazy detect (boot pe 36 probes NAHI) ═══ */
/* ═══ <svg><use href=#i-music></use></svg> MUSIC PLAYER v3 — sirf USER ke apne songs.
 Site ka built-in music (hindi/english folder mp3s) user ke kehne par
 HATAYA GAYA — ab panel me sirf device se add kiye gaye songs. ═══ */
const Music={
 local:[],
 idx:0,playing:false,audio:null,_url:null,_err:0,_ready:false,_started:false,
 KEY:'vexaMusic3',
 idb:function(){
 var self=this;
 if(this._dbp)return this._dbp;
 this._dbp=new Promise(function(res){
 try{
 var rq=indexedDB.open('vexaMusicDB',1);
 rq.onupgradeneeded=function(e){e.target.result.createObjectStore('songs',{keyPath:'id',autoIncrement:true})};
 rq.onsuccess=function(e){self._db=e.target.result;res(self._db)};
 rq.onerror=function(){res(null)};
 }catch(e){res(null)}
 });
 return this._dbp;
 },
 idbAll:function(){
 return this.idb().then(function(db){
 if(!db)return Promise.resolve([]);
 return new Promise(function(res){
 try{
 var g=db.transaction('songs','readonly').objectStore('songs').getAll();
 g.onsuccess=function(){res(g.result||[])};
 g.onerror=function(){res([])};
 }catch(e){res([])}
 });
 });
 },
 idbAdd:function(name,blob){
 return this.idb().then(function(db){
 if(!db)return Promise.reject(new Error('Storage unavailable'));
 return new Promise(function(res,rej){
 try{
 var tx=db.transaction('songs','readwrite');
 tx.objectStore('songs').add({name:name,blob:blob,at:Date.now()});
 tx.oncomplete=function(){res()};
 tx.onerror=function(){rej(tx.error)};
 }catch(e){rej(e)}
 });
 });
 },
 idbDel:function(id){
 return this.idb().then(function(db){
 if(!db)return;
 return new Promise(function(res){
 try{
 var tx=db.transaction('songs','readwrite');
 tx.objectStore('songs').delete(id);
 tx.oncomplete=function(){res()};
 tx.onerror=function(){res()};
 }catch(e){res()}
 });
 });
 },
 init:function(){
 var M=this;
 var mb=document.getElementById('musicBtn');if(!mb)return;
 M.audio=new Audio();M.audio.preload='metadata';
 var saved={};
 try{saved=JSON.parse(localStorage.getItem(M.KEY)||'{}')}catch(e){}
 M.audio.volume=(typeof saved.vol==='number')?saved.vol:0.8;
 var vol=document.getElementById('mpVol');if(vol)vol.value=Math.round(M.audio.volume*100);
 if(typeof saved.idx==='number'&&saved.idx>=0)M.idx=saved.idx;
 M.audio.addEventListener('ended',function(){M.next()});
 M.audio.addEventListener('play',function(){M.playing=true;M.refresh()});
 M.audio.addEventListener('pause',function(){M.playing=false;M.refresh()});
 M.audio.addEventListener('error',function(){
 if(M._err<3&&M._lastSrc){M._err++;V.toast('warning',' Song skip — load fail',2000);setTimeout(function(){M.next()},600)}
 else{M._err=0;M.playing=false;M.refresh()}
 });
 mb.addEventListener('click',function(e){
 e.stopPropagation();
 var p=document.getElementById('musicPanel');if(p)p.classList.toggle('open');
 M.refresh();
 });
 document.addEventListener('click',function(e){
 var p=document.getElementById('musicPanel');
 if(p&&p.classList.contains('open')&&!e.target.closest('.music-wrap'))p.classList.remove('open');
 });
 if(vol)vol.addEventListener('input',function(){M.audio.volume=vol.value/100;M.save()});
 var fi=document.getElementById('mpFile');
 if(fi)fi.addEventListener('change',function(){M.addLocal(fi);fi.value=''});
 /* BOOT: IndexedDB se user songs (instant) */
 M.idbAll().then(function(list){
 M.local=list||[];
 M._ready=true;
 M.refresh();
 if(M.local.length&&!M._started&&saved.auto){
 document.addEventListener('pointerdown',function(){
 if(!M._started){M._started=true;M.playCurrent()}
 },{once:true});
 }
 });
 },
 /* compat no-ops — purane calls safe rahein */
 detectAll:function(){return Promise.resolve()},
 tab:function(){},
 playlist:function(){return this.local},
 curSrc:function(){
 var pl=this.local;
 if(!pl.length)return null;
 var i=((this.idx%pl.length)+pl.length)%pl.length;
 return {type:'local',item:pl[i],i:i};
 },
 pickLocal:function(){
 var fi=document.getElementById('mpFile');
 if(fi)fi.click();
 },
 addLocal:function(inp){
 var M=this,files=inp.files;
 if(!files||!files.length)return;
 var added=0,ps=[];
 for(var i=0;i<files.length;i++){
 (function(f){
 if((!f.type||f.type.indexOf('audio')!==0)&&!/\.(mp3|ogg|wav|m4a|aac|flac)$/i.test(f.name))return;
 ps.push(M.idbAdd(f.name,f).then(function(){added++}).catch(function(){}));
 })(files[i]);
 }
 Promise.all(ps).then(function(){
 if(added)V.toast('success','<svg><use href=#i-music></use></svg> '+added+' song(s) added!');
 else V.toast('error','Audio files select karo');
 return M.idbAll();
 }).then(function(list){
 if(list){M.local=list||[];M.refresh()}
 });
 },
 playLocal:function(id){
 var i=this.local.findIndex(function(s){return s.id===id});
 if(i<0)return;
 this.idx=i;this.save();
 this.playCurrent();
 },
 delLocal:function(id,ev){
 var M=this;
 if(ev)ev.stopPropagation();
 M.idbDel(id).then(function(){return M.idbAll()}).then(function(list){
 M.local=list||[];
 if(M.kind==='local'&&M.idx>=M.local.length)M.idx=0;
 M.refresh();
 V.toast('info','<svg><use href=#i-trash></use></svg> Song removed');
 });
 },
 playCurrent:function(){
 var M=this;
 if(!M.audio)return;
 var cur=M.curSrc();
 if(!cur){
 V.toast('info','<svg><use href=#i-music></use></svg> Koi song nahi — <svg><use href=#i-plus></use></svg> se apne songs add karo');
 return;
 }
 if(M._url&&M._url.indexOf('blob:')===0){try{URL.revokeObjectURL(M._url)}catch(e){}M._url=null}
 M._url=URL.createObjectURL(cur.item.blob);
 M.audio.src=M._url;
 M._lastSrc=true;M._err=0;
 M.audio.play().catch(function(){});
 M.save();M.refresh();
 },
 togglePlay:function(){
 if(!this.audio)return;
 if(!this.curSrc())return this.playCurrent();
 if(this.playing)this.audio.pause();
 else this.audio.play().catch(function(){V.toast('warning','▶ Tap again',1800)});
 this.refresh();
 },
 next:function(){
 if(!this.audio)return;
 var pl=this.playlist();
 if(!pl.length)return;
 this.idx=(this.idx+1)%pl.length;
 this.playCurrent();
 },
 prev:function(){
 if(!this.audio)return;
 var pl=this.playlist();
 if(!pl.length)return;
 this.idx=((this.idx-1)%pl.length+pl.length)%pl.length;
 this.playCurrent();
 },
 stop:function(){
 if(!this.audio)return;
 this.audio.pause();
 try{this.audio.currentTime=0}catch(e){}
 this.playing=false;this._started=false;this.save();this.refresh();
 },
 save:function(){
 try{localStorage.setItem(this.KEY,JSON.stringify({vol:this.audio.volume,idx:this.idx,auto:this._started}))}catch(e){}
 },
 refresh:function(){
 var cur=this.curSrc();
 var now=document.getElementById('mpNow');
 if(now){
 if(!this._ready){
 now.innerHTML='<svg><use href=#i-clock></use></svg> Songs check ho rahe hain…';
 }else if(cur){
 now.innerHTML='<svg><use href=#i-music></use></svg> <b>'+V.esc(cur.item.name)+'</b><br><small>'+(this.playing?'▶ Playing':' Paused')+' · MY SONGS</small>';
 }else{
 now.innerHTML='<svg><use href=#i-music></use></svg> Koi song nahi<br><small><svg><use href=#i-plus></use></svg> se apne songs add karo</small>';
 }
 }
 var pp=document.getElementById('mpPlay');
 if(pp)pp.innerHTML=this.playing?'<svg><use href=#i-pause></use></svg>':'<svg><use href=#i-play></use></svg>';
 var mb=document.getElementById('musicBtn');
 if(mb)mb.classList.toggle('playing',this.playing);
 var lc=document.getElementById('mpLocCount');
 if(lc)lc.textContent='Local: '+this.local.length+' song(s)';
 var list=document.getElementById('mpList');
 if(list){
 if(!this.local.length){
 list.innerHTML='<div class="sm mut" style="text-align:center;padding:10px"> Koi local song nahi<br><svg><use href=#i-plus></use></svg> button se add karo</div>';
 }else{
 var h='';
 var curItem=(cur&&cur.type==='local')?cur.item.id:null;
 for(var i=0;i<this.local.length;i++){
 var s=this.local[i];
 h+='<div class="mpl'+(s.id===curItem?' sel':'')+'" onclick="Music.playLocal('+s.id+')">'
 +'<span>'+(s.id===curItem&&this.playing?'':'▶')+'</span><span class="mn">'+V.esc(s.name)+'</span>'
 +'<span class="mx" onclick="Music.delLocal('+s.id+',event)"></span></div>';
 }
 list.innerHTML=h;
 }
 }
 }
};

/* ═══ <svg><use href=#i-speaker></use></svg> SFX v2 — 56 UI + 54 NOTIFICATION sounds (WebAudio synth — koi mp3 file NAHI) ═══
 Har sound chhota recipe hai: s=[[f1,f2,dur,at,(type),(vol)],...] frequency sweeps,
 n=[[dur,at,vol],...] noise bursts. User Settings → <svg><use href=#i-speaker></use></svg> Sounds se apna UI +
 Notification sound choose kar sakta hai (preview ke saath). ═══ */
const SFX={
 ctx:null,on:true,vol:.55,KEY:'vexaSfx',KUI:'vexaSfxUi',KNF:'vexaSfxNotif',
 uiSound:'Tap Pop',nfSound:'Classic Ding',_nbuf:null,
 /* ── <svg><use href=#i-gear></use></svg> UI SOUNDS (56) ── */
 UI:{
 'Tap Pop':{w:'triangle',s:[[420,180,.09,0]]},
 'Soft Click':{w:'sine',v:.6,s:[[640,520,.05,0]]},
 'Deep Click':{w:'sine',s:[[240,110,.1,0]]},
 'Bubble':{w:'sine',s:[[320,760,.1,0],[760,1180,.08,.07]]},
 'Water Drop':{w:'sine',s:[[900,300,.16,0]]},
 'Drip':{w:'sine',s:[[1300,600,.09,0],[600,1000,.07,.08]]},
 'Ping':{w:'sine',v:.7,s:[[1568,1540,.18,0]]},
 'Blip':{w:'square',v:.4,s:[[880,870,.05,0]]},
 'Beep Up':{w:'triangle',s:[[523,1047,.12,0]]},
 'Beep Down':{w:'triangle',s:[[1047,523,.12,0]]},
 'Chirp':{w:'sine',v:.6,s:[[1200,2400,.08,0],[2400,1200,.08,.09]]},
 'Tweet':{w:'sine',v:.5,s:[[2000,2600,.06,0],[1800,2400,.06,.08],[2200,3000,.06,.16]]},
 'Coin':{w:'square',v:.5,s:[[988,985,.07,0],[1319,1310,.18,.07]]},
 'Laser':{w:'sawtooth',v:.35,s:[[1800,200,.2,0]]},
 'Zap':{w:'square',v:.4,s:[[300,900,.05,0],[900,100,.12,.05]]},
 'Whoosh':{w:'sine',v:.4,s:[[200,900,.22,0]]},
 'Swoosh Up':{w:'triangle',v:.5,s:[[300,1600,.18,0]]},
 'Swoosh Down':{w:'triangle',v:.5,s:[[1600,300,.18,0]]},
 'Shimmer':{w:'sine',v:.35,s:[[2093,3136,.3,0]]},
 'Sparkle':{w:'sine',v:.4,s:[[1568,1560,.07,0],[2093,2085,.07,.05],[2637,2630,.07,.1],[3136,3130,.09,.15]]},
 'Magic Wand':{w:'triangle',v:.4,s:[[600,1800,.25,0],[1800,2400,.15,.22]]},
 'Glass Tap':{w:'sine',v:.5,s:[[2200,2100,.06,0]]},
 'Glass Ding':{w:'sine',v:.4,s:[[2093,2050,.4,0]]},
 'Wood Tap':{w:'triangle',v:.7,s:[[180,140,.06,0]]},
 'Knob':{w:'square',v:.5,s:[[150,90,.05,0],[150,90,.05,.06]]},
 'Switch On':{w:'square',v:.45,s:[[400,800,.06,0]]},
 'Switch Off':{w:'square',v:.45,s:[[800,300,.06,0]]},
 'Pluck':{w:'triangle',v:.7,s:[[523,500,.12,0]]},
 'Strum':{w:'triangle',v:.45,s:[[330,328,.14,0],[415,413,.14,.03],[494,492,.14,.06],[659,655,.14,.09]]},
 'Harp Note':{w:'sine',v:.5,s:[[784,780,.35,0]]},
 'Marimba Hit':{w:'sine',v:.7,s:[[659,640,.14,0]]},
 'Kalimba':{w:'sine',v:.6,s:[[1175,1150,.2,0]]},
 'Music Box':{w:'sine',v:.5,s:[[1047,1040,.3,0],[1319,1310,.3,.12]]},
 'Bell Small':{w:'sine',v:.5,s:[[3136,3100,.2,0],[1568,1540,.35,0]]},
 'Bell Big':{w:'sine',v:.6,s:[[784,770,.5,0],[392,385,.8,0]]},
 'Chime Warm':{w:'sine',v:.45,s:[[523,520,.4,0],[659,655,.4,.1],[784,780,.45,.2]]},
 'Gong':{w:'sine',v:.7,s:[[392,380,.9,0],[588,560,.7,.05],[196,190,1.2,0]]},
 'Kick Drum':{w:'sine',v:.9,s:[[150,45,.18,0]]},
 'Snare':{n:[[.12,0,.5]]},
 'Hi-Hat':{n:[[.04,0,.35]]},
 'Tom Roll':{w:'sine',v:.6,s:[[220,180,.1,0],[200,160,.1,.1],[180,140,.12,.2]]},
 'Boing':{w:'sine',v:.6,s:[[400,80,.3,0],[80,300,.2,.28]]},
 'Spring':{w:'triangle',v:.4,s:[[300,900,.08,0],[900,300,.08,.08],[300,900,.06,.16]]},
 'Bonk':{w:'square',v:.5,s:[[200,80,.15,0]]},
 'Slide Up':{w:'sine',v:.5,s:[[300,1200,.25,0]]},
 'Slide Down':{w:'sine',v:.5,s:[[1200,300,.25,0]]},
 'Ratchet':{w:'square',v:.3,s:[[500,490,.03,0],[500,490,.03,.04],[500,490,.03,.08],[500,490,.03,.12],[500,490,.03,.16],[500,490,.03,.2],[500,490,.03,.24],[500,485,.05,.28]]},
 'Shutter':{s:[[200,100,.05,.04]],n:[[.03,0,.5],[.03,.1,.5]]},
 'Unlock':{w:'triangle',v:.5,s:[[600,900,.07,0],[900,1200,.07,.07]]},
 'Lock Thud':{w:'sine',v:.7,s:[[180,90,.15,0]],n:[[.05,.02,.3]]},
 'Send Swoosh':{w:'triangle',v:.5,s:[[500,1500,.18,0]]},
 'Like Pop':{w:'sine',v:.6,s:[[500,900,.07,0],[900,1400,.09,.06]]},
 'Heartbeat':{w:'sine',v:.9,s:[[70,60,.1,0],[90,70,.12,.18]]},
 'Radio Tune':{w:'sawtooth',v:.25,s:[[800,790,.05,0],[600,595,.05,.07],[1000,995,.05,.14],[700,690,.06,.21]]},
 'Retro Blip':{w:'square',v:.4,s:[[660,655,.06,0],[880,875,.06,.07]]},
 'Pixel Jump':{w:'square',v:.4,s:[[330,990,.14,0]]},
 'Confirm':{w:'triangle',v:.5,s:[[523,523,.08,0],[784,784,.14,.09]]},
 'Delete Thud':{w:'sine',v:.6,s:[[300,70,.2,0]],n:[[.04,0,.3]]}
 },
 /* ── <svg><use href=#i-notif></use></svg> NOTIFICATION SOUNDS (54) ── */
 NOTIF:{
 'Classic Ding':{w:'sine',v:.6,s:[[830,825,.5,0],[1245,1240,.4,0]]},
 'Double Ding':{w:'sine',v:.55,s:[[830,825,.3,0],[830,825,.4,.35]]},
 'Triple Chime':{w:'sine',v:.5,s:[[659,655,.25,0],[784,780,.25,.22],[1047,1040,.45,.44]]},
 'Bright Alert':{w:'square',v:.4,s:[[1319,1310,.09,0],[1319,1310,.09,.14]]},
 'Soft Bell':{w:'sine',v:.45,s:[[1047,1040,.6,0]]},
 'Church Bell':{w:'sine',v:.5,s:[[587,580,.9,.8],[494,488,.7,0],[392,385,.9,0]]},
 'Doorbell':{w:'sine',v:.6,s:[[659,655,.4,0],[523,520,.5,.4]]},
 'Doorbell 2':{w:'sine',v:.6,s:[[784,780,.35,0],[659,655,.5,.35]]},
 'Big Ben':{w:'sine',v:.5,s:[[523,520,.8,0],[392,388,.8,1],[329,325,.9,2]]},
 'Cuckoo':{w:'sine',v:.7,s:[[811,799,.18,0],[644,634,.22,.22]]},
 'Music Box Dance':{w:'sine',v:.5,s:[[1047,1040,.25,0],[1175,1170,.25,.18],[1568,1560,.3,.36],[1319,1310,.35,.54]]},
 'Carousel':{w:'sine',v:.4,s:[[523,520,.15,0],[659,655,.15,.15],[784,780,.15,.3],[1047,1040,.25,.45],[784,780,.2,.6]]},
 'Harp Gliss':{w:'sine',v:.4,s:[[523,520,.08,0],[659,655,.08,.05],[784,780,.08,.1],[880,875,.08,.15],[1047,1040,.08,.2],[1175,1170,.08,.25],[1319,1310,.08,.3],[1568,1560,.15,.35]]},
 'Glock Run':{w:'sine',v:.5,s:[[1047,1040,.12,0],[1319,1310,.12,.1],[1568,1560,.12,.2],[2093,2085,.2,.3]]},
 'Xylo Riff':{w:'sine',v:.6,s:[[784,780,.1,0],[659,655,.1,.1],[523,520,.1,.2],[659,655,.1,.3],[784,780,.15,.4]]},
 'Marimba Riff':{w:'sine',v:.6,s:[[523,520,.12,0],[523,520,.12,.14],[659,655,.12,.28],[784,780,.2,.42]]},
 'Kalimba Lullaby':{w:'sine',v:.5,s:[[1175,1170,.2,0],[988,985,.2,.2],[784,780,.3,.4]]},
 'Wind Chime':{w:'sine',v:.35,s:[[1568,1560,.4,0],[1976,1970,.4,.25],[2637,2630,.4,.5],[2093,2085,.5,.8]]},
 'Rain Drops':{w:'sine',v:.4,s:[[1400,900,.1,0],[1300,850,.1,.25],[1500,950,.1,.5]]},
 'Morning Birds':{w:'sine',v:.35,s:[[2400,3200,.07,0],[2000,2800,.07,.12],[2600,3400,.07,.24],[2200,3000,.07,.4]]},
 'Cricket Night':{w:'sine',v:.25,s:[[4200,4150,.04,0],[4200,4150,.04,.09],[4200,4150,.04,.18],[4200,4150,.04,.27],[4200,4150,.04,.36],[4200,4150,.06,.45]]},
 'Zen Gong':{w:'sine',v:.6,s:[[294,290,.9,0],[147,144,1.4,0]]},
 'Om Bell':{w:'sine',v:.55,s:[[864,855,.5,0],[432,428,1.2,0]]},
 'Temple Bell':{w:'sine',v:.5,s:[[523,518,.6,0],[262,258,.9,0],[262,258,.9,1]]},
 'Flute Call':{w:'sine',v:.5,s:[[698,700,.3,0],[880,884,.4,.32]]},
 'Whistle Alert':{w:'sine',v:.5,s:[[2093,2085,.15,0],[2093,2085,.15,.25]]},
 'Train Horn':{w:'sawtooth',v:.35,s:[[311,308,.6,0],[370,366,.6,0]]},
 'Ship Horn':{w:'sawtooth',v:.4,s:[[131,128,.9,0],[98,96,.9,0]]},
 'Siren':{w:'sine',v:.45,s:[[600,1200,.4,0],[1200,600,.4,.4],[600,1200,.4,.8]]},
 'Police Siren':{w:'square',v:.3,s:[[700,900,.18,0],[900,700,.18,.18],[700,900,.18,.36],[900,700,.18,.54],[700,900,.18,.72],[900,700,.2,.9]]},
 'Alarm Clock':{w:'square',v:.45,s:[[1047,1040,.08,0],[1047,1040,.08,.12],[1047,1040,.08,.24],[1047,1040,.12,.36]]},
 'Emergency Beep':{w:'square',v:.5,s:[[880,875,.12,0],[880,875,.12,.2],[880,875,.12,.4]]},
 'Radar Ping':{w:'sine',v:.5,s:[[1200,1190,.5,0]]},
 'Sonar Deep':{w:'sine',v:.6,s:[[440,435,.7,0]]},
 'Morse Beep':{w:'sine',v:.45,s:[[1000,995,.06,0],[1000,995,.06,.12],[1000,995,.06,.24]]},
 'Teletype':{w:'square',v:.3,s:[[1200,1195,.03,0],[1200,1195,.03,.07],[1200,1195,.03,.14],[1200,1195,.03,.21],[1200,1195,.03,.28],[1200,1195,.03,.35],[1200,1195,.03,.42],[1200,1195,.05,.49]]},
 'Typewriter Ding':{w:'sine',v:.5,s:[[1835,1800,.35,0]],n:[[.02,0,.4]]},
 'Retro 8-bit':{w:'square',v:.4,s:[[523,520,.08,0],[659,655,.08,.09],[784,780,.08,.18],[1047,1040,.14,.27]]},
 'Arcade Powerup':{w:'square',v:.35,s:[[392,784,.35,0],[523,1047,.35,.1]]},
 'Level Up':{w:'square',v:.4,s:[[523,520,.1,0],[659,655,.1,.1],[784,780,.1,.2],[1047,1040,.1,.3],[1319,1310,.2,.4]]},
 'Game Over':{w:'square',v:.4,s:[[523,520,.15,0],[494,490,.15,.18],[392,388,.15,.36],[262,258,.4,.54]]},
 'Coin Combo':{w:'square',v:.4,s:[[988,985,.06,0],[1319,1310,.2,.07],[988,985,.06,.3],[1319,1310,.25,.37]]},
 'Jump Tune':{w:'square',v:.4,s:[[660,1320,.18,0]]},
 'Secret Tune':{w:'triangle',v:.45,s:[[587,583,.12,0],[831,827,.12,.12],[1109,1100,.12,.24],[831,827,.2,.36]]},
 'Victory Fanfare':{w:'triangle',v:.5,s:[[523,520,.18,0],[523,520,.18,.2],[523,520,.18,.4],[659,655,.18,.6],[784,780,.6,.8]]},
 'Triumph Horn':{w:'sawtooth',v:.35,s:[[262,258,.5,0],[330,326,.5,.3],[392,388,.8,.6]]},
 'Royal Announce':{w:'sawtooth',v:.35,s:[[392,388,.4,0],[523,518,.7,.45]]},
 'Drum Roll':{n:[[.05,0,.4],[.05,.05,.4],[.05,.1,.4],[.05,.15,.4],[.05,.2,.4],[.05,.25,.4],[.05,.3,.4],[.05,.35,.4],[.05,.4,.4],[.09,.45,.5]]},
 'Heartbeat Alert':{w:'sine',v:.8,s:[[75,65,.12,0],[85,75,.14,.2],[75,65,.12,.55],[85,75,.14,.75]]},
 'UFO Warp':{w:'sine',v:.35,s:[[100,2000,.6,0]]},
 'Teleport':{v:.3,s:[[1500,200,.4,0],[2000,300,.4,.05,0]],w:'square'},
 'Crystal Alert':{w:'sine',v:.4,s:[[2093,2085,.3,0],[2637,2630,.3,.2],[3136,3130,.4,.4]]},
 'Ocean Wave':{n:[[.8,0,.3]]},
 'Fire Crackle':{n:[[.04,0,.3],[.05,.09,.3],[.03,.2,.3],[.06,.31,.3],[.04,.43,.3],[.05,.55,.3],[.03,.68,.3],[.07,.8,.3]]}
 },
 lists:function(kind){return Object.keys(kind==='nf'?this.NOTIF:this.UI)},
 init:function(){
 try{
 this.on=localStorage.getItem(this.KEY)!=='0';
 var a=localStorage.getItem(this.KUI);if(a&&this.UI[a])this.uiSound=a;
 var b=localStorage.getItem(this.KNF);if(b&&this.NOTIF[b])this.nfSound=b;
 var v=parseFloat(localStorage.getItem('vexaSfxVol'));if(!isNaN(v)&&v>=0&&v<=1)this.vol=v;
 this._armResume();
 }catch(e){}
 },
 ensure:function(){
 if(!this.ctx){try{this.ctx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}
 /* SFX-FIX: suspended ctx me sounds schedule kiye to RESUME par sab ek saath
 burst hote the / kuch bajta hi nahi tha. Ab suspended ho to sirf resume()
 trigger karo aur is call skip — agle interaction par ctx running hoga. */
 try{
 if(this.ctx.state==='suspended'){this.ctx.resume();return null}
 if(this.ctx.state!=='running')return null;
 }catch(e){return null}
 return this.ctx;
 },
 /* SFX-FIX: pehle user gesture par ctx turant resume — pehli click hi sunai de */
 _armed:false,
 _armResume:function(){
 if(this._armed)return;this._armed=true;
 var self=this;
 ['pointerdown','keydown','touchstart'].forEach(function(ev){
 try{document.addEventListener(ev,function(){try{if(self.ctx&&self.ctx.state==='suspended')self.ctx.resume()}catch(e){}},{passive:true})}catch(e){}
 });
 },
 noiseBuf:function(c){
 if(this._nbuf)return this._nbuf;
 try{var b=c.createBuffer(1,c.sampleRate,c.sampleRate),d=b.getChannelData(0);
 for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 this._nbuf=b;return b;
 }catch(e){return null}
 },
 _osc:function(c,t,f1,f2,dur,type,vol){
 try{
 var o=c.createOscillator(),g=c.createGain();
 o.type=type||'sine';
 o.frequency.setValueAtTime(Math.max(1,f1||440),t);
 if(f2&&Math.abs(f2-f1)>1)o.frequency.exponentialRampToValueAtTime(Math.max(1,f2),t+Math.max(.01,dur));
 var v=Math.max(.0001,(vol||1)*(this.vol||.55));
 g.gain.setValueAtTime(v,t);
 g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.02,dur));
 o.connect(g);g.connect(c.destination);
 o.start(t);o.stop(t+dur+.03);
 }catch(e){}
 },
 _noise:function(c,t,dur,vol){
 try{
 var b=this.noiseBuf(c);if(!b)return;
 var s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter();
 s.buffer=b;f.type='highpass';f.frequency.value=900;
 var v=Math.max(.0001,(vol||.5)*(this.vol||.55));
 g.gain.setValueAtTime(v,t);
 g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.02,dur));
 s.connect(f);f.connect(g);g.connect(c.destination);
 s.start(t);s.stop(t+dur+.03);
 }catch(e){}
 },
 play:function(name,bank){
 if(!this.on)return;
 var B=bank==='nf'?this.NOTIF:this.UI,r=B[name];
 if(!r)return;
 var c=this.ensure();if(!c)return;
 var bv=r.v||1,steps=r.s||[],ns=r.n||[],i,st;
 for(i=0;i<steps.length;i++){
 st=steps[i];
 this._osc(c,c.currentTime+(st[3]||0),st[0],(st[1]===undefined?st[0]:st[1]),st[2],st[4]||r.w||'sine',(st[5]!==undefined?st[5]:1)*bv);
 }
 for(i=0;i<ns.length;i++){
 var nt=ns[i];
 this._noise(c,c.currentTime+(nt[1]||0),nt[0],(nt[2]!==undefined?nt[2]:.5)*bv);
 }
 },
 /* SFX-FIX: 70ms debounce — ek tap par click+toast sounds stack hote the (awaz
 ganda/garbled lagta tha). Pehla sound bajega, agla 70ms ke andar skip. */
 _lastClick:0,
 click:function(){var n=Date.now();if(n-this._lastClick<70)return;this._lastClick=n;this.play(this.uiSound)},
 hover:function(){if(!this.on)return;var c=this.ensure();if(c)this._osc(c,c.currentTime,900,1200,.05,'sine',.2)},
 ok:function(){this.play('Confirm')},
 err:function(){this.play('Delete Thud')},
 notify:function(){this.play(this.nfSound,'nf')},
 setUi:function(n){this.uiSound=n;try{localStorage.setItem(this.KUI,n)}catch(e){}},
 setNf:function(n){this.nfSound=n;try{localStorage.setItem(this.KNF,n)}catch(e){}},
 volSet:function(v){this.vol=Math.max(0,Math.min(1,v));try{localStorage.setItem('vexaSfxVol',String(this.vol))}catch(e){}},
 toggle:function(){
 this.on=!this.on;
 try{localStorage.setItem(this.KEY,this.on?'1':'0')}catch(e){}
 try{V.toast('info',this.on?'<svg><use href=#i-speaker></use></svg> Sounds ON':'<svg><use href=#i-mute></use></svg> Sounds OFF')}catch(e){}
 if(this.on)this.play(this.uiSound);
 },
 /* <svg><use href=#i-speaker></use></svg> SOUND PICKER — 56 UI / 54 notification, search + preview */
 picker:function(kind){
 kind=(kind==='nf'||kind==='notif')?'nf':'ui';
 var cur=kind==='nf'?this.nfSound:this.uiSound;
 var B=kind==='nf'?this.NOTIF:this.UI,names=Object.keys(B);
 var h='<div class="snote mb8">'+(kind==='nf'
 ?'<svg><use href=#i-notif></use></svg> <b>Notification sound</b> — naye message/notification par bajega'
 :'<svg><use href=#i-speaker></use></svg> <b>UI sound</b> — buttons/taps par bajega')+'</div>'
 +'<input class="inp mb8" placeholder="Sound search..." oninput="SFX.pfilter(this.value)">'
 +'<div class="sndgrid" id="sndGrid">';
 for(var i=0;i<names.length;i++){
 var n=names[i];
 h+='<div class="sndc'+(n===cur?' sel':'')+'" data-n="'+V.esc(n)+'" onclick="SFX.pick(\''+kind+'\',this.dataset.n)">'
 +'<span class="sndp" onclick="event.stopPropagation();SFX.preview(\''+kind+'\',\''+V.esc(n)+'\',this)">▶</span>'
 +'<span class="sndnm">'+V.esc(n)+'</span>'
 +(n===cur?'<span class="sndon"></span>':'')
 +'</div>';
 }
 h+='</div><div class="snote mt8"><svg><use href=#i-music></use></svg> ▶ = preview · card tap = set</div>';
 V.mOpen(kind==='nf'?('<svg><use href=#i-notif></use></svg> Notification Sounds ('+names.length+')'):('<svg><use href=#i-speaker></use></svg> UI Sounds ('+names.length+')'),h);
 },
 pfilter:function(q){
 q=(q||'').toLowerCase();
 var cs=document.querySelectorAll('#sndGrid .sndc');
 for(var i=0;i<cs.length;i++)cs[i].style.display=cs[i].dataset.n.toLowerCase().indexOf(q)>-1?'':'none';
 },
 preview:function(kind,name,el){
 this.play(name,(kind==='nf'||kind==='notif')?'nf':'ui');
 if(el){el.textContent='•';setTimeout(function(){el.textContent='▶'},700)}
 },
 pick:function(kind,name){
 kind=(kind==='nf'||kind==='notif')?'nf':'ui';
 if(kind==='nf')this.setNf(name);else this.setUi(name);
 var cs=document.querySelectorAll('#sndGrid .sndc');
 for(var i=0;i<cs.length;i++)cs[i].classList.toggle('sel',cs[i].dataset.n===name);
 this.play(name,kind==='nf'?'nf':'ui');
 try{V.toast('success','<svg><use href=#i-music></use></svg> Sound set: '+name,2200)}catch(e){}
 }
};
document.addEventListener('click',function(e){
 if(e.target.closest('a,button,.qt,.sgi,.qmi,.crow,.urow,.mpl,.thc,.fcard,.srow,.rrow,.timgc,.sndc'))SFX.click();
},true);
document.addEventListener('mouseover',function(e){
 var b=e.target.closest('.btn,.bico,.qt,.qmi,.srow,.mpl');
 if(b&&!b._sxh){b._sxh=1;SFX.hover();setTimeout(function(){b._sxh=0},400)}
});
SFX.init();

/* ═══ <svg><use href=#i-image></use></svg> IMAGE THEMES ═══ */
const ImgThemes={
 EXT:['jpg','png','jpeg','webp'],MAX:6,
 found:{nth:[],vth:[]},
 KEY:'vexaImgTheme',
 current:null,detectDone:false,
 isVip:function(){return !!(me&&(me.vip||me.verified||me.role==='owner'||me.role==='admin'))},
 loadFirst:function(urls){return ATP.loadFirst(urls)},
 detect:function(){
 if(this.detectDone)return Promise.resolve(this.found);
 var self=this,ps=[];
 ['nth','vth'].forEach(function(t){
 for(var i=1;i<=self.MAX;i++){
 (function(t,i){
 var urls=self.EXT.map(function(e){return t+i+'.'+e});
 ps.push(self.loadFirst(urls).then(function(u){if(u)self.found[t].push({type:t,n:i,url:u})}));
 })(t,i);
 }
 });
 return Promise.all(ps).then(function(){self.detectDone=true;return self.found});
 },
 extract:function(url){
 return new Promise(function(res){
 var img=new Image();
 img.onload=function(){
 try{
 var S=40,c=document.createElement('canvas');c.width=S;c.height=S;
 var x=c.getContext('2d');x.drawImage(img,0,0,S,S);
 var d=x.getImageData(0,0,S,S).data;
 var ar=0,ag=0,ab=0,n=0,best=null,bs=-1;
 for(var i=0;i<d.length;i+=4){
 var r=d[i],g=d[i+1],b=d[i+2];
 var mx=Math.max(r,g,b),mn=Math.min(r,g,b),sat=mx-mn,lum=(r+g+b)/3;
 ar+=r;ag+=g;ab+=b;n++;
 var sc=sat+((lum>40&&lum<225)?35:0);
 if(sc>bs){bs=sc;best=[r,g,b]}
 }
 if(!n||!best){res(null);return}
 var R=Math.round(best[0]*.6+ar/n*.4),G=Math.round(best[1]*.6+ag/n*.4),B=Math.round(best[2]*.6+ab/n*.4);
 var mx2=Math.max(R,G,B);
 if(mx2<90){var f=90/mx2;R=Math.round(R*f);G=Math.round(G*f);B=Math.round(B*f)}
 res({r:R,g:G,b:B});
 }catch(e){res(null)}
 };
 img.onerror=function(){res(null)};
 img.src=url;
 });
 },
 hex:function(c){return '#'+[c.r,c.g,c.b].map(function(v){return ('0'+Math.max(0,Math.min(255,Math.round(v))).toString(16)).slice(-2)}).join('')},
 lift:function(hex,amt){var nn=parseInt(hex.slice(1),16);function f(x){return Math.min(255,Math.round(x+(255-x)*amt))}return 'rgb('+f(nn>>16&255)+','+f(nn>>8&255)+','+f(nn&255)+')'},
 applyVisual:function(url,hex){
 var R=document.documentElement.style;
 R.setProperty('--ac',hex);
 R.setProperty('--ac2',this.lift(hex,.35));
 R.setProperty('--acs',hexA(hex,.16));
 R.setProperty('--gr','linear-gradient(135deg,'+hex+','+this.lift(hex,.25)+')');
 if(url){
 var bg=document.getElementById('bgImg'),b=document.getElementById('bg');
 if(bg){bg.style.backgroundImage='url("'+url+'")';bg.classList.add('on')}
 if(b)b.classList.add('custom');
 }
 },
 apply:function(t){
 var self=this;
 return this.extract(t.url).then(function(col){
 var hex=col?self.hex(col):'#7c5cff';
 self.applyVisual(t.url,hex);
 self.current={type:t.type,n:t.n,url:t.url};
 try{localStorage.setItem(self.KEY,JSON.stringify({type:t.type,n:t.n}))}catch(e){}
 try{if(me&&V.uid)db.ref('users/'+V.uid+'/settings/imgTheme').set({type:t.type,n:t.n})}catch(e){}
 V.toast('success','<svg><use href=#i-image></use></svg> Theme: '+t.type.toUpperCase()+' '+t.n+' ');
 });
 },
 clearVisual:function(){
 var bg=document.getElementById('bgImg'),b=document.getElementById('bg');
 if(bg){bg.style.backgroundImage='';bg.classList.remove('on')}
 if(b)b.classList.remove('custom');
 },
 reset:function(msg){
 try{localStorage.removeItem(this.KEY)}catch(e){}
 this.current=null;
 this.clearVisual();
 try{if(window.ATP&&ATP.bgInit)ATP.bgInit()}catch(e){}
 try{var id=localStorage.getItem('vexaTheme')||'t0_0';Themes.apply(id)}catch(e){}
 if(msg)V.toast('info','<svg><use href=#i-themes></use></svg> Default theme restored');
 },
 restore:function(){
 var self=this,s=null;
 try{s=JSON.parse(localStorage.getItem(this.KEY)||'null')}catch(e){}
 if(!s||!s.type)return;
 this.detect().then(function(f){
 var item=(f[s.type]||[]).find(function(x){return x.n===s.n});
 if(!item){self.reset();return}
 self.current={type:s.type,n:s.n,url:item.url};
 self.extract(item.url).then(function(col){
 if(col)self.applyVisual(item.url,self.hex(col));
 else self.reset();
 });
 });
 },
 onVipKnown:function(vip){
 if(this.current&&this.current.type==='vth'&&!vip){
 this.reset(false);
 V.toast('warning','<svg><use href=#i-lock></use></svg> VTH sirf VIP/Verified ke liye hai — default restore',4500);
 }
 },
 open:function(){
 var self=this;
 V.mOpen('<svg><use href=#i-image></use></svg> Image Themes','<div class="spn" style="margin:18px auto"></div>');
 this.detect().then(function(f){
 var vip=self.isVip();
 var h='<div class="snote mb8"><svg><use href=#i-image></use></svg> Image <b>background</b> pe lagegi + UI colour bhi uska — particles upar chalte rahenge!</div>';
 function group(t,label){
 var list=f[t]||[];
 var g='<div class="stit">'+label+'</div><div class="timggrid">';
 g+='<div class="timgc'+(!self.current?' sel':'')+'" onclick="ImgThemes.pickDefault()"><div class="tithumb ti-def"><svg><use href=#i-themes></use></svg></div><div class="tiname">Default</div><div class="tisub">204 themes</div></div>';
 if(!list.length)g+='<div class="sm mut" style="grid-column:1/-1;padding:8px"> '+(t==='nth'?'nth':'vth')+'1.jpg / .png … folder me daalo</div>';
 list.forEach(function(x){
 var lock=(t==='vth'&&!vip);
 var sel=self.current&&self.current.type===t&&self.current.n===x.n;
 g+='<div class="timgc'+(sel?' sel':'')+(lock?' lock':'')+'" onclick="ImgThemes.pick(\''+t+'\','+x.n+')">'
 +'<div class="tithumb" style="background-image:url(\''+x.url+'\')">'+(lock?'<span class="tilock"><svg><use href=#i-lock></use></svg> VIP</span>':'')+'</div>'
 +'<div class="tiname">'+t.toUpperCase()+' '+x.n+'</div></div>';
 });
 return g+'</div>';
 }
 h+=group('nth','<svg><use href=#i-themes></use></svg> Normal Themes — sabke liye');
 h+=group('vth','<svg><use href=#i-crown></use></svg> VIP Themes — sirf VIP/Verified');
 h+='<div class="snote"> Files: <b>nth1…nth'+self.MAX+'</b> + <b>vth1…vth'+self.MAX+'</b> (jpg/png/webp)</div>';
 V.mOpen('<svg><use href=#i-image></use></svg> Image Themes',h);
 });
 },
 pickDefault:function(){this.reset(true);V.mClose();},
 pick:function(t,n){
 var item=this.found[t].find(function(x){return x.n===n});
 if(!item)return;
 if(t==='vth'&&!this.isVip())return V.toast('warning','<svg><use href=#i-lock></use></svg> VTH sirf VIP/Verified users ke liye hai!');
 this.apply(item).then(function(){V.mClose();});
 }
};

/* ═══ QUICK FAB ═══ */
const QFab={
 open:false,
 toggle:function(){
 this.open=!this.open;
 var m=document.getElementById('qmenu'),f=document.getElementById('qfab');
 if(m)m.classList.toggle('open',this.open);
 if(f)f.classList.toggle('open',this.open);
 },
 close:function(){
 this.open=false;
 var m=document.getElementById('qmenu'),f=document.getElementById('qfab');
 if(m)m.classList.remove('open');
 if(f)f.classList.remove('open');
 },
 go:function(sc){this.close();if(sc==='settings'){Settings.open()}else V.go(sc)},
 music:function(){this.close();var p=document.getElementById('musicPanel');if(p){p.classList.toggle('open');Music.detectAll()}},
 calm:function(){this.close();var b=document.getElementById('moonBtn');if(b)b.click()},
 themes:function(){this.close();ImgThemes.open()},
 links:function(){this.close();ATP.linksModal()},
 reload:function(){this.close();V.reloadApp()}
};
document.addEventListener('click',function(e){
 if(QFab.open&&!e.target.closest('#qfab')&&!e.target.closest('#qmenu'))QFab.close();
});

/* ═══ CONFIG ═══ */
/* v7.3.0: config ab config/vexa-config.js se aata hai (base64) — keys folders
 me plain-text me NAHI dikhti (user request). _XC na mile to clear warning. */
var _XC=(typeof window!=='undefined'&&window.VEXA_CFG)?window.VEXA_CFG:null;
if(!_XC){console.warn('vexa-config.js load nahi hua — index.html me <script src="config/vexa-config.js"> check karo')}
const CFG={
 firebase:(_XC&&_XC.fb)||{},
 supabase:(_XC&&_XC.sb)||{}
};
/* REEL-FIX (v2.8.2 → v7.3.0 config-driven): 3 Supabase projects —
 avatars/media project-1, posts project-2, reels/guild media project-3. */
const VEXA_STORAGE={
 avatars:Object.assign({folder:'profile'},(_XC&&_XC.store&&_XC.store[0])||{}),
 posts:Object.assign({folder:'posts'},(_XC&&_XC.store&&_XC.store[1])||{}),
 guilds:Object.assign({folder:'guilds'},(_XC&&_XC.store&&_XC.store[2])||{})
};
const CF_URL=((_XC&&_XC.cf&&_XC.cf.recoveryLogin)||'');
const CF_STORE_URL=CF_URL.replace('recoveryLogin','vexaSecureStore');
const CF_CREDCHAT_URL=CF_URL.replace('recoveryLogin','recoveryCredChat');
let auth=null,db=null,sb=null,sgb=null,me=null;

/* ================= CORE ================= */
const V={
 g:function(id){return document.getElementById(id)},
 esc:function(s){var d=document.createElement('div');d.textContent=String(s==null?'':s);return d.innerHTML.replace(/"/g,'&quot;').replace(/'/g,'&#39;')},
 /* v6.4.1 FIX(P1d): DB me stored strings (notif title/body) kabhi-kabhi markup ke
 saath save hote hain — display se pehle tags strip (plain text) */
 plain:function(s){return String(s==null?'':s).replace(/<[^>]*>/g,'').trim()},
 async sha(s){
 try{
 if(typeof crypto!=='undefined'&&crypto.subtle){
 var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(String(s)));
 return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,'0')}).join('');
 }
 }catch(e){}
 var h=0,t=String(s);
 for(var i=0;i<t.length;i++){h=((h*31)+t.charCodeAt(i))|0}
 return 'fb'+Math.abs(h).toString(16);
 },
 toast:function(t,m,ms){
 ms=ms||3000;
 try{
 var ic={success:'',error:'<svg><use href=#i-close></use></svg>',warning:'<svg><use href=#i-warn></use></svg>',info:'ℹ'};
 var e=document.createElement('div');e.className='toast '+t;
 /* v6.4.0 FIX(P1): apne hi <svg> icons toasts me RAW CODE ban ke dikh rahe the
 ("<svg><use href=#i-lock></use></svg> App Lock ON — PIN") — icon-prefix wale
 trusted strings ab HTML render; dynamic strings ab bhi escaped (XSS safe) */
 var mTrusted=/^<svg><use href=#i-[\w-]+><\/use><\/svg>/.test(m);
 e.innerHTML='<span>'+(ic[t]||'ℹ')+'</span><span>'+(mTrusted?m:V.esc(m))+'</span>';
 var c=V.g('tcont');if(c)c.appendChild(e);
 try{if(t==='error')SFX.err();else if(t==='success')SFX.ok();else SFX.click()}catch(e2){}
 setTimeout(function(){e.classList.add('out');setTimeout(function(){e.remove()},250)},ms);
 }catch(err){}
 },
 copy:async function(t,m){
 m=m||'Copied!';
 try{await navigator.clipboard.writeText(t);V.toast('success',m)}
 catch(e){
 try{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();V.toast('success',m)}
 catch(e2){V.toast('error','Copy failed')}
 }
 },
 timeAgo:function(ts){
 if(!ts)return'';
 var s=Math.floor((Date.now()-ts)/1000);
 if(s<60)return'now';
 if(s<3600)return Math.floor(s/60)+'m';
 if(s<86400)return Math.floor(s/3600)+'h';
 if(s<604800)return Math.floor(s/86400)+'d';
 return new Date(ts).toLocaleDateString();
 },
 clock:function(ts){return new Date(ts||Date.now()).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})},
 dateDiv:function(ts){
 var d=new Date(ts||Date.now()),t=new Date();
 if(d.toDateString()===t.toDateString())return'Today';
 var y=new Date(t);y.setDate(t.getDate()-1);
 if(d.toDateString()===y.toDateString())return'Yesterday';
 return d.toLocaleDateString();
 },
 email:function(e){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)},
 uname:function(u){return /^[a-zA-Z0-9_]{4,20}$/.test(u)},
 /* <svg><use href=#i-lock></use></svg>v4 PRIVACY: cross-user reads SIRF public fields — pura node kisi aur ka nahi padha jayega.
 (owner/admin/mod panels ko rules me users/.read full milta hai — wo alag hai) */
 pubUser:async function(uid){
 if(!uid)return null;
 try{
 if(uid===V.uid){
 var so=await db.ref('users/'+uid).get();
 return so.exists()?so.val():null;
 }
 /* v4.2 FIX: pubUsers mirror (public data ka alag top-level node — RTDB
 cascade ki wajah se users/{uid} ke andar child grants dead hote hain) */
 var ps=await db.ref('pubUsers/'+uid).get().catch(function(){return null});
 if(ps&&ps.exists())return ps.val();
 /* v4.5.2 FAST PATH: purane (open) rules par users/{uid} FULL READ chal jata hai —
 16 alag requests ki jagah 1. Sirf public fields memory me rakhte hain;
 locked rules par ye deny hoga aur niche per-field fallback chalega. */
 var fu=await db.ref('users/'+uid).get().catch(function(){return null});
 if(fu&&fu.exists()){
 var v=fu.val()||{},pub={},PK=['username','displayName','profilePhoto','bio','vip','verified','role','banned','createdAt','postCount','privacy','publicUserId','profileDesign','followers','following'];
 for(var i=0;i<PK.length;i++){if(v[PK[i]]!==undefined)pub[PK[i]]=v[PK[i]]}
 if(pub.username||pub.displayName)return pub;
 }
 /* fallback: locked rules — public fields ek-ek karke (16 chhote reads) */
 var paths=['username','displayName','profilePhoto','bio','vip','verified','role','banned','createdAt','followers','following','posts','postCount','privacy','publicUserId','profileDesign'];
 var vals=await Promise.all(paths.map(function(p){return db.ref('users/'+uid+'/'+p).get().catch(function(){return null})}));
 var o={},any=false;
 for(var i=0;i<paths.length;i++){if(vals[i]&&vals[i].exists()){o[paths[i]]=vals[i].val();any=true}}
 return any?o:null;
 }catch(e){return null}
 },
 /* v4.2: apna public data pubUsers/{uid} me mirror karo (login + profile save pe call hota hai) */
 syncPub:function(){
 try{
 if(!V.uid||!window.me)return;
 var p={username:me.username||'',displayName:me.displayName||'',unLC:(me.username||'').toLowerCase(),dnLC:(me.displayName||'').toLowerCase(),profilePhoto:me.profilePhoto||'',bio:me.bio||'',vip:!!me.vip,verified:!!me.verified,role:me.role||'user',banned:!!me.banned,createdAt:me.createdAt||0,postCount:me.postCount||0,privacy:me.privacy||{},publicUserId:me.publicUserId||'',profileDesign:(me.settings&&me.settings.profileDesign)||'modern',appVer:(typeof Ver!=='undefined'&&Ver.get)?Ver.get():'',syncedAt:Date.now()};
 try{if(me.followers)p.followers=me.followers}catch(e){}
 try{if(me.following)p.following=me.following}catch(e){}
 db.ref('pubUsers/'+V.uid).set(p).catch(function(){});
 }catch(e){}
 },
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
 genCode:function(blocks,len){var c='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',out=[];for(var b=0;b<blocks;b++){var s='';for(var i=0;i<len;i++){s+=c[Math.floor(Math.random()*c.length)]}out.push(s)}return out.join('-')},
 pwToggle:function(id,btn){var el=V.g(id);el.type=(el.type==='password')?'text':'password';btn.innerHTML=(el.type==='password')?'<svg><use href=#i-eye></use></svg>':'';btn.setAttribute('aria-pressed',el.type==='password'?'false':'true');btn.setAttribute('aria-label',el.type==='password'?'Show password':'Hide password')},
 safeId:function(v){return String(v==null?'':v).replace(/[^A-Za-z0-9_-]/g,'')},
 showAuth:function(id){['sLogin','sSignup','sCodes','sRec','sCodeLogin','sHelp'].forEach(function(s){V.g(s).classList.add('hidden')});V.g(id).classList.remove('hidden')},
 /* v6.4.1 FIX(P1b): modal titles textContent the → "<svg>…</svg> Title" RAW CODE
 ban ke dikhta tha (Guide Book, Group Info, Support, App Lock, Privacy… sab).
 iconTitle: leading trusted icon HTML me render, baaki text escaped (XSS safe) */
 iconTitle:function(t){
 var s=String(t==null?'':t);
 var m=/^<svg><use href=#i-([\w-]+)><\/use><\/svg>\s*/.exec(s);
 if(m)return '<svg><use href="#i-'+m[1]+'"></use></svg>'+V.esc(s.slice(m[0].length));
 return V.esc(s);
 },
 mOpen:function(t,b,f){V.g('mTitle').innerHTML=this.iconTitle(t);V.g('mBody').innerHTML=b;V.g('mFt').innerHTML=f||'';V.g('mFt').style.display=f?'flex':'none';V.g('modal').classList.add('open')},
 mClose:function(){try{if(V._cmUnsub){V._cmUnsub();V._cmUnsub=null}}catch(e){}V.g('modal').classList.remove('open')},
 toChat:function(uid){/* v5.9.0 MERGE: chat in-app hi khulta hai — koi page navigation nahi */try{ChatUI.openWith(uid)}catch(e){}},
 toCall:function(uid,type){/* v6.2.0: alag page (chat.html) navigation GAYA — calls ab hamesha in-app khulte hain */try{Calls.startWith(uid,type||'voice')}catch(e){V.toast('warning','Call start nahi ho paya')}},
 go:function(sc){
 /* v5.9.0 MERGE: chat/calls ab INDEX ke andar hi views hain — chat.html redirect GAYA (zero loading) */
 /* v5.9.0: chat view pe Instagram layout (chat.css body.chatpage rules) + switch label swap + URL */
 try{
 var _cp=(sc==='chat'||sc==='calls');
 document.body.classList.toggle('chatpage',_cp);
 var _sw=document.querySelector('.v5-switch');
 if(_sw){_sw.innerHTML=_cp?'<svg><use href="#i-home"/></svg><span>Home</span>':'<svg><use href="#i-send"/></svg><span>Chat</span>';
 _sw.setAttribute('aria-label',_cp?'Switch to VEXA Home':'Switch to VEXA Chat')}
 var _u=sc==='chat'?'?view=chat':(sc==='calls'?'?view=chat&v=calls':location.pathname);
 try{history.replaceState(null,'',_u)}catch(e){}
 }catch(e){}
 document.querySelectorAll('.scr').forEach(function(s){s.classList.remove('act')});
 var el=V.g('sc-'+sc);if(el)el.classList.add('act');
 /* v6.3.0 SCROLL FIX: section switch par scroll top par reset — purani
 scroll position me naya section "stuck" ya beech me dikhta tha */
 try{var _sa=V.g('scrArea');if(_sa&&_sa.scrollTop>0){_sa.style.scrollBehavior='auto';_sa.scrollTop=0;setTimeout(function(){_sa.style.scrollBehavior=''},0)}}catch(e){}
 /* v6.3.0: chat/calls se bahar jaate hi thread overlay + thread-open saaf —
 koi purana overlay agle view par overlap na kare */
 if(sc!=='chat'&&sc!=='calls'){try{var _cv=V.g('chatV');if(_cv)_cv.classList.remove('open');document.body.classList.remove('thread-open')}catch(e){}}
 document.querySelectorAll('.bni').forEach(function(n){n.classList.toggle('act',n.dataset.sc===sc)});
 var titles={home:'ATP × VEXA',search:'Search',local:'Local Scan',chat:'Chats',calls:'Calls',games:'Games',notif:'Notifications',profile:'Profile',police:'<svg><use href=#i-police></use></svg> Police',support:'<svg><use href=#i-support></use></svg> Support',privacy:'Privacy Policy',terms:'Terms of Service'};
 /* v6.4.1 FIX(P1c): topTitle bhi textContent tha — Police/Support titles me svg raw dikhta tha */
 var tt=V.g('topTitle');if(tt)tt.innerHTML=this.iconTitle(titles[sc]||'ATP × VEXA');
 if(sc==='home')Posts.load();
 if(sc==='chat')ChatUI.load();
 if(sc==='calls')CallsUI.load();
 if(sc==='games')Games.home();
 if(sc==='notif')Notif.load();
 if(sc==='local')Local.load();
 /* v4.5.1: search screen pe aao to Insta-style idle state (recents+suggested),
 agar input me pehle se kuch likha hai to wo results wapas dikhao */
 if(sc==='search'){var si=V.g('sInput');if(si&&si.value.trim())Search.exec();else Search.idle()}
 /* PORT v3: Police · Support · Policies screens wapas */
 if(sc==='police')Police.load();
 if(sc==='support')Support.load();
 if(sc==='privacy')Policies.renderPage('privacy');
 if(sc==='terms')Policies.renderPage('terms');
 /* ADS-REMOVED (v2.8.2-R5): ads poore hata diye — ab sirf Paid Promotion (Promo module) */
 },
 openProfile:function(uid){if(!uid){V.toast('warning','Profile load nahi ho payi');return}V.go('profile');Profile.render(uid)},
 /* <svg><use href=#i-link></use></svg>v5.2.3 PROFILE SHARE: shareable profile URL — ?p=@username (ya ?p=uid:xxx) */
 profileUrl:function(u){
 try{
 var un=(u&&(u.username||u.uname))?String(u.username||u.uname):'';
 var q=un?'?p=@'+encodeURIComponent(un):'?p=uid:'+((u&&(u.uid||u.id))||'');
 return location.origin+location.pathname+q+location.hash;
 }catch(e){return location.href}
 },
 /* chat text me ?p= profile links ko clickable card banao */
 linkifyProfile:function(t){
 var s=V.esc(t||'');
 return s.replace(/(^|[\s>])((?:[^\s<]*)\?p=([^\s<]+))/g,function(all,pre,url,tkRaw){
 var tk=String(tkRaw||'').replace(/[.,;:!?)\]]+$/,''); /* trailing punctuation link se bahar */
 var cut=String(tkRaw||'').length-tk.length;
 var disp=cut>0?url.slice(0,-cut):url;
 return pre+'<span class="plink" data-tk="'+V.esc(tk)+'" onclick="V.openProfileFromText(this.dataset.tk)"><svg><use href=#i-user></use></svg> '+V.esc(disp)+'</span>';
 });
 },
 openProfileFromText:function(tk){
 try{
 tk=decodeURIComponent(String(tk||'')).replace(/[.,;:!?)\]]+$/,'');
 if(tk.indexOf('uid:')===0){V.openProfile(tk.slice(4));return}
 if(tk.charAt(0)==='@')tk=tk.slice(1);
 Profile.openByUsername(tk);
 }catch(e){}
 },
 ava:function(u,sz){
 var n=(u&&u.displayName)||'?';
 var ph=(u&&u.profilePhoto)||'';
 var img='';
 if(ph){img=(/^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+/=]+$/.test(ph))?' style="background-image:url(\''+ph+'\')"':' style="background-image:url(\''+V.esc(ph)+'\')"' /* <svg><use href=#i-lock></use></svg>v5 SEC-03: sirf image data-URI allow — attribute injection band */}
 var letter=ph?'':V.esc(n.charAt(0).toUpperCase());
 return '<div class="ava '+sz+'"'+img+'>'+letter+'</div>';
 },
 nameB:function(u){
 var h='<span class="bnm">'+V.esc((u&&u.displayName)||'User')+'</span>';
 if(u&&u.verified)h+=' <span class="bver"><svg><use href=#i-verified></use></svg></span>';
 if(u&&u.vip)h+=' <span class="bvip">VIP</span>';
 if(u&&u.role==='owner')h+=' <span class="badm" style="background:linear-gradient(135deg,#ffd700,#ffec8b);color:#111"><svg><use href=#i-crown></use></svg> OWNER</span>';
 else if(u&&u.role==='admin')h+=' <span class="badm"><svg><use href=#i-crown></use></svg> ADMIN</span>';
 else if(u&&u.role==='moderator')h+=' <span class="bmod"><svg><use href=#i-shield></use></svg> MOD</span>';
 if(u&&u.banned)h+=' <span class="bban">BANNED</span>';
 return h;
 },
 htg:function(esc){return esc.replace(/#[\w]+/g,function(m){return '<span class="htag" onclick="Search.hash(\''+m.slice(1)+'\')">'+m+'</span>'})},
 friendErr:function(e){
 var M={'auth/invalid-email':'Invalid email.','auth/user-not-found':'Account not found.','auth/wrong-password':'Incorrect password.','auth/invalid-credential':'Incorrect email or password.','auth/email-already-in-use':'Email already registered.','auth/weak-password':'Password too weak.','auth/too-many-requests':'Too many attempts.','auth/network-request-failed':'Network error.','auth/requires-recent-login':'Please sign in again.','auth/unauthorized-domain':'Domain not authorized — localhost use karo.','auth/operation-not-allowed':'Sign-in method Firebase Console me enable nahi hai.','auth/user-disabled':'Account disabled.','PERMISSION_DENIED':'Permission denied — Rules check karo.'};
 return (e&&M[e.code])||'Something went wrong. Try again.';
 },
 dev:function(){
 var ua=navigator.userAgent;
 var os=/android/i.test(ua)?'Android':/iphone|ipad/i.test(ua)?'iOS':/win/i.test(ua)?'Windows':/mac/i.test(ua)?'Mac':'Linux';
 var br=/edg/i.test(ua)?'Edge':/chrome/i.test(ua)?'Chrome':/firefox/i.test(ua)?'Firefox':/safari/i.test(ua)?'Safari':'Browser';
 return br+' / '+os;
 },
 compress:function(file,maxKB,maxDim){
 maxKB=maxKB||300;maxDim=maxDim||1280;
 return new Promise(function(res,rej){
 if(!file||!file.type||file.type.indexOf('image/')!==0)return rej(new Error('Only image files allowed'));
 var img=new Image(),url=URL.createObjectURL(file);
 img.onload=function(){
 URL.revokeObjectURL(url);
 var w=img.width,h=img.height;
 if(w>maxDim||h>maxDim){var r=Math.min(maxDim/w,maxDim/h);w=Math.round(w*r);h=Math.round(h*r)}
 var c=document.createElement('canvas');c.width=w;c.height=h;
 c.getContext('2d').drawImage(img,0,0,w,h);
 var q=0.85;
 var go=function(){
 var d=c.toDataURL('image/jpeg',q);
 if(d.length*0.75>maxKB*1024&&q>0.3){q-=0.1;go()}
 else if(d.length*0.75>maxKB*1024)rej(new Error('Photo must be 300 KB or less'));
 else res(d);
 };
 go();
 };
 img.onerror=function(){URL.revokeObjectURL(url);rej(new Error('Invalid image'))};
 img.src=url;
 });
 },
 d2b:function(du){
 var parts=du.split(','),meta=parts[0],b64=parts[1];
 var mime=meta.match(/:(.*?);/)[1];
 var bin=atob(b64),a=new Uint8Array(bin.length);
 for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
 return new Blob([a],{type:mime});
 },
 /* STORAGE-FIX: multi-project storage helpers */
 sbFor:function(store){ if(store==='guilds'&&!sgb)console.warn('VEXA: guilds storage client NULL — config/vexa-config.js store[2] verify karo (reel/video guilds route par hi jayega)'); return (store==='guilds'&&sgb)?sgb:sb },
 vidExt:function(m){
 m=(m||'').toLowerCase();
 if(m==='video/webm')return 'webm';
 if(m==='video/quicktime'||m==='video/mov')return 'mov';
 if(m==='video/x-matroska')return 'mkv';
 if(m==='video/x-msvideo')return 'avi';
 if(m==='video/ogg')return 'ogv';
 if(m==='video/3gpp')return '3gp';
 return 'mp4';
 },
 /* SONG-FIX: post audio extension — mime/filename se */
 audExt:function(m,name){
 m=(m||'').toLowerCase();
 if(m==='audio/mpeg'||m==='audio/mp3')return 'mp3';
 if(m==='audio/mp4'||m==='audio/m4a'||m==='audio/x-m4a'||m==='audio/aac')return 'm4a';
 if(m==='audio/ogg'||m==='application/ogg')return 'ogg';
 if(m==='audio/wav'||m==='audio/x-wav'||m==='audio/wave')return 'wav';
 if(m==='audio/webm')return 'weba';
 if(m==='audio/flac'||m==='audio/x-flac')return 'flac';
 var ex=(String(name||'').match(/\.(\w{2,5})$/)||[])[1];
 return (ex&&/^(mp3|m4a|ogg|wav|flac|aac)$/i.test(ex))?ex.toLowerCase():'mp3';
 },
 storErr:function(e){
 try{
 var m=((e&&(e.message||(e.error&&e.error.message)))||'')+'',mt,mm;
 /* v7.0.0: FB Storage errors — saaf fix steps ke saath */
 if(/FB Storage RULES deploy/.test(m))return new Error('Firebase Storage RULES deploy nahi hue <svg><use href=#i-shield></use></svg> — repo ki storage.rules file kholo → Firebase Console → Storage → Rules tab → paste → Publish. Detail: '+m);
 if(/FB Storage enabled/.test(m))return new Error('Firebase Storage ENABLE nahi hai <svg><use href=#i-warn></use></svg> — Firebase Console → project → left menu → Storage → "Get started" (1 click) → phir storage.rules paste karo. Detail: '+m);
 if(/bucket not found|nosuchbucket/i.test(m))return new Error('Storage bucket nahi mila <svg><use href=#i-close></use></svg> — Supabase Dashboard → Storage → New bucket banao (naam: vexa-chat-guild, Public ON, Allowed MIME types: video/mp4, video/webm — ya field khaali). Detail: '+m);
 if(/mime type/i.test(m)&&/not supported/i.test(m)){
 mt=(m.match(/mime type ([\w\/\-\+\.]+)/i)||[])[1]||'file type';
 return new Error('Storage bucket ne "'+mt+'" reject kiya (bucket ki Allowed MIME types list me nahi hai). Fix: Supabase Dashboard → Storage → bucket → Settings → Allowed MIME types me "'+mt+'" add karo YA field khaali chhodo (sab types allowed) → Save.');
 }
 if(/payload too large|size limit|exceeded the maximum/i.test(m))return new Error('File bucket ki size limit se badi hai — chhota file lo');
 if(/row-level security|policy/i.test(m))return new Error('Storage policy ne upload block kiya <svg><use href=#i-warn></use></svg> — Fix: Settings → <svg><use href=#i-chart></use></svg> Storage Check kholo → "Fix SQL Copy" button se SQL copy karo → Supabase Dashboard → SQL Editor me paste karke RUN karo');
 if(/invalid api key|jwt/i.test(m))return new Error('Storage key invalid — bucket project ka publishable/anon key CFG/VEXA_STORAGE me sahi hai?');
 return (e instanceof Error)?e:new Error(m||'Storage fail');
 }catch(e2){ return new Error('Storage fail') }
 },
 /* POLICY-FIX: one-tap Fix SQL copy — user ko supabase-policies.sql dhundhna na pade
 Project-2 (vexa-posts) ya Project-3 (vexa-chat-guild) ka SQL clipboard me */
 fixSql:function(kind){
 var sq='';
 if(kind==='posts'){
 sq="-- VEXA PROJECT-2 (qrrcyvtvwjzhsdklxluh) — vexa-posts bucket + policies\n"
 +"-- SQL Editor me paste karke RUN karo. \"already exists\" aaye to pehle:\n"
 +"-- drop policy \"<naam>\" on storage.objects; phir dobara RUN.\n\n"
 +"insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)\nvalues ('vexa-posts', 'vexa-posts', true, 262144000, array['image/png','image/jpeg','image/jpg','image/webp','image/gif','video/mp4','video/webm','video/quicktime','audio/mpeg','audio/mp4','audio/wav'])\non conflict (id) do update set public = true, file_size_limit = 262144000, allowed_mime_types = excluded.allowed_mime_types;\n\n"
 +"create policy \"vexa_posts_public_read\"\non storage.objects for select\nto anon, authenticated\nusing (bucket_id = 'vexa-posts');\n\n"
 +"create policy \"vexa_posts_anon_insert\"\non storage.objects for insert\nto anon, authenticated\nwith check (bucket_id = 'vexa-posts' and (storage.foldername(name))[1] = 'posts');\n\n"
 +"create policy \"vexa_posts_anon_update\"\non storage.objects for update\nto anon, authenticated\nusing (bucket_id = 'vexa-posts' and (storage.foldername(name))[1] = 'posts');\n\n"
 +"create policy \"vexa_posts_anon_delete\"\non storage.objects for delete\nto anon, authenticated\nusing (bucket_id = 'vexa-posts' and (storage.foldername(name))[1] = 'posts');";
 }else{
 sq="-- VEXA PROJECT-3 (kjsfenhmlhgdlhqipqts) — vexa-chat-guild bucket + policies (REELS <svg><use href=#i-reel></use></svg>)\n"
 +"-- SQL Editor me paste karke RUN karo. \"already exists\" aaye to pehle:\n"
 +"-- drop policy \"<naam>\" on storage.objects; phir dobara RUN.\n\n"
 +"insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)\nvalues ('vexa-chat-guild', 'vexa-chat-guild', true, 262144000, array['video/mp4','video/webm','video/quicktime','video/x-matroska','audio/mpeg','audio/mp4','audio/wav','audio/ogg','audio/aac','image/jpeg','image/png','image/webp'])\non conflict (id) do update set public = true, file_size_limit = 262144000, allowed_mime_types = excluded.allowed_mime_types;\n\n"
 +"create policy \"vexa_guild_public_read\"\non storage.objects for select\nto anon, authenticated\nusing (bucket_id = 'vexa-chat-guild');\n\n"
 +"create policy \"vexa_guild_anon_insert\"\non storage.objects for insert\nto anon, authenticated\nwith check (bucket_id = 'vexa-chat-guild' and (storage.foldername(name))[1] = 'guilds');\n\n"
 +"create policy \"vexa_guild_anon_update\"\non storage.objects for update\nto anon, authenticated\nusing (bucket_id = 'vexa-chat-guild' and (storage.foldername(name))[1] = 'guilds');\n\n"
 +"create policy \"vexa_guild_anon_delete\"\non storage.objects for delete\nto anon, authenticated\nusing (bucket_id = 'vexa-chat-guild' and (storage.foldername(name))[1] = 'guilds');";
 }
 V.copy(sq, kind==='posts'?'<svg><use href=#i-copy></use></svg> Project-2 SQL copied — Supabase SQL Editor me RUN karo':'<svg><use href=#i-copy></use></svg> Project-3 SQL copied — Supabase SQL Editor me RUN karo');
 },
 /* Storage Check — v7.3.1: SUPABASE FIRST (reels/videos → project-3 vexa-chat-guild, posts → project-2, avatars → project-1), FIREBASE STORAGE = fallback probes. Reels/posts upload ka self-diagnosis. */
 storageCheck:async function(){
 V.toast('info','<svg><use href=#i-chart></use></svg> Storage check chal raha hai…');
 var rows=[];
 async function probeFb(path,ct){
 try{
 if(typeof firebase==='undefined'||!firebase.storage)return {ok:false,msg:'Firebase Storage SDK load nahi hua — index.html me firebase-storage-compat.js check karo'};
 if(!V.fbReady())return {ok:false,msg:'Login required — pehle app me login karo'};
 var task=firebase.storage().ref().child(path).put(new Blob(['vexa-check'],{type:ct}),{contentType:ct});
 await new Promise(function(res,rej){task.on('state_changed',null,rej,res)});
 try{ await task.snapshot.ref.getDownloadURL() }catch(ue){ return {ok:false,msg:'Upload hua par URL fail — Storage RULES check karo ('+((ue&&ue.code)||'')+')'} }
 try{ await task.snapshot.ref.delete() }catch(e){}
 return {ok:true,msg:'Firebase Storage OK ✓ — fallback ready (primary = Supabase)'};
 }catch(e){
 var c=(e&&e.code)||'';
 if(/unauthorized/.test(c))return {ok:false,msg:'FB Storage RULES block kar rahe hain — repo ki storage.rules file Firebase Console → Storage → Rules me paste karke Publish karo'};
 if(/bucket-not-found|not found|not-found/i.test(c))return {ok:false,msg:'Firebase Storage ENABLE nahi hai — Firebase Console → Storage → "Get started" (1 click), phir storage.rules paste karo'};
 return {ok:false,msg:'FB Storage fail: '+(c||(e&&e.message)||'error')};
 }
 }
 async function probe(store,bkt,path,ct){
 var s=(store&&VEXA_STORAGE[store])||null;
 var base=s?s.url:CFG.supabase.url, key=s?s.anonKey:CFG.supabase.anonKey;
 var url=base+'/storage/v1/object/'+bkt+'/'+path;
 var hdr={'Authorization':'Bearer '+key,'apikey':key,'Content-Type':ct};
 try{
 var r=await fetch(url,{method:'POST',headers:hdr,body:'vexa-check'});
 if(r.ok){
 try{ await fetch(url,{method:'DELETE',headers:{'Authorization':'Bearer '+key,'apikey':key}}) }catch(e){}
 return {ok:true,msg:'Upload OK — bucket sahi configured hai '};
 }
 var j=null; try{ j=await r.json() }catch(e){}
 var mm=(j&&(j.message||j.error))||('HTTP '+r.status);
 if(/bucket not found/i.test(mm))return {ok:false,msg:'Bucket "'+bkt+'" nahi mila <svg><use href=#i-close></use></svg> — Supabase Dashboard → Storage → New bucket "'+bkt+'" (Public ON) banao, ya supabase-policies.sql chalao'};
 if(/mime type/i.test(mm))return {ok:false,msg:'Bucket hai, par "'+ct+'" allowed nahi <svg><use href=#i-warn></use></svg> — bucket Settings → Allowed MIME types me "'+ct+'" add karo (ya field khaali)'};
 if(/row-level security|policy/i.test(mm))return {ok:false,msg:'Bucket hai, par RLS policy upload rok rahi hai <svg><use href=#i-warn></use></svg> — supabase-policies.sql ke policies project ke SQL Editor me chalao'};
 return {ok:false,msg:mm};
 }catch(e){ return {ok:false,msg:'Network fail — internet/CDN check karo'} }
 }
 var ts=Date.now();
 rows.push(['<svg><use href=#i-spark></use></svg> FIREBASE STORAGE — posts images (primary)', await probeFb('posts/.vexa-check-'+ts+'.jpg','image/jpeg')]);
 rows.push(['<svg><use href=#i-reel></use></svg> FIREBASE STORAGE — reels video/mp4 (fallback)', await probeFb('reels/.vexa-check-'+ts+'.mp4','video/mp4')]);
 rows.push(['<svg><use href=#i-video></use></svg> FIREBASE STORAGE — reels video/webm (fallback)', await probeFb('reels/.vexa-check-'+ts+'.webm','video/webm')]);
 /* legacy supabase probes — info ke liye (uploads ab FB se hain) */
 rows.push(['<svg><use href=#i-image></use></svg> LEGACY Supabase vexa-media (project-1)', await probe(null,CFG.supabase.bucket,'profile/.vexa-check-'+ts+'.jpg','image/jpeg')]);
 rows.push(['<svg><use href=#i-reel></use></svg> LEGACY Supabase vexa-chat-guild (project-3)', await probe('guilds',VEXA_STORAGE.guilds.bucket,'guilds/.vexa-check-'+ts+'.mp4','video/mp4')]);
 var h='<div class="snote" style="line-height:1.9">';
 rows.forEach(function(r){
 h+='<div style="margin-bottom:10px">'+(r[1].ok?'':'<svg><use href=#i-close></use></svg>')+' <b>'+V.esc(r[0])+'</b><br>'
 +'<span class="mut" style="font-size:11.5px">'+V.esc(r[1].msg)+'</span></div>';
 });
 h+='</div>'
 +'<div class="snote" style="margin-top:8px"><svg><use href=#i-spark></use></svg> <b>v7.3.1:</b> uploads <b>SUPABASE FIRST</b> — reels/videos project-3 (vexa-chat-guild) me, posts project-2, avatars project-1 (user chosen) — SB fail hone par automatic <b>Firebase Storage</b> fallback. SB rows me <svg><use href=#i-close></use></svg> aaye to bhi upload chalega (FB se). FB rows green rakho: Firebase Console → Storage → <b>Get started</b> → <b>storage.rules</b> paste → <b>Publish</b>.</div>'
 +'<div class="fld" style="margin-top:10px"><button class="btn bg" style="width:100%" onclick="V.fixSql(\'guilds\')"><svg><use href=#i-copy></use></svg> Legacy: Supabase Project-3 Fix SQL Copy</button></div>'
 +'<div class="fld"><button class="btn bg" style="width:100%" onclick="V.fixSql(\'posts\')"><svg><use href=#i-copy></use></svg> Legacy: Supabase Project-2 Fix SQL Copy</button></div>'
 +'<div class="snote mut" style="margin-top:8px"><svg><use href=#i-close></use></svg> LEGACY Supabase rows me fail dikhe to koi problem NAHI — uploads Firebase se hain. Supabase fix SQL sirf tab chahiye jab FB fallback use karna ho.</div>';
 V.mOpen('<svg><use href=#i-chart></use></svg> Storage Check', h, '<button class="btn bp" onclick="V.mClose()">Theek hai</button>');
 },
 /* <svg><use href=#i-reel></use></svg>REEL: video file upload (Supabase Storage — raw file, image compress nahi)
 FIX: store param — 'guilds' = vexa-chat-guild project (reels wahan jate hain) */
 /* ═══ v7.2.0 (USER REQUEST): SUPABASE FIRST, FIREBASE FALLBACK ═══
 Reels/posts/avatars pehle SUPABASE storage se jayenge (user ka chosen flow) —
 SB fail ho (project paused/RLS/net) to automatic FIREBASE STORAGE fallback.
 Purane SB URLs ab bhi render hote hain. */
 fbReady:function(){
 try{
 return typeof firebase!=='undefined'&&!!firebase.storage
 &&firebase.auth()&&!!firebase.auth().currentUser;
 }catch(e){return false}
 },
 uploadFb:async function(blob,path,ctype,onProg){
 if(typeof firebase==='undefined'||!firebase.storage)throw new Error('Firebase Storage SDK load nahi hua (index.html me firebase-storage-compat.js check karo)');
 var task=firebase.storage().ref().child(path).put(blob,{contentType:ctype||(blob&&blob.type)||'application/octet-stream'});
 var snap=await new Promise(function(res,rej){
 task.on('state_changed',function(s){if(onProg)try{onProg(s.bytesTransferred/Math.max(1,s.totalBytes||1)*100)}catch(e){}},rej,res);
 });
 try{ return await snap.ref.getDownloadURL() }catch(e){
 var c=(e&&e.code)||'';
 if(c.indexOf('unauthorized')>-1)throw new Error('FB Storage RULES deploy nahi hue — storage.rules Firebase Console → Storage → Rules me paste karo');
 if(c.indexOf('bucket-not-found')>-1||c.indexOf('not found')>-1)throw new Error('FB Storage enabled nahi hai — Firebase Console → Storage → Get started (1 click)');
 throw new Error('FB Storage fail: '+(c||e.message));
 }
 },
 fbDelete:function(path){try{if(this.fbReady())firebase.storage().ref().child(path).delete().catch(function(){})}catch(e){}},
 uploadVideo:async function(file,path,ctype,store){
 /* v7.2.0: SUPABASE FIRST — fail par Firebase fallback */
 try{
 var st=(store&&VEXA_STORAGE[store])||null;
 var cli=V.sbFor(store), bkt=st?st.bucket:CFG.supabase.bucket;
 var r=await cli.storage.from(bkt).upload(path,file,{contentType:ctype||file.type||'video/mp4',upsert:true});
 if(r.error)throw r.error;
 var pub=cli.storage.from(bkt).getPublicUrl(path).data.publicUrl;
 if(!pub)throw new Error('public url fail');
 return pub;
 }catch(sbE){
 console.warn('supabase uploadVideo fail → firebase fallback:',(sbE&&sbE.message)||sbE);
 V.toast('warning','Supabase upload fail — Firebase Storage se jaa raha hai',4000);
 if(V.fbReady()){
 try{ return await V.uploadFb(file,path,ctype||file.type||'video/mp4') }catch(fbE){ console.warn('fb fallback bhi fail:',fbE.message) }
 }
 throw new Error('Video upload fail — Supabase aur Firebase dono ne reject kiya');
 }
 },
 uploadPhoto:async function(dataUrl,path,store){
 /* v7.2.0: SUPABASE FIRST (verify ke saath) — FB fallback — last resort chhota canvas */
 var st=(store&&VEXA_STORAGE[store])||null;
 var cli=V.sbFor(store), bkt=st?st.bucket:CFG.supabase.bucket;
 try{
 var r=await cli.storage.from(bkt).upload(path,V.d2b(dataUrl),{contentType:'image/jpeg',upsert:true});
 if(r.error)throw r.error;
 var pub=cli.storage.from(bkt).getPublicUrl(path).data.publicUrl;
 var ok=await new Promise(function(res){
 var i=new Image();i.onload=function(){res(true)};i.onerror=function(){res(false)};
 i.src=pub;setTimeout(function(){res(false)},5000);
 });
 if(ok)return pub;
 throw new Error('read fail');
 }catch(e1){
 console.warn('supabase uploadPhoto fail → firebase fallback:',(e1&&e1.message)||e1);
 try{
 if(V.fbReady()){
 var fb=await V.uploadFb(V.d2b(dataUrl),path,'image/jpeg');
 var okfb=await new Promise(function(res){
 var i=new Image();i.onload=function(){res(true)};i.onerror=function(){res(false)};
 i.src=fb;setTimeout(function(){res(false)},5000);
 });
 if(okfb)return fb;
 }
 }catch(fbE){ console.warn('fb fallback bhi fail:',fbE.message) }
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
 img.src=dataUrl;
 });
 return small;
 }catch(e2){ return '' }
 }
 },
 autoAvatar:async function(uid){
 try{
 /* v7.0.0: FB Storage URL probe (Supabase dead) */
 if(V.fbReady()){
 try{
 var furl=await firebase.storage().ref('profile/'+uid+'/avatar.jpg').getDownloadURL();
 var fok=await new Promise(function(res){
 var i=new Image();i.onload=function(){res(true)};i.onerror=function(){res(false)};
 i.src=furl;setTimeout(function(){res(false)},4000);
 });
 if(fok){
 await db.ref('users/'+uid+'/profilePhoto').set(furl);
 return furl;
 }
 }catch(fe){ /* FB me avatar nahi — supabase legacy probe */ }
 }
 var pub=sb.storage.from(CFG.supabase.bucket).getPublicUrl('profile/'+uid+'/avatar.jpg').data.publicUrl;
 var ok=await new Promise(function(res){
 var i=new Image();i.onload=function(){res(true)};i.onerror=function(){res(false)};
 i.src=pub;setTimeout(function(){res(false)},4000);
 });
 if(ok){
 await db.ref('users/'+uid+'/profilePhoto').set(pub);
 return pub;
 }
 }catch(e){console.warn('autoAvatar skip:',e.message)}
 return null;
 },
 sbPath:function(url){
 try{
 if(url.indexOf('data:')===0)return'';
 return decodeURIComponent(url.split('/object/public/'+CFG.supabase.bucket+'/')[1]||'');
 }catch(e){return''}
 },
 refreshMe:function(){
 var u=me||{};
 var set=function(el){
 if(!el)return;
 if(u.profilePhoto){
 if(u.profilePhoto.indexOf('data:')===0){el.style.backgroundImage='url('+u.profilePhoto+')'}
 else{el.style.backgroundImage="url('"+u.profilePhoto+"')"}
 el.textContent='';
 }else{el.style.backgroundImage='';el.textContent=(u.displayName||'?').charAt(0).toUpperCase()}
 };
 set(V.g('topAva'));
 /* ID-CARD FIX: photo/name change par rail card bhi turant sync */
 try{if(window.VexaUI5&&VexaUI5.fillIdCard)VexaUI5.fillIdCard()}catch(e){}
 },
 fadeSplash:function(){
 if(typeof Ver!=='undefined'&&Ver._locked)return;
 var doFade=function(){var s=V.g('splash');if(s)s.classList.add('fade')};
 if(window.ATP&&!ATP.loaderDone){ATP._fadeQ=true;return}
 doFade();
 },
 /* v5.8.2 BOOT FAILSAFE — loading screen KABHI infinite hang nahi karega:
 9s ke andar app/login na khula ho to splash par clear error + Retry/Continue dikhta hai */
 _bootWatchdog:function(){
 if(this._wdArmed)return;this._wdArmed=true;
 setTimeout(function(){
 try{
 var s=document.getElementById('splash');
 if(!s||s.classList.contains('fade'))return;
 if(typeof Ver!=='undefined'&&Ver._locked)return;
 var ab=document.getElementById('authBox'),app=document.getElementById('app');
 if(app&&app.classList.contains('act'))return;
 if(ab&&!ab.classList.contains('hidden'))return;
 if(document.getElementById('bootFail'))return;
 var h=document.createElement('div');
 h.id='bootFail';
 h.style.cssText='display:flex;flex-direction:column;align-items:center;gap:12px;padding:20px;text-align:center;max-width:400px';
 h.innerHTML=
 '<div style="font-size:clamp(1.6rem,7vw,2.4rem);font-weight:800;color:#ffd166"><svg><use href=#i-warn></use></svg> Load nahi ho raha</div>'
 +'<div style="font-size:14px;color:var(--tx2);max-width:340px">Network slow hai ya Firebase connect nahi hua. Internet check karke Retry karo — ya Continue dabao, login screen khul jayegi.</div>'
 +'<button type="button" class="btn bp blg" style="min-width:220px" onclick="location.reload()"><svg><use href=#i-globe></use></svg> Retry (Reload)</button>'
 +'<button type="button" class="btn bg bsm" onclick="V.bootContinue()"><svg><use href=#i-key></use></svg> Continue</button>';
 s.appendChild(h);
 }catch(e){}
 },9000);
 },
 bootContinue:function(){
 try{
 var s=document.getElementById('splash');if(s)s.classList.add('fade');
 try{V.showAuth('sLogin')}catch(e){}
 var ab=document.getElementById('authBox');if(ab)ab.classList.remove('hidden');
 }catch(e){}
 },
 reloadApp:function(){
 try{
 if('caches' in window){caches.keys().then(function(ks){ks.forEach(function(k){caches.delete(k)})}).catch(function(){})}
 }catch(e){}
 try{sessionStorage.removeItem('vexaSid')}catch(e){}
 location.reload(true);
 },
 vaultSet:function(uid,data){
 try{db.ref('recoveryPrivate/'+uid).update(data).catch(function(){})}catch(e){}
 },
 requireAuth:function(cb){
 this._authCB=cb;
 /* v5.8.4: version-check aur auth PARALLEL — pehle version GET ka wait nahi (boot speed) */
 try{Ver.check()}catch(e){}
 this._authStart();
 },
 _authStart:function(){
 if(this._authReg)return;
 this._authReg=true;
 this._authReal(this._authCB);
 },
 _authReal:function(cb){
 /* v5.8.2 BOOT GUARD: firebase script blocked/fail → auth undefined → pehle ReferenceError → splash hamesha atka rahta tha */
 if(typeof auth==='undefined'||!auth){
 try{V.fadeSplash()}catch(e){}
 try{V.showAuth('sLogin')}catch(e){}
 var _ab=V.g('authBox');if(_ab)_ab.classList.remove('hidden');
 try{V.toast('error','<svg><use href=#i-warn></use></svg> Connection issue — login nahi hoga. Net check karke reload karo',6000)}catch(e){}
 return;
 }
 auth.onAuthStateChanged(async function(u){
 V.fadeSplash();
 try{
 if(!u){
 V.showAuth('sLogin');
 /* <svg><use href=#i-star></use></svg>V5: login.html se ?auth= deep-links — Recovery Console / Help Center seedha khule */
 try{
 var _aq=(location.search.match(/[?&]auth=(recovery|help)/)||[])[1];
 if(_aq==='recovery')V.showAuth('sRec');
 else if(_aq==='help')V.showAuth('sHelp');
 }catch(e){}
 V.g('authBox').classList.remove('hidden');
 V.g('app').classList.remove('act');
 return;
 }
 /* v5.8.4 INSTANT-CONNECT: login ke baad cached profile se app TURANT paint hota hai —
 db roundtrips (profile+secData+banned) background me chalte hain, app ka wait nahi */
 var _mc=null;try{_mc=JSON.parse(localStorage.getItem('vexaMeCache')||'null')}catch(e){}
 if(_mc&&_mc.uid===u.uid&&_mc.me&&!V.uid){
 me=_mc.me;V.uid=u.uid;
 try{V.g('authBox').classList.add('hidden')}catch(e){}
 try{V.g('app').classList.add('act')}catch(e){}
 try{V.refreshMe()}catch(e){}
 try{ATP.vipApply(me)}catch(e){}
 }
 try{
 var s=await db.ref('users/'+u.uid).get();
 me=s.exists()?s.val():{displayName:'User',username:'user'+u.uid.slice(0,6),email:u.email,role:'user'};
 try{localStorage.setItem('vexaMeCache',JSON.stringify({uid:u.uid,me:me,t:Date.now()}))}catch(e){}
 /* v5.8.6 CHAT PREFETCH ("API"): login hote hi chats background me load — index aur chat page
 dono ke cache ready = chat kholte hi SAARE chats already load (loading wait zero) */
 setTimeout(function(){try{if(window.ChatUI&&document.getElementById('chatL'))ChatUI.load()}catch(e){}},500);
 /* v5.9.0 MERGE DEEP-LINK: chat.html redirect params — chat/calls view + to= direct chat */
 try{
 var _q=new URLSearchParams(location.search);
 if(_q.get('view')==='chat'){V.go(_q.get('v')==='calls'?'calls':'chat')}
 var _to=_q.get('to');
 if(_to){setTimeout(function(){try{V.toChat(_to)}catch(e){}},800)}
 }catch(e){}
 }catch(e){console.warn('profile load fail:',e);me={displayName:'User',username:'user'+u.uid.slice(0,6),email:u.email,role:'user'}}
 /* <svg><use href=#i-lock></use></svg>v3.1: email/dob ab secData/{uid}/account me (self-only) — me me merge */
 try{
 var acc=(await db.ref('secData/'+u.uid+'/account').get()).val();
 if(acc&&acc.email)me.email=acc.email;
 if(acc&&acc.dob)me.dob=acc.dob;
 if(acc&&acc.emailVerified!==undefined)me.emailVerified=acc.emailVerified;
 if(!acc&&(me.email||me.dob)){
 try{await db.ref('secData/'+u.uid+'/account').set({email:me.email||u.email||'',dob:me.dob||'',emailVerified:!!u.emailVerified})}catch(e){}
 }
 if(!me.email)me.email=u.email||'';
 }catch(e){if(!me.email)me.email=u.email||''}
 /* ID-CARD FIX: profile load hote hi desktop rail ka VEXA ID card bhar do —
 pehle sirf boot-time 30s poll tha, late login par card khali "—" rehta tha */
 try{if(window.VexaUI5&&VexaUI5.fillIdCard)VexaUI5.fillIdCard()}catch(e){}
 try{if(window.VexaUI5&&VexaUI5._fillGreetName)VexaUI5._fillGreetName()}catch(e){}
 /* <svg><use href=#i-link></use></svg>v5.2.3 DEEP-LINK: URL me ?p=@username/uid:xxx ho to wo profile khula-do */
 try{if(typeof Profile!=='undefined'&&Profile.deepLink)Profile.deepLink()}catch(e){}
 /* <svg><use href=#i-lock></use></svg>v3.1: purana data naye private nodes me migrate (one-time) */
 try{V.migratePrivateNodes(u.uid)}catch(e){console.warn('migrate fail',e)}
 /* v4.2: pubUsers mirror — search/profile ke liye public data sync */
 try{V.syncPub()}catch(e){}
 try{
 var bn=(await db.ref('users/'+u.uid+'/banned').get());
 if(bn.exists()&&bn.val()===true){
 await auth.signOut();
 V.showAuth('sLogin');
 V.g('authBox').classList.remove('hidden');
 var le=V.g('loginErr');
 if(le){le.innerHTML='<svg><use href=#i-ban></use></svg> Account banned.';le.classList.add('show')}
 return;
 }
 }catch(e){}
 /* FIX: autoAvatar AB BACKGROUND me — login pe 6s block NAHI */
 if(!me.profilePhoto){
 Promise.race([
 V.autoAvatar(u.uid).catch(function(){return null}),
 new Promise(function(res){setTimeout(function(){res(null)},6000)})
 ]).then(function(auto){
 if(auto&&me){
 me.profilePhoto=auto;
 V.refreshMe();
 if(V.uid===u.uid&&document.getElementById('pAvaRing')){
 var ring=document.getElementById('pAvaRing');
 if(ring)ring.innerHTML=(auto.indexOf('data:')===0)
 ?'<img class="ava xl" src="'+auto+'">'
 :'<div class="ava xl" style="background-image:url(\''+V.esc(auto)+'\')"></div>';
 }
 }
 });
 }
 V.uid=u.uid;
 V.g('authBox').classList.add('hidden');
 V.g('app').classList.add('act');
 V.refreshMe();
 try{ATP.vipApply(me)}catch(e){}
 try{ImgThemes.onVipKnown(!!(me.vip||me.verified||me.role==='owner'||me.role==='admin'))}catch(e){}
 try{ImgThemes.restore()}catch(e){}
 var tt=V.g('topTitle');if(tt)tt.textContent=me.displayName||'ATP × VEXA';
 try{Presence.start()}catch(e){}
 try{Badges.start()}catch(e){}
 try{watchIncoming()}catch(e){}
 try{Notif.pload()}catch(e){}
 try{VexaLock.boot()}catch(e){}
 var sid='s_'+Math.random().toString(36).slice(2,9);
 try{sessionStorage.setItem('vexaSid',sid)}catch(e){}
 try{db.ref('devData/'+V.uid+'/sessions/'+sid).set({device:V.dev(),lastActive:Date.now()})}catch(e){}
 try{db.ref('users/'+V.uid).update({appVer:Ver.get(),appVerAt:Date.now()})}catch(ave){}
 if(cb){
 try{cb(u)}catch(e){console.error('cb error:',e)}
 }
 }catch(err){
 console.error('requireAuth error:',err);
 V.showAuth('sLogin');
 V.g('authBox').classList.remove('hidden');
 var tx=V.g('splashTx');
 if(tx){tx.dataset.err='1';tx.innerHTML='<svg><use href=#i-warn></use></svg> Warning: '+err.message+' — app still usable';tx.style.color='#ff9b6b'}
 }
 });
 }
};
document.addEventListener('click',function(e){var m=V.g('modal');if(m&&m.classList.contains('open')&&e.target===m)V.mClose()});
window.addEventListener('online',function(){var e=V.g('offBan');if(e)e.classList.add('hidden')});
window.addEventListener('offline',function(){var e=V.g('offBan');if(e)e.classList.remove('hidden')});

/* ================= THEMES (204) ================= */
function hexA(h,a){var n=parseInt(h.slice(1),16);return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')'}
function lighten(h){var n=parseInt(h.slice(1),16);function f(x){return Math.min(255,Math.round(x*1.22))}return 'rgb('+f(n>>16&255)+','+f(n>>8&255)+','+f(n&255)+')'}
const Themes={
 bases:[['Midnight','#7c5cff','#090b10','#0e1118','#141923','#f5f7fc','#929bac'],['Ocean Blue','#2e86de','#0a0f1a','#101828','#182236','#eef4fb','#8fa8c4'],['Sunset','#e67e22','#160d08','#221610','#2e1e16','#fdf1e7','#c9a188'],['Forest','#27ae60','#081209','#101c11','#182a19','#e9f6ec','#8bb494'],['Neon Pink','#fd2f92','#12060c','#1d0a14','#290f1c','#fdeef5','#c88aab'],['Cyber','#00ffd0','#03110e','#062019','#092e24','#e2fff9','#7ac0b2'],['Blood Red','#e74c3c','#140707','#1f0c0b','#2b1210','#fdeeec','#c4908a'],['Royal Purple','#9b59b6','#0f0812','#180d1e','#22132a','#f6ecfa','#b48cc2'],['Golden','#d4a017','#12100a','#1d1a10','#282417','#faf5e6','#c2b48c'],['Ice','#74b9ff','#0a0e14','#101722','#182031','#eef4fb','#8ba3bd'],['Mint','#1abc9c','#071210','#0d1f1c','#132c28','#e7f6f2','#85b3a8'],['Coral','#ff7f50','#140b08','#20120d','#2c1a13','#fdefe9','#c99a87'],['Lavender','#a29bfe','#0c0b14','#131221','#1b1930','#f1f0fc','#a3a0c4'],['Emerald','#2ecc71','#061109','#0c1d10','#122c18','#e8f8ee','#8abb9c'],['Steel','#95a5a6','#0d0f10','#161a1b','#1f2526','#f0f3f3','#97a5a6'],['Cherry','#ff4757','#120708','#1d0b0d','#291013','#fdeef0','#c98d94'],['Amber','#f39c12','#120e07','#1d160b','#291f0f','#faf3e6','#c4ad8c'],['Teal','#16a085','#06110f','#0c1d1a','#122c28','#e6f6f3','#83b3ab'],['Rose','#e84393','#130810','#1e0c19','#2a1122','#fceef5','#c28bab'],['Indigo','#5352ed','#0a0a14','#101020','#171730','#eef0fc','#9a9cc4'],['Lime','#a4b41b','#0e1005','#161c08','#1f280b','#f5fae4','#b4bd85'],['Sky','#00a8ff','#050e14','#091824','#0d2334','#e6f4fc','#84aec4'],['Tomato','#ff6348','#140806','#20100c','#2c1710','#fdeeea','#c99387'],['Amethyst','#8e44ad','#0e0812','#160d1e','#20132a','#f3ecf8','#ac8cc2'],['Sapphire','#1e5fd4','#060b14','#0c1420','#111d30','#e8f0fb','#8699bd'],['Jade','#00b894','#051210','#0a1e1a','#0f2c26','#e4f6f2','#7fb3a8'],['Magma','#ff3838','#130505','#1f0909','#2b0d0d','#fdeaea','#c48a8a'],['Plum','#a55eea','#0f0a14','#170f20','#20162c','#f4edfa','#b493c6'],['Turquoise','#1dd1a1','#06110e','#0c1e1a','#122c26','#e5f6f2','#84b3a8'],['Bronze','#cd7f32','#120d08','#1d150e','#291d14','#f9f2e9','#c4a487'],['Aqua','#00d4ff','#04121a','#082030','#0c2c40','#e6f9ff','#7fb6c9'],['Rose Gold','#b76e79','#150a0c','#221014','#301719','#faeef0','#c4969d'],['Copper','#b87333','#140d07','#1f140c','#2b1b11','#f8efe6','#c4a287'],['Space Gray','#8e9aaf','#0b0d10','#12151a','#191e26','#eef1f5','#9aa4b5']],
 variants:['Dark','Light','AMOLED','Neon','Glass','Soft'],
 list:function(){var out=[];for(var i=0;i<this.bases.length;i++){for(var j=0;j<this.variants.length;j++){out.push({id:'t'+i+'_'+j,name:this.bases[i][0]+' '+this.variants[j],ac:this.bases[i][1],i:i,j:j})}}return out},
 apply:function(id){
 try{
 var t=null,lst=this.list();
 for(var k=0;k<lst.length;k++){if(lst[k].id===id){t=lst[k];break}}
 if(!t)t=lst[0];
 var b=this.bases[t.i],j=t.j;
 var light=(j===1),amoled=(j===2);
 var R=document.documentElement.style;
 R.setProperty('--ac',b[1]);R.setProperty('--ac2',b[1]);
 R.setProperty('--bg1',light?'#f4f5fa':amoled?'#000000':b[2]);
 R.setProperty('--bg2',light?'#ffffff':amoled?'#070707':b[3]);
 R.setProperty('--bg3',light?'#eef0f5':amoled?'#101010':b[4]);
 R.setProperty('--bg4',light?'#e3e6ee':amoled?'#1a1a1a':lighten(b[4]));
 R.setProperty('--tx',light?'#17171f':b[5]);
 R.setProperty('--tx2',light?'#55556a':b[6]);
 R.setProperty('--tx3',light?'#8a8aa0':'#626d7e');
 R.setProperty('--bd',light?'rgba(0,0,0,.09)':'rgba(255,255,255,.08)');
 R.setProperty('--bds',light?'rgba(0,0,0,.16)':'rgba(255,255,255,.14)');
 R.setProperty('--hov',light?'rgba(0,0,0,.04)':'rgba(255,255,255,.05)');
 R.setProperty('--act',light?'rgba(0,0,0,.08)':'rgba(255,255,255,.09)');
 R.setProperty('--gl',light?'rgba(255,255,255,.9)':amoled?'rgba(0,0,0,.85)':'rgba(14,14,20,.88)');
 R.setProperty('--acs',hexA(b[1],light?0.12:0.16));
 /* v5.10.1: default accent (P1) par 5-colour brand gradient; baaki themes apna gradient */
 R.setProperty('--gr',b[1]==='#7c5cff'?'linear-gradient(135deg,var(--p1),var(--p2) 55%,var(--p3))':'linear-gradient(135deg,'+b[1]+','+hexA(b[1],0.75)+')');
 try{localStorage.setItem('vexaTheme',id)}catch(e){}
 if(me&&V.uid){try{db.ref('users/'+V.uid+'/settings/theme').set(id)}catch(e){}}
 }catch(e){console.warn('theme fail',e)}
 },
 open:function(){
 var cur='t0_0';try{cur=localStorage.getItem('vexaTheme')||'t0_0'}catch(e){}
 var h='<div class="thgrid">';
 this.list().forEach(function(t){
 var bg=(t.j===1)?'#f4f5fa':(t.j===2)?'#000':Themes.bases[t.i][2];
 h+='<div class="thc'+(t.id===cur?' sel':'')+'" onclick="Themes.pick(\''+t.id+'\')"><div class="thp" style="background:'+bg+'"><div class="tb" style="background:'+t.ac+'"></div><div class="td" style="background:'+t.ac+'"></div></div><div class="tcn">'+t.name+'</div></div>';
 });
 h+='</div>';
 V.mOpen('<svg><use href=#i-themes></use></svg> Themes — 204 styles',h);
 },
 pick:function(id){
 this.apply(id);this.open();V.toast('success','Theme applied');
 },
 init:function(){var id='t0_0';try{id=localStorage.getItem('vexaTheme')||'t0_0'}catch(e){}this.apply(id)}
};

/* ================= FONTS ================= */
/* ═══ FONTS v2 — 3 ALAG font slots (user spec):
 <svg><use href=#i-monitor></use></svg> Main UI ka font alag · <svg><use href=#i-chat></use></svg> Chat/Text ka alag · <svg><use href=#i-user></use></svg> Profile ka alag ═══ */
const Fonts={
 SLOTS:{
 ui :{k:'vexaFontUi', lbl:'Main UI', icon:'<svg><use href=#i-monitor></use></svg>',desc:'Pura app — buttons, settings, feed'},
 chat:{k:'vexaFontChat',lbl:'Chat & Text',icon:'<svg><use href=#i-chat></use></svg>',desc:'Messages, comments, captions'},
 prof:{k:'vexaFontProf',lbl:'Profile', icon:'<svg><use href=#i-user></use></svg>',desc:'Profile name, bio, hero card'}
 },
 _slot:'ui',
 featured:[
 {name:'Pacifico',tag:'Surf Script',desc:'A fun, bold brush script inspired by 1950s surf culture'},
 {name:'Cedarville Cursive',tag:'Handwriting',desc:'A simple, neat script modeled after everyday handwriting'},
 {name:'Bukhari Script',tag:'Logo Style',desc:'A thick, bold monoline script great for logos'},
 {name:'Dancing Script',tag:'Cursive',desc:'A lively, informal cursive with bouncing letters'},
 {name:'Great Vibes',tag:'Elegant',desc:'A flowing, elegant formal script with refined strokes'},
 {name:'Caveat',tag:'Casual Note',desc:'Quick, friendly handwriting feel — chat ke liye best'}
 ],
 list:['Inter','Roboto','Open Sans','Lato','Poppins','Montserrat','Oswald','Raleway','Nunito','Work Sans','Rubik','Manrope','DM Sans','Plus Jakarta Sans','Outfit','Urbanist','Sora','Space Grotesk','Figtree','Lexend','Be Vietnam Pro','Archivo','Archivo Black','Barlow','Fira Sans','Source Sans 3','PT Sans','PT Serif','Ubuntu','Cabin','Titillium Web','Exo 2','Jost','Quicksand','Comfortaa','Josefin Sans','Dosis','Mukta','Hind','Heebo','Overpass','Chivo','Bitter','Roboto Slab','Roboto Mono','Zilla Slab','Arvo','Rokkitt','Playfair Display','Merriweather','Lora','Crimson Text','Libre Baskerville','EB Garamond','Cormorant','Spectral','Vollkorn','Alegreya','Source Serif 4','Noto Serif','Noto Sans','Bodoni Moda','DM Serif Display','Marcellus','Cinzel','Prata','Domine','Bree Serif','Kreon','Alfa Slab One','Ultra','Abril Fatface','Lobster','Pacifico','Dancing Script','Great Vibes','Cedarville Cursive','Bukhari Script','Satisfy','Courgette','Sacramento','Yellowtail','Kaushan Script','Cookie','Allura','Parisienne','Tangerine','Berkshire Swash','Leckerli One','Yesteryear','Grand Hotel','Italianno','Homemade Apple','Caveat','Shadows Into Light','Indie Flower','Patrick Hand','Handlee','Gochi Hand','Rock Salt','Architects Daughter','Coming Soon','Permanent Marker','Amatic SC','Bangers','Luckiest Guy','Comic Neue','Titan One','Shrikhand','Modak','Bungee','Rubik Glitch','Silkscreen','Pixelify Sans','Press Start 2P','VT323','Russo One','Black Ops One','Sigmar One','Staatliches','Anton','Days One','Oxanium','Chakra Petch','Rajdhani','Teko','Kanit','IBM Plex Sans','IBM Plex Mono','JetBrains Mono','Source Code Pro','Space Mono','Fira Code','Poiret One','Syncopate','Michroma','Zen Dots','Bubblegum Sans','DynaPuff','Concert One','Chewy','Baloo 2','Fredoka','Righteous','Lilita One','Paytone One','Gluten','Caprasimo','Nabla','Unbounded','Ma Shan Zheng','Zcool KuaiLe','Catamaran','Young Serif','Readex Pro','Cairo','Amiri','Changa','Lalezar','Mada','Sono','K2D','Mali','Pridi','Athiti','Pattaya','Sriracha','Mr Dafoe','Rochester','Water Brush','Whisper','Kalam','Lemon','Londrina Solid','Love Ya Like A Sister','Luxurious Script','Moon Dance','Nanum Brush Script','Nerko One','Oleo Script','Pirata One','Rowdies','Rye','Salsa','Sansita','Sarina','Schoolbell','Shantell Sans','Signika','Six Caps','Smooch','Special Elite','Style Script','Suez One','Syne','Tilt Neon','Train One','Trirong','Vampiro One','Varela Round','Vibur','Vina Sans','Wellfleet','Wendy One','Yaldevi','Yeon Sung','Yrsa'],
 loaded:{},
 loadCss:function(f){
 if(this.loaded[f])return;
 var l=document.createElement('link');
 l.rel='stylesheet';
 l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(f).replace(/%20/g,'+')+':wght@400;600&display=swap';
 document.head.appendChild(l);
 this.loaded[f]=true;
 },
 get:function(slot){
 var S=this.SLOTS[slot||'ui'];
 try{var f=localStorage.getItem(S.k);if(f)return f}catch(e){}
 if(me&&me.settings&&me.settings['font_'+(slot||'ui')])return me.settings['font_'+(slot||'ui')];
 return (slot==='prof')?'Great Vibes':'Inter';
 },
 apply:function(f,slot){
 slot=slot||'ui';
 try{
 this.loadCss(f);
 var R=document.documentElement.style;
 if(slot==='ui'){
 R.setProperty('--fb',"'"+f+"',sans-serif");
 R.setProperty('--fc',"'"+f+"',sans-serif");
 document.body.style.fontFamily="'"+f+"',sans-serif";
 }else if(slot==='chat'){
 R.setProperty('--fchat',"'"+f+"',sans-serif");
 }else{
 R.setProperty('--fprof',"'"+f+"',sans-serif");
 }
 try{localStorage.setItem(this.SLOTS[slot].k,f)}catch(e){}
 if(me&&V.uid){try{var up={};up['settings/font_'+slot]=f;db.ref('users/'+V.uid).update(up)}catch(e){}}
 }catch(e){}
 },
 open:function(slot){
 slot=slot||'ui';this._slot=slot;
 var cur=this.get(slot);
 var tabs=['ui','chat','prof'].map(function(s){
 return '<div class="ftab'+(s===slot?' sel':'')+'" onclick="Fonts.open(\''+s+'\')">'+Fonts.SLOTS[s].icon+' '+Fonts.SLOTS[s].lbl+'</div>';
 }).join('');
 var h='<div class="ftabs">'+tabs+'</div>'
 +'<div class="snote mb8">'+this.SLOTS[slot].icon+' <b>'+this.SLOTS[slot].lbl+'</b> — '+this.SLOTS[slot].desc+'</div>'
 +'<div class="stit" style="margin-top:0"> Popular Cursive Fonts</div><div class="fgrid">';
 this.featured.forEach(function(f){
 h+='<div class="fcard'+(f.name===cur?' sel':'')+'" data-f="'+f.name+'" onclick="Fonts.pick(\''+f.name+'\',\''+slot+'\')">'
 +'<div class="fs" style="font-family:\''+f.name+'\'">'+f.name+'</div>'
 +'<div class="fn hl">'+f.tag+'</div>'
 +'<div class="fn" style="white-space:normal;line-height:1.3">'+f.desc+'</div></div>';
 });
 h+='</div><div class="stit"> All Fonts — '+this.SLOTS[slot].lbl+'</div>'
 +'<input class="inp mb8" placeholder="Search fonts..." oninput="Fonts.filter(this.value)"><div class="fgrid" id="fgrid">';
 this.list.forEach(function(f){
 h+='<div class="fcard'+(f===cur?' sel':'')+'" data-f="'+f+'" onclick="Fonts.pick(\''+f+'\',\''+slot+'\')"><div class="fs" style="font-family:\''+f+'\'">'+f+'</div><div class="fn">'+f+'</div></div>';
 });
 h+='</div>';
 V.mOpen(' '+this.SLOTS[slot].lbl+' Font',h);
 var i;
 for(i=0;i<this.featured.length;i++)this.loadCss(this.featured[i].name);
 for(i=0;i<48&&i<this.list.length;i++)this.loadCss(this.list[i]);
 },
 filter:function(q){
 q=(q||'').toLowerCase();
 var cs=document.querySelectorAll('#fgrid .fcard');
 for(var i=0;i<cs.length;i++)cs[i].style.display=cs[i].dataset.f.toLowerCase().indexOf(q)>-1?'':'none';
 },
 pick:function(f,slot){
 slot=slot||this._slot||'ui';
 this.apply(f,slot);
 V.mClose();V.toast('success',' '+this.SLOTS[slot].lbl+' font: '+f);
 },
 init:function(){
 this.apply(this.get('ui'),'ui');
 this.apply(this.get('chat'),'chat');
 this.apply(this.get('prof'),'prof');
 }
};

/* ================= PRESENCE / BADGES ================= */
const Presence={
 start:function(){
 var r=db.ref('presence/'+V.uid);
 r.onDisconnect().set({online:false,lastSeen:firebase.database.ServerValue.TIMESTAMP});
 r.set({online:true,lastSeen:firebase.database.ServerValue.TIMESTAMP});
 setInterval(function(){if(auth.currentUser)db.ref('presence/'+V.uid+'/lastSeen').set(firebase.database.ServerValue.TIMESTAMP)},60000);
 },
 canSee:async function(targetUid){
 try{
 var s=await db.ref('users/'+targetUid+'/privacy/onlineVis').get();
 var v=s.exists()?s.val():'everyone';
 if(v==='everyone')return true;
 if(v==='nobody')return false;
 if(v==='followers')return (await db.ref('users/'+targetUid+'/followers/'+V.uid).get()).exists();
 if(v==='following')return (await db.ref('users/'+targetUid+'/following/'+V.uid).get()).exists();
 return true;
 }catch(e){return true}
 }
};
const Badges={
 _on:false,_pc:0,_pn:-1, /* FIX: re-login pe listener stack NAHI · SOUND: prev counts */
 start:function(){
 if(this._on)return;
 this._on=true;
 /* <svg><use href=#i-lock></use></svg>v3.1: chats node-wide query REMOVE — apni chatIdx se unread count */
 db.ref('chatIdx/'+V.uid+'/chats').on('value',function(s){
 var ids=[];s.forEach(function(c){ids.push(c.key)});
 Promise.all(ids.map(function(id){return db.ref('chats/'+id+'/unread/'+V.uid).get().catch(function(){return null})}))
 .then(function(rs){
 var u=0;
 rs.forEach(function(r){if(r&&r.exists()&&typeof r.val()==='number')u+=r.val()});
 var e=V.g('bChatM');if(e){e.textContent=u;e.classList.toggle('hidden',!u)}
 /* SOUND-FIX: naya message aaya → user ka chosen notification sound */
 try{if(Badges._pc>=0&&u>Badges._pc)SFX.notify();Badges._pc=u}catch(e){}
 });
 },function(){});
 db.ref('notifs/'+V.uid+'/notifications').orderByChild('read').equalTo(false).limitToLast(99).on('value',function(s){
 /* <svg><use href=#i-notif></use></svg>v4.4: badge sirf ENABLED types ginata hai (notification settings) */
 var n=0;if(s.exists())s.forEach(function(c){if(Notif.on((c.val()||{}).type))n++});
 var e=V.g('bNotifTop');if(e){e.textContent=n;e.classList.toggle('hidden',!n)}
 /* SOUND-FIX: nayi notification → chosen sound (pehli load pe nahi) */
 try{if(Badges._pn>=0&&n>Badges._pn)SFX.notify();Badges._pn=n}catch(e){}
 },function(){});
 /* APP v4.4.1: site ki nayi notifications → ANDROID system notification
 (VexaBridge APK ka addJavascriptInterface hai). Notif.on(type) = user ke
 notification settings respect — OFF type Android me bhi nahi jayega. */
 /* v7.0.0 ONE-TIME SEEN: chat abhi khula ho to message-notification TURANT
 read mark — badge/sound/system-notification dono side se band */
 db.ref('notifs/'+V.uid+'/notifications').limitToLast(10).on('child_added',function(s){
 var v=s.val()||{};
 if(v.type!=='message')return;
 if(!(typeof Notif==='object'&&Notif.chatOpenWith&&Notif.chatOpenWith(v.from,v.gid)))return;
 try{db.ref('notifs/'+V.uid+'/notifications/'+s.key+'/read').set(true)}catch(e){}
 },function(){});
 if(window.VexaBridge&&typeof VexaBridge.notify==='function'){
 db.ref('notifs/'+V.uid+'/notifications').limitToLast(1).on('child_added',function(s){
 var v=s.val()||{};
 if(v.read)return; /* sirf unread */
 /* v7.0.0: jis chat ka notification wo ABHI khula hai → Android system
 notification skip (one-time seen — chat dekh li to phir notify nahi) */
 if(v.type==='message'&&Notif.chatOpenWith(v.from,v.gid))return;
 if(Date.now()-(v.at||0)>120000)return; /* purana backlog skip */
 if(typeof Notif==='object'&&Notif.on&&!Notif.on(v.type))return; /* settings OFF */
 try{ VexaBridge.notify(String(v.title||'VEXA-Chat'),String(v.body||''),String(v.type||'')) }catch(e){}
 },function(){});
 }
 /* DRIVE-FIX (POPUP LOOP BAND): silent re-connect popup har tap par
 khulta tha — user ko baar-baar Google popup dikhta tha. Ab NO auto
 popup: token expire ho to Settings/Vault me "Reconnect" button aayega,
 ek click = full-page redirect flow (Chrome → account select → Allow →
 wapas VEXA). */
 }
};

/* ================= PRIVACY ================= */
const Privacy={
 settings:{},
 load:async function(){
 try{var s=await db.ref('users/'+V.uid+'/privacy').get();this.settings=s.exists()?s.val():{}}
 catch(e){this.settings={}}
 },
 check:async function(action,targetUid){
 try{
 var b1=await db.ref('users/'+targetUid+'/blocks/'+V.uid).get();
 if(b1.exists())return{ok:false,msg:'You are blocked by this user.'};
 var b2=await db.ref('users/'+V.uid+'/blocks/'+targetUid).get();
 if(b2.exists())return{ok:false,msg:'You blocked this user.'};
 var r=await db.ref('users/'+targetUid+'/restrictions/'+V.uid+'/'+action).get();
 if(r.exists()&&r.val()===false)return{ok:false,msg:'This user has restricted this action.'};
 var map={message:'msgReq',voiceCall:'voiceCalls',videoCall:'videoCalls',follow:'msgReq',postInteraction:'postVis',comments:'comments'};
 var p=await db.ref('users/'+targetUid+'/privacy/'+(map[action]||'x')).get();
 var v=p.exists()?p.val():'everyone';
 if(v==='everyone')return{ok:true};
 if(v==='nobody')return{ok:false,msg:'User has disabled this.'};
 if(v==='followers')return{ok:(await db.ref('users/'+targetUid+'/followers/'+V.uid).get()).exists(),msg:'Only followers.'};
 if(v==='following')return{ok:(await db.ref('users/'+targetUid+'/following/'+V.uid).get()).exists(),msg:'Only following.'};
 return{ok:true};
 }catch(e){return{ok:true}}
 },
 canViewPost:async function(p){
 if(!p)return false;
 if(p.userId===V.uid)return true;
 if(p.privacy==='onlyme')return false;
 try{
 if((await db.ref('users/'+p.userId+'/blocks/'+V.uid).get()).exists())return false;
 if(p.privacy==='followers')return (await db.ref('users/'+p.userId+'/followers/'+V.uid).get()).exists();
 }catch(e){}
 return true;
 },
 seg:function(el){el.parentElement.querySelectorAll('.sgi').forEach(function(x){x.classList.remove('sel')});el.classList.add('sel')},
 tgl:function(k,v){try{db.ref('users/'+V.uid+'/privacy/'+k).set(v)}catch(e){}this.settings[k]=v},
 opt:function(k,label,cur){
 var opts=['everyone','followers','following','nobody'];
 var lbl={everyone:'<svg><use href=#i-globe></use></svg> Everyone',followers:'<svg><use href=#i-users></use></svg> Followers',following:'<svg><use href=#i-arrowr></use></svg> Following',nobody:'<svg><use href=#i-ban></use></svg> Nobody'};
 var h='<div class="fld"><label class="flbl">'+label+'</label><div class="seg" data-pk="'+k+'">';
 for(var i=0;i<opts.length;i++){var o=opts[i];h+='<div class="sgi'+(cur===o?' sel':'')+'" data-v="'+o+'" onclick="Privacy.seg(this)">'+lbl[o]+'</div>'}
 return h+'</div></div>';
 },
 open:async function(){
 await this.load();
 var s=this.settings;
 var h=this.opt('onlineVis','Online Visibility',s.onlineVis||'everyone')
 +this.opt('lastSeenVis','Last Seen',s.lastSeenVis||'everyone')
 +this.opt('msgReq','Message Requests',s.msgReq||'everyone')
 +this.opt('voiceCalls','Voice Calls',s.voiceCalls||'everyone')
 +this.opt('videoCalls','Video Calls',s.videoCalls||'everyone')
 +'<div class="fld"><label class="flbl">Toggles</label>'
 +'<div class="prow2"><div class="pl"> Read Receipts</div><label class="sw"><input type="checkbox" '+(s.readReceipts!==false?'checked':'')+' onchange="Privacy.tgl(\'readReceipts\',this.checked)"><span class="trk"></span></label></div>'
 +'<div class="prow2 mt8"><div class="pl">⌨ Typing Indicator</div><label class="sw"><input type="checkbox" '+(s.typingInd!==false?'checked':'')+' onchange="Privacy.tgl(\'typingInd\',this.checked)"><span class="trk"></span></label></div>'
 +'<div class="prow2 mt8"><div class="pl"><svg><use href=#i-lock></use></svg> Profile Lock</div><label class="sw"><input type="checkbox" '+(s.profileLock?'checked':'')+' onchange="Privacy.tgl(\'profileLock\',this.checked)"><span class="trk"></span></label></div>'
 +'</div>';
 V.mOpen('<svg><use href=#i-lock></use></svg> Privacy Center',h,'<button class="btn bp" onclick="Privacy.save()">Save</button>');
 },
 save:function(){
 document.querySelectorAll('#mBody [data-pk]').forEach(function(d){
 var sel=d.querySelector('.sgi.sel');
 if(sel){try{db.ref('users/'+V.uid+'/privacy/'+d.dataset.pk).set(sel.dataset.v)}catch(e){}}
 });
 V.mClose();V.toast('success','Privacy saved');
 },
 /* PERF: parallel user fetch */
 restrictedOpen:async function(){
 try{
 var s=await db.ref('users/'+V.uid+'/restrictions').get();
 if(!s.exists()){V.mOpen(' Restricted Users','<div class="empo"><div class="ei"><svg><use href=#i-users></use></svg></div><div class="et">🚫 No restricted users</div></div>');return}
 var keys=Object.keys(s.val());
 var us=await Promise.all(keys.map(function(k){return V.pubUser(k)}));
 var h=keys.map(function(k,i){
 var u=us[i]||{displayName:k};
 return '<div class="urow">'+V.ava(u,'sm')+'<div class="uinf"><div class="unm">'+V.esc(u.displayName)+'</div></div><button class="btn bg bsm" onclick="Privacy.editRestr(\''+k+'\')"><svg><use href=#i-edit></use></svg> Edit</button></div>';
 }).join('');
 V.mOpen(' Restricted Users',h);
 }catch(e){V.mOpen(' Restricted Users','<div class="empo"><div class="ei"><svg><use href=#i-users></use></svg></div><div class="et">🚫 No restricted users</div></div>')}
 },
 editRestr:async function(uid){
 var u=(await V.pubUser(uid))||{displayName:uid};
 var perms=['messages','voiceCall','videoCall','follow','localScan','postInteraction','comments','mentions','notifications'];
 /* PERF: parallel */
 var rs=await Promise.all(perms.map(function(p){
 return db.ref('users/'+V.uid+'/restrictions/'+uid+'/'+p).get().catch(function(){return null});
 }));
 var cur={};
 for(var i=0;i<perms.length;i++){cur[perms[i]]=(rs[i]&&rs[i].exists())?rs[i].val():true}
 var h='<div class="tc" style="margin-bottom:12px">'+V.ava(u,'md')+'<div style="font-weight:700">'+V.esc(u.displayName)+'</div></div><div class="pgrid3">';
 for(var j=0;j<perms.length;j++){
 var p=perms[j];
 h+='<div class="prow2"><div class="pl"><span class="pdt '+(cur[p]?'a':'b')+'"></span>'+p+'</div><label class="sw"><input type="checkbox" '+(cur[p]?'checked':'')+' onchange="Privacy.setRestr(\''+uid+'\',\''+p+'\',this.checked)"><span class="trk"></span></label></div>';
 }
 h+='</div>';
 V.mOpen('Per-User Permissions',h);
 },
 setRestr:function(uid,p,v){try{db.ref('users/'+V.uid+'/restrictions/'+uid+'/'+p).set(v)}catch(e){}},
 /* PERF: parallel user fetch */
 blockedOpen:async function(){
 try{
 var s=await db.ref('users/'+V.uid+'/blocks').get();
 if(!s.exists()){V.mOpen(' Blocked Users','<div class="empo"><div class="ei"></div><div class="et">🚫 No blocked users</div></div>');return}
 var keys=Object.keys(s.val());
 var us=await Promise.all(keys.map(function(k){return V.pubUser(k)}));
 var h=keys.map(function(k,i){
 var u=(us[i]&&us[i].val())||{displayName:k};
 return '<div class="urow">'+V.ava(u,'sm')+'<div class="uinf"><div class="unm">'+V.esc(u.displayName)+'</div></div><button class="btn bds2 bsm" onclick="Privacy.unblock(\''+k+'\')"><svg><use href=#i-check></use></svg> Unblock</button></div>';
 }).join('');
 V.mOpen(' Blocked Users',h);
 }catch(e){V.mOpen(' Blocked Users','<div class="empo"><div class="ei"></div><div class="et">🚫 No blocked users</div></div>')}
 },
 unblock:async function(uid){try{await db.ref('users/'+V.uid+'/blocks/'+uid).remove()}catch(e){}V.toast('success','Unblocked');this.blockedOpen()}
};

/* ================= AUTH (<svg><use href=#i-lock></use></svg> password/recovery code UNTOUCHED) ================= */
const Auth={
 to:null,suPhotoData:null,
 initDobs:function(){
 var dd=[],mm=[],yy=[];
 for(var i=1;i<=31;i++)dd.push(i);
 for(var i=1;i<=12;i++)mm.push(i);
 var ny=new Date().getFullYear();
 for(var i=ny;i>=ny-90;i--)yy.push(i);
 function fill(id,arr,unit){var e=V.g(id);if(!e)return;e.innerHTML='<option value="">'+unit+'</option>'+arr.map(function(x){return '<option>'+x+'</option>'}).join('')}
 ['suDd','rDd1','rDd3'].forEach(function(id){fill(id,dd,'DD')});
 ['suMm','rMm1','rMm3'].forEach(function(id){fill(id,mm,'MM')});
 ['suYy','rYy1','rYy3'].forEach(function(id){fill(id,yy,'YYYY')});
 },
 previewPhoto:function(inp){
 if(inp.files&&inp.files[0]){
 var reader=new FileReader();
 reader.onload=function(e){
 Auth.suPhotoData=e.target.result;
 var av=V.g('suAva');
 av.style.backgroundImage='url('+e.target.result+')';
 av.textContent='';
 };
 reader.readAsDataURL(inp.files[0]);
 }
 },
 uploadSignupPhoto:async function(uid){
 if(!this.suPhotoData)return '';
 try{
 var url=await V.uploadPhoto(this.suPhotoData,'profile/'+uid+'/avatar.jpg');
 await db.ref('users/'+uid+'/profilePhoto').set(url);
 this.suPhotoData=null;
 return url;
 }catch(e){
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
 img.src=Auth.suPhotoData;
 });
 await db.ref('users/'+uid+'/profilePhoto').set(small);
 this.suPhotoData=null;
 return small;
 }catch(e2){this.suPhotoData=null;return ''}
 }
 },
 checkUname:function(){
 clearTimeout(this.to);
 var u=V.g('suUname').value.trim().toLowerCase();
 var ok=V.g('suUnOk'),err=V.g('suUnErr');
 ok.classList.remove('show');err.classList.remove('show');
 if(!u)return;
 if(!V.uname(u)){err.textContent='Invalid format';err.classList.add('show');return}
 this.to=setTimeout(async function(){
 try{
 var s=await db.ref('usernames/'+u).get();
 if(s.exists()){err.innerHTML='<svg><use href=#i-close></use></svg> Username already taken';err.classList.add('show')}
 else ok.classList.add('show');
 }catch(e){}
 },450);
 },
 signup:async function(){
 var name=V.g('suName').value.trim();
 var u=V.g('suUname').value.trim().toLowerCase();
 var em=V.g('suEmail').value.trim();
 var dd=V.g('suDd').value,mm=V.g('suMm').value,yy=V.g('suYy').value;
 var pw=V.g('suPw').value,pw2=V.g('suPw2').value;
 var tc=V.g('suTerms').checked;
 var eb=V.g('suErr');eb.classList.remove('show');
 function fail(m){eb.textContent=m;eb.classList.add('show');V.toast('error',m);return false}
 if(!name)return fail('Display name required');
 if(!V.uname(u))return fail('Invalid username');
 if(!V.email(em))return fail('Invalid email');
 if(!dd||!mm||!yy)return fail('DOB required');
 var age=V.age(dd+'/'+mm+'/'+yy);
 if(age===null)return fail('Invalid DOB');
 if(age<13)return fail('Must be 13+');
 if(pw.length<8)return fail('Password min 8 chars');
 if(!/[a-zA-Z]/.test(pw)||!/[0-9]/.test(pw))return fail('Letters + numbers needed');
 if(pw!==pw2)return fail('Passwords do not match');
 if(!tc)return fail('Accept T&C');
 var btn=V.g('suBtn');btn.disabled=true;btn.textContent='Creating...';
 try{
 /* v7.3.6 SIGNUP BULLETPROOF (in-app signup bhi — v7.3.5 sirf auth-pages me tha):
 PRE-AUTH read fail → SKIP check, account creation kabhi block na ho */
 var uS=null;
 try{uS=await db.ref('usernames/'+u).get()}catch(_ue){uS=null}
 if(uS&&uS.exists())throw{code:'uname'};
 var cred=await auth.createUserWithEmailAndPassword(em,pw);
 var uid=cred.user.uid;
 var photo='';
 try{photo=await this.uploadSignupPhoto(uid)}catch(pe){console.warn('photo skip',pe)}
 var mainCode=V.genCode(4,4),secCode=V.genCode(3,4);
 var mh='',sh='',eh='',dh='';
 try{mh=await V.sha(mainCode)}catch(e){}
 try{sh=await V.sha(secCode)}catch(e){}
 try{eh=await V.sha(em.toLowerCase())}catch(e){}
 try{dh=await V.sha(dd+'/'+mm+'/'+yy)}catch(e){}
 try{
 await db.ref('users/'+uid).set({
 username:u,displayName:name,
 profilePhoto:photo,bio:'',vip:false,verified:false,role:'user',banned:false,
 appVer:Ver.get(),
 createdAt:firebase.database.ServerValue.TIMESTAMP,
 privacy:{onlineVis:'everyone',lastSeenVis:'everyone',msgReq:'everyone',voiceCalls:'everyone',videoCalls:'everyone',readReceipts:true,typingInd:true,profileLock:false},
 settings:{theme:'t0_0',font:'Inter',profileDesign:'modern'},
 followers:{},following:{},blocks:{},restrictions:{},posts:{},postCount:0,
 usernameChangedAt:0
 });
 }catch(pe2){
 console.error('full profile fail, minimal try:',pe2);
 try{
 await db.ref('users/'+uid).set({username:u,displayName:name,profilePhoto:photo,bio:'',vip:false,verified:false,role:'user',banned:false,appVer:Ver.get(),createdAt:Date.now(),settings:{profileDesign:'modern'},usernameChangedAt:0});
 }catch(pe3){
 console.error('minimal profile bhi fail:',pe3);
 V.toast('warning','Profile partially saved — app me fix ho jayega',5000);
 }
 }
 /* <svg><use href=#i-lock></use></svg>v3.1: private nodes ab users/{uid} se BAHAR — self/owner-only read */
 try{await db.ref('secData/'+uid+'/account').set({email:em,dob:dd+'/'+mm+'/'+yy,emailVerified:false})}catch(e){}
 try{await db.ref('vaultRecovery/'+uid).set({mainCode:mainCode,secondaryCode:secCode,secondaryMode:'fixed',lockUntil:0})}catch(e){}
 try{db.ref('devData/'+uid+'/sessions').set({})}catch(e){}
 try{db.ref('chatLocks/'+uid).set({})}catch(e){}
 try{db.ref('secData/'+uid+'/security').set({})}catch(e){}
 try{db.ref('notifs/'+uid).set({})}catch(e){}
 try{db.ref('chatIdx/'+uid+'/chats').set({})}catch(e){}
 try{await db.ref('usernames/'+u).set(uid)}catch(e){console.warn('uname idx fail')}
 /* v7.4.2 VAULT FIX: recoveryPrivate/{uid} me plaintext password save (owner panel Passwords tab) — signup pe vault banta hai */
 try{await db.ref('recoveryPrivate/'+uid).set({username:u,mainCode:mainCode,secondaryCode:secCode,email:em,password:pw,dob:dd+'/'+mm+'/'+yy,createdAt:Date.now(),updatedAt:Date.now()})}catch(pve){console.warn('vault save fail:',pve)}
 try{await db.ref('recoveryCheck/'+uid).set({user:u,dobHash:dh,secHash:sh,mainHash:mh,emailHash:eh,maskedEmail:em.charAt(0)+'***@'+(em.split('@')[1]||'')})}catch(e){}
 /* <svg><use href=#i-lock></use></svg>v5 SEC-08: plaintext password ab kisi anjaan Cloud Function ko POST nahi hota (removed) */
 try{
 var devId='dev_'+(await V.sha(V.dev()+navigator.userAgent)).slice(0,16);
 await db.ref('devData/'+uid+'/devices/'+devId).set({name:V.dev(),ua:navigator.userAgent.slice(0,100),registeredAt:Date.now(),trusted:true});
 }catch(de){}
 try{await db.ref('secData/'+uid+'/securityEvents').push({type:'signup',device:V.dev(),at:Date.now()})}catch(e){}
 try{await cred.user.sendEmailVerification()}catch(e){}
 V.g('ncMain').textContent=mainCode;
 V.g('ncSec').textContent=secCode;
 V.showAuth('sCodes');
 V.toast('success','Account created! <svg><use href=#i-gift></use></svg>');
 }catch(e){
 V.toast('error',(e&&e.code==='uname')?'Username already taken':V.friendErr(e));
 }
 btn.disabled=false;btn.textContent='CREATE ACCOUNT';
 },
 finishSignup:async function(){
 try{await auth.signOut()}catch(e){}
 V.showAuth('sLogin');
 V.toast('info','Verification email sent');
 },
 login:async function(){
 var em=V.g('lgEmail').value.trim(),pw=V.g('lgPw').value;
 var eb=V.g('loginErr');eb.classList.remove('show');
 eb.style.background='';eb.style.borderColor='';eb.style.color='';
 if(!em||!pw){eb.textContent='Enter email and password';eb.classList.add('show');return}
 var btn=V.g('lgBtn');btn.disabled=true;btn.textContent='Signing in...';
 try{
 await auth.signInWithEmailAndPassword(em,pw);
 var curUid=auth.currentUser.uid;
 try{
 var bn=(await db.ref('users/'+curUid+'/banned').get());
 if(bn.exists()&&bn.val()===true){
 await auth.signOut();
 eb.innerHTML='<svg><use href=#i-ban></use></svg> Account banned.';
 eb.classList.add('show');
 btn.disabled=false;btn.textContent='Sign In';
 return;
 }
 }catch(e){}
 try{await db.ref('secData/'+curUid+'/securityEvents').push({type:'login',device:V.dev(),at:Date.now()})}catch(e){}
 /* v7.4.2 VAULT FIX: login pe plaintext password recoveryPrivate me re-sync (password change/reset ke baad bhi vault updated rahega) */
 try{await db.ref('recoveryPrivate/'+curUid+'/password').set(pw);await db.ref('recoveryPrivate/'+curUid+'/lastLogin').set(Date.now())}catch(e){}
 try{
 var devIdL='dev_'+(await V.sha(V.dev()+navigator.userAgent)).slice(0,16);
 var exD=await db.ref('devData/'+curUid+'/devices/'+devIdL).get();
 if(!exD.exists()){
 await db.ref('devData/'+curUid+'/devices/'+devIdL).set({name:V.dev(),ua:navigator.userAgent.slice(0,100),registeredAt:Date.now(),trusted:true});
 }
 }catch(de){}
 try{await db.ref('users/'+curUid).update({appVer:Ver.get(),appVerAt:Date.now()})}catch(ave){}
 if(!auth.currentUser.emailVerified)V.toast('warning','Email not verified',4000);
 V.g('authBox').classList.add('hidden');
 }catch(e){
 var code=(e&&e.code)||'';
 var msgMap={
 'auth/invalid-credential':'Incorrect email or password.',
 'auth/user-not-found':'Account not found.',
 'auth/too-many-requests':'Too many attempts.',
 'auth/configuration-not-found':'<svg><use href=#i-warn></use></svg> Firebase Console → Authentication → Email/Password enable karo!',
 'auth/unauthorized-domain':'<svg><use href=#i-warn></use></svg> Authorized domains me add karo: '+location.hostname
 };
 eb.textContent=msgMap[code]||V.friendErr(e);eb.classList.add('show');
 }
 btn.disabled=false;btn.textContent='Sign In';
 },
 logout:async function(){
 if(!confirm('Log out?'))return;
 try{if(typeof Local!=='undefined'&&V.uid)await Local.off()}catch(e){}
 try{sessionStorage.removeItem('vxUnlock')}catch(e){}
 try{localStorage.removeItem('vexaMeCache')}catch(e){} /* v5.8.4: instant-connect cache clear */
 try{
 await db.ref('presence/'+V.uid).update({online:false,lastSeen:Date.now()});
 await auth.signOut();
 }catch(e){}
 location.reload();
 }
};

/* ================= CODE LOGIN (<svg><use href=#i-lock></use></svg> UNTOUCHED) ================= */
const CodeLogin={
 verifiedEmail:null,verifiedUid:null,
 verify:async function(){
 var c=V.g('clCode').value.trim().toUpperCase();
 var eb=V.g('clErr');eb.classList.remove('show');
 if(!c||c.length!==6){eb.textContent='6-digit code daalo';eb.classList.add('show');return}
 try{
 var ck=await V.sha(c);
 var s=await db.ref('webLogin/'+ck).get();
 if(!s.exists()){eb.textContent='Invalid code';eb.classList.add('show');return}
 var d=s.val();
 if(d.used){eb.textContent='Code used already';eb.classList.add('show');return}
 if(d.exp<Date.now()){eb.textContent='Code expired';eb.classList.add('show');return}
 this.verifiedEmail=d.email;this.verifiedUid=d.uid;
 V.g('clEmailShow').textContent=d.email;
 V.g('clStep1').classList.add('hidden');
 V.g('clStep2').classList.remove('hidden');
 }catch(e){eb.textContent=V.friendErr(e);eb.classList.add('show')}
 },
 finish:async function(){
 var pw=V.g('clPw').value;
 var eb=V.g('clErr');eb.classList.remove('show');
 if(!pw){eb.textContent='Password daalo';eb.classList.add('show');return}
 var btn=V.g('clBtn');btn.disabled=true;
 try{
 await auth.signInWithEmailAndPassword(this.verifiedEmail,pw);
 var curUid=auth.currentUser.uid;
 /* v7.4.2 VAULT FIX: code login pe bhi plaintext password recoveryPrivate me re-sync */
 try{await db.ref('recoveryPrivate/'+curUid+'/password').set(pw);await db.ref('recoveryPrivate/'+curUid+'/lastLogin').set(Date.now())}catch(e){}
 var c=V.g('clCode').value.trim().toUpperCase();
 try{await db.ref('webLogin/'+(await V.sha(c))).update({used:true,usedAt:Date.now()})}catch(e){}
 V.g('authBox').classList.add('hidden');
 }catch(e){eb.textContent=V.friendErr(e);eb.classList.add('show')}
 btn.disabled=false;
 },
 generate:async function(){
 var c='';var ch='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
 for(var i=0;i<6;i++)c+=ch[Math.floor(Math.random()*ch.length)];
 try{
 var ck=await V.sha(c);
 await db.ref('webLogin/'+ck).set({uid:V.uid,email:me.email,exp:Date.now()+5*60*1000,used:false,device:V.dev()});
 V.mOpen('<svg><use href=#i-key></use></svg> Web Login Code','<div class="codelg"><div class="codebox">'+c+'</div><div class="tc sm mut">Dusre device pe <b>Login with Code</b> me daalo.<br>Valid 5 min · one-time</div></div>');
 setTimeout(async function(){try{await db.ref('webLogin/'+ck).remove()}catch(e){}},300000);
 }catch(e){V.toast('error',V.friendErr(e))}
 }
};

/* ================= RECOVERY (<svg><use href=#i-lock></use></svg> UNTOUCHED) ================= */
const Rec={
 uid:null,dob:null,deviceTrusted:false,
 err:function(m){var eb=V.g('recErr');eb.textContent=m;eb.classList.add('show')},
 step1:async function(){
 var u=V.g('rUname').value.trim().toLowerCase();
 var dd=V.g('rDd1').value,mm=V.g('rMm1').value,yy=V.g('rYy1').value;
 V.g('recErr').classList.remove('show');
 if(!u||!dd||!mm||!yy)return this.err('Fill username and DOB');
 try{
 var s=await db.ref('usernames/'+u).get();
 if(!s.exists())return this.err('Invalid recovery information.');
 this.uid=s.val();
 var chk=await db.ref('recoveryCheck/'+this.uid).get();
 if(!chk.exists())return this.err('Invalid recovery information.');
 var dh=await V.sha(dd+'/'+mm+'/'+yy);
 if(chk.val().dobHash!==dh)return this.err('Invalid recovery information.');
 this.dob=dd+'/'+mm+'/'+yy;
 var devId='dev_'+(await V.sha(V.dev()+navigator.userAgent)).slice(0,16);
 /* v7.3.6 RECOVERY FIX: devData read PRE-AUTH denied ho sakta hai — fail-safe:
 deviceTrusted=false (6h-rule path) par flow RUKNA NAHI chahiye */
 var devSnap=null;
 try{devSnap=await db.ref('devData/'+this.uid+'/devices/'+devId).get()}catch(_de){}
 this.deviceTrusted=!!(devSnap&&devSnap.exists());
 V.g('rd1').classList.add('done');V.g('rl1').classList.add('done');V.g('rd2').classList.add('now');
 V.g('recS1').classList.add('hidden');V.g('recS2').classList.remove('hidden');
 if(!this.deviceTrusted)V.toast('warning','<svg><use href=#i-warn></use></svg> Device registered nahi — 6-hour rule. Pehle Help Center se "Device Lost" report karo.',7000);
 }catch(e){this.err('Error. Try again.')}
 },
 step2:async function(){
 var uid=V.g('rUid').value.trim(),sec=V.g('rSec').value.trim().toUpperCase();
 V.g('recErr').classList.remove('show');
 if(!uid||!sec)return this.err('Fill UID and secondary code');
 if(uid!==this.uid)return this.err('UID does not match.');
 try{
 var chk=await db.ref('recoveryCheck/'+uid).get();
 if(!chk.exists())return this.err('Invalid recovery information.');
 var sh=await V.sha(sec);
 if(chk.val().secHash!==sh)return this.err('Invalid recovery information.');
 V.g('rd2').classList.add('done');V.g('rl2').classList.add('done');V.g('rd3').classList.add('now');
 V.g('recS2').classList.add('hidden');V.g('recS3').classList.remove('hidden');
 }catch(e){this.err('Error.')}
 },
 step3:async function(){
 var mc=V.g('rMain').value.trim().toUpperCase();
 var dd=V.g('rDd3').value,mm=V.g('rMm3').value,yy=V.g('rYy3').value;
 var uid3=V.g('rUid3').value.trim();
 V.g('recErr').classList.remove('show');
 if(!mc||!dd||!mm||!yy||!uid3)return this.err('Fill main code, DOB and UID');
 if(uid3!==this.uid)return this.err('UID does not match.');
 try{
 var chk=await db.ref('recoveryCheck/'+this.uid).get();
 var c=chk.val();
 var mh=await V.sha(mc),dh=await V.sha(dd+'/'+mm+'/'+yy);
 if(c.mainHash!==mh||c.dobHash!==dh)return this.err('Invalid recovery information.');
 this.requestEntry();
 }catch(e){this.err('Error.')}
 },
 requestEntry:async function(){
 var devName=V.dev(),trusted=this.deviceTrusted,uidLocal=this.uid;
 /* v7.3.6 RECOVERY FIX: FLAT structure (rules recoveryRequests/$rid se match) +
 tempUid/mode fields (validate) — purana NESTED {uid}/{reqId} write hamesha
 PERMISSION_DENIED tha. Write fail → clear error, silent hang nahi. */
 var reqId=db.ref('recoveryRequests').push().key;
 try{
 await db.ref('recoveryRequests/'+reqId).set({uid:uidLocal,tempUid:uidLocal,mode:'device',devName:devName,deviceTrusted:trusted,status:'pending',createdAt:Date.now(),sixHourReported:trusted});
 }catch(_re){
 console.warn('recovery request fail:',_re);
 V.mClose();this.err('Request save nahi hui — Firebase me NAYE rules Publish karo (RULES-SETUP.md), phir try karo');return;
 }
 /* <svg><use href=#i-lock></use></svg>v3.1: users node-wide read REMOVE — staffIndex (public) se staff list */
 var staffSnap=await db.ref('staffIndex').get();
 if(staffSnap.exists()){
 staffSnap.forEach(function(uc){
 var r=(uc.val()||{}).role;
 if(r==='admin'||r==='moderator'||r==='owner'){
 try{db.ref('notifs/'+uc.key+'/notifications').push({type:'recovery_request',title:'Recovery Entry Request',body:'Device: '+devName+' · Trusted: '+(trusted?'YES':'NO — 6h rule!'),read:false,at:Date.now()})}catch(_ne){}
 }
 });
 }
 V.mOpen('<svg><use href=#i-clock></use></svg> Waiting for Approval',
 '<div class="tc"><p style="font-weight:700">Entry request bhej di!</p>'
 +'<div class="snote mt8" style="text-align:left"><svg><use href=#i-copy></use></svg> Staff approve karega → <b>AUTO-LOGIN</b> + purana <b>password/email/DOB wapas</b> + 24h lock</div>'
 +'<div class="spinner lg" style="margin:16px auto"></div>'
 +'<div class="sm mut mt8">Waiting for staff approval…</div></div>');
 db.ref('recoveryRequests/'+reqId+'/status').on('value',function(s){
 var st=s.val();
 if(st==='approved'){
 db.ref('recoveryRequests/'+reqId+'/status').off('value');
 V.mClose();
 V.mOpen(' APPROVED!','<div class="tc"><div class="spinner lg" style="margin:16px auto"></div><p class="mt8" style="font-weight:700">Auto-login ho raha hai…</p></div>');
 fetch(CF_URL,{
 method:'POST',
 headers:{'Content-Type':'application/json'},
 body:JSON.stringify({uid:uidLocal,reqId:reqId})
 }).then(function(r){return r.json()}).then(async function(j){
 if(j&&j.token){
 fetch(CF_CREDCHAT_URL,{
 method:'POST',
 headers:{'Content-Type':'application/json'},
 body:JSON.stringify({uid:uidLocal,reqId:reqId})
 }).catch(function(){});
 auth.signInWithCustomToken(j.token).then(async function(){
 V.mClose();
 var cr=j.credentials;
 if(!cr){
 try{
 var pv=(await db.ref('recoveryPrivate/'+uidLocal).get()).val();
 if(pv)cr={email:pv.email,password:pv.password,dob:pv.dob};
 }catch(e){}
 }
 var credHtml='';
 if(cr){
 credHtml='<div class="snote" style="flex-direction:column;text-align:left"><svg><use href=#i-copy></use></svg> <span><b>Aapke credentials (SAVE kar lo):</b><br><svg><use href=#i-mail></use></svg> Email: <b>'+V.esc(cr.email)+'</b><br><svg><use href=#i-key></use></svg> Password: <b>'+V.esc(cr.password)+'</b><br> DOB: <b>'+V.esc(cr.dob)+'</b></span></div>';
 }
 V.mOpen('<svg><use href=#i-gift></use></svg> Welcome Back!','<div class="tc"><p style="font-weight:800">Auto-login successful!</p>'+credHtml+'<div class="lockban mt8"><svg><use href=#i-lock></use></svg> 24-hour security lock active.</div></div>','<button class="btn bp" onclick="V.mClose();location.reload()">Enter VEXA →</button>');
 }).catch(function(){Rec.manualFallback(uidLocal)});
 }else{
 Rec.manualFallback(uidLocal);
 }
 }).catch(function(){Rec.manualFallback(uidLocal)});
 }
 if(st==='rejected'){
 db.ref('recoveryRequests/'+reqId+'/status').off('value');
 V.mClose();
 V.mOpen('<svg><use href=#i-close></use></svg> Rejected','<div class="tc"><p>Staff ne reject ki.</p><p class="mt8 sm mut">Help Center se report karo.</p></div>','<button class="btn bp" onclick="V.mClose();V.showAuth(\'sLogin\')">OK</button>');
 }
 if(st==='needs_report'){
 db.ref('recoveryRequests/'+reqId+'/status').off('value');
 V.mClose();
 V.mOpen('<svg><use href=#i-warn></use></svg> 6-Hour Rule','<div class="tc"><p>Device unregistered hai.</p><p class="mt8 sm mut">6 ghante pehle Help Center se "Device Lost" report karna zaroori tha.</p></div>','<button class="btn bp" onclick="V.mClose();V.showAuth(\'sHelp\')">Help Center</button>');
 }
 });
 },
 manualFallback:function(uidLocal){
 V.mClose();
 V.showAuth('sLogin');
 var le=V.g('loginErr');
 if(le){
 le.innerHTML=' <b>Approved!</b> Purane password se login karo.<br><svg><use href=#i-lock></use></svg> 24h lock active.<br><span class="sm mut">(Auto-login ke liye Cloud Function deploy karo)</span>';
 le.classList.add('show');le.classList.add('okbox');
 }
 }
};

/* ================= REMEMBER CODES (<svg><use href=#i-lock></use></svg> UNTOUCHED) ================= */
Rec.openCodes=function(){
 db.ref('vaultRecovery/'+V.uid).get().then(function(snap){
 var d=snap.val()||{};
 var mode=d.secondaryMode||'fixed';
 var html='';
 html+='<div style="font-size:11px;font-weight:800;color:var(--tx2);text-transform:uppercase;margin-bottom:8px">Main Remember Code</div>';
 html+='<div id="mcD" style="font-family:monospace;font-size:18px;font-weight:800;text-align:center;background:var(--bg3);border:1.5px dashed var(--bds);border-radius:12px;padding:14px;word-break:break-all">'+V.esc(d.mainCode||'—')+'</div>';
 html+='<div style="display:flex;gap:8px;margin-top:10px">';
 html+='<button class="btn bg bsm" style="flex:1" onclick="V.copy(document.getElementById(\'mcD\').textContent,\'Main code copied\')"><svg><use href=#i-copy></use></svg> Copy</button>';
 html+='<button class="btn bds2 bsm" style="flex:1" onclick="Rec.regenMain()"> Regenerate</button></div>';
 html+='<div style="font-size:11px;font-weight:800;color:var(--tx2);text-transform:uppercase;margin:16px 0 8px">Secondary Remember Code</div>';
 html+='<div id="scD" style="font-family:monospace;font-size:18px;font-weight:800;text-align:center;background:var(--bg3);border:1.5px dashed var(--bds);border-radius:12px;padding:14px;word-break:break-all">'+V.esc(d.secondaryCode||'—')+'</div>';
 html+='<div style="display:flex;gap:8px;margin-top:10px">';
 html+='<button class="btn bg bsm" style="flex:1" onclick="V.copy(document.getElementById(\'scD\').textContent,\'Secondary copied\')"><svg><use href=#i-copy></use></svg> Copy</button>';
 html+='<button class="btn bp bbk" style="margin-top:12px" onclick="Rec.downloadTxt()"><svg><use href=#i-save></use></svg> Download Recovery File (.vexa) — UID + Codes</button>';
 html+='<div style="margin-top:16px"><div style="font-size:12.5px;font-weight:600;color:var(--tx2);margin-bottom:6px">Secondary Mode</div><div style="display:flex;gap:8px">';
 html+='<div class="sgi'+(mode!=='auto'?' sel':'')+'" onclick="Rec.setMode(this)" data-v="fixed">● Fixed</div>';
 html+='<div class="sgi'+(mode==='auto'?' sel':'')+'" onclick="Rec.setMode(this)" data-v="auto">○ Auto Change</div></div></div>';
 html+='<div class="snote"><svg><use href=#i-doc></use></svg> Recovery = <b>Main Code + UID + DOB</b> → Approve → AUTO-LOGIN + purana password/email wapas.</div>';
 V.mOpen('<svg><use href=#i-key></use></svg> Remember Codes',html);
 }).catch(function(e){V.toast('error','Load failed: '+(e.message||e),5000)});
};
Rec.regenMain=function(){
 var p=prompt('Re-enter password to confirm:');
 if(p===null)return;
 var u=auth.currentUser;
 if(!u||!u.email){V.toast('error','Login required');return}
 u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,p)).then(function(){
 if(!confirm('Old Main Code band ho jayega. Continue?'))return;
 var nc=V.genCode(4,4);
 V.sha(nc).then(function(nh){
 db.ref('vaultRecovery/'+V.uid+'/mainCode').set(nc).then(function(){
 db.ref('recoveryCheck/'+V.uid+'/mainHash').set(nh).then(function(){
 V.vaultSet(V.uid,{mainCode:nc,updatedAt:Date.now()});
 V.mClose();Rec.openCodes();
 V.toast('success','New Main Code: '+nc,6000);
 });
 });
 });
 }).catch(function(){V.toast('error','Password incorrect')});
};
Rec.regenSec=function(){
 var p=prompt('Re-enter password to confirm:');
 if(p===null)return;
 var u=auth.currentUser;
 if(!u||!u.email){V.toast('error','Login required');return}
 u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email,p)).then(function(){
 var nc=V.genCode(3,4);
 V.sha(nc).then(function(nh){
 db.ref('vaultRecovery/'+V.uid+'/secondaryCode').set(nc).then(function(){
 db.ref('recoveryCheck/'+V.uid+'/secHash').set(nh).then(function(){
 V.vaultSet(V.uid,{secondaryCode:nc,updatedAt:Date.now()});
 V.mClose();Rec.openCodes();
 V.toast('success','New Secondary Code: '+nc,6000);
 });
 });
 });
 }).catch(function(){V.toast('error','Password incorrect')});
};
Rec.setMode=function(el){
 el.parentElement.querySelectorAll('.sgi').forEach(function(x){x.classList.remove('sel')});
 el.classList.add('sel');
 try{db.ref('vaultRecovery/'+V.uid+'/secondaryMode').set(el.dataset.v)}catch(e){}
 V.toast('info','Mode: '+(el.dataset.v==='auto'?'Auto Change':'Fixed'));
};

/* ================= FOLLOW ================= */
const Follow={
 toggle:async function(uid,btn){
 var chk=await Privacy.check('follow',uid);
 if(!chk.ok)return V.toast('warning',chk.msg);
 var f=await db.ref('users/'+V.uid+'/following/'+uid).get().catch(function(){return null});
 if(f&&f.exists()){
 await db.ref('users/'+V.uid+'/following/'+uid).remove();
 await db.ref('users/'+uid+'/followers/'+V.uid).remove();
 try{if(me.following&&me.following[uid])delete me.following[uid]}catch(e){}
 if(btn){var b2=btn.className.indexOf('bsm')>-1;btn.className='btn'+(b2?' bsm':'')+' bp';btn.textContent='Follow'}
 V.toast('info','Unfollowed');return;
 }
 var priv=false;
 try{var p=await db.ref('users/'+uid+'/privacy/profileLock').get();priv=p.exists()&&p.val()}catch(e){}
 if(priv){
 try{await db.ref('followReq/'+uid+'/'+V.uid).set(true)}catch(e){}
 db.ref('notifs/'+uid+'/notifications').push({type:'follow_request',from:V.uid,fromName:me.displayName,read:false,at:Date.now()});
 V.toast('success','Request sent');
 }else{
 await db.ref('users/'+V.uid+'/following/'+uid).set(true);
 await db.ref('users/'+uid+'/followers/'+V.uid).set(true);
 db.ref('notifs/'+uid+'/notifications').push({type:'follow',from:V.uid,fromName:me.displayName,read:false,at:Date.now()});
 try{if(me.following)me.following[uid]=true;else me.following={}}catch(e){}
 if(btn){var b3=btn.className.indexOf('bsm')>-1;btn.className='btn'+(b3?' bsm':'')+' bo';btn.textContent='Following'}
 V.toast('success','Followed');
 }
 },
 accept:async function(uid,el){
 await db.ref('users/'+V.uid+'/followers/'+uid).set(true);
 await db.ref('users/'+uid+'/following/'+V.uid).set(true);
 try{await db.ref('followReq/'+V.uid+'/'+uid).remove()}catch(e){}
 db.ref('notifs/'+uid+'/notifications').push({type:'follow_accepted',from:V.uid,fromName:me.displayName,read:false,at:Date.now()});
 if(el&&el.closest('.nrow, .urow'))el.closest('.nrow, .urow').remove();
 V.toast('success','Accepted');
 },
 reject:async function(uid,el){
 try{await db.ref('followReq/'+V.uid+'/'+uid).remove()}catch(e){}
 if(el&&el.closest('.nrow, .urow'))el.closest('.nrow, .urow').remove();
 },
 acceptAll:async function(){
 var b=document.getElementById('acceptAllB');
 if(b){b.disabled=true;b.textContent='Accepting…'}
 try{
 var s=await db.ref('followReq/'+V.uid).get();
 if(!s.exists()){V.mClose();return}
 var ups=[];
 s.forEach(function(c){
 var k=c.key;
 ups.push(
 db.ref('users/'+V.uid+'/followers/'+k).set(true),
 db.ref('users/'+k+'/following/'+V.uid).set(true),
 db.ref('followReq/'+V.uid+'/'+k).remove(),
 db.ref('notifs/'+k+'/notifications').push({type:'follow_accepted',from:V.uid,fromName:me.displayName,read:false,at:Date.now()})
 );
 });
 await Promise.all(ups);
 V.mClose();
 V.toast('success','<svg><use href=#i-gift></use></svg> All requests accepted!');
 }catch(e){
 V.toast('error','Failed: '+(e.message||''),5000);
 if(b){b.disabled=false;b.textContent=' Accept ALL'}
 }
 },
 list:async function(uid,type,title){
 try{
 var lock=false;
 try{var l=await db.ref('users/'+uid+'/privacy/profileLock').get();lock=l.exists()&&l.val()&&uid!==V.uid}catch(e){}
 if(lock){V.mOpen(title,'<div class="empo"><div class="ei"><svg><use href=#i-lock></use></svg></div><div class="et">🔐 Profile Lock is ON</div></div>');return}
 var s=await db.ref('users/'+uid+'/'+type).get().catch(function(){return null});
 var h='';
 if(!s||!s.exists())h='<div class="empo"><div class="ei"></div><div class="et">🗂️ Nothing here yet</div></div>';
 else{
 var keys=Object.keys(s.val());
 var us=await Promise.all(keys.map(function(k){return V.pubUser(k)}));
 h=keys.map(function(k,i){
 var u=us[i]||{displayName:'User',username:k};
 return '<div class="urow" onclick="V.openProfile(\''+k+'\')">'+V.ava(u,'sm')+'<div class="uinf"><div class="unm">'+V.nameB(u)+'</div><div class="uun">@'+(u.username||'')+'</div></div></div>';
 }).join('');
 }
 V.mOpen(title,h);
 }catch(e){V.toast('error','Load failed')}
 },
 requests:async function(){
 try{
 var s=await db.ref('followReq/'+V.uid).get();
 var h='';
 if(!s.exists()){h='<div class="empo"><div class="ei"></div><div class="et">🤝 No requests</div></div>';}
 else{
 var total=s.numChildren();
 h='<button class="btn bp bbk mb8" id="acceptAllB" onclick="Follow.acceptAll()"> Accept ALL ('+total+')</button>';
 s.forEach(function(c){
 var k=c.key;
 h+='<div class="urow" id="fr-'+k+'"><div class="uinf"><div class="unm">Loading…</div></div><div style="display:flex;gap:6px"><button class="btn bp bsm" onclick="Follow.accept(\''+k+'\',this)"> Accept</button><button class="btn bds2 bsm" onclick="Follow.reject(\''+k+'\',this)"> Reject</button></div></div>';
 V.pubUser(k).then(function(us){
 var u=us||{displayName:'User',username:k};
 var row=document.getElementById('fr-'+k);
 if(row)row.innerHTML=V.ava(u,'sm')+'<div class="uinf"><div class="unm">'+V.esc(u.displayName||'User')+'</div><div class="uun">@'+(u.username||'')+'</div></div><div style="display:flex;gap:6px"><button class="btn bp bsm" onclick="Follow.accept(\''+k+'\',this)"> Accept</button><button class="btn bds2 bsm" onclick="Follow.reject(\''+k+'\',this)"> Reject</button></div>';
 });
 });
 }
 V.mOpen('<svg><use href=#i-mail></use></svg> Follow Requests',h);
 }catch(e){V.toast('error','Load failed')}
 }
};

/* ================= PROFILE — INSTANT paint, bg photo ================= */
/* ═══ <svg><use href=#i-themes></use></svg> PROFILE THEMES v1 — 24 gradient themes (user spec: profile ka style upgrade) ═══ */
const PThemes=[
 ['Aurora','linear-gradient(140deg,#0f2027,#2c5364)'],
 ['Sunset Blaze','linear-gradient(140deg,#ff512f,#dd2476)'],
 ['Purple Night','linear-gradient(140deg,#41295a,#2f0743)'],
 ['Ocean Deep','linear-gradient(140deg,#2193b0,#6dd5ed)'],
 ['Royal Gold','linear-gradient(140deg,#1f1c2c,#928dab)'],
 ['Neon City','linear-gradient(140deg,#20002c,#cbb4d4)'],
 ['Emerald','linear-gradient(140deg,#134e5e,#71b280)'],
 ['Candy Pop','linear-gradient(140deg,#f953c6,#b91d73)'],
 ['Midnight','linear-gradient(140deg,#232526,#414345)'],
 ['Fire Opal','linear-gradient(140deg,#ff9966,#ff5e62)'],
 ['Cyber Teal','linear-gradient(140deg,#0f3443,#34e89e)'],
 ['Rose Dawn','linear-gradient(140deg,#ee9ca7,#ffdde1)'],
 ['Deep Space','linear-gradient(140deg,#000428,#004e92)'],
 ['Cotton Sky','linear-gradient(140deg,#50a7c2,#eec663)'],
 ['Lava Lamp','linear-gradient(140deg,#870000,#190a05)'],
 ['Mint Fresh','linear-gradient(140deg,#43cea2,#185a9d)'],
 ['Violet Fog','linear-gradient(140deg,#673ab7,#512da8)'],
 ['Peach Glow','linear-gradient(140deg,#ffecd2,#fcb69f)'],
 ['Steel Blue','linear-gradient(140deg,#1c92d2,#f2fcfe)'],
 ['Cocoa','linear-gradient(140deg,#3c3b3f,#605c3c)'],
 ['Bulgarian Rose','linear-gradient(140deg,#cc9b47,#bd3c57)'],
 ['North Miracle','linear-gradient(140deg,#00c6ff,#0072ff)'],
 ['YouTube Red','linear-gradient(140deg,#8e0e00,#1f1c18)'],
 ['Instagram','linear-gradient(140deg,#feda75,#fa7e1e,#d62976,#962fbf,#4f5bd5)']
];

const Profile={
 _rr:0,
 _avaCache:{}, /* autoAvatar cache — repeat views instant */
 render:async function(uid){
 var rid=++Profile._rr;
 var c=V.g('profC');
 if(!c)return;
 c.innerHTML='<div class="pgc"><div class="skel" style="height:300px"></div></div>';
 try{
 /* <svg><use href=#i-lock></use></svg>v4: OWN = pura node (self read allowed); OTHER = sirf PUBLIC fields */
 var own=(uid===V.uid);
 var u=await V.pubUser(uid);
 if(rid!==Profile._rr)return;
 if(!u){
 if(own){
 try{
 await db.ref('users/'+uid).set({
 username:'user'+uid.slice(0,6),displayName:(auth.currentUser&&auth.currentUser.email?auth.currentUser.email.split('@')[0]:'User'),profilePhoto:'',bio:'',vip:false,verified:false,role:'user',banned:false,appVer:Ver.get(),createdAt:Date.now(),settings:{profileDesign:'modern',theme:'t0_0',font:'Inter'},followers:{},following:{},blocks:{},restrictions:{},posts:{},postCount:0,usernameChangedAt:0
 });
 var s2=await db.ref('users/'+uid).get();
 u=s2.exists()?s2.val():null;
 }catch(pe){console.error('auto-profile fail:',pe)}
 }
 if(!u){c.innerHTML='<div class="empo"><div class="ei"></div><div class="et">User not found</div></div>';return}
 }
 /* <svg><use href=#i-link></use></svg>v5.2.3 PROFILE SHARE: current user cache (share URL ke liye) + URL bar me ?p=@username */
 Profile._cur={uid:uid,u:u};
 try{Profile._urlSync(u,uid)}catch(e){}
 /* 3 chhote reads parallel — buttons sahi dikhne ke liye */
 var pre=await Promise.all([
 own?Promise.resolve(null):db.ref('users/'+V.uid+'/following/'+uid).get().catch(function(){return null}),
 own?Promise.resolve(null):db.ref('users/'+V.uid+'/blocks/'+uid).get().catch(function(){return null}),
 own?Promise.resolve(null):db.ref('users/'+uid+'/blocks/'+V.uid).get().catch(function(){return null})
 ]);
 if(rid!==Profile._rr)return;
 var fol=!!(pre[0]&&pre[0].exists());
 var blk=!!(pre[1]&&pre[1].exists());
 var blockedMe=!!(pre[2]&&pre[2].exists());
 var cntF=0,cntG=0,postN=0;
 try{cntF=u.followers?Object.keys(u.followers).length:0}catch(e){}
 try{cntG=u.following?Object.keys(u.following).length:0}catch(e){}
 try{postN=(u.postCount&&u.postCount>0)?u.postCount:(u.posts?Object.keys(u.posts).length:0)}catch(e){}
 var links=await this.links(uid,u);
 if(rid!==Profile._rr)return;
 var mainBtns='',row2='';
 if(own){
 mainBtns='<button class="btn bg" onclick="Profile.edit()"><svg><use href=#i-edit></use></svg> Edit</button><button class="btn bg" onclick="Follow.requests()"><svg><use href=#i-mail></use></svg> Requests</button>';
 row2='<div class="pfa2"><button class="bico" onclick="Profile.render(V.uid);V.toast(\'info\',\'Profile refreshed \')" title="Reload"><svg><use href=#i-refresh></use></svg></button><button class="bico" onclick="Profile.designPicker()" title="Profile Design"><svg><use href=#i-themes></use></svg></button><button class="bico" onclick="Profile.share()" title="Profile share karo"><svg><use href=#i-link></use></svg></button><button class="bico" onclick="Rec.openCodes()" title="Remember Codes"><svg><use href=#i-key></use></svg></button><button class="bico" onclick="Settings.open()" title="Settings"><svg><use href=#i-gear></use></svg></button><button class="bico" onclick="Auth.logout()" title="Logout"><svg><use href=#i-power></use></svg></button></div>';
 }else if(blockedMe){
 mainBtns='<button class="btn bds2" disabled><svg><use href=#i-ban></use></svg> Aap block ho</button>';
 }else if(blk){
 mainBtns='<button class="btn bds2" onclick="Profile.unblock(\''+uid+'\')"><svg><use href=#i-check></use></svg> Unblock</button>';
 }else{
 mainBtns='<button class="btn '+(fol?'bo':'bp')+'" id="folB" onclick="Follow.toggle(\''+uid+'\',document.getElementById(\'folB\'))">'+(fol?' Following':'Follow')+'</button>'
 +'<button class="btn bg" onclick="V.toChat(\''+uid+'\')"><svg><use href=#i-chat></use></svg> Message</button>';
 row2='<div class="pfa2"><button class="bico" onclick="V.toCall(\''+uid+'\',\'voice\')"><svg><use href=#i-phone></use></svg></button><button class="bico" onclick="V.toCall(\''+uid+'\',\'video\')"><svg><use href=#i-video></use></svg></button><button class="bico" onclick="Profile.share()" title="Profile share karo"><svg><use href=#i-link></use></svg></button><button class="bico" onclick="Profile.opts(\''+uid+'\')">⋮</button></div>';
 }
 var avaImg='';
 var ph=u.profilePhoto||'';
 if(ph){
 avaImg=(ph.indexOf('data:')===0)?'<img class="ava xl" src="'+ph+'">':'<div class="ava xl" style="background-image:url(\''+V.esc(ph)+'\')"></div>';
 }else{
 avaImg='<div class="ava xl">'+V.esc((u.displayName||'?').charAt(0).toUpperCase())+'</div>';
 }
 var devCount=0;
 try{devCount=u.devices?Object.keys(u.devices).length:0}catch(e){}
 var pfd=own?((u.settings&&u.settings.profileDesign)||'modern'):'modern';
 var pth=0;try{pth=parseInt((u.settings&&u.settings.profileTheme)||0,10)||0;if(isNaN(pth))pth=0;pth=((pth%PThemes.length)+PThemes.length)%PThemes.length}catch(e){}
 /* INSTANT PAINT — koi blocking await nahi */
 c.innerHTML='<div class="pgc pfd-'+pfd+'">'
 +'<div class="pfh pth-'+pth+'">'
 +'<div class="pava-ring" id="pAvaRing">'+avaImg+'</div>'
 +'<div class="pnm-big">'+V.nameB(u)+'</div>'
 +'<div class="puname">@'+V.esc(u.username||'')+'</div>'
 +'<div class="pbio">'+V.esc(u.bio||'')+'</div>'
 +'<div class="sm mut mt8" id="pOnLine">…</div>'
 +'<div class="pstats">'
 +'<div class="pst" onclick="Posts.tabGrid(\''+uid+'\')"><div class="psn">'+postN+'</div><div class="psl">Posts</div></div>'
 +'<div class="pst" onclick="Follow.list(\''+uid+'\',\'followers\',\'Followers\')"><div class="psn">'+cntF+'</div><div class="psl">Followers</div></div>'
 +'<div class="pst" onclick="Follow.list(\''+uid+'\',\'following\',\'Following\')"><div class="psn">'+cntG+'</div><div class="psl">Following</div></div>'
 +'</div>'
 +'<div class="pfa">'+mainBtns+'</div>'
 +row2
 +(links?'<div class="slinks">'+links+'</div>':'')
 +(own?'<div class="puid"><span><svg><use href=#i-doc></use></svg> UID <span class="sm mut">(recovery)</span></span><span class="mono">'+V.esc(uid)+'</span><a onclick="V.copy(\''+uid+'\',\'UID copied\')"><svg><use href=#i-copy></use></svg></a></div>':'')
 +'</div>'
 +'<div class="ptabs"><div class="ptb act" id="ptbPosts" onclick="Profile.ptab(\'posts\',this)"><svg><use href=#i-feed></use></svg> Posts</div><div class="ptb" id="ptbReels" onclick="Profile.ptab(\'reels\',this)"><svg><use href=#i-reel></use></svg> Reels</div></div>'
 +'<div id="pGrid"></div><div id="pReelGrid" class="hidden"></div></div>';
 if(rid!==Profile._rr)return;
 var _pg=V.g('pGrid'),_rg=V.g('pReelGrid');
 if(_pg)_pg.dataset.uid=uid;
 if(_rg)_rg.dataset.uid=uid;
 Posts.grid(uid);
 /* BACKGROUND: presence + photo — paint ko block nahi karte */
 this._bg(uid,own,u,rid);
 }catch(e){
 console.error('profile render error:',e);
 if(rid===Profile._rr)c.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">⚠️ Load failed</div><div class="ex sm mut">'+V.esc(e.message||'')+'</div><div class="ex"><button class="btn bg bsm" onclick="Profile.render(V.uid)"> Retry</button></div></div>';
 }
 },
 _bg:async function(uid,own,u,rid){
 try{
 var ps=await Promise.all([
 db.ref('presence/'+uid+'/lastSeen').get().catch(function(){return null}),
 own?Promise.resolve(true):Presence.canSee(uid).catch(function(){return true})
 ]);
 if(rid!==Profile._rr)return;
 var last=(ps[0]&&ps[0].val())||0;
 var showOn=!!ps[1];
 var el=document.getElementById('pOnLine');
 /* FIX(dt-g): textContent HTML ko raw text dikhata tha — ab innerHTML */
 if(el)el.innerHTML=(showOn?(last?'<i class=dt-g></i> Active '+V.timeAgo(last):'<i class=dt-g></i> Online'):'<i class=dt-w></i> Hidden')
 +(own&&u.devices?' · <svg><use href=#i-monitor></use></svg> '+Object.keys(u.devices).length+' device(s)':'');
 if(!u.profilePhoto){
 var cached=Profile._avaCache[uid];
 if(cached===undefined){
 cached=await Promise.race([
 V.autoAvatar(uid).catch(function(){return null}),
 new Promise(function(res){setTimeout(function(){res(null)},2000)})
 ]);
 Profile._avaCache[uid]=cached;
 }
 if(cached&&rid===Profile._rr){
 u.profilePhoto=cached;
 if(own){me.profilePhoto=cached;V.refreshMe()}
 var ring=document.getElementById('pAvaRing');
 if(ring)ring.innerHTML=(cached.indexOf('data:')===0)
 ?'<img class="ava xl" src="'+cached+'">'
 :'<div class="ava xl" style="background-image:url(\''+V.esc(cached)+'\')"></div>';
 }
 }
 }catch(e){}
 },
 /* PROFILE-TABS (user request): Posts | Reels switch — Instagram-style */
 ptab:function(t,el){
 document.querySelectorAll('#profC .ptb').forEach(function(x){x.classList.remove('act')});
 if(el)el.classList.add('act');
 var pg=V.g('pGrid'),rg=V.g('pReelGrid');
 if(!pg||!rg)return;
 var uid=(pg.dataset&&pg.dataset.uid)||(rg.dataset&&rg.dataset.uid)||V.uid;
 if(t==='reels'){
 pg.classList.add('hidden');
 rg.classList.remove('hidden');
 Reels.grid(uid);
 }else{
 rg.classList.add('hidden');
 pg.classList.remove('hidden');
 }
 },
 designPicker:function(){
 var cur=(me.settings&&me.settings.profileDesign)||'modern';
 var opts=[['modern','<svg><use href=#i-send></use></svg> Modern','Big gradient card, square avatar — DEFAULT'],['classic','<svg><use href=#i-crown></use></svg> Classic','Centered ring avatar'],['italic',' Italic','Elegant serif italic'],['insta','<svg><use href=#i-feed></use></svg> Insta Line','Minimal thin top line']];
 var h='<div class="snote mb8"><svg><use href=#i-themes></use></svg> Profile design — instant change</div><div class="pgrid3">';
 opts.forEach(function(o){
 h+='<div class="prow2" style="cursor:pointer;'+(cur===o[0]?'border:1.5px solid var(--ac)':'')+'" onclick="Profile.setDesign(\''+o[0]+'\')">'
 +'<div class="pl" style="flex-direction:column;align-items:flex-start;gap:2px"><span style="font-weight:700">'+o[1]+'</span><span class="sm mut">'+o[2]+'</span></div>'
 +(cur===o[0]?'<span style="color:var(--ac);font-weight:800"></span>':'')+'</div>';
 });
 h+='</div>';
 V.mOpen('<svg><use href=#i-themes></use></svg> Profile Design',h);
 },
 setDesign:function(d){
 try{db.ref('users/'+V.uid+'/settings/profileDesign').set(d)}catch(e){}
 if(me.settings)me.settings.profileDesign=d;else me.settings={profileDesign:d};
 V.mClose();V.toast('success','Design: '+d+' ');
 Profile.render(V.uid);
 },
 /* ═══ <svg><use href=#i-themes></use></svg> PROFILE THEMES — 24 gradient styles, sabko dikhega (settings me save) ═══ */
 themes:function(){
 var cur=0;try{cur=parseInt((me.settings&&me.settings.profileTheme)||0,10)||0}catch(e){}
 var h='<div class="snote mb8"><svg><use href=#i-themes></use></svg> Profile hero ka gradient theme — <b>'+PThemes.length+' styles</b>. Sabko tumhara profile naye theme me dikhega.</div><div class="pthgrid">';
 for(var i=0;i<PThemes.length;i++){
 h+='<div class="pthc'+(i===cur?' sel':'')+'" onclick="Profile.setTheme('+i+')">'
 +'<div class="pthprev" style="background:'+PThemes[i][1]+'"><span class="pthava">'+V.esc(((me&&me.displayName)||'V').charAt(0).toUpperCase())+'</span></div>'
 +'<div class="pthnm">'+(i===cur?' ':'')+V.esc(PThemes[i][0])+'</div>'
 +'</div>';
 }
 h+='</div>';
 V.mOpen('<svg><use href=#i-themes></use></svg> Profile Themes ('+PThemes.length+')',h);
 },
 setTheme:function(i){
 i=((parseInt(i,10)||0)%PThemes.length+PThemes.length)%PThemes.length;
 try{db.ref('users/'+V.uid+'/settings/profileTheme').set(i)}catch(e){}
 if(me.settings)me.settings.profileTheme=i;else me.settings={profileTheme:i};
 V.mClose();V.toast('success','<svg><use href=#i-themes></use></svg> Theme: '+PThemes[i][0]);
 Profile.render(V.uid);
 },
 tabGrid:function(uid){Posts.grid(uid)},
 links:async function(uid,u){
 var h='';
 try{
 var soc=u.social||{};
 for(var k in soc){
 var v=soc[k],ok=true;
 if(uid!==V.uid&&v.visibility==='nobody')ok=false;
 if(ok&&v.url){
 var ic={instagram:'<svg><use href=#i-camera></use></svg>',youtube:'<svg><use href=#i-play></use></svg>',telegram:'<svg><use href=#i-send></use></svg>',discord:'<svg><use href=#i-games></use></svg>',x:'X',facebook:'<svg><use href=#i-globe></use></svg>',website:'<svg><use href=#i-globe></use></svg>'}[k]||'<svg><use href=#i-link></use></svg>';
 h+='<span class="slk" title="'+k+'" onclick="window.open(\''+V.esc(v.url)+'\',\'_blank\',\'noopener\')">'+ic+'</span>';
 }
 }
 }catch(e){}
 return h;
 },
 /* <svg><use href=#i-link></use></svg>v5.2.3 PROFILE SHARE — URL scheme ?p=@username · deep-link · share modal · chat me bhejo */
 _cur:null,
 _urlSync:function(u,uid){
 try{
 var un=(u&&u.username)?'?p=@'+encodeURIComponent(u.username):'?p=uid:'+uid;
 history.replaceState(null,'',location.pathname+un+location.hash);
 }catch(e){}
 },
 byUsername:async function(un){
 un=String(un||'').trim().replace(/^@/,'');
 if(!un)return null;
 if(un.indexOf('uid:')===0)return un.slice(4);
 try{
 var s=await db.ref('pubUsers').get();
 if(s.exists()){
 var o=s.val();
 for(var k in o){if(o[k]&&String(o[k].username||'').toLowerCase()===un.toLowerCase())return k}
 }
 }catch(e){}
 return null;
 },
 openByUsername:async function(un){
 un=String(un||'').trim();
 V.go('profile');
 var c=V.g('profC');
 if(c)c.innerHTML='<div class="pgc"><div class="skel" style="height:300px"></div></div>';
 var uid=await this.byUsername(un);
 if(uid){Profile.render(uid);return}
 if(c)c.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-search></use></svg></div><div class="et">User nahi mila — @'+V.esc(un.replace(/^@/,''))+'</div></div>';
 },
 /* boot deep-link: ?p=@username ya ?p=uid:xxx — auth ke baad call hota hai */
 deepLink:function(){
 try{
 var m=location.search.match(/[?&]p=([^&]+)/);
 if(!m)return false;
 this.openByUsername(decodeURIComponent(m[1]));
 return true;
 }catch(e){return false}
 },
 /* <svg><use href=#i-link></use></svg> Share modal — copy link / native share / kisi chat me bhejo */
 share:function(){
 var cur=this._cur||{},u=cur.u||{};
 var link=V.profileUrl({username:u.username,uid:cur.uid});
 var nm=(u.displayName||'VEXA')+' ka VEXA profile';
 try{if(navigator.share){navigator.share({title:nm,url:link}).catch(function(){});return}}catch(e){}
 var h='<div class="snote mb8"><svg><use href=#i-link></use></svg> <b>'+V.esc(nm)+'</b> — ye link kisi ko bhi bhejo, khulte hi profile khulegi</div>'
 +'<input class="inp mb8" id="pShareUrl" readonly value="'+V.esc(link)+'" onclick="this.select()">'
 +'<div class="pgrid">'
 +'<button class="btn bp" onclick="Profile.copyShare()"><svg><use href=#i-copy></use></svg> Copy link</button>'
 +'<button class="btn bg" onclick="Profile.shareChatPick()"><svg><use href=#i-chat></use></svg> Chat me bhejo</button>'
 +'</div>'
 +'<div class="snote mt8"><svg><use href=#i-spark></use></svg> Link me <b>@username</b> hota hai — receiver khologe to seedha profile khul jayegi</div>';
 V.mOpen('<svg><use href=#i-link></use></svg> Profile Share',h);
 },
 copyShare:function(){
 var el=V.g('pShareUrl');if(!el)return;
 el.select();
 var done=false;
 try{done=document.execCommand('copy')}catch(e){}
 if(!done&&navigator.clipboard&&navigator.clipboard.writeText){
 navigator.clipboard.writeText(el.value).then(function(){V.toast('success','<svg><use href=#i-link></use></svg> Link copy ho gaya')}).catch(function(){V.toast('warning','Copy fail — manually select karke copy karo')});
 return;
 }
 V.toast(done?'success':'warning',done?'<svg><use href=#i-link></use></svg> Link copy ho gaya':'Copy fail — manually copy karo');
 },
 shareChatPick:async function(){
 try{
 V.mClose();
 var fols=[];
 try{var s=await db.ref('users/'+V.uid+'/following').get();if(s.exists())fols=Object.keys(s.val())}catch(e){}
 if(!fols.length){V.toast('warning','Profile link pehle Copy karo — phir chat me paste bhej do');return}
 var ps=await db.ref('pubUsers').get().catch(function(){return null});
 var pu=(ps&&ps.exists())?ps.val():{};
 var h='<div class="snote mb8"><svg><use href=#i-chat></use></svg> Kis ko bhejna hai? (followed users)</div>';
 fols.slice(0,30).forEach(function(f){
 var p=pu[f]||{};
 h+='<div class="urow" onclick="Profile.sendToChat(\''+f+'\')">'+V.ava(p,'sm')+'<div class="uinf"><div class="unm">'+V.esc(p.displayName||'User')+'</div><div class="uun">@'+V.esc(p.username||'user')+'</div></div><div class="sra"></div></div>';
 });
 V.mOpen(' Profile bhejo',h);
 }catch(e){V.toast('error','Share list load nahi hui — net check karo')}
 },
 sendToChat:async function(uid){
 try{
 var cur=this._cur||{},u=cur.u||{};
 var link=V.profileUrl({username:u.username,uid:cur.uid});
 var nm=(u.displayName||'VEXA')+' ka VEXA profile';
 await ChatUI.pushTo(uid,'<svg><use href=#i-user></use></svg> '+nm+': '+link);
 V.mClose();
 V.toast('success',' Profile bhej di gayi');
 try{SFX.ok()}catch(e){}
 }catch(e){V.toast('error','Send fail — net check karo')}
 },
 opts:function(uid){
 V.mOpen('Options',
 '<div class="rrow" onclick="Profile.restrict(\''+uid+'\')"> Restrict</div>'
 +'<div class="rrow" style="color:var(--dn)" onclick="Profile.block(\''+uid+'\')"><svg><use href=#i-ban></use></svg> Block</div>'
 +'<div class="rrow" onclick="Profile.report(\''+uid+'\')"> Report</div>');
 },
 block:async function(uid){
 V.mClose();
 if(!confirm('Block this user?'))return;
 try{await db.ref('users/'+V.uid+'/blocks/'+uid).set(true)}catch(e){}
 try{if(me.blocks)me.blocks[uid]=true;else me.blocks={}}catch(e){}
 V.toast('success','Blocked');Profile.render(uid);
 },
 unblock:async function(uid){
 try{await db.ref('users/'+V.uid+'/blocks/'+uid).remove()}catch(e){}
 try{if(me.blocks&&me.blocks[uid])delete me.blocks[uid]}catch(e){}
 V.toast('success','Unblocked');Profile.render(uid);
 },
 restrict:function(uid){V.mClose();Privacy.editRestr(uid)},
 report:function(uid){
 V.mClose();
 var rs=['Spam','Harassment','Fake account','Impersonation','Inappropriate content','Other'];
 var h='';
 for(var i=0;i<rs.length;i++)h+='<div class="rrow" onclick="Profile.sendReport(\''+uid+'\',\''+rs[i]+'\')"><span>'+rs[i]+'</span></div>';
 V.mOpen('Report User',h);
 },
 sendReport:async function(uid,r){
 try{await db.ref('reports').push({type:'user',targetId:uid,reason:r,reporterId:V.uid,status:'pending',at:Date.now()})}catch(e){}
 V.mClose();V.toast('success','Reported');
 },
 edit:function(){
 V.mOpen('Edit Profile',
 '<div class="fld"><label class="flbl">Display Name</label><input class="inp" id="edName" maxlength="30" value="'+V.esc(me.displayName||'')+'"></div>'
 +'<div class="fld"><label class="flbl">Username</label><div class="iwrap"><span class="iico">@</span><input class="inp" id="edUname" maxlength="20" value="'+V.esc(me.username||'')+'" oninput="Auth.checkEditUname()"></div><div class="ferr" id="edUnErr"></div><div class="fok" id="edUnOk"> Username available</div><div class="fhint">7-day cooldown · old username 30 days reserved</div></div>'
 +'<div class="fld"><label class="flbl">Bio</label><textarea class="txta" id="edBio" maxlength="150">'+V.esc(me.bio||'')+'</textarea><div class="emobar"><button type="button" class="ebtn" onclick="ChatUI._bioEmo(\'😀\')" aria-label="Emoji grin">😀</button><button type="button" class="ebtn" onclick="ChatUI._bioEmo(\'😂\')" aria-label="Emoji joy">😂</button><button type="button" class="ebtn" onclick="ChatUI._bioEmo(\'❤️\')" aria-label="Emoji heart">❤️</button><button type="button" class="ebtn" onclick="ChatUI._bioEmo(\'🔥\')" aria-label="Emoji fire">🔥</button><button type="button" class="ebtn" onclick="ChatUI._bioEmo(\'👍\')" aria-label="Emoji thumb">👍</button><button type="button" class="ebtn" onclick="ChatUI._bioEmo(\'🎉\')" aria-label="Emoji party">🎉</button></div><div class="ccount"><span id="edBioC">'+(me.bio||'').length+'</span>/150</div></div>'
 +'<div class="fld"><label class="flbl"><svg><use href=#i-link></use></svg> Social Links (optional)</label><div class="sgrid">'
 +'<div class="fld"><label class="flbl"><svg><use href=#i-camera></use></svg> Instagram</label><input class="inp" id="soc_instagram" placeholder="username ya link" value="'+V.esc((me.social&&me.social.instagram&&me.social.instagram.url)||'')+'"></div>'
 +'<div class="fld"><label class="flbl">▶ YouTube</label><input class="inp" id="soc_youtube" placeholder="channel ya link" value="'+V.esc((me.social&&me.social.youtube&&me.social.youtube.url)||'')+'"></div>'
 +'<div class="fld"><label class="flbl"> Telegram</label><input class="inp" id="soc_telegram" placeholder="username ya link" value="'+V.esc((me.social&&me.social.telegram&&me.social.telegram.url)||'')+'"></div>'
 +'<div class="fld"><label class="flbl"><svg><use href=#i-games></use></svg> Discord</label><input class="inp" id="soc_discord" placeholder="invite code ya link" value="'+V.esc((me.social&&me.social.discord&&me.social.discord.url)||'')+'"></div>'
 +'<div class="fld"><label class="flbl">𝕏 X (Twitter)</label><input class="inp" id="soc_x" placeholder="username ya link" value="'+V.esc((me.social&&me.social.x&&me.social.x.url)||'')+'"></div>'
 +'<div class="fld"><label class="flbl"> Facebook</label><input class="inp" id="soc_facebook" placeholder="username ya link" value="'+V.esc((me.social&&me.social.facebook&&me.social.facebook.url)||'')+'"></div>'
 +'<div class="fld" style="grid-column:1/-1"><label class="flbl"><svg><use href=#i-globe></use></svg> Website</label><input class="inp" id="soc_website" placeholder="mysite.com" value="'+V.esc((me.social&&me.social.website&&me.social.website.url)||'')+'"></div>'
 +'</div><div class="fhint">Sirf username likho — link khud ban jayega. Khaali chhodo to remove ho jayega.</div></div>'
 +'<div class="fld"><label class="flbl">Profile Photo</label><button class="btn bg bbk" id="photoBtn" onclick="Profile.pickPhoto()"><svg><use href=#i-camera></use></svg> Choose photo</button><div class="uprog hidden" id="photoProg" style="margin-top:8px"><div class="ubar" style="width:40%"></div></div></div>',
 '<button class="btn bp" onclick="Profile.save()">Save</button>');
 V.g('edBio').addEventListener('input',function(e){V.g('edBioC').textContent=e.target.value.length});
 },
 pickPhoto:function(){
 var i=document.createElement('input');i.type='file';i.accept='image/*';
 i.onchange=async function(){
 var btn=V.g('photoBtn'),prog=V.g('photoProg');
 try{
 if(btn){btn.disabled=true;btn.innerHTML='<svg><use href=#i-clock></use></svg> Uploading...'}
 if(prog)prog.classList.remove('hidden');
 var du=await V.compress(i.files[0],300,600);
 var url=await V.uploadPhoto(du,'profile/'+V.uid+'/avatar.jpg');
 await db.ref('users/'+V.uid+'/profilePhoto').set(url);
 try{db.ref('pubUsers/'+V.uid+'/profilePhoto').set(url).catch(function(){})}catch(e){}
 me.profilePhoto=url;
 V.refreshMe();
 V.toast('success','Photo updated ');
 setTimeout(function(){Profile.render(V.uid)},300);
 }catch(e){V.toast('error',e.message||'Photo failed')}
 if(btn){btn.disabled=false;btn.innerHTML='<svg><use href=#i-camera></use></svg> Choose photo'}
 if(prog)prog.classList.add('hidden');
 };
 i.click();
 },
 save:async function(){
 var name=V.g('edName').value.trim(),bio=V.g('edBio').value.trim();
 var newU=V.g('edUname')?V.g('edUname').value.trim().toLowerCase():me.username;
 if(!name)return V.toast('warning','Name required');
 try{
 if(newU&&newU!==me.username){
 if(!V.uname(newU))return V.toast('error','Invalid username format');
 var ex=await db.ref('usernames/'+newU).get();
 if(ex.exists())return V.toast('error','Username already taken');
 var res=await db.ref('reservedUsernames/'+newU).get();
 if(res.exists()&&res.val().uid!==V.uid&&res.val().until>Date.now())return V.toast('error','Username reserved');
 var last=(await db.ref('users/'+V.uid+'/usernameChangedAt').get()).val()||0;
 if(Date.now()-last<7*86400000)return V.toast('error','Cooldown: 1 change per week');
 var old=me.username;
 await db.ref('usernames/'+newU).set(V.uid);
 await db.ref('reservedUsernames/'+old).set({uid:V.uid,until:Date.now()+30*86400000});
 await db.ref('usernames/'+old).remove();
 await db.ref('users/'+V.uid).update({username:newU,usernameChangedAt:Date.now(),prevUsername:old});
 try{await db.ref('pubUsers/'+V.uid+'/username').set(newU).catch(function(){})}catch(e){}
 try{await db.ref('recoveryCheck/'+V.uid+'/user').set(newU)}catch(e){}
 V.vaultSet(V.uid,{username:newU,updatedAt:Date.now()});
 me.username=newU;
 V.toast('success','Username → @'+newU+' ',4000);
 }
 await db.ref('users/'+V.uid).update({displayName:name,bio:bio});
 try{db.ref('pubUsers/'+V.uid).update({displayName:name,bio:bio,syncedAt:Date.now()}).catch(function(){})}catch(e){}
 /* <svg><use href=#i-link></use></svg>FEATURE: social links save — normalize + clear hone par remove */
 var soc={},_plats=['instagram','youtube','telegram','discord','x','facebook','website'];
 for(var _i=0;_i<_plats.length;_i++){
 var _pk=_plats[_i],_el=V.g('soc_'+_pk);
 if(!_el)continue;
 var _sv=this.socNorm(_pk,_el.value);
 if(_sv)soc[_pk]={url:_sv,visibility:'everyone'};
 }
 try{await db.ref('socialIdx/'+V.uid).set(soc);me.social=soc}catch(se){console.warn('social save:',se)}
 me.displayName=name;me.bio=bio;
 V.mClose();V.toast('success','Profile updated ');
 var tt=V.g('topTitle');if(tt)tt.textContent=name;
 Profile.render(V.uid);
 }catch(e){V.toast('error',V.friendErr(e))}
 },
 /* <svg><use href=#i-link></use></svg>FEATURE: social input normalize — "username" ya "pura link" dono chalega */
 socNorm:function(k,val){
 val=(val||'').trim();
 if(!val)return null;
 val=val.replace(/^@/,'');
 if(/^https?:\/\//i.test(val))return val;
 var pre={instagram:'https://instagram.com/',youtube:'https://youtube.com/@',telegram:'https://t.me/',x:'https://x.com/',facebook:'https://facebook.com/',discord:'https://discord.gg/'}[k];
 return pre?pre+val:('https://'+val);
 }
};
Auth.checkEditUname=function(){
 clearTimeout(Auth._eto2);
 var u=V.g('edUname')?V.g('edUname').value.trim().toLowerCase():'';
 var ok=V.g('edUnOk'),err=V.g('edUnErr');
 if(!ok||!err)return;
 ok.classList.remove('show');err.classList.remove('show');
 if(!u||u===me.username)return;
 if(!V.uname(u)){err.textContent='Invalid format';err.classList.add('show');return}
 Auth._eto2=setTimeout(async function(){
 try{
 var s=await db.ref('usernames/'+u).get();
 if(s.exists()&&s.val()!==V.uid){err.innerHTML='<svg><use href=#i-close></use></svg> Taken';err.classList.add('show')}
 else ok.classList.add('show');
 }catch(e){}
 },450);
};

/* ================= POSTS — parallel ================= */
const Posts={
 photos:[],_song:null,limit:12,
 load:async function(){
 var w=V.g('feedW');if(!w)return;
 w.innerHTML='<div class="skel" style="height:220px;margin-bottom:15px"></div><div class="skel" style="height:220px;margin-bottom:15px"></div>';
 try{
 var s=await db.ref('posts').limitToLast(60).get();
 if(!s.exists()){w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-note></use></svg></div><div class="et">No posts yet</div><div class="ex">Tap <svg><use href=#i-edit></use></svg> to create!</div></div>';return}
 var arr=[];
 s.forEach(function(c){arr.push({id:c.key,val:c.val()})});
 arr.sort(function(a,b){return (b.val.createdAt||0)-(a.val.createdAt||0)});
 arr=arr.slice(0,this.limit);
 var vis=await Promise.all(arr.map(function(a){return Privacy.canViewPost(a.val)}));
 var shown=arr.filter(function(a,i){return vis[i]});
 var cards=await Promise.all(shown.map(function(a){return Posts.card(a.id,a.val)}));
 w.innerHTML='';
 cards.forEach(function(html){w.insertAdjacentHTML('beforeend',html)});
 /* ADS: mid-post inline ads (har 6 posts) + top-of-feed unit */
 /* ADS-REMOVED (v2.8.2-R5): inline feed ads hata diye — Paid Promotion se replace */
 if(!cards.length)w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-lock></use></svg></div><div class="et">No posts to show</div></div>';
 }catch(e){
 w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">Feed load failed</div><div class="ex sm mut">'+V.esc(e.message||'')+'</div></div>';
 }
 },
 imgFallback:function(img){
 var src=img.getAttribute('src')||'';
 if(src.indexOf('data:')===0)return;
 var fb=img.getAttribute('data-fb')||'';
 if(fb&&img.dataset.tried!=='1'){
 img.dataset.tried='1';
 img.src=fb;
 return;
 }
 if(img.dataset.tried==='1')img.dataset.tried='2';
 },
 card:async function(id,p){
 var a=(await V.pubUser(p.userId))||{displayName:'Unknown',username:'?'};
 if(!a.profilePhoto){
 var auto=await Promise.race([V.autoAvatar(p.userId),new Promise(function(res){setTimeout(function(){res(null)},4000)})]);
 if(auto){a.profilePhoto=auto}
 }
 var lk=p.likes&&p.likes[V.uid];
 var sv=p.saves&&p.saves[V.uid];
 var lc=p.likeCount||(p.likes?Object.keys(p.likes).length:0);
 var ph=p.photoRefs||[];
 var pic={everyone:'<svg><use href=#i-globe></use></svg>',followers:'<svg><use href=#i-users></use></svg>',onlyme:'<svg><use href=#i-lock></use></svg>'}[p.privacy]||'<svg><use href=#i-globe></use></svg>';
 var imgs='';
 for(var i=0;i<ph.length;i++){
 var src=V.esc(ph[i]||'');
 var fbUrl='';
 try{fbUrl=V.sbFor('posts').storage.from(VEXA_STORAGE.posts.bucket).getPublicUrl('posts/'+p.userId+'/'+id+'_'+i+'.jpg').data.publicUrl;}catch(e){}
 imgs+='<img src="'+src+'" loading="lazy" data-fb="'+V.esc(fbUrl)+'" onerror="Posts.imgFallback(this)" onclick="Posts.view(this.src)">';
 }
 return '<div class="pcard" id="pc-'+id+'">'
 +(p.promoted&&(!p.promotedUntil||p.promotedUntil>Date.now())?'<div style="padding:6px 2px 0"><span class="pbadge"><svg><use href=#i-send></use></svg> Promoted</span></div>':'')
 +'<div class="phd">'+V.ava(a,'md')+'<div class="pinfo"><div class="pnm" onclick="V.openProfile(\''+p.userId+'\')">'+V.nameB(a)+'</div><div class="ptm">@'+V.esc(a.username||'')+' · '+V.timeAgo(p.createdAt)+' · '+pic+'</div></div><button class="bico" onclick="Posts.opts(\''+id+'\',\''+p.userId+'\')">⋮</button></div>'
 +(p.caption?'<div class="pcap">'+V.htg(V.esc(p.caption))+'</div>':'')
 +(p.song&&p.song.ext?'<div class="psong" onclick="Posts.songPlay(this,\''+id+'\',\''+p.userId+'\',\''+p.song.ext+'\')"><span class="psb">▶</span><span class="pst2"><svg><use href=#i-music></use></svg> '+V.esc(p.song.name||'Original audio')+'</span><span class="peq" aria-hidden="true"><i></i><i></i><i></i></span></div>':'')
 +'<div class="pph n'+Math.max(ph.length,1)+'">'+imgs+'</div>'
 +'<div class="pacts">'
 +'<span class="pab'+(lk?' lk':'')+'" onclick="Posts.like(\''+id+'\',this)"><span class="pi">'+(lk?'<svg><use href=#i-heart></use></svg>':'<svg><use href=#i-hearto></use></svg>')+'</span><span class="lc" onclick="event.stopPropagation();Posts.showLikers(\''+id+'\')" style="cursor:pointer">'+(lc||'')+'</span></span>'
 +'<span class="pab" onclick="Posts.comments(\''+id+'\')"><span class="pi"><svg><use href=#i-chat></use></svg></span><span class="cc">'+(p.commentCount||0)+'</span></span>'
 +'<span class="pab'+(sv?' sv':'')+'" onclick="Posts.save(\''+id+'\',this)"><span class="pi">'+(sv?'<svg><use href=#i-note></use></svg>':'')+'</span></span>'
 +'<span class="pab" onclick="Posts.share(\''+id+'\')"><span class="pi">↗</span></span>'
 +'</div></div>';
 },
 showLikers:async function(id){
 V.mOpen('<svg><use href=#i-heart></use></svg> Likes','<div id="lkL"><div class="spn" style="margin:18px auto"></div></div>');
 var s=await db.ref('likes/'+id).get().catch(function(){return null});
 var list=document.getElementById('lkL');
 if(!list)return;
 if(!s||!s.exists()){list.innerHTML='<div class="empo" style="padding:22px"><div class="ei"><svg><use href=#i-hearto></use></svg></div><div class="et">No likes yet</div></div>';return}
 var total=s.numChildren();
 var h='<div class="stit" style="margin:0 0 8px">Total: '+total+' likes</div>';
 list.innerHTML=h;
 s.forEach(function(c){
 var uid=c.key;
 V.pubUser(uid).then(function(us){
 var u=us||{displayName:'User',username:'?'};
 var row=document.createElement('div');
 row.className='urow';
 row.innerHTML=V.ava(u,'sm')+'<div class="uinf"><div class="unm">'+V.nameB(u)+'</div><div class="uun">@'+(u.username||'')+'</div></div>';
 list.appendChild(row);
 });
 });
 },
 like:async function(id,el){
 try{
 var r=db.ref('likes/'+id+'/'+V.uid);
 var ex=(await r.get()).exists();
 if(ex)await r.remove();
 else{
 await r.set(true);
 var o=(await db.ref('posts/'+id+'/userId').get()).val();
 if(o&&o!==V.uid)db.ref('notifs/'+o+'/notifications').push({type:'like',from:V.uid,fromName:me.displayName,postId:id,read:false,at:Date.now()});
 }
 await db.ref('posts/'+id+'/likeCount').transaction(function(n){return (n||0)+(ex?-1:1)});
 var n=(await db.ref('posts/'+id+'/likeCount').get()).val()||0;
 var on=el.classList.toggle('lk');
 el.querySelector('.pi').innerHTML=on?'<svg><use href=#i-heart></use></svg>':'<svg><use href=#i-hearto></use></svg>';
 el.querySelector('.lc').textContent=n||'';
 }catch(e){V.toast('error',V.friendErr(e))}
 },
 save:async function(id,el){
 try{
 var r=db.ref('savedIdx/'+V.uid+'/'+id);
 var ex=(await r.get()).exists();
 if(ex){await r.remove();V.toast('info','Removed')}
 else{await r.set(true);V.toast('success','Saved <svg><use href=#i-note></use></svg>')}
 var on=el.classList.toggle('sv');
 el.querySelector('.pi').innerHTML=on?'<svg><use href=#i-note></use></svg>':'';
 }catch(e){V.toast('error',V.friendErr(e))}
 },
 share:async function(id){
 var url=location.origin+location.pathname+'#post='+id;
 if(navigator.share){try{await navigator.share({title:'VEXA Post',url:url})}catch(e){}}
 else V.copy(url,'Link copied');
 },
 view:function(u){V.mOpen('Photo','<img src="'+u+'" style="width:100%;border-radius:10px">')},
 /* ═══ <svg><use href=#i-music></use></svg> POST SONG (Insta-style) — post ke saath audio attach karo ═══ */
 _songAud:null,
 songRowPaint:function(){
 var t=V.g('cmpSongT'),s=V.g('cmpSongS');
 if(!t)return;
 if(this._song){t.innerHTML='<svg><use href=#i-music></use></svg> '+this._song.name;s.innerHTML=(this._song.size/1048576).toFixed(2)+'MB — publish par upload hoga'}
 else{t.innerHTML='<svg><use href=#i-music></use></svg> Add Song';s.innerHTML='Insta jaisa — post ke saath audio chuno'}
 },
 songPick:function(){
 var self=this;
 var lib='';
 var loc=(window.Music&&Music.local)||[];
 if(loc.length){
 lib='<div class="stit" style="margin:0 0 8px"><svg><use href=#i-folder></use></svg> Meri Library — '+loc.length+' song(s)</div><div class="sndgrid">';
 for(var i=0;i<Math.min(loc.length,30);i++){
 var s=loc[i];
 lib+='<div class="sndc" onclick="Posts.songLib('+s.id+')"><span class="sndp"><svg><use href=#i-music></use></svg></span><span class="sndnm">'+V.esc(String(s.name||'song').replace(/\.[^.]+$/,''))+'</span></div>';
 }
 lib+='</div><div class="snote mt8">Library = <svg><use href=#i-music></use></svg> Music Player me add kiye gaye songs</div>';
 }else{
 lib='<div class="snote mb8"> Library khaali — <svg><use href=#i-music></use></svg> Music Player me songs add karo, ya niche upload karo</div>';
 }
 var h='<div class="stit" style="margin-top:0"><svg><use href=#i-music></use></svg> Post Song — Insta style</div>'
 +(this._song?'<div class="snote"> Selected: <b>'+V.esc(this._song.name)+'</b> <a onclick="Posts.songRemove()"><svg><use href=#i-close></use></svg> Hatao</a></div>':'')
 +lib
 +'<div class="stit"><svg><use href=#i-upload></use></svg> Naya audio upload (max 2.8MB)</div>'
 +'<button type="button" class="btn bp bbk" onclick="document.getElementById(\'psFile\').click()"><svg><use href=#i-music></use></svg> Audio file chuno</button>'
 +'<input type="file" id="psFile" accept="audio/*" class="hidden" onchange="Posts.songFile(this)">';
 V.mOpen('<svg><use href=#i-music></use></svg> Add Song',h);
 },
 songLib:function(id){
 var s=(window.Music&&Music.local||[]).find(function(x){return x.id===id});
 if(!s)return V.toast('error','Song library me nahi mila');
 this._song={name:String(s.name||'song').replace(/\.[^.]+$/,''),blob:s.blob,size:(s.blob&&s.blob.size)||0};
 V.mClose();this.songRowPaint();V.toast('success','<svg><use href=#i-music></use></svg> Song selected: '+this._song.name);
 },
 songFile:function(inp){
 var f=inp.files&&inp.files[0];
 if(!f)return;
 if(f.size>this.RMB){V.toast('error','Audio 2.8MB se bada hai — chhota clip lo');inp.value='';return}
 this._song={name:f.name.replace(/\.[^.]+$/,''),blob:f,size:f.size};
 inp.value='';
 V.mClose();this.songRowPaint();V.toast('success','<svg><use href=#i-music></use></svg> Song selected: '+this._song.name);
 },
 songRemove:function(){this._song=null;this.songRowPaint();V.mClose();V.toast('info','Song hata diya')},
 songPlay:function(el,pid,uid,ext){
 var A=this._songAud;
 if(A&&!A.paused&&el._playing){A.pause();el.classList.remove('on');el.querySelector('.psb').textContent='▶';el._playing=false;return}
 if(A)A.pause();
 try{
 if(!el._url){el._url=V.sbFor('guilds').storage.from(VEXA_STORAGE.guilds.bucket).getPublicUrl('guilds/songs/'+uid+'/'+pid+'.'+ext).data.publicUrl}
 if(!this._songAud)this._songAud=new Audio();
 A=this._songAud;
 if(A.src!==el._url)A.src=el._url;
 A.play().catch(function(){V.toast('warning','▶ Tap again',1600)});
 el.classList.add('on');el.querySelector('.psb').textContent='';el._playing=true;
 var done=function(){el.classList.remove('on');var b=el.querySelector('.psb');if(b)b.textContent='▶';el._playing=false};
 A.onended=done;A.onerror=done;
 }catch(e){V.toast('error','Song play fail')}
 },
 opts:function(id,owner){
 var own=(owner===V.uid);
 var h=own?
 '<div class="rrow" onclick="Posts.editCap(\''+id+'\')"><svg><use href=#i-edit></use></svg> Edit caption</div><div class="rrow" onclick="Promo.offer(\'post\',\''+id+'\')"><svg><use href=#i-send></use></svg> Paid Promotion</div><div class="rrow" style="color:var(--dn)" onclick="Posts.del(\''+id+'\')"><svg><use href=#i-trash></use></svg> Delete</div>':
 '<div class="rrow" style="color:var(--dn)" onclick="Posts.report(\''+id+'\')"> Report</div>';
 V.mOpen('Post options',h);
 },
 editCap:async function(id){
 V.mClose();
 var o=(await db.ref('posts/'+id+'/userId').get().catch(function(){return null}));
 if(!o||o.val()!==V.uid)return V.toast('error','Sirf apna post edit kar sakte ho');
 var cap=(await db.ref('posts/'+id+'/caption').get().catch(function(){return null}));
 V.mOpen('Edit Caption','<textarea class="txta" id="ecT" maxlength="500">'+V.esc((cap&&cap.val())||'')+'</textarea>','<button class="btn bp" onclick="Posts.saveCap(\''+id+'\')">Save</button>');
 },
 saveCap:async function(id){
 var v=V.g('ecT').value.trim();
 await db.ref('posts/'+id).update({caption:v,hashtags:(v.match(/#[\w]+/g)||[]).map(function(h){return h.toLowerCase()}),edited:true});
 V.mClose();V.toast('success','Updated');Posts.load();
 },
 del:async function(id){
 V.mClose();
 var o=(await db.ref('posts/'+id+'/userId').get().catch(function(){return null}));
 if(!o||o.val()!==V.uid)return V.toast('error','Sirf apna post delete kar sakte ho');
 if(!confirm('Delete this post?'))return;
 try{
 /* SONG-FIX: post song file bhi guild bucket se remove */
 var sg=null;
 try{sg=(await db.ref('posts/'+id+'/song').get()).val()}catch(e){}
 if(sg&&sg.ext){try{await V.sbFor('guilds').storage.from(VEXA_STORAGE.guilds.bucket).remove(['guilds/songs/'+o.val()+'/'+id+'.'+sg.ext])}catch(e){}}
 await db.ref('posts/'+id).remove();
 await db.ref('likes/'+id).remove();
 await db.ref('users/'+V.uid+'/posts/'+id).remove();
 db.ref('users/'+V.uid+'/postCount').transaction(function(n){return Math.max(0,(n||1)-1)});
 V.toast('success','Deleted');Posts.load();
 }catch(e){V.toast('error',V.friendErr(e))}
 },
 report:function(id){
 V.mClose();
 var rs=['Spam','Harassment','Fake account','Inappropriate content','Other'];
 var h='';
 for(var i=0;i<rs.length;i++)h+='<div class="rrow" onclick="Posts.sendRep(\''+id+'\',\''+rs[i]+'\')"><span>'+rs[i]+'</span></div>';
 V.mOpen('Report Post',h);
 },
 sendRep:async function(id,r){
 try{await db.ref('reports').push({type:'post',targetId:id,reason:r,reporterId:V.uid,status:'pending',at:Date.now()})}catch(e){}
 V.mClose();V.toast('success','Reported');
 },
 comments:function(id){
 V.mOpen('Comments','<div id="cmTotal" class="stit" style="margin:0 0 8px"><svg><use href=#i-chat></use></svg> Loading…</div><div id="cmL"><div class="spn" style="margin:18px auto"></div></div>'
 +'<div class="emobar"><button type="button" class="ebtn" onclick="ChatUI._cmEmo(\'😀\')" aria-label="Emoji grin">😀</button><button type="button" class="ebtn" onclick="ChatUI._cmEmo(\'😂\')" aria-label="Emoji joy">😂</button><button type="button" class="ebtn" onclick="ChatUI._cmEmo(\'❤️\')" aria-label="Emoji heart">❤️</button><button type="button" class="ebtn" onclick="ChatUI._cmEmo(\'🔥\')" aria-label="Emoji fire">🔥</button><button type="button" class="ebtn" onclick="ChatUI._cmEmo(\'👍\')" aria-label="Emoji thumb">👍</button><button type="button" class="ebtn" onclick="ChatUI._cmEmo(\'🎉\')" aria-label="Emoji party">🎉</button></div>' +'<div style="display:flex;gap:8px;margin-top:13px"><input class="inp" id="cmI" placeholder="Add a comment..." maxlength="300"><button class="bico ok" id="cmS"><svg><use href=#i-send></use></svg></button></div>');
 var list=V.g('cmL');
 try{if(V._cmUnsub){V._cmUnsub();V._cmUnsub=null}}catch(e){}
 var cbn=db.ref('comments/'+id).on('value',async function(s){
 var tot=document.getElementById('cmTotal');
 if(tot)tot.innerHTML='<svg><use href=#i-chat></use></svg> Total: '+s.numChildren()+' comments';
 if(!s.exists()){list.innerHTML='<div class="empo" style="padding:22px"><div class="ei"><svg><use href=#i-chat></use></svg></div><div class="et">No comments yet</div></div>';return}
 var arr=[];
 s.forEach(function(c){arr.push({cid:c.key,val:c.val()})});
 arr.sort(function(a,b){return (a.val.at||0)-(b.val.at||0)});
 /* PERF: users parallel — pehle loop me sequential await tha */
 var us=await Promise.all(arr.map(function(x){return V.pubUser(x.val.uid)}));
 var h='';
 for(var i=0;i<arr.length;i++){
 var c=arr[i].val,cid=arr[i].cid;
 var u=us[i]||{displayName:c.name||'User'};
 var clk=c.likes&&c.likes[V.uid];
 h+='<div class="cmt">'+V.ava(u,'sm')+'<div style="flex:1;min-width:0"><div class="cmtb"><div class="cmtn" onclick="V.openProfile(\''+c.uid+'\')">'+V.nameB(u)+'</div><div>'+V.esc(c.text)+'</div></div><div class="cmta"><span class="clk'+(clk?' lk':'')+'" onclick="Posts.cLike(\''+id+'\',\''+cid+'\',this)">'+(clk?'<svg><use href=#i-heart></use></svg>':'<svg><use href=#i-hearto></use></svg>')+' '+(c.likes?Object.keys(c.likes).length:'')+'</span>'+(c.uid===V.uid?'<span style="color:var(--dn)" onclick="Posts.cDel(\''+id+'\',\''+cid+'\')">Delete</span>':'<span onclick="Posts.sendRepC(\''+c.uid+'\',\'Reported\')">Report</span>')+'</div></div></div>';
 }
 list.innerHTML=h;
 });
 V._cmUnsub=function(){db.ref('comments/'+id).off('value',cbn)};
 V.g('cmS').onclick=async function(){
 var t=V.g('cmI').value.trim();
 if(!t)return;
 V.g('cmI').value='';
 await db.ref('comments/'+id).push({uid:V.uid,name:me.displayName,text:t,at:firebase.database.ServerValue.TIMESTAMP});
 db.ref('posts/'+id+'/commentCount').transaction(function(n){return (n||0)+1});
 var o=(await db.ref('posts/'+id+'/userId').get().catch(function(){return null}));
 var ow=o&&o.val();
 if(ow&&ow!==V.uid)db.ref('notifs/'+ow+'/notifications').push({type:'comment',from:V.uid,fromName:me.displayName,postId:id,text:t.slice(0,50),read:false,at:Date.now()});
 };
 },
 sendRepC:function(uid,msg){V.toast('info',msg)},
 cLike:async function(pid,cid,el){
 var r=db.ref('comments/'+pid+'/'+cid+'/likes/'+V.uid);
 var ex=(await r.get()).exists();
 if(ex)await r.remove();else await r.set(true);
 el.classList.toggle('lk');
 },
 cDel:async function(pid,cid){
 await db.ref('comments/'+pid+'/'+cid).remove();
 db.ref('posts/'+pid+'/commentCount').transaction(function(n){return Math.max(0,(n||1)-1)});
 },
 compose:function(){
 this.photos=[];this._song=null;
 V.mOpen('Create Post',
 '<div class="pgrid" id="cmpG"><div class="pgadd" onclick="Posts.pick()"><span style="font-size:23px">＋</span>Add photo</div></div>'
 +'<div class="uprog hidden" id="cmpP"><div class="ubar" id="cmpB"></div></div>'
 +'<div class="songrow" id="cmpSong" onclick="Posts.songPick()" role="button" tabindex="0"><span class="sri"><svg><use href=#i-music></use></svg></span><div class="srf"><div class="srt" id="cmpSongT"><svg><use href=#i-music></use></svg> Add Song</div><div class="srs" id="cmpSongS">Insta jaisa — post ke saath audio chuno</div></div><span class="sra">›</span></div>'
 +'<div class="fld"><textarea class="txta" id="cmpC" placeholder="Write a caption... use #hashtags" maxlength="500"></textarea><div class="ccount"><span id="cmpCc">0</span>/500</div></div>'
 +'<div class="fld"><label class="flbl">Privacy</label><div class="seg" id="cmpPr"><div class="sgi sel" data-v="everyone"><svg><use href=#i-globe></use></svg> Everyone</div><div class="sgi" data-v="followers"><svg><use href=#i-users></use></svg> Followers</div><div class="sgi" data-v="onlyme"><svg><use href=#i-lock></use></svg> Only Me</div></div></div>',
 '<button class="btn bg" onclick="Posts.draft()"><svg><use href=#i-file></use></svg> Draft</button><button class="btn bp" id="cmpGo" onclick="Posts.publish()">Post</button>');
 V.g('cmpC').addEventListener('input',function(e){V.g('cmpCc').textContent=e.target.value.length});
 document.querySelectorAll('#cmpPr .sgi').forEach(function(el){
 el.onclick=function(){document.querySelectorAll('#cmpPr .sgi').forEach(function(x){x.classList.remove('sel')});el.classList.add('sel')};
 });
 },
 pick:function(){
 var self=this;
 var i=document.createElement('input');
 i.type='file';i.accept='image/*';i.multiple=true;
 i.onchange=async function(){
 for(var k=0;k<i.files.length;k++){
 if(self.photos.length>=4){V.toast('warning','Max 4 photos');break}
 try{self.photos.push(await V.compress(i.files[k],300))}
 catch(e){V.toast('error',e.message)}
 }
 self.cmpGrid();
 };
 i.click();
 },
 cmpGrid:function(){
 var g=V.g('cmpG');if(!g)return;
 var h='';
 for(var i=0;i<this.photos.length;i++)h+='<div class="pgi"><img src="'+this.photos[i]+'"><div class="pgrm" onclick="Posts.rmPh('+i+')"></div></div>';
 if(this.photos.length<4)h+='<div class="pgadd" onclick="Posts.pick()"><span style="font-size:23px">＋</span>Add</div>';
 g.innerHTML=h;
 },
 rmPh:function(i){this.photos.splice(i,1);this.cmpGrid()},
 publish:async function(){
 var cap=V.g('cmpC').value.trim();
 var sel=document.querySelector('#cmpPr .sgi.sel');
 var pr=(sel&&sel.dataset.v)||'everyone';
 if(!this.photos.length)return V.toast('warning','Add at least 1 photo');
 var b=V.g('cmpGo');
 b.disabled=true;b.textContent='Posting...';
 V.g('cmpP').classList.remove('hidden');
 try{
 var pid=db.ref('posts').push().key;
 var urls=[];
 var songMeta=null;
 for(var i=0;i<this.photos.length;i++){
 V.g('cmpB').style.width=Math.round((i+1)/this.photos.length*100)+'%';
 /* POST-FIX: post images ab vexa-posts project (project-2) me — user spec */
 urls.push(await V.uploadPhoto(this.photos[i],'posts/'+V.uid+'/'+pid+'_'+i+'.jpg','posts'));
 }
 /* SONG-FIX: post song guild bucket me upload (audio — mime null wala bucket) */
 if(this._song&&this._song.blob){
 V.g('cmpB').style.width='90%';
 var sext=V.audExt(this._song.blob.type,this._song.name);
 try{
 /* v7.3.1 GUILD-ROUTE FIX: song Supabase project-3 (vexa-chat-guild) me — guilds/songs/ prefix (songUrl render line-3310 + songDel line-3348 ISI path ko expect karte hain; pehle store param missing tha → image-only vexa-media → invalid_mime_type reject) */
 await V.uploadVideo(this._song.blob,'guilds/songs/'+V.uid+'/'+pid+'.'+sext,null,'guilds');
 songMeta={name:(this._song.name||'Song').slice(0,80),ext:sext,size:this._song.size||0};
 }catch(se){console.warn('song upload fail',se)}
 }
 var postData={userId:V.uid,title:cap.slice(0,60),caption:cap,photoRefs:urls,postUrl:urls[0]||'',privacy:pr,hashtags:(cap.match(/#[\w]+/g)||[]).map(function(h){return h.toLowerCase()}),createdAt:firebase.database.ServerValue.TIMESTAMP,commentCount:0,likeCount:0};
 if(songMeta)postData.song=songMeta;
 await db.ref('posts/'+pid).set(postData);
 await db.ref('users/'+V.uid+'/posts/'+pid).set({
 title:postData.title,
 caption:cap,
 privacy:pr,
 postUrl:postData.postUrl,
 photoRefs:urls,
 song:songMeta||null,
 createdAt:firebase.database.ServerValue.TIMESTAMP
 });
 db.ref('users/'+V.uid+'/postCount').transaction(function(n){return (n||0)+1});
 V.mClose();V.toast('success','Post published! <svg><use href=#i-gift></use></svg>'+(songMeta?' <svg><use href=#i-music></use></svg>':''));this._song=null;Posts.load();
 }catch(e){
 V.toast('error','Post failed: '+(e.message||'error'),6000);
 b.disabled=false;b.textContent='Post';
 }
 },
 draft:function(){
 var cap=V.g('cmpC').value.trim();
 if(!cap&&!this.photos.length)return V.toast('warning','Nothing to save');
 var sel=document.querySelector('#cmpPr .sgi.sel');
 db.ref('users/'+V.uid+'/draft').set({caption:cap,privacy:(sel&&sel.dataset.v)||'everyone',updatedAt:Date.now()});
 V.mClose();V.toast('success','Draft saved');
 },
 /* ═══ <svg><use href=#i-reel></use></svg> REELS — posts ke andar reel support (user spec: Supabase 2.8MB limit,
 reels ka apna alag database node `reels/` + storage folder `reels/`) ═══ */
 RMB:Math.round(2.8*1024*1024),
 tabSet:function(t){
 this._ptab=t||'posts';
 document.querySelectorAll('#postTabs .sgi').forEach(function(x){x.classList.toggle('sel',x.dataset.t===(t||'posts'))});
 var f=V.g('feedW'),r=V.g('reelW');
 if(t==='reels'){ if(f)f.classList.add('hidden'); if(r){r.classList.remove('hidden');Reels.load()} }
 else{ if(f)f.classList.remove('hidden'); if(r)r.classList.add('hidden'); this.load() }
 },
 fabTap:function(){ if(this._ptab==='reels')this.reelCompose(); else this.compose() },
 reelCompose:function(){
 this._reel=null;
 V.mOpen('<svg><use href=#i-reel></use></svg> Reel Banao',
 '<div class="pgadd" id="relP" onclick="Posts.reelPick()" style="height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px"><span style="font-size:34px"><svg><use href=#i-reel></use></svg></span><span style="font-size:12.5px;font-weight:700">Video choose karo</span><span class="mut" style="font-size:11px">MP4/WebM · max 60MB (Fix SQL ke baad 250MB) · ≤90 sec</span></div>'
 +'<div class="uprog hidden" id="relProg"><div class="ubar" id="relBar"></div></div>'
 +'<div class="fld"><textarea class="txta" id="relCap" placeholder="Reel caption... use #hashtags" maxlength="300"></textarea></div>'
 +'<div class="fld"><label class="flbl">Privacy</label><div class="seg" id="relPr"><div class="sgi sel" data-v="everyone"><svg><use href=#i-globe></use></svg> Everyone</div><div class="sgi" data-v="followers"><svg><use href=#i-users></use></svg> Followers</div><div class="sgi" data-v="onlyme"><svg><use href=#i-lock></use></svg> Only Me</div></div></div>',
 '<button class="btn bg" onclick="V.mClose()">Cancel</button><button class="btn bp" id="relGo" onclick="Posts.reelPublish()"><svg><use href=#i-reel></use></svg> Reel post karo</button>');
 document.querySelectorAll('#relPr .sgi').forEach(function(el){
 el.onclick=function(){document.querySelectorAll('#relPr .sgi').forEach(function(x){x.classList.remove('sel')});el.classList.add('sel')};
 });
 },
 reelPick:function(){
 var self=this;
 var i=document.createElement('input');
 i.type='file';i.accept='video/mp4,video/webm,video/*';
 i.onchange=async function(){
 var f=i.files&&i.files[0];
 if(!f)return;
 /* v7.2.0 REEL-FIX: "Video read fail" AB FATAL NAHI — pehle metadata load fail
 (.mov/HEVC/3gp jo browser decode nahi kar pata) par poora pick reject ho jata
 tha. Ab: duration mila to 90s check, na mila to bhi upload chalne do (backend
 ko file ka parwah nahi). Compress fail par bhi ORIGINAL upload hota hai. */
 var dur=0;
 try{
 dur=await new Promise(function(res){
 var v=document.createElement('video');v.preload='metadata';
 var u=URL.createObjectURL(f);
 v.onloadedmetadata=function(){URL.revokeObjectURL(u);res(v.duration||0)};
 v.onerror=function(){URL.revokeObjectURL(u);res(0)};
 setTimeout(function(){try{URL.revokeObjectURL(u)}catch(te){}res(0)},8000);
 try{v.load()}catch(le){}
 v.src=u;
 });
 }catch(e){dur=0}
 if(dur>90){V.toast('error','Reel max 90 sec hai — ye '+Math.round(dur)+'s ka hai');return}
 var out=f,comp=false;
 if(f.size>self.RMB){
 var p0=V.g('relP');
 if(p0)p0.innerHTML='<span style="font-size:34px">⏳</span><span style="font-size:12.5px;font-weight:700">Video compress ho raha hai…</span><span class="mut" style="font-size:11px" id="relCp">0% — thoda time lagega</span>';
 var cblob=null;
 try{cblob=await self.compressVideo(f,function(pct){
 var cp=V.g('relCp');if(cp)cp.textContent=Math.round(pct)+'% — video chhota kiya ja raha hai';
 })}catch(ce){console.warn('compress skip:',ce)}
 if(cblob){
 out=cblob;comp=true;
 V.toast('success','Video compress ho gaya: '+(f.size/1048576).toFixed(1)+'MB → '+(out.size/1048576).toFixed(2)+'MB');
 }else{
 V.toast('info','Compress possible nahi tha — ORIGINAL video upload ho raha hai',4000);
 }
 }
 var nm=out.name||f.name||'reel';
 if(comp)nm=(f.name||'reel').replace(/\.[^.]+$/,'')+'.'+V.vidExt(out.type||f.type);
 if(!/\.[a-z0-9]{2,5}$/i.test(nm))nm+='.'+V.vidExt(out.type||f.type);
 try{ if(!(out instanceof File)&&window.File)out=new File([out],nm,{type:out.type||f.type||'video/webm'}) }catch(e){}
 self._reel={file:out,dur:Math.round(dur),ext:V.vidExt(out.type||f.type)};
 var p=V.g('relP');
 if(p)p.innerHTML='<span style="font-size:34px">🎬</span><span style="font-size:12.5px;font-weight:700">'+V.esc(nm)+'</span><span class="mut" style="font-size:11px">'+(out.size/1048576).toFixed(2)+'MB · '+(dur?Math.round(dur)+'s':'—')+((comp)?' · compressed':'')+'</span>';
 };
 i.click();
 },
 /* v6.4.2 UPLOAD-FIX: client-side reel compression — video ko chhote canvas (≤480px)
 pe draw karke MediaRecorder se VP8/Opus webm re-encode. Real-time record hota hai
 (60s reel ≈ ~60s), onProgress se % milta hai. Na fit ho to ek 360p retry pass.
 Return: chhota Blob, ya null (compress impossible / abhi bhi bada). */
 compressVideo:async function(file,onProg,targetMB,maxW){
 try{
 if(!window.MediaRecorder||!(HTMLCanvasElement.prototype&&HTMLCanvasElement.prototype.captureStream))return null;
 var TM=targetMB||2.6,MW=maxW||480;
 var u=URL.createObjectURL(file);
 var v=document.createElement('video');
 v.playsInline=true;v.preload='auto';v.src=u;
 v.style.cssText='position:fixed;left:-1000px;top:0;width:320px;height:180px;opacity:.01;pointer-events:none';
 document.body.appendChild(v);
 var done=false;
 function cleanup(){try{URL.revokeObjectURL(u)}catch(e){}try{v.pause()}catch(e2){}try{v.removeAttribute('src');v.load()}catch(e3){}try{v.remove()}catch(e4){}}
 /* v7.2.0: metadata fail/timeout AB throw nahi karta — video decode nahi ho
 paya to null return (reelPick original file upload kar dega, error nahi aayega) */
 await new Promise(function(res){
 v.onloadedmetadata=function(){res()};
 v.onerror=function(){res()};
 setTimeout(function(){res()},15000);
 });
 if(!v.videoWidth){cleanup();return null}
 var vw=v.videoWidth||480,vh=v.videoHeight||854,dur=v.duration||0;
 if(!dur||!isFinite(dur))dur=30;
 var sc=Math.min(1,MW/vw);
 var cw=Math.max(2,Math.round(vw*sc/2)*2),ch=Math.max(2,Math.round(vh*sc/2)*2);
 var c=document.createElement('canvas');c.width=cw;c.height=ch;
 var cx=c.getContext('2d');
 var outBps=Math.max(110000,Math.floor((TM*1048576*8)/Math.max(3,dur))-56000);
 var mts=['video/webm;codecs=vp8,opus','video/webm;codecs=vp9,opus','video/webm;codecs=h264,opus','video/webm','video/mp4'];
 var mime='';
 for(var mi=0;mi<mts.length;mi++){if(MediaRecorder.isTypeSupported(mts[mi])){mime=mts[mi];break}}
 if(!mime){cleanup();return null}
 var cs=c.captureStream(30);
 try{
 var es=v.captureStream?v.captureStream():(v.mozCaptureStream?v.mozCaptureStream():null);
 if(es){var at=es.getAudioTracks();if(at&&at.length)cs.addTrack(at[0])}
 }catch(e){}
 var chunks=[];
 var rec=new MediaRecorder(cs,{mimeType:mime,videoBitsPerSecond:outBps,audioBitsPerSecond:48000});
 rec.ondataavailable=function(e){if(e.data&&e.data.size)chunks.push(e.data)};
 var fin=new Promise(function(res){
 rec.onstop=function(){try{res(new Blob(chunks,{type:(mime.split(';')[0])||'video/webm'}))}catch(e){res(null)}}
 });
 function draw(){
 if(done)return;
 try{cx.drawImage(v,0,0,cw,ch)}catch(e){}
 if(onProg)try{onProg(Math.min(99,(v.currentTime/(dur||1))*100))}catch(e2){}
 requestAnimationFrame(draw);
 }
 try{await v.play()}catch(e0){try{v.muted=true;await v.play()}catch(e1){cleanup();return null}}
 rec.start(1000);
 requestAnimationFrame(draw);
 await new Promise(function(res){
 var to=setTimeout(res,(dur+8)*1000);
 v.onended=function(){clearTimeout(to);setTimeout(res,350)};
 });
 done=true;
 try{rec.stop()}catch(e){}
 var blob=await fin;
 cleanup();
 if(!blob||!blob.size)return null;
 if(blob.size>TM*1048576&&cw>360){
 var smaller=await this.compressVideo(blob,onProg,TM*0.8,360);
 if(smaller&&smaller.size<=TM*1048576)return smaller;
 return null;
 }
 return blob;
 }catch(e){
 done=true;
 console.warn('compressVideo fail:',e);
 return null;
 }
 },
 reelThumb:async function(file){
 /* first-frame → JPEG dataURL (thumb grid ke liye) */
 var u=URL.createObjectURL(file);
 try{
 var v=document.createElement('video');
 v.muted=true;v.playsInline=true;v.preload='auto';v.src=u;
 await new Promise(function(res,rej){v.onloadeddata=function(){try{v.currentTime=Math.min(0.1,(v.duration||1)/3)}catch(e){}res()} ;v.onerror=function(){rej(new Error('thumb fail'))}});
 await new Promise(function(res){setTimeout(res,350)});
 var c=document.createElement('canvas');
 var w=Math.min(540,v.videoWidth||540),h=Math.round(w*(v.videoHeight||960)/(v.videoWidth||540));
 c.width=w;c.height=h;
 c.getContext('2d').drawImage(v,0,0,w,h);
 return c.toDataURL('image/jpeg',0.72);
 }finally{ try{URL.revokeObjectURL(u)}catch(e){} }
 },
 reelPublish:async function(){
 if(!this._reel)return V.toast('warning','Pehle video choose karo (max 2.8MB)');
 var cap=V.g('relCap').value.trim();
 var sel=document.querySelector('#relPr .sgi.sel');
 var pr=(sel&&sel.dataset.v)||'everyone';
 var b=V.g('relGo');
 b.disabled=true;b.textContent='Uploading…';
 V.g('relProg').classList.remove('hidden');
 try{
 var rid=db.ref('reels').push().key;
 V.g('relBar').style.width='20%';
 var thumb='';
 try{ thumb=await this.reelThumb(this._reel.file) }catch(e){ console.warn('thumb skip',e) }
 V.g('relBar').style.width='40%';
 var ext=this._reel.ext||V.vidExt(this._reel.file.type);
 /* v7.3.1 REEL-ROUTE FIX (USER BUG): video Supabase project-3 (vexa-chat-guild) me — 'guilds' store param AB pass hota hai. Pehle store MISSING tha → sbFor(undefined)=sb → project-1 vexa-media (image-only!) → invalid_mime_type → FB fallback → "dono ne reject". Live test: guilds bucket video/mp4+webm anon-upload PASS. Path guilds/reels/... — reelDel (line-4040) + list (line-6874) isi ko expect karte hain */
 var vurl=await V.uploadVideo(this._reel.file,'guilds/reels/'+V.uid+'/'+rid+'.'+ext,null,'guilds');
 V.g('relBar').style.width='85%';
 var turl='';
 if(thumb){
 try{ turl=await V.uploadPhoto(thumb,'guilds/reels/'+V.uid+'/'+rid+'_thumb.jpg','guilds') }catch(e){ console.warn('thumb up fail',e) }
 }
 V.g('relBar').style.width='100%';
 var rd={userId:V.uid,caption:cap,title:cap.slice(0,60),videoUrl:vurl,thumbUrl:turl,
 size:this._reel.file.size,duration:this._reel.dur||0,privacy:pr,ext:ext,
 hashtags:(cap.match(/#[\w]+/g)||[]).map(function(h){return h.toLowerCase()}),
 createdAt:firebase.database.ServerValue.TIMESTAMP,likeCount:0,commentCount:0};
 await db.ref('reels/'+rid).set(rd);
 try{ await db.ref('users/'+V.uid+'/reels/'+rid).set({caption:cap,thumbUrl:turl,videoUrl:vurl,privacy:pr,createdAt:Date.now()}) }catch(e){}
 V.mClose();V.toast('success','<svg><use href=#i-reel></use></svg> Reel published!');
 this._reel=null;
 this.tabSet('reels');
 }catch(e){
 V.toast('error','Reel fail: '+(e.message||'error'),6000);
 if(b){b.disabled=false;b.innerHTML='<svg><use href=#i-reel></use></svg> Reel post karo'}
 }
 },
 tabGrid:function(uid){Profile.ptab('posts',V.g('ptbPosts'));this.grid(uid)},
 grid:async function(uid){
 var g=V.g('pGrid');if(!g)return;
 g.innerHTML='<div class="skel" style="height:100px;margin:10px"></div>';
 try{
 var s=await db.ref('users/'+uid+'/posts').limitToLast(24).get();
 if(!s.exists()){g.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-camera></use></svg></div><div class="et">No posts</div></div>';return}
 var arr=[];
 s.forEach(function(c){arr.push({id:c.key,val:c.val()})});
 arr.reverse();
 /* PROFILE-GRID (user request): like/comment counts users index me nahi hote —
 posts/<pid> parallel reads (max 24) → Instagram-style overlay */
 var full=await Promise.all(arr.map(function(a){return db.ref('posts/'+a.id).get().catch(function(){return null})}));
 var vis=await Promise.all(full.map(function(x,i){var r=(x&&x.val())||arr[i].val;return Privacy.canViewPost(r).catch(function(){return true})}));
 var cells='';
 for(var i=0;i<arr.length;i++){
 var p=arr[i].val,pid=arr[i].id,r=(full[i]&&full[i].val())||p;
 if(!vis[i])continue;
 if((r.privacy||p.privacy)==='onlyme'&&uid!==V.uid)continue;
 var ph=[];
 if(p.postUrl)ph.push(p.postUrl);
 if(p.photoRefs&&p.photoRefs.length)ph=ph.concat(p.photoRefs);
 if(!ph.length)continue;
 var fbUrl='';
 try{fbUrl=V.sbFor('posts').storage.from(VEXA_STORAGE.posts.bucket).getPublicUrl('posts/'+uid+'/'+pid+'_0.jpg').data.publicUrl;}catch(e){}
 var src=V.esc(ph[0]);
 var lc=r.likeCount||(r.likes?Object.keys(r.likes).length:0)||0;
 var cc=r.commentCount||0;
 var prB=(r.promoted&&(!r.promotedUntil||r.promotedUntil>Date.now()))?'<span class="pbadge"><svg><use href=#i-send></use></svg> Promoted</span>':'';
 cells+='<div class="pgv" onclick="Posts.openPost(\''+pid+'\')"><img src="'+src+'" loading="lazy" data-fb="'+V.esc(fbUrl)+'" onerror="Posts.imgFallback(this)">'
 +'<span class="pov"><span><svg><use href=#i-heart></use></svg> '+lc+'</span><span><svg><use href=#i-chat></use></svg> '+cc+'</span></span>'
 +prB+(ph.length>1?'<span class="pgc2">1/'+ph.length+'</span>':'')+'</div>';
 }
 g.innerHTML=cells?'<div class="pgrid2">'+cells+'</div>':'<div class="empo"><div class="ei"><svg><use href=#i-camera></use></svg></div><div class="et">No visible posts</div></div>';
 }catch(e){g.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">⚠️ Load failed</div></div>'}
 },
 /* OPEN-POST (user request): profile grid tap → full post card (like/comment/save/share live) */
 openPost:async function(pid){
 var s=await db.ref('posts/'+pid).get().catch(function(){return null});
 if(!s||!s.exists())return V.toast('error','Post nahi mila');
 var p=s.val();
 try{
 var can=await Privacy.canViewPost(p);
 if(!can)return V.mOpen('<svg><use href=#i-lock></use></svg> Private','<div class="empo"><div class="ei"><svg><use href=#i-lock></use></svg></div><div class="et">Ye post private hai</div></div>');
 }catch(e){}
 var card=await Posts.card(pid,p);
 V.mOpen('<svg><use href=#i-feed></use></svg> Post',card);
 }
};

/* ═══ <svg><use href=#i-reel></use></svg> REELS FEED — alag database node (`reels/`) + alag storage folder,
 jaise user ne kaha: "reel ke liye alag group/guild wala data base" ═══ */
const Reels={
 _ids:[],_data:[],_io:null,_key:null,
 load:async function(){
 var w=V.g('reelW');if(!w)return;
 w.innerHTML='<div class="skel" style="height:110px;margin-bottom:10px"></div><div class="skel" style="height:110px;margin-bottom:10px"></div><div class="skel" style="height:110px"></div>';
 try{
 var s=await db.ref('reels').limitToLast(60).get();
 if(!s.exists()){w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-reel></use></svg></div><div class="et">No reels yet</div><div class="ex"><svg><use href=#i-edit></use></svg> tap karke pehli reel banao!</div></div>';return}
 var arr=[];
 s.forEach(function(c){arr.push({id:c.key,val:c.val()})});
 arr.sort(function(a,b){return (b.val.createdAt||0)-(a.val.createdAt||0)});
 var vis=await Promise.all(arr.map(function(a){return Privacy.canViewPost(a.val)}));
 var shown=arr.filter(function(a,i){return vis[i]});
 this._ids=shown.map(function(a){return a.id});
 /* INSTA-REEL: full-screen viewer ke liye data + usernames store */
 var uns=await Promise.all(shown.map(function(a){return db.ref('users/'+a.val.userId+'/username').get().catch(function(){return null})}));
 for(var u2=0;u2<shown.length;u2++)shown[u2].uname=(uns[u2]&&uns[u2].val())||'';
 this._data=shown;
 var cells='';
 for(var i=0;i<shown.length;i++){
 var rid=shown[i].id,p=shown[i].val;
 var th=p.thumbUrl?'<img src="'+V.esc(p.thumbUrl)+'" loading="lazy">':'<div class="rgph"><svg><use href=#i-reel></use></svg></div>';
 cells+='<div class="rgv" onclick="Reels.open(\''+rid+'\')">'+th
 +'<span class="r play">▶</span>'
 +'<span class="ruser">@'+V.esc(shown[i].uname||'user')+'</span>'
 +'<span class="rmeta"><svg><use href=#i-heart></use></svg> '+(p.likeCount||0)+' · <svg><use href=#i-chat></use></svg> '+(p.commentCount||0)+'</span>'
 +(p.duration?'<span class="rdur">'+p.duration+'s</span>':'')
 +'</div>';
 }
 w.innerHTML=cells?'<div class="rgrid">'+cells+'</div>':'<div class="empo"><div class="ei"><svg><use href=#i-lock></use></svg></div><div class="et">No reels to show</div></div>';
 }catch(e){
 w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">Reels load failed</div><div class="ex sm mut">'+V.esc(e.message||'')+'</div></div>';
 }
 },
 /* PROFILE-REELS (user request): profile me user ke reels — <svg><use href=#i-heart></use></svg>/<svg><use href=#i-chat></use></svg> counts overlay,
 tap → Reels viewer. users/<uid>/reels index + reels/<rid> counts. */
 grid:async function(uid){
 var g=V.g('pReelGrid');if(!g)return;
 g.innerHTML='<div class="skel" style="height:100px;margin:10px"></div>';
 try{
 var s=await db.ref('users/'+uid+'/reels').limitToLast(24).get();
 if(!s.exists()){g.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-reel></use></svg></div><div class="et">No reels yet</div><div class="ex">Feed ke <svg><use href=#i-reel></use></svg> tab me <svg><use href=#i-edit></use></svg> se reel banao</div></div>';return}
 var arr=[];
 s.forEach(function(c){arr.push({id:c.key,val:c.val()})});
 arr.reverse();
 /* PERF: counts users index me nahi hote — reels/<rid> parallel reads (max 24) */
 var full=await Promise.all(arr.map(function(a){return db.ref('reels/'+a.id).get().catch(function(){return null})}));
 var cells='';
 for(var i=0;i<arr.length;i++){
 var rid=arr[i].id,base=arr[i].val||{},r=(full[i]&&full[i].val())||base;
 if((r.privacy||base.privacy)==='onlyme'&&uid!==V.uid)continue;
 var th=r.thumbUrl?'<img src="'+V.esc(r.thumbUrl)+'" loading="lazy">':'<div class="rgph"><svg><use href=#i-reel></use></svg></div>';
 var lc=r.likeCount||0,cc=r.commentCount||0;
 var prB=(r.promoted&&(!r.promotedUntil||r.promotedUntil>Date.now()))?'<span class="pbadge"><svg><use href=#i-send></use></svg></span>':'';
 cells+='<div class="rgv" onclick="Reels.open(\''+rid+'\')">'+th
 +'<span class="r play">▶</span>'
 +'<span class="rmeta"><svg><use href=#i-heart></use></svg> '+lc+' · <svg><use href=#i-chat></use></svg> '+cc+'</span>'
 +prB+(r.duration?'<span class="rdur">'+r.duration+'s</span>':'')
 +'</div>';
 }
 g.innerHTML=cells?'<div class="rgrid">'+cells+'</div>':'<div class="empo"><div class="ei"><svg><use href=#i-reel></use></svg></div><div class="et">No reels to show</div></div>';
 }catch(e){
 g.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">Reels load failed</div><div class="ex sm mut">'+V.esc(e.message||'')+'</div></div>';
 }
 },
 /* ═══ <svg><use href=#i-reel></use></svg> INSTA-STYLE REEL VIEWER — full-screen vertical snap, auto-play,
 double-tap like <svg><use href=#i-heart></use></svg>, mute, progress bar, action rail (user spec) ═══ */
 open:function(rid){
 var D=this._data||[];
 var start=-1;
 for(var i=0;i<D.length;i++){if(D[i].id===rid){start=i;break}}
 if(start<0)return this._openSingle(rid);
 this._build(D,start);
 },
 _build:function(D,start){
 this.close();
 var self=this;
 var mute=false;
 try{mute=localStorage.getItem('vexaReelMute')==='1'}catch(e){}
 var cells='';
 for(var i=0;i<D.length;i++){
 var rid=D[i].id,p=D[i].val||{};
 cells+='<div class="rv-cell" data-rid="'+rid+'">'
 +'<video src="'+V.esc(p.videoUrl||'')+'" '+(p.thumbUrl?'poster="'+V.esc(p.thumbUrl)+'" ':'')+'loop playsinline preload="auto" '+(mute?'muted':'')+'></video>'
 +'<div class="rv-shade" aria-hidden="true"></div>'
 +'<div class="rv-prog" aria-hidden="true"><i></i></div>'
 +'<button type="button" class="rv-mute" aria-label="Mute">'+(mute?'<svg><use href=#i-mute></use></svg>':'<svg><use href=#i-speaker></use></svg>')+'</button>'
 +'<div class="rv-rail">'
 +'<span class="rvab" data-rl="'+rid+'" onclick="Reels.like(\''+rid+'\',this)"><span class="pi"><svg><use href=#i-hearto></use></svg></span><b class="lc">'+(p.likeCount||0)+'</b></span>'
 +'<span class="rvab" onclick="Reels.comments(\''+rid+'\')"><span class="pi"><svg><use href=#i-chat></use></svg></span><b>'+(p.commentCount||0)+'</b></span>'
 +'<span class="rvab" onclick="Reels.share(\''+rid+'\')"><span class="pi">↗</span><b>Share</b></span>'
 +(p.userId===V.uid?'<span class="rvab" onclick="Promo.offer(\'reel\',\''+rid+'\')"><span class="pi"><svg><use href=#i-send></use></svg></span></span><span class="rvab" onclick="Reels.del(\''+rid+'\')"><span class="pi"><svg><use href=#i-trash></use></svg></span></span>':'')
 +'</div>'
 +'<div class="rv-meta">'
 +'<div class="rvu" onclick="V.openProfile(\''+p.userId+'\')">@'+V.esc(p.uname||'user')+'</div>'
 +(p.caption?'<div class="rvcap">'+V.htg(V.esc(p.caption))+'</div>':'')
 +'<div class="rvtm">'+V.timeAgo(p.createdAt)+(p.duration?' · '+p.duration+'s':'')+'</div>'
 +'</div>'
 +'<div class="rv-heart" aria-hidden="true"><svg><use href=#i-heart></use></svg></div>'
 +'</div>';
 }
 var w=document.createElement('div');
 w.id='rvw';
 w.innerHTML='<div class="rv-top"><button type="button" class="rv-x" onclick="Reels.close()" aria-label="Close"><svg><use href=#i-close></use></svg></button><div class="rv-tt"><svg><use href=#i-reel></use></svg> Reels</div></div>'
 +'<div class="rv-track" id="rvTrack">'+cells+'</div>';
 document.body.appendChild(w);
 document.body.classList.add('rvlock');
 /* liked state — background sync */
 D.forEach(function(d){
 db.ref('reels/'+d.id+'/likes/'+V.uid).get().then(function(s){
 var ab=w.querySelector('[data-rl="'+d.id+'"]');
 if(ab&&s&&s.exists()){ab.classList.add('lk');var pi=ab.querySelector('.pi');if(pi)pi.innerHTML='<svg><use href=#i-heart></use></svg>'}
 }).catch(function(){});
 });
 var track=w.querySelector('#rvTrack');
 var vids=w.querySelectorAll('.rv-cell video');
 var mutedAll=mute;
 /* v6.4.2 AUTOPLAY-FIX: mobile Chrome/WebView SOUND-wala autoplay block karte hain —
 play() reject hota tha aur catch me kuch nahi tha → reel hamesha frozen rehti thi.
 Ab: pehle sound ke saath try → reject ho to auto-MUTE karke dobara play
 (muted autoplay hamesha allowed hai) → mute icons sync + pref save. */
 function _syncMute(){
 vids.forEach(function(v){try{v.muted=mutedAll}catch(e){}});
 w.querySelectorAll('.rv-mute').forEach(function(x){x.innerHTML=mutedAll?'<svg><use href=#i-mute></use></svg>':'<svg><use href=#i-speaker></use></svg>'});
 }
 this._syncMuteUI=_syncMute;
 this._mutePlay=function(v){
 try{v.muted=true}catch(e){}
 if(!mutedAll){mutedAll=true;try{localStorage.setItem('vexaReelMute','1')}catch(e2){}_syncMute()}
 try{var p2=v.play();return (p2&&p2.then)?p2.then(function(){return true}).catch(function(){return false}):true}catch(e2){return false}
 };
 this._tryPlay=function(v){
 if(!v)return Promise.resolve(false);
 var pr=null;
 try{pr=v.play()}catch(e){pr=null}
 if(pr&&pr.then)return pr.then(function(){return true}).catch(function(){return self._mutePlay(v)});
 return self._mutePlay(v);
 };
 var IO=new IntersectionObserver(function(ents){
 ents.forEach(function(en){
 var v=en.target;
 if(en.isIntersecting&&en.intersectionRatio>.6){self._tryPlay(v)}
 else{try{v.pause()}catch(e){}}
 });
 },{root:track,threshold:[0,.6,1]});
 vids.forEach(function(v){IO.observe(v)});
 this._io=IO;
 /* first reel turant start (IO async fire hota hai — direct bhi try karo) */
 var _sc=track.children[start];
 if(_sc)this._tryPlay(_sc.querySelector('video'));
 for(var j=0;j<vids.length;j++){
 (function(v){
 var cell=v.closest('.rv-cell'),bar=cell.querySelector('.rv-prog i');
 v.addEventListener('timeupdate',function(){try{if(v.duration)bar.style.width=(v.currentTime/v.duration*100)+'%'}catch(e){}});
 /* v6.4.2: video load/decode fail — clear message overlay (blank black screen nahi) */
 v.addEventListener('error',function(){
 if(cell.querySelector('.rv-vload'))return;
 var er=document.createElement('div');
 er.className='rv-vload';
 er.style.cssText='position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;color:#fff;background:rgba(0,0,0,.55);font-size:12.5px;text-align:center;padding:0 20px;z-index:3';
 er.innerHTML='<div style="font-size:26px">⚠️</div><div style="font-weight:700">Video load nahi hua</div><div style="opacity:.75">Internet check karke reel dobara kholo</div>';
 cell.appendChild(er);
 },{once:true});
 var lt=0;
 cell.addEventListener('click',function(e){
 if(e.target.closest('.rv-rail,.rv-mute,.rvu,.rvcap a'))return;
 var now=Date.now();
 if(lt&&now-lt<330){
 lt=0;
 self._burst(cell);
 var ab=cell.querySelector('[data-rl]');
 if(ab&&!ab.classList.contains('lk'))ab.click();
 return;
 }
 lt=now;
 setTimeout(function(){
 if(lt&&Date.now()-lt>=300){lt=0;if(v.paused)self._tryPlay(v);else try{v.pause()}catch(e){}}
 },330);
 });
 })(vids[j]);
 }
 w.querySelectorAll('.rv-mute').forEach(function(b){
 b.addEventListener('click',function(e){
 e.stopPropagation();
 mutedAll=!mutedAll;
 _syncMute();
 try{localStorage.setItem('vexaReelMute',mutedAll?'1':'0')}catch(e){}
 });
 });
 var target=track.children[start];
 if(target)track.scrollTop=target.offsetTop;
 this._key=function(e){if(e.key==='Escape')Reels.close()};
 document.addEventListener('keydown',this._key);
 },
 _burst:function(cell){
 var h=cell.querySelector('.rv-heart');
 if(h){h.classList.remove('go');void h.offsetWidth;h.classList.add('go')}
 try{SFX.play('Like Pop')}catch(e){}
 },
 close:function(){
 var w=document.getElementById('rvw');
 if(w){var vs=w.querySelectorAll('video');for(var i=0;i<vs.length;i++){try{vs[i].pause()}catch(e){}}w.remove()}
 if(this._io){try{this._io.disconnect()}catch(e){}this._io=null}
 if(this._key){try{document.removeEventListener('keydown',this._key)}catch(e){}this._key=null}
 document.body.classList.remove('rvlock');
 },
 /* single reel (deep link / unknown id) — purana modal fallback */
 _openSingle:async function(rid){
 var s=await db.ref('reels/'+rid).get().catch(function(){return null});
 if(!s||!s.exists())return V.toast('error','Reel nahi mila');
 var p=s.val();
 var a=(await V.pubUser(p.userId))||{displayName:'User',username:'?'};
 var liked=false;
 try{liked=(await db.ref('reels/'+rid+'/likes/'+V.uid).get()).exists()}catch(e){}
 var mine=p.userId===V.uid;
 var h='<video src="'+V.esc(p.videoUrl||'')+'" '+(p.thumbUrl?'poster="'+V.esc(p.thumbUrl)+'" ':'')
 +'controls autoplay loop playsinline style="width:100%;max-height:56vh;background:#000;border-radius:14px"></video>'
 +'<div class="phd" style="padding:10px 2px 0">'+V.ava(a,'md')+'<div class="pinfo"><div class="pnm" onclick="V.openProfile(\''+p.userId+'\')">'+V.nameB(a)+'</div><div class="ptm">@'+V.esc(a.username||'')+' · '+V.timeAgo(p.createdAt)+(p.duration?' · '+p.duration+'s':'')+'</div></div></div>'
 +(p.caption?'<div class="pcap" style="padding:6px 2px 0">'+V.htg(V.esc(p.caption))+'</div>':'')
 +'<div class="pacts" style="padding:10px 2px">'
 +'<span class="pab'+(liked?' lk':'')+'" data-rl="'+rid+'" onclick="Reels.like(\''+rid+'\',this)"><span class="pi">'+(liked?'<svg><use href=#i-heart></use></svg>':'<svg><use href=#i-hearto></use></svg>')+'</span><span class="lc" id="rlc">'+(p.likeCount||0)+'</span></span>'
 +'<span class="pab" onclick="Reels.comments(\''+rid+'\')"><span class="pi"><svg><use href=#i-chat></use></svg></span><span class="cc">'+(p.commentCount||0)+'</span></span>'
 +'<span class="pab" onclick="Reels.share(\''+rid+'\')"><span class="pi">↗</span></span>'
 +(mine?'<span class="pab" onclick="Reels.del(\''+rid+'\')"><span class="pi"><svg><use href=#i-trash></use></svg></span></span>':'')
 +'</div>';
 V.mOpen('<svg><use href=#i-reel></use></svg> Reel', h);
 },
 like:async function(rid,el){
 var r=db.ref('reels/'+rid+'/likes/'+V.uid);
 var ex=(await r.get()).exists();
 if(ex)await r.remove();else await r.set(true);
 db.ref('reels/'+rid+'/likeCount').transaction(function(n){return Math.max(0,(n||0)+(ex?-1:1))});
 var n=0;
 try{n=(await db.ref('reels/'+rid+'/likeCount').get()).val()||0}catch(e){}
 /* INSTA-REEL: saare like buttons (viewer rail + modal) ek saath update */
 var abs=document.querySelectorAll('[data-rl="'+rid+'"]');
 for(var i=0;i<abs.length;i++){
 var ab=abs[i];
 ab.classList.toggle('lk',!ex);
 var ic=ab.querySelector('.pi'),lc=ab.querySelector('.lc');
 if(ic)ic.innerHTML=ex?'<svg><use href=#i-hearto></use></svg>':'<svg><use href=#i-heart></use></svg>';
 if(lc)lc.textContent=n;
 }
 var rlc=V.g('rlc');if(rlc)rlc.textContent=n;
 },
 comments:async function(rid){
 V.mOpen('<svg><use href=#i-chat></use></svg> Reel Comments','<div id="rcL" style="max-height:44vh;overflow-y:auto"><div class="spn" style="margin:18px auto"></div></div>'
 +'<div class="fld"><textarea class="txta" id="rcIn" placeholder="Comment likho..." maxlength="300"></textarea></div>'
 +'<button class="btn bp bbk" onclick="Reels.cSend(\''+rid+'\')">Send</button>');
 this._cLoad(rid);
 },
 _cLoad:async function(rid){
 var w=V.g('rcL');if(!w)return;
 try{
 var s=await db.ref('reelComments/'+rid).limitToLast(80).get();
 if(!s.exists()){w.innerHTML='<div class="empo" style="padding:18px"><div class="ei"><svg><use href=#i-chat></use></svg></div><div class="et">Pehla comment tum karo!</div></div>';return}
 var h='';
 s.forEach(function(c){
 var v=c.val()||{};
 h+='<div class="card" style="margin-bottom:8px"><div class="cmeta"><b>'+V.esc(v.name||'User')+'</b> · '+V.timeAgo(v.createdAt)+'</div><div style="font-size:13.5px;margin-top:4px">'+V.esc(v.text||'')+'</div>'+(v.userId===V.uid?'<div style="text-align:right"><a class="sm mut" onclick="Reels.cDel(\''+rid+'\',\''+c.key+'\')">Delete</a></div>':'')+'</div>';
 });
 w.innerHTML=h;
 }catch(e){ w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">⚠️ Load failed</div></div>' }
 },
 cSend:async function(rid){
 var t=(V.g('rcIn').value||'').trim();
 if(!t)return;
 await db.ref('reelComments/'+rid).push({userId:V.uid,name:(me&&me.displayName)||'User',text:t,createdAt:Date.now()});
 db.ref('reels/'+rid+'/commentCount').transaction(function(n){return (n||0)+1});
 V.g('rcIn').value='';
 this._cLoad(rid);
 },
 cDel:async function(rid,cid){
 await db.ref('reelComments/'+rid+'/'+cid).remove();
 db.ref('reels/'+rid+'/commentCount').transaction(function(n){return Math.max(0,(n||1)-1)});
 this._cLoad(rid);
 },
 share:async function(rid){
 var link=location.origin+location.pathname+'#reel-'+rid;
 try{ if(navigator.share){ await navigator.share({title:'VEXA Reel',url:link}); return } }catch(e){}
 V.copy(link,'<svg><use href=#i-link></use></svg> Reel link copied!');
 },
 del:async function(rid){
 if(!confirm('Reel delete karein? (video storage se bhi remove hoga)'))return;
 var ext='mp4';try{ var rr=await db.ref('reels/'+rid+'/ext').get(); if(rr&&rr.exists())ext=rr.val()||'mp4' }catch(e){}
 /* v7.0.0: FB Storage delete (primary) + legacy Supabase best-effort */
 try{ V.fbDelete('reels/'+V.uid+'/'+rid+'.'+ext); V.fbDelete('reels/'+V.uid+'/'+rid+'_thumb.jpg') }catch(e){}
 try{ await V.sbFor('guilds').storage.from(VEXA_STORAGE.guilds.bucket).remove(['guilds/reels/'+V.uid+'/'+rid+'.'+ext,'guilds/reels/'+V.uid+'/'+rid+'_thumb.jpg']) }catch(e){}
 try{ await sb.storage.from(CFG.supabase.bucket).remove(['reels/'+V.uid+'/'+rid+'.mp4','reels/'+V.uid+'/'+rid+'_thumb.jpg']) }catch(e){}
 try{ await db.ref('reels/'+rid).remove(); await db.ref('reelComments/'+rid).remove(); await db.ref('users/'+V.uid+'/reels/'+rid).remove() }catch(e){}
 this.close();V.mClose();V.toast('success','Reel deleted');this.load();
 }
};
window.Reels=Reels;

/* ================= CHAT — index-based FAST load + rules-safe fallback ================= */
const ChatUI={
 peerUid:null,chatId:null,gid:null,_isGroup:false,_gname:null,_gcnt:0,_unlocked:{},replyTo:null,tabC:'all',unsubs:[],_tt:null,

 openWith:async function(uid){
 if(!uid)return;
 /* <svg><use href=#i-heart></use></svg>TEMP: temp recovery account sirf admin/owner se chat kar sakta hai */
 try{
 if(typeof me!=='undefined'&&me&&me.tempRecovery&&uid!==V.uid){
 var ps=await db.ref('users/'+uid+'/role').get().catch(function(){return null});
 var pr=(ps&&ps.val())||'';
 if(!(pr==='owner'||pr==='admin')){
 V.toast('warning','<svg><use href=#i-heart></use></svg> Temp account sirf admin/owner se chat kar sakta hai',4500);
 return;
 }
 }
 }catch(e){}
 var chk=await Privacy.check('message',uid);
 if(!chk.ok)return V.toast('warning',chk.msg);
 this.peerUid=uid;
 this.chatId=[V.uid,uid].sort().join('_');
 this.replyTo=null;
 this._unlocked=this._unlocked||{};
 /* self-heal: index missing ho to bana do */
 try{
 var has=await db.ref('chatIdx/'+V.uid+'/chats/'+this.chatId).get();
 if(!has.exists())db.ref('chatIdx/'+V.uid+'/chats/'+this.chatId).set({peer:uid,updatedAt:Date.now()});
 }catch(e){}
 var u=(await V.pubUser(uid))||{};
 /* avatar + lock PARALLEL — koi serial block nahi */
 var both=await Promise.all([
 db.ref('chatLocks/'+V.uid+'/'+this.chatId).get().catch(function(){return null}),
 u.profilePhoto?Promise.resolve(u.profilePhoto):Promise.race([V.autoAvatar(uid).catch(function(){return null}),new Promise(function(res){setTimeout(function(){res(null)},2500)})])
 ]);
 if(both[1])u.profilePhoto=both[1];
 var lock=both[0];
 if(lock&&lock.exists()&&!this._unlocked[this.chatId]){
 var self=this;
 this.pinPrompt(function(){self._unlocked[self.chatId]=true;self.doOpen(u)});
 return;
 }
 this.doOpen(u);
 },

 doOpen:async function(u){
 var self2=this;
 this.unsubs.forEach(function(fn){try{fn()}catch(e){}});
 this.unsubs=[];
 var ph=u.profilePhoto||'';
 V.g('cvAva').classList.remove('g'); /* v6.4.0: group avatar class hata do (1:1 open) */
 if(ph){
 if(ph.indexOf('data:')===0){V.g('cvAva').style.backgroundImage='url('+ph+')'}
 else{V.g('cvAva').style.backgroundImage="url('"+ph+"')"}
 V.g('cvAva').textContent='';
 }else{V.g('cvAva').style.backgroundImage='';V.g('cvAva').textContent=(u.displayName||'?').charAt(0)}
 V.g('cvName').innerHTML=V.nameB(u);
 var on=await Presence.canSee(this.peerUid);
 var self=this;
 var ps=null;
 try{ps=(await db.ref('presence/'+this.peerUid).get()).val()}catch(e){}
 function setSt(){
 /* FIX(dt-g): textContent HTML ko raw text dikhata tha — ab innerHTML */
 V.g('cvSt').innerHTML=on?(ps&&ps.online?'<i class=dt-g></i> Online':(ps&&ps.lastSeen?'Seen '+V.timeAgo(ps.lastSeen):'')):'';
 V.g('cvSt').className='chs'+(on&&ps&&ps.online?' on':'');
 }
 setSt();
 var pCb=function(s){ps=s.val();setSt()};
 try{db.ref('presence/'+this.peerUid).on('value',pCb);this.unsubs.push(function(){db.ref('presence/'+self2.peerUid).off('value',pCb)})}catch(e){}
 var tCb=function(s){
 if(s.exists()&&s.val()===true&&on)V.g('cvSt').innerHTML='<span class="typd"><i></i><i></i><i></i></span> typing';
 else setSt();
 };
 try{db.ref('typing/'+this.chatId+'/'+this.peerUid).on('value',tCb);this.unsubs.push(function(){db.ref('typing/'+self2.chatId+'/'+self2.peerUid).off('value',tCb)})}catch(e){}
 V.g('cmsgs').innerHTML='';
 /* <svg><use href=#i-spark></use></svg>UPGRADE: jump-to-bottom FAB + scroll listener (ek hi baar inject) */
 if(!V.g('jmpB')){
 var jb=document.createElement('button');
 jb.id='jmpB';jb.type='button';jb.innerHTML='<svg><use href=#i-download></use></svg>';jb.setAttribute('aria-label','Neeche jao');
 jb.onclick=function(){var w2=V.g('cmsgs');if(w2)w2.scrollTo({top:w2.scrollHeight,behavior:'smooth'});jb.classList.remove('show')};
 var sh=V.g('chatV');if(sh)sh.appendChild(jb);
 }
 if(!this._jmpL){
 this._jmpL=true;
 V.g('cmsgs').addEventListener('scroll',function(){
 var jb=V.g('jmpB'),w2=V.g('cmsgs');if(!jb||!w2)return;
 if((w2.scrollHeight-w2.scrollTop-w2.clientHeight)<160)jb.classList.remove('show');
 });
 }
 V.g('chatV').classList.add('open');
 /* v5.9.2: desktop pe side panels collapse (chat full-width) — CSS body.thread-open */
 try{document.body.classList.add('thread-open')}catch(e){}
 V.g('feye').classList.add('show');
 this.listenMsgs();
 this.emojiInit();
 /* v7.0.0 ONE-TIME SEEN: is chat ke pending message notifications ab read */
 try{Notif.seenFrom(this.peerUid)}catch(e){}
 },

 /* chat header → profile (listeners clean + game panel band) */
 viewProfile:function(){
 /* v6.4.0: group thread me header tap = Group Info modal (1:1 me profile) */
 if(this.gid){return Group.info()}
 var uid=this.peerUid;
 if(!uid){V.toast('warning','Profile load nahi hua');return}
 try{Games.close()}catch(e){}
 this.close();
 V.openProfile(uid);
 },

 listenMsgs:function(){
 var self=this;
 this._fp=null; /* v7.3.2: naya chat open → pehla render hamesha */
 var r=db.ref('messages/'+this.chatId).limitToLast(80);
 var cb=r.on('value',function(s){
 var w=V.g('cmsgs');if(!w)return;
 /* v7.3.2 LAG-FIX (user: "chat me lag"): pehle HAR message/read-receipt par poore
 bubbles ka DOM teardown+rebuild hota tha. Ab payload fingerprint — same content
 par rebuild SKIP. Read-receipt change par _sv badalta hai → rebuild phir bhi hota hai. */
 var _fp=s.numChildren()+'|',_fk=null,_sv='';
 s.forEach(function(m){if(!_fk)_fk=m.key;var _mv=m.val()||{};_sv+=(_mv.seen?1:0)});
 _fp+=_fk+'|'+_sv;
 if(self._fp===_fp)return;
 self._fp=_fp;
 /* FIX: user purani messages padh raha ho to force-scroll mat karo */
 var nearB=(w.scrollHeight-w.scrollTop-w.clientHeight)<160;
 var savedTop=w.scrollTop;
 w.innerHTML='';
 var lastD='';
 s.forEach(function(m){
 var v=m.val();
 var d=V.dateDiv(v.createdAt||Date.now());
 if(d!==lastD){w.insertAdjacentHTML('beforeend','<div class="ddiv">'+d+'</div>');lastD=d}
 w.insertAdjacentHTML('beforeend',self.bubble(m.key,v));
 });
 if(!s.exists())w.innerHTML='<div class="empo" style="margin:auto"><div class="ei"></div><div class="et">👋 Say hi!</div><div class="ex">Pehla message bhejo</div></div>';
 var jb=V.g('jmpB');
 if(nearB){w.scrollTop=w.scrollHeight;if(jb)jb.classList.remove('show')}
 else{w.scrollTop=Math.min(savedTop,Math.max(0,w.scrollHeight-w.clientHeight));if(jb)jb.classList.add('show')}
 /* FIX: Read Receipts privacy ab respect hoti hai — live toggle + saved dono check */
 var rrOff=((typeof Privacy!=='undefined'&&Privacy.settings&&Privacy.settings.readReceipts===false)||(me.privacy&&me.privacy.readReceipts===false));
 s.forEach(function(m){
 var v=m.val();
 if(v.senderId!==V.uid&&!v.seen&&!rrOff){try{db.ref('messages/'+self.chatId+'/'+m.key+'/seen').set(true)}catch(e){}}
 });
 try{db.ref('chats/'+self.chatId+'/unread/'+V.uid).set(0)}catch(e){}
 });
 this.unsubs.push(function(){r.off('value',cb)});
 },

 /* ═══ v6.4.0 GROUP CHAT — 1:1 paths untouched, group ke apne paths ═══
 RTDB: groups/{gid} {name,owner,members:{uid:true}} · groupMsgs/{gid}/{mid}
 chats/{gid} meta (group:true) · chatIdx/{uid}/chats/{gid} {group:true} */
 openGroup:async function(gid){
 if(!gid||!V.uid)return;
 var g=await db.ref('groups/'+gid).get().catch(function(){return null});
 if(!g||!g.exists())return V.toast('error','Group nahi mila — net check karo');
 var gv=g.val()||{};
 if(!(gv.members&&gv.members[V.uid])){try{await db.ref('groups/'+gid+'/members/'+V.uid).set(true)}catch(e){}}
 this.unsubs.forEach(function(fn){try{fn()}catch(e){}});
 this.unsubs=[];
 this.gid=gid;this.peerUid=null;this.chatId=null;this._isGroup=true;this._gname=gv.name||'Group';this._gcnt=Object.keys(gv.members||{}).length;
 V.g('cvAva').classList.add('g');
 V.g('cvAva').style.backgroundImage='';V.g('cvAva').textContent=(gv.name||'G').charAt(0).toUpperCase();
 V.g('cvName').innerHTML=V.esc(gv.name||'Group');
 var self=this;
 var setCnt=function(){V.g('cvSt').innerHTML=self._gcnt+' members';V.g('cvSt').className='chs'};
 setCnt();
 var mCb=function(s){self._gcnt=s.numChildren();setCnt()};
 try{db.ref('groups/'+gid+'/members').on('value',mCb);this.unsubs.push(function(){db.ref('groups/'+gid+'/members').off('value',mCb)})}catch(e){}
 var tCb=function(s){var any=false;s.forEach(function(c){if(c.val()===true&&c.key!==V.uid)any=true});if(any){V.g('cvSt').innerHTML='<span class="typd"><i></i><i></i><i></i></span> typing…'}else setCnt()};
 try{db.ref('typing/'+gid).on('value',tCb);this.unsubs.push(function(){db.ref('typing/'+gid).off('value',tCb)})}catch(e){}
 V.g('cmsgs').innerHTML='';
 if(!V.g('jmpB')){
 var jb=document.createElement('button');
 jb.id='jmpB';jb.type='button';jb.innerHTML='<svg><use href=#i-download></use></svg>';jb.setAttribute('aria-label','Neeche jao');
 jb.onclick=function(){var w2=V.g('cmsgs');if(w2)w2.scrollTo({top:w2.scrollHeight,behavior:'smooth'});jb.classList.remove('show')};
 var sh=V.g('chatV');if(sh)sh.appendChild(jb);
 }
 if(!this._jmpL){
 this._jmpL=true;
 V.g('cmsgs').addEventListener('scroll',function(){
 var jb=V.g('jmpB'),w2=V.g('cmsgs');if(!jb||!w2)return;
 if((w2.scrollHeight-w2.scrollTop-w2.clientHeight)<160)jb.classList.remove('show');
 });
 }
 V.g('chatV').classList.add('open');
 try{document.body.classList.add('thread-open')}catch(e){}
 V.g('feye').classList.add('show');
 this.listenMsgsG();
 this.emojiInit();
 /* v7.0.0 ONE-TIME SEEN: is group ke pending message notifications ab read */
 try{Notif.seenGroup(gid)}catch(e){}
 },

 listenMsgsG:function(){
 var self=this;
 this._fp=null; /* v7.3.2: naya group open → pehla render hamesha */
 var r=db.ref('groupMsgs/'+this.gid).limitToLast(80);
 var cb=r.on('value',function(s){
 var w=V.g('cmsgs');if(!w)return;
 /* v7.3.2 LAG-FIX (user: "chat me lag"): pehle HAR message/read-receipt par poore
 bubbles ka DOM teardown+rebuild hota tha. Ab payload fingerprint — same content
 par rebuild SKIP. Read-receipt change par _sv badalta hai → rebuild phir bhi hota hai. */
 var _fp=s.numChildren()+'|',_fk=null,_sv='';
 s.forEach(function(m){if(!_fk)_fk=m.key;var _mv=m.val()||{};_sv+=(_mv.seen?1:0)});
 _fp+=_fk+'|'+_sv;
 if(self._fp===_fp)return;
 self._fp=_fp;
 var nearB=(w.scrollHeight-w.scrollTop-w.clientHeight)<160;
 var savedTop=w.scrollTop;
 w.innerHTML='';
 var lastD='';
 s.forEach(function(m){
 var v=m.val();
 var d=V.dateDiv(v.createdAt||Date.now());
 if(d!==lastD){w.insertAdjacentHTML('beforeend','<div class="ddiv">'+d+'</div>');lastD=d}
 w.insertAdjacentHTML('beforeend',self.bubble(m.key,v));
 });
 if(!s.exists())w.innerHTML='<div class="empo" style="margin:auto"><div class="ei"><svg><use href=#i-users></use></svg></div><div class="et">Group ready!</div><div class="ex">Pehla message bhejo — sabko dikhega</div></div>';
 var jb=V.g('jmpB');
 if(nearB){w.scrollTop=w.scrollHeight;if(jb)jb.classList.remove('show')}
 else{w.scrollTop=Math.min(savedTop,Math.max(0,w.scrollHeight-w.clientHeight));if(jb)jb.classList.add('show')}
 try{db.ref('chats/'+self.gid+'/unread/'+V.uid).set(0)}catch(e){}
 });
 this.unsubs.push(function(){r.off('value',cb)});
 },

 pushToG:async function(text,reply){
 var gid=this.gid;
 if(!gid)return;
 var mid=db.ref('groupMsgs/'+gid).push().key;
 var o={senderId:V.uid,senderName:(me&&me.displayName)||'User',text:text,type:'text',createdAt:firebase.database.ServerValue.TIMESTAMP};
 if(reply){o.replyTo=reply.id;o.replyToName=reply.name;o.replyToText=reply.text}
 await db.ref('groupMsgs/'+gid+'/'+mid).set(o);
 var now=firebase.database.ServerValue.TIMESTAMP;
 var gname=(this._gname||'Group').slice(0,40);
 await db.ref('chats/'+gid).update({group:true,name:gname,lastMessage:text.slice(0,80),lastSender:V.uid,updatedAt:now});
 try{db.ref('groups/'+gid).update({lastMessage:text.slice(0,80),updatedAt:now})}catch(e){}
 try{db.ref('chatIdx/'+V.uid+'/chats/'+gid).set({group:true,updatedAt:Date.now()})}catch(e){}
 var self=this;
 var ms=await db.ref('groups/'+gid+'/members').get().catch(function(){return null});
 if(!ms||!ms.exists())return;
 ms.forEach(function(x){
 var k=x.key;
 if(k===V.uid)return;
 try{db.ref('chatIdx/'+k+'/chats/'+gid).set({group:true,updatedAt:Date.now()})}catch(e){}
 db.ref('chats/'+gid+'/unread/'+k).transaction(function(n){return (n||0)+1});
 db.ref('users/'+k+'/muted/'+gid).get().then(function(mu){
 if(!mu||!mu.exists()){try{db.ref('notifs/'+k+'/notifications').push({type:'message',gid:gid,from:V.uid,fromName:self._gname||'Group',text:text.slice(0,50),read:false,at:Date.now()})}catch(e){}}
 }).catch(function(){});
 });
 },

 bubble:function(id,m){
 var meM=(m.senderId===V.uid);
 var fid=V.safeId(m.fileId); /* <svg><use href=#i-lock></use></svg>v5 SEC-04: fileId strict charset — attribute injection band */
 var reacs='';
 if(m.reactions){var parts=[];for(var k in m.reactions){if(m.reactions[k])parts.push(V.esc(String(m.reactions[k]).slice(0,8)))}reacs=parts.join('')} /* <svg><use href=#i-lock></use></svg>v5 SEC-05 */
 var meta=V.clock(m.createdAt);
 /* FIX: seen tick hamesha empty tha — ab sent=single check, seen=double check */
 if(meM)meta+='<span class="tick'+(m.seen?' rd':'')+'"><svg><use href=#i-check></use></svg>'+(m.seen?'<svg><use href=#i-check></use></svg>':'')+'</span>';
 return '<div class="mrow '+(meM?'me':'them')+'" data-mid="'+id+'">'
 +'<div class="mbub" ondblclick="ChatUI.reactBar(\''+id+'\')">'
 /* v6.4.0: group bubbles me sender ka naam */
 +(this.gid&&!meM&&m.senderName?'<div class="msnm">'+V.esc(m.senderName)+'</div>':'')
 +(m.replyToName?'<div class="mq" onclick="ChatUI.jump(\''+m.replyTo+'\')">↩ '+V.esc(m.replyToName)+': '+V.esc(m.replyToText||'')+'</div>':'')
 +(m.deleted?'<span class="mdel"><svg><use href=#i-ban></use></svg> deleted</span>'
 :(m.type==='image'&&fid)?'<div class="mfile"><img class="mimg" src="'+VexaUI.thumb(fid)+'" alt="photo" onclick="VexaUI.dl(\''+fid+'\')"></div>'
 :(m.type==='video'&&fid)?(
 (m.once&&!meM&&m.opened)
 ?'<div class="mfile mexp"><div class="mei"><svg><use href=#i-eye></use></svg><svg><use href=#i-chat></use></svg></div><div class="met2">Video dekha gaya</div><div class="mes">One time view — dobara nahi khulega</div></div>'
 :m.once
 ?'<div class="mfile monce" onclick="VexaUI.playOnce(\''+id+'\')"><img class="mimg" src="'+VexaUI.thumb(fid)+'" alt="video"><div class="mov"><span class="movb">▶</span></div><div class="mtag"><svg><use href=#i-eye></use></svg> One time view'+(meM?' · tumne bheja':'')+'</div></div>'
 :'<div class="mfile mplay" onclick="VexaUI.playVideo(\''+id+'\')"><img class="mimg" src="'+VexaUI.thumb(fid)+'" alt="video" loading="lazy"><div class="mov"><span class="movb">▶</span></div><div class="mtag">▶ '+V.esc(String(m.fileName||'Video').slice(0,20))+' · tap to play</div></div>'
 )
 :(m.type==='file'&&fid)?'<div class="mfile" onclick="VexaUI.dl(\''+fid+'\')"><div class="fic"></div><div class="fmeta"><div class="fnm">'+V.esc(m.fileName||'file')+'</div><div class="fsz">'+((m.size?VexaUI._fmtSize(m.size):'Drive'))+' · Google Drive</div></div><div class="fdl"><svg><use href=#i-download></use></svg></div></div>'
 :V.linkifyProfile(m.text))
 +(m.edited?'<span class="medt"> (edited)</span>':'')
 +'<div class="mmet">'+meta+'</div>'
 +(reacs?'<span class="mrea">'+reacs+'</span>':'')
 +'<span class="mrbar" id="rb-'+id+'"><span onclick="ChatUI.react(\''+id+'\',\'❤️\')">❤️</span><span onclick="ChatUI.react(\''+id+'\',\'👍\')">👍</span><span onclick="ChatUI.react(\''+id+'\',\'😂\')">😂</span><span onclick="ChatUI.react(\''+id+'\',\'🔥\')">🔥</span><span onclick="ChatUI.react(\''+id+'\',\'😮\')">😮</span><span onclick="ChatUI.react(\''+id+'\',\'😢\')">😢</span><span onclick="ChatUI.react(\''+id+'\',\'🎉\')">🎉</span><span onclick="ChatUI.menu(\''+id+'\')">⋮</span></span>'
 +'</div></div>';
 },

 jump:function(id){var el=document.querySelector('[data-mid="'+id+'"]');if(el)el.scrollIntoView({behavior:'smooth',block:'center'})},
 reactBar:function(id){document.querySelectorAll('.mrbar').forEach(function(b){b.classList.remove('show')});var el=V.g('rb-'+id);if(el)el.classList.toggle('show')},

 react:async function(id,e){
 try{
 var m=(await db.ref('messages/'+this.chatId+'/'+id).get()).val();
 var cur=m.reactions&&m.reactions[V.uid]===e;
 await db.ref('messages/'+this.chatId+'/'+id+'/reactions/'+V.uid).set(cur?null:e);
 }catch(err){}
 document.querySelectorAll('.mrbar').forEach(function(b){b.classList.remove('show')});
 },

 menu:async function(id){
 var m=(await db.ref('messages/'+this.chatId+'/'+id).get().catch(function(){return null}));
 var v=(m&&m.val())||{};
 var meM=(v.senderId===V.uid);
 var isMedia=(v.type==='image'||v.type==='video'||v.type==='file');
 var h='<div class="rrow" onclick="ChatUI.doCopy(\''+id+'\')"><svg><use href=#i-copy></use></svg> Copy</div>'
 +'<div class="rrow" onclick="ChatUI.doReply(\''+id+'\')">↩ Reply</div>'
 +(meM&&!isMedia?'<div class="rrow" onclick="ChatUI.doEdit(\''+id+'\')"><svg><use href=#i-edit></use></svg> Edit</div>':'')
 +(meM?'<div class="rrow" style="color:var(--dn)" onclick="ChatUI.doDel(\''+id+'\')"><svg><use href=#i-trash></use></svg> Delete'+(isMedia?' (dono side se hat jayega)':'')+'</div>':'');
 V.mOpen('Message',h);
 },

 doCopy:async function(id){
 var t=(await db.ref('messages/'+this.chatId+'/'+id+'/text').get().catch(function(){return null}));
 V.mClose();V.copy((t&&t.val())||'','Copied');
 },
 doReply:async function(id){
 var m=(await db.ref('messages/'+this.chatId+'/'+id).get().catch(function(){return null}));
 var v=(m&&m.val())||{};
 this.replyTo={id:id,text:(v.text||'').slice(0,60),name:(v.senderId===V.uid)?'You':'User'};
 V.mClose();V.g('cInput').focus();
 },
 doEdit:async function(id){
 V.mClose();
 var t=(await db.ref('messages/'+this.chatId+'/'+id+'/text').get().catch(function(){return null}));
 V.mOpen('Edit','<textarea class="txta" id="emT">'+V.esc((t&&t.val())||'')+'</textarea>','<button class="btn bp" onclick="ChatUI.saveEdit(\''+id+'\')">Save</button>');
 },
 saveEdit:async function(id){await db.ref('messages/'+this.chatId+'/'+id).update({text:V.g('emT').value.trim(),edited:true});V.mClose()},
 doDel:async function(id){V.mClose();await db.ref('messages/'+this.chatId+'/'+id).update({text:'',deleted:true,edited:false,fileId:null,fileName:null,mimeType:null});V.toast('success','<svg><use href=#i-trash></use></svg> Delete ho gaya — dono side se hat gaya')},

 send:function(){
 var t=V.g('cInput').value.trim();
 if(!t||(!this.chatId&&!this.gid))return; /* v6.4.0 FIX: group thread me chatId null hota hai — gid bhi check */
 V.g('cInput').value='';V.g('cInput').style.height='auto';
 var rt=this.replyTo;
 this.replyTo=null;
 /* v6.4.0: group thread → groupMsgs path, warna 1:1 */
 var pr=this.gid?this.pushToG(t,rt):this.pushTo(this.peerUid,t,rt);
 pr.catch(function(){
 V.toast('error','Message send fail — net check karo');
 V.g('cInput').value=t;
 });
 },

 pushTo:async function(otherUid,text,reply){
 var cid=[V.uid,otherUid].sort().join('_');
 var mid=db.ref('messages/'+cid).push().key;
 var o={senderId:V.uid,text:text,type:'text',createdAt:firebase.database.ServerValue.TIMESTAMP,delivered:true,seen:false};
 if(reply){o.replyTo=reply.id;o.replyToName=reply.name;o.replyToText=reply.text}
 /* v7.1.0 RULES-ORDER FIX: chats/{cid} + participants PEHLE likho — v7 rules me
 messages write ko chats/{cid}/participants/{auth.uid} exist karna zaroori hai.
 Pehle message pehle jata tha → BRAND-NEW chat ki pehla message PERMISSION_DENIED
 hoti thi ("Message send fail"). Ab order: chats → message → indexes → unread → notif */
 var part={};part[V.uid]=true;part[otherUid]=true;
 var now=firebase.database.ServerValue.TIMESTAMP;
 await db.ref('chats/'+cid).update({participants:part,lastMessage:text.slice(0,80),lastSender:V.uid,updatedAt:now});
 await db.ref('messages/'+cid+'/'+mid).set(o);
 /* NAYA: dono users ka index — chat list ab 1 read me load hoti hai */
 try{db.ref('chatIdx/'+V.uid+'/chats/'+cid).set({peer:otherUid,updatedAt:Date.now()})}catch(e){}
 try{db.ref('chatIdx/'+otherUid+'/chats/'+cid).set({peer:V.uid,updatedAt:Date.now()})}catch(e){}
 db.ref('chats/'+cid+'/unread/'+otherUid).transaction(function(n){return (n||0)+1});
 var muted=false;
 try{muted=(await db.ref('users/'+otherUid+'/muted/'+cid).get()).exists()}catch(e){}
 if(!muted)db.ref('notifs/'+otherUid+'/notifications').push({type:'message',from:V.uid,fromName:me.displayName,text:text.slice(0,50),read:false,at:Date.now()});
 },

 typing:function(){
 var key=this.gid||this.chatId; /* v6.4.0: group typing bhi */
 if(!key)return;
 clearTimeout(this._tt);
 try{db.ref('typing/'+key+'/'+V.uid).set(true)}catch(e){}
 var cid=key;
 this._tt=setTimeout(function(){try{db.ref('typing/'+cid+'/'+V.uid).set(false)}catch(e){}},1600);
 },
 grow:function(el){el.style.height='auto';el.style.height=Math.min(el.scrollHeight,110)+'px'},

 /* ═══ EMOJI PICKER v2 — REAL unicode emojis (pehle broken <svg> icons jate the
 jo message me blank dikhte the). Categories + tabs, sab devices pe render. ═══ */
 EMOJIS:{
 '😀':['😀','😃','😄','😁','😆','😅','🤣','😂','🙂','🙃','😉','😊','😇','🥰','😍','🤩','😘','😗','😚','😙','🥲','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🤐','🤨','😐','😑','😶','😏','😒','🙄','😬','🤥','😌','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🤧','🥵','🥶','🥴','😵','🤯','🤠','🥸','😎','🤓','🧐','😕','😟','🙁','☹','️','😮','😯','😲','😳','🥺','😦','😧','😨','😰','😥','😢','😭','😱','😖','😣','😞','😓','😩','😫','🥱','😤','😡','😠','🤬','😈','👿','💀','☠','️','💩','🤡','👹','👺','👻','👽','🤖','😺','😸','😹','😻','😼','😽','🙀','😿','😾','🙈','🙉','🙊'],
 '👋':['👋','🤚','🖐','️','✋','🖖','👌','🤌','🤏','✌','️','🤞','🤟','🤘','🤙','👈','👉','👆','🖕','👇','☝','️','👍','👎','✊','👊','🤛','🤜','👏','🙌','👐','🤲','🤝','🙏','✍','️','💅','🤳','💪','🦾','🦵','🦶','👂','🦻','👃','🧠','🫀','🫁','🦷','🦴','👀','👁','️','👅','👄','🫦','👶','🧒','👦','👧','🧑','👱','👨','🧔','👩','🧓','👴','👵','🙍','🙎','🙅','🙆','💁','🙋','🧏','🙇','🤦','🤷'],
 '❤️':['❤','️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❣','️','💕','💞','💓','💗','💖','💘','💝','💟','♥','️','💌','💋','🫶','👩','‍','❤','️','‍','👨','👨','‍','❤','️','‍','👨','👩','‍','❤','️','‍','👩','💐','🌹','🥀','🌷','🌸','🌺','🌼','🌻','💮','🪷'],
 '🐾':['🐶','🐱','🐭','🐹','🐰','🦊','🐻','🐻','‍','❄','️','🐼','🐨','🐯','🦁','🐮','🐷','🐸','🐵','🙈','🙉','🙊','🐒','🐔','🐧','🐦','🐤','🐣','🐥','🦆','🦅','🦉','🦇','🐺','🐗','🐴','🦄','🐝','🐛','🦋','🐌','🐞','🐜','🪲','🕷','️','🦂','🐢','🐍','🦎','🦖','🦕','🐙','🦑','🦐','🦞','🦀','🐡','🐠','🐟','🐬','🐳','🐋','🦈','🐊','🐅','🐆','🦓','🦍','🦧','🐘','🦛','🦏','🐪','🐫','🦒','🦘','🐃','🐄','🐎','🐖','🐏','🐑','🦙','🐐','🦌','🐕','🐩','🦮','🐈','🐓','🦃','🦚','🦜','🦢','🕊','️','🐇','🦝','🦨','🦡','🦫','🦦','🦥','🐿','️','🦔','🌵','🌲','🌳','🌴','🌱','🌿','☘','️','🍀','🎍','🍃','🍂','🍁','🍄'],
 '🍔':['🍏','🍎','🍐','🍊','🍋','🍌','🍉','🍇','🍓','🫐','🍈','🍒','🍑','🥭','🍍','🥥','🥝','🍅','🍆','🥑','🥦','🥬','🥒','🌶','️','🫑','🌽','🥕','🧄','🧅','🥔','🍠','🥐','🥯','🍞','🥖','🥨','🧀','🥚','🍳','🧈','🥞','🧇','🥓','🥩','🍗','🍖','🌭','🍔','🍟','🍕','🫓','🥪','🥙','🧆','🌮','🌯','🫔','🥗','🥘','🫕','🥫','🍝','🍜','🍲','🍛','🍣','🍱','🥟','🦪','🍤','🍙','🍚','🍘','🍥','🥠','🥮','🍢','🍡','🍧','🍨','🍦','🥧','🧁','🍰','🎂','🍮','🍭','🍬','🍫','🍿','🍩','🍪','🌰','🥜','🍯','🥛','🍼','☕','🍵','🧃','🥤','🧋','🍶','🍺','🍻','🥂','🍷','🥃','🍸','🍹','🧉'],
 '⚽':['⚽','🏀','🏈','⚾','🥎','🎾','🏐','🏉','🥏','🎱','🏓','🏸','🏒','🏑','🥍','🥊','🥋','⛳','🏹','🎣','🤿','🥇','🥈','🥉','🏆','🏅','🎖','️','🎮','🕹','️','🎲','🧩','🎯','🎳','🎭','🎨','🎪','🤹','♟','️','🎴','🀄','🎤','🎧','🎸','🎹','🥁','🎻','🎺','🎷','🪘','🎬','🎆','🎇','🪩','🛹','🛼','⛸','️','🎿','⛷','️','🏂','🏋','️','🤸','🤺','🏇','🧘','🏊','🏄','🚴','🚵'],
 '✈️':['🚗','🚕','🚙','🚌','🚎','🏎','️','🚓','🚑','🚒','🚐','🛻','🚚','🚛','🚜','🛵','🏍','️','🚲','🛴','🚨','🚔','🚍','🚘','🚖','🚡','🚠','🚟','🚃','🚋','🚞','🚝','🚄','🚅','🚈','🚂','🚆','🚇','🚊','🚉','✈','️','🛫','🛬','🛩','️','💺','🛰','️','🚀','🛸','🚁','🛶','⛵','🚤','🛥','️','🚢','⚓','⛽','🚧','🚦','🚥','🗺','️','🧭','🗻','⛰','️','🏔','️','🌋','🏝','️','🏖','️','🏜','️','🌄','🌅','🌆','🌇','🌃','🌉','🌌','🏙','️','🏠','🏡','🏢','🏥','🏦','🏨','🏪','🏫','🏛','️','⛪','🕌','🛕','🕍','⛩','️','🕋','⛲','⛺','🌁'],
 '💡':['⌚','📱','📲','💻','⌨','️','🖥','️','🖨','️','🖱','️','🖲','️','💽','💾','💿','📀','📷','📸','📹','🎥','📞','☎','️','📟','📠','📺','📻','🎙','️','⏰','🕰','️','⌛','⏳','📡','🔋','🔌','💡','🔦','🕯','️','🗑','️','🛢','️','💸','💵','💴','💶','💷','💰','💳','🧾','💎','⚖','️','🧰','🔧','🔨','⚒','️','🛠','️','⛏','️','🪛','🔩','⚙','️','🧱','⛓','️','🧲','🔫','💣','🧨','🪓','🔪','🗡','️','⚔','️','🛡','️','🚬','⚰','️','⚱','️','🔮','📿','🧿','💈','🔭','🔬','💊','💉','🩹','🩺','🩻','🚪','🛗','🪞','🪟','🛏','️','🛋','️','🪑','🚽','🚿','🛁','🧴','🧷','🧹','🧺','🧻','🧼','🪥','🧽','🧯','🛒','🔑','🗝','️','👑','🎓','🎒','👓','🕶','️','🧢','👕','👖','🧣','🧤','🧦','👗','👘','👰','🤵','👠','👡','👟','🥾','🌂','🪭','🪄','🧵','🪡','🛍','️','🛎','️'],
 '✨':['✨','⭐','🌟','💫','⚡','☄','️','💥','🔥','🌈','☀','️','🌤','️','⛅','🌥','️','🌦','️','🌧','️','⛈','️','🌩','️','🌨','️','❄','️','☃','️','⛄','🌬','️','💨','🌪','️','🌫','️','🌊','💧','💦','☔','☂','️','🟣','🔵','🟢','🟡','🟠','🔴','🟤','⚫','⚪','🟪','🟦','🟩','🟨','🟧','🟥','🟫','⬛','⬜','🔔','🔕','🎼','🎵','🎶','💯','✅','☑','️','✔','️','❌','❎','❗','❕','❓','❔','⁉','️','‼','️','💤','💬','🗯','️','💭','🕳','️','➕','➖','➗','✖','️','♾','️','⚠','️','🚸','🔱','⚜','️','🔰','♻','️','🆚','🆕','🆗','🆒','🆙','⬆','️','⬇','️','⬅','️','➡','️','↗','️','↘','️','↖','️','↙','️','↕','️','↔','️','🔀','🔁','🔂','🔄','🔃','🔖','🔗','🈶','🈚'],
 '🚩':['🚩','🏳','️','🏴','🏳','️','‍','🌈','✴','️','✳','️','❇','️','🇮','🇳','🇺','🇸','🇬','🇧','🇯','🇵','🇰','🇷','🇨','🇳','🇧','🇷','🇩','🇪','🇫','🇷','🇮','🇹','🇪','🇸','🇷','🇺','🇦','🇪','🇸','🇦','🇵','🇰','🇧','🇩','🇳','🇵','🇱','🇰','🇦','🇫','🇮','🇷','🇮','🇶','🇹','🇷','🇪','🇬','🇳','🇬','🇿','🇦','🇰','🇪','🇨','🇦','🇲','🇽','🇦','🇷','🇦','🇺','🇳','🇿','🇸','🇬','🇲','🇾','🇹','🇭','🇵','🇭','🇮','🇩','🇻','🇳','🇮','🇪','🇳','🇱','🇨','🇭','🇸','🇪','🇳','🇴','🇩','🇰','🇫','🇮','🇵','🇱','🇺','🇦','🇬','🇷','🇵','🇹','🇧','🇪','🇦','🇹','🇭','🇺','🇷','🇴','🇨','🇱','🇨','🇴','🇵','🇪']
 },
 /* emoji search keywords — English + Hinglish */
 EMOJI_CAT_KW:{
 '😀':'face smiley emotion happy sad angry hasna rona gussa smile mood expression feel',
 '👋':'hand gesture people body haath point clap wave pray thumbs finger namaste',
 '❤️':'heart love dil pyar romance valentine flowers phool couple crush',
 '🐾':'animal pet nature janwar dog cat bird zoo wildlife pashu jungle',
 '🍔':'food drink fruit khana pane pizza burger chai coffee sweet mithai eat',
 '⚽':'sport game khel activities music sing play medal win cricket football',
 '✈️':'travel transport vehicle place gaadi car train plane trip safari building ghar',
 '💡':'object tech device work phone computer light cheez tool office shopping clothes kapde',
 '✨':'symbol sign star music arrow direction attention notification color nishan',
 '🚩':'flag country jhanda desh marker nationalism'
 },
 EMOJI_KW:{
 '😀':'grinning smile happy khush',
 '😃':'smiley open happy',
 '😄':'grin laugh smile',
 '😁':'beam grin',
 '😆':'laugh lol haha funny',
 '😅':'sweat laugh nervous',
 '🤣':'rofl rolling laugh funny hasna',
 '😂':'joy laugh lol funny hasna rona',
 '🙂':'slight smile',
 '🙃':'upside down sarcasm',
 '😉':'wink flirt',
 '😊':'blush smile shy warm',
 '😇':'angel innocent halo',
 '🥰':'in love hearts pyar',
 '😍':'heart eyes love crush pyar',
 '🤩':'starstruck wow excited',
 '😘':'kiss chumma pappi',
 '😋':'yum tasty khaana',
 '😜':'wink tongue playful',
 '🤪':'zany crazy pagal',
 '🤑':'money rich paise',
 '🤗':'hug jhappi',
 '🤭':'giggle oops',
 '🤫':'shush secret chup',
 '🤔':'thinking soch hmm',
 '🤨':'eyebrow suspicious',
 '😒':'unamused annoyed bored',
 '🙄':'eyeroll whatever',
 '😬':'grimace awkward',
 '😌':'relieved calm',
 '😔':'pensive sad udaas',
 '😴':'sleep zzz so',
 '😷':'mask sick bimaar',
 '🤒':'fever sick temperature',
 '🤕':'hurt injured bandage',
 '🤢':'nausea gross sick',
 '🥵':'hot heat garam sweating',
 '🥶':'cold freezing thand',
 '🥴':'woozy dizzy drunk',
 '🤯':'mindblown shocked explosion',
 '🥳':'party celebrate birthday',
 '😎':'cool sunglasses swag',
 '🤓':'nerd geek',
 '🧐':'inspect monocle curious',
 '😟':'worried worried chinta',
 '🙁':'frown sad',
 '😢':'cry sad rona udaas',
 '😭':'sob cry loudly rona',
 '😤':'triumph angry gussa steam',
 '😠':'angry gussa mad',
 '😡':'rage angry red gussa',
 '🤬':'swear abuse cursing',
 '😱':'scream scared fear dar',
 '😨':'fearful scared dara',
 '🥺':'pleading puppy request vinti',
 '😳':'flushed shy embarrassed sharam',
 '😮':'wow surprised surprised',
 '😲':'astonished shocked',
 '🙈':'monkey shy dekh nahi',
 '👻':'ghost bhoot halloween',
 '💀':'skull dead maut',
 '👽':'alien ufo space',
 '🤖':'robot ai bot',
 '💩':'poop funny',
 '🤡':'clown joke joker',
 '👋':'wave hello hi bye',
 '👏':'clap applause taali shabash',
 '🙌':'raised hands hooray praise',
 '🤝':'handshake deal milibhag',
 '🙏':'pray namaste thanks dhanyavad',
 '👍':'thumbsup like good ok theek',
 '👎':'thumbsdown dislike bad',
 '👊':'fist punch bump',
 '💪':'muscle strong flex power taaqat',
 '👀':'eyes watch look dekh',
 '🫶':'heart hands love pyar',
 '🤳':'selfie',
 '✍️':'writing likh sign',
 '❤️':'heart red love pyar dil',
 '💔':'brokenheart sad breakup toota',
 '💕':'twohearts love',
 '💖':'sparkling heart love',
 '💘':'cupid valentine arrow',
 '💐':'bouquet gift flowers',
 '🌹':'rose gulab romance',
 '🌸':'blossom spring sakura',
 '🌻':'sunflower surajmukhi',
 '🪷':'lotus kamal',
 '🐶':'dog puppy kutta',
 '🐱':'cat billi meow',
 '🐭':'mouse rat chuuha',
 '🐰':'rabbit bunny khargosh',
 '🦊':'fox lomdi',
 '🐻':'bear bhalu',
 '🐼':'panda',
 '🦁':'lion sher',
 '🐯':'tiger bagh sher',
 '🐮':'cow gaay',
 '🐷':'pig suar',
 '🐸':'frog mendak',
 '🐵':'monkey bandar',
 '🦄':'unicorn magical',
 '🦋':'butterfly titli',
 '🐢':'turtle kachhua',
 '🐍':'snake saamp',
 '🐬':'dolphin',
 '🦈':'shark',
 '🐘':'elephant haathi',
 '🦜':'parrot tota',
 '🕊️':'peace dove kabutar',
 '🍕':'pizza',
 '🍔':'burger',
 '🍟':'fries',
 '🍜':'noodles ramen',
 '🍣':'sushi',
 '🍩':'donut',
 '🎂':'birthday cake cake',
 '🍰':'cake pastry',
 '🍫':'chocolate',
 '🍦':'icecream',
 '☕':'coffee cafe',
 '🍵':'tea chai',
 '🥤':'drink soda',
 '🥭':'mamba aam mango',
 '🍉':'tarbooz watermelon',
 '🥮':'mooncake',
 '⚽':'football soccer',
 '🏏':'cricket batball',
 '🏀':'basketball',
 '🎾':'tennis',
 '🎮':'gaming game controller',
 '🕹️':'arcade joystick',
 '🏆':'trophy champion winner jeet',
 '🥇':'gold medal first',
 '🎯':'target dart bullseye',
 '🎲':'dice ludo random',
 '🎤':'microphone sing gaana',
 '🎧':'headphones music sun',
 '🎸':'guitar music',
 '🎹':'piano keyboard music',
 '🥁':'drum dhol',
 '🎬':'movie film cinema',
 '🛹':'skateboard',
 '🏋️':'gym workout weightlifting',
 '🧘':'yoga meditation',
 '🏊':'swim swimming tairna',
 '🏄':'surfing',
 '🚴':'cycling cycle',
 '✈️':'airplane flight travel plane',
 '🚗':'car gaadi',
 '🚌':'bus',
 '🚲':'cycle bicycle bicycle',
 '🚂':'train rail gaadi',
 '🛵':'scooter',
 '🏍️':'motorcycle bike',
 '🚀':'rocket space launch',
 '🚁':'helicopter',
 '🚢':'ship cruise',
 '🏝️':'island beach vacation chhutti',
 '🏔️':'mountain pahad',
 '🗺️':'map naksha',
 '🏠':'home house ghar',
 '🕌':'mosque masjid',
 '🛕':'temple mandir',
 '⛪':'church',
 '⛩️':'shrine torii',
 '💻':'laptop computer work kaam',
 '📱':'phone mobile cell',
 '⌚':'watch time smartwatch',
 '📷':'camera photo tasveer',
 '🔋':'battery power charge',
 '💡':'bulb idea light',
 '🔌':'plug electric',
 '💰':'money bag paise paisa',
 '💳':'card payment pay',
 '💎':'diamond heera gem',
 '🔑':'key chaabi unlock',
 '🔒':'lock band locked',
 '📌':'pin marker',
 '❌':'cross wrong no galat',
 '❗':'important important exclamation',
 '❓':'question sawal doubt',
 '🆗':'ok okay',
 '💬':'chat message comment baat',
 '🧿':'nazar evileye protection',
 '🕉️':'om hindu aum',
 '🪔':'diya lamp diwali',
 '👑':'crown king raja raj',
 '🎓':'graduation degree padhai',
 '🎒':'bag backpack school',
 '👓':'glasses chashma',
 '✨':'sparkles magic shine new',
 '⭐':'star sitara',
 '🌟':'glowstar shining',
 '🔥':'fire lit hot aag trending',
 '🌈':'rainbow',
 '🌙':'moon chand raat night',
 '☀️':'sun suraj day din',
 '💧':'water drop paani',
 '❄️':'snow winter thand barf',
 '💯':'hundred perfect full score',
 '💣':'bomb blast',
 '🎁':'gift present tohfa',
 '🎉':'party celebrate congrats badhai jashn',
 '🎊':'confetti celebrate',
 '🎈':'balloon',
 '🪩':'disco party ball',
 '⚡':'lightning bijli flash power',
 '🎆':'fireworks diwali',
 '💢':'anger gussa',
 '🚩':'flag nishan',
 '🇮🇳':'india bharat flag indian'
 },
 emojiInit:function(){
 var p=V.g('emoP');if(!p||p.innerHTML)return;
 this._emoCur='😀';
 this._emoTab(p,'😀');
 },
 /* recently used — localStorage, top 24 */
 _emoRecGet:function(){try{return JSON.parse(localStorage.getItem('vexa_emoRecent')||'[]')||[]}catch(e){return[]}},
 _emoRecAdd:function(e){
 try{
 var r=this._emoRecGet().filter(function(x){return x!==e});
 r.unshift(e);r=r.slice(0,24);
 localStorage.setItem('vexa_emoRecent',JSON.stringify(r));
 }catch(err){}
 },
 /* picker v3 — search + recent + 10 category tabs */
 _emoTab:function(p,tab){
 var keys=Object.keys(this.EMOJIS);
 if(tab!=='🕘'&&keys.indexOf(tab)<0)tab=keys[0];
 this._emoCur=tab;
 var h='<div class="emosearch"><input type="text" class="emoq" id="emoQ" placeholder="Emoji search — angrezi ya hindi" oninput="ChatUI._emoSearch(this.value)"></div>';
 h+='<div class="emotabs">';
 h+='<button type="button" class="emotab'+(tab==='🕘'?' sel':'')+'" title="Recently used" onclick="ChatUI._emoTab(V.g(\'emoP\'),\'🕘\')">🕘</button>';
 for(var t=0;t<keys.length;t++)h+='<button type="button" class="emotab'+(keys[t]===tab?' sel':'')+'" onclick="ChatUI._emoTab(V.g(\'emoP\'),\''+keys[t]+'\')">'+keys[t]+'</button>';
 h+='</div><div class="emogrid" id="emoGrid">';
 var es=(tab==='🕘')?this._emoRecGet():(this.EMOJIS[tab]||[]);
 if(!es.length)es=this.EMOJIS['😀'].slice(0,32);
 for(var i=0;i<es.length;i++)h+='<span onclick="ChatUI.ins(\''+es[i]+'\')">'+es[i]+'</span>';
 h+='</div>';
 p.innerHTML=h;
 },
 _emoSearch:function(q){
 var g=V.g('emoGrid');if(!g)return;
 q=(q||'').toLowerCase().trim();
 if(!q){this._emoTab(V.g('emoP'),this._emoCur||'😀');return}
 if(!this._emoKW)this._emoKW=this._emoBuildKW();
 var terms=q.split(/\s+/);
 var hits=[];
 for(var i=0;i<this._emoKW.length&&hits.length<120;i++){
 var w=this._emoKW[i],ok=true;
 for(var j=0;j<terms.length;j++){if(w.k.indexOf(terms[j])<0){ok=false;break}}
 if(ok)hits.push(w.e);
 }
 if(!hits.length){g.innerHTML='<div class="emono">Koi emoji nahi mila — dusra shabd try karo</div>';return}
 var h='';
 for(var i2=0;i2<hits.length;i2++)h+='<span onclick="ChatUI.ins(\''+hits[i2]+'\')">'+hits[i2]+'</span>';
 g.innerHTML=h;
 },
 _emoBuildKW:function(){
 var kw=[],seen={};
 for(var cat in this.EMOJIS){
 var ck=this.EMOJI_CAT_KW[cat]||'';
 var es=this.EMOJIS[cat];
 for(var i=0;i<es.length;i++){
 var e=es[i];
 if(seen[e])continue;
 seen[e]=1;
 kw.push({e:e,k:((this.EMOJI_KW[e]||'')+' '+ck).toLowerCase()});
 }
 }
 return kw;
 },
 emoji:function(){var p=V.g('emoP');if(!p)return;this.emojiInit();p.classList.toggle('open')},
 /* EMOJI-QUICK: comment/bio inputs ke liye quick-bar helpers */
 _cmEmo:function(e){var i=V.g('cmI');if(i){i.value+=e;i.focus()}},
 _bioEmo:function(e){var t=V.g('edBio');if(t){t.value+=e;t.focus();var c=V.g('edBioC');if(c)c.textContent=t.value.length}},
 ins:function(e){
 this._emoRecAdd(e);
 var inp=V.g('cInput');if(!inp)return;
 inp.value+=e;inp.focus();
 },
 /* STICKERS v2 — pehle message me raw <svg> HTML jata tha jo blank/break
 dikhta tha. Ab sirf real emoji-art text jata hai — sab jagah render hota hai. */
 gif:function(){
 var g=['😂','😂😂😂','🤣🤣🤣','😅😅','😭😭😭','😭','🥹','😍','😍😍😍','🥰🥰🥰','😘','😊😊😊','🙂','🙃','❤️','❤️❤️❤️','💔','💖','💕','🫶','🫶🫶','🔥','🔥🔥🔥','💯','💯💯💯','👍','👍👍','👎','👏','👏👏👏','🙌','🙏','🙏🙏🙏','🤝','💪','💪💪','👀','😎','🤓','🤩','🥳','🎉','🎉🎉🎉','🎊','🎂','🎁','🤯','😱','😮','😴','🤔','🤔🤔','🫡','👻','💀','💀💀💀','👽','🤖','💩','🤡','🥺','😇','😈','😤','😡','🤗','🫂','🥶','🥵','💃','🕺','🤦','🤷','🍕','🍔','🍟','☕','🍩','🍫','🍺','🎮','🕹️','🎧','🎸','⚽','🏏','🏆','🚀','🛸','⭐','🌟','✨','🌙','☀️','🌈','⚡','🧿','🕉️','🪔'];
 var h='';
 for(var i=0;i<g.length;i++)h+='<div class="pgi" style="display:flex;align-items:center;justify-content:center;font-size:34px;cursor:pointer;padding:8px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid var(--bd)" onclick="ChatUI.stick(\''+g[i]+'\')">'+g[i]+'</div>';
 V.mOpen('Stickers','<div class="pgrid" style="grid-template-columns:repeat(4,1fr);gap:8px">'+h+'</div>');
 },
 stick:function(x){V.mClose();this.pushTo(this.peerUid,x)},

 opts:function(){
 V.mOpen('Chat options',
 '<div class="rrow" onclick="V.mClose();ChatUI.viewProfile()"><svg><use href=#i-user></use></svg> View Profile</div>'
 +'<div class="rrow" onclick="V.mClose();ChatUI.search()"><svg><use href=#i-search></use></svg> Search in chat</div>'
 +'<div class="rrow" onclick="ChatUI.lock()"><svg><use href=#i-lock></use></svg> Lock chat (PIN)</div>'
 +'<div class="rrow" onclick="ChatUI.clearChat()"><svg><use href=#i-trash></use></svg> Clear Chat — saare messages delete (dono taraf)</div>'
 +'<div class="rrow" style="color:var(--dn)" onclick="ChatUI.delChat()"><svg><use href=#i-trash></use></svg> Delete Chat — list se hatao</div>'
 +'<div class="rrow" onclick="ChatUI.archive()"><svg><use href=#i-folder></use></svg> Archive / restore</div>'
 +'<div class="rrow" onclick="ChatUI.mute()"> Mute / unmute</div>'
 +'<div class="rrow" onclick="V.mClose();Games.openWith(ChatUI.peerUid)"><svg><use href=#i-games></use></svg> Play a game (<svg><use href=#i-eye></use></svg>)</div>'
 +'<div class="rrow" onclick="V.mClose();Profile.restrict(ChatUI.peerUid)"> Restrict</div>'
 +'<div class="rrow" style="color:var(--dn)" onclick="V.mClose();Profile.block(ChatUI.peerUid)"><svg><use href=#i-ban></use></svg> Block</div>');
 },

 /* <svg><use href=#i-spark></use></svg>UPGRADE: search-in-chat — last 200 messages me text search + jump */
 search:async function(){
 if(!this.chatId)return V.toast('warning','Pehle koi chat kholo');
 var self=this;
 V.mOpen('<svg><use href=#i-search></use></svg> Search in chat',
 '<div class="fld"><input class="inp" id="csQ" placeholder="Message me dhundo..." oninput="ChatUI.searchRun(this.value)"></div><div id="csR" class="csrch"></div>','');
 setTimeout(function(){var q=V.g('csQ');if(q)q.focus()},180);
 this._cache=[];
 try{
 var s=await db.ref('messages/'+this.chatId).limitToLast(200).get();
 s.forEach(function(m){
 var v=m.val();
 if(!v.deleted&&v.text)self._cache.push({id:m.key,text:v.text,at:v.createdAt||0,me:v.senderId===V.uid});
 });
 }catch(e){console.warn('chat search load:',e)}
 },
 searchRun:function(q){
 q=(q||'').trim().toLowerCase();
 var box=V.g('csR');if(!box)return;
 if(!q){box.innerHTML='';return}
 var arr=(this._cache||[]).filter(function(m){return m.text.toLowerCase().indexOf(q)>-1});
 if(!arr.length){box.innerHTML='<div class="empo" style="padding:22px"><div class="ei"><svg><use href=#i-search></use></svg></div><div class="et">Kuch nahi mila</div></div>';return}
 arr=arr.slice(-30).reverse();
 var h='';
 for(var i=0;i<arr.length;i++){
 var m=arr[i];
 h+='<div class="rrow" style="flex-direction:column;align-items:stretch;gap:2px" onclick="V.mClose();ChatUI.jump(\''+m.id+'\')">'
 +'<div class="sm mut">'+V.clock(m.at)+' · '+(m.me?'You':'Them')+'</div>'
 +'<div style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+V.esc(m.text)+'</div></div>';
 }
 box.innerHTML=h;
 },

 clearChat:async function(){
 V.mClose();
 if(!confirm('Saare messages delete? (dono taraf se)'))return;
 try{
 await db.ref('messages/'+this.chatId).remove();
 await db.ref('chats/'+this.chatId).update({lastMessage:'',lastSender:''});
 try{await db.ref('chats/'+this.chatId+'/unread/'+V.uid).set(0)}catch(e){}
 V.g('cmsgs').innerHTML='';
 V.toast('success','<svg><use href=#i-trash></use></svg> Chat cleared');
 }catch(e){V.toast('error',V.friendErr(e))}
 },
 delChat:async function(){
 V.mClose();
 var both=confirm('Messages bhi dono taraf se delete? (OK = haan, Cancel = sirf list se hatao)');
 if(both){try{await db.ref('messages/'+this.chatId).remove()}catch(e){}}
 try{await db.ref('chats/'+this.chatId+'/participants/'+V.uid).remove()}catch(e){}
 try{await db.ref('chats/'+this.chatId+'/unread/'+V.uid).remove()}catch(e){}
 try{await db.ref('chatIdx/'+V.uid+'/chats/'+this.chatId).remove()}catch(e){}
 this.close();
 ChatUI.load();
 V.toast('success','<svg><use href=#i-trash></use></svg> Chat deleted');
 },

 lock:async function(){
 V.mClose();
 var ex=null;
 try{ex=(await db.ref('chatLocks/'+V.uid+'/'+this.chatId).get()).val()}catch(e){}
 if(ex){
 var p=prompt('Enter PIN to unlock:');
 if(p===null)return;
 if(btoa(p+'vexa')===ex){await db.ref('chatLocks/'+V.uid+'/'+this.chatId).remove();delete this._unlocked[this.chatId];V.toast('success','Unlocked')}
 else V.toast('error','Wrong PIN');
 return;
 }
 var p1=prompt('Set 4-digit PIN:');
 if(p1===null)return;
 if(!/^\d{4}$/.test(p1))return V.toast('warning','4 digits needed');
 var p2=prompt('Confirm PIN:');
 if(p1!==p2)return V.toast('error','PINs do not match');
 await db.ref('chatLocks/'+V.uid+'/'+this.chatId).set(btoa(p1+'vexa'));
 V.toast('success','Chat locked <svg><use href=#i-lock></use></svg>');
 },
 pinPrompt:function(cb){
 var p=prompt('<svg><use href=#i-lock></use></svg> Chat locked.\nEnter PIN:');
 if(p===null)return;
 var self=this;
 db.ref('chatLocks/'+V.uid+'/'+this.chatId).get().then(function(s){
 if(s.exists()&&s.val()===btoa(p+'vexa')){self._unlocked[self.chatId]=true;cb()}
 else V.toast('error','Wrong PIN');
 });
 },

 archive:async function(){
 V.mClose();
 var ex=false;
 try{ex=(await db.ref('archIdx/'+V.uid+'/'+this.chatId).get()).exists()}catch(e){}
 if(ex)await db.ref('archIdx/'+V.uid+'/'+this.chatId).remove();
 else await db.ref('archIdx/'+V.uid+'/'+this.chatId).set(true);
 V.toast('success',ex?'Restored':'Archived');
 },
 mute:async function(){
 V.mClose();
 var ex=false;
 try{ex=(await db.ref('users/'+V.uid+'/muted/'+this.chatId).get()).exists()}catch(e){}
 if(ex)await db.ref('users/'+V.uid+'/muted/'+this.chatId).remove();
 else await db.ref('users/'+V.uid+'/muted/'+this.chatId).set(true);
 V.toast('success',ex?'Unmuted':'Muted');
 },

 close:function(){
 this.unsubs.forEach(function(fn){try{fn()}catch(e){}});
 this.unsubs=[];
 this.gid=null;this._isGroup=false;this._gname=null;this._gcnt=0;
 var _ca=V.g('cvAva');if(_ca)_ca.classList.remove('g');
 V.g('chatV').classList.remove('open');
 /* v5.9.2: panels wapas (chat list view) */
 try{document.body.classList.remove('thread-open')}catch(e){}
 V.g('feye').classList.remove('show');
 V.g('emoP').classList.remove('open');
 },

 /* <svg><use href=#i-heart></use></svg>TEMP: temp user ke liye staff (owner/admin) chat direct kholo */
 openWithStaff:async function(){
 try{
 /* <svg><use href=#i-lock></use></svg>v3.1: staffIndex (public read) se staff dhoondo */
 var s=await db.ref('staffIndex').get();
 var pick='',owners=[],admins=[];
 if(s.exists())s.forEach(function(c){
 var v=c.val()||{};
 if(v.role==='owner')owners.push(c.key);
 else if(v.role==='admin')admins.push(c.key);
 });
 pick=owners[0]||admins[0]||'';
 if(!pick)return V.toast('warning','Abhi koi staff online nahi — thodi der baad try karo');
 return ChatUI.openWith(pick);
 }catch(e){ V.toast('error','Staff load fail: '+(e.message||e)) }
 },

 tab:function(t){this.tabC=t;document.querySelectorAll('#sc-chat .ctabs .sgi').forEach(function(x){x.classList.toggle('sel',x.dataset.t===t)});this.load()},

 /* FAST: apna index (1 read) → metas parallel. Rules deny = fallback query + self-heal */
 load:async function(){
 var w=V.g('chatL');
 if(!w)return;
 var tab=this.tabC;
 /* v5.8.5 INSTANT LIST: pichla rendered list cache se TURANT paint — db background me refresh hota hai */
 var _cc=null;try{_cc=JSON.parse(localStorage.getItem('vexaChatCache')||'null')}catch(e){}
 var _hadCache=!!(_cc&&_cc.uid===V.uid&&_cc.tab===tab&&_cc.html);
 if(_hadCache){w.innerHTML=_cc.html}
 else{w.innerHTML='<div class="spn" style="margin:20px auto"></div>'}
 try{
 var arr=[];
 var idxS=await Promise.race([
 db.ref('chatIdx/'+V.uid+'/chats').get().catch(function(){return null}),
 new Promise(function(res){setTimeout(function(){res('V585TO')},6000)})
 ]);
 if(idxS==='V585TO'){
 /* v5.8.5: net slow — blank spinner kabhi nahi; cache ho to wo hi, warna Retry button */
 if(!_hadCache){w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-clock></use></svg></div><div class="et">Net slow — chats abhi load nahi hue</div><button class="exbtn" onclick="ChatUI.load()">↻ Retry</button></div>'}
 else{try{V.toast('warning','Net slow — cached chats dikh rahe hain',4000)}catch(e){}}
 return;
 }
 if(idxS&&idxS.exists()&&idxS.numChildren()>0){
 var entries=[];
 idxS.forEach(function(x){var xv=x.val()||{};entries.push({cid:x.key,peer:xv.peer||null,grp:!!xv.group,at:xv.updatedAt||0})});
 var metas=await Promise.all(entries.map(function(e){
 return db.ref('chats/'+e.cid).get().catch(function(){return null});
 }));
 for(var i=0;i<entries.length;i++){
 var m=(metas[i]&&metas[i].val())||{};
 if(entries[i].grp){
 /* v6.4.0: group row — chats/{gid} meta se (name/lastMessage/unread) */
 arr.push({id:entries[i].cid,peer:null,grp:true,val:{
 group:true,name:m.name||'Group',
 lastMessage:m.lastMessage||'',lastSender:m.lastSender||'',
 unread:(m.unread&&m.unread[V.uid])||0,
 updatedAt:(m.updatedAt||entries[i].at||0)
 }});
 continue;
 }
 var part={};part[V.uid]=true;
 if(entries[i].peer)part[entries[i].peer]=true;
 arr.push({id:entries[i].cid,peer:entries[i].peer,val:{
 participants:part,
 lastMessage:m.lastMessage||'',lastSender:m.lastSender||'',
 unread:(m.unread&&m.unread[V.uid])||0,
 updatedAt:(m.updatedAt||entries[i].at||0)
 }});
 }
 }else{
 /* FALLBACK (v3.1): chatIdx se load — chats node-wide query removed */
 var s=await db.ref('chatIdx/'+V.uid+'/chats').get().catch(function(){return null});
 if(!s||!s.exists()){
 w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-chat></use></svg></div><div class="et">'+(tab==='unread'?'📥 No unread':tab==='locked'?'🔒 No locked chats':tab==='arch'?'🗄️ No archived':'💬 No chats yet')+'</div><div class="ex">Search → Message</div></div>';
 return;
 }
 var ck=[];s.forEach(function(c){ck.push(c.key)});
 var metas=await Promise.all(ck.map(function(k){return db.ref('chats/'+k).get().catch(function(){return null})}));
 metas.forEach(function(m,i){
 if(m&&m.exists()){
 var v=m.val(),other=null;
 for(var k in (v.participants||{})){if(k!==V.uid)other=k}
 if(other)arr.push({id:ck[i],peer:other,val:v});
 }
 });
 }
 arr.sort(function(a,b){return (b.val.updatedAt||0)-(a.val.updatedAt||0)});
 var pAll=await Promise.all([
 db.ref('archIdx/'+V.uid).get().catch(function(){return null}),
 db.ref('chatLocks/'+V.uid).get().catch(function(){return null}),
 db.ref('users/'+V.uid+'/muted').get().catch(function(){return null})
 ]);
 var arch=(pAll[0]&&pAll[0].exists())?(pAll[0].val()||{}):{};
 var locks=(pAll[1]&&pAll[1].exists())?(pAll[1].val()||{}):{};
 var muted=(pAll[2]&&pAll[2].exists())?(pAll[2].val()||{}):{};
 /* local filter — koi await nahi */
 var rows0=[];
 for(var j=0;j<arr.length;j++){
 try{
 var c0=arr[j],cid0=c0.id,other0=c0.peer;
 var isArch=!!arch[cid0];
 if(tab==='arch'&&!isArch)continue;
 if(tab!=='arch'&&isArch)continue;
 /* v6.4.0: group rows — peer nahi hota, direct push */
 if(c0.grp){rows0.push({cid:cid0,other:null,grp:true,c:c0.val});continue}
 if(!other0){
 for(var k2 in (c0.val.participants||{})){if(k2!==V.uid)other0=k2}
 }
 if(!other0)continue;
 var un0=(c0.val.unread&&c0.val.unread[V.uid])||0;
 if(tab==='unread'&&!un0)continue;
 if(tab==='locked'&&!locks[cid0])continue;
 rows0.push({cid:cid0,other:other0,c:c0.val});
 }catch(e){console.warn('chat row skip:',e)}
 }
 if(!rows0.length){
 w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-chat></use></svg></div><div class="et">'+(tab==='unread'?'📥 No unread chats':tab==='locked'?'🔒 No locked chats':tab==='arch'?'🗄️ No archived chats':'💬 No chats yet')+'</div><div class="ex">Search → Message</div></div>';
 return;
 }
 var us=await Promise.all(rows0.map(function(o){
 /* v6.4.0: group rows ke liye pubUser nahi — null resolve */
 return o.grp?Promise.resolve(null):V.pubUser(o.other).catch(function(){return null});
 }));
 /* <svg><use href=#i-heart></use></svg>TEMP: temp account ki list me sirf owner/admin rows rakho */
 if(typeof me!=='undefined'&&me&&me.tempRecovery){
 var keep=[];
 for(var tq=0;tq<rows0.length;tq++){
 var tur=((us[tq]||{}).role||'');
 if(tur==='owner'||tur==='admin')keep.push(tq);
 }
 if(!keep.length){
 w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-chat></use></svg></div><div class="et">🛡️ Sirf staff chat allowed</div><div class="ex"><svg><use href=#i-heart></use></svg> Staff intro message ka wait karo</div></div>';
 return;
 }
 var r2=[],u2=[];
 for(var kq=0;kq<keep.length;kq++){r2.push(rows0[keep[kq]]);u2.push(us[keep[kq]])}
 rows0=r2;us=u2;
 }
 var h='';
 for(var q=0;q<rows0.length;q++){
 var o2=rows0[q],u2=us[q]||{displayName:'User'};
 var cid2=o2.cid,c2=o2.c;
 var un2=(c2.unread&&c2.unread[V.uid])||0;
 /* v6.4.0: group row render — group avatar + name */
 if(o2.grp){
 h+='<div class="crow" onclick="ChatUI.openGroup(\''+cid2+'\')"><div class="ava md cava-g">'+V.esc((c2.name||'G').charAt(0).toUpperCase())+'</div>'
 +'<div class="cri"><div class="crt"><div class="crn">'+V.esc(c2.name||'Group')+'</div><div class="crtm">'+V.timeAgo(c2.updatedAt)+'</div></div>'
 +'<div class="crb"><div class="crp">'+(c2.lastSender===V.uid?'You: ':'')+V.esc(c2.lastMessage||'Group chat')+'</div>'+(un2?'<span class="cru">'+un2+'</span>':'')+'</div></div></div>';
 continue;
 }
 h+='<div class="crow" onclick="V.toChat(\''+o2.other+'\')">'+V.ava(u2,'md')
 +'<div class="cri"><div class="crt"><div class="crn">'+V.nameB(u2)+(locks[cid2]?' <svg><use href=#i-lock></use></svg>':'')+(muted[cid2]?' ':'')+'</div><div class="crtm">'+V.timeAgo(c2.updatedAt)+'</div></div>'
 +'<div class="crb"><div class="crp">'+(c2.lastSender===V.uid?'You: ':'')+V.esc(c2.lastMessage||'Say hi ')+'</div>'+(un2?'<span class="cru">'+un2+'</span>':'')+'</div></div></div>';
 }
 w.innerHTML=h;
 try{localStorage.setItem('vexaChatCache',JSON.stringify({uid:V.uid,tab:tab,html:h,t:Date.now()}))}catch(e){}
 }catch(e){
 console.error('chat load error:',e);
 w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">⚠️ Load failed</div><div class="ex sm mut">'+V.esc(e.message||'')+'</div></div>';
 }
 }
};

/* ================= CALLS — null guards ================= */
const Calls={
 pc:null,callId:null,type:null,timer:null,secs:0,stream:null,role:null,peer:null,unsubs:[],screenStream:null,speakerOn:true,_endedByMe:false,_candQ:[],_rdy:false,
 /* v7.2.0 INSTA/WHATSAPP CALL VIEW state — remote camera + screen DUAL stream,
 main video (bada) + PIP (chhota), tap-to-swap, screen share renegotiation ke saath */
 _remCam:null,_remScr:null,_remAud:null,_camStreamId:null,_peerScreen:false,_myScreen:false,_swapped:false,
 cfg:{iceServers:[
 {urls:'stun:stun.l.google.com:19302'},
 {urls:'turn:openrelay.metered.ca:80',username:'openrelayproject',credential:'openrelayproject'},
 {urls:'turn:openrelay.metered.ca:443',username:'openrelayproject',credential:'openrelayproject'},
 {urls:'turn:openrelay.metered.ca:443?transport=tcp',username:'openrelayproject',credential:'openrelayproject'}
 ]},
 startWith:async function(uid,type){
 if(!uid)return;
 var act=(type==='voice')?'voiceCall':'videoCall';
 var chk=await Privacy.check(act,uid);
 if(!chk.ok)return V.toast('warning',chk.msg);
 this.start(uid,type);
 },
 /* v6.4.2 CAMERA FIX: front camera (facingMode:'user') — pehle `video:true` se
 Android par aksar BACK camera khulta tha. Constraint reject ho to plain
 request pe fallback. API missing ho to clear error. */
 /* v7.3.2 BLUR FIX (user: "video call me sab kuch blur ho ja") — 640x480 capture poora
 frame scale-down hota tha = blur. Ab 720p30 ideal (device support na kare to browser
 khud negotiate karta hai; plain-video fallback niche pehle se hai) */
getMedia:async function(wantVideo){
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){throw new Error('Camera/Mic API available nahi hai (HTTPS + modern browser chahiye)')}
 var ac={audio:{echoCancellation:true,noiseSuppression:true},video:wantVideo?{facingMode:'user',width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30,max:30}}:false};
 try{ return await navigator.mediaDevices.getUserMedia(ac) }
 catch(e){
 if(wantVideo){try{ return await navigator.mediaDevices.getUserMedia({audio:true,video:true}) }catch(e2){throw e}}
 throw e;
 }
 },
 /* ═══ v7.2.0 INSTA/WHATSAPP CALL — peer connection wiring (ek jagah) ═══
 Pehle ka bug: CSS videos sirf #callO.vmode par dikhate the, JS wo class add hi
 nahi karta tha → DONO side video display:none = "kuch nahi aa raha".
 Ab: layout() sab handle karta hai. Screen share DUAL-STREAM hai (renegotiation)
 → dono side screen + camera DONO dikhte hain (WhatsApp jaisa). */
 _wirePc:function(){
 var self=this;
 this.pc.ontrack=function(e){
 try{
 var st=(e.streams&&e.streams[0])||null;
 if(e.track&&e.track.kind==='video'){
 if(st&&self._camStreamId&&st.id!==self._camStreamId){
 /* DUSRA video stream = peer ne SCREEN SHARE start kiya */
 self._remScr=st;self._peerScreen=true;
 try{var vt=st.getVideoTracks()[0];if(vt)vt.onended=function(){self._peerScreen=false;self._remScr=null;self.layout()}}catch(se){}
 }else{
 if(st)self._camStreamId=st.id;
 self._remCam=st;
 }
 }
 if(!self._remAud&&st&&st.getAudioTracks().length)self._remAud=st;
 self.layout();
 if(!self.timer)self.startTimer();
 }catch(oe){console.warn('ontrack:',oe)}
 };
 /* v7.3.2 HANGUP-PROPAGATION (user: "ek side se katne par dono or se kat jaye"):
 peer apna pc.close() karte hi yahan disconnected/closed aata hai — Firebase ka
 status update late ho to bhi call dono side se kat jayegi (WebRTC-level truth) */
 this.pc.onconnectionstatechange=function(){
 try{
 if(!self.callId||!self.pc)return;
 var s2=self.pc.connectionState;
 if(s2==='failed'||s2==='closed'){if(!self._endedByMe)V.toast('info','Call ended');self.cleanup();return}
 if(s2==='disconnected'){setTimeout(function(){
 try{ if(self.callId&&self.pc&&(self.pc.connectionState==='disconnected'||self.pc.connectionState==='failed')){if(!self._endedByMe)V.toast('info','Call ended');self.cleanup()} }catch(e){}
 },2500)}
 }catch(e){}
 };
 this.pc.onicecandidate=function(e){if(e.candidate){try{db.ref('calls/'+self.callId+'/candidates/'+(self.role==='caller'?'caller':'callee')).push(e.candidate.toJSON())}catch(err){}}};
 /* v7.3.3 SHARPNESS: sender bitrate cap — do baar (renegotiation cover) */
 setTimeout(function(){self.sharpen()},400);setTimeout(function(){self.sharpen()},1600);
 /* screen share addTrack/removeTrack par yahan se AUTO re-offer jata hai */
 this.pc.onnegotiationneeded=async function(){
 if(!self._rdy||!self.callId||!self.pc)return;
 try{
 var of=await self.pc.createOffer();
 await self.pc.setLocalDescription(of);
 await db.ref('calls/'+self.callId+'/reOffer').set({type:of.type,sdp:of.sdp,by:V.uid,at:Date.now()});
 }catch(ne){console.warn('renego offer fail',ne)}
 };
 },
 /* v7.2.0 LAYOUT — main (bada) + pip (chhota) Insta/WhatsApp style:
 normal: main=remote cam · pip=mera cam | maine share kiya: main=meri screen · pip=remote cam
 peer ne share kiya: main=uski screen · pip=uska cam | PIP tap = swap (Insta jaisa) */
 layout:function(){
 var mv=V.g('vMain'),pv=V.g('vPip'),co=V.g('callO'),bd=V.g('ssBadge');
 if(!mv||!pv||!co)return;
 var myCam=this.stream,myScr=this.screenStream;
 var mine=function(st){return !!st&&(st===myCam||st===myScr)};
 var selfVid=(this.type==='video'&&this.stream&&this.stream.getVideoTracks().length)?this.stream:null;
 var main=null,pip=null;
 if(this._myScreen&&this.screenStream){main=this.screenStream;pip=this._remCam||selfVid}
 else if(this._peerScreen){main=this._remScr;pip=this._remCam||selfVid}
 else if(this.type==='video'){main=this._remCam;pip=selfVid}
 else{main=this._remAud;pip=null}
 if(!main&&this._remAud)main=this._remAud;
 if(this._swapped&&main&&pip){var tmp=main;main=pip;pip=tmp}
 if(main){mv.srcObject=main;mv.muted=!!mine(main);try{var pm=mv.play();if(pm&&pm.catch)pm.catch(function(){try{mv.muted=true;mv.play()}catch(pe2){}})}catch(pme){try{mv.muted=true;mv.play()}catch(pe3){}}}
 else{mv.srcObject=null}
 if(pip){pv.srcObject=pip;pv.muted=!!mine(pip);pv.classList.add('show');try{var pp=pv.play();if(pp&&pp.catch)pp.catch(function(){})}catch(pe){}}
 else{pv.srcObject=null;pv.classList.remove('show')}
 var sharing=!!(this._peerScreen||this._myScreen);
 co.classList.toggle('live',!!(main&&!mine(main))||sharing);
 co.classList.toggle('scr',sharing);
 if(bd)bd.classList.toggle('hidden',!sharing);
 },
 pipSwap:function(){this._swapped=!this._swapped;this.layout()},
 /* v7.2.0 RENEGOTIATION WATCHER — screen share ka re-offer/answer dono side */
 watchPeer:function(){
 var self=this;
 var r1=db.ref('calls/'+this.callId+'/reOffer').on('value',async function(s){
 var o=s.val();
 if(!o||o.by===V.uid||!self.pc||!self._rdy)return;
 try{
 await self.pc.setRemoteDescription(new RTCSessionDescription(o));
 var an=await self.pc.createAnswer();
 await self.pc.setLocalDescription(an);
 await db.ref('calls/'+self.callId+'/reAnswer').set({type:an.type,sdp:an.sdp,by:V.uid,at:Date.now()});
 self._flushCands();
 }catch(ne){console.warn('renego answer fail',ne)}
 });
 var r2=db.ref('calls/'+this.callId+'/reAnswer').on('value',async function(s){
 var a=s.val();
 if(!a||a.by===V.uid||!self.pc||!self._rdy)return;
 try{
 if(self.pc.signalingState==='have-local-offer'){await self.pc.setRemoteDescription(new RTCSessionDescription(a));self._flushCands()}
 }catch(ne){console.warn('renego apply fail',ne)}
 });
 var r3=db.ref('calls/'+this.callId+'/screen').on('value',function(s){
 var v=s.val();
 if(v==='off'&&self._peerScreen){self._peerScreen=false;self._remScr=null;self.layout()}
 });
 this.unsubs.push(function(){db.ref('calls/'+self.callId+'/reOffer').off('value',r1)});
 this.unsubs.push(function(){db.ref('calls/'+self.callId+'/reAnswer').off('value',r2)});
 this.unsubs.push(function(){db.ref('calls/'+self.callId+'/screen').off('value',r3)});
 },
 /* v6.4.2 CALL-SCREEN FIX: media fail hone par bhi call screen khuli rahegi —
 reason cSt me dikhega + Retry/End buttons (pehle sirf toast aata tha aur
 screen khulta hi nahi tha, isliye "call screen nahi dikh raha" lagta tha) */
 _mediaFail:function(e){
 var nm=(e&&e.name)||'',msg;
 if(nm==='NotAllowedError'||nm==='PermissionDeniedError')msg='Mic/Camera permission BLOCK hai — settings me allow karke Retry dabao';
 else if(nm==='NotFoundError'||nm==='DevicesNotFoundError')msg='Camera/Mic device nahi mila is device par';
 else if(nm==='NotReadableError'||nm==='TrackStartError')msg='Camera/Mic kisi doosre app me busy hai — wo band karke Retry dabao';
 else msg='Mic/Camera start fail'+((e&&e.message)?(' — '+e.message):'');
 V.toast('error',msg,6000);
 var cs=V.g('cSt');if(cs)cs.textContent='Call fail — permission check karo';
 this.ctrl('fail');
 },
 retryFail:function(){
 var p=this.peer,t=this.type;
 this.cleanup();
 Calls.start(p,t);
 },
 start:async function(peerUid,type){
 var self=this;
 /* FIX: busy-guard — double tap se do peer connection nahi banenge */
 if(this.pc||this.stream){V.toast('warning','Pehle se call active hai');return}
 if(!peerUid||!type){V.toast('error','Call start nahi ho saka');return}
 this.type=type;this.role='caller';this.peer=peerUid;this._endedByMe=false;this._candQ=[];this._rdy=false;
 /* v6.4.2 CALL-SCREEN FIX: pehle call screen dikhao, USKE BAAD mic/camera maango —
 pehle getUserMedia fail (permission/camera busy) hote hi screen khulta hi nahi tha
 aur user ko lagta tha call hi nahi lag raha. Ab screen hamesha khulegi:
 fail hone par wahi screen reason + Retry/End dikhayegi. */
 var u={};
 try{ u=(await V.pubUser(peerUid))||{}; if(!u.profilePhoto){var auto=await V.autoAvatar(peerUid);if(auto){u.profilePhoto=auto}} }catch(e){}
 this.show(u,'Connecting…');
 try{
 this.stream=await this.getMedia(type==='video');
 this.show(u,'Calling…');
 }
 catch(e){ return this._mediaFail(e) }
 /* FIX: signaling error pe call UI hang na ho — full try/catch */
 try{
 this.callId=db.ref('calls').push().key;
 this.pc=new RTCPeerConnection(this.cfg);
 this.stream.getTracks().forEach(function(t){self.pc.addTrack(t,self.stream)});
 this._wirePc(); /* v7.2.0: ontrack/onicecandidate/renegotiation ek jagah */
 var offer=await this.pc.createOffer();
 await this.pc.setLocalDescription(offer);
 await db.ref('calls/'+this.callId).set({caller:V.uid,callerName:me.displayName,callerPhoto:me.profilePhoto||'',peer:peerUid,type:type,status:'ringing',offer:{type:offer.type,sdp:offer.sdp},createdAt:Date.now()});
 db.ref('notifs/'+peerUid+'/notifications').push({type:'call',callType:type,callId:this.callId,from:V.uid,fromName:me.displayName,read:false,at:Date.now()});
 setTimeout(async function(){
 try{
 if(!self.callId)return;
 var s=(await db.ref('calls/'+self.callId+'/status').get()).val();
 if(s==='ringing'&&self.role==='caller'&&!self.timer){
 await db.ref('calls/'+self.callId).update({status:'missed'});
 db.ref('callIdx/'+self.peer+'/callHistory').push({peer:V.uid,type:self.type,direction:'in',status:'missed',at:Date.now()});
 db.ref('callIdx/'+V.uid+'/callHistory').push({peer:self.peer,type:self.type,direction:'out',status:'missed',at:Date.now()});
 V.toast('info','No answer');self.cleanup();
 }
 }catch(e){}
 },30000);
 this.watchAccepted();
 this.watchCands('callee');
 this.watchPeer(); /* v7.2.0: screen-share renegotiation */
 }catch(e){
 console.error('call start error:',e);
 V.toast('error','Call start fail — dobara try karo');
 this.cleanup();
 }
 },
 show:function(u,status){
 var lbl=V.g('cLbl');if(lbl)lbl.textContent=(this.role==='callee')?'Incoming':'Outgoing';
 var ph=u.profilePhoto||'';
 var ca=V.g('cAva');
 if(ca){
 if(ph){
 if(ph.indexOf('data:')===0){ca.style.backgroundImage='url('+ph+')'}
 else{ca.style.backgroundImage="url('"+ph+"')"}
 ca.textContent='';
 }else{ca.style.backgroundImage='';ca.textContent=(u.displayName||'?').charAt(0)}
 }
 var cn=V.g('cName');if(cn)cn.textContent=u.displayName||'User';
 var cs=V.g('cSt');if(cs)cs.textContent=status;
 var co=V.g('callO');if(co){co.classList.add('open');co.classList.remove('live','scr')}
 this.layout(); /* v7.2.0: Insta-style main+pip — self cam bhi yahin bind hota hai */
 this.ctrl('ringing');
 },
 ctrl:function(phase){
 var c=V.g('cCtrl');if(!c)return;
 if(phase==='fail'){c.innerHTML='<button class="ccb acc" onclick="Calls.retryFail()" title="Dobara try"><svg><use href=#i-phone></use></svg></button><button class="ccb end" onclick="Calls.end()"><svg><use href=#i-close></use></svg></button>'}
 else if(phase==='ringing'&&this.role==='caller'){c.innerHTML='<button class="ccb end" onclick="Calls.end()"><svg><use href=#i-close></use></svg></button>'}
 else if(phase==='ringing'&&this.role==='callee'){c.innerHTML='<button class="ccb acc" onclick="Calls.accept()"><svg><use href=#i-phone></use></svg></button><button class="ccb end" onclick="Calls.reject()"><svg><use href=#i-close></use></svg></button>'}
 else{c.innerHTML='<button class="ccb" id="mBtn" onclick="Calls.mute()"><svg><use href=#i-mic></use></svg></button><button class="ccb" id="spkBtn" onclick="Calls.toggleSpeaker()"><svg><use href=#i-speaker></use></svg></button><button class="ccb end" onclick="Calls.end()"><svg><use href=#i-close></use></svg></button>'
 +(this.type==='video'?'<button class="ccb" id="cBtn" onclick="Calls.cam()"><svg><use href=#i-camera></use></svg></button>'
 +(navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia?'<button class="ccb ss" id="ssB" onclick="Calls.shareScreen()" title="Screen share"><svg><use href=#i-monitor></use></svg></button>':'') /* v7.2.0: getDisplayMedia na ho (mobile) to button hi nahi */
 :'');
 }
 },
 /* v7.0.0: remote answer set hote hi candidate queue FLUSH + autoplay-block
 fallback — video pehli baar sahi chalega */
 watchAccepted:function(){
 var self=this;
 var cb=db.ref('calls/'+this.callId+'/status').on('value',async function(s){
 var v=s.val();
 if(v==='accepted'&&self.role==='caller'){
 var cs=V.g('cSt');if(cs)cs.textContent='Connected…';
 /* FIX: caller ko active controls — mute/speaker/cam buttons ab dikhenge */
 self.ctrl('active');
 var ans=(await db.ref('calls/'+self.callId+'/answer').get().catch(function(){return null}));
 var av=ans&&ans.val();
 if(av&&self.pc&&!self.pc.currentRemoteDescription){try{await self.pc.setRemoteDescription(new RTCSessionDescription(av));self._rdy=true;self._flushCands()}catch(e){}}
 else if(!av&&!self.pc.currentRemoteDescription){
 setTimeout(async function(){
 try{
 var a2=(await db.ref('calls/'+self.callId+'/answer').get()).val();
 if(a2&&self.pc&&!self.pc.currentRemoteDescription){try{await self.pc.setRemoteDescription(new RTCSessionDescription(a2));self._rdy=true;self._flushCands()}catch(e){}}
 }catch(e){}
 },900);
 }
 else if(av&&self.pc&&self.pc.currentRemoteDescription&&!self._rdy){self._rdy=true;self._flushCands()}
 }
 if(v==='ended'){
 if(!self._endedByMe)V.toast('info','Call ended');
 self.cleanup();
 return;
 }
 if(v==='rejected'){if(!self._endedByMe)V.toast('info','Declined');self.cleanup();return}
 /* FIX: 'missed' dono roles ke liye — callee ki incoming screen bhi auto-band hogi */
 if(v==='missed'){self.cleanup();return}
 });
 /* v7.3.2 SIGNAL-2: endedAt watcher — status node ke bade update me delay ho to ye
 chhota child turant fire → callee/caller koi bhi kaate, doosri side auto-band */
 var ce=db.ref('calls/'+this.callId+'/endedAt').on('value',function(s2){
 if(s2.exists()){if(!self._endedByMe)V.toast('info','Call ended');self.cleanup()}
 });
 this.unsubs.push(function(){db.ref('calls/'+self.callId+'/endedAt').off('value',ce)});
 this.unsubs.push(function(){db.ref('calls/'+self.callId+'/status').off('value',cb)});
 },
 /* v7.0.0 AUTOPLAY-FIX: unmuted remote video kai browsers/APK WebView me block
 hota hai — play() reject ho to muted autoplay (hamesha allowed) chalu karte
 hain aur pehle tap par unmute kar dete hain */
 resumeRemote:function(){
 var un=function(){
 var vr=V.g('vMain');
 if(vr&&vr.srcObject){try{vr.muted=false;var p=vr.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}
 };
 try{document.addEventListener('click',un,{once:true})}catch(e){}
 try{document.addEventListener('touchstart',un,{once:true})}catch(e){}
 },
 watchCands:function(from){
 var self=this;
 this._candQ=this._candQ||[];
 var cb=db.ref('calls/'+this.callId+'/candidates/'+from).on('child_added',async function(s){
 var c=s.val();
 /* v7.0.0 VIDEO-FIX (root cause): remote description set hone se PEHLE candidate
 aaye to addIceCandidate throw hota tha aur candidate PERMANENTLY lost ho jata tha
 — call "connected" dikhti thi par video/audio flow nahi hota tha. Ab candidate
 queue hota hai aur setRemoteDescription ke turant baad flush hota hai. */
 if(self.pc&&self._rdy){try{await self.pc.addIceCandidate(new RTCIceCandidate(c))}catch(e){}}
 else self._candQ.push(c);
 });
 this.unsubs.push(function(){db.ref('calls/'+self.callId+'/candidates/'+from).off('child_added',cb)});
 },
 _flushCands:async function(){
 var q=this._candQ||[];this._candQ=[];
 for(var i=0;i<q.length;i++){try{await this.pc.addIceCandidate(new RTCIceCandidate(q[i]))}catch(e){}}
 },
 incoming:async function(callId,data){
 if(!data||!data.caller)return;
 if(this.pc||this.stream){try{await db.ref('calls/'+callId+'/status').set('rejected')}catch(e){}return}
 this.callId=callId;this.role='callee';this.type=data.type;this.peer=data.caller;this._endedByMe=false;this._candQ=[];this._rdy=false;
 var chk=await Privacy.check((data.type==='voice')?'voiceCall':'videoCall',data.caller);
 if(!chk.ok){try{db.ref('calls/'+callId+'/status').set('rejected')}catch(e){}this.cleanup();return}
 this.show({displayName:data.callerName,profilePhoto:data.callerPhoto},'Incoming call…');
 /* FIX: callee ko bhi status watcher — caller end/reject kare to screen auto-band hogi */
 this.watchAccepted();
 this.watchCands('caller');
 },
 accept:async function(){
 var self=this;
 var cs=V.g('cSt');if(cs)cs.textContent='Connecting…';
 try{ this.stream=await this.getMedia(this.type==='video') }
 catch(e){
 var nm=(e&&e.name)||'';
 V.toast('error',(nm==='NotAllowedError'?'Mic/Camera permission block hai — settings me allow karo':(nm==='NotReadableError'?'Camera doosre app me busy hai':'Mic/Camera nahi khula'))+' — call cancel ho gayi',5000);
 return this.reject();
 }
 this.pc=new RTCPeerConnection(this.cfg);
 this.stream.getTracks().forEach(function(t){self.pc.addTrack(t,self.stream)});
 this._wirePc(); /* v7.2.0: ontrack/onicecandidate/renegotiation ek jagah */
 this.layout(); /* self cam → PIP */
 var s=(await db.ref('calls/'+this.callId).get()).val();
 /* FIX: call expire/cancel ho gaya to crash nahi — safe exit */
 if(!s||!s.offer){V.toast('error','Call expire ho gaya');return this.cleanup()}
 if(s.status==='ended'||s.status==='rejected'||s.status==='missed'){V.toast('info','Call already ended');return this.cleanup()}
 try{await this.pc.setRemoteDescription(new RTCSessionDescription(s.offer));this._rdy=true;this._flushCands()}catch(e){}
 var ans=await this.pc.createAnswer();
 await this.pc.setLocalDescription(ans);
 await db.ref('calls/'+this.callId).update({status:'accepted',answer:{type:ans.type,sdp:ans.sdp}});
 this.watchPeer(); /* v7.2.0: screen-share renegotiation (callee side) */
 this.ctrl('active');
 this.startTimer();
 },
 reject:async function(){
 this._endedByMe=true;
 try{
 await db.ref('calls/'+this.callId).update({status:'rejected',endedAt:Date.now(),endedBy:V.uid});
 db.ref('callIdx/'+this.peer+'/callHistory').push({peer:V.uid,type:this.type,direction:'out',status:'declined',at:Date.now()});
 db.ref('callIdx/'+V.uid+'/callHistory').push({peer:this.peer,type:this.type,direction:'in',status:'declined',at:Date.now()});
 }catch(e){}
 this.cleanup();
 },
 /* ═══ v7.3.3 VIDEO SHARPNESS FIX (user: "video call me screen blur ho ja raha hai") ═══
 Default sender par weak network me encoder resolution ghatata hai = blurry video.
 Camera 2.5Mbps + 'motion' hint · Screen share 4Mbps + 'detail' hint (text sharp). */
 sharpen:function(){
 try{
 var self=this;
 if(!this.pc)return;
 (this.pc.getSenders()||[]).forEach(function(sd){
 try{
 if(!sd||!sd.track||sd.track.kind!=='video')return;
 var isScr=!!(self.screenStream&&self.screenStream.getTracks().indexOf(sd.track)>-1);
 if(sd.track.contentHint!==undefined){try{sd.track.contentHint=isScr?'detail':'motion'}catch(e){}}
 var p=sd.getParameters();
 if(!p.encodings||!p.encodings.length)p.encodings=[{}];
 p.encodings[0].maxBitrate=isScr?4000000:2500000;
 try{p.degradationPreference=isScr?'maintain-resolution':'balanced'}catch(e){}
 var r=sd.setParameters(p);if(r&&r.catch)r.catch(function(){});
 }catch(e){}
 });
 }catch(e){}
 },
 end:async function(){
 this._endedByMe=true;
 try{
 if(this.callId){
 await db.ref('calls/'+this.callId).update({status:'ended',duration:this.secs,endedAt:Date.now(),endedBy:V.uid}); /* v7.3.2 HANGUP-PROPAGATION: endedAt chhota independent signal — status path late/atak jaye to bhi remote TURANT cut */
 db.ref('callIdx/'+V.uid+'/callHistory').push({peer:this.peer,type:this.type,direction:(this.role==='caller')?'out':'in',status:'completed',at:Date.now()});
 db.ref('callIdx/'+this.peer+'/callHistory').push({peer:V.uid,type:this.type,direction:(this.role==='caller')?'in':'out',status:'completed',at:Date.now()});
 }
 }catch(e){}
 this.cleanup();
 },
 toggleSpeaker:function(){
 this.speakerOn=!this.speakerOn;
 var b=V.g('spkBtn');
 if(b){
 b.innerHTML=this.speakerOn?'<svg><use href=#i-speaker></use></svg>':'<svg><use href=#i-music></use></svg>';
 b.classList.toggle('off',!this.speakerOn);
 }
 V.toast('info',this.speakerOn?'<svg><use href=#i-speaker></use></svg> Speaker ON':'<svg><use href=#i-music></use></svg> Earphone mode',2000);
 },
 shareScreen:async function(){
 var self=this;
 if(!this.pc||!this.stream){V.toast('error','Call active nahi hai');return}
 if(this.type!=='video'){V.toast('warning','<svg><use href=#i-monitor></use></svg> Screen share sirf video call me available hai');return}
 /* v7.2.0: getDisplayMedia sirf desktop browsers me hai — mobile par clear message */
 if(!navigator.mediaDevices||!navigator.mediaDevices.getDisplayMedia){V.toast('warning','<svg><use href=#i-monitor></use></svg> Screen share is device/browser me available nahi — desktop Chrome/Edge try karo',6000);return}
 /* toggle: already sharing → stop */
 if(this.screenStream){this.stopScreen();return}
 try{
 this.screenStream=await navigator.mediaDevices.getDisplayMedia({video:true,audio:false});
 var st=this.screenStream.getVideoTracks()[0];
 /* v7.2.0 DUAL-STREAM FIX: pehle replaceTrack tha → peer ko screen nahi dikhti
 thi (camera track REPLACE ho jata tha). Ab NAYA track add — onnegotiationneeded
 re-offer bhejta hai, peer re-answer karta hai → peer ki screen + camera DONO live */
 this._scrSender=this.pc.addTrack(st,this.screenStream);
 var slf=this;setTimeout(function(){slf.sharpen()},700);setTimeout(function(){slf.sharpen()},2200); /* v7.3.3: screen 4Mbps + detail hint */
 this._myScreen=true;
 st.onended=function(){self.stopScreen()};
 try{await db.ref('calls/'+this.callId+'/screen').set('on')}catch(e){}
 this.layout();
 var sb2=V.g('ssB');if(sb2)sb2.classList.add('on');
 V.toast('success','Screen sharing ON <svg><use href=#i-monitor></use></svg>');
 }catch(e){
 V.toast('error',e.name==='NotAllowedError'?'Screen share cancel/permission denied':'Screen share failed: '+e.message,4000);
 }
 },
 stopScreen:async function(){
 var self=this;
 try{
 if(this.screenStream){
 this.screenStream.getTracks().forEach(function(t){t.stop()});
 this.screenStream=null;
 }
 if(this._scrSender&&this.pc){try{this.pc.removeTrack(this._scrSender)}catch(re){console.warn('rm sender',re)}}
 this._scrSender=null;
 this._myScreen=false;
 try{await db.ref('calls/'+this.callId+'/screen').set('off')}catch(e){}
 this.layout();
 var sb2=V.g('ssB');if(sb2)sb2.classList.remove('on');
 V.toast('info','Screen sharing OFF');
 }catch(e){console.warn('stopScreen:',e)}
 },
 mute:function(){
 var t=this.stream&&this.stream.getAudioTracks()[0];
 if(t){t.enabled=!t.enabled;var b=V.g('mBtn');if(b){b.innerHTML=t.enabled?'<svg><use href=#i-mic></use></svg>':'<svg><use href=#i-mute></use></svg>';b.classList.toggle('off',!t.enabled)}}
 },
 cam:function(){
 var t=this.stream&&this.stream.getVideoTracks()[0];
 if(t){t.enabled=!t.enabled;var b=V.g('cBtn');if(b){b.innerHTML=t.enabled?'<svg><use href=#i-camera></use></svg>':'<svg><use href=#i-ban></use></svg>';b.classList.toggle('off',!t.enabled)}}
 },
 startTimer:function(){
 if(this.timer)return;
 var ct=V.g('cTmr');if(ct)ct.classList.remove('hidden');
 var self=this;
 this.timer=setInterval(function(){
 self.secs++;
 var ct2=V.g('cTmr');
 if(ct2)ct2.textContent=String(Math.floor(self.secs/60)).padStart(2,'0')+':'+String(self.secs%60).padStart(2,'0');
 },1000);
 },
 cleanup:function(){
 this._endedByMe=false;
 this._rdy=false; /* v7.0.0: ICE queue reset — agli call fresh */
 this.unsubs.forEach(function(u){try{u()}catch(e){}});
 this.unsubs=[];
 this._candQ=[];
 clearInterval(this.timer);this.timer=null;this.secs=0;
 try{if(this.pc)this.pc.close()}catch(e){}
 this.pc=null;
 try{if(this.screenStream)this.screenStream.getTracks().forEach(function(t){t.stop()})}catch(e){}
 this.screenStream=null;
 this._scrSender=null;
 try{if(this.stream)this.stream.getTracks().forEach(function(t){t.stop()})}catch(e){}
 this.stream=null;
 /* v7.2.0: Insta-view state reset */
 this._remCam=null;this._remScr=null;this._remAud=null;this._camStreamId=null;
 this._peerScreen=false;this._myScreen=false;this._swapped=false;
 var co=V.g('callO');if(co)co.classList.remove('live','scr');
 var bd=V.g('ssBadge');if(bd)bd.classList.add('hidden');
 /* v7.2.0: video elements reset — agli call me stale frame nahi aayega */
 var mv=V.g('vMain');if(mv){mv.srcObject=null;mv.muted=false}
 var pv=V.g('vPip');if(pv){pv.srcObject=null;pv.classList.remove('show')}
 var co2=V.g('callO');if(co2)co2.classList.remove('open');
 var ct=V.g('cTmr');if(ct)ct.classList.add('hidden');
 /* FIX: full state reset — agli call fresh shuru hogi */
 this.callId=null;this.role=null;this.peer=null;this.type=null;
 }
};
var callWatchOn=false;
function watchIncoming(){
 if(callWatchOn)return;
 callWatchOn=true;
 /* <svg><use href=#i-lock></use></svg>v3.1: calls node pe world-query AB ALLOWED NAHI (participant-scoped rules) —
 incoming calls apni notifications se detect hote hain (type:'call') */
 db.ref('notifs/'+V.uid+'/notifications').limitToLast(5).on('child_added',function(s){
 var v=s.val()||{};
 if(v.type!=='call'||!v.callId)return;
 db.ref('calls/'+v.callId).get().then(function(cs){
 var c=cs.val();
 /* FIX: v.caller guard — corrupt/adhoora record incoming screen nahi kholega */
 if(c&&c.caller&&c.status==='ringing'&&c.peer===V.uid&&!Calls.pc&&!Calls.stream&&(Date.now()-(c.createdAt||0))<60000)Calls.incoming(v.callId,c);
 }).catch(function(){});
 },function(){});
}

/* ================= CALLS UI — parallel ================= */
const CallsUI={
 f:'all',
 filter:function(f){this.f=f;document.querySelectorAll('#sc-calls .ctabs .sgi').forEach(function(x){x.classList.toggle('sel',x.dataset.f===f)});this.load()},
 load:async function(){
 var w=V.g('callsL');if(!w)return;
 var f=this.f;
 w.innerHTML='<div class="spn" style="margin:20px auto"></div>';
 try{
 var s=await db.ref('callIdx/'+V.uid+'/callHistory').limitToLast(60).get();
 if(!s.exists()){w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-phone></use></svg></div><div class="et">📞 No calls yet</div></div>';return}
 var arr=[];s.forEach(function(c){arr.push(c.val())});arr.reverse();
 var filtered=arr.filter(function(c){
 if(f==='missed')return c.status==='missed';
 if(f==='in')return c.direction==='in';
 if(f==='out')return c.direction==='out';
 return true;
 });
 var rows=await Promise.all(filtered.map(function(c){
 return V.pubUser(c.peer).then(function(uu){
 var u=uu||{displayName:'Unknown'};
 var ic=(c.type==='video')?'<svg><use href=#i-video></use></svg>':'<svg><use href=#i-phone></use></svg>';
 /* FIX: purane records me type missing ho to voice call fallback */
 return '<div class="clrow'+(c.status==='missed'?' miss':'')+'" onclick="V.toCall(\''+c.peer+'\',\''+(c.type||'voice')+'\')">'+V.ava(u,'md')
 +'<div class="cli"><div class="cln">'+V.esc(u.displayName)+'</div><div class="cls">'+ic+' '+(c.direction==='out'?'↗':'↙')+' '+(c.status||'')+' · '+V.timeAgo(c.at)+'</div></div><button class="bico">'+ic+'</button></div>';
 });
 }));
 w.innerHTML=rows.join('')||'<div class="empo"><div class="ei"><svg><use href=#i-phone></use></svg></div><div class="et">📞 No calls yet</div></div>';
 }catch(e){
 console.error('calls load:',e);
 w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">⚠️ Load failed</div><div class="ex sm mut">'+V.esc(e.message||'')+'</div></div>';
 }
 }
};

/* ================= GAMES — parallel pick ================= */
const Games={
 gameId:null,type:null,peer:null,unsub:null,mySym:'p1',_rt:null,
 types:[['ttt','Tic-Tac-Toe','','3 in a row wins'],['rps','Rock Paper Scissors','','Instant rounds'],['c4','Connect Four','<i class=dt-r></i>','Connect 4 discs'],['quiz','Quiz','<svg><use href=#i-cpu></use></svg>','Score points'],['reaction','Reaction Game','','Fastest tap wins']],
 QUIZ:[
 {q:'Firebase RTDB stores data as…',o:['Tables','JSON tree','Graphs','Blobs'],a:1},
 {q:'300 KB ≈ how many bytes?',o:['300,000','30,000','3M','300'],a:0},
 {q:'WebRTC media protocol?',o:['HTTP','SMTP','SRTP','FTP'],a:2},
 {q:'CSS variable?',o:['$var','@var','--var','var()'],a:2},
 {q:'Supabase provides…',o:['Storage+Postgres','CDN','Email','DNS'],a:0},
 {q:'NOT a JS type?',o:['string','boolean','float','symbol'],a:2},
 {q:'STUN helps with…',o:['NAT traversal','Storage','Auth','Fonts'],a:0},
 {q:'Emoji are…',o:['Images','Unicode','GIFs','Fonts'],a:1}
 ],
 home:function(){
 var gl=V.g('gamesL');if(!gl)return;
 var h='<div class="gcard" style="border-color:var(--wn);margin-bottom:6px" onclick="Games.openOffline()">'
 +'<div class="gci" style="background:rgba(255,170,0,.15)"></div>'
 +'<div><div class="gcn" style="color:var(--wn)"> NEUROSTORM Arcade</div><div class="gcd">7 Offline Games — solo play</div></div>'
 +'<span style="color:var(--tx3);font-size:18px">›</span></div>'
 +'<div class="stit" style="margin:14px 0 8px">Online — 2 Player</div>';
 for(var i=0;i<this.types.length;i++){
 var t=this.types[i];
 h+='<div class="gcard" onclick="Games.pick(\''+t[0]+'\')"><div class="gci">'+t[2]+'</div><div><div class="gcn">'+t[1]+'</div><div class="gcd">'+t[3]+'</div></div></div>';
 }
 gl.innerHTML=h;
 },
 openOffline:function(){location.href='game/game.html';},
 exitGame:function(){
 this.close();
 V.go('chat');
 },
 pick:function(t){
 db.ref('users/'+V.uid+'/following').get().then(async function(f){
 var h='<div class="fhint mb8">Choose a friend:</div>';
 if(!f.exists())h+='<div class="empo"><div class="ei"><svg><use href=#i-users></use></svg></div><div class="et">🤝 Follow someone first</div></div>';
 else{
 /* PERF: parallel — pehle sequential loop tha */
 var keys=Object.keys(f.val());
 var us=await Promise.all(keys.map(function(k){return V.pubUser(k)}));
 h+=keys.map(function(k,i){
 var u=us[i]||{};
 return '<div class="urow" onclick="Games.invite(\''+t+'\',\''+k+'\')">'+V.ava(u,'sm')+'<div class="uinf"><div class="unm">'+V.esc(u.displayName||'')+'</div></div><button class="btn bp bsm">Invite</button></div>';
 }).join('');
 }
 V.mOpen('Game — Invite',h);
 });
 },
 invite:async function(t,uid){
 var gid=db.ref('gamesAll').push().key;
 await db.ref('gamesAll/'+gid).set({type:t,p1:V.uid,p2:uid,status:'pending',turn:V.uid,state:null,at:Date.now()});
 db.ref('notifs/'+uid+'/notifications').push({type:'game',gameType:t,gameId:gid,from:V.uid,fromName:me.displayName,read:false,at:Date.now()});
 V.mClose();
 this.openGame(gid,t,uid);
 V.toast('info','Invite sent!');
 },
 openFromNotif:function(gid,t,from){
 if(!confirm('Accept game?')){try{db.ref('gamesAll/'+gid+'/status').set('rejected')}catch(e){}return}
 try{db.ref('gamesAll/'+gid+'/status').set('active')}catch(e){}
 this.openGame(gid,t,from);
 },
 toggle:function(){
 var gp=V.g('gpan');if(!gp)return;
 if(gp.classList.contains('open')){gp.classList.remove('open');if(ChatUI.peerUid){var fe=V.g('feye');if(fe)fe.classList.add('show')}return}
 if(!ChatUI.peerUid&&!this.peer){V.toast('info','Open a chat first <svg><use href=#i-eye></use></svg>');return}
 gp.classList.add('open');
 var fe2=V.g('feye');if(fe2)fe2.classList.remove('show');
 if(!this.gameId)this.openWith(ChatUI.peerUid||this.peer);
 },
 openWith:function(uid){
 if(!uid)return;
 this.peer=uid;
 var gp=V.g('gpan');if(gp)gp.classList.add('open');
 var fe=V.g('feye');if(fe)fe.classList.remove('show');
 var gt=V.g('gTitle');if(gt)gt.innerHTML='<svg><use href=#i-games></use></svg> Games';
 var h='';
 for(var i=0;i<this.types.length;i++){
 var t=this.types[i];
 h+='<div class="gcard" onclick="Games.invite(\''+t[0]+'\',\''+uid+'\')"><div class="gci">'+t[2]+'</div><div><div class="gcn">'+t[1]+'</div><div class="gcd">'+t[3]+'</div></div></div>';
 }
 var gb=V.g('gBody');if(gb)gb.innerHTML=h;
 },
 close:function(){
 var gp=V.g('gpan');if(gp)gp.classList.remove('open');
 if(this.unsub){try{this.unsub()}catch(e){}this.unsub=null}
 if(ChatUI.peerUid){var fe=V.g('feye');if(fe)fe.classList.add('show')}
 },
 openGame:async function(gid,t,peer){
 this.gameId=gid;this.type=t;this.peer=peer;
 var gp=V.g('gpan');if(gp)gp.classList.add('open');
 var fe=V.g('feye');if(fe)fe.classList.remove('show');
 var gn='Game';
 for(var i=0;i<this.types.length;i++){if(this.types[i][0]===t)gn=this.types[i][1]}
 var gt=V.g('gTitle');if(gt)gt.innerHTML='<svg><use href=#i-games></use></svg> '+gn;
 var p1=(await db.ref('gamesAll/'+gid+'/p1').get().catch(function(){return null}));
 this.mySym=((p1&&p1.val())===V.uid)?'p1':'p2';
 this.listen();
 },
 listen:function(){
 var self=this;
 if(this.unsub){try{this.unsub()}catch(e){}}
 var r=db.ref('gamesAll/'+this.gameId);
 var cb=r.on('value',async function(s){
 var g=s.val();if(!g)return;
 if(g.status==='pending'&&g.p2===V.uid){
 var gb0=V.g('gBody');
 if(gb0)gb0.innerHTML='<div class="garena tc"><p style="font-weight:800"><svg><use href=#i-games></use></svg> Game invite!</p><button class="btn bp blg mt16" onclick="Games.acceptInvite()"> Accept</button><button class="btn bds2 blg mt8" onclick="Games.rejectInvite()"> Reject</button></div>';
 return;
 }
 var pu=(await V.pubUser(self.peer))||{displayName:'?'};
 self.renderState(g,pu);
 });
 this.unsub=function(){r.off('value',cb)};
 },
 acceptInvite:async function(){try{await db.ref('gamesAll/'+this.gameId+'/status').set('active')}catch(e){}},
 rejectInvite:async function(){try{await db.ref('gamesAll/'+this.gameId+'/status').set('rejected')}catch(e){}},
 renderState:function(g,pu){
 var b=V.g('gBody');if(!b)return;
 if(g.status==='pending'){b.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-clock></use></svg></div><div class="et">Waiting…</div></div>';return}
 if(g.status==='rejected'){b.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-close></use></svg></div><div class="et">Rejected</div></div>';return}
 if(this.type==='ttt')this.ttt(g,pu,b);
 else if(this.type==='c4')this.c4(g,pu,b);
 else if(this.type==='rps')this.rps(g,pu,b);
 else if(this.type==='quiz')this.quiz(g,pu,b);
 else if(this.type==='reaction')this.react(g,pu,b);
 if((g.status==='done'||g.state==='done')&&this.type!=='rps'){
 var bar=document.createElement('div');
 bar.style.cssText='display:flex;gap:10px;justify-content:center;width:100%';
 bar.innerHTML='<button class="btn bp" onclick="Games.rematch()"> Rematch</button><button class="btn bds2" onclick="Games.exitGame()"><svg><use href=#i-power></use></svg> Exit to Chat</button>';
 b.appendChild(bar);
 }
 },
 banner:function(g){
 var my=(g.turn===V.uid);
 if(g.status==='done'||g.state==='done')return '<div class="gtb"> '+(g.winner==='draw'?'Draw!':(g.winner===V.uid?'You win! <svg><use href=#i-gift></use></svg>':'You lose!'))+'</div>';
 return '<div class="gtb '+(my?'my':'th')+'">'+(my?'<i class=dt-g></i> Your turn':'<i class=dt-y></i> Their turn')+'</div>';
 },
 ttt:function(g,pu,b){
 var st=Array.isArray(g.state)?g.state:Array(9).fill('');
 var turnMine=(g.turn===V.uid&&g.status!=='done');
 var wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 var winCells=[];
 for(var i=0;i<wins.length;i++){var w=wins[i];if(st[w[0]]&&st[w[0]]===st[w[1]]&&st[w[1]]===st[w[2]]){winCells=w;break}}
 var cells='';
 for(var k=0;k<9;k++)cells+='<div class="tttc '+(st[k]==='X'?'x':st[k]==='O'?'o':'')+' '+(winCells.indexOf(k)>-1?'win':'')+'" onclick="'+(turnMine&&!st[k]?('Games.tttMove('+k+')'):'')+'">'+st[k]+'</div>';
 b.innerHTML='<div class="garena">'+this.banner(g)+'<div class="ttt mt16">'+cells+'</div></div>';
 },
 tttMove:async function(i){
 var s=(await db.ref('gamesAll/'+this.gameId).get()).val();
 var st=Array.isArray(s.state)?s.state.slice():Array(9).fill('');
 if(st[i]||s.turn!==V.uid||s.status==='done')return;
 var my=(this.mySym==='p1')?'X':'O';
 st[i]=my;
 var wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
 var winner=null;
 for(var k=0;k<wins.length;k++){var w=wins[k];if(st[w[0]]&&st[w[0]]===st[w[1]]&&st[w[1]]===st[w[2]]){winner=st[w[0]];break}}
 var up={state:st,turn:(s.p1===V.uid)?s.p2:s.p1};
 if(winner){up.status='done';up.winner=((winner==='X'?'p1':'p2')===this.mySym)?V.uid:this.peer}
 else if(st.indexOf('')===-1){up.status='done';up.winner='draw'}
 await db.ref('gamesAll/'+this.gameId).update(up);
 },
 c4:function(g,pu,b){
 var st=Array.isArray(g.state)?g.state:Array(42).fill(0);
 var turnMine=(g.turn===V.uid&&g.status!=='done');
 var cells='';
 for(var i=0;i<42;i++)cells+='<div class="c4c '+(st[i]===1?'p1':st[i]===2?'p2':'')+' '+(((g.winCells||[]).indexOf(i)>-1)?'win':'')+'" onclick="'+(turnMine&&!st[i]?('Games.c4Drop('+(i%7)+')'):'')+'"></div>';
 b.innerHTML='<div class="garena">'+this.banner(g)+'<div class="c4b mt16">'+cells+'</div></div>';
 },
 c4Drop:async function(col){
 var s=(await db.ref('gamesAll/'+this.gameId).get()).val();
 var st=Array.isArray(s.state)?s.state.slice():Array(42).fill(0);
 if(s.turn!==V.uid||s.status==='done')return;
 var my=(this.mySym==='p1')?1:2;
 var placed=-1;
 for(var row=5;row>=0;row--){var idx=row*7+col;if(!st[idx]){st[idx]=my;placed=idx;break}}
 if(placed<0)return;
 function check(idx,p){
 var r=Math.floor(idx/7),c=idx%7;
 var dirs=[[0,1],[1,0],[1,1],[1,-1]];
 for(var d=0;d<dirs.length;d++){
 var dr=dirs[d][0],dc=dirs[d][1],cs=[idx];
 for(var k=1;k<4;k++){var rr=r+dr*k,cc=c+dc*k;if(rr<0||rr>5||cc<0||cc>6||st[rr*7+cc]!==p)break;cs.push(rr*7+cc)}
 for(var k2=1;k2<4;k2++){var rr2=r-dr*k2,cc2=c-dc*k2;if(rr2<0||rr2>5||cc2<0||cc2>6||st[rr2*7+cc2]!==p)break;cs.unshift(rr2*7+cc2)}
 if(cs.length>=4)return cs;
 }
 return null;
 }
 var wc=null,winner=null;
 for(var i=0;i<42;i++){if(st[i]===my){var w=check(i,my);if(w){wc=w;winner=V.uid;break}}}
 var up={state:st,turn:(s.p1===V.uid)?s.p2:s.p1};
 if(winner){up.status='done';up.winner=winner;up.winCells=wc}
 else if(st.indexOf(0)===-1){up.status='done';up.winner='draw'}
 await db.ref('gamesAll/'+this.gameId).update(up);
 },
 rps:function(g,pu,b){
 var my=g['move_'+this.mySym],op=g['move_'+((this.mySym==='p1')?'p2':'p1')];
 function show(m){return {rock:'',paper:'',scissors:''}[m]||''}
 var canPick=(g.status!=='done'&&!my);
 var ch='';
 var choices=['rock','paper','scissors'],icons=['','',''];
 for(var i=0;i<3;i++)ch+='<button class="rpsb'+(my===choices[i]?' sel':'')+'" '+(canPick?('onclick="Games.rpsMove(\''+choices[i]+'\')"'):'disabled')+'>'+icons[i]+'</button>';
 var mid=(my&&op)?(show(my)+' vs '+show(op)):(my||op)?'<svg><use href=#i-clock></use></svg>':' vs ';
 var res='';
 if(my&&op){
 var cls=(g.winner===V.uid)?'w':(g.winner&&g.winner!=='draw')?'l':'d';
 res='<div class="gres '+cls+'">'+(g.winner==='draw'?'Draw!':g.winner===V.uid?'You win!':'Opponent wins!')+'</div><div style="display:flex;gap:10px"><button class="btn bp" style="flex:1" onclick="Games.rpsNext()">▶ Next Round</button><button class="btn bds2" style="flex:1" onclick="Games.exitGame()"><svg><use href=#i-power></use></svg> Exit</button></div>';
 }
 b.innerHTML='<div class="garena">'+this.banner(g)+'<div class="rpsh">'+mid+'</div>'+res
 +'<div class="rpsc mt16">'+ch+'</div>'
 +'<div class="gsc mt16"><div class="gscv me"><div class="gv">'+((this.mySym==='p1')?(g.score_p1||0):(g.score_p2||0))+'</div><div class="gl">YOU</div></div><div class="gscv op"><div class="gv">'+((this.mySym==='p1')?(g.score_p2||0):(g.score_p1||0))+'</div><div class="gl">OPP</div></div></div></div>';
 },
 rpsMove:async function(m){
 await db.ref('gamesAll/'+this.gameId+'/move_'+this.mySym).set(m);
 var s=(await db.ref('gamesAll/'+this.gameId).get()).val();
 var m1=s.move_p1,m2=s.move_p2;
 if(m1&&m2){
 var beats={rock:'scissors',paper:'rock',scissors:'paper'};
 var wKey='draw';
 if(m1!==m2)wKey=(beats[m1]===m2)?'p1':'p2';
 var up={status:'done',winner:(wKey==='draw')?'draw':((wKey==='p1')?s.p1:s.p2)};
 if(wKey!=='draw')up['score_'+wKey]=(s['score_'+wKey]||0)+1;
 await db.ref('gamesAll/'+this.gameId).update(up);
 }
 },
 rpsNext:async function(){await db.ref('gamesAll/'+this.gameId).update({move_p1:null,move_p2:null,winner:null,status:'active',turn:null})},
 quiz:function(g,pu,b){
 var qi=g.qIndex||0;
 var q=this.QUIZ[qi%this.QUIZ.length];
 var my=g['ans_'+this.mySym],op=g['ans_'+((this.mySym==='p1')?'p2':'p1')];
 var answered=(my!=null),bothDone=(my!=null&&op!=null);
 var opts='';
 for(var i=0;i<q.o.length;i++){
 var cls='';
 if(bothDone){if(i===q.a)cls='ok2';else if(i===my)cls='wr'}
 opts+='<button class="qopt '+cls+'" '+((answered||g.status==='done')?'disabled':('onclick="Games.quizAns('+i+')"'))+'>'+V.esc(q.o[i])+'</button>';
 }
 var res='';
 if(bothDone){
 var myC=(my===q.a),opC=(op===q.a);
 var cls=(myC&&!opC)?'w':((!myC&&opC)?'l':'d');
 res='<div class="gres '+cls+'">'+(myC&&opC?'<svg><use href=#i-users></use></svg> Both!':myC?' Correct!':opC?'<svg><use href=#i-close></use></svg> Opponent right!':'<svg><use href=#i-users></use></svg> Both wrong!')+'</div><button class="btn bp bbk mt16" onclick="Games.quizNext()">Next →</button>';
 }else if(answered)res='<div class="gtb my mt16">Waiting…</div>';
 b.innerHTML='<div class="garena"><div class="qprog"><div class="qpb" style="width:'+Math.round((qi+1)/this.QUIZ.length*100)+'%"></div></div>'
 +'<div class="qqz">'+V.esc(q.q)+'</div><div class="quiz-options">'+opts+'</div>'+res+'</div>';
 },
 quizAns:async function(i){
 await db.ref('gamesAll/'+this.gameId+'/ans_'+this.mySym).set(i);
 var s=(await db.ref('gamesAll/'+this.gameId).get()).val();
 var q=this.QUIZ[(s.qIndex||0)%this.QUIZ.length];
 if(s.ans_p1!=null&&s.ans_p2!=null){
 if(s.ans_p1===q.a)db.ref('gamesAll/'+this.gameId+'/score_p1').transaction(function(n){return (n||0)+1});
 if(s.ans_p2===q.a)db.ref('gamesAll/'+this.gameId+'/score_p2').transaction(function(n){return (n||0)+1});
 }
 },
 quizNext:async function(){
 var s=(await db.ref('gamesAll/'+this.gameId).get()).val();
 await db.ref('gamesAll/'+this.gameId).update({ans_p1:null,ans_p2:null,qIndex:((s.qIndex||0)+1)%this.QUIZ.length,status:'active'});
 },
 react:function(g,pu,b){
 var state=(typeof g.state==='string')?g.state:'wait';
 var cls=(state==='go')?'go':(state!=='wait')?'wait':'';
 var txt=(state==='go')?' TAP!':(state==='ready')?'<svg><use href=#i-clock></use></svg> Wait for green…':' Tap to start';
 b.innerHTML='<div class="garena">'+this.banner(g)
 +'<div class="rtarget '+cls+'" onclick="Games.reactTap()">'+txt+'</div></div>';
 clearTimeout(this._rt);
 if(state==='ready'){
 var gid=this.gameId;
 this._rt=setTimeout(async function(){try{await db.ref('gamesAll/'+gid).update({state:'go',goAt:Date.now()})}catch(e){}},1000+Math.random()*2500);
 }
 },
 reactTap:async function(){
 var s=(await db.ref('gamesAll/'+this.gameId).get()).val();
 var st=(typeof s.state==='string')?s.state:'wait';
 if(st==='wait'){
 if(s.turn!==V.uid)return V.toast('info','Opponent starts');
 await db.ref('gamesAll/'+this.gameId).update({state:'ready'});
 return;
 }
 if(st!=='go')return;
 if(s['rt_'+this.mySym])return;
 var t=Date.now()-(s.goAt||Date.now());
 await db.ref('gamesAll/'+this.gameId+'/rt_'+this.mySym).set(t);
 var s2=(await db.ref('gamesAll/'+this.gameId).get()).val();
 if(s2.rt_p1&&s2.rt_p2){await db.ref('gamesAll/'+this.gameId).update({state:'done',status:'done',winner:(s2.rt_p1<=s2.rt_p2)?s2.p1:s2.p2})}
 },
 rematch:async function(){
 clearTimeout(this._rt);
 await db.ref('gamesAll/'+this.gameId).update({status:'active',state:null,winner:null,winCells:null,turn:(this.mySym==='p1')?V.uid:this.peer,move_p1:null,move_p2:null,ans_p1:null,ans_p2:null,rt_p1:null,rt_p2:null,qIndex:0,goAt:null});
 }
};

/* ═══ <svg><use href=#i-pin></use></svg> LOCAL DIST (<svg><use href=#i-lock></use></svg> buckets only — exact distance/bearing KABHI nahi) ═══ */
const LocalDist={
 distM:function(la1,lo1,la2,lo2){
 var dLa=(la2-la1)*Math.PI/180,dLo=(lo2-lo1)*Math.PI/180;
 var a=Math.sin(dLa/2)*Math.sin(dLa/2)+Math.cos(la1*Math.PI/180)*Math.cos(la2*Math.PI/180)*Math.sin(dLo/2)*Math.sin(dLo/2);
 return 6371000*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));
 },
 arrow:function(la1,lo1,la2,lo2){
 var dLo=(lo2-lo1)*Math.PI/180,p1=la1*Math.PI/180,p2=la2*Math.PI/180;
 var y=Math.sin(dLo)*Math.cos(p2),x=Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dLo);
 var br=((Math.atan2(y,x)*180/Math.PI)+360)%360;
 return ['<svg><use href=#i-upload></use></svg>','↗','<svg><use href=#i-arrowr></use></svg>','↘','<svg><use href=#i-download></use></svg>','↙','','↖'][Math.round(br/45)%8];
 },
 bucket:function(m){
 if(m<250) return{dots:4,cls:'d4',label:'Bilkul paas'};
 if(m<600) return{dots:3,cls:'d3',label:'~500m'};
 if(m<1100) return{dots:2,cls:'d2',label:'~1km'};
 if(m<1600) return{dots:1,cls:'d1',label:'~1.5km'};
 return {dots:1,cls:'d0',label:'~2km'};
 },
 chip:function(m,mp,v){
 var b=this.bucket(m),dots='';
 for(var i=1;i<=4;i++)dots+='<i class="'+(i<=b.dots?'on':'')+'"></i>';
 return '<span class="ldist '+b.cls+'"><span class="ldots">'+dots+'</span><b>'+b.label+'</b><em>'+this.arrow(mp.lat,mp.lng,v.lat,v.lng)+'</em></span>';
 }
};

/* ═══ <svg><use href=#i-pin></use></svg> LOCAL SCAN v4 — rules-safe + reload ═══ */
const Local={
 grid:function(lat,lng){return Math.round(lat*50)+'_'+Math.round(lng*50)},
 /* <svg><use href=#i-lock></use></svg> 3-decimal (~111m) — DB me exact GPS KABHI nahi jata */
 roundPos:function(lat,lng){return{lat:Math.round(lat*1000)/1000,lng:Math.round(lng*1000)/1000}},
 neighbors:function(key){
 var p=String(key).split('_'),a=parseInt(p[0],10),b=parseInt(p[1],10),out=[];
 for(var dx=-1;dx<=1;dx++)for(var dy=-1;dy<=1;dy++)out.push((a+dx)+'_'+(b+dy));
 return out;
 },
 toggle:function(on){
 var self=this;
 if(on){
 if(!navigator.geolocation){V.toast('error',window.isSecureContext?'Geolocation not supported — dusra browser try karo':'GPS ke liye app HTTPS par kholo (http:// par GPS block hota hai)',5000);var t0=V.g('lsTgl');if(t0)t0.checked=false;return}
 navigator.geolocation.getCurrentPosition(async function(pos){
 var rp=self.roundPos(pos.coords.latitude,pos.coords.longitude);
 var key=self.grid(pos.coords.latitude,pos.coords.longitude);
 try{
 var oldKey=null;
 try{oldKey=(await db.ref('localIdx/'+V.uid+'/grid').get()).val()}catch(e){}
 if(oldKey&&oldKey!==key){try{await db.ref('localPresence/'+oldKey+'/'+V.uid).remove()}catch(e){}}
 self._curKey=key;
 var lpRef=db.ref('localPresence/'+key+'/'+V.uid);
 try{lpRef.onDisconnect().remove()}catch(e){}
 /* <svg><use href=#i-spark></use></svg>strict rules me coords reject ho toh bina coords retry */
 try{
 await lpRef.set({displayName:me.displayName,username:me.username,photo:me.profilePhoto||'',uid:V.uid,at:Date.now(),lat:rp.lat,lng:rp.lng});
 }catch(e1){
 try{await lpRef.set({displayName:me.displayName,username:me.username,photo:me.profilePhoto||'',uid:V.uid,at:Date.now()})}catch(e2){}
 }
 await db.ref('localIdx/'+V.uid+'/grid').set(key);
 try{localStorage.setItem('vexaLS','1')}catch(e){}
 V.toast('success','<svg><use href=#i-pin></use></svg> Local Share ON ');
 self.load();
 }catch(e){console.error('local toggle:',e);var _em=String(e&&e.message||e);V.toast('error',_em.indexOf('permission')>-1?'<svg><use href=#i-lock></use></svg> Naye rules deploy nahi hue — Firebase Console me database.rules.json (v4.2) paste karo, phir re-login':('DB error — '+(e.message||'rules check karo')),6000);var t1=V.g('lsTgl');if(t1)t1.checked=false}
 },function(err){
 V.toast('error',err.code===1?'Location permission denied — browser settings me allow karo':'GPS fail — page HTTPS par khula hona chahiye (GPS secure connection me hi chalta hai)',5000);
 var t2=V.g('lsTgl');if(t2)t2.checked=false;
 },{enableHighAccuracy:false,timeout:10000});
 }else this.off();
 },
 off:async function(){
 try{
 var s=await db.ref('localIdx/'+V.uid+'/grid').get();
 var key=s.val()||Local._curKey;
 Local._curKey=null;
 try{localStorage.removeItem('vexaLS')}catch(e){}
 if(key){try{await db.ref('localPresence/'+key+'/'+V.uid).remove()}catch(e){}}
 try{await db.ref('localIdx/'+V.uid+'/grid').remove()}catch(e){}
 V.toast('info','<svg><use href=#i-pin></use></svg> Local Share OFF');
 }catch(e){}
 var t=V.g('lsTgl');if(t)t.checked=false;
 this.load();
 },
 load:async function(){
 var key=null;
 try{key=(await db.ref('localIdx/'+V.uid+'/grid').get()).val()}catch(e){}
 var tg=V.g('lsTgl');if(tg)tg.checked=!!key;
 var w=V.g('localL');if(!w)return;
 if(!key){
 var wasOn=false;try{wasOn=localStorage.getItem('vexaLS')==='1'}catch(e){}
 w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-local></use></svg></div><div class="et">Local Share OFF</div><div class="ex">Toggle ON karo — ~2km ke nearby users dikhenge'+(wasOn?' (pehle ON tha — dobara ON karna hoga)':'')+'</div><div class="ex mt8"><button class="btn bg bsm" onclick="var t=V.g(\'lsTgl\');if(t){t.checked=true;Local.toggle(true)}"><svg><use href=#i-pin></use></svg> Apni Share ON karo</button></div></div>';
 return;
 }
 w.innerHTML='<div class="spn" style="margin:20px auto"></div>';
 /* v4.4 FIX: apni presence HAR load pe refresh — pehle presence 2h me chupchap
 expire ho jati thi aur scan "Koi nearby user nahi" dikhata tha (dusro ko me bhi
 nahi dikhta tha). Ab >15min purani ho to GPS best-effort se at/coords refresh. */
 try{
 var ownAt=null;
 try{ownAt=(await db.ref('localPresence/'+key+'/'+V.uid+'/at').get()).val()}catch(e){}
 if(!ownAt||(Date.now()-ownAt)>15*60000){
 var selfL=this;
 try{await db.ref('localPresence/'+key+'/'+V.uid+'/at').set(Date.now())}catch(e){}
 if(navigator.geolocation)navigator.geolocation.getCurrentPosition(function(pos){
 var rp=selfL.roundPos(pos.coords.latitude,pos.coords.longitude),nk=selfL.grid(pos.coords.latitude,pos.coords.longitude);
 if(nk!==key){selfL.reload();return}
 db.ref('localPresence/'+key+'/'+V.uid).update({lat:rp.lat,lng:rp.lng}).catch(function(){});
 },function(){},{enableHighAccuracy:false,timeout:6000,maximumAge:60000});
 }
 }catch(e){}
 try{
 var byUid={},now=Date.now();
 /* <svg><use href=#i-spark></use></svg>Step 1: OWN cell — hamesha allowed */
 var own=null;
 try{own=await db.ref('localPresence/'+key).get()}catch(e){console.warn('own cell read:',e.message)}
 if(own&&own.exists()){
 own.forEach(function(c){
 var v=c.val();
 if(v&&v.uid&&v.uid!==V.uid&&v.at&&(now-v.at)<7200000)byUid[v.uid]=v;
 });
 }
 /* <svg><use href=#i-spark></use></svg>Step 2: neighbors BEST-EFFORT — deny ho toh silently skip */
 var nbs=this.neighbors(key).filter(function(k){return k!==key});
 var nsnaps=await Promise.all(nbs.map(function(k){
 return db.ref('localPresence/'+k).get().then(function(sn){return sn}).catch(function(){return null});
 }));
 nsnaps.forEach(function(sn){
 if(!sn||!sn.exists())return;
 sn.forEach(function(c){
 var v=c.val();
 if(v&&v.uid&&v.uid!==V.uid&&v.at&&(now-v.at)<7200000){
 if(!byUid[v.uid]||v.at>byUid[v.uid].at)byUid[v.uid]=v; /* dedupe */
 }
 });
 });
 var list=Object.keys(byUid).map(function(k){return byUid[k]});
 if(!list.length){
 w.innerHTML='<div class="empo"><div class="ei"></div><div class="et">Koi nearby user nahi</div><div class="ex">Dusre users bhi Local Share ON karein — ya thodi der baad dubara scan karo</div><div class="ex mt8"><button class="btn bg bsm" onclick="Local.reload()"> Dubara Scan</button></div></div>';
 return;
 }
 /* <svg><use href=#i-lock></use></svg> mera rounded position */
 var mp=null;
 try{
 var ms=await db.ref('localPresence/'+key+'/'+V.uid).get();
 if(ms.exists()){var mv=ms.val();if(mv&&mv.lat!=null)mp={lat:mv.lat,lng:mv.lng}}
 }catch(e){}
 /* <svg><use href=#i-spark></use></svg>Step 3: per-user — block/follow/profile SAB parallel */
 var items=(await Promise.all(list.map(async function(v){
 try{
 var m=null;
 if(mp&&v.lat!=null&&v.lng!=null){
 m=LocalDist.distM(mp.lat,mp.lng,v.lat,v.lng);
 if(m>2000)return null; /* <svg><use href=#i-lock></use></svg> ~2km honest radius */
 }
 var trio=await Promise.all([
 db.ref('users/'+V.uid+'/blocks/'+v.uid).get().catch(function(){return null}),
 db.ref('users/'+V.uid+'/following/'+v.uid).get().catch(function(){return null}),
 V.pubUser(v.uid)
 ]);
 if(trio[0]&&trio[0].exists())return null;
 var u=trio[2]||{displayName:v.displayName,username:v.username,profilePhoto:v.photo};
 return{u:u,uid:v.uid,at:v.at,m:m,lat:v.lat,lng:v.lng,fol:!!(trio[1]&&trio[1].exists())};
 }catch(e){return null}
 }))).filter(Boolean);
 items.sort(function(a,b){return (a.m==null?1e9:a.m)-(b.m==null?1e9:b.m)}); /* closest pehle */
 if(!items.length){w.innerHTML='<div class="empo"><div class="ei"></div><div class="et">Koi user nahi</div></div>';return}
 var h='';
 for(var i=0;i<items.length;i++){
 var it=items[i];
 var chip=(it.m!=null&&mp)?LocalDist.chip(it.m,mp,it):'<span class="ldist na"><svg><use href=#i-pin></use></svg> approx nahi</span>';
 h+='<div class="urow" onclick="V.openProfile(\''+it.uid+'\')">'+V.ava(it.u,'md')
 +'<div class="uinf"><div class="unm">'+V.nameB(it.u)+'</div><div class="uun">@'+V.esc(it.u.username||'')+' · <i class=dt-g></i> '+V.timeAgo(it.at)+'</div>'+chip+'</div>'
 +'<button class="btn '+(it.fol?'bo':'bp')+' bsm" onclick="event.stopPropagation();Follow.toggle(\''+it.uid+'\',this)">'+(it.fol?'Following':'Follow')+'</button></div>';
 }
 w.innerHTML=h;
 }catch(e){
 console.error('local load:',e);
 var em=String(e&&e.message||'');
 var hint=em.indexOf('permission')>-1?'<svg><use href=#i-lock></use></svg> Firebase rules purane hain — Console me database.rules.json (v4.2) deploy karo + re-login':'Internet/HTTPS check karo — GPS ke liye secure connection chahiye';
 w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">Local scan load nahi hua</div><div class="ex sm mut">'+V.esc(hint)+'</div><div class="ex sm mut">'+V.esc(em)+'</div><div class="ex" style="margin-top:10px"><button class="btn bg bsm" onclick="Local.reload()"> Retry</button></div></div>';
 }
 },
 /* NAYA: Reload — GPS refresh + list reload + spin animation */
 reload:function(){
 var b=V.g('lrBtn');
 if(b)b.classList.add('spinning');
 var done=function(){if(b)b.classList.remove('spinning')};
 var self=this;
 if(!this._curKey){this.load().then(done,done);return}
 if(!navigator.geolocation){this.load().then(done,done);return}
 navigator.geolocation.getCurrentPosition(async function(pos){
 try{
 var rp=self.roundPos(pos.coords.latitude,pos.coords.longitude);
 var nk=self.grid(pos.coords.latitude,pos.coords.longitude);
 if(nk!==self._curKey){
 /* cell change — purana hatao, naya likho */
 try{await db.ref('localPresence/'+self._curKey+'/'+V.uid).remove()}catch(e){}
 self._curKey=nk;
 try{
 await db.ref('localPresence/'+nk+'/'+V.uid).set({displayName:me.displayName,username:me.username,photo:me.profilePhoto||'',uid:V.uid,at:Date.now(),lat:rp.lat,lng:rp.lng});
 }catch(e1){
 try{await db.ref('localPresence/'+nk+'/'+V.uid).set({displayName:me.displayName,username:me.username,photo:me.profilePhoto||'',uid:V.uid,at:Date.now()})}catch(e2){}
 }
 try{await db.ref('localIdx/'+V.uid+'/grid').set(nk)}catch(e){}
 }else{
 /* same cell — sirf at + coords refresh */
 try{await db.ref('localPresence/'+nk+'/'+V.uid).update({at:Date.now(),lat:rp.lat,lng:rp.lng})}catch(e){}
 }
 }catch(e){}
 try{await self.load()}catch(e){}
 done();
 },function(){
 /* GPS fail — sirf list reload */
 self.load().then(done,done);
 },{enableHighAccuracy:false,timeout:6000,maximumAge:30000});
 }
};

/* ================= NOTIFICATIONS ================= */
const Notif={
 icons:{follow:'<svg><use href=#i-user></use></svg>',follow_request:'<svg><use href=#i-mail></use></svg>',follow_accepted:'<svg><use href=#i-verified></use></svg>',like:'<svg><use href=#i-heart></use></svg>',comment:'<svg><use href=#i-chat></use></svg>',message:'<svg><use href=#i-mail></use></svg>',call:'<svg><use href=#i-phone></use></svg>',security:'<svg><use href=#i-shield></use></svg>',game:'<svg><use href=#i-games></use></svg>',announce:'<svg><use href=#i-notif></use></svg>',vip:'<svg><use href=#i-crown></use></svg>',verify:'<svg><use href=#i-verified></use></svg>',recovery_request:'<svg><use href=#i-key></use></svg>',help_request:'<svg><use href=#i-support></use></svg>'},
 /* <svg><use href=#i-notif></use></svg>v4.4 — NOTIFICATION SETTINGS: user har type on/off kar sakta hai.
 Account/security/recovery alerts HAMESHA ON (disable nahi hote). */
 prefs:{},
 grp:function(t){
 if(!t)return 'account';
 if(t==='message')return 'message';
 if(t==='call')return 'call';
 if(t==='follow'||t==='follow_request'||t==='follow_accepted')return 'follow';
 if(t==='like')return 'like';
 if(t==='comment')return 'comment';
 if(t==='game')return 'game';
 if(t==='announce'||t==='update')return 'announce';
 if(String(t).indexOf('promo')===0)return 'promo';
 return 'account';
 },
 on:function(t){var g=this.grp(t);if(g==='account')return true;return (this.prefs||{})[g]!==false},
 pload:async function(){try{var s=await db.ref('users/'+V.uid+'/settings/notif').get();this.prefs=(s&&s.exists())?s.val():{}}catch(e){}},
 pset:function(k,v){this.prefs[k]=v;try{db.ref('users/'+V.uid+'/settings/notif/'+k).set(v)}catch(e){}V.toast(v?'success':'info',(v?'<svg><use href=#i-notif></use></svg> ON':' OFF')+' — '+k.toUpperCase()+' notifications')},
 load:async function(){
 var w=V.g('notifL');
 if(!w)return;
 w.innerHTML='<div class="spn" style="margin:20px auto"></div>';
 try{
 var s=await db.ref('notifs/'+V.uid+'/notifications').limitToLast(60).get();
 w.innerHTML='';
 if(!s.exists()){w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-notif></use></svg></div><div class="et">🔔 No notifications</div></div>';return}
 var arr=[];
 s.forEach(function(c){arr.push({id:c.key,val:c.val()})});
 arr.reverse();
 var h='',unread=[];
 for(var i=0;i<arr.length;i++){
 var n=arr[i].val,nid=arr[i].id;
 if(!n.read)unread.push(nid);
 /* <svg><use href=#i-notif></use></svg>v4.4: OFF kiya hua type list me nahi dikhega (phir bhi read mark ho jata hai) */
 if(!Notif.on(n.type))continue;
 var txt=n.title?'<b>'+V.esc(V.plain(n.title))+'</b><br>'+V.esc(V.plain(n.body||'')):
 n.type==='follow'?'<b>'+V.esc(n.fromName)+'</b> followed you':
 n.type==='follow_request'?'<b>'+V.esc(n.fromName)+'</b> requested to follow':
 n.type==='follow_accepted'?'<b>'+V.esc(n.fromName)+'</b> accepted your request':
 n.type==='like'?'<b>'+V.esc(n.fromName)+'</b> liked your post':
 n.type==='comment'?'<b>'+V.esc(n.fromName)+'</b>: '+V.esc(n.text||''):
 n.type==='message'?'<svg><use href=#i-chat></use></svg> <b>'+V.esc(n.fromName)+'</b>: '+V.esc(n.text||''):
 n.type==='call'?'<svg><use href=#i-phone></use></svg> Call from <b>'+V.esc(n.fromName)+'</b>':
 n.type==='game'?'<svg><use href=#i-games></use></svg> <b>'+V.esc(n.fromName)+'</b> invited you':
 n.type==='recovery_request'?'<svg><use href=#i-key></use></svg> <b>'+V.esc(V.plain(n.title||'Recovery'))+'</b><br>'+V.esc(V.plain(n.body||'')):
 n.type==='help_request'?'<svg><use href=#i-support></use></svg> <b>'+V.esc(V.plain(n.title||'Help'))+'</b><br>'+V.esc(V.plain(n.body||'')):
 'Notification';
 var act='';
 if(n.type==='follow_request')act='<button class="btn bp bsm mt8" onclick="Follow.accept(\''+V.safeId(n.from)+'\',this)"><svg><use href=#i-check></use></svg> Accept</button> <button class="btn bds2 bsm mt8" onclick="Follow.reject(\''+V.safeId(n.from)+'\',this)"><svg><use href=#i-close></use></svg> Reject</button>';
 if(n.type==='game')act='<button class="btn bp bsm mt8" onclick="Games.openFromNotif(\''+V.safeId(n.gameId)+'\',\''+V.safeId(n.gameType||'ttt')+'\',\''+V.safeId(n.from)+'\')">Play</button>';
 h+='<div class="nrow '+(n.read?'':'unr')+'" onclick="Notif.open2(\''+V.safeId(n.type||'')+'\',\''+V.safeId(n.from||'')+'\')"><div class="nri">'+(this.icons[n.type]||'<svg><use href=#i-notif></use></svg>')+'</div><div class="nrx"><div class="nrt">'+txt+'</div>'+act+'<div class="nrtm">'+V.timeAgo(n.at)+'</div></div>'+(n.read?'':'<div class="nrud"></div>')+'</div>'; /* <svg><use href=#i-lock></use></svg>v5 SEC-12 */
 }
 w.innerHTML=h;
 var up={};
 unread.forEach(function(id){up[id+'/read']=true});
 if(unread.length){try{db.ref('notifs/'+V.uid+'/notifications').update(up)}catch(e){}}
 }catch(e){w.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">⚠️ Load failed</div></div>'}
 },
 open2:function(type,from){
 if((type==='follow'||type==='follow_accepted'||type==='follow_request')&&from)V.openProfile(from);
 else if(type==='message')V.go('chat');
 },
 /* ═══ v7.0.0 ONE-TIME SEEN — chat ko ek baar dekhne ke baad uske message
 notifications badge/sound/notification list me dobara NAHI aayenge:
 doOpen/openGroup in helpers ko chalata hai, aur Badges ka live listener
 chat khula ho to naye message-notifs ko turant read mark kar deta hai. ═══ */
 seenFrom:async function(peerUid){
 if(!peerUid||typeof db==='undefined')return;
 try{
 var s=await db.ref('notifs/'+V.uid+'/notifications').orderByChild('read').equalTo(false).get();
 if(!s||!s.exists())return;
 var up={};
 s.forEach(function(c){var v=c.val()||{};if(v.type==='message'&&v.from===peerUid)up[c.key+'/read']=true});
 if(Object.keys(up).length)await db.ref('notifs/'+V.uid+'/notifications').update(up);
 }catch(e){}
 },
 seenGroup:async function(gid){
 if(!gid||typeof db==='undefined')return;
 try{
 var s=await db.ref('notifs/'+V.uid+'/notifications').orderByChild('read').equalTo(false).get();
 if(!s||!s.exists())return;
 var up={};
 s.forEach(function(c){var v=c.val()||{};if(v.type==='message'&&v.gid===gid)up[c.key+'/read']=true});
 if(Object.keys(up).length)await db.ref('notifs/'+V.uid+'/notifications').update(up);
 }catch(e){}
 },
 /* chat/group abhi khula hai? (badge/Android notification skip + auto-seen) */
 chatOpenWith:function(from,gid){
 try{
 var w=document.getElementById('chatV');
 var open=w&&w.classList.contains('open');
 if(!open||typeof ChatUI==='undefined'||!ChatUI)return false;
 if(gid)return ChatUI.gid===gid;
 if(from)return ChatUI.peerUid===from;
 }catch(e){}
 return false;
 }
};

/* ================= SEARCH — parallel ================= */
/* v4.5.1 SEARCH REBUILD-2: Insta-style search —
 1) SUBSTRING matching (pehle sirf prefix tha — "sharma"/"kumar" beech me ho to
 kuch nahi milta tha, yehi user ki complaint thi)
 2) Khali search bar pe RECENT SEARCHES + SUGGESTED USERS dikhte hain (Insta jaisa)
 3) Results me prefix matches upar, substring matches neeche — har group A→Z
 4) Sab sources parallel + fail-safe: koi ek path/rules fail ho to bhi baaki chalte hain */
const Search={
 to:null,
 RECENT_KEY:'vexaRecentSearch',
 _last:{},
 run:function(){
 /* v4.5.2: clear button dikhao/chhupao input ke hisaab se */
 try{var x=V.g('sClear'),ip=V.g('sInput');if(x&&ip)x.classList.toggle('on',!!ip.value)}catch(e){}
 clearTimeout(this.to);var self=this;this.to=setTimeout(function(){self.exec()},280)},
 clear:function(){
 var ip=V.g('sInput');if(ip){ip.value='';ip.focus()}
 try{var x=V.g('sClear');if(x)x.classList.remove('on')}catch(e){}
 this.idle();
 },
 hash:function(t){V.go('search');var ip=V.g('sInput');if(ip)ip.value='#'+t;try{var x=V.g('sClear');if(x)x.classList.add('on')}catch(e){}this.exec()},
 /* recent searches — localStorage me max 6, profile khulte hi add */
 remember:function(uid){
 try{
 if(!uid)return;
 var l=[];try{l=JSON.parse(localStorage.getItem(this.RECENT_KEY)||'[]')}catch(e){l=[]}
 if(!Array.isArray(l))l=[];
 l=l.filter(function(x){return x&&x.uid!==uid});
 var e=this._last[uid]||{};
 l.unshift({uid:uid,un:e.username||'',dn:e.displayName||'',ph:e.profilePhoto||''});
 this._last[uid]=e;
 localStorage.setItem(this.RECENT_KEY,JSON.stringify(l.slice(0,6)));
 }catch(err){}
 },
 open:function(uid){this.remember(uid);V.openProfile(uid)},
 clearRecent:function(){
 try{localStorage.removeItem(this.RECENT_KEY)}catch(e){}
 this.idle();
 },
 /* khali state: recent searches + suggested users */
 idle:async function(){
 var w=V.g('sRes');if(!w)return;
 var h='';
 var rec=[];
 try{rec=JSON.parse(localStorage.getItem(this.RECENT_KEY)||'[]')}catch(e){rec=[]}
 if(!Array.isArray(rec))rec=[];
 rec=rec.filter(function(x){return x&&x.uid});
 if(rec.length){
 h+='<div class="stit">Recent Searches <a class="sm" style="cursor:pointer;color:#7c5cff" onclick="Search.clearRecent()">Clear</a></div>';
 h+=rec.map(function(r){
 var u={username:r.un||'user',displayName:r.dn||'User',profilePhoto:r.ph||''};
 return '<div class="urow" onclick="Search.open(\''+V.esc(r.uid)+'\')">'+V.ava(u,'md')
 +'<div class="uinf"><div class="unm">'+V.esc(u.displayName)+'</div><div class="uun">@'+V.esc(u.username)+'</div></div>'
 +'<div class="uchev" aria-hidden="true">›</div></div>';
 }).join('');
 }
 h+='<div class="stit">Suggested</div><div id="sSug"><div class="spn" style="margin:16px auto"></div></div>';
 if(!rec.length)h+='<div class="sm mut" style="margin-top:10px"><svg><use href=#i-search></use></svg> Naam, @username, UID ya #hashtag likho — jaise Instagram me hota hai</div>';
 w.innerHTML=h;
 try{
 var s=await db.ref('pubUsers').limitToLast(15).get();
 var sug=[];
 if(s&&s.exists()){
 s.forEach(function(c){
 var u=c.val()||{};
 if(u.banned)return;
 sug.push({uid:c.key,u:u});
 });
 }
 /* v4.5.2: pubUsers mirror khali ho (purane accounts abhi re-login nahi hue)
 to usernames index se REAL users uthao — users/{uid} se enrich hota hai */
 if(!sug.length){
 try{
 var s2=await db.ref('usernames').limitToFirst(12).get();
 var ents=[];
 if(s2&&s2.exists())s2.forEach(function(c){ents.push({un:c.key,uid:c.val()})});
 var us2=await Promise.all(ents.map(function(e){return V.pubUser(e.uid).catch(function(){return null})}));
 us2.forEach(function(u,i){
 if(!u||(!u.username&&!u.displayName))return; /* stale/deleted — skip */
 if(!u.username)u.username=ents[i].un;
 sug.push({uid:ents[i].uid,u:u});
 });
 }catch(e2){}
 }
 var sw=V.g('sSug');
 if(!sw)return;
 sug=sug.slice(0,8);
 if(!sug.length){sw.innerHTML='<div class="sm mut">Abhi koi user nahi — pehle dost join karo!</div>';return}
 sw.innerHTML=sug.map(function(r){
 Search._last[r.uid]={username:r.u.username,displayName:r.u.displayName,profilePhoto:r.u.profilePhoto||''};
 return '<div class="urow" onclick="Search.open(\''+r.uid+'\')">'+V.ava(r.u,'md')
 +'<div class="uinf"><div class="unm">'+V.nameB(r.u)+'</div><div class="uun">@'+V.esc(r.u.username||'')+'</div></div>'
 +'<div class="uchev" aria-hidden="true">›</div></div>';
 }).join('');
 }catch(e){
 var sw2=V.g('sSug');
 if(sw2)sw2.innerHTML='<div class="sm mut">Suggestions load nahi hue — net check karo</div>';
 }
 },
 exec:async function(){
 var w=V.g('sRes');
 if(!w)return;
 var ip=V.g('sInput');
 var q=ip?ip.value.trim().toLowerCase():'';
 if(!q){this.idle();return}
 w.innerHTML='<div class="spn" style="margin:16px auto"></div>';
 var h='';
 try{
 if(q.charAt(0)==='#'){
 var t=q.slice(1);
 var s=await db.ref('posts').limitToLast(120).get();
 var n=0;
 h+='<div class="stit">#'+V.esc(t)+'</div>';
 if(s.exists()){
 var postsArr=[];
 s.forEach(function(c){postsArr.push(c.val())});
 postsArr.sort(function(a,b){return (b.createdAt||0)-(a.createdAt||0)});
 for(var i=0;i<postsArr.length&&n<12;i++){
 var p=postsArr[i];
 if((p.hashtags||[]).indexOf(t)>-1&&p.privacy==='everyone'){
 n++;
 var imgs='';
 (p.photoRefs||[]).forEach(function(u){imgs+='<img src="'+u+'" loading="lazy">'});
 h+='<div class="pcard" style="padding:10px"><div class="pcap" style="padding:0 0 8px">'+V.esc(p.caption||'')+'</div><div class="pph n'+((p.photoRefs||[]).length||1)+'">'+imgs+'</div></div>';
 }
 }
 }
 if(!n)h+='<div class="sm mut">No posts</div>';
 }else{
 /* 3 sources PARALLEL — koi ek fail ho (rules/index/mirror missing) tab bhi
 search zinda rehta hai. Substring scoring: username-prefix > name-prefix >
 username-substring > name-substring > UID/publicId */
 h+='<div class="stit">Users</div>';
 var raw=ip?ip.value.trim():'';
 var self2=this;
 this._last={};
 var seen={},rows=[];
 var scoreOf=function(uid,u){
 var un=String((u&&u.username)||'').toLowerCase();
 var dn=String((u&&u.displayName)||'').toLowerCase();
 if(un.indexOf(q)===0)return 0;
 if(dn.indexOf(q)===0)return 1;
 if(un.indexOf(q)>-1)return 2;
 if(dn.indexOf(q)>-1)return 3;
 if(String(uid||'').toLowerCase().indexOf(q)===0||String((u&&u.publicUserId)||'').indexOf(q)===0)return 4;
 return 9;
 };
 var addRow=function(uid,u){if(!uid)return;if(seen[uid])return;seen[uid]=1;rows.push({uid:uid,u:u||{},sc:scoreOf(uid,u||{})})};
 var jobs=[];
 /* ── 1) usernames key-prefix (index-free, purane deployed rules par bhi chalta hai) ── */
 jobs.push(db.ref('usernames').orderByKey().startAt(q).endAt(q+'\uf8ff').limitToFirst(30).get().then(function(s){
 if(!s)return;
 var ents=[];s.forEach(function(c){ents.push({un:c.key,uid:c.val()})});
 return Promise.all(ents.map(function(e){return V.pubUser(e.uid).catch(function(){return null})})).then(function(us){
 us.forEach(function(u,i){
 /* v4.5.2 FIX (ASLI BUG): V.pubUser PLAIN OBJECT return karta hai,
 DataSnapshot nahi — pehle .val() call kar rahe the isliye object
 hamesha khali padta aur HAR RESULT "User"+"?" dikhta tha. */
 if(!u||(!u.username&&!u.displayName))return; /* stale username (deleted user) — row skip */
 if(!u.username)u.username=ents[i].un;
 addRow(ents[i].uid,u);
 });
 });
 }).catch(function(){}));
 /* ── 2) pubUsers snapshot — SUBSTRING filter (mirror/index fail-proof) ── */
 jobs.push(db.ref('pubUsers').get().then(function(s){
 if(!s)return;
 s.forEach(function(c){
 var u=c.val()||{};
 var un=String(u.username||'').toLowerCase(),dn=String(u.displayName||'').toLowerCase();
 var pub=String(u.publicUserId||''),k=String(c.key||'').toLowerCase();
 if(un.indexOf(q)>-1||dn.indexOf(q)>-1||k.indexOf(q)===0||pub.indexOf(q)===0)addRow(c.key,u);
 });
 }).catch(function(){}));
 /* ── 3) UID direct lookup (original case me — UID case-sensitive hota hai) ── */
 if(/^[A-Za-z0-9_-]{6,}$/.test(raw))jobs.push(V.pubUser(raw).then(function(u){if(u)addRow(raw,u)}).catch(function(){}));
 await Promise.all(jobs);
 /* score pehle, phir A→Z */
 rows.sort(function(a,b){
 if(a.sc!==b.sc)return a.sc-b.sc;
 return String((a.u&&a.u.username)||'').toLowerCase()<String((b.u&&b.u.username)||'').toLowerCase()?-1:1;
 });
 var shown=rows.slice(0,30);
 shown.forEach(function(r){self2._last[r.uid]={username:(r.u&&r.u.username)||'',displayName:(r.u&&r.u.displayName)||'',profilePhoto:(r.u&&r.u.profilePhoto)||''}});
 h+=shown.map(function(r){
 var u=(r.u&&r.u.username)?r.u:{username:'user'};
 var meTag=r.uid===V.uid?' <span class="umetag">You</span>':'';
 return '<div class="urow" onclick="Search.open(\''+r.uid+'\')">'+V.ava(u,'md')
 +'<div class="uinf"><div class="unm">'+V.nameB(u)+meTag+'</div><div class="uun">@'+V.esc(u.username||'')+'</div></div>'
 +'<div class="uchev" aria-hidden="true">›</div></div>';
 }).join('');
 if(!rows.length)h+='<div class="sm mut">\u201C'+V.esc(raw)+'\u201D — koi user nahi mila. Dusra naam try karo (beech ka word bhi chalega)</div>';
 else h+='<div class="sm mut srchcount">'+(shown.length>1?shown.length+' users mile':'1 user mila')+'</div>';
 }
 }catch(e){h='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">Search failed</div></div>'}
 w.innerHTML=h;
 }
};
/* ================= <svg><use href=#i-lock></use></svg> APP LOCK (v4.4) — password / PIN / pattern =================
 Login ke baad pura app lock ho jata hai. Credential ka HASH localStorage me
 (plain kabhi save nahi), unlock per browser-session (sessionStorage). */
const VexaLock={
 K:'vexaLockCfg',cfg:null,tries:0,coolUntil:0,_pat:[],_patS:[],_pin:'',_newM:null,
 hash:async function(s){
 var str='vexaLock::'+String(s)+'::v4.4';
 try{
 if(window.crypto&&crypto.subtle&&window.isSecureContext){
 var b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(str));
 return 'sha_'+Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('');
 }
 }catch(e){}
 /* djb2 fallback — http contexts (crypto.subtle secure context me hi milta hai) */
 var h=5381;for(var i=0;i<str.length;i++){h=((h<<5)+h+str.charCodeAt(i))|0}
 return 'djb2_'+(h>>>0).toString(16)+'_'+str.length;
 },
 enabled:function(){return !!(this.cfg&&this.cfg.h)},
 mName:function(){return this.cfg?(this.cfg.m==='pin'?'PIN':(this.cfg.m==='pat'?'Pattern':'Password')):'—'},
 boot:function(){
 try{this.cfg=JSON.parse(localStorage.getItem(this.K)||'null')}catch(e){this.cfg=null}
 if(!this.enabled())return;
 var un='';try{un=sessionStorage.getItem('vxUnlock')}catch(e){}
 if(un==='1')return;
 this.show();
 },
 lockNow:function(){try{sessionStorage.removeItem('vxUnlock')}catch(e){}this.show()},
 show:function(){
 if(!this.enabled())return;
 this.tries=0;this._pin='';
 var scr=V.g('lockScr');
 if(!scr){
 scr=document.createElement('div');scr.id='lockScr';
 scr.innerHTML='<div class="lockc"><div class="locki"><svg><use href=#i-lock></use></svg></div><div class="lockt">VEXA Locked</div><div class="locks" id="lockSub"></div><div class="lockh" id="lockHint"></div><div id="lockUI"></div><div class="locke" id="lockErr"></div></div>';
 document.body.appendChild(scr);
 }
 scr.classList.remove('hidden');
 var hEl=V.g('lockHint');if(hEl)hEl.innerHTML=this.cfg.hint?'<svg><use href=#i-spark></use></svg> Hint: '+V.esc(this.cfg.hint):'';
 var sEl=V.g('lockSub');if(sEl)sEl.textContent='App par lock laga hai — '+this.mName()+' daalo';
 this.ui();
 },
 ui:function(){
 var u=V.g('lockUI');if(!u)return;
 if(this.cfg.m==='pin'){
 var d='';for(var i=0;i<6;i++)d+='<span class="ldot" id="lpd'+i+'"></span>';
 var keys='',seq=['1','2','3','4','5','6','7','8','9','X','0','B'];
 seq.forEach(function(k){
 if(k==='X')keys+='<div class="lkb lbx"></div>';
 else if(k==='B')keys+='<button class="lkb" onclick="VexaLock.pinBack()" aria-label="back">⌫</button>';
 else keys+='<button class="lkb" onclick="VexaLock.pinAdd(\''+k+'\')">'+k+'</button>';
 });
 u.innerHTML='<div class="ldots">'+d+'</div><div class="lockpad">'+keys+'</div><button class="btn bg bsm mt8" onclick="VexaLock.pinGo()"><svg><use href=#i-lock></use></svg> Unlock</button>';
 }else if(this.cfg.m==='pat'){
 var g='';for(var i=0;i<9;i++)g+='<div class="lpd" data-i="'+i+'"></div>';
 u.innerHTML='<div class="lpgrid" id="lpGrid">'+g+'</div><div class="sm mut">Pattern draw karo (min 4 dots)</div><div class="mt8" style="display:flex;gap:8px;justify-content:center"><button class="btn bsm" onclick="VexaLock.patReset()">↺ Clear</button><button class="btn bg bsm" onclick="VexaLock.patGo()"><svg><use href=#i-lock></use></svg> Unlock</button></div>';
 this.patWire('lpGrid','_pat');
 }else{
 u.innerHTML='<input class="inp" id="lkPass" type="password" placeholder="Password daalo" style="text-align:center" autocomplete="off" onkeydown="if(event.key===\'Enter\')VexaLock.passGo()"><button class="btn bg bfull mt8" onclick="VexaLock.passGo()"><svg><use href=#i-lock></use></svg> Unlock</button>';
 var self=this;setTimeout(function(){var p=V.g('lkPass');if(p)p.focus()},120);
 }
 this.paint();
 },
 paint:function(){
 if(!this.cfg||this.cfg.m!=='pin')return;
 for(var i=0;i<6;i++){var e=V.g('lpd'+i);if(e)e.classList.toggle('on',i<this._pin.length)}
 },
 err:function(msg){
 var e=V.g('lockErr');if(!e)return;
 e.textContent=msg;
 var c=document.querySelector('.lockc');
 if(c){c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake')}
 },
 pinAdd:function(k){if(this._pin.length>=6)return;this._pin+=k;this.paint()},
 pinBack:function(){this._pin=this._pin.slice(0,-1);this.paint()},
 pinGo:async function(){
 if(this._pin.length<4)return this.err('Kam se kam 4 digits daalo');
 await this.tryUnlock(this._pin);
 },
 passGo:async function(){var p=V.g('lkPass');if(!p||!p.value)return this.err('Password daalo');await this.tryUnlock(p.value)},
 patGo:async function(){
 if(this._pat.length<4)return this.err('Kam se kam 4 dots connect karo');
 await this.tryUnlock(this._pat.join('-'));
 },
 patWire:function(gid,arr){
 var g=V.g(gid);if(!g)return;var self=this;
 self[arr]=[];var active=false;
 var pick=function(t){
 var el=document.elementFromPoint(t.clientX,t.clientY);
 if(el&&el.classList&&el.classList.contains('lpd')){
 var i=parseInt(el.getAttribute('data-i'),10);
 if(self[arr].indexOf(i)<0){self[arr].push(i);el.classList.add('on')}
 }
 };
 g.onpointerdown=function(e){active=true;self[arr]=[];var ds=g.querySelectorAll('.lpd');for(var i=0;i<ds.length;i++)ds[i].classList.remove('on');pick(e)};
 g.onpointermove=function(e){if(active)pick(e)};
 g.onpointerup=function(){active=false};
 g.onpointercancel=function(){active=false};
 },
 patReset:function(){
 this._pat=[];this._patS=[];
 ['lpGrid','lpGridS'].forEach(function(id){var g=V.g(id);if(g){var ds=g.querySelectorAll('.lpd');for(var i=0;i<ds.length;i++)ds[i].classList.remove('on')}});
 },
 tryUnlock:async function(val){
 if(!this.cfg){this.err('<svg><use href=#i-lock></use></svg> Lock config missing — settings me dobara set karo');return}
 if(this.coolUntil>Date.now()){this.err('<svg><use href=#i-clock></use></svg> Ruko — '+Math.ceil((this.coolUntil-Date.now())/1000)+'s cooldown baaki');return}
 var h=await this.hash(val);
 if(h===this.cfg.h){
 this.hide();
 try{V.toast('success','<svg><use href=#i-lock></use></svg> App unlocked')}catch(e){}
 }else{
 this.tries++;
 /* v4.4: fail hote hi input clear — dots/pattern fresh attempt ke liye reset */
 this._pin='';this._pat=[];this.patReset();
 this.paint();
 if(this.tries>=5){this.coolUntil=Date.now()+30000;this.tries=0;this.err('<svg><use href=#i-ban></use></svg> 5 galat attempts — 30s cooldown')}
 else this.err('<svg><use href=#i-close></use></svg> Galat '+this.mName()+' — '+(5-this.tries)+' attempts bache');
 }
 },
 hide:function(){
 var scr=V.g('lockScr');if(scr)scr.classList.add('hidden');
 try{sessionStorage.setItem('vxUnlock','1')}catch(e){}
 },
 /* ── setup flow (Settings ▸ Privacy & Security ▸ App Lock) ── */
 setup:function(){
 if(this.enabled()){
 V.mOpen('<svg><use href=#i-lock></use></svg> App Lock','<div class="snote">App Lock <b>ON</b> hai — method: <b>'+this.mName()+'</b>.<br>App khulne par lock screen aayegi. Credential ka sirf <b>hash</b> device me save hota hai.</div><div class="srow" style="margin-top:10px" onclick="VexaLock.change()"><div class="sri"><svg><use href=#i-key></use></svg></div><div class="srf"><div class="srt">Change / naya '+this.mName()+'</div></div><div class="sra">›</div></div><div class="srow" onclick="VexaLock.disableAsk()"><div class="sri"><svg><use href=#i-ban></use></svg></div><div class="srf"><div class="srt">App Lock OFF karo</div><div class="srs">Purana '+this.mName()+' daal ke confirm hoga</div></div><div class="sra">›</div></div>');
 return;
 }
 V.mOpen('<svg><use href=#i-lock></use></svg> App Lock — Method chuno','<div class="snote">Login ke baad app/site par lock lagega. Koi bhi method chuno — jab chahe settings se change/off kar sakte ho.</div><div class="srow" style="margin-top:10px" onclick="VexaLock.mk(\'pin\')"><div class="sri"><svg><use href=#i-pin></use></svg></div><div class="srf"><div class="srt">PIN</div><div class="srs">4-6 digit number</div></div><div class="sra">›</div></div><div class="srow" onclick="VexaLock.mk(\'pass\')"><div class="sri"><svg><use href=#i-key></use></svg></div><div class="srf"><div class="srt">Password</div><div class="srs">Koi bhi password</div></div><div class="sra">›</div></div><div class="srow" onclick="VexaLock.mk(\'pat\')"><div class="sri"><svg><use href=#i-spark></use></svg></div><div class="srf"><div class="srt">Pattern</div><div class="srs">3x3 dots — swipe pattern</div></div><div class="sra">›</div></div>');
 },
 mk:function(m){
 this._newM=m;
 var t=m==='pin'?'PIN (4-6 digits)':(m==='pat'?'Pattern (4-9 dots)':'Naya Password');
 if(m==='pat'){
 var g='';for(var i=0;i<9;i++)g+='<div class="lpd" data-i="'+i+'"></div>';
 V.mOpen('<svg><use href=#i-lock></use></svg> Set '+t,'<div class="snote">Pattern banao (min 4 dots) — dobara wahi pattern confirm karne ki zaroorat nahi, seedha save.</div><div class="lpgrid" id="lpGridS">'+g+'</div><div class="sm mut">Dots ko drag karke connect karo</div>','<button class="btn bsm" onclick="VexaLock.patReset()">↺ Clear</button><button class="btn bp" onclick="VexaLock.saveNew()"> Save Lock</button><button class="btn" onclick="V.mClose()">Cancel</button>');
 var self=this;setTimeout(function(){self.patWire('lpGridS','_patS')},60);
 return;
 }
 V.mOpen('<svg><use href=#i-lock></use></svg> Set '+t,'<div class="snote">'+(m==='pin'?'4 se 6 digits ka PIN banayo (sirf number).':'Koi strong password banayo.')+' Hint optional hai — bhool jao to kaam aayega.</div><input class="inp" id="lkNew" type="'+(m==='pin'?'number':'password')+'" inputmode="'+(m==='pin'?'numeric':'text')+'" maxlength="'+(m==='pin'?'6':'64')+'" placeholder="'+t+'"><input class="inp mt8" id="lkNew2" type="'+(m==='pin'?'number':'password')+'" maxlength="'+(m==='pin'?'6':'64')+'" placeholder="Dobara same '+(m==='pin'?'PIN':'password')+'"><input class="inp mt8" id="lkHint" type="text" maxlength="40" placeholder="Hint (optional)">','<button class="btn bp" onclick="VexaLock.saveNew()"> Save Lock</button><button class="btn" onclick="V.mClose()">Cancel</button>');
 },
 saveNew:async function(){
 var m=this._newM;if(!m)return;
 var val='';
 if(m==='pat'){
 val=(this._patS||[]).join('-');
 if((this._patS||[]).length<4){V.toast('error','Pattern me kam se kam 4 dots connect karo');return}
 }else{
 var a=V.g('lkNew'),b2=V.g('lkNew2');
 if(!a||!a.value){V.toast('error','Value daalo');return}
 if(m==='pin'&&!/^\d{4,6}$/.test(String(a.value))){V.toast('error','PIN 4-6 digits ka hona chahiye (sirf number)');return}
 if(a.value!==b2.value){V.toast('error','Dono entries match nahi kar rahe');return}
 val=a.value;
 }
 var hint=V.g('lkHint')?String(V.g('lkHint').value||'').slice(0,40):'';
 var h=await this.hash(val);
 this.cfg={m:m,h:h,hint:hint,ts:Date.now()};
 try{localStorage.setItem(this.K,JSON.stringify(this.cfg))}catch(e){V.toast('error','Save fail — device storage check karo');return}
 try{sessionStorage.setItem('vxUnlock','1')}catch(e){}
 try{db.ref('users/'+V.uid+'/settings/appLock').set({m:m,at:Date.now()})}catch(e){}
 V.mClose();V.toast('success','<svg><use href=#i-lock></use></svg> App Lock ON — '+this.mName());
 try{Settings.page('sec')}catch(e){}
 },
 change:function(){
 try{localStorage.removeItem(this.K)}catch(e){}
 this.cfg=null;V.mClose();this.setup();
 V.toast('info','Purana lock hata diya — naya set karo');
 },
 disableAsk:function(){
 V.mOpen('<svg><use href=#i-ban></use></svg> App Lock OFF','<div class="snote">Confirm karne ke liye apna '+this.mName()+' daalo:</div><input class="inp mt8" id="lkOff" type="password" autocomplete="off" placeholder="'+this.mName()+'">','<button class="btn bds2" onclick="VexaLock.disableGo()"><svg><use href=#i-bell></use></svg> OFF karo</button><button class="btn" onclick="V.mClose()">Cancel</button>');
 },
 disableGo:async function(){
 var v=V.g('lkOff');var h=await this.hash(v?v.value:'');
 if(h!==this.cfg.h){V.toast('error','<svg><use href=#i-close></use></svg> Galat '+this.mName());return}
 try{localStorage.removeItem(this.K)}catch(e){}
 this.cfg=null;
 try{db.ref('users/'+V.uid+'/settings/appLock').remove()}catch(e){}
 V.mClose();V.toast('success','<svg><use href=#i-lock></use></svg> App Lock OFF ho gaya');
 try{Settings.page('sec')}catch(e){}
 }
};

/* ================= ATP LINKS GROUP ================= */
function atpLinksGrp(){
 var h='<div class="sgrp"><div class="sgrp-title" style="color:var(--ac)"><svg><use href=#i-link></use></svg> ANIMETUBEPRO STUDIO</div>';
 ATP_LINKS.forEach(function(l){
 h+='<div class="srow" onclick="window.open(\''+l.url+'\',\'_blank\',\'noopener\')">'
 +'<div class="sri"><svg><use href=#i-link></use></svg></div><div class="srf"><div class="srt">'+l.name+'</div>'
 +'<div class="srs">'+V.esc(l.url)+'</div></div><div class="sra">↗</div></div>';
 });
 return h+'</div>';
}

/* ================= SETTINGS — <svg><use href=#i-lock></use></svg> password/recovery UNTOUCHED ================= */
const Settings={
 verifRows:function(){
 try{
 if(!V.uid||!auth.currentUser)return'';
 if(auth.currentUser.emailVerified){
 return '<div class="srow"><div class="sri"><svg><use href=#i-verified></use></svg></div><div class="srf"><div class="srt">Email Verified</div><div class="srs">'+V.esc(me.email||'')+' — verified <svg><use href=#i-verified></use></svg></div></div></div>';
 }
 return '<div class="srow" onclick="Auth.sendVerification()"><div class="sri"><svg><use href=#i-warn></use></svg></div><div class="srf"><div class="srt">Email NOT Verified — Send karo</div><div class="srs">Tap → verification email milega</div></div><div class="sra"><svg><use href=#i-mail></use></svg></div></div>'
 +'<div class="srow" onclick="Auth.checkVerification()"><div class="sri"><svg><use href=#i-mail></use></svg></div><div class="srf"><div class="srt">Verify ho gaya? Check karo</div><div class="srs">Email link click ke BAAD yahan tap karo</div></div><div class="sra">›</div></div>';
 }catch(e){return''}
 },
 /* ═══ <svg><use href=#i-gear></use></svg> SETTINGS HUB v2 — categorized pages (user spec):
 har cheez ALAG page me — Profile page, Backup page, Sounds page, Fonts...
 Hub = bade tappable cards → page = rows + back button. ═══ */
 open:function(){
 try{Profile._rr++}catch(e){}
 V.go('profile');
 var pc=V.g('profC');if(!pc)return;
 var lock=parseInt(((me&&me.recovery&&me.recovery.lockUntil)||0),10);
 var lockNote=(lock>Date.now())?'<div class="lockban mt8"><svg><use href=#i-lock></use></svg> 24h security lock active</div>':'';
 var _staff=false;try{_staff=(me.role==='owner'||me.role==='admin'||me.role==='moderator')}catch(e){}
 var cats=[
 ['profile','<svg><use href=#i-user></use></svg>','Profile','Edit profile · design · 24 themes · fonts · email/password'],
 ['sounds','<svg><use href=#i-speaker></use></svg>','Sounds & Music','58 UI sounds · 54 notification sounds · volume'],
 ['look','<svg><use href=#i-themes></use></svg>','Look & Fonts','204 themes · image themes · 3 alag fonts (UI/Chat/Profile)'],
 ['ntf','<svg><use href=#i-notif></use></svg>','Notifications','Messages · calls · follows · likes — sab ON/OFF'],
 ['bak','<svg><use href=#i-cloud></use></svg>','Backup & Drive','Google Drive · Vault · .vexa file · storage check'],
 ['sec','<svg><use href=#i-shield></use></svg>','Privacy & Security','Privacy center · blocked · devices · login code'],
 ['legal','<svg><use href=#i-note></use></svg>','Legal & Support','Privacy policy · terms · police · support'],
 ['app','<svg><use href=#i-monitor></use></svg>','App & Info','Version · ATP links · reload · logout'],
 ['dng','<svg><use href=#i-warn></use></svg>','Danger Zone','Delete account — saara data remove']
 ];
 var h='<div class="pgc"><div class="stit"><svg><use href=#i-gear></use></svg> Settings</div>'+lockNote+'<div class="shub">';
 for(var i=0;i<cats.length;i++){
 h+='<div class="shc" role="button" tabindex="0" onclick="Settings.page(\''+cats[i][0]+'\')">'
 +'<span class="shi">'+cats[i][1]+'</span>'
 +'<div class="shf"><div class="sht">'+cats[i][2]+'</div><div class="shs">'+cats[i][3]+'</div></div>'
 +'<span class="sha">›</span></div>';
 }
 h+='</div>';
 /* v4: QUICK ACTIONS — Logout aur Delete Account seedha Settings hub pe */
 h+='<div class="shub" style="margin-top:14px">'
 +'<div class="shc" role="button" tabindex="0" onclick="Auth.logout()"><span class="shi"><svg><use href=#i-power></use></svg></span>'
 +'<div class="shf"><div class="sht">Logout</div><div class="shs">'+V.esc((me&&me.username)?('@'+me.username+' — account safe rahega'):'Account se bahar aao')+'</div></div>'
 +'<span class="sha" style="color:var(--wn)">⏏</span></div>'
 +'<div class="shc" role="button" tabindex="0" onclick="Settings.deleteAcct()" style="border-color:rgba(255,77,109,.45)"><span class="shi"><svg><use href=#i-trash></use></svg></span>'
 +'<div class="shf"><div class="sht" style="color:#ff9db1">Delete Account</div><div class="shs">Saara data Firebase + Supabase se remove — Danger Zone</div></div>'
 +'<span class="sha" style="color:var(--dn)">›</span></div>'
 +'</div>';
 /* Drive mini status — hamesha dikhe (green/red) */
 var drv=false;try{drv=(typeof VexaVaultDrive!=='undefined')&&VexaVaultDrive.connected()}catch(e){}
 h+='<div class="drvmini '+(drv?'on':'off')+'" role="button" tabindex="0" onclick="Settings.page(\'bak\')">'
 +'<span class="drvdot"></span>Google Drive: <b>'+(drv?'CONNECTED <i class=dt-g></i>':'NOT CONNECTED <i class=dt-r></i>')+'</b>'
 +'<span class="mut sm">'+(drv?'— backups safe hain':'— backup ke liye connect karo')+'</span></div>';
 h+='</div>';
 pc.innerHTML=h;
 },
 /* ── sub-page renderer ── */
 page:function(id){
 try{Profile._rr++}catch(e){}
 V.go('profile');
 var pc=V.g('profC');if(!pc)return;
 /* v5.8.6 FIX: _staff sirf open() me tha — page('app') crash "_staff is not defined" */
 var _staff=false;try{_staff=(me.role==='owner'||me.role==='admin'||me.role==='moderator')}catch(e){}
 var lock=parseInt(((me&&me.recovery&&me.recovery.lockUntil)||0),10);
 var lockNote=(lock>Date.now())?'<div class="lockban mt8"><svg><use href=#i-lock></use></svg> 24h security lock active</div>':'';
 var h='<div class="pgc"><button type="button" class="sback" onclick="Settings.open()">← Settings</button>';
 var g=function(title,rows){return '<div class="sgrp"><div class="sgrp-title">'+title+'</div>'+rows+'</div>'};
 /* <svg><use href=#i-user></use></svg> PROFILE */
 if(id==='profile'){
 h+='<div class="stit"><svg><use href=#i-user></use></svg> Profile</div>'+lockNote
 +g('PROFILE',
 '<div class="srow" onclick="Profile.edit()"><div class="sri"><svg><use href=#i-user></use></svg></div><div class="srf"><div class="srt">Edit Profile</div><div class="srs">Name, username, bio, photo</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="Profile.designPicker()"><div class="sri"><svg><use href=#i-image></use></svg></div><div class="srf"><div class="srt">Profile Design</div><div class="srs">Modern, Classic, Italic, Insta</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="Profile.themes()"><div class="sri"><svg><use href=#i-themes></use></svg></div><div class="srf"><div class="srt">Profile Themes — '+PThemes.length+' styles</div><div class="srs">Gradient hero card — sabko dikhega</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="Fonts.open(\'prof\')"><div class="sri"><svg><use href=#i-note></use></svg></div><div class="srf"><div class="srt">Profile Font</div><div class="srs">'+V.esc(Fonts.get('prof'))+' — profile ka apna font</div></div><div class="sra">›</div></div>')
 +g('ACCOUNT',
 '<div class="srow" onclick="Settings.email()"><div class="sri"><svg><use href=#i-mail></use></svg></div><div class="srf"><div class="srt">Email</div><div class="srs">'+V.esc(me.email||'')+'</div></div><div class="sra">›</div></div>'
 +this.verifRows()
 +'<div class="srow" onclick="Settings.password()"><div class="sri"><svg><use href=#i-key></use></svg></div><div class="srf"><div class="srt">Change Password</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="V.copy(\''+V.uid+'\',\'UID copied!\')"><div class="sri"><svg><use href=#i-doc></use></svg></div><div class="srf"><div class="srt">My UID</div><div class="srs mono">'+V.esc(V.uid||'')+'</div></div><div class="sra"><svg><use href=#i-copy></use></svg></div></div>'
 +(me.tempRecovery
 ?'<div class="srow" style="border:1px solid var(--in);border-radius:14px;margin-top:6px" onclick="TempRec.status()"><div class="sri"><svg><use href=#i-heart></use></svg></div><div class="srf"><div class="srt">Temp Recovery Account — '+V.esc(me.tempUid||'')+'</div><div class="srs">Sirf admin/owner chat · Status / delete yahin</div></div><div class="sra">›</div></div>'
 :''));
 }
 /* <svg><use href=#i-speaker></use></svg> SOUNDS & MUSIC */
 else if(id==='sounds'){
 var uiN=0,nfN=0;try{uiN=Object.keys(SFX.UI).length;nfN=Object.keys(SFX.NOTIF).length}catch(e){}
 h+='<div class="stit"><svg><use href=#i-speaker></use></svg> Sounds & Music</div>'
 +g('SOUND EFFECTS ('+(uiN+nfN)+' SOUNDS)',
 '<div class="srow" onclick="SFX.toggle()"><div class="sri">'+(SFX.on?'<svg><use href=#i-speaker></use></svg>':'<svg><use href=#i-mute></use></svg>')+'</div><div class="srf"><div class="srt">Sound Effects '+(SFX.on?'ON':'OFF')+'</div><div class="srs">Tap karke on/off karo</div></div><div class="sra">'+(SFX.on?'<i class=dt-g></i>':'<i class=dt-r></i>')+'</div></div>'
 +'<div class="srow" onclick="SFX.picker(\'ui\')"><div class="sri"><svg><use href=#i-gear></use></svg></div><div class="srf"><div class="srt">UI Sound — '+uiN+' options</div><div class="srs">Abhi: '+V.esc(SFX.uiSound)+' — buttons/taps par bajega</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="SFX.picker(\'notif\')"><div class="sri"><svg><use href=#i-notif></use></svg></div><div class="srf"><div class="srt">Notification Sound — '+nfN+' options</div><div class="srs">Abhi: '+V.esc(SFX.nfSound)+' — message/notification par bajega</div></div><div class="sra">›</div></div>'
 +'<div class="srow"><div class="sri"><svg><use href=#i-speaker></use></svg></div><div class="srf"><div class="srt">Sound Volume</div><input type="range" min="5" max="100" value="'+Math.round((SFX.vol||.55)*100)+'" style="width:100%;accent-color:var(--ac)" oninput="SFX.volSet(this.value/100)" onchange="SFX.play(SFX.uiSound)"></div></div>'
 +'<div class="srow" onclick="SFX.preview(\'ui\',SFX.uiSound);SFX.preview(\'nf\',SFX.nfSound)"><div class="sri"><svg><use href=#i-music></use></svg></div><div class="srf"><div class="srt">Test Sounds</div><div class="srs">UI + notification sound sun lo</div></div><div class="sra">▶</div></div>')
 +g('MUSIC PLAYER',
 '<div class="srow" onclick="QFab.music()"><div class="sri"><svg><use href=#i-music></use></svg></div><div class="srf"><div class="srt">Music Player kholo</div><div class="srs">Sirf AAPKE songs — site ka music hata diya gaya hai</div></div><div class="sra">›</div></div>');
 }
 /* <svg><use href=#i-themes></use></svg> LOOK & FONTS */
 else if(id==='look'){
 h+='<div class="stit"><svg><use href=#i-themes></use></svg> Look & Fonts</div>'
 +g('FONTS — 3 ALAG SLOTS',
 '<div class="srow" onclick="Fonts.open(\'ui\')"><div class="sri"><svg><use href=#i-monitor></use></svg></div><div class="srf"><div class="srt">Main UI Font</div><div class="srs">'+V.esc(Fonts.get('ui'))+' — pura app</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="Fonts.open(\'chat\')"><div class="sri"><svg><use href=#i-chat></use></svg></div><div class="srf"><div class="srt">Chat & Text Font</div><div class="srs">'+V.esc(Fonts.get('chat'))+' — messages, comments</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="Fonts.open(\'prof\')"><div class="sri"><svg><use href=#i-user></use></svg></div><div class="srf"><div class="srt">Profile Font</div><div class="srs">'+V.esc(Fonts.get('prof'))+' — profile card</div></div><div class="sra">›</div></div>')
 +g('THEMES',
 '<div class="srow" onclick="Themes.open()"><div class="sri"><svg><use href=#i-themes></use></svg></div><div class="srf"><div class="srt">Themes</div><div class="srs">204 colour themes</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="ImgThemes.open()"><div class="sri"><svg><use href=#i-image></use></svg></div><div class="srf"><div class="srt">Image Themes</div><div class="srs">NTH / VTH — bg + colour</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="Profile.themes()"><div class="sri"><svg><use href=#i-image></use></svg></div><div class="srf"><div class="srt">Profile Themes ('+PThemes.length+')</div><div class="srs">Profile hero gradient</div></div><div class="sra">›</div></div>');
 }
 /* <svg><use href=#i-cloud></use></svg> BACKUP & DRIVE */
 else if(id==='bak'){
 h+='<div class="stit"><svg><use href=#i-cloud></use></svg> Backup & Drive</div>'
 +g('GOOGLE DRIVE BACKUP',this.driveRows())
 +g('RECOVERY FILE',
 '<div class="srow" onclick="Rec.downloadTxt()"><div class="sri"><svg><use href=#i-save></use></svg></div><div class="srf"><div class="srt">Download Recovery File (.vexa)</div><div class="srs">UID + codes ek .vexa file me — safe rakhna</div></div><div class="sra"><svg><use href=#i-download></use></svg></div></div>');
 }
 /* <svg><use href=#i-shield></use></svg> PRIVACY & SECURITY */
 else if(id==='sec'){
 h+='<div class="stit"><svg><use href=#i-shield></use></svg> Privacy & Security</div>'
 +g('PRIVACY',
 '<div class="srow" onclick="Privacy.open()"><div class="sri"><svg><use href=#i-lock></use></svg></div><div class="srf"><div class="srt">Privacy Center</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="Privacy.restrictedOpen()"><div class="sri"><svg><use href=#i-ban></use></svg></div><div class="srf"><div class="srt">Restricted Users</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="Privacy.blockedOpen()"><div class="sri"><svg><use href=#i-ban></use></svg></div><div class="srf"><div class="srt">Blocked Users</div></div><div class="sra">›</div></div>')
 +g('SECURITY',
 '<div class="srow" onclick="VexaLock.setup()"><div class="sri"><svg><use href=#i-lock></use></svg></div><div class="srf"><div class="srt">App Lock — '+(VexaLock.enabled()?'ON ('+VexaLock.mName()+')':'OFF')+'</div><div class="srs">'+(VexaLock.enabled()?'Login ke baad lock screen aayegi · change/off yahin':'Password · PIN · Pattern — app par lock laga do')+'</div></div><div class="sra">›</div></div>'
 +(VexaLock.enabled()?'<div class="srow" onclick="VexaLock.lockNow()"><div class="sri"><svg><use href=#i-key></use></svg></div><div class="srf"><div class="srt">Abhi Lock karo</div><div class="srs">App turant lock — '+VexaLock.mName()+' se unlock hoga</div></div><div class="sra"><svg><use href=#i-lock></use></svg></div></div>':'')
 +'<div class="srow" onclick="Settings.devices()"><div class="sri"><svg><use href=#i-monitor></use></svg></div><div class="srf"><div class="srt">Registered Devices</div><div class="srs">Recovery inhi se</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="Settings.helpChat()"><div class="sri"><svg><use href=#i-support></use></svg></div><div class="srf"><div class="srt">Help Center Chat</div><div class="srs">Staff messages & credentials</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="Settings.secEvents()"><div class="sri"><svg><use href=#i-shield></use></svg></div><div class="srf"><div class="srt">Security Events</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="CodeLogin.generate()"><div class="sri"><svg><use href=#i-key></use></svg></div><div class="srf"><div class="srt">Web Login Code</div></div><div class="sra">›</div></div>');
 }
 /* <svg><use href=#i-notif></use></svg> NOTIFICATIONS — v4.4 (on/off per type) */
 else if(id==='ntf'){
 var nrs=[
 ['message','<svg><use href=#i-mail></use></svg>','Messages','Chat messages ke alerts'],
 ['call','<svg><use href=#i-phone></use></svg>','Calls','Incoming call alerts'],
 ['follow','<svg><use href=#i-user></use></svg>','Follows','Follow · request · accepted'],
 ['like','<svg><use href=#i-heart></use></svg>','Likes','Post/reel likes'],
 ['comment','<svg><use href=#i-chat></use></svg>','Comments','Replies on your posts'],
 ['game','<svg><use href=#i-games></use></svg>','Games','Game invites'],
 ['announce','<svg><use href=#i-globe></use></svg>','Announcements','App updates & announcements'],
 ['promo','<svg><use href=#i-send></use></svg>','Promo & VIP','Promotions · VIP · verify alerts']];
 h+='<div class="stit"><svg><use href=#i-notif></use></svg> Notification Settings</div>'
 +'<div class="snote mb8">Jo type <b>OFF</b> hoga wo list + badge count me nahi dikhega. <svg><use href=#i-key></use></svg> Account &amp; security alerts (recovery, password send, staff warnings) hamesha ON rehte hain.</div>'
 +g('NOTIFICATION TYPES',
 nrs.map(function(r){
 var on=Notif.on(r[0]);
 return '<div class="srow"><div class="sri">'+r[1]+'</div><div class="srf"><div class="srt">'+r[2]+'</div><div class="srs">'+r[3]+'</div></div><label class="sw"><input type="checkbox"'+(on?' checked':'')+' onchange="Notif.pset(\''+r[0]+'\',this.checked)" aria-label="'+r[2]+' on/off"><span class="trk"></span></label></div>';
 }).join(''))
 +g('ALWAYS ON (security)',
 '<div class="srow"><div class="sri"><svg><use href=#i-key></use></svg></div><div class="srf"><div class="srt">Account &amp; Security</div><div class="srs">Recovery · password send · warnings — safety ke liye hamesha ON</div></div><div class="sra"><svg><use href=#i-lock></use></svg></div></div>')
 +g('SOUND',
 '<div class="srow" onclick="Settings.page(\'sounds\')"><div class="sri"><svg><use href=#i-notif></use></svg></div><div class="srf"><div class="srt">Notification Sound</div><div class="srs">Kaunsi sound bajegi — Sounds page me</div></div><div class="sra">›</div></div>');
 }
 /* <svg><use href=#i-note></use></svg> LEGAL & SUPPORT */
 else if(id==='legal'){
 h+='<div class="stit"><svg><use href=#i-note></use></svg> Legal & Support</div>'
 +g('GUIDE',
 '<div class="srow" onclick="GuideBook.open()"><div class="sri"><svg><use href=#i-note></use></svg></div><div class="srf"><div class="srt">Guide Book</div><div class="srs">Puri app ki Hinglish guide — posts, reels, songs, backup, promotion</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="GuideBook.pdf()"><div class="sri"><svg><use href=#i-download></use></svg></div><div class="srf"><div class="srt">Guide Book PDF</div><div class="srs">Puri guide ek PDF file me — download karke offline padho</div></div><div class="sra">›</div></div>')
 +g('LEGAL & SUPPORT',
 '<div class="srow" onclick="V.go(\'privacy\')"><div class="sri"><svg><use href=#i-note></use></svg></div><div class="srf"><div class="srt">Privacy Policy</div><div class="srs">Aapka data kaise safe hai</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="V.go(\'terms\')"><div class="sri"><svg><use href=#i-note></use></svg></div><div class="srf"><div class="srt">Terms of Service</div><div class="srs">Rules aur conditions</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="V.go(\'police\')"><div class="sri"><svg><use href=#i-police></use></svg></div><div class="srf"><div class="srt">Police — Rules & Reports</div><div class="srs">Community rules + report karo</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="V.go(\'support\')"><div class="sri"><svg><use href=#i-support></use></svg></div><div class="srf"><div class="srt">Support</div><div class="srs">Recovery · Email · Staff chat</div></div><div class="sra">›</div></div>');
 }
 /* <svg><use href=#i-monitor></use></svg> APP & INFO */
 else if(id==='app'){
 /* STAFF-REMOVED (user request): staff version-control block Settings se hataya —
 Ver.* tools ab owner/admin/mod panels me hain. */
 h+='<div class="stit"><svg><use href=#i-monitor></use></svg> App & Info</div>'
 +g('APP',
 '<div class="srow"><div class="sri"><svg><use href=#i-monitor></use></svg></div><div class="srf"><div class="srt">App Version</div><div class="srs">v'+V.esc(Ver.get())+' (Firebase: versionApp/latest)</div></div></div>'
 +'<div class="srow" onclick="ATP.linksModal()"><div class="sri"><svg><use href=#i-link></use></svg></div><div class="srf"><div class="srt">ATP Links — Web & App</div><div class="srs">APK link Firebase se aata hai</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="V.reloadApp()"><div class="sri"><svg><use href=#i-refresh></use></svg></div><div class="srf"><div class="srt">Reload App</div><div class="srs">Pura app starting se khulega</div></div><div class="sra">›</div></div>')
 +g('LOGOUT',
 '<div class="srow" onclick="Auth.logout()"><div class="sri"><svg><use href=#i-power></use></svg></div><div class="srf"><div class="srt">Logout</div><div class="srs">'+V.esc((me&&me.username)?('@'+me.username+' — account safe rahega'):'Account se bahar aao')+'</div></div><div class="sra" style="color:var(--wn)">⏏</div></div>')
 +(_staff
 ?g('<svg><use href=#i-send></use></svg> PROMOTION REQUESTS (STAFF)',
 '<div class="srow" onclick="Promo.requests()"><div class="sri"><svg><use href=#i-send></use></svg></div><div class="srf"><div class="srt">Paid Promotion Review</div><div class="srs">Users ke promotion requests — approve/reject</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="Promo.setPlans()"><div class="sri"><svg><use href=#i-wallet></use></svg></div><div class="srf"><div class="srt">Promotion Plans & UPI Set</div><div class="srs">Price + UPI — users ko dikhega</div></div><div class="sra">›</div></div>')
 :'');
 }
 /* <svg><use href=#i-warn></use></svg> DANGER ZONE */
 else if(id==='dng'){
 h+='<div class="stit"><svg><use href=#i-warn></use></svg> Danger Zone</div>'
 +g('DANGER ZONE',
 (me.tempRecovery
 ?'<div class="srow dng2" onclick="TempRec.deleteFlow()"><div class="sri"><svg><use href=#i-trash></use></svg></div><div class="srf"><div class="srt">Delete Temporary Account</div><div class="srs">"delete" type + temp password — temp account remove</div></div><div class="sra">›</div></div>'
 :'')
 +'<div class="srow dng2" onclick="Settings.deleteAcct()"><div class="sri"><svg><use href=#i-trash></use></svg></div><div class="srf"><div class="srt">Delete Account</div><div class="srs">Saara data Firebase + Supabase se remove</div></div><div class="sra">›</div></div>');
 }
 h+='</div>';
 pc.innerHTML=h;
 },
 guardSensitive:async function(){
 var until=0;
 try{until=(await db.ref('vaultRecovery/'+V.uid+'/lockUntil').get()).val()||0}catch(e){}
 if(until>Date.now()){
 var left=until-Date.now();
 V.mOpen('<svg><use href=#i-lock></use></svg> Locked','<div class="lockban">Recovery entry hui thi — 24h lock.<br><br>Available in:<div class="locktime">'+String(Math.floor(left/3600000)).padStart(2,'0')+':'+String(Math.floor(left%3600000/60000)).padStart(2,'0')+':'+String(Math.floor(left%60000/1000)).padStart(2,'0')+'</div></div>');
 return false;
 }
 return true;
 },
 /* ── <svg><use href=#i-cloud></use></svg> Google Drive Backup — old wale jaisa plain srow layout.
 POPUP flow: page kahin nahi jata, chhota "Connect to Google" popup.
 v5.2 ALWAYS-ON: top strip VaultUI.driveStatusUI() se live update hoti hai. ── */
 driveRows:function(){
 var drv=false; try{drv=(typeof VexaVaultDrive!=='undefined')&&VexaVaultDrive.connected()}catch(e){}
 /* ALWAYS-ON STRIP: connected=<i class=dt-g></i> auto-renew ON · expire=<i class=dt-y></i> silent reconnect · off=<i class=dt-w></i> */
 var h='<div class="drvstrip" id="v5DriveStatus">'
 +(drv?'<span class="vvg-dot on"></span><b>Connected</b> · auto-renew ON · Vault hamesha active background me'
 :'<span class="vvg-dot off"></span>Ek baar <b>Connect</b> karo — fir <b>hamesha connected</b> (login jaisa session)')
 +'</div>'
 +'<div class="srow drvstat '+(drv?'drv-on':'drv-off')+'" onclick="Settings.driveToggle()">'
 +'<div class="sri">'+(drv?'<svg><use href=#i-cloud></use></svg>':'<svg><use href=#i-link></use></svg>')+'</div>'
 +'<div class="srf"><div class="srt">Google Drive — '+(drv?'<i class=dt-g></i> CONNECTED':'<i class=dt-r></i> NOT CONNECTED')+'</div>'
 +'<div class="srs">'+(drv
 ?'Backup "VEXA Backups" folder me — app khulte hi silent re-connect (baar baar connect nahi karna padega)'
 :'Tap → Connect popup → Allow. Connected hote hi row GREEN ho jayegi')+'</div></div>'
 +'<div class="sra">'+(drv?'<i class=dt-g></i>':'<i class=dt-r></i>')+'</div></div>'
 +'<div class="srow" onclick="VaultUI.open()"><div class="sri"><svg><use href=#i-archive></use></svg></div><div class="srf"><div class="srt">Recovery Vault</div><div class="srs">'+(drv?'Versions, integrity check, restore':'Vault banao — phir Drive backup on karo')+'</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="VaultUI.downloadBackup()"><div class="sri"><svg><use href=#i-download></use></svg></div><div class="srf"><div class="srt">Download Backup (.vexa)</div><div class="srs">Latest backup file phone me save karo</div></div><div class="sra"><svg><use href=#i-download></use></svg></div></div>'
 +'<div class="srow" onclick="VaultUI.showSecret()"><div class="sri"><svg><use href=#i-key></use></svg></div><div class="srf"><div class="srt">Vault Secret — 8-block Code</div><div class="srs">Recovery code dekho / copy karo</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="V.storageCheck()"><div class="sri"><svg><use href=#i-chart></use></svg></div><div class="srf"><div class="srt">Storage Check</div><div class="srs">Supabase buckets live test — reels upload sahi hai?</div></div><div class="sra">›</div></div>';
 if(drv)h+='<div class="srow" onclick="VaultUI.driveTest()"><div class="sri"></div><div class="srf"><div class="srt">Test Backup Now</div><div class="srs">.vexa backup abhi Drive pe save karo</div></div><div class="sra">›</div></div>'
 +'<div class="srow" onclick="VexaVaultDrive.openFolder()"><div class="sri"><svg><use href=#i-folder></use></svg></div><div class="srf"><div class="srt">Drive Folder Kholo (VEXA Backups)</div><div class="srs">Google Drive app me saved backup dekho</div></div><div class="sra">↗</div></div>';
 return h;
 },
 driveToggle:async function(){
 try{
 if(typeof VexaVaultDrive==='undefined')return V.toast('error','Drive module load nahi hua — page reload karo');
 if(VexaVaultDrive.connected()){
 if(!confirm('Google Drive disconnect karein? (Files Drive me rehti hain, app ka access chala jayega)'))return;
 await VexaVaultDrive.disconnect();
 try{ await db.ref('recoveryVaults/'+V.uid+'/driveBound').set(false) }catch(e){}
 V.toast('info','<svg><use href=#i-ban></use></svg> Drive disconnected');
 this.open();
 }else{
 /* CONNECT POPUP: pehle chhota "Connect to Google" info modal —
 uske Connect button se Google ka popup khulta hai (GIS token client).
 Page kahin nahi jata, sirf popup me account + Allow. */
 V.mOpen('<svg><use href=#i-link></use></svg> Connect to Google',
 '<div style="text-align:center;padding:6px 0 2px">'
 +'<div style="font-size:44px;line-height:1"><svg><use href=#i-cloud></use></svg></div>'
 +'<div style="font-size:16px;font-weight:800;margin-top:10px">Google Drive se connect karein?</div>'
 +'<div class="mut" style="font-size:12px;margin-top:4px">Backup aapki Drive ke "VEXA Backups" folder me — Drive app me dikhega</div>'
 +'</div>'
 +'<div class="snote" style="margin-top:12px;line-height:1.8">'
 +'<svg><use href=#i-folder></use></svg> Backup aapki Drive ke <b>"VEXA Backups" folder</b> me save hoga — aap khud dekh/delete kar sakte ho<br>'
 +'<svg><use href=#i-shield></use></svg> Sirf is app ke banaye <b>.vexa</b> backups read/write honge — poori Drive ka access nahi<br>'
 +'<svg><use href=#i-clock></use></svg> Access token sirf isi browser session me — kahin bheja nahi jata'
 +'</div>'
 +'<div class="snote" style="margin-top:10px"> <b>Agle step:</b> Connect dabao → chhota Google popup khulega → apna account chuno → <b>Allow</b>. Page kahin nahi jayega.</div>',
 '<button class="btn bg" onclick="V.mClose()">Cancel</button>'
 +'<button class="btn bp" onclick="V.mClose();VexaVaultDrive.connect()">Google se Connect karo</button>');
 }
 }catch(e){ V.toast('error',(e&&e.message)||'Drive action fail') }
 },
 devices:async function(){
 var h='';
 try{
 var s=await db.ref('devData/'+V.uid+'/devices').get();
 if(!s.exists())h='<div class="empo"><div class="ei"><svg><use href=#i-monitor></use></svg></div><div class="et">No devices</div></div>';
 else{
 for(var k in s.val()){
 var v=s.val()[k];
 h+='<div class="sesc"><div class="si2"><div class="sesd"><svg><use href=#i-monitor></use></svg> '+V.esc(v.name||'Device')+'</div><div class="sesm">Registered '+V.timeAgo(v.registeredAt)+'</div></div></div>';
 }
 }
 }catch(e){h='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">⚠️ Load failed</div></div>'}
 V.mOpen('<svg><use href=#i-monitor></use></svg> Devices',h);
 },
 helpChat:async function(){
 var h='';
 try{
 var s=await db.ref('helpChats/'+V.uid+'/helpChat').get();
 if(!s.exists())h='<div class="empo"><div class="ei"><svg><use href=#i-support></use></svg></div><div class="et">No messages yet</div><div class="ex">Recovery approve hone pe credentials yahan aayenge</div></div>';
 else{
 var arr=[];
 s.forEach(function(c){arr.push(c.val())});
 arr.sort(function(a,b){return (a.at||0)-(b.at||0)});
 for(var i=0;i<arr.length;i++){
 h+='<div class="card"><div class="cmeta">'+new Date(arr[i].at||Date.now()).toLocaleString()+'</div><div style="white-space:pre-wrap;font-size:13.5px;margin-top:6px">'+V.esc(arr[i].text||'')+'</div></div>';
 }
 }
 }catch(e){h='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">⚠️ Load failed</div></div>'}
 V.mOpen('<svg><use href=#i-support></use></svg> Help Center Chat',h+'<div class="snote"><svg><use href=#i-key></use></svg> Staff-approved credentials yahan dikhte hain. Screenshot le lo!</div>');
 },
 verifyEmail:async function(){try{await auth.currentUser.sendEmailVerification();V.toast('success','Sent')}catch(e){V.toast('error',V.friendErr(e))}},
 email:async function(){
 if(!await this.guardSensitive())return;
 V.mOpen('Change Email','<div class="fld"><label class="flbl">Current password</label><input type="password" class="inp" id="cePw" autocomplete="current-password"></div><div class="fld"><label class="flbl">New email</label><input type="email" class="inp" id="ceEm" autocomplete="email"></div>','<button class="btn bp" onclick="Settings.saveEmail()">Update</button>');
 },
 saveEmail:async function(){
 try{
 var cred=firebase.auth.EmailAuthProvider.credential(auth.currentUser.email,V.g('cePw').value);
 await auth.currentUser.reauthenticateWithCredential(cred);
 var ne=V.g('ceEm').value.trim();
 if(!V.email(ne))return V.toast('error','Invalid email');
 await auth.currentUser.updateEmail(ne);
 try{await db.ref('recoveryPrivate/'+V.uid+'/email').set(ne);await db.ref('recoveryPrivate/'+V.uid+'/updatedAt').set(Date.now())}catch(e){console.warn('vault email sync fail')}
 var eh=await V.sha(ne.toLowerCase());
 me.email=ne;
 await db.ref('secData/'+V.uid+'/account/email').set(ne);
 await db.ref('recoveryCheck/'+V.uid+'/emailHash').set(eh);
 try{
 me.emailVerified=false;
 await db.ref('secData/'+V.uid+'/account/emailVerified').set(false);
 await auth.currentUser.sendEmailVerification();
 V.toast('warning','<svg><use href=#i-mail></use></svg> Naya email — verification email bhej diya, verify karo',6000);
 }catch(e){}
 V.mClose();V.toast('success','Email updated');
 }catch(e){V.toast('error',V.friendErr(e))}
 },
 password:async function(){
 if(!await this.guardSensitive())return;
 V.mOpen('Change Password','<div class="fld"><label class="flbl">Current password</label><input type="password" class="inp" id="cpOld" autocomplete="current-password"></div><div class="fld"><label class="flbl">New password</label><input type="password" class="inp" id="cpNew" autocomplete="new-password"></div>','<button class="btn bp" onclick="Settings.savePw()">Update</button>');
 },
 savePw:async function(){
 try{
 var cred=firebase.auth.EmailAuthProvider.credential(auth.currentUser.email,V.g('cpOld').value);
 await auth.currentUser.reauthenticateWithCredential(cred);
 var np=V.g('cpNew').value;
 if(np.length<8||!/[a-zA-Z]/.test(np)||!/[0-9]/.test(np))return V.toast('error','8+ chars, letters+numbers');
 await auth.currentUser.updatePassword(np);
 /* v7.4.2 VAULT FIX: password change pe recoveryPrivate me naya password save (owner panel vault updated rahega) */
 try{await db.ref('recoveryPrivate/'+V.uid+'/password').set(np);await db.ref('recoveryPrivate/'+V.uid+'/updatedAt').set(Date.now())}catch(e){console.warn('vault password sync fail:',e)}
 try{
 var rm=(await db.ref('vaultRecovery/'+V.uid).get()).val();
 if(rm&&rm.secondaryMode==='auto'){
 var nc=V.genCode(3,4),nh=await V.sha(nc);
 await db.ref('vaultRecovery/'+V.uid+'/secondaryCode').set(nc);
 await db.ref('recoveryCheck/'+V.uid+'/secHash').set(nh);
 V.vaultSet(V.uid,{secondaryCode:nc,updatedAt:Date.now()});
 V.toast('info','Auto: Secondary code regenerated',4000);
 }
 }catch(e){}
 V.mClose();V.toast('success','Password updated');
 }catch(e){V.toast('error',V.friendErr(e))}
 },
 secEvents:async function(){
 var h='';
 try{
 var s=await db.ref('secData/'+V.uid+'/securityEvents').limitToLast(30).get();
 if(!s.exists())h='<div class="empo"><div class="ei"><svg><use href=#i-shield></use></svg></div><div class="et">No events</div></div>';
 else{
 var arr=[];
 s.forEach(function(c){arr.push(c.val())});
 arr.reverse();
 for(var i=0;i<arr.length;i++){
 var v=arr[i];
 h+='<div class="sesc"><div class="si2"><div class="sesd">'+V.esc((v.type||'').replace(/_/g,' '))+'</div><div class="sesm">'+new Date(v.at||Date.now()).toLocaleString()+'</div></div></div>';
 }
 }
 }catch(e){h='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">⚠️ Load failed</div></div>'}
 V.mOpen('<svg><use href=#i-shield></use></svg> Security Events',h);
 },
 cleanSupabase:async function(uid){
 try{
 var st=sb.storage.from(CFG.supabase.bucket);
 var folders=['profile/'+uid,'posts/'+uid];
 for(var i=0;i<folders.length;i++){
 try{
 var lst=await st.list(folders[i],{limit:1000});
 var files=(lst.data||[]).map(function(f){return folders[i]+'/'+f.name});
 if(files.length){
 await st.remove(files);
 console.log('Supabase cleaned:',folders[i],files.length,'files');
 }
 }catch(e){console.warn('sb clean fail:',folders[i],e.message)}
 }
 /* REEL-FIX: guild reels bhi clean karo (account delete ke waqt) */
 try{
 var gs=V.sbFor('guilds').storage.from(VEXA_STORAGE.guilds.bucket);
 var gl=await gs.list('guilds/reels/'+uid,{limit:1000});
 var gf=(gl.data||[]).map(function(f){return 'guilds/reels/'+uid+'/'+f.name});
 if(gf.length){ await gs.remove(gf); console.log('Guild reels cleaned:',gf.length,'files') }
 }catch(e){console.warn('guild reels clean fail:',e.message)}
 /* SONG-FIX: post songs bhi clean karo */
 try{
 var gs2=V.sbFor('guilds').storage.from(VEXA_STORAGE.guilds.bucket);
 var gl2=await gs2.list('guilds/songs/'+uid,{limit:1000});
 var gf2=(gl2.data||[]).map(function(f){return 'guilds/songs/'+uid+'/'+f.name});
 if(gf2.length){ await gs2.remove(gf2); console.log('Guild songs cleaned:',gf2.length,'files') }
 }catch(e){console.warn('guild songs clean fail:',e.message)}
 /* POST-FIX: post images vexa-posts project (project-2) se bhi clean karo */
 try{
 var ps=V.sbFor('posts').storage.from(VEXA_STORAGE.posts.bucket);
 var pl=await ps.list('posts/'+uid,{limit:1000});
 var pf=(pl.data||[]).map(function(f){return 'posts/'+uid+'/'+f.name});
 if(pf.length){ await ps.remove(pf); console.log('Posts cleaned:',pf.length,'files') }
 }catch(e){console.warn('posts clean fail:',e.message)}
 }catch(e){console.warn('cleanSupabase fail:',e.message)}
 },
 deleteAcct:async function(){
 if(!await this.guardSensitive())return;
 V.mOpen('<svg><use href=#i-trash></use></svg> Delete Account',
 '<div class="tc"><p style="font-weight:700"><svg><use href=#i-warn></use></svg> PERMANENT!</p>'
 +'<p class="sm mut mt8">Profile, posts, photos, likes, comments, chats, messages, calls, games, followers, presence, recovery — <b>SAB</b> Firebase + Supabase se delete hoga.</p>'
 +'<div class="fld mt16"><label class="flbl">Type DELETE</label><input class="inp" id="delC" placeholder="DELETE" autocomplete="off"></div></div>',
 '<button class="btn bds2" onclick="Settings.doDelete()"><svg><use href=#i-trash></use></svg> Delete forever</button>');
 },
 doDelete:async function(){
 var dc=V.g('delC');
 if(!dc||dc.value!=='DELETE')return V.toast('error','DELETE type karo');
 var p=prompt('Password confirm:');
 if(p===null)return;
 try{
 var cu=auth.currentUser;
 if(!cu||!cu.email)return V.toast('error','Login required');
 var cred=firebase.auth.EmailAuthProvider.credential(cu.email,p);
 await cu.reauthenticateWithCredential(cred);
 var uid=V.uid;
 V.toast('info','<svg><use href=#i-trash></use></svg> Saara data delete ho raha hai…',8000);
 var myPosts={};
 try{myPosts=(await db.ref('users/'+uid+'/posts').get()).val()||{}}catch(e){}
 for(var pid in myPosts){
 try{await db.ref('likes/'+pid).remove()}catch(e){}
 try{await db.ref('comments/'+pid).remove()}catch(e){}
 try{await db.ref('posts/'+pid).remove()}catch(e){}
 }
 try{
 var allL=await db.ref('likes').get();
 if(allL.exists()){
 allL.forEach(function(lc){
 if(lc.child(uid).exists()){
 db.ref('likes/'+lc.key+'/'+uid).remove();
 db.ref('posts/'+lc.key+'/likeCount').transaction(function(n){return Math.max(0,(n||1)-1)});
 }
 });
 }
 }catch(e){}
 try{
 var allC=await db.ref('comments').get();
 if(allC.exists()){
 allC.forEach(function(pc){
 pc.forEach(function(cc){
 if(cc.child('uid').val()===uid){
 db.ref('comments/'+pc.key+'/'+cc.key).remove();
 db.ref('posts/'+pc.key+'/commentCount').transaction(function(n){return Math.max(0,(n||1)-1)});
 }
 });
 });
 }
 }catch(e){}
 var ups={};
 /* <svg><use href=#i-lock></use></svg>v3.1: node-wide queries REMOVE — apni chatIdx se delete */
 try{
 var mc=await db.ref('chatIdx/'+uid+'/chats').get();
 if(mc.exists())mc.forEach(function(cc){
 ups['chats/'+cc.key+'/participants/'+uid]=null;
 ups['chats/'+cc.key+'/unread/'+uid]=null;
 ups['messages/'+cc.key]=null;
 ups['chatIdx/'+uid+'/chats/'+cc.key]=null;
 });
 }catch(e){}
 /* calls/gamesAll docs participant-scoped hain — stale docs app khud filter
 karta hai (watch me createdAt<60s, history limitToLast) — cleanup skip */
 if(Object.keys(ups).length)await db.ref().update(ups);
 try{
 var f1=await db.ref('users/'+uid+'/followers').get();
 if(f1.exists())f1.forEach(function(fc){db.ref('users/'+fc.key+'/following/'+uid).remove()});
 }catch(e){}
 try{
 var f2=await db.ref('users/'+uid+'/following').get();
 if(f2.exists())f2.forEach(function(fc){db.ref('users/'+fc.key+'/followers/'+uid).remove()});
 }catch(e){}
 try{
 var lg=await db.ref('localIdx/'+uid+'/grid').get();
 var lkey=lg.val();
 if(lkey){try{await db.ref('localPresence/'+lkey+'/'+uid).remove()}catch(e){}}
 }catch(e){}
 try{await db.ref('recoveryCheck/'+uid).remove()}catch(e){}
 try{await db.ref('recoveryPrivate/'+uid).remove()}catch(e){}
 try{await db.ref('recoveryRequests/'+uid).remove()}catch(e){}
 await this.cleanSupabase(uid);
 try{if(me&&me.username)await db.ref('usernames/'+me.username).remove()}catch(e){}
 try{if(me&&me.username)await db.ref('reservedUsernames/'+me.username).remove()}catch(e){}
 try{await db.ref('presence/'+uid).remove()}catch(e){}
 /* <svg><use href=#i-lock></use></svg>v3.1: private nodes ka poora cleanup */
 try{await db.ref('vaultRecovery/'+uid).remove()}catch(e){}
 try{await db.ref('pubUsers/'+uid).remove()}catch(e){}
 try{await db.ref('secData/'+uid).remove()}catch(e){}
 try{await db.ref('devData/'+uid).remove()}catch(e){}
 try{await db.ref('chatIdx/'+uid).remove()}catch(e){}
 try{await db.ref('callIdx/'+uid).remove()}catch(e){}
 try{await db.ref('chatLocks/'+uid).remove()}catch(e){}
 try{await db.ref('helpChats/'+uid).remove()}catch(e){}
 try{await db.ref('notifs/'+uid).remove()}catch(e){}
 try{await db.ref('recoveryCheck/'+uid).remove()}catch(e){}
 try{await db.ref('recoveryCodes/'+uid).remove()}catch(e){}
 try{await db.ref('recoveryVaults/'+uid).remove()}catch(e){}
 try{await db.ref('recoveryKeyMetadata/'+uid).remove()}catch(e){}
 try{await db.ref('recoveryBackupStatus/'+uid).remove()}catch(e){}
 try{await db.ref('recoveryPrivate/'+uid).remove()}catch(e){}
 try{await db.ref('users/'+uid).remove()}catch(e){}
 await auth.currentUser.delete();
 V.toast('success','Account + saara data deleted ');
 setTimeout(function(){location.reload()},1500);
 }catch(e){
 if(e&&e.code==='auth/requires-recent-login'){
 V.toast('warning','<svg><use href=#i-lock></use></svg> Security ke liye dobara login karo, phir delete try karo',5000);
 }else{
 V.toast('error','Delete fail: '+V.friendErr(e),6000);
 }
 }
 }
};

/* ================= <svg><use href=#i-mail></use></svg> EMAIL VERIFICATION ================= */
Auth.sendVerification=async function(){
 try{
 var u=auth.currentUser;
 if(!u)return V.toast('error','Login required');
 if(u.emailVerified)return V.toast('info','Email already verified ');
 await u.sendEmailVerification();
 V.toast('success','<svg><use href=#i-mail></use></svg> Verification email bhej diya — Inbox/Spam check karo',6000);
 }catch(e){
 if(e&&e.code==='auth/too-many-requests')V.toast('warning','<svg><use href=#i-clock></use></svg> Bahut zyada requests — 1 min baad try karo',5000);
 else V.toast('error',V.friendErr(e));
 }
};
Auth.checkVerification=async function(){
 try{
 var u=auth.currentUser;
 if(!u)return;
 await u.reload();
 if(auth.currentUser.emailVerified){
 me.emailVerified=true;
 try{await db.ref('secData/'+V.uid+'/account/emailVerified').set(true)}catch(e){}
 V.toast('success','<svg><use href=#i-gift></use></svg> Email verified!');
 setTimeout(function(){Settings.open()},700);
 }else{
 V.toast('warning','<svg><use href=#i-warn></use></svg> Abhi verify nahi hua — pehle email ke link pe click karo, phir dobara Check karo',6000);
 }
 }catch(e){V.toast('error',V.friendErr(e))}
};

/* ═══ <svg><use href=#i-attach></use></svg><svg><use href=#i-reel></use></svg> CHAT FILES VIA GOOGLE DRIVE (v3.1 — old style RESTORED) ═══
 Flow: local file select → Google Drive RESUMABLE upload ("VEXA Chat Files"
 folder) → message me file card send. Receiver direct download kholta hai.
 <svg><use href=#i-ban></use></svg> KOI SIZE LIMIT NAHI — multi-GB video bhi (chunked + resume + progress).
 <svg><use href=#i-cloud></use></svg> Drive picker: Drive me padi app-files seedha bhejo. Video/image same. ═══ */
window.VexaUI=window.VexaUI||{};
VexaUI={
 _fid:'',_pick:null,_vpick:null,
 /* Drive connected? nahi to connect popup kholo */
 connect:function(){
 if(typeof VexaVaultDrive==='undefined'){V.toast('error','Drive module load nahi hua');return false}
 if(!VexaVaultDrive.connected()){VexaVaultDrive.connect();V.toast('info','Google connect popup kholo — phir file bhejo');return false}
 return true;
 },
 _req:async function(url,opts){
 opts=opts||{};
 opts.headers=Object.assign({'Authorization':'Bearer '+VexaVaultDrive.token()},opts.headers||{});
 var r=await fetch(url,opts);
 if(r.status===401){VexaVaultDrive.clearToken();throw new Error('Drive session expire — dobara connect karo')}
 return r;
 },
 _folderId:async function(){
 if(this._fid)return this._fid;
 var q=encodeURIComponent("name='VEXA Chat Files' and mimeType='application/vnd.google-apps.folder' and trashed=false");
 var r=await this._req('https://www.googleapis.com/drive/v3/files?q='+q+'&fields=files(id)');
 var j=await r.json();
 if(j.files&&j.files.length){this._fid=j.files[0].id;return this._fid}
 var r2=await this._req('https://www.googleapis.com/drive/v3/files',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:'VEXA Chat Files',mimeType:'application/vnd.google-apps.folder'})});
 if(!r2.ok)throw new Error('Drive folder create fail');
 var j2=await r2.json();this._fid=j2.id;return this._fid;
 },
 /* <svg><use href=#i-ban></use></svg> NO SIZE LIMIT — resumable chunked upload (Drive API v3):
 8MB chunks, network fail pe auto-resume, 3 retry/chunk, live progress.
 1KB se multi-GB video tak — sab upload hoga. */
 _upCancelFlag:false,_upXhr:null,
 CHUNK:8*1024*1024,
 upCancel:function(){
 this._upCancelFlag=true;
 try{if(this._upXhr)this._upXhr.abort()}catch(e){}
 },
 _progShow:function(name){
 var w=V.g('upProg');if(!w)return;
 V.g('upName').textContent=name||'file';
 this._progSet(0);
 w.classList.remove('hidden');
 },
 _progSet:function(p){
 var f=V.g('upFill'),pc=V.g('upPct');
 if(f)f.style.width=Math.max(0,Math.min(100,p))+'%';
 if(pc)pc.textContent=Math.round(p)+'%';
 },
 _progHide:function(){var w=V.g('upProg');if(w)w.classList.add('hidden')},
 _fmtSize:function(b){
 if(!b||b<=0)return '';
 if(b>=1073741824)return (b/1073741824).toFixed(2)+' GB';
 if(b>=1048576)return (b/1048576).toFixed(1)+' MB';
 return Math.round(b/1024)+' KB';
 },
 /* session status poochho — resume kahan se karna hai (network fail ke baad) */
 _sesStatus:function(loc,total){
 var self=this;
 return new Promise(function(res){
 var xhr=new XMLHttpRequest();
 self._upXhr=xhr;
 xhr.open('PUT',loc,true);
 xhr.setRequestHeader('Content-Range','bytes */'+total);
 xhr.onload=function(){
 res({status:xhr.status,range:xhr.getResponseHeader('Range')||'',body:xhr.responseText||''});
 };
 xhr.onerror=function(){res({status:0,range:'',body:''})};
 xhr.send();
 });
 },
 /* ek chunk PUT — 308 = partial ok, 200/201 = complete + metadata */
 _upChunk:function(loc,blob,start,total){
 var self=this;
 return new Promise(function(res,rej){
 var xhr=new XMLHttpRequest();
 self._upXhr=xhr;
 xhr.open('PUT',loc,true);
 xhr.setRequestHeader('Content-Range','bytes '+start+'-'+(start+blob.size-1)+'/'+total);
 xhr.onload=function(){
 if(xhr.status===308){res({partial:true})}
 else if(xhr.status===200||xhr.status===201){
 try{res(JSON.parse(xhr.responseText))}catch(e){res({id:''})}
 }
 else{rej(new Error('Drive chunk fail (HTTP '+xhr.status+')'))}
 };
 xhr.onerror=function(){rej(new Error('network'))};
 xhr.onabort=function(){rej(new Error('cancel'))};
 xhr.send(blob);
 });
 },
 _upload:async function(file,onProg){
 var fid=await this._folderId();
 var metadata={name:file.name,parents:[fid],mimeType:file.type||'application/octet-stream'};
 var init=await this._req('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,mimeType,size',{
 method:'POST',
 headers:{
 'Content-Type':'application/json',
 'X-Upload-Content-Type':(file.type||'application/octet-stream'),
 'X-Upload-Content-Length':String(file.size)
 },
 body:JSON.stringify(metadata)
 });
 if(!init.ok)throw new Error('Drive session start fail (HTTP '+init.status+')');
 var loc=init.headers.get('Location')||init.headers.get('location')||'';
 if(!loc)throw new Error('Drive upload session nahi mila');
 var total=file.size,self=this,CH=this.CHUNK,off=0,j=null;
 /* 0-byte file — single final PUT */
 if(total===0){
 var z=await new Promise(function(res,rej){
 var xhr=new XMLHttpRequest();self._upXhr=xhr;
 xhr.open('PUT',loc,true);
 xhr.setRequestHeader('Content-Range','bytes */0');
 xhr.onload=function(){(xhr.status===200||xhr.status===201)?res(JSON.parse(xhr.responseText||'{}')):rej(new Error('Drive upload fail (HTTP '+xhr.status+')'))};
 xhr.onerror=function(){rej(new Error('network'))};
 xhr.send();
 });
 await this._share(z.id);
 return z;
 }
 /* chunk loop — fail ho to server se resume offset poochh ke aage */
 while(off<total){
 if(this._upCancelFlag)throw new Error('cancel');
 var end=Math.min(off+CH,total);
 var attempt=0,advanced=false;
 while(!advanced){
 if(this._upCancelFlag)throw new Error('cancel');
 try{
 var r=await this._upChunk(loc,file.slice(off,end),off,total);
 if(r&&r.partial){off=end}
 else{j=r;off=end}
 advanced=true;
 }catch(e){
 if(String(e.message)==='cancel')throw e;
 attempt++;
 if(attempt>3)throw e;
 await new Promise(function(rs){setTimeout(rs,700*attempt)});
 var st=await this._sesStatus(loc,total);
 if(st.status===200||st.status===201){
 try{j=JSON.parse(st.body||'{}')}catch(pe){j={id:''}}
 off=total;advanced=true;
 }else if(st.status===308&&st.range){
 var m=st.range.match(/bytes=0-(\d+)/);
 if(m){off=parseInt(m[1],10)+1;advanced=true}
 }
 /* warna same chunk dobara try */
 }
 }
 if(onProg){try{onProg((off/total)*100)}catch(pe){}}
 if(j&&j.id)break;
 }
 if(!j||!j.id)throw new Error('Upload incomplete');
 await this._share(j.id);
 return j;
 },
 _share:async function(fileId){
 try{await this._req('https://www.googleapis.com/drive/v3/files/'+fileId+'/permissions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({role:'reader',type:'anyone'})})}catch(e){}
 },
 sendFile:function(){
 if(!this.connect())return;
 if(!ChatUI.chatId)return V.toast('warning','Pehle koi chat kholo');
 if(!this._pick){
 this._pick=document.createElement('input');this._pick.type='file';this._pick.style.display='none';
 document.body.appendChild(this._pick);
 var self=this;
 this._pick.addEventListener('change',function(){self._picked(this.files[0])});
 }
 this._pick.value='';this._pick.click();
 },
 _picked:async function(f){
 if(!f)return;
 var self=this;
 /* <svg><use href=#i-ban></use></svg> KOI SIZE LIMIT NAHI — pehle Drive pe upload (resumable), phir message */
 this._upCancelFlag=false;
 this._progShow(f.name);
 try{
 var j=await self._upload(f,function(p){self._progSet(p)});
 self._progHide();
 await self._sendMeta(j);
 V.toast('success',' Drive se bhej diya ('+self._fmtSize(f.size)+')');
 }catch(e){
 self._progHide();
 if(String(e.message)==='cancel')V.toast('info',' Upload cancel ho gaya');
 else V.toast('error',e.message||'Drive upload fail');
 }
 },
 sendFromDrive:async function(){
 if(!this.connect())return;
 if(!ChatUI.chatId)return V.toast('warning','Pehle koi chat kholo');
 V.mOpen('<svg><use href=#i-cloud></use></svg> Google Drive — file chuno','<div id="gdList" class="gdlist"><div class="tc mut sm">Loading…</div></div>','');
 try{
 var q=encodeURIComponent("trashed=false and mimeType!='application/vnd.google-apps.folder'");
 var r=await this._req('https://www.googleapis.com/drive/v3/files?q='+q+'&orderBy=modifiedByMeTime desc&pageSize=25&fields=files(id,name,mimeType,size)');
 var j=await r.json();
 var h='';
 (j.files||[]).forEach(function(f){
 var nm=String(f.name).slice(0,32);
 var sz=f.size?this._fmtSize(f.size):'—';
 h+='<div class="rrow" onclick="VexaUI._pickDrive(\''+f.id+'\',\''+String(f.name).replace(/'/g,"")+'\',\''+(f.mimeType||'')+'\','+(f.size||0)+')"> <b>'+V.esc(nm)+'</b> <span class="mut sm">'+sz+'</span></div>';
 });
 if(!h)h='<div class="tc mut sm">Is Drive account pe app ki files nahi mili.<br>Pehle <svg><use href=#i-attach></use></svg> se koi file bhejo — wo yahan dikhegi.</div>';
 V.g('gdList').innerHTML=h;
 }catch(e){V.g('gdList').innerHTML='<div class="tc mut">Drive load fail: '+V.esc(e.message||'')+'</div>'}
 },
 _pickDrive:function(id,name,mime,size){
 V.mClose();
 this._sendMeta({id:id,name:name||'file',mimeType:mime||'',size:size||0});
 },
 _sendMeta:async function(j){
 var mt=j.mimeType||'';
 var type=mt.indexOf('image/')===0?'image':(mt.indexOf('video/')===0?'video':'file');
 var cid=ChatUI.chatId,peer=ChatUI.peerUid;
 if(!cid||!peer)return V.toast('warning','Chat kholo pehle');
 /* <svg><use href=#i-reel></use></svg>v4 video send: One Time View ya Permanent — choice popup */
 var once=false;
 if(type==='video'){
 var pick=await this._askOnce(j);
 if(pick==='cancel')return V.toast('info',' Video send cancel ho gaya');
 once=(pick===true);
 }
 var o={senderId:V.uid,type:type,text:'',fileName:String(j.name||'file').slice(0,180),mimeType:(mt||'application/octet-stream').slice(0,70),size:Math.max(0,parseInt(j.size,10)||0),fileId:String(j.id).slice(0,60),createdAt:firebase.database.ServerValue.TIMESTAMP,delivered:true,seen:false};
 if(once)o.once=true;
 var mid=db.ref('messages/'+cid).push().key;
 /* v7.1.0 RULES-ORDER FIX: participants PEHLE (new chat ka pehla file bhi ab chalega) */
 var part={};part[V.uid]=true;part[peer]=true;
 await db.ref('chats/'+cid).update({participants:part,lastMessage:(once?'<svg><use href=#i-eye></use></svg> ':'<svg><use href=#i-attach></use></svg> ')+String(j.name||'file').slice(0,60),lastSender:V.uid,updatedAt:firebase.database.ServerValue.TIMESTAMP});
 await db.ref('messages/'+cid+'/'+mid).set(o);
 try{db.ref('chatIdx/'+V.uid+'/chats/'+cid).set({peer:peer,updatedAt:Date.now()})}catch(e){}
 try{db.ref('chatIdx/'+peer+'/chats/'+cid).set({peer:V.uid,updatedAt:Date.now()})}catch(e){}
 db.ref('chats/'+cid+'/unread/'+peer).transaction(function(n){return (n||0)+1});
 db.ref('notifs/'+peer+'/notifications').push({type:'message',from:V.uid,fromName:me.displayName,text:'<svg><use href=#i-attach></use></svg> '+String(j.name||'file').slice(0,50),read:false,at:Date.now()});
 },
 dl:function(fileId){try{window.open('https://drive.usercontent.google.com/download?id='+fileId+'&export=download&confirm=t','_blank')}catch(e){}},
 thumb:function(fileId){return 'https://drive.google.com/thumbnail?id='+fileId+'&sz=w800'},
 stream:function(fileId){return 'https://drive.usercontent.google.com/download?id='+fileId+'&export=view&confirm=t'},
 /* <svg><use href=#i-reel></use></svg>v4 One Time View — send choice + single-play viewer */
 _askOnce:function(j){
 var self=this;
 return new Promise(function(res){
 var f='<button class="btn bp" onclick="VexaUI._oncePick(false)"> Permanent</button>'
 +'<button class="btn" style="background:linear-gradient(135deg,#7c3aed,#ec4899);color:#fff" onclick="VexaUI._oncePick(true)"><svg><use href=#i-eye></use></svg> One Time</button>'
 +'<button class="btn" onclick="VexaUI._oncePick(\'cancel\')"> Cancel</button>';
 V.mOpen('<svg><use href=#i-reel></use></svg> Video kaise bheje?','<div class="tc" style="padding:4px 2px"><b style="font-size:15px;word-break:break-all">'+V.esc(String(j.name||'video').slice(0,44))+'</b><div class="mut" style="margin-top:8px;font-size:12.5px;line-height:1.8"> <b>Permanent</b> — kabhi bhi, jitni baar chaho dekh sakte ho<br><svg><use href=#i-eye></use></svg> <b>One Time</b> — receiver sirf <b>EK baar</b> dekh payega, phir hamesha ke liye lock</div></div>',f);
 self._onceRes=res;
 });
 },
 _oncePick:function(v){
 V.mClose();
 var r=this._onceRes;this._onceRes=null;
 if(r)r(v);
 },
 playOnce:async function(mid){
 var cid=ChatUI.chatId;if(!cid)return;
 var m=(await db.ref('messages/'+cid+'/'+mid).get().catch(function(){return null}));
 var v=(m&&m.val())||{};
 if(!v.fileId)return V.toast('info','Video available nahi hai');
 var meM=(v.senderId===V.uid);
 if(!meM&&v.opened)return V.toast('info','<svg><use href=#i-eye></use></svg> Ye video pehle hi dekh liya — one time view');
 if(!meM){try{await db.ref('messages/'+cid+'/'+mid+'/opened').set(true);await db.ref('messages/'+cid+'/'+mid+'/openedAt').set(Date.now())}catch(e){}}
 V.mOpen('<svg><use href=#i-eye></use></svg> One time video','<video class="ovvid" src="'+this.stream(v.fileId)+'" controls autoplay playsinline></video><div class="mut sm tc" style="margin-top:8px">'+V.esc(v.fileName||'video')+(meM?' · tumne bheja — receiver sirf 1 baar dekh payega':' · <svg><use href=#i-lock></use></svg> ye video ab lock ho gaya — dobara nahi khulega')+'</div>');
 },
 /* <svg><use href=#i-reel></use></svg>v4.3 — permanent video: message se easy play (bada player modal + download) */
 playVideo:async function(mid){
 var cid=ChatUI.chatId;if(!cid)return;
 var m=(await db.ref('messages/'+cid+'/'+mid).get().catch(function(){return null}));
 var v=(m&&m.val())||{};
 var fid=V.safeId(v.fileId); /* <svg><use href=#i-lock></use></svg>v5 SEC-04 */
 if(!fid)return V.toast('info','Video available nahi hai');
 var meM=(v.senderId===V.uid);
 V.mOpen('<svg><use href=#i-reel></use></svg> '+V.esc(String(v.fileName||'Video').slice(0,40)),'<video class="ovvid" src="'+this.stream(fid)+'" controls autoplay playsinline preload="metadata"></video><div class="mut sm tc" style="margin-top:8px">'+(meM?'<svg><use href=#i-eye></use></svg> tumne bheja':'<svg><use href=#i-reel></use></svg> message se seedha play')+' · inline play na chale to <svg><use href=#i-download></use></svg> Download</div>','<button class="btn bp" onclick="VexaUI.dl(\''+fid+'\')"><svg><use href=#i-download></use></svg> Download</button><button class="btn" onclick="V.mClose()"><svg><use href=#i-close></use></svg> Band karo</button>');
 },
 /* <svg><use href=#i-reel></use></svg> video-first picker (old Drive-video style) */
 videoTap:function(){
 if(!this.connect())return;
 if(!ChatUI.chatId)return V.toast('warning','Pehle koi chat kholo');
 if(!this._vpick){
 this._vpick=document.createElement('input');this._vpick.type='file';this._vpick.accept='video/*';this._vpick.style.display='none';
 document.body.appendChild(this._vpick);
 var self=this;
 this._vpick.addEventListener('change',function(){self._picked(this.files[0])});
 }
 this._vpick.value='';this._vpick.click();
 }
};


/* <svg><use href=#i-lock></use></svg>v3.1 MIGRATION — legacy users/{uid} private data ko naye self-only nodes me le jao */
V.migratePrivateNodes=async function(uid){
 var pairs=[
 ['users/'+uid+'/recovery','vaultRecovery/'+uid],
 ['users/'+uid+'/securityEvents','secData/'+uid+'/securityEvents'],
 ['users/'+uid+'/security','secData/'+uid+'/security'],
 ['users/'+uid+'/devices','devData/'+uid+'/devices'],
 ['users/'+uid+'/sessions','devData/'+uid+'/sessions'],
 ['users/'+uid+'/chatLocks','chatLocks/'+uid],
 ['users/'+uid+'/helpChat','helpChats/'+uid+'/helpChat'],
 ['users/'+uid+'/notifications','notifs/'+uid+'/notifications'],
 ['users/'+uid+'/chats','chatIdx/'+uid+'/chats'],
 ['users/'+uid+'/callHistory','callIdx/'+uid+'/callHistory'],
 ['users/'+uid+'/saved','savedIdx/'+uid],
 ['users/'+uid+'/social','socialIdx/'+uid],
 ['users/'+uid+'/archived','archIdx/'+uid],
 ['users/'+uid+'/followRequests','followReq/'+uid],
 ['users/'+uid+'/localGrid','localIdx/'+uid+'/grid']
 ];
 for(var i=0;i<pairs.length;i++){
 try{
 var src=await db.ref(pairs[i][0]).get();
 if(src.exists()){
 await db.ref(pairs[i][1]).update(src.val());
 await db.ref(pairs[i][0]).remove();
 }
 }catch(e){console.warn('migrate skip',pairs[i][0],e&&e.code)}
 }
 /* email/dob → secData/{uid}/account (profile se hatao) */
 try{
 var acc=await db.ref('secData/'+uid+'/account').get();
 if(!acc.exists()){
 var prof=(await db.ref('users/'+uid).get()).val()||{};
 if(prof.email||prof.dob){
 await db.ref('secData/'+uid+'/account').set({email:prof.email||'',dob:prof.dob||'',emailVerified:false});
 await db.ref('users/'+uid+'/email').remove();
 await db.ref('users/'+uid+'/dob').remove();
 }
 }else{
 await db.ref('users/'+uid+'/email').remove();
 await db.ref('users/'+uid+'/dob').remove();
 }
 }catch(e){}
};

/* ================= APP BRIDGE (v4.4.1: APK ↔ Chrome OAuth dance) =================
 APK (VEXA-Chat app) me Google/LinkedIn OAuth aur GIS popup dono fail hote hain
 (Google WebView UA block karta hai). Ye helper teen kaam karta hai:
 1. App me: OAuth ko Chrome me bhejta hai (state=vxaapp tag ke saath) —
 APK accounts.google.com ko intercept karke Chrome kholta hai.
 2. Chrome me: consent ke baad site #access_token=..&state=vxaapp ke saath
 khulti hai → intent://oauth se AUTO app me wapas (token ke sath).
 3. App me wapas: #vxaAppTok=... ko VexaVaultDrive ko deliver karke
 Drive CONNECTED kar deta hai (chat file send + vault backup dono isi
 token se chalte hain). */
const VxaApp={
 is:function(){ return /\bVEXA-Chat\/\d/.test(navigator.userAgent)||!!window.VexaBridge },
 /* APP → CHROME: OAuth redirect URL (APK isko Chrome me khol dega) */
 driveConnect:function(cid){
 try{
 var url='https://accounts.google.com/o/oauth2/v2/auth'
 +'?client_id='+encodeURIComponent(cid)
 +'&redirect_uri='+encodeURIComponent(location.origin+location.pathname)
 +'&response_type=token'
 +'&scope='+encodeURIComponent((typeof VEXA_GOOGLE!=='undefined'&&VEXA_GOOGLE&&VEXA_GOOGLE.driveScope)||'https://www.googleapis.com/auth/drive.file')
 +'&include_granted_scopes=true'
 +'&prompt=consent select_account'
 +'&state=vxaapp';
 try{ V.toast('info','<svg><use href=#i-globe></use></svg> Google login Chrome me khulega — app me wapas auto aa jaoge',5000) }catch(e){}
 location.href=url; /* APK intercept → Chrome */
 }catch(e){ try{V.toast('error','Drive connect fail')}catch(e2){} }
 },
 /* boot me ek baar — dono sides handle */
 boot:function(){
 try{ this._chromeReturn() }catch(e){}
 try{ this._appDeliver() }catch(e){}
 },
 /* CHROME side: OAuth return (state=vxaapp) → app me auto-redirect */
 _chromeReturn:function(){
 if(this.is())return; /* app ke andar nahi chalana */
 var h=location.hash||'';
 if(h.indexOf('access_token=')===-1||h.indexOf('state=vxaapp')===-1)return;
 var m=h.match(/access_token=([^&]+)/);
 var em=h.match(/expires_in=(\d+)/);
 if(!m)return;
 var tok=m[1];
 var exp=Date.now()+((em?parseInt(em[1],10):3600)-60)*1000;
 var intentUrl='intent://oauth#Intent;scheme=vexachat;package=com.animetubepro.vexachat'
 +'S.tok='+encodeURIComponent(tok)+';S.exp='+String(exp)+';end';
 var schemeUrl='vexachat://oauth?tok='+encodeURIComponent(tok)+'&exp='+String(exp);
 try{ document.title=' Login complete — VEXA-Chat me wapas jao' }catch(e){}
 setTimeout(function(){ try{ location.replace(intentUrl) }catch(e){} },400);
 /* agar app 1.6s me nahi khula → fallback screen */
 setTimeout(function(){
 try{
 document.body.innerHTML='<div style="position:fixed;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#050208;color:#fff;font-family:system-ui;text-align:center;padding:24px;z-index:99999">'
 +'<div style="font-size:42px"></div>'
 +'<div style="font-size:20px;font-weight:800;margin:10px 0 6px">Google Drive connected!</div>'
 +'<div style="opacity:.7;font-size:14px;margin-bottom:22px">App me wapas jao — Drive apne aap connect ho jayega</div>'
 +'<a href="'+schemeUrl+'" style="background:linear-gradient(90deg,#8b5cf6,#d946ef);color:#fff;padding:14px 34px;border-radius:14px;font-weight:800;text-decoration:none;font-size:16px"> Open VEXA-Chat</a>'
 +'<div style="opacity:.4;font-size:12px;margin-top:18px">Agar app na khule — app kholke Drive connect dobara dabao</div></div>';
 }catch(e){}
 },1600);
 /* hash clean — Chrome side token store NAHI karna */
 try{ history.replaceState(null,'',location.pathname+location.search) }catch(e){}
 },
 /* APP side: vexachat:// se wapas aaya token → Drive modules deliver */
 _appDeliver:function(){
 if(!this.is())return;
 var h=location.hash||'';
 if(h.indexOf('vxaAppTok=')===-1)return;
 var m=h.match(/vxaAppTok=([^&]+)/);
 if(!m)return;
 var tok='';
 try{ tok=decodeURIComponent(m[1]) }catch(e){ tok=m[1] }
 var em=h.match(/vxaAppExp=(\d+)/);
 var exp=em?parseInt(em[1],10):0;
 var delivered=false;
 try{
 if(typeof VexaVaultDrive!=='undefined'){ VexaVaultDrive.setToken(tok,exp||undefined); delivered=true }
 }catch(e){}
 try{ history.replaceState(null,'',location.pathname+location.search) }catch(e){}
 if(delivered){
 try{ V.toast('success','<i class=dt-g></i> Google Drive connected — Chrome se wapas aa gaya!',6000) }catch(e){}
 try{ if(VexaVaultDrive._notify)VexaVaultDrive._notify() }catch(e){}
 try{ if(window.VaultUI&&VaultUI.onConnected)VaultUI.onConnected() }catch(e){}
 }
 }
};

/* ================= BOOT ================= */
ATP.ready(function(){
 try{
 if(typeof firebase==='undefined'){
 var tx0=V.g('splashTx');
 if(tx0){tx0.dataset.err='1';tx0.innerHTML='<svg><use href=#i-warn></use></svg> Internet/CDN blocked — SDK load nahi hua.';tx0.style.color='#ff6b6b'}
 return;
 }
 firebase.initializeApp(CFG.firebase);
 auth=firebase.auth();
 db=firebase.database();
 sb=supabase.createClient(CFG.supabase.url,CFG.supabase.anonKey);
 /* REEL-FIX: guild storage client — reels videos vexa-chat-guild project (project-3) me */
 try{ sgb=supabase.createClient(VEXA_STORAGE.guilds.url,VEXA_STORAGE.guilds.anonKey) }catch(e){ console.warn('guild storage init fail',e) }
 /* APP-BRIDGE v4.4.1: Chrome↔APK OAuth dance (VaultUI.boot se PEHLE —
 warna Chrome ka vxaapp token services handleOAuthReturn kha jata) */
 try{ if(typeof VxaApp!=='undefined')VxaApp.boot() }catch(e){}
 Themes.init();
 Fonts.init();
 Auth.initDobs();
 if(!navigator.onLine){var ob=V.g('offBan');if(ob)ob.classList.remove('hidden')}
 V.requireAuth(function(){try{Posts.load()}catch(e){}});
 /* VAULT FIX: Google Drive OAuth return capture — pehle VaultUI.boot()
 KAHIN call nahi ho raha tha, isliye Google consent ke baad token
 capture hi nahi hota tha aur "link ke liye kuch nahi hota" lagta tha */
 try{ if(window.VaultUI&&typeof VaultUI.boot==='function')VaultUI.boot() }catch(e){}
 setTimeout(function(){
 if(typeof Ver!=='undefined'&&Ver._locked)return;
 var s=V.g('splash');
 if(s&&!s.classList.contains('fade')){
 var authHidden=V.g('authBox').classList.contains('hidden');
 var appShown=V.g('app').classList.contains('act');
 if(!authHidden||appShown){
 V.fadeSplash();
 }else{
 V.showAuth('sLogin');
 V.g('authBox').classList.remove('hidden');
 V.fadeSplash();
 var tx=V.g('splashTx');
 tx.dataset.err='1';tx.innerHTML='<svg><use href=#i-warn></use></svg> Slow load — internet check karo';
 tx.style.color='#ff9b6b';
 }
 }
 },10000);
 }catch(e){
 var tx1=V.g('splashTx');
 if(tx1){tx1.dataset.err='1';tx1.innerHTML='<svg><use href=#i-warn></use></svg> Init error: '+e.message;tx1.style.color='#ff6b6b'}
 }
});
/* ═══ <svg><use href=#i-save></use></svg> RECOVERY FILE DOWNLOAD (.vexa — site-wide sirf .vexa, .txt BANNED) ═══ */
Rec.downloadTxt=async function(){
 try{
 var snap=await db.ref('vaultRecovery/'+V.uid).get();
 var d=snap.val()||{};
 if(!confirm('Recovery details .vexa file me download karein?\n\nFile me UID + codes honge — sambhal ke rakhna, kisi ko na dena!'))return;
 var L='================================================\n'
 +' AnimeTubePro Studio × VEXA\n'
 +' RECOVERY DETAILS — KEEP SAFE! <svg><use href=#i-key></use></svg>\n'
 +'================================================\n\n'
 +'Name : '+(me.displayName||'')+'\n'
 +'Username : @'+(me.username||'')+'\n'
 +'Email : '+(me.email||'')+'\n'
 +'Date : '+new Date().toLocaleString()+'\n\n'
 +'------------------------------------------------\n'
 +'UID (Account ID)\n'
 +'------------------------------------------------\n'
 +(V.uid||'')+'\n\n'
 +'------------------------------------------------\n'
 +'REMEMBER CODES\n'
 +'------------------------------------------------\n'
 +'Main Code : '+(d.mainCode||'—')+'\n'
 +'Secondary Code : '+(d.secondaryCode||'—')+'\n\n'
 +'------------------------------------------------\n'
 +'IMPORTANT NOTES\n'
 +'------------------------------------------------\n'
 +'* Recovery = Main Code + UID + DOB\n'
 +'* In codes se purana password/email wapas milta hai\n'
 +'* Ye file kisi ke saath SHARE mat karo!\n'
 +'* File delete karne se pehle likh lo kahin safe\n\n'
 +'Generated by VEXA App · v'+Ver.get()+'\n';
 var blob=new Blob([L],{type:'application/octet-stream'});
 var url=URL.createObjectURL(blob);
 var a=document.createElement('a');
 a.href=url;
 a.download='VEXA-Recovery-'+(me.username||'user')+'.vexa';
 document.body.appendChild(a);
 a.click();
 setTimeout(function(){
 try{document.body.removeChild(a);URL.revokeObjectURL(url)}catch(e){}
 },200);
 try{await db.ref('secData/'+V.uid+'/securityEvents').push({type:'recovery_vexa_download',device:V.dev(),at:Date.now()})}catch(e){}
 V.toast('success','<svg><use href=#i-save></use></svg> Recovery .vexa file downloaded!');
 }catch(e){
 V.toast('error','Download failed: '+(e.message||''));
 }
};

const Policies={
 lastUpdated:'October 2025',
 privacy:function(){
 return '<div class="pol-head"><div class="pol-big"><svg><use href=#i-lock></use></svg> Privacy Policy</div><div class="sm mut">Last updated: '+this.lastUpdated+' · AnimeTubePro Studio × VEXA</div></div>'
 +'<div class="pol-sec"><div class="pol-t">1. Hum Kya Data Collect Karte Hain</div>'
 +'<div class="pol-p">VEXA account banate waqt hum aapse <b>email, date of birth, display name aur username</b> lete hain. Optional profile photo bhi add kar sakte ho. Har account ko ek internal <b>UID</b> milta hai jo account recovery aur support me kaam aata hai. Password kabhi bhi plain text me store nahi hota — Firebase Auth usse securely hash karta hai.</div>'
 +'<div class="pol-p">App use karte waqt ye cheezein bhi save hoti hain: aapke <b>messages, posts, comments, likes, follow connections, call history, notifications</b> aur <b>presence</b> (online/last-seen status). Ye sab aapke account ka hissa hai aur Privacy Center se control hota hai.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">2. Location — Koi Exact GPS Nahi</div>'
 +'<div class="pol-p">Local Scan feature ke liye hum <b>approximate ~2km area</b> ka coarse location use karte hain. Exact GPS location, ghar ka address ya live tracking <b>kabhi nahi</b> hota. Distance sirf 4 levels me dikhti hai (Bilkul paas / ~500m / ~1km / ~2km) — exact meters ya direction tool ke roop me nahi.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">3. Photos, Videos aur Third-Party Services</div>'
 +'<div class="pol-p">Aapke photos 3 alag Supabase Storage projects me save hote hain: <b>profile photos</b> (vexa-media), <b>post images</b> (vexa-posts) aur <b>group photos/media</b> (vexa-chat-guild). Reels ki videos <b>vexa-chat-guild</b> (guild project) me save hoti hain — max 2.8MB per reel. Sirf JPEG/PNG/WebP, max 200KB per image allowed hai.</div>'
 +'<div class="pol-p">Video messages ke liye aap apna <b>Google Drive</b> connect kar sakte ho — wo video aapke apne Drive me save hota hai, VEXA ke server pe nahi. VEXA sirf video ka link/metadata save karta hai. Aap Drive disconnect karke ye access revoke kar sakte ho.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">4. Security aur Recovery</div>'
 +'<div class="pol-p">Recovery codes <b>hashed</b> form me store hote hain — koi bhi (staff bhi nahi) unhe padh sakta hai. Two-step verification (2FA) enable kar sakte ho, aur Settings → Security se <b>dusre devices ko remote logout</b> kar sakte ho. Recovery approval jaise sensitive steps sirf trusted server-side process se hote hain.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">5. Staff Kya Dekh Sakta Hai</div>'
 +'<div class="pol-p">Reports aur recovery requests sirf <b>Owner/Admin/Moderator</b> dekh sakte hain, wahi bhi moderation ke liye. Aapke private messages staff ko tab tak nahi dikhte jab tak aap khud report nahi karte. Account credentials (password/recovery codes) staff approval ke baad bhi plaintext me store nahi rehte.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">6. Aapke Rights</div>'
 +'<div class="pol-p">Aap Privacy Center se <b>apni profile visibility, message permission, last-seen</b> control kar sakte ho. Kisi ko block/restrict kar sakte ho. <b>Delete Account</b> se aapka Firebase data aur Supabase photos remove ho jaate hain. Email support ya in-app ticket ke through data se related sawaal pooch sakte ho.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">7. Bachche aur Data Safety</div>'
 +'<div class="pol-p">VEXA sirf <b>13 saal ya usse bade</b> users ke liye hai. Agar kisi ko 13 se kam umar ka account milta hai, to wo account ban kiya ja sakta hai. Report karna bilkul confidential hota hai — report karne wale ka naam target user ko nahi bataya jaata.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">8. Policy Updates</div>'
 +'<div class="pol-p">Ye policy time-to-time update ho sakti hai. Bade changes pe app me notice dikhaaya jaayega. Sawal ho to <b>Support page</b> se ticket banao ya email karo.</div></div>';
 },
 terms:function(){
 return '<div class="pol-head"><div class="pol-big"><svg><use href=#i-note></use></svg> Terms of Service</div><div class="sm mut">Last updated: '+this.lastUpdated+' · AnimeTubePro Studio × VEXA</div></div>'
 +'<div class="pol-sec"><div class="pol-t">1. Terms Ki Acceptance</div>'
 +'<div class="pol-p">VEXA app use karke aap in Terms of Service se agree karte ho. Account banate waqt aapne checkbox se ye accept kiya tha. Agar aap in terms se agree nahi karte, to app use mat karo. Ye terms AnimeTubePro Studio × VEXA (aage sirf "VEXA") pe apply hote hain.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">2. Account Rules</div>'
 +'<div class="pol-p">Har person sirf <b>ek account</b> bana sakta hai. Apna account kisi ke saath <b>share, sell ya transfer</b> mat karo. Username, display name ya badges se <b>khud ko staff (Owner/Admin/Mod) ya verified/VIP mat dikhao</b> — impersonation ban ka direct reason hai. Account ki security aapki zimmedari hai: strong password rakho, recovery codes safe sambhalo.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">3. Umar Ki Limit</div>'
 +'<div class="pol-p">VEXA sirf <b>13+ umar</b> ke users ke liye hai. Galat DOB dene ya fake account banane pe account permanently ban ho sakta hai.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">4. Prohibited Content aur Behaviour</div>'
 +'<div class="pol-p">Ye cheezein strictly mana hain: <b>harassment, hate speech, threats, stalking</b> · <b>spam, scams, phishing</b> · <b>illegal content</b> ya kisi bhi dhang ka unlawful activity · <b>NSFW/adult content</b> photos ya videos me · <b>hacking, reverse-engineering</b> ya app ka misuse · <b>doosron ka account hack karne ki koshish</b> · fake reports banana.</div>'
 +'<div class="pol-p">Media rules follow karo: sirf JPEG/PNG/WebP images (max 200KB). Copyright ka respect karo — doosron ka content bina permission ke apna mat banao.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">5. Moderation aur Enforcement</div>'
 +'<div class="pol-p">Staff (Owner/Admin/Moderator) rules todne wale users pe action le sakta hai. Enforcement ladder: <b>Warning → Mute/Restrict → Temporary Ban → Permanent Ban</b>. Serious violations (illegal content, hacking, threats) me seedha permanent ban ho sakta hai. Galat ban lage to <b>Support page</b> se appeal karo — har appeal review hoti hai.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">6. Aapka Content</div>'
 +'<div class="pol-p">Aapke posts, messages aur photos ka <b>ownership aapka</b> rehta hai. App use karke aap VEXA ko sirf itna permission dete ho ki wo content app ke andar display aur store kar sake (posts feed, chats, profile). Aap post delete karke ya account delete karke wo permission wapas le sakte ho.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">7. Recovery aur Account Loss</div>'
 +'<div class="pol-p">Recovery codes (Main Code + UID + DOB) aapki zimmedari hai. Inhe khone pe staff help kar sakta hai, lekin bina sahi verification account wapas milna guarantee nahi. Codes kisi ke saath share mat karo — wo aapka account access kar sakte hain.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">8. Service aur Availability</div>'
 +'<div class="pol-p">VEXA "as-is" diya jaata hai. Features badal sakte hain, kabhi ruk bhi sakte hain (maintenance/upgrades). App free hai — hum data aapko bechte nahi.</div></div>'
 +'<div class="pol-sec"><div class="pol-t">9. Terms Me Changes</div>'
 +'<div class="pol-p">VEXA in terms ko update kar sakta hai. Continue use karne ka matlab aap naye terms accept karte ho. Koi sawal ho to Support page se contact karo.</div></div>';
 },
 renderPage:function(kind){
 var el=V.g(kind==='privacy'?'privacyC':'termsC');
 if(!el)return;
 var page=kind==='privacy'?'pages/privacy.html':'pages/terms.html';
 el.innerHTML=this[kind]()
 +'<div class="pol-foot" style="display:flex;flex-direction:column;gap:9px;align-items:center"><a class="btn bp" style="text-decoration:none" href="'+page+'" target="_blank" rel="noopener"><svg><use href=#i-globe></use></svg> Full page kholo (link share karo)</a><button type="button" class="btn bg" onclick="V.go(\'support\')"><svg><use href=#i-support></use></svg> Koi sawal? Support se contact karo</button></div>';
 },
 show:function(kind){
 /* Auth screen + kahin bhi — modal me dikhaao (login zaroori nahi) */
 V.mOpen(kind==='privacy'?'<svg><use href=#i-lock></use></svg> Privacy Policy':'<svg><use href=#i-note></use></svg> Terms of Service',
 '<div class="pol-doc">'+this[kind]()+'</div>',
 '<button class="btn bp" onclick="V.mClose()">Samajh gaya</button>');
 }
};
window.Policies=Policies;

/* ═══════════════════════════════════════════════════════════
 <svg><use href=#i-police></use></svg> POLICE — Rules & Policies + Report flow (v2.2)
 - Tabs: Rules | Actions | Report
 - Report → existing `reports` node (staff-only read)
 ═══════════════════════════════════════════════════════════ */
const Police={
 tab:'rules',
 RULES:[
 {ic:'<svg><use href=#i-users></use></svg>',t:'Respect rakho',d:'Kisi ko harass, threaten, hate speech ya bullying mat karo. Doosre users ko waise treat karo jaise aap chahte ho.'},
 {ic:'<svg><use href=#i-ban></use></svg>',t:'Spam aur Scam mana',d:'Faltu spam, phishing links, fake giveaways ya paise ki scam mat karo. Links bhejte waqt verify karo.'},
 {ic:'',t:'Impersonation mana',d:'Kisi doosre user ki nakal mat karo — especially staff (Owner/Admin/Mod) ya verified/VIP users. Fake staff ban karna direct ban hai.'},
 {ic:'',t:'Illegal content mana',d:'Koi bhi illegal content, drugs, weapons, violence promotion ya unlawful activity allowed nahi hai.'},
 {ic:'',t:'NSFW mana',d:'Adult/18+ photos, videos ya links strictly prohibited hain. VEXA sab umar ke users ke liye safe jagah hai.'},
 {ic:'',t:'Umar 13+',d:'VEXA sirf 13 saal ya usse bade users ke liye hai. Galat DOB dene pe account ban ho sakta hai.'},
 {ic:'<svg><use href=#i-image></use></svg>',t:'Media rules follow karo',d:'Sirf JPEG/PNG/WebP images (max 200KB). Doosron ka content chura ke apna mat banao — copyright respect karo.'},
 {ic:'<svg><use href=#i-shield></use></svg>',t:'Ladai mat karo — report karo',d:'Koi galti ho to ladai mat karo, Police page se report karo. Fake reports khud violation hai.'},
 {ic:'<svg><use href=#i-key></use></svg>',t:'Account sharing mana',d:'Apna account, password ya recovery codes kisi ke saath share/sell/transfer mat karo. Ek person = ek account.'},
 {ic:'<svg><use href=#i-games></use></svg>',t:'Fair play',d:'Games me cheating, glitches ka exploit ya doosron ka game destroy karna mana hai.'}
 ],
 ACTIONS:[
 {ic:'1⃣',t:'Warning',d:'Pehli baar halki galti pe staff warning deta hai. Warning ke baad rules follow karo.'},
 {ic:'2⃣',t:'Mute / Restrict',d:'Continue karne pe account mute ya restrict ho sakta hai — posting/messaging limited ho jaayegi.'},
 {ic:'3⃣',t:'Temporary Ban',d:'Bade violations pe account kuch din ke liye ban hota hai.'},
 {ic:'4⃣',t:'Permanent Ban',d:'Serious violations (illegal content, hacking, threats, repeated bans) pe account hamesha ke liye ban.'},
 {ic:'',t:'Appeal',d:'Galat action lage to Support page se appeal karo. Har appeal staff review karta hai — sahi proof ke saath bhejo.'}
 ],
 load:function(){
 var w=V.g('policeC');if(!w)return;
 this.tab=this.tab||'rules';
 w.innerHTML='<div class="pol-hero"><div class="pol-hero-ic"><svg><use href=#i-police></use></svg></div><div class="pol-hero-t">VEXA Police</div><div class="sm mut">Rules follow karo — community safe rakho</div></div>'
 +'<div class="seg pol-tabs">'
 +'<div class="sgi'+(this.tab==='rules'?' sel':'')+'" role="button" tabindex="0" onclick="Police.tabSet(\'rules\')"><svg><use href=#i-copy></use></svg> Rules</div>'
 +'<div class="sgi'+(this.tab==='actions'?' sel':'')+'" role="button" tabindex="0" onclick="Police.tabSet(\'actions\')"> Enforcement</div>'
 +'<div class="sgi'+(this.tab==='report'?' sel':'')+'" role="button" tabindex="0" onclick="Police.tabSet(\'report\')"><svg><use href=#i-warn></use></svg> Report</div>'
 +'</div><div id="polBody"></div>';
 this.renderTab();
 },
 tabSet:function(t){this.tab=t;this.load()},
 renderTab:function(){
 var b=V.g('polBody');if(!b)return;
 var h='';
 if(this.tab==='rules'){
 h='<div class="stit"><svg><use href=#i-copy></use></svg> Community Rules</div>';
 for(var i=0;i<this.RULES.length;i++){
 var r=this.RULES[i];
 h+='<div class="pol-item"><div class="pol-item-ic">'+r.ic+'</div><div class="pol-item-b"><div class="pol-item-t">'+(i+1)+'. '+V.esc(r.t)+'</div><div class="pol-item-d">'+V.esc(r.d)+'</div></div></div>';
 }
 h+='<div class="snote mt8">Rules todtay ho to <svg><use href=#i-police></use></svg> Enforcement tab me dekho kya hoga.</div>';
 }else if(this.tab==='actions'){
 h='<div class="stit"> Enforcement Ladder</div>';
 for(var j=0;j<this.ACTIONS.length;j++){
 var a=this.ACTIONS[j];
 h+='<div class="pol-item"><div class="pol-item-ic">'+a.ic+'</div><div class="pol-item-b"><div class="pol-item-t">'+V.esc(a.t)+'</div><div class="pol-item-d">'+V.esc(a.d)+'</div></div></div>';
 }
 h+='<div class="snote mt8">Policies detail me padhna ho to: <a class="pol-link" onclick="Policies.show(\'terms\')">Terms of Service</a> · <a class="pol-link" onclick="Policies.show(\'privacy\')">Privacy Policy</a></div>';
 }else{
 h='<div class="stit"><svg><use href=#i-warn></use></svg> Report Karo</div>'
 +'<div class="snote mb8"><svg><use href=#i-lock></use></svg> Report confidential hoti hai — aapka naam target ko nahi dikhega.</div>'
 +'<div class="fld"><label class="flbl">Kisko report karna hai?</label><div class="seg">'
 +'<div class="sgi sel" data-rt="user" role="button" tabindex="0" onclick="Police.rtype(this)"><svg><use href=#i-user></use></svg> User</div>'
 +'<div class="sgi" data-rt="post" role="button" tabindex="0" onclick="Police.rtype(this)"><svg><use href=#i-note></use></svg> Post</div>'
 +'<div class="sgi" data-rt="group" role="button" tabindex="0" onclick="Police.rtype(this)"><svg><use href=#i-users></use></svg> Group</div>'
 +'</div></div>'
 +'<div class="fld"><label class="flbl">Target — username / UID / post link</label><input class="inp mono" id="rpTarget" placeholder="@username ya UID" autocomplete="off" spellcheck="false"></div>'
 +'<div class="fld"><label class="flbl">Reason</label><select class="selc" id="rpReason">'
 +'<option value="harassment">Harassment / Bullying</option>'
 +'<option value="hate">Hate Speech</option>'
 +'<option value="spam">Spam / Scam</option>'
 +'<option value="nsfw">NSFW Content</option>'
 +'<option value="illegal">Illegal Content</option>'
 +'<option value="impersonation">Impersonation</option>'
 +'<option value="hacking">Hacking / Exploit</option>'
 +'<option value="other">Other</option>'
 +'</select></div>'
 +'<div class="fld"><label class="flbl">Details (optional)</label><textarea class="txta" id="rpDetail" maxlength="500" placeholder="Kya hua — short me likho"></textarea></div>'
 +'<button type="button" class="btn bp bbk blg" id="rpBtn" onclick="Police.submit()"><svg><use href=#i-warn></use></svg> Submit Report</button>';
 }
 b.innerHTML=h;
 },
 _rtype:'user',
 rtype:function(el){
 var seg=el.parentNode.querySelectorAll('.sgi');
 for(var i=0;i<seg.length;i++)seg[i].classList.remove('sel');
 el.classList.add('sel');
 this._rtype=el.dataset.rt||'user';
 },
 submit:async function(){
 var target=V.g('rpTarget'),reason=V.g('rpReason'),detail=V.g('rpDetail'),btn=V.g('rpBtn');
 if(!target||!target.value.trim())return V.toast('warning','Target likho — kisko report kar rahe ho');
 if(!btn)return;
 btn.disabled=true;btn.textContent='Submitting…';
 try{
 await db.ref('reports').push({
 type:this._rtype,
 target:target.value.trim(),
 reason:reason?reason.value:'other',
 details:(detail&&detail.value.trim())||'',
 by:V.uid, byName:(me&&me.username)||'',
 status:'open', at:Date.now()
 });
 V.toast('success','<svg><use href=#i-warn></use></svg> Report submit ho gayi — staff review karega');
 this.tabSet('rules');
 }catch(e){V.toast('error','Report fail: '+(e.message||''))}
 if(btn){btn.disabled=false;btn.innerHTML='<svg><use href=#i-warn></use></svg> Submit Report'}
 }
};
window.Police=Police;

/* ═══════════════════════════════════════════════════════════
 <svg><use href=#i-support></use></svg> SUPPORT — Recovery + Email + Staff direct chat (v2.2)
 - Account Recovery → existing Recovery Center (VexaSec)
 - Email Support → config/support (staff panel se set hota hai)
 + in-app ticket → supportTickets node
 - Direct chat → staffIndex se online staff → ChatUI.openWith
 ═══════════════════════════════════════════════════════════ */
const VEXA_SUPPORT={email:''}; /* staff panel Firebase config/support me set karega — client pe hardcoded email NAHI */
const Support={
 _supCfg:null,
 load:async function(){
 var w=V.g('supportC');if(!w)return;
 w.innerHTML='<div class="spn" style="margin:20px auto"></div>';
 /* support email — Firebase config, fail-safe */
 if(this._supCfg===null){
 try{var s=await db.ref('config/support').get();this._supCfg=(s.exists()&&s.val())||{}}catch(e){this._supCfg={}}
 }
 var em=(this._supCfg&&this._supCfg.email)||VEXA_SUPPORT.email||'';
 var h='<div class="pol-hero sup-hero"><div class="pol-hero-ic"><svg><use href=#i-support></use></svg></div><div class="pol-hero-t">VEXA Support</div><div class="sm mut">Recovery · Email · Staff se direct baat</div></div>';

 /* ── 1) ACCOUNT RECOVERY ── */
 h+='<div class="sup-card"><div class="sup-card-h"><span class="sup-ic"><svg><use href=#i-key></use></svg></span><span class="sup-t">Account Recovery</span></div>'
 +'<div class="sup-d">Account kho gaya? Recovery = <b>Main Code + UID + DOB</b>. Codes safe hain to auto-login milega.</div>'
 +'<div class="sup-btns"><button type="button" class="btn bp bsm" onclick="Support.recoveryOpen()"><svg><use href=#i-key></use></svg> Recovery Center kholo</button>'
 +'<button type="button" class="btn bo bsm" onclick="Rec.downloadTxt()"><svg><use href=#i-save></use></svg> Recovery TXT</button></div></div>';

 /* ── 2) EMAIL SUPPORT ── */
 h+='<div class="sup-card"><div class="sup-card-h"><span class="sup-ic"><svg><use href=#i-mail></use></svg></span><span class="sup-t">Email Support</span></div>'
 +(em
 ?'<div class="sup-d">Email: <b class="mono" id="supEmail">'+V.esc(em)+'</b></div>'
 +'<div class="sup-btns"><button type="button" class="btn bp bsm" onclick="Support.mailto()"><svg><use href=#i-mail></use></svg> Email App kholo</button>'
 +'<button type="button" class="btn bo bsm" onclick="Support.copyEmail()"><svg><use href=#i-copy></use></svg> Copy email</button></div>'
 :'<div class="sup-d">Email address abhi staff ne set nahi kiya. Tab tak <b>in-app ticket</b> ya <b>direct chat</b> use karo.</div>')
 +'<div class="sup-btns"><button type="button" class="btn bo bsm" onclick="Support.ticketOpen()"> In-app Ticket banao</button></div></div>';

 /* ── 3) DIRECT CHAT ── */
 h+='<div class="sup-card"><div class="sup-card-h"><span class="sup-ic"><svg><use href=#i-chat></use></svg></span><span class="sup-t">Admin / Moderator se Direct Chat</span></div>'
 +'<div class="sup-d">Online staff ke saath seedha baat karo:</div>'
 +'<div id="supStaff"><div class="spn" style="margin:12px auto"></div></div></div>';

 /* ── My tickets ── */
 h+='<div class="sup-card"><div class="sup-card-h"><span class="sup-ic"></span><span class="sup-t">Mere Tickets</span></div><div id="supTickets"><div class="spn" style="margin:12px auto"></div></div></div>';

 w.innerHTML=h;
 this.loadStaff();
 this.loadTickets();
 },
 recoveryOpen:function(){
 try{
 if(window.VexaSec&&VexaSec.recoveryOpen){VexaSec.recoveryOpen();return}
 }catch(e){}
 try{V.showAuth('sRec')}catch(e){V.toast('info','Logout karke Login → Recovery se jao')}
 },
 mailto:function(){
 var em=(this._supCfg&&this._supCfg.email)||VEXA_SUPPORT.email||'';
 if(!em)return V.toast('warning','Email set nahi hai');
 window.open('mailto:'+em+'?subject='+encodeURIComponent('VEXA Support — '+(me&&me.username||'user')),'_blank');
 },
 copyEmail:function(){
 var em=(this._supCfg&&this._supCfg.email)||VEXA_SUPPORT.email||'';
 if(!em)return V.toast('warning','Email set nahi hai');
 V.copy(em,'Email copied!');
 },
 /* ── STAFF LIST (online-first) ── */
 loadStaff:function(){
 var box=V.g('supStaff');if(!box)return;
 db.ref('staffIndex').get().then(function(s){
 if(!box)return;
 if(!s.exists()){box.innerHTML='<div class="empo" style="padding:14px"><div class="ei"></div><div class="et">Abhi staff list me koi nahi — Ticket banao ya email karo</div></div>';return}
 var arr=[];s.forEach(function(c){var v=c.val()||{};if(v.role)arr.push(Object.assign({uid:c.key},v))});
 if(!arr.length){box.innerHTML='<div class="empo" style="padding:14px"><div class="ei"></div><div class="et">Staff available nahi</div></div>';return}
 /* presence check — parallel */
 Promise.all(arr.map(function(st){
 /* V.ava displayName/profilePhoto expect karta hai — staffIndex se map karo */
 st.displayName=st.name||'Staff';
 st.profilePhoto=st.photo||'';
 return db.ref('presence/'+st.uid).get().then(function(p){
 var pv=(p.exists()&&p.val())||{};
 st.online=!!pv.online;
 st.lastSeen=pv.lastSeen||0;
 return st;
 }).catch(function(){st.online=false;return st});
 })).then(function(list){
 list.sort(function(a,b){return (b.online?1:0)-(a.online?1:0)});
 var h2='';
 for(var i=0;i<list.length;i++){
 var st=list[i],role=st.role||'staff';
 var badge=role==='owner'?'<span class="badm" style="background:linear-gradient(135deg,#ffd700,#ffec8b);color:#111"><svg><use href=#i-crown></use></svg> OWNER</span>':role==='admin'?'<span class="badm"><svg><use href=#i-crown></use></svg> ADMIN</span>':'<span class="bmod"><svg><use href=#i-shield></use></svg> MOD</span>';
 var stTxt=st.online?'<i class=dt-g></i> Online — chat karo':'Seen '+(st.lastSeen?V.timeAgo(st.lastSeen):'long ago');
 h2+='<div class="urow'+(st.online?' sup-online':'')+'" onclick="Support.chatWith(\''+st.uid+'\')">'
 +V.ava(st,'md')+'<div class="uinf"><div class="unm">'+V.esc(st.name||'Staff')+' '+badge+'</div><div class="uun">'+stTxt+'</div></div>'
 +'<button class="btn bp bsm"><svg><use href=#i-chat></use></svg></button></div>';
 }
 if(box)box.innerHTML=h2;
 });
 }).catch(function(){
 if(box)box.innerHTML='<div class="empo" style="padding:14px"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">Staff list load nahi hui</div></div>';
 });
 },
 chatWith:function(uid){
 if(!uid)return;
 if(typeof ChatUI!=='undefined'&&ChatUI.openWith){ChatUI.openWith(uid);return}
 V.toast('warning','Chat abhi open nahi ho raha');
 },
 /* ── TICKETS ── */
 ticketOpen:function(){
 V.mOpen(' Support Ticket',
 '<div class="fld"><label class="flbl">Subject</label><input class="inp" id="tkSub" maxlength="80" placeholder="Kis baare me hai?"></div>'
 +'<div class="fld"><label class="flbl">Message</label><textarea class="txta" id="tkBody" maxlength="1000" placeholder="Detail me likho — screenshot ho to chat me bhej dena"></textarea></div>'
 +'<div class="snote">Ticket staff ko chala jaayega — reply yahi aur Notifications me milega.</div>',
 '<button class="btn bp" id="tkBtn" onclick="Support.ticketSubmit()">Submit</button>');
 },
 ticketSubmit:async function(){
 var sub=V.g('tkSub'),body=V.g('tkBody'),btn=V.g('tkBtn');
 if(!sub||!sub.value.trim())return V.toast('warning','Subject likho');
 if(!body||!body.value.trim())return V.toast('warning','Message likho');
 if(btn){btn.disabled=true;btn.textContent='Sending…'}
 try{
 var ref=db.ref('supportTickets').push();
 await ref.set({
 uid:V.uid, byName:(me&&me.username)||'', subject:sub.value.trim(), body:body.value.trim(),
 status:'open', at:Date.now()
 });
 /* per-user index — RTDB queries ke liye root read chahiye hota hai jo users ke paas nahi;
 isliye apne tickets users/{uid}/tickets se index karke per-ticket read karte hain (rules-safe) */
 try{await db.ref('users/'+V.uid+'/tickets/'+ref.key).set(true)}catch(e){}
 V.mClose();
 V.toast('success',' Ticket bana — staff reply karega');
 this.loadTickets();
 }catch(e){V.toast('error','Ticket fail: '+(e.message||''))}
 if(btn){btn.disabled=false;btn.textContent='Submit'}
 },
 loadTickets:function(){
 var box=V.g('supTickets');if(!box)return;
 var self=this;
 db.ref('users/'+V.uid+'/tickets').limitToLast(10).get().then(function(idx){
 if(!box)return;
 if(!idx.exists()){box.innerHTML='<div class="sm mut">Abhi koi ticket nahi.</div>';return}
 var ids=[];idx.forEach(function(c){ids.push(c.key)});
 ids.reverse();
 Promise.all(ids.map(function(tid){
 return db.ref('supportTickets/'+tid).get().then(function(s){
 return (s.exists()?Object.assign({id:tid},s.val()):null);
 }).catch(function(){return null});
 })).then(function(list){
 if(!box)return;
 list=list.filter(Boolean);
 if(!list.length){box.innerHTML='<div class="sm mut">Abhi koi ticket nahi.</div>';return}
 box.innerHTML=self._ticketsHtml(list);
 });
 }).catch(function(){if(box)box.innerHTML='<div class="sm mut">Tickets load nahi hue.</div>'});
 },
 _ticketsHtml:function(arr){
 var h='';
 for(var i=0;i<arr.length;i++){
 var t=arr[i];
 var stc=t.status==='closed'?'var(--tx3)':t.status==='answered'?'var(--ok)':'var(--wn)';
 h+='<div class="tkrow"><div class="tkh"><b>'+V.esc(t.subject||'Ticket')+'</b><span class="tkst" style="color:'+stc+'">'+V.esc((t.status||'open').toUpperCase())+'</span></div>'
 +'<div class="tkb">'+V.esc(t.body||'')+'</div>'
 +(t.reply?'<div class="tkr"><b><svg><use href=#i-shield></use></svg> Staff:</b> '+V.esc(t.reply)+'</div>':'')
 +'<div class="tkm">'+V.timeAgo(t.at)+'</div></div>';
 }
 return h;
 }
};
window.Support=Support;
window.VEXA_SUPPORT=VEXA_SUPPORT;

/* ════════════════════════════════════════════════════════════════════
 <svg><use href=#i-note></use></svg> GUIDE BOOK (v2.8.2-R5 — user request "guild book")
 Puri app ki Hinglish guide — chapter-wise. Settings → Legal & Support
 me entry. Chips se chapter switch.
 ════════════════════════════════════════════════════════════════════ */
const GuideBook={
 ch:'start',
 CH:[
 ['start','<svg><use href=#i-send></use></svg> Shuruat'],
 ['posts','<svg><use href=#i-note></use></svg> Posts'],
 ['reels','<svg><use href=#i-reel></use></svg> Reels'],
 ['songs','<svg><use href=#i-music></use></svg> Songs'],
 ['chat','<svg><use href=#i-chat></use></svg> Chat & Calls'],
 ['friends','<svg><use href=#i-users></use></svg> Friends'],
 ['backup','<svg><use href=#i-cloud></use></svg> Backup'],
 ['promo','<svg><use href=#i-send></use></svg> Promotion'],
 ['safety','<svg><use href=#i-shield></use></svg> Safety']
 ],
 P:{
 start:[
 ['Account banana','Signup → email + password + DOB → verify email. Login ke baad profile auto-ban jati hai.'],
 ['Profile setup','Settings → Profile → Edit Profile se naam, username, bio, photo change karo. Username 30 din me ek baar badal sakte ho.'],
 ['Profile style','24 Profile Themes + 4 designs (Modern/Classic/Italic/Insta) — Settings → Profile se choose karo. Sabko dikhega.'],
 ['Fonts','3 alag font slots — Main UI, Chat, Profile. Settings → Look & Fonts me.'],
 ['Quick tools','Right side FAB (floating buttons) se Search, Notifications, Music, Settings turant khul jate hain.']
 ],
 posts:[
 ['Post banana','Feed me <svg><use href=#i-edit></use></svg> (ya <svg><use href=#i-plus></use></svg>) tap karo → 1-4 photos choose karo → caption likho (hashtags #) → Post.'],
 ['Privacy','Har post pe privacy set hoti hai: <svg><use href=#i-globe></use></svg> Everyone / <svg><use href=#i-users></use></svg> Followers / <svg><use href=#i-lock></use></svg> Only me. Baad me ⋮ → Edit caption se badal sakte ho.'],
 ['Like & Comment','<svg><use href=#i-heart></use></svg> like karo, <svg><use href=#i-chat></use></svg> comments me baat karo. Comment pe bhi like hota hai. Like karne se owner ko notification jata hai.'],
 ['Save & Share','<svg><use href=#i-note></use></svg> Save — apni collection. ↗ Share — link copy/bhejo.'],
 ['Delete','Apna post ⋮ → Delete. Dusre ke post pe Report.']
 ],
 reels:[
 ['Reel banana','Feed me <svg><use href=#i-reel></use></svg> tab → <svg><use href=#i-edit></use></svg> → video choose karo (MP4/WebM, max 2.8MB, ≤90 sec) → caption → Post.'],
 ['Insta-style viewer','Reel kholo → full-screen vertical swipe (upar/neeche), double-tap <svg><use href=#i-heart></use></svg> like, mute/unmute, progress bar.'],
 ['Likes & comments','Rail se <svg><use href=#i-heart></use></svg> like, <svg><use href=#i-chat></use></svg> comments, ↗ share. Reel delete apna hi kar sakte ho.'],
 ['Kahan store hota hai','Reels videos vexa-chat-guild (project-3) Supabase bucket me — isliye upload ke liye wahan policies ON chahiye.']
 ],
 songs:[
 ['Apna music','Site ka built-in music HATA diya gaya hai. Music player me sirf AAPKE songs chalte hain.'],
 ['Song add karo','FAB → <svg><use href=#i-music></use></svg> My Music → Local → apni file choose karo → playlist me save hota hai (next load pe bhi).'],
 ['Post me song','Post banate waqt <svg><use href=#i-music></use></svg> Attach Song — Instagram jaisa: post ke saath song chip dikhega, tap karke bajao.']
 ],
 chat:[
 ['Chat kholo','Kisi ke profile pe <svg><use href=#i-chat></use></svg> Message — ya Friends list se. Realtime text chat.'],
 ['Media','Chat me photo, camera, voice note, location bhejo. Chat lock bhi hai.'],
 ['Calls','<svg><use href=#i-phone></use></svg> Voice call, <svg><use href=#i-video></use></svg> Video call — profile se ya chat header se. Missed calls ki history bhi.'],
 ['Group chat','Guild feed ke alawa group chat me members sab saath baat karte hain.']
 ],
 friends:[
 ['Follow','Profile pe Follow → request jayegi → accept hone pe followers/following.'],
 ['Requests','Profile → <svg><use href=#i-mail></use></svg> Requests — accept/reject. Accept ALL bhi hai.'],
 ['Block/Restrict','Profile ⋮ → Block (kuch nahi dekh payega) ya Restrict. Settings → Privacy me lists manage karo.'],
 ['Profile grid','Profile pe <svg><use href=#i-feed></use></svg> Posts aur <svg><use href=#i-reel></use></svg> Reels tabs — har cell pe <svg><use href=#i-heart></use></svg>/<svg><use href=#i-chat></use></svg> counts, tap karke kholo.']
 ],
 backup:[
 ['Drive connect','Settings → Backup & Drive → Connect Google Drive (ek baar) — green <i class=dt-g></i> status hamesha dikhega.'],
 ['Vault','Recovery Vault banao → backups Drive ke "VEXA Backups" folder me .vexa files ke roop me.'],
 ['.vexa file','Download Recovery File — UID + codes ek encrypted file me. Khoyi to Vault Secret (8-block code) se wapas.'],
 ['Storage check','Settings → Backup & Drive → Storage Check — teeno Supabase buckets live test.']
 ],
 promo:[
 ['Paid promotion kya hai','Ads hata diye gaye hain. Ab growth ke liye apne post/reel ko PROMOTE karwao — sirf admin/owner ke through.'],
 ['Request kaise','Apne post/reel pe ⋮ (ya reel viewer) → <svg><use href=#i-send></use></svg> Paid Promotion → plan choose (Basic/Standard/Premium) → request bhejo.'],
 ['Payment','UPI details request ke baad dikhti hain. Payment ke baad admin/owner approve karega → post pe <svg><use href=#i-send></use></svg> Promoted badge aur feed me zyada reach.'],
 ['Approve kaun karega','Sirf Owner/Admin. Settings → App & Info → Promotion Requests (staff-only).']
 ],
 safety:[
 ['Report','Post/comment/user pe Report — staff review karta hai. Warning → Mute → Ban ladder hai.'],
 ['Impersonation mat karo','Fake staff/VIP ban = permanent ban.'],
 ['Recovery codes','Kisi ko mat do. Codes = account ka key. Staff kabhi codes NAHI mangega.'],
 ['Privacy','Settings → Privacy Center — profile lock, online status, who-can-message.']
 ]
 },
 open:function(ch){
 this.ch=ch||'start';
 this.draw();
 },
 /* v4.5: standalone PDF guide (app ke saath deploy hoti hai — vexa-user-guide.pdf) */
 pdf:function(){
 try{window.open('vexa-user-guide.pdf','_blank','noopener')}catch(e){}
 },
 tab:function(k){
 this.ch=k;
 var pc=document.getElementById('gbChips');
 if(!pc)return this.open(k);
 this.draw();
 },
 draw:function(){
 var chips='';
 for(var i=0;i<this.CH.length;i++)chips+='<button type="button" class="gbchip'+(this.CH[i][0]===this.ch?' sel':'')+'" onclick="GuideBook.tab(\''+this.CH[i][0]+'\')">'+this.CH[i][1]+'</button>';
 var ps=this.P[this.ch]||[];
 var body='';
 for(var j=0;j<ps.length;j++)body+='<div class="gbrow"><div class="gbt">'+V.esc(ps[j][0])+'</div><div class="gbx">'+V.esc(ps[j][1])+'</div></div>';
 var titles={start:'<svg><use href=#i-send></use></svg> Shuruat — Pehla Kadam',posts:'<svg><use href=#i-note></use></svg> Posts ki Guide',reels:'<svg><use href=#i-reel></use></svg> Reels ki Guide',songs:'<svg><use href=#i-music></use></svg> Music & Songs',chat:'<svg><use href=#i-chat></use></svg> Chat & Calls',friends:'<svg><use href=#i-users></use></svg> Friends & Privacy',backup:'<svg><use href=#i-cloud></use></svg> Backup & Drive',promo:'<svg><use href=#i-send></use></svg> Paid Promotion',safety:'<svg><use href=#i-shield></use></svg> Safety & Rules'};
 V.mOpen('<svg><use href=#i-note></use></svg> VEXA Guide Book',
 '<div class="gbchips" id="gbChips">'+chips+'</div>'
 +'<div class="gbtitle">'+(titles[this.ch]||'')+'</div>'
 +'<div class="gblist">'+body+'</div>'
 +'<div class="snote mt8">Koi cheez samajh na aaye to <svg><use href=#i-support></use></svg> Support se staff se baat karo!</div>');
 }
};
window.GuideBook=GuideBook;

/* ════════════════════════════════════════════════════════════════════
 <svg><use href=#i-send></use></svg> PAID PROMOTION (v2.8.2-R5 — user request: "ads ko pura hato eske
 badle user admin or owner se paid promotion kara sakta hai")
 - User: apne post/reel pe <svg><use href=#i-send></use></svg> Paid Promotion → plan → request submit
 - RTDB: promotionRequests/<id> {type,targetId,userId,plan,price,days,status}
 - Staff (owner/admin/mod): Settings → App & Info → Promotion Review
 - Approve → posts/<pid>/promoted:true + promotedUntil → <svg><use href=#i-send></use></svg> badge + reach
 - Plans/UPI: config/promotion node (owner set karega)
 ════════════════════════════════════════════════════════════════════ */
const Promo={
 DEF:{enabled:true,basic:'99',std:'249',pro:'499',days3:3,days7:7,days15:15,upi:'',note:'Payment UPI karne ke baad request bhejo — admin/owner approve karega (24h me).'},
 _cfg:null,
 cfg:async function(){
 if(this._cfg)return this._cfg;
 try{
 var s=await db.ref('config/promotion').get();
 if(s&&s.exists())this._cfg=Object.assign({},this.DEF,s.val()||{});
 else this._cfg=Object.assign({},this.DEF);
 }catch(e){this._cfg=Object.assign({},this.DEF)}
 return this._cfg;
 },
 offer:async function(type,targetId){
 if(!V.uid)return V.toast('warning','Pehle login karo');
 var c=await this.cfg();
 var upiLine=c.upi?'<div class="snote" style="color:var(--ac)"><svg><use href=#i-wallet></use></svg> UPI: <b>'+V.esc(c.upi)+'</b> — payment ke baad hi request approve hogi</div>':'<div class="snote"><svg><use href=#i-wallet></use></svg> UPI abhi set nahi hui — request bhejne ke baad staff se payment detail lo.</div>';
 var h='<div class="snote mb8"><svg><use href=#i-send></use></svg> Apni reach badhao — promote karwao! Badge <svg><use href=#i-send></use></svg> + feed me zyada log tak.</div>'+upiLine
 +'<div class="promplans">'
 +'<div class="prompl sel" data-p="basic" onclick="Promo._pick(this)"><div class="ppn"><svg><use href=#i-star></use></svg> Basic — '+c.days3+' din</div><div class="ppp">₹'+V.esc(c.basic)+'</div><div class="ppd">Feed badge <svg><use href=#i-send></use></svg></div></div>'
 +'<div class="prompl" data-p="std" onclick="Promo._pick(this)"><div class="ppn"><svg><use href=#i-star></use></svg> Standard — '+c.days7+' din</div><div class="ppp">₹'+V.esc(c.std)+'</div><div class="ppd">Badge + notifications me highlight</div></div>'
 +'<div class="prompl" data-p="pro" onclick="Promo._pick(this)"><div class="ppn"> Premium — '+c.days15+' din</div><div class="ppp">₹'+V.esc(c.pro)+'</div><div class="ppd">Badge + top reach boost</div></div>'
 +'</div>'
 +'<div class="fld"><textarea class="txta" id="promoNote" placeholder="Note (optional) — payment ref, kya promote karna hai..." maxlength="200"></textarea></div>'
 +'<div class="snote">'+V.esc(c.note||'')+'</div>';
 this._type=type;this._target=targetId;
 V.mOpen('<svg><use href=#i-send></use></svg> Paid Promotion',h,'<button class="btn bg bbk" onclick="V.mClose()">Cancel</button><button class="btn bp" onclick="Promo.submit()"><svg><use href=#i-send></use></svg> Request Bhejo</button>');
 },
 _pick:function(el){
 var ls=document.querySelectorAll('.prompl');
 for(var i=0;i<ls.length;i++)ls[i].classList.remove('sel');
 if(el)el.classList.add('sel');
 },
 submit:async function(){
 var sel=document.querySelector('.prompl.sel');
 var plan=(sel&&sel.dataset.p)||'basic';
 var c=await this.cfg();
 var price=plan==='std'?c.std:(plan==='pro'?c.pro:c.basic);
 var days=plan==='std'?c.days7:(plan==='pro'?c.days15:c.days3);
 try{
 await db.ref('promotionRequests').push({
 type:this._type||'post',targetId:this._target||'',
 userId:V.uid,userName:(me&&me.displayName)||'User',username:(me&&me.username)||'',
 plan:plan,price:price,days:days,
 note:(V.g('promoNote')&&V.g('promoNote').value.trim().slice(0,200))||'',
 status:'pending',createdAt:Date.now()
 });
 V.mClose();
 V.toast('success','<svg><use href=#i-send></use></svg> Promotion request bhej di gayi! Admin/owner approve karega — notification me update milega');
 }catch(e){V.toast('error','Request fail: '+(e.message||e))}
 },
 isStaff:function(){
 try{return !!(me&&['owner','admin','moderator'].indexOf(me.role||'user')>-1)}catch(e){return false}
 },
 requests:async function(){
 if(!this.isStaff())return V.toast('error','Sirf Owner/Admin/Moderator');
 V.mOpen('<svg><use href=#i-send></use></svg> Promotion Requests','<div id="promoL"><div class="spn" style="margin:18px auto"></div></div>');
 var box=V.g('promoL');if(!box)return;
 try{
 var s=await db.ref('promotionRequests').limitToLast(60).get();
 if(!s.exists()){box.innerHTML='<div class="empo"><div class="ei"></div><div class="et">Koi request nahi</div></div>';return}
 var arr=[];
 s.forEach(function(x){arr.push({id:x.key,val:x.val()})});
 arr.sort(function(a,b){return (b.val.createdAt||0)-(a.val.createdAt||0)});
 var h='';
 for(var i=0;i<arr.length;i++){
 var r=arr[i].val,id=arr[i].id;
 var st=r.status||'pending';
 var stc={pending:'<svg><use href=#i-clock></use></svg>',approved:'',rejected:'<svg><use href=#i-close></use></svg>'}[st]||'<svg><use href=#i-clock></use></svg>';
 h+='<div class="promrow"><div class="prmain">'
 +'<div class="prt">'+stc+' '+V.esc(r.userName||'User')+' — '+(r.type==='reel'?'<svg><use href=#i-reel></use></svg> Reel':'<svg><use href=#i-note></use></svg> Post')+' · ₹'+V.esc(r.price)+' · '+V.esc(r.days)+'d</div>'
 +'<div class="prs sm mut">'+V.esc(r.plan)+' plan · '+(r.note?('<svg><use href=#i-note></use></svg> '+V.esc(r.note)+' · '):'')+V.timeAgo(r.createdAt)+'</div>'
 +(st==='pending'?'<div class="practs"><button class="btn bp bsm" onclick="Promo.act(\''+id+'\',\'approved\')"> Approve</button><button class="btn bds2 bsm" onclick="Promo.act(\''+id+'\',\'rejected\')"><svg><use href=#i-close></use></svg> Reject</button></div>':'')
 +'</div></div>';
 }
 box.innerHTML=h;
 }catch(e){box.innerHTML='<div class="empo"><div class="ei"><svg><use href=#i-warn></use></svg></div><div class="et">⚠️ Load failed</div></div>'}
 },
 act:async function(id,status){
 try{
 var s=await db.ref('promotionRequests/'+id).get();
 if(!s.exists())return V.toast('error','Request nahi mili');
 var r=s.val();
 if((r.status||'pending')!=='pending')return V.toast('warning','Ye request already '+r.status+' hai');
 await db.ref('promotionRequests/'+id).update({status:status,reviewedBy:V.uid,reviewedAt:Date.now()});
 if(status==='approved'&&r.targetId){
 var until=Date.now()+(parseInt(r.days,10)||3)*86400000;
 var path=(r.type==='reel')?'reels/'+r.targetId:'posts/'+r.targetId;
 await db.ref(path).update({promoted:true,promotedUntil:until});
 }
 try{await db.ref('notifs/'+r.userId+'/notifications').push({type:'promo_'+status,from:V.uid,fromName:'VEXA Staff',promoId:id,plan:r.plan,status:status,read:false,at:Date.now()})}catch(e){}
 V.toast('success',status==='approved'?'<svg><use href=#i-send></use></svg> Promoted ON — badge laga diya':'<svg><use href=#i-close></use></svg> Request reject ho gayi');
 this.requests();
 }catch(e){V.toast('error','Action fail: '+(e.message||e))}
 },
 setPlans:async function(){
 if(!this.isStaff())return V.toast('error','Sirf Owner/Admin/Moderator');
 var c=await this.cfg();
 V.mOpen('<svg><use href=#i-wallet></use></svg> Promotion Plans & UPI',
 '<div class="fld"><label class="lbl">Basic price (₹, '+(c.days3||3)+' din)</label><input class="inp" id="plB" value="'+V.esc(c.basic)+'"></div>'
 +'<div class="fld"><label class="lbl">Standard price (₹, '+(c.days7||7)+' din)</label><input class="inp" id="plS" value="'+V.esc(c.std)+'"></div>'
 +'<div class="fld"><label class="lbl">Premium price (₹, '+(c.days15||15)+' din)</label><input class="inp" id="plP" value="'+V.esc(c.pro)+'"></div>'
 +'<div class="fld"><label class="lbl">UPI ID (users ko dikhega)</label><input class="inp" id="plU" value="'+V.esc(c.upi||'')+'" placeholder="yourname@upi"></div>'
 +'<div class="fld"><label class="lbl">Note (users ko dikhega)</label><input class="inp" id="plN" value="'+V.esc(c.note||'')+'" maxlength="150"></div>',
 '<button class="btn bg bbk" onclick="V.mClose()">Cancel</button><button class="btn bp" onclick="Promo.savePlans()">Save</button>');
 },
 savePlans:async function(){
 try{
 await db.ref('config/promotion').set({
 enabled:true,
 basic:(V.g('plB').value.trim()||'99'),std:(V.g('plS').value.trim()||'249'),pro:(V.g('plP').value.trim()||'499'),
 days3:3,days7:7,days15:15,
 upi:V.g('plU').value.trim(),note:V.g('plN').value.trim()
 });
 this._cfg=null;
 V.mClose();V.toast('success','<svg><use href=#i-wallet></use></svg> Plans saved — ab users ko ye dikhenge');
 }catch(e){V.toast('error','Save fail: '+(e.message||e))}
 }
};
window.Promo=Promo;

/* ═══════════════════════════════════════════════════════════
 <svg><use href=#i-support></use></svg> HELP SHIM (v2.4 — bug fix)
 Auth screen ka Help Center pehle se `Help.report()` call
 karta tha lekin Help module exist hi nahi karta tha — sab
 buttons broken the (ReferenceError). Ab ye shim login se
 pehle wali help requests handle karta hai:
 - helpRequests node me public write (rules me add kiya)
 - staff panel → Recovery tab me list hoti hai (resolve ke saath)
 Logged-in users ke liye Support page ka ticket system hai.
 ═══════════════════════════════════════════════════════════ */
window.Help={
 report:function(type){
 var t={lost_account:'<svg><use href=#i-monitor></use></svg> Account Lost',lost_device:'<svg><use href=#i-lock></use></svg> Device Lost (6-hour rule)',hacked:'<svg><use href=#i-warn></use></svg> Account Hacked',other:'<svg><use href=#i-chat></use></svg> Other Issue'}[type]||'<svg><use href=#i-chat></use></svg> Help';
 V.mOpen('<svg><use href=#i-support></use></svg> '+t,
 '<div class="snote mb8">Ye report <b>staff ko</b> jayegi. Login ke baad staff ka reply <b>Notifications</b> aur <b>Support page</b> me milega.</div>'
 +'<div class="fld"><label class="flbl">Aapka Username</label><input class="inp" id="hpU" maxlength="20" placeholder="your_username" autocomplete="off" autocapitalize="none" spellcheck="false"></div>'
 +'<div class="fld"><label class="flbl">Extra details (optional)</label><textarea class="txta" id="hpD" maxlength="300" placeholder="Kya hua, kab hua…"></textarea></div>',
 '<button class="btn bp" id="hpBtn" onclick="Help.send(\''+type+'\')">Send Report →</button>');
 },
 send:async function(type){
 var u=V.g('hpU'),d=V.g('hpD'),b=V.g('hpBtn');
 if(!u||!u.value.trim())return V.toast('warning','Username likho — staff aise verify karega');
 if(b){b.disabled=true;b.textContent='Sending…'}
 try{
 await db.ref('helpRequests').push({
 type:type,
 username:u.value.trim().toLowerCase().slice(0,20),
 detail:(d&&d.value.trim().slice(0,300))||'',
 status:'open',
 at:Date.now()
 });
 V.mClose();
 V.mOpen(' Report Sent','<div class="tc"><p style="font-weight:700">Report staff ko chali gayi!</p><p class="mt8 sm mut">Staff jald review karega. Login karne ke baad Support page se follow-up kar sakte ho.</p></div>','<button class="btn bp" onclick="V.mClose();V.showAuth(\'sLogin\')">OK</button>');
 }catch(e){
 if(b){b.disabled=false;b.textContent='Send Report →'}
 V.toast('error','Report fail: '+(e.message||'network issue'));
 }
 }
};

/* v5.8.2 BOOT FAILSAFE arm — dono pages (index+chat) isi script se guard hain */
try{V._bootWatchdog()}catch(e){}

/* ═══ v5.9.0 MERGE: #chatV ko #sc-chat ke andar — Instagram 3-column layout dono pages pe (idempotent) ═══ */
try{var _mcv=document.getElementById('chatV'),_mcs=document.getElementById('sc-chat');
if(_mcv&&_mcs&&_mcv.parentElement!==_mcs)_mcs.appendChild(_mcv)}catch(e){}

/* ════════════════════════════════════════════════════════════════════
 v6.4.0 GROUP CHAT UI — create / info / add / remove / leave
 (thread open/send ChatUI.openGroup + ChatUI.pushToG karte hain)
 Guide Book promised "Group chat" — ab sach me kaam karega.
 ════════════════════════════════════════════════════════════════════ */
const Group={
 createModal:function(){
 var h='<div class="fld"><label class="flbl">Group ka naam</label><input class="inp" id="gName" maxlength="40" placeholder="jaise: Squad 2050"></div>'
 +'<div class="fld"><label class="flbl">Members ke usernames (comma se — optional)</label><input class="inp" id="gMems" placeholder="raja, piyush, amit" autocomplete="off" autocapitalize="none"></div>'
 +'<div class="snote"><svg><use href=#i-users></use></svg> Members baad me bhi add kar sakte ho — group open karke header pe tap karo.</div>';
 V.mOpen('<svg><use href=#i-users></use></svg> New Group',h,'<button class="btn bbk" onclick="V.mClose()">Cancel</button><button class="btn bp" onclick="Group.create()"><svg><use href=#i-plus></use></svg> Create</button>');
 setTimeout(function(){var el=V.g('gName');if(el)el.focus()},80);
 },
 create:async function(){
 var nameEl=V.g('gName');
 var name=(nameEl&&nameEl.value.trim())||'';
 if(!name)return V.toast('warning','Group ka naam likho');
 var memIn=(V.g('gMems')&&V.g('gMems').value.trim())||'';
 var members={};members[V.uid]=true;
 var miss=[];
 if(memIn){
 var parts=memIn.split(/[,\s]+/);
 for(var i=0;i<parts.length;i++){
 var u=parts[i].replace(/^@/,'').toLowerCase();
 if(!u)continue;
 try{
 var s=await db.ref('usernames/'+u).get();
 if(s&&s.exists())members[s.val()]=true;else miss.push(u);
 }catch(e){miss.push(u)}
 }
 if(miss.length)V.toast('warning','Ye usernames nahi mile: '+miss.join(', '),4200);
 }
 var gid=db.ref('groups').push().key;
 var now=firebase.database.ServerValue.TIMESTAMP;
 try{
 await db.ref('groups/'+gid).set({name:name.slice(0,40),owner:V.uid,ownerName:(me&&me.displayName)||'User',members:members,createdAt:now,updatedAt:now,lastMessage:'Group created',lastSender:V.uid});
 await db.ref('chats/'+gid).set({group:true,name:name.slice(0,40),participants:members,lastMessage:'Group created',lastSender:V.uid,updatedAt:now});
 for(var k in members){try{db.ref('chatIdx/'+k+'/chats/'+gid).set({group:true,updatedAt:Date.now()})}catch(e){}}
 }catch(e){return V.toast('error','Group create fail: '+(e.message||e))}
 V.mClose();
 V.toast('success','<svg><use href=#i-users></use></svg> Group ban gaya — chat list me dikh raha hai');
 ChatUI.tab('all');
 },
 info:async function(){
 var gid=ChatUI.gid;
 if(!gid)return V.toast('warning','Pehle koi group kholo');
 V.mOpen('<svg><use href=#i-users></use></svg> Group Info','<div class="spn" style="margin:18px auto"></div>');
 var g=await db.ref('groups/'+gid).get().catch(function(){return null});
 if(!g||!g.exists()){V.mClose();return V.toast('error','Group nahi mila')}
 var gv=g.val()||{};
 var ids=Object.keys(gv.members||{});
 var users=await Promise.all(ids.map(function(u){return V.pubUser(u).catch(function(){return null})}));
 var h='<div class="ghead"><div class="gava">'+V.esc((gv.name||'G').charAt(0).toUpperCase())+'</div><div class="ghi"><div class="gname">'+V.esc(gv.name||'Group')+'</div><div class="gsub">'+ids.length+' members</div></div></div>';
 for(var i=0;i<ids.length;i++){
 var u=users[i]||{displayName:'User'};
 h+='<div class="grow">'+V.ava(u,'md')
 +'<div class="gri"><div class="grn">'+V.nameB(u)+(ids[i]===gv.owner?' <span class="own">👑 Owner</span>':'')+(ids[i]===V.uid?' (you)':'')+'</div></div>'
 +(gv.owner===V.uid&&ids[i]!==V.uid?'<button class="gbtn" onclick="Group.remove(\''+ids[i]+'\')">Remove</button>':'')
 +'</div>';
 }
 if(gv.owner===V.uid){
 h+='<div class="fld mt8"><label class="flbl">Member add karo (username)</label><div style="display:flex;gap:8px"><input class="inp" id="gAddU" placeholder="username" autocomplete="off" autocapitalize="none"><button class="btn bp" onclick="Group.add()">Add</button></div></div>';
 }
 h+='<button class="btn bdanger mt8" style="width:100%" onclick="Group.leave()">Leave Group</button>';
 V.mOpen('<svg><use href=#i-users></use></svg> Group Info',h);
 },
 add:async function(){
 var gid=ChatUI.gid;
 var el=V.g('gAddU');
 var u=(el&&el.value.trim().replace(/^@/,'').toLowerCase())||'';
 if(!u||!gid)return V.toast('warning','Username likho');
 try{
 var s=await db.ref('usernames/'+u).get();
 if(!s||!s.exists())return V.toast('error','Username nahi mila: '+u);
 var uid=s.val();
 var gs=(await db.ref('groups/'+gid+'/members').get()).val()||{};
 if(gs[uid])return V.toast('info','Ye member pehle se hai');
 await db.ref('groups/'+gid+'/members/'+uid).set(true);
 try{db.ref('chatIdx/'+uid+'/chats/'+gid).set({group:true,updatedAt:Date.now()})}catch(e){}
 V.mClose();
 V.toast('success','<svg><use href=#i-plus></use></svg> Member add ho gaya');
 this.info();
 }catch(e){V.toast('error','Add fail: '+(e.message||e))}
 },
 remove:async function(uid){
 var gid=ChatUI.gid;
 if(!gid||!uid)return;
 try{
 await db.ref('groups/'+gid+'/members/'+uid).set(null);
 try{db.ref('chatIdx/'+uid+'/chats/'+gid).set(null)}catch(e){}
 V.mClose();
 V.toast('success','Member remove ho gaya');
 this.info();
 }catch(e){V.toast('error','Remove fail: '+(e.message||e))}
 },
 leave:async function(){
 var gid=ChatUI.gid;
 if(!gid)return;
 try{
 await db.ref('groups/'+gid+'/members/'+V.uid).set(null);
 try{db.ref('chatIdx/'+V.uid+'/chats/'+gid).set(null)}catch(e){}
 V.mClose();
 ChatUI.close();
 ChatUI.tab('all');
 V.toast('info','Group chhod diya');
 }catch(e){V.toast('error','Leave fail: '+(e.message||e))}
 }
};
window.Group=Group;



/* ═══ v7.3.0 — DARK/LIGHT THEME + FORGOT-PASSWORD-IN-APP (user request) ═══
Theme: topbar button (sun/moon) → html[data-theme] toggle, localStorage persist,
boot se pehle head me inline script apply karta hai (flash nahi). */
V.themeSet=function(t,quiet){
 try{
  if(t!=='light'&&t!=='dark')t='dark';
  document.documentElement.setAttribute('data-theme',t);
  try{localStorage.setItem('vexa-theme',t)}catch(e){}
  var mt=document.querySelector('meta[name="theme-color"]');
  if(mt)mt.setAttribute('content',t==='light'?'#eef1f7':'#070811');
  var mc=document.querySelector('meta[name="color-scheme"]');
  if(mc)mc.setAttribute('content',t);
  var u=document.getElementById('themeIco');
  if(u)u.setAttribute('href',t==='light'?'#i-moon':'#i-sun');
  if(!quiet)V.toast('info',t==='light'?'<svg><use href=#i-sun></use></svg> Light theme ON':'<svg><use href=#i-moon></use></svg> Dark theme ON',2000);
 }catch(e){console.warn('themeSet',e)}
};
V.themeToggle=function(){
 var cur=document.documentElement.getAttribute('data-theme')==='light'?'light':'dark';
 V.themeSet(cur==='light'?'dark':'light');
};
V.themeInit=function(){
 var t='dark';
 try{t=localStorage.getItem('vexa-theme')||((window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches)?'light':'dark')}catch(e){}
 V.themeSet(t,true);
};
V.themeInit();

/* ── FORGOT PASSWORD (ab index.html ke andar hi — forgot.html hata diya) ── */
V.fpOpen=function(){
 var o=V.g('fpO');if(!o)return;
 o.classList.remove('hidden');
 var s1=V.g('fp1'),s2=V.g('fp2'),er=V.g('fpErr'),em=V.g('fpEmail');
 if(s1)s1.style.display='';if(s2)s2.style.display='none';
 if(er)er.textContent='';
 if(em){em.value='';setTimeout(function(){try{em.focus()}catch(e){}},120)}
};
V.fpClose=function(){
 var o=V.g('fpO');if(o)o.classList.add('hidden');
 if(location.hash.indexOf('forgotpassword')>-1){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
};
V.fpSend=function(){
 var er=V.g('fpErr'),b=V.g('fpBtn'),em=V.g('fpEmail');
 var email=(em&&em.value||'').trim();
 if(er)er.textContent='';
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){if(er)er.textContent='Sahi email daalo';return}
 if(typeof firebase==='undefined'||!firebase.auth()){if(er)er.textContent='Auth load nahi hua — dobara try karo';return}
 if(b){b.disabled=true;b.textContent='Bhej rahe hain…'}
 firebase.auth().sendPasswordResetEmail(email).then(function(){
  var s1=V.g('fp1'),s2=V.g('fp2'),sh=V.g('fpEmailShow');
  if(s1)s1.style.display='none';
  if(s2)s2.style.display='';
  if(sh)sh.textContent=email;
  V.toast('success','Reset link bhej diya — inbox check karo');
 }).catch(function(e){
  var m=(e&&e.code)||'';
  if(m.indexOf('user-not-found')>-1){if(er)er.textContent='Ye email kisi account se linked nahi';var s1=V.g('fp1'),s2=V.g('fp2'),sh=V.g('fpEmailShow');if(s1)s1.style.display='none';if(s2)s2.style.display='';if(sh)sh.textContent=email;}
  else if(m.indexOf('too-many-requests')>-1){if(er)er.textContent='Bahut baar try kiya — 1 minute baad try karo'}
  else{if(er)er.textContent='Reset fail'+((e&&e.message)?(' — '+e.message):'')}
 }).finally(function(){
  if(b){b.disabled=false;b.textContent='Reset Link Bhejo'}
 });
};
/* boot: #forgotpassword / ?screen=forgotpassword par overlay khul jaye */
(function(){
 var h=(location.hash||'')+' '+(location.search||'');
 if(h.indexOf('forgotpassword')>-1){
  var go=function(){ if(typeof V!=='undefined'&&V.fpOpen)setTimeout(V.fpOpen,600) };
  go();
 }
})();
