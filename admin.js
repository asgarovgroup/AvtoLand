/* AvtoLand.az — Admin panel */
var AD={logged:false,tab:null,form:null,shown:{},confirm:null,created:null,err:'',flash:null};
try{AD.logged=sessionStorage.getItem('al_admin')==='1'}catch(e){}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function clean(s){return String(s||'').replace(/[<>"'`]/g,'').trim()}
function sha(s){return crypto.subtle.digest('SHA-256',new TextEncoder().encode('avtoland:'+s)).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return ('0'+x.toString(16)).slice(-2)}).join('')})}
function admHash(){try{return localStorage.getItem('al_admin_hash')}catch(e){return null}}
function admLogin(f){var p=f.elements.p.value,p2=f.elements.p2?f.elements.p2.value:null,h=admHash();
 if(!h){if(p.length<6){AD.err='Şifrə ən azı 6 simvoldan ibarət olmalıdır.';renderAdmin();return false}
  if(p!==p2){AD.err='Şifrələr eyni deyil.';renderAdmin();return false}
  sha(p).then(function(x){try{localStorage.setItem('al_admin_hash',x)}catch(e){}admIn()});return false}
 sha(p).then(function(x){if(x===h)admIn();else{AD.err='Şifrə yanlışdır.';renderAdmin()}});return false}
function admIn(){AD.logged=true;AD.err='';try{sessionStorage.setItem('al_admin','1')}catch(e){}renderAdmin()}
function admOut(){AD.logged=false;try{sessionStorage.removeItem('al_admin')}catch(e){}location.hash='#/kabinet'}
function coById(id){return DB.companies.filter(function(c){return c.id===id})[0]}
function carsOf(id){return DB.cars.filter(function(c){return c.co===id}).length}
function credText(c){return 'Hörmətli '+c.name+'. AvtoLand.az kabinetinə giriş məlumatlarınız:\nŞirkət kodu: '+c.code+'\nŞifrə: '+c.pass+'\nGiriş: '+location.origin+location.pathname+'#/kabinet'}
function credWa(c){return 'https://wa.me/'+String(c.wa||c.phone||'').replace(/\D/g,'')+'?text='+encodeURIComponent(credText(c))}
function admCopy(id){var c=coById(id);var done=function(){AD.flash=id;renderAdmin();setTimeout(function(){AD.flash=null;renderAdmin()},1500)};
 if(navigator.clipboard)navigator.clipboard.writeText(credText(c)).then(done,done);else done()}
function admToggle(id){var c=coById(id);c.active=!c.active;if(!c.active){var i=S.companies.indexOf(id);if(i>=0)S.companies.splice(i,1)}saveDB();renderAdmin()}
function admDel(id){if(AD.confirm!==id){AD.confirm=id;renderAdmin();return}
 DB.companies=DB.companies.filter(function(c){return c.id!==id});var i=S.companies.indexOf(id);if(i>=0)S.companies.splice(i,1);AD.confirm=null;if(AD.created===id)AD.created=null;saveDB();renderAdmin()}
