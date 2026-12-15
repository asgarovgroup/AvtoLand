/* AvtoLand.az — Admin panel */
var AD={logged:false,tab:'co',form:null,shown:{},confirm:null,created:null,err:'',flash:null};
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
function carsOf(id){return ALL_CARS.filter(function(c){return c.co===id}).length}
function credText(c){return 'Salam, '+c.name+'! AvtoLand.az kabinetinə giriş məlumatlarınız:\nŞirkət kodu: '+c.code+'\nŞifrə: '+c.pass+'\nGiriş: '+location.origin+location.pathname+'#/kabinet'}
function credWa(c){return 'https://wa.me/'+String(c.wa||c.phone||'').replace(/\D/g,'')+'?text='+encodeURIComponent(credText(c))}
function admCopy(id){var c=coById(id);var done=function(){AD.flash=id;renderAdmin();setTimeout(function(){AD.flash=null;renderAdmin()},1500)};
 if(navigator.clipboard)navigator.clipboard.writeText(credText(c)).then(done,done);else done()}
function admToggle(id){var c=coById(id);c.active=!c.active;if(!c.active){var i=S.companies.indexOf(id);if(i>=0)S.companies.splice(i,1)}saveDB();renderAdmin()}
function admDel(id){if(AD.confirm!==id){AD.confirm=id;renderAdmin();return}
 DB.companies=DB.companies.filter(function(c){return c.id!==id});var i=S.companies.indexOf(id);if(i>=0)S.companies.splice(i,1);AD.confirm=null;if(AD.created===id)AD.created=null;saveDB();renderAdmin()}
function admVer(id){var c=coById(id);c.verified=!c.verified;saveDB();renderAdmin()}
function admMod(id,st){var c=DB.cars.filter(function(x){return x.id===id})[0];if(c){c.status=st;saveDB();renderAdmin()}}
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

var EYE='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
function fld(label,name,val,extra,btn){return '<label class="afield">'+label+'<span style="display:flex;gap:6px"><input class="inp" name="'+name+'" value="'+esc(val)+'" '+(extra||'')+' style="flex:1;min-width:0">'+(btn||'')+'</span></label>'}
function renderAdmin(){
 var out='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3"/></svg>';
 var h='<div class="phead"><a class="rb" href="#/kabinet" aria-label="Geri"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></a><h1>Admin panel</h1>'+(AD.logged?'<button class="rb" aria-label="Çıxış" onclick="admOut()">'+out+'</button>':'<span></span>')+'</div><div class="wrap adm">';
 var err=AD.err?'<p class="cabmsg" style="display:block;margin:0">'+esc(AD.err)+'</p>':'';
 if(!AD.logged){var setup=!admHash();
  h+='<div class="cab" style="margin-top:40px"><h1>ADMİN</h1><p class="sub">'+(setup?'İlk giriş: admin şifrəsini yaradın':'Admin şifrəsini daxil edin')+'</p><form onsubmit="return admLogin(this)"><input class="inp" type="password" name="p" placeholder="'+(setup?'Yeni şifrə (ən azı 6 simvol)':'Şifrə')+'" autocomplete="'+(setup?'new-password':'current-password')+'">'+(setup?'<input class="inp" type="password" name="p2" placeholder="Şifrəni təkrarlayın" autocomplete="new-password">':'')+err+'<button class="btn-main" type="submit">'+(setup?'Yadda saxla və daxil ol':'Daxil ol')+'</button></form></div>';
  $('v-admin').innerHTML=h+'</div>';return}
 var act=DB.companies.filter(function(c){return c.active}).length;
 h+='<div class="stat"><div><b>'+DB.companies.length+'</b><small>Şirkət</small></div><div><b>'+act+'</b><small>Aktiv</small></div><div><b>'+CARS.length+'</b><small>Saytda avtomobil</small></div></div>';
 h+='<div class="seg" style="grid-template-columns:1fr 1fr"><button class="'+(AD.tab==='co'?'on':'')+'" onclick="AD.tab=\'co\';AD.form=null;renderAdmin()">Şirkətlər</button><button class="'+(AD.tab==='car'?'on':'')+'" onclick="AD.tab=\'car\';AD.form=null;renderAdmin()">Avtomobillər'+(DB.cars.filter(function(c){return c.status==='pending'}).length?' <span class="pcount">'+DB.cars.filter(function(c){return c.status==='pending'}).length+'</span>':'')+'</button></div>';
 h+='<div class="anote">Məlumatlar hələlik yalnız bu cihazda saxlanılır. Verilənlər bazası qoşulduqdan sonra dəyişikliklər bütün istifadəçilər üçün görünəcək.</div>';
 if(AD.tab==='co'){
  if(AD.created){var n=coById(AD.created);if(n)h+='<div class="acard new"><h4>Şirkət yaradıldı<span class="badge">Yeni</span></h4><div class="arow"><span>Ad</span><b>'+esc(n.name)+'</b></div><div class="arow"><span>Şirkət kodu</span><b>'+n.code+'</b></div><div class="arow"><span>Şifrə</span><b>'+esc(n.pass)+'</b></div><div class="abtns"><button class="abtn dark" onclick="admCopy(\''+n.id+'\')">'+(AD.flash===n.id?'Kopyalandı ✓':'Kopyala')+'</button><a class="abtn" href="'+credWa(n)+'" target="_blank" rel="noopener">WhatsApp ilə göndər</a><button class="abtn" onclick="AD.created=null;renderAdmin()">Bağla</button></div></div>'}
  if(AD.form){var c=AD.form==='new'?{name:'',addr:'Bakı',phone:'',wa:''}:coById(AD.form);
   h+='<form class="acard new" onsubmit="return admSave(this)"><h4>'+(AD.form==='new'?'Yeni şirkət':'Düzəliş: '+esc(c.name))+'</h4>'
   +fld('Şirkətin adı *','name',c.name,'maxlength="40"')+fld('Ünvan','addr',c.addr,'maxlength="60"')+fld('Telefon','phone',c.phone,'type="tel" placeholder="+994 50 000 00 00"')+fld('WhatsApp','wa',c.wa,'type="tel" placeholder="+994 50 000 00 00"');
   if(AD.form!=='new')h+=fld('Şirkət kodu','code',c.code,'inputmode="numeric" maxlength="8"','<button type="button" class="abtn" onclick="admGen(this.form,\'code\')">Yeni</button>')+fld('Şifrə','pass',c.pass,'maxlength="20"','<button type="button" class="abtn" onclick="admGen(this.form,\'pass\')">Yeni</button>');
   else h+='<p class="count" style="margin:0">Şirkət kodu və şifrə avtomatik yaradılacaq.</p>';
   h+=err+'<div class="abtns"><button class="abtn blue" type="submit">'+(AD.form==='new'?'Şirkəti yarat':'Yadda saxla')+'</button><button class="abtn" type="button" onclick="AD.form=null;AD.err=\'\';renderAdmin()">Ləğv et</button></div></form>'}
  else h+='<button class="btn-main" style="display:flex;align-items:center;justify-content:center;gap:8px" onclick="admForm(\'new\')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>Yeni şirkət</button>';
  h+=DB.companies.map(function(c){var sh=AD.shown[c.id];
   return '<div class="acard'+(c.active?'':' off')+'"><h4><span style="display:flex;align-items:center;gap:6px">'+esc(c.name)+'</span><span class="badge'+(c.active?'':' off')+'">'+(c.active?'Aktiv':'Bloklanıb')+'</span></h4>'
   +'<div class="arow"><span>Şirkət kodu</span><b>'+c.code+'</b></div>'
   +'<div class="arow"><span>Şifrə</span><span style="display:flex;align-items:center;gap:8px"><b style="color:var(--ink)">'+(sh?esc(c.pass):'••••••••')+'</b><button aria-label="Şifrəni göstər" onclick="AD.shown[\''+c.id+'\']=!AD.shown[\''+c.id+'\'];renderAdmin()">'+EYE+'</button></span></div>'
   +'<div class="arow"><span>Ünvan</span><b>'+esc(c.addr||'—')+'</b></div>'
   +'<div class="arow"><span>Telefon</span><b>'+esc(c.phone||'—')+'</b></div>'
   +'<div class="arow"><span>WhatsApp</span><b>'+esc(c.wa||'—')+'</b></div>'
   +'<div class="arow"><span>Avtomobil</span><b>'+carsOf(c.id)+'</b></div>'
   +'<div class="abtns"><button class="abtn" onclick="admForm(\''+c.id+'\')">Düzəliş et</button><button class="abtn" onclick="admCopy(\''+c.id+'\')">'+(AD.flash===c.id?'Kopyalandı ✓':'Girişi kopyala')+'</button><a class="abtn" href="'+credWa(c)+'" target="_blank" rel="noopener">WhatsApp</a><button class="abtn" onclick="admToggle(\''+c.id+'\')">'+(c.active?'Blokla':'Aktivləşdir')+'</button><button class="abtn red" onclick="admDel(\''+c.id+'\')">'+(AD.confirm===c.id?'Silinsin? Təsdiqlə':'Sil')+'</button></div></div>'}).join('')||'<p class="count">Hələ şirkət yoxdur.</p>'}
 else{
  var all=DB.cars.slice().sort(function(x,y){var o={pending:0,active:1,rejected:2};return (o[x.status]-o[y.status])||(y.id-x.id)});
  if(!all.length)h+='<p class="count">Hələ avtomobil yoxdur.</p>';
  h+=all.map(function(c){var co=coById(c.co),hid=DB.hidden.indexOf(c.id)>=0,st=c.status==='pending'?'Yoxlamada':c.status==='rejected'?'Rədd edilib':!co?'Şirkət silinib':!co.active?'Şirkət bloklanıb':hid?'Gizlədilib':c.busy?'Məşğul':'Saytda',cl=st==='Saytda'||st==='Məşğul'?'':c.status==='pending'?' pend':' off';
   return '<div class="acard'+(c.status==='pending'?' new':'')+'"><div class="dcrow"><span class="dthumb">'+(pics(c)?'<img alt="" src="'+c.photos[0]+'">':'')+'</span><span style="flex:1;min-width:0"><b>'+esc(carName(c))+', '+c.year+'</b><small>'+esc(co?co.name:'—')+' · '+money(c.price)+' / gün</small></span><span class="badge'+cl+'">'+st+'</span></div>'
   +'<div class="abtns">'+(c.status!=='active'?'<button class="abtn blue" onclick="admMod('+c.id+',\'active\')">Təsdiqlə</button>':'')+(c.status!=='rejected'?'<button class="abtn red" onclick="admMod('+c.id+',\'rejected\')">Rədd et</button>':'')+(c.status==='active'?'<a class="abtn" href="#/avto/'+c.id+'">Bax</a><button class="abtn" onclick="admCar('+c.id+')">'+(hid?'Saytda göstər':'Gizlət')+'</button>':'')+'</div></div>'}).join('')}
 $('v-admin').innerHTML=h+'</div>'}