function admVer(id){var c=coById(id);c.verified=!c.verified;saveDB();renderAdmin()}
function admMod(id,st){var c=DB.cars.filter(function(x){return x.id===id})[0];if(c){c.status=st;saveDB();renderAdmin()}}
function admTab(t){AD.tab=t;AD.form=null;AD.review=null;AD.enter=true;renderAdmin();window.scrollTo(0,0)}
function admReview(id){AD.review=id;AD.reason='';AD.enter=true;renderAdmin();window.scrollTo(0,0)}
function admDecide(id,st){var c=DB.cars.filter(function(x){return x.id===id})[0];if(!c)return;var r=document.getElementById('rvReason');c.status=st;c.reason=st==='rejected'?(r?r.value.replace(/[<>]/g,'').trim():''):'';saveDB();AD.review=null;AD.enter=true;AD.flashMsg=st==='active'?'Elan təsdiqləndi və saytda dərc olundu.':'Elan rədd edildi. Şirkət səbəbi kabinetdə görəcək.';renderAdmin();window.scrollTo(0,0)}
function reviewHTML(c){var co=coById(c.co)||{},ph=pics(c)||[],wa=String(co.wa||co.phone||'').replace(/\D/g,'');
 var rows=[['Marka',c.brand],['Model',c.model],['Buraxılış ili',c.year],['Gündəlik qiymət',money(c.price)],['Sinif',c.cls],['Sürətlər qutusu',c.tr],['Yanacaq',c.fuel],['At gücü',c.hp?c.hp+' a.g.':'—'],['Rəng',c.color||'—'],['Yer sayı',c.seats],['Mühərrik',c.eng||'—'],['Depozit',money(c.dep)],['Minimum yaş',c.age],['Sürücülük stajı',c.exp+' il'],['Gündəlik yürüş limiti',c.km+' km'],['Ünvana çatdırılma',c.del?'Var':'Yoxdur']];
 var st=c.status==='pending'?'<span class="badge pend">Yoxlamada</span>':c.status==='rejected'?'<span class="badge off">Rədd edilib</span>':'<span class="badge">Saytda</span>';
 return '<button class="bback" onclick="AD.review=null;AD.enter=true;renderAdmin()"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>Geri</button>'
 +'<div class="acard"><h4>'+esc(carName(c))+', '+c.year+st+'</h4>'
 +(ph.length?'<div class="rvph">'+ph.map(function(p){return '<img alt="" src="'+p+'">'}).join('')+'</div>':'<div class="emptybox" style="padding:18px">Şəkil yoxdur</div>')
 +'<div class="rvt">'+rows.map(function(r){return '<div><span>'+r[0]+'</span><b>'+(typeof r[1]==='string'&&r[1].indexOf('<')===0?r[1]:esc(r[1]))+'</b></div>'}).join('')+'</div></div>'
 +'<div class="acard"><h4>Şirkət</h4><div class="igrid"><div><span>Ad</span><b>'+esc(co.name||'—')+'</b></div><div><span>Telefon</span><b>'+esc(co.phone||'—')+'</b></div><div><span>Ünvan</span><b>'+esc(co.addr||'—')+'</b></div><div><span>Şirkət kodu</span><b>'+esc(co.code||'—')+'</b></div></div>'
 +(wa?'<div class="abtns"><a class="abtn" href="https://wa.me/'+wa+'?text='+encodeURIComponent('Salam. AvtoLand.az: «'+carName(c)+', '+c.year+'» elanınızla bağlı məlumatı dəqiqləşdirmək istəyirəm.')+'" target="_blank" rel="noopener">Şirkətə yaz</a>'+(co.phone?'<a class="abtn" href="tel:+'+String(co.phone).replace(/\D/g,'')+'">Zəng et</a>':'')+'</div>':'')+'</div>'
 +'<div class="acard"><h4>Qərar</h4><label class="afield">Rədd etmə səbəbi (şirkət görəcək)<textarea class="inp ta" id="rvReason" rows="3" maxlength="200" placeholder="Məs.: şəkillər avtomobilə aid deyil">'+esc(c.reason||'')+'</textarea></label>'
 +'<div class="abtns">'+(c.status!=='active'?'<button class="abtn blue" onclick="admDecide('+c.id+',\'active\')">Təsdiqlə</button>':'')+(c.status!=='rejected'?'<button class="abtn red" onclick="admDecide('+c.id+',\'rejected\')">Rədd et</button>':'')+'</div></div>'}
function admCar(id){var i=DB.hidden.indexOf(id);if(i<0)DB.hidden.push(id);else DB.hidden.splice(i,1);saveDB();renderAdmin()}
function admForm(id){AD.form=id;AD.err='';AD.created=null;AD.confirm=null;renderAdmin();window.scrollTo({top:0,behavior:'smooth'})}
function admGen(f,which){f.elements[which].value=which==='code'?genCode():genPass()}
function admSave(f){var e=f.elements,name=clean(e.name.value);
 if(!name){AD.err='Şirkətin adını daxil edin.';renderAdmin();return false}
 var d={name:name,addr:clean(e.addr.value)||'Bakı',phone:clean(e.phone.value),wa:clean(e.wa.value)};
 if(AD.form==='new'){var c={id:'c'+Date.now(),code:genCode(),pass:genPass(),active:true,created:Date.now()};for(var k in d)c[k]=d[k];DB.companies.unshift(c);AD.created=c.id}
 else{var c2=coById(AD.form),code=e.code.value.trim(),pass=e.pass.value.trim();
  if(!/^\d{8}$/.test(code)){AD.err='Şirkət kodu 8 rəqəmdən ibarət olmalıdır.';renderAdmin();return false}
  if(DB.companies.some(function(x){return x.code===code&&x.id!==c2.id})){AD.err='Bu kod artıq başqa şirkətə verilib.';renderAdmin();return false}
  if(pass.length<6){AD.err='Şifrə ən azı 6 simvoldan ibarət olmalıdır.';renderAdmin();return false}
  for(var k2 in d)c2[k2]=d[k2];c2.code=code;c2.pass=pass}
 AD.form=null;AD.err='';saveDB();renderAdmin();return false}

AD.pp={};AD.pr={};
function stSum(k,from,to){var s=0;for(var i=from;i<to;i++){var o=ST.d[dkey(Date.now()-i*DAY)];if(o)s+=o[k]||0}return s}
function pctHTML(cur,prev){if(!prev)return cur?'<span class="pct up">yeni</span>':'<span class="pct">—</span>';var p=Math.round((cur-prev)/prev*100);return '<span class="pct '+(p>0?'up':p<0?'down':'')+'">'+(p>0?'↑ ':p<0?'↓ ':'')+Math.abs(p)+'%</span>'}
function statsHTML(){stLoad();var per=AD.per||1,h='';
 var lbl={1:'Bu gün',7:'Son 7 gün',30:'Son 30 gün'},cmpT={1:'dünənlə',7:'əvvəlki 7 günlə',30:'əvvəlki 30 günlə'};
 h+='<div class="seg" style="grid-template-columns:1fr 1fr 1fr">'+[[1,'Bu gün'],[7,'7 gün'],[30,'30 gün']].map(function(x){return '<button class="'+(per===x[0]?'on':'')+'" onclick="AD.per='+x[0]+';AD.enter=true;renderAdmin()">'+x[1]+'</button>'}).join('')+'</div>';
 function S(k,a,b){var s=0;k.split('+').forEach(function(x){s+=stSum(x,a,b)});return s}
 var u=S('u',0,per),up=S('u',per,per*2),cv=S('c',0,per),cvp=S('c',per,per*2),w=S('w',0,per),ph=S('p',0,per),ct=w+ph,ctp=S('w+p',per,per*2);
 var diff=up?Math.round((u-up)/up*100):null;
 h+='<div class="shero"><small>'+lbl[per]+' saytı açanlar</small><b>'+u+' <span>nəfər</span></b><p>'+(diff===null?(u?'Müqayisə üçün hələ kifayət qədər məlumat yoxdur.':'Hələ ziyarət yoxdur.'):diff===0?cmpT[per].charAt(0).toUpperCase()+cmpT[per].slice(1)+' eynidir.':'<span class="pct '+(diff>0?'up':'down')+'">'+(diff>0?'↑ ':'↓ ')+Math.abs(diff)+'%</span> '+cmpT[per]+' müqayisədə '+(diff>0?'çoxdur':'azdır')+'.')+'</p></div>';
 var I={eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',pct:'<path d="M19 5L5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>'};
 function tile(ic,ttl,val,sub,cur,prev){return '<div class="stile"><span class="sic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+I[ic]+'</svg></span><small>'+ttl+'</small><b>'+val+'</b><em>'+sub+'</em>'+(prev!==undefined?pctHTML(cur,prev):'')+'</div>'}
 var cr=cv?Math.round(ct/cv*100):0;
 h+='<div class="sgrid">'+tile('eye','Elanlara baxış',cv,'neçə dəfə avtomobil açılıb',cv,cvp)+tile('chat','Əlaqə',ct,'WhatsApp '+w+' · Zəng '+ph,ct,ctp)
 +'<div class="stile wide"><span class="sic"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+I.pct+'</svg></span><small>Əlaqə faizi</small><b>'+cr+'%</b><em>Elana baxan hər 100 nəfərdən '+cr+' nəfəri şirkətə yazıb və ya zəng edib</em><div class="pbar"><i style="width:'+Math.min(100,cr)+'%"></i></div></div></div>';
 var n=per===1?7:per,bars=[],mx=1;for(var k=n-1;k>=0;k--){var o=ST.d[dkey(Date.now()-k*DAY)]||{};bars.push({v:o.u||0,d:new Date(Date.now()-k*DAY)});mx=Math.max(mx,o.u||0)}
 var wd=['B','B.e','Ç.a','Ç','C.a','C','Ş'];
 h+='<div class="acard"><h4>Gündəlik ziyarətçilər</h4><div class="bars'+(n>7?' many':'')+'">'+bars.map(function(b,i){var last=i===bars.length-1;return '<div class="bar'+(last?' now':'')+'"><span>'+(n<=7||last?b.v:'')+'</span><i style="height:'+Math.max(3,Math.round(b.v/mx*100))+'%"></i><small>'+(n<=7?(last?'Bu gün':wd[b.d.getDay()]):(i%7===0||last?('0'+b.d.getDate()).slice(-2)+'.'+('0'+(b.d.getMonth()+1)).slice(-2):''))+'</small></div>'}).join('')+'</div></div>';
 var top=[];for(var id in ST.car){var s=0;for(var j=0;j<per;j++)s+=ST.car[id][dkey(Date.now()-j*DAY)]||0;var c=DB.cars.filter(function(x){return String(x.id)===String(id)})[0];if(s&&c)top.push([c,s])}
 top.sort(function(x,y){return y[1]-x[1]});var tmx=top.length?top[0][1]:1;
 h+='<div class="acard"><h4>Ən çox baxılan elanlar</h4>'+(top.length?top.slice(0,5).map(function(x,i){var co=coById(x[0].co);return '<div class="trow"><span class="tn">'+(i+1)+'</span><span style="flex:1;min-width:0"><b>'+esc(carName(x[0]))+', '+x[0].year+'</b><small>'+esc(co?co.name:'—')+'</small><span class="tbar"><i style="width:'+Math.round(x[1]/tmx*100)+'%"></i></span></span><b class="tv">'+x[1]+'<small>baxış</small></b></div>'}).join(''):'<p class="count" style="margin:0">Bu müddətdə baxış yoxdur.</p>')+'</div>';
 h+='<div class="anote small">Statistika hələlik yalnız bu cihazdakı ziyarətləri sayır. Ümumi baza qoşulduqdan sonra bütün istifadəçilər görünəcək.</div>';
 return h}
function payLog(co,car,what,sum){DB.pays=DB.pays||[];DB.pays.push({at:Date.now(),co:co,car:car,what:what,sum:sum})}
function monthSum(){var n=new Date(),s=0;(DB.pays||[]).forEach(function(p){var d=new Date(p.at);if(d.getMonth()===n.getMonth()&&d.getFullYear()===n.getFullYear())s+=p.sum});return s}
function admPromoOpen(id){if(AD.pr[id])delete AD.pr[id];else{var c=DB.cars.filter(function(x){return x.id===id})[0];AD.pr[id]={t:promoOf(c)||'vip',d:5,n:1}}renderAdmin()}
function admPromoSel(id,k,v){AD.pr[id][k]=v;renderAdmin()}
function admPromoAct(id){var c=DB.cars.filter(function(x){return x.id===id})[0],s=AD.pr[id],now=Date.now(),same=promoHas(c,s.t);
 applyPromo(c,s.t,s.d);payLog(c.co,id,PROMO[s.t].n+' · '+s.d+' gün',PROMO[s.t].d[s.d]);delete AD.pr[id];
 AD.flashMsg=carName(c)+': '+PROMO[s.t].n+(same?' uzadıldı':' aktivləşdirildi')+' — '+dmy(pr(c,s.t).until)+' tarixinədək.';saveDB();renderAdmin()}
function admPromoOff(id){var c=DB.cars.filter(function(x){return x.id===id})[0];if(AD.confirm!=='r'+id){AD.confirm='r'+id;renderAdmin();return}promoMig(c);if(c.promos&&AD.pr[id])delete c.promos[AD.pr[id].t];AD.confirm=null;delete AD.pr[id];saveDB();renderAdmin()}
function promoPanel(c){var s=AD.pr[c.id],cur=promoHas(c,s.t),T=PROMO[s.t],nw=s.n;s.n=0;
 return '<div class="ppanel'+(nw?' pin':'')+'"><div class="pl">Növ</div><div class="pchips"><button class="pchip'+(s.t==='vip'?' on':'')+'" onclick="admPromoSel('+c.id+',\'t\',\'vip\')"><span class="pct">'+ICV+'VIP</span><small>siyahıda yuxarıda</small></button><button class="pchip gold'+(s.t==='prem'?' on':'')+'" onclick="admPromoSel('+c.id+',\'t\',\'prem\')"><span class="pct">'+ICP+'PREMIUM</span><small>VIP-dən də yuxarıda!</small></button></div>'
 +'<div class="pl">Müddət</div><div class="pchips p4">'+PDAYS.map(function(n){return '<button class="pchip'+(s.t==='prem'?' gold':'')+(s.d===n?' on':'')+'" onclick="admPromoSel('+c.id+',\'d\','+n+')">'+n+' gün'+(promoSave(s.t,n)?'<em class="sv">−'+promoSave(s.t,n)+'%</em>':'')+'<small>'+T.d[n]+' ₼</small></button>'}).join('')+'</div>'
 +'<div class="abtns"><button class="abtn blue" onclick="admPromoAct('+c.id+')">'+(cur?'Uzat':'Aktivləşdir')+' · '+T.d[s.d]+' ₼</button>'+(cur?'<button class="abtn red" onclick="admPromoOff('+c.id+')">'+(AD.confirm==='r'+c.id?'Ləğv edilsin?':PROMO[s.t].n+' ləğv et')+'</button>':'')+'</div></div>'}

var EYE='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
function fld(label,name,val,extra,btn){return '<label class="afield">'+label+'<span style="display:flex;gap:6px"><input class="inp" name="'+name+'" value="'+esc(val)+'" '+(extra||'')+' style="flex:1;min-width:0">'+(btn||'')+'</span></label>'}
function renderAdmin(){
 var out='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3"/></svg>';
 var h='<div class="phead"><a class="rb" href="#/kabinet" aria-label="Geri"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></a><h1>Admin panel</h1>'+(AD.logged?'<button class="rb" aria-label="Çıxış" onclick="admOut()">'+out+'</button>':'<span></span>')+'</div><div class="wrap adm">';
 var err=AD.err?'<p class="cabmsg" style="display:block;margin:0">'+esc(AD.err)+'</p>':'';
 if(!AD.logged){var setup=!admHash();
  h+='<div class="cab" style="margin-top:40px"><h1>ADMİN</h1><p class="sub">'+(setup?'İlk giriş: admin şifrəsini yaradın':'Admin şifrəsini daxil edin')+'</p><form onsubmit="return admLogin(this)"><input class="inp" type="password" name="p" placeholder="'+(setup?'Yeni şifrə (ən azı 6 simvol)':'Şifrə')+'" autocomplete="'+(setup?'new-password':'current-password')+'">'+(setup?'<input class="inp" type="password" name="p2" placeholder="Şifrəni təkrarlayın" autocomplete="new-password">':'')+err+'<button class="btn-main" type="submit">'+(setup?'Yadda saxla və daxil ol':'Daxil ol')+'</button></form></div>';
  $('v-admin').innerHTML=h+'</div>';return}
 var pend=DB.cars.filter(function(c){return c.status==='pending'});
 if(!AD.tab||AD.tab===true)AD.tab=pend.length?'rev':'co';
 var en=AD.enter;AD.enter=false;var sf=AD.soft;AD.soft=false;h=h.replace('<div class="wrap adm">','<div class="wrap adm'+(en?' enter':sf?' softin':'')+'">');
 h+='<div class="stat"><div><b>'+DB.companies.length+'</b><small>Şirkət</small></div><div><b>'+CARS.length+'</b><small>Saytda elan</small></div><div class="'+(pend.length?'hot':'')+'"><b>'+pend.length+'</b><small>Yoxlama gözləyir</small></div></div>';
 if(AD.review){var rc=DB.cars.filter(function(x){return x.id===AD.review})[0];if(rc){h+=reviewHTML(rc);$('v-admin').innerHTML=h+'</div>';return}AD.review=null}
 h+='<div class="seg seg4 seg5">'+[['rev','Yoxlama'+(pend.length?' <span class="pcount">'+pend.length+'</span>':'')],['co','Şirkətlər'],['car','Elanlar'],['pay','Ödəniş'],['st','Statistika']].map(function(x){return '<button class="'+(AD.tab===x[0]?'on':'')+'" onclick="admTab(\''+x[0]+'\')">'+x[1]+'</button>'}).join('')+'</div>';
 if(AD.flashMsg){h+='<p class="cabmsg ok" style="display:block;margin:0">'+esc(AD.flashMsg)+'</p>';AD.flashMsg=''}
 if(AD.tab==='st'){h+=statsHTML()}
 else if(AD.tab==='pay'){h+=payAdmHTML()}
 else if(AD.tab==='rev'){
  h+='<div class="sech">YOXLAMA GÖZLƏYƏN ELANLAR</div>';
  h+=pend.length?pend.sort(function(x,y){return x.id-y.id}).map(function(c){var co=coById(c.co);
   return '<div class="acard new"><div class="dcrow"><span class="dthumb">'+(pics(c)?'<img alt="" src="'+c.photos[0]+'">':'')+'</span><span style="flex:1;min-width:0"><b>'+esc(carName(c))+', '+c.year+'</b><small>'+esc(co?co.name:'—')+' · '+money(c.price)+' / gün</small></span></div><button class="btn-main" style="height:42px;font-size:14px" onclick="admReview('+c.id+')">Yoxla</button></div>'}).join(''):'<div class="emptybox">Yoxlama gözləyən elan yoxdur ✓</div>';
 }
 else if(AD.tab==='co'){
  if(AD.created){var n=coById(AD.created);if(n)h+='<div class="acard new"><h4>Şirkət yaradıldı<span class="badge">Yeni</span></h4><div class="igrid"><div><span>Ad</span><b>'+esc(n.name)+'</b></div><div><span>Şirkət kodu</span><b>'+n.code+'</b></div><div><span>Şifrə</span><b>'+esc(n.pass)+'</b></div></div><div class="abtns"><a class="abtn blue" href="'+credWa(n)+'" target="_blank" rel="noopener">WhatsApp ilə göndər</a><button class="abtn" onclick="admCopy(\''+n.id+'\')">'+(AD.flash===n.id?'Kopyalandı ✓':'Kopyala')+'</button><button class="abtn" onclick="AD.created=null;renderAdmin()">Bağla</button></div></div>'}
  if(AD.form){var c=AD.form==='new'?{name:'',addr:'Bakı',phone:'',wa:''}:coById(AD.form);
   h+='<form class="acard new" onsubmit="return admSave(this)"><h4>'+(AD.form==='new'?'Yeni şirkət':'Düzəliş: '+esc(c.name))+'</h4>'
   +fld('Şirkətin adı *','name',c.name,'maxlength="40"')+fld('Ünvan','addr',c.addr,'maxlength="60"')+fld('Telefon','phone',c.phone,'type="tel" placeholder="+994 50 000 00 00"')+fld('WhatsApp','wa',c.wa,'type="tel" placeholder="+994 50 000 00 00"');
   if(AD.form!=='new')h+=fld('Şirkət kodu','code',c.code,'inputmode="numeric" maxlength="8"','<button type="button" class="abtn" onclick="admGen(this.form,\'code\')">Yeni</button>')+fld('Şifrə','pass',c.pass,'maxlength="20"','<button type="button" class="abtn" onclick="admGen(this.form,\'pass\')">Yeni</button>');
   else h+='<p class="count" style="margin:0">Şirkət kodu və şifrə avtomatik yaradılacaq.</p>';
   h+=err+'<div class="abtns"><button class="abtn blue" type="submit">'+(AD.form==='new'?'Şirkəti yarat':'Yadda saxla')+'</button><button class="abtn" type="button" onclick="AD.form=null;AD.err=\'\';renderAdmin()">Ləğv et</button></div></form>'}
  else h+='<button class="btn-main" style="display:flex;align-items:center;justify-content:center;gap:8px" onclick="admForm(\'new\')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Yeni şirkət</button>';
  h+='<div class="sech">ŞİRKƏTLƏR · '+DB.companies.length+'</div>';
  h+=DB.companies.map(function(c){var sh=AD.shown[c.id],mo=AD.more&&AD.more[c.id];
   return '<div class="acard'+(c.active?'':' off')+'"><h4><span class="cn"><span class="coav xs">'+esc(c.name.charAt(0))+'</span>'+esc(c.name)+'</span><span class="badge'+(c.active?'':' off')+'">'+(c.active?'Aktiv':'Bloklanıb')+'</span></h4>'
   +'<div class="igrid"><div><span>Kod</span><b>'+c.code+'</b></div><div><span>Şifrə</span><b class="pw">'+(sh?esc(c.pass):'••••••••')+'<button aria-label="Şifrəni göstər" onclick="AD.shown[\''+c.id+'\']=!AD.shown[\''+c.id+'\'];renderAdmin()">'+EYE+'</button></b></div></div><p class="aline">'+esc(c.phone||'Telefon yoxdur')+' · '+carsOf(c.id)+' elan</p>'
   +'<div class="abtns"><button class="abtn" onclick="admForm(\''+c.id+'\')">Düzəliş et</button><a class="abtn" href="'+credWa(c)+'" target="_blank" rel="noopener">Girişi göndər</a>'+'<button class="abtn" onclick="AD.more=AD.more||{};AD.more[\''+c.id+'\']=!AD.more[\''+c.id+'\'];renderAdmin()">'+(mo?'Daha az':'Daha çox')+'</button></div>'
   +(mo?coInfo(c):'')+(mo?'<div class="abtns more"><button class="abtn" onclick="admCopy(\''+c.id+'\')">'+(AD.flash===c.id?'Kopyalandı ✓':'Girişi kopyala')+'</button><a class="abtn" href="#/sirket/'+c.id+'">Səhifəsi</a><button class="abtn" onclick="admToggle(\''+c.id+'\')">'+(c.active?'Blokla':'Aktivləşdir')+'</button><button class="abtn red" onclick="admDel(\''+c.id+'\')">'+(AD.confirm===c.id?'Silinsin? Təsdiqlə':'Sil')+'</button></div>':'')+'</div>'}).join('')||'<div class="emptybox">Hələ şirkət yoxdur.</div>'
  h+=admTools();}
 else{
  var groups=[['active','SAYTDA'],['rejected','RƏDD EDİLMİŞ']];
  groups.forEach(function(g){var list=DB.cars.filter(function(c){return c.status===g[0]}).sort(function(x,y){return y.id-x.id});if(!list.length)return;
   h+='<div class="sech">'+g[1]+' · '+list.length+'</div>';
   h+=list.map(function(c){var co=coById(c.co),hid=DB.hidden.indexOf(c.id)>=0,st=g[0]==='rejected'?'Rədd edilib':!co||!co.active?'Şirkət bloklanıb':hid?'Gizlədilib':c.busy?'Məşğul':'Saytda',cl=st==='Saytda'||st==='Məşğul'?'':' off';
    return '<div class="acard"><div class="dcrow"><span class="dthumb">'+(pics(c)?'<img alt="" src="'+c.photos[0]+'">':'')+'</span><span style="flex:1;min-width:0"><b>'+esc(carName(c))+', '+c.year+'</b><small>'+esc(co?co.name:'—')+' · '+money(c.price)+' / gün</small></span><span class="badge'+cl+'">'+st+'</span></div>'+promoLine(c,promoOf(c))
    +'<div class="abtns"><button class="abtn" onclick="admReview('+c.id+')">Ətraflı</button>'+(g[0]==='active'?(SET().promo?'<button class="abtn'+(AD.pr[c.id]?' dark':' blue')+'" onclick="admPromoOpen('+c.id+')">'+(promoOf(c)?'Uzat':'Reklam')+'</button>':'')+'<button class="abtn" onclick="admCar('+c.id+')">'+(hid?'Göstər':'Gizlət')+'</button>':'')+'</div>'+(AD.pr[c.id]?promoPanel(c):'')+'</div>'}).join('')});
  if(!DB.cars.filter(function(c){return c.status!=='pending'}).length)h+='<div class="emptybox">Hələ təsdiqlənmiş elan yoxdur.</div>';
 }
 if(false)h+='<div class="anote small">Məlumatlar hələlik yalnız bu cihazda saxlanılır.</div>';
 $('v-admin').innerHTML=h+'</div>'}

if(/^#\/admin/.test(location.hash))route(true);

/* ---------- ÖDƏNİŞ: elan haqqı, reklam, demo ---------- */
function ymd(ts){var d=new Date(ts);return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function admSet(k,v){var s=SET();s[k]=v;if(k==='fee'&&v&&!s.feeFrom){var d=new Date();s.feeFrom=new Date(d.getFullYear(),d.getMonth()+3,1).getTime()}saveDB();setTimeout(function(){AD.soft=true;renderAdmin()},230)}
function admFeeDate(v){var p=String(v).split('-');if(p.length!==3)return;SET().feeFrom=new Date(+p[0],+p[1]-1,+p[2]).getTime();saveDB();renderAdmin()}
function admBillPay(id){AD.soft=true;var co=coById(id);if(AD.confirm!=='b'+id){AD.confirm='b'+id;renderAdmin();return}var sum=billSum(co);billPay(co,sum);AD.confirm=null;AD.flashMsg=co.name+': '+sum+' ₼ ödəniş qeyd edildi — '+dmy(co.bill.until)+' tarixinədək.';saveDB();renderAdmin()}
function swHTML(on,fn){return '<input type="checkbox" class="sw" '+(on?'checked':'')+' onchange="'+fn+'">'}
function coInfo(c){var L={off:'Başlamayıb',none:'Elan yoxdur',ok:'Ödənilib',soon:'3 gün qalıb',due:'Gözlənilir',hold:'Gözləmədə'},cars=DB.cars.filter(function(x){return x.co===c.id}),v=0,p=0,tot=0;
 cars.forEach(function(x){if(promoHas(x,'vip'))v++;if(promoHas(x,'prem'))p++});(DB.pays||[]).forEach(function(x){if(x.co===c.id)tot+=x.sum});
 var r=[['Ünvan',c.addr||'—'],['WhatsApp',c.wa||'—'],['Qoşulub',c.created?dmy(c.created):'—'],['Elanlar',cars.filter(function(x){return x.status==='active'}).length+' aktiv · '+cars.filter(function(x){return x.status==='pending'}).length+' yoxlamada'],['Hesab',SET().fee?L[billState(c)]+' · '+dmy(billUntil(c)):'Pulsuz'],['Avtomatik ödəniş',c.bill&&c.bill.auto?'Qoşulub':'Yox'],['Reklamda',v+' VIP · '+p+' Premium'],['Cəmi ödəyib',tot+' ₼']];
 return '<div class="igrid info">'+r.map(function(x){return '<div><span>'+x[0]+'</span><b>'+esc(x[1])+'</b></div>'}).join('')+'</div>'}
function payAdmHTML(){var s=SET(),h='';
 var chip=!s.fee?'':feeOn()?'<span class="badge">Aktiv</span>':'<span class="badge pend">'+daysLeft(s.feeFrom)+' gün sonra</span>';
 h+='<div class="acard"><label class="swrow"><span><b>Elan haqqı · '+FEE+' ₼/ay '+chip+'</b><small>'+(s.fee?'Şirkətlərə '+dmy(s.feeFrom-14*DAY)+'-dən xəbər veriləcək':'Söndürülüb — yerləşdirmə pulsuzdur')+'</small></span>'+swHTML(s.fee,'admSet(\'fee\',this.checked)')+'</label>'
 +(s.fee?'<label class="drow"><span>Başlanğıc</span><input class="inp dinp" type="date" value="'+ymd(s.feeFrom)+'" onchange="admFeeDate(this.value)"></label>':'')+'</div>';
 h+='<div class="acard"><label class="swrow"><span><b>VIP və Premium</b><small>'+(s.promo?'Satışdadır':'Gizlədilib')+'</small></span>'+swHTML(s.promo,'admSet(\'promo\',this.checked)')+'</label></div>';
 var exp=0,debt=0;DB.companies.forEach(function(co){if(co.active){exp+=billSum(co);if(billState(co)==='hold')debt++}});
 h+='<div class="stat"><div><b>'+monthSum()+' ₼</b><small>Bu ay</small></div><div><b>'+(s.fee?exp:0)+' ₼</b><small>Aylıq</small></div><div class="'+(debt?'hot':'')+'"><b>'+debt+'</b><small>Ödəməyib</small></div></div>';
 if(s.fee){var L={off:['Başlamayıb',' pend'],none:['Elan yoxdur',' off'],ok:['Ödənilib',''],soon:['3 gün qalıb',' pend'],due:['Gözlənilir',' pend'],hold:['Gözləmədə',' off']};
  var list=DB.companies.filter(function(c){return c.active});
  h+='<div class="sech">Şirkətlər</div>'+(list.length?'<div class="acard pylist">'+list.map(function(co){var st=billState(co),u=billUntil(co),wa=String(co.wa||co.phone||'').replace(/\D/g,''),cf=AD.confirm==='b'+co.id;
   return '<div class="pyrow"><span class="pyn"><b>'+esc(co.name)+'</b><small>'+billCount(co)+' elan · '+billSum(co)+' ₼ · '+dmy(u)+(co.bill&&co.bill.auto?' · avto':'')+'</small></span><span class="badge'+L[st][1]+'">'+L[st][0]+'</span>'
   +(billCount(co)?'<span class="pyact">'+(wa&&(st==='soon'||st==='hold')?'<a class="abtn" target="_blank" rel="noopener" href="https://wa.me/'+wa+'?text='+encodeURIComponent('Hörmətli '+co.name+'. AvtoLand.az: '+billCount(co)+' elan üçün aylıq ödəniş '+billSum(co)+' ₼ təşkil edir. Ödəniş tarixi: '+dmy(u)+'.')+'">Xatırlat</a>':'')+'<button class="abtn'+(cf?' blue':'')+'" onclick="admBillPay(\''+co.id+'\')">'+(cf?'Təsdiqlə':'Ödənildi')+'</button></span>':'')+'</div>'}).join('')+'</div>':'<div class="emptybox">Aktiv şirkət yoxdur.</div>')}
 var ps=(DB.pays||[]).slice().sort(function(a,b){return b.at-a.at});
 h+='<div class="sech">Son ödənişlər</div>'+(ps.length?'<div class="acard pylist">'+ps.slice(0,AD.allPays?100:6).map(function(x){var co=coById(x.co),car=x.car&&DB.cars.filter(function(y){return y.id===x.car})[0];return '<div class="pyrow"><span class="pyn"><b>'+esc(co?co.name:'—')+'</b><small>'+dmy(x.at)+' · '+(x.what==='bill'?'Aylıq hesab · '+(x.n||0)+' elan':esc(x.what)+(car?' · '+esc(carName(car)):''))+'</small></span><b class="pv">'+x.sum+' ₼</b></div>'}).join('')+'</div>'+(ps.length>6?'<button class="abtn" style="align-self:center" onclick="AD.allPays=!AD.allPays;AD.soft=true;renderAdmin()">'+(AD.allPays?'Daha az':'Hamısı · '+ps.length)+'</button>':''):'<div class="emptybox">Hələ ödəniş yoxdur.</div>');
 return h}

/* ---------- ADMIN ALƏTLƏRİ: şifrə və təmizləmə ---------- */
function admTools(){var h='<div class="sech">ADMİN</div>';
 h+='<form class="acard" onsubmit="return admPass(this)"><h4>Admin şifrəsini dəyiş</h4>'
 +'<label class="afield">Hazırkı şifrə<input class="inp" name="o" type="password" autocomplete="current-password"></label>'
 +'<label class="afield">Yeni şifrə (ən azı 6 simvol)<input class="inp" name="n" type="password" autocomplete="new-password"></label>'
 +'<label class="afield">Yeni şifrəni təkrarlayın<input class="inp" name="n2" type="password" autocomplete="new-password"></label>'
 +(AD.perr?'<p class="aerr">'+AD.perr+'</p>':'')+(AD.pok?'<p class="aok">Şifrə dəyişdirildi ✓</p>':'')
 +'<div class="abtns"><button class="abtn blue" type="submit">Şifrəni dəyiş</button></div></form>';
 h+='<div class="acard"><h4>Bütün şirkətləri sil</h4><p class="aline">Bütün şirkətlər, onların elanları və ödəniş tarixçəsi silinəcək. Bu əməliyyat geri qaytarılmır.</p><div class="abtns"><button class="abtn red" onclick="admWipe()">'+(AD.confirm==='wipe'?'Təsdiqlə — hamısını sil':'Hamısını sil · '+DB.companies.length)+'</button>'+(AD.confirm==='wipe'?'<button class="abtn" onclick="AD.confirm=null;renderAdmin()">Ləğv et</button>':'')+'</div></div>';
 return h}
function admPass(f){var o=f.elements.o.value,n=f.elements.n.value,n2=f.elements.n2.value;AD.pok=false;
 if(n.length<6){AD.perr='Yeni şifrə ən azı 6 simvoldan ibarət olmalıdır.';renderAdmin();return false}
 if(n!==n2){AD.perr='Yeni şifrələr eyni deyil.';renderAdmin();return false}
 sha(o).then(function(x){if(x!==admHash()){AD.perr='Hazırkı şifrə yanlışdır.';renderAdmin();return}
  sha(n).then(function(y){try{localStorage.setItem('al_admin_hash',y)}catch(e){}AD.perr='';AD.pok=true;renderAdmin()})});return false}
function admWipe(){if(AD.confirm!=='wipe'){AD.confirm='wipe';renderAdmin();return}
 var ids=DB.companies.map(function(c){return c.id});DB.cars=DB.cars.filter(function(c){return ids.indexOf(c.co)<0});DB.companies=[];DB.pays=[];DB.hidden=[];
 S.companies=[];AD.confirm=null;AD.created=null;AD.form=null;AD.flashMsg='Bütün şirkətlər və elanlar silindi.';try{sessionStorage.removeItem('al_co')}catch(e){}saveDB();renderAdmin()}
