/* AvtoLand.az — şirkət səhifəsi və şirkət kabineti */
var IC={phone:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
 pin:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
 back:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
 plus:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 cam:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/></svg>'};
function digits(x){return String(x||'').replace(/\D/g,'')}
function findCo(id){return DB.companies.filter(function(c){return c.id===id})[0]||null}

/* ---------- ŞİRKƏT SƏHİFƏSİ ---------- */
function renderCoPage(id){var co=findCo(id);if(!co||co.active===false){location.hash='#/';return}
 var cars=CARS.filter(function(c){return c.co===id}),tel=digits(co.phone),wa=digits(co.wa)||tel;
 var h='<div class="wrap" style="display:flex;flex-direction:column;gap:18px;padding-bottom:24px">'
 +'<div class="gtop2"><button class="rb" aria-label="'+t('back')+'" onclick="goBack()">'+IC.back+'</button></div>'
 +'<div class="cohero">'+coAv(co)+'<h1>'+esc2(co.name)+'</h1><p>'+esc2(vv(co.addr||'Bakı'))+' · '+nCars(cars.length)+'</p>'
 +(co.about?'<p class="coabout">'+esc2(co.about)+'</p>':'')
 +'<div class="coact">'
 +((tel||wa)?'<a class="ab-call" href="tel:+'+(tel||wa)+'">'+IC.phone+t('call')+'</a>':'')
 +'<a class="ab-wa" href="https://wa.me/'+wa+'?text='+encodeURIComponent(t('wa.co'))+'" target="_blank" rel="noopener">'+WA_SVG+'WhatsApp</a>'
 +'</div>'
 +(co.addr?'<a class="comap" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(co.addr+', Azərbaycan')+'" target="_blank" rel="noopener">'+IC.pin+t('map')+'</a>':'')
 +'</div>'
 +(cars.length?'<div class="grid">'+cars.map(carHTML).join('')+'</div>':'<p class="count" style="text-align:center;padding:24px 0">'+t('noCoCars')+'</p>')
 +'</div>';
 $('v-co').innerHTML=h}

/* ---------- ŞİRKƏT KABİNETİ ---------- */
var CB={tab:'cars',form:null,photos:[],msg:'',ok:false,confirm:null};
function cabCo(){var id=null;try{id=sessionStorage.getItem('al_co')}catch(e){}var c=id&&DB.companies.filter(function(x){return x.id===id})[0];return c&&c.active?c:null}
function cabOut(){try{sessionStorage.removeItem('al_co')}catch(e){}CB={tab:'cars',form:null,photos:[],msg:'',ok:false,confirm:null};renderCab()}
function myCars(co){return DB.cars.filter(function(c){return c.co===co.id})}
function saveDB2(){try{localStorage.setItem('al_db',JSON.stringify(DB))}catch(e){return false}syncData();return true}
function renderCab(){var co=cabCo(),lw=document.querySelector('#v-cab .cabwrap'),d=$('cabDash');if(!lw||!d)return;
 if(!co){lw.style.display='';d.style.display='none';d.innerHTML='';return}
 lw.style.display='none';d.style.display='';var en=CB.enter;CB.enter=false;d.classList.toggle('enter',!!en);var sf=CB.soft;CB.soft=false;d.classList.toggle('softin',!en&&!!sf);
 var cars=myCars(co),act=cars.filter(function(c){return c.status==='active'}).length,pen=cars.filter(function(c){return c.status==='pending'}).length,busy=cars.filter(function(c){return c.busy}).length;
 var h='<div class="cbhead">'+coAv(co,'sm')+'<span style="flex:1;min-width:0"><b>'+esc2(co.name)+'</b><small>'+t('cab.h').charAt(0)+t('cab.h').slice(1).toLocaleLowerCase(LANG==='az'?'az-AZ':undefined)+' · '+co.code+'</small></span><button class="abtn" onclick="cabOut()">'+t('d.logout')+'</button></div>'
 +'<div class="stat"><div><b>'+cars.length+'</b><small>'+t('d.total')+'</small></div><div><b>'+act+'</b><small>'+t('d.active')+'</small></div><div><b>'+pen+'</b><small>'+t('d.pending')+'</small></div></div>'+billNotice(co)
 
 if(CB.form){h+=carForm(co)}
 else{
  var pt=feeOn()||feeSoon();if(!pt&&CB.tab==='pay')CB.tab='cars';
  h+='<div class="seg" style="grid-template-columns:'+(pt?'1fr 1fr 1fr':'1fr 1fr')+'"><button class="'+(CB.tab==='cars'?'on':'')+'" onclick="CB.tab=\'cars\';CB.msg=\'\';CB.enter=true;renderCab()">'+t('d.cars')+'</button>'+(pt?'<button class="'+(CB.tab==='pay'?'on':'')+'" onclick="CB.tab=\'pay\';CB.msg=\'\';CB.enter=true;renderCab()">'+t('b.tab')+'</button>':'')+'<button class="'+(CB.tab==='profile'?'on':'')+'" onclick="CB.tab=\'profile\';CB.msg=\'\';CB.enter=true;renderCab()">'+t('d.profile')+'</button></div>';
  if(CB.msg)h+='<p class="cabmsg'+(CB.ok?' ok':'')+'" style="display:block;margin:0">'+esc2(CB.msg)+'</p>';
  if(CB.tab==='cars'){
   h+='<button class="btn-main" style="display:flex;align-items:center;justify-content:center;gap:8px" onclick="openCarForm(\'new\')">'+IC.plus+t('d.add')+'</button>';
   if(cars.length)h+='<div class="sech">'+U(t('d.myCars'))+' · '+cars.length+'</div>';
   h+=cars.length?cars.slice().reverse().map(function(c){var hold=billState(co)==='hold';var st=c.status==='active'?(hold?'<span class="badge pend">'+t('b.hold')+'</span>':'<span class="badge">'+t('d.active')+'</span>'):c.status==='rejected'?'<span class="badge off">'+t('d.rejected')+'</span>':'<span class="badge pend">'+t('d.pending')+'</span>';
    return '<div class="acard dcar"><div class="dcrow"><span class="dthumb">'+(pics(c)?'<img alt="" src="'+c.photos[0]+'">':IC.cam)+'</span><span style="flex:1;min-width:0"><b>'+esc2(carName(c))+', '+c.year+'</b><small>'+money(c.price)+' / '+t('perDay')+'</small></span>'+st+'</div>'
    +promoLine(c)+(c.status==='rejected'&&c.reason?'<p class="rjr">'+t('d.reason')+': '+esc2(c.reason)+'</p>':'')+'<div class="abtns"><button class="abtn'+(c.busy?' dark':'')+'" onclick="toggleBusy('+c.id+')">'+(c.busy?t('busy'):t('free'))+'</button><button class="abtn'+(CB.bk===c.id?' dark':'')+'" onclick="bkToggle('+c.id+')">'+t('rz.cab')+(bookings(c).length?' · '+bookings(c).length:'')+'</button><button class="abtn" onclick="openCarForm('+c.id+')">'+t('d.edit')+'</button>'+(c.status==='active'&&SET().promo?'<button class="abtn'+(CB.pr&&CB.pr.id===c.id?' dark':' gold')+'" onclick="cabPromo('+c.id+')">'+CROWN+(pubPromo(c)?t('d.extend'):promoEnded(c)?t('d.reorder'):t('d.promo'))+'</button>':'')+''+'<button class="abtn red" onclick="delCar('+c.id+')">'+(CB.confirm===c.id?t('d.delQ'):t('d.del'))+'</button></div>'+(CB.pr&&CB.pr.id===c.id?cabPromoPanel(co,c):'')+(CB.bk===c.id?bkPanel(c):'')+'</div>'}).join(''):'<p class="count" style="text-align:center;padding:20px 0">'+t('d.empty')+'</p>';
  }else if(CB.tab==='pay'){h+=payTab(co)}else{
   h+='<div class="acard">'+avaBlock(co)+'</div><form class="acard" onsubmit="return saveProfile(this)">'
   +fld2(t('phone'),'phone',co.phone,'type="tel" placeholder="+994 50 000 00 00"')
   +fld2('WhatsApp','wa',co.wa,'type="tel" placeholder="+994 50 000 00 00"')
   +fld2(t('p.addr'),'addr',co.addr,'maxlength="80"')
   +'<label class="afield">'+t('p.about')+'<textarea class="inp ta" name="about" maxlength="300" rows="4">'+esc2(co.about||'')+'</textarea></label>'
   +'<button class="btn-main" type="submit">'+t('d.save')+'</button></form>';
  }
 }
 h+='<div class="anote small">'+t('d.localNote')+'</div>';
 d.innerHTML=h}
function fld2(label,name,val,extra){return '<label class="afield">'+label+'<input class="inp" name="'+name+'" value="'+esc2(val||'')+'" '+(extra||'')+'></label>'}
function sel2(label,name,opts,val,lab){return '<label class="afield">'+label+'<select class="inp" name="'+name+'">'+opts.map(function(o){return '<option value="'+esc2(o)+'"'+(String(o)===String(val)?' selected':'')+'>'+esc2(lab?lab(o):o)+'</option>'}).join('')+'</select></label>'}
function clean2(x){return String(x||'').replace(/[<>"'`]/g,'').trim()}
function saveProfile(f){var co=cabCo();if(!co)return false;var e=f.elements;co.phone=clean2(e.phone.value);co.wa=clean2(e.wa.value);co.addr=clean2(e.addr.value)||'Bakı';co.about=clean2(e.about.value);
 CB.ok=saveDB2();CB.msg=CB.ok?t('f.saved'):t('f.full');renderCab();return false}
function bkCar(id){return DB.cars.filter(function(x){return x.id===id})[0]}
function bkToggle(id){CB.soft=true;CB.bk=CB.bk===id?null:id;renderCab()}
function bkPanel(c){var b=bookings(c);return '<div class="bkp">'+(b.length?b.map(function(x){return '<div class="bkit"><span>'+isoTxt(x.f)+' – '+isoTxt(x.t)+'</span><button onclick="bkDel('+c.id+',\''+x.f+'\',\''+x.t+'\')" aria-label="'+t('d.del')+'">×</button></div>'}).join(''):'<p class="rznote">'+t('rz.none')+'</p>')
 +'<div class="two"><label class="afield">'+t('rz.from')+'<input class="inp" type="date" id="bkf" min="'+isoDay(0)+'"></label><label class="afield">'+t('rz.to')+'<input class="inp" type="date" id="bkt" min="'+isoDay(0)+'"></label></div><button class="abtn blue" onclick="bkAdd('+c.id+')">'+t('rz.add')+'</button></div>'}
function bkAdd(id){var f=$('bkf').value,to=$('bkt').value,c=bkCar(id);if(!f||!to||to<=f||to<isoDay(0)){toast(t('rz.err'));return}
 if(bookings(c).some(function(b){return f<b.t&&to>b.f})){toast(t('rz.over'));return}
 (c.bookings=c.bookings||[]).push({f:f,t:to});saveDB2();CB.soft=true;renderCab()}
function bkDel(id,f,to){var c=bkCar(id);c.bookings=(c.bookings||[]).filter(function(b){return !(b.f===f&&b.t===to)});saveDB2();CB.soft=true;renderCab()}
function engList(cur){var a=[''];for(var i=10;i<=60;i++)a.push((i/10).toFixed(1)+' L');a.push('6.2 L','6.3 L','6.5 L','6.7 L');if(cur&&a.indexOf(cur)<0)a.push(cur);return a}
function engNorm(x){var m=String(x||'').replace(',','.').match(/\d+(\.\d+)?/);return m?(+m[0]).toFixed(1)+' L':''}
function carMiss(f){var e=f.elements,el=e.fuel.value==='Elektrik',bad=[];['color','eng','hp'].forEach(function(n){var m=!(n==='eng'&&el)&&!(n==='hp'?parseInt(e[n].value,10)>0:e[n].value);e[n].classList.toggle('miss',m);if(m)bad.push(e[n])});return bad}
function toggleBusy(id){CB.soft=true;var c=DB.cars.filter(function(x){return x.id===id})[0];if(!c)return;c.busy=!c.busy;saveDB2();renderCab()}
function delCar(id){CB.soft=true;if(CB.confirm!==id){CB.confirm=id;renderCab();return}DB.cars=DB.cars.filter(function(x){return x.id!==id});CB.confirm=null;saveDB2();renderCab()}
function carLimit(co){return 1e9}
function cabPromo(id){var c=DB.cars.filter(function(x){return x.id===id})[0];CB.pr=CB.pr&&CB.pr.id===id?null:{id:id,t:promoOf(c)||promoEnded(c)||'vip',d:30,n:1};renderCab()}
function cabPromoSel(k,v){CB.pr[k]=v;renderCab()}
function cabPromoPanel(co,c){var s=CB.pr,T=PROMO[s.t],sum=T.d[s.d],nm=s.t==='prem'?'Premium':'VIP';var nw=s.n;s.n=0;
 var msg=t(promoHas(c,s.t)?'wa.promoExt':'wa.promo').replace('{co}',co.name).replace('{car}',carName(c)+', '+c.year).replace('{p}',nm).replace('{n}',s.d).replace('{sum}',sum);
 return '<div class="ppanel'+(nw?' pin':'')+'"><div class="pchips"><button class="pchip'+(s.t==='vip'?' on':'')+'" onclick="cabPromoSel(\'t\',\'vip\')"><span class="pct">'+ICV+'VIP</span><small>'+t('d.vipD')+'</small></button><button class="pchip gold'+(s.t==='prem'?' on':'')+'" onclick="cabPromoSel(\'t\',\'prem\')"><span class="pct">'+ICP+'PREMIUM</span><small>'+t('d.premD')+'</small></button></div>'
 +'<div class="pchips p4">'+PDAYS.map(function(n){var sv=promoSave(s.t,n);return '<button class="pchip'+(s.t==='prem'?' gold':'')+(s.d===n?' on':'')+'" onclick="cabPromoSel(\'d\','+n+')">'+t('d.days').replace('{n}',n)+(sv?'<em class="sv">−'+sv+'%</em>':'')+'<small>'+T.d[n]+' ₼</small></button>'}).join('')+'</div>'
 +(promoSave(s.t,s.d)?'<p class="svnote">'+t('d.saveNote').replace('{x}',Math.round((T.d[1]*s.d-sum)*100)/100)+'</p>':'')
 +'<button class="btn-main paybtn" onclick="cabPay(\'promo\')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/></svg>'+(promoHas(c,s.t)?t('d.extend'):t('d.pay'))+' · '+sum+' ₼</button></div>'}
function openCarForm(id){if(id!=='new')setTimeout(function(){var f=document.querySelector('form.acard.new');if(f)carMiss(f)},0);if(id==='new'){var co=cabCo();if(co&&myCars(co).length>=carLimit(co)){CB.msg=t('d.limit');CB.ok=false;renderCab();window.scrollTo({top:0,behavior:'smooth'});return}}CB.enter=true;CB.form=id;CB.msg='';CB.confirm=null;var c=id==='new'?null:DB.cars.filter(function(x){return x.id===id})[0];CB.photos=c&&c.photos?c.photos.slice():[];renderCab();window.scrollTo({top:0,behavior:'smooth'})}
function carForm(co){var c=CB.form==='new'?{brand:'Toyota',model:'',year:new Date().getFullYear(),cls:'Sedan',tr:'Avtomat',fuel:'Benzin',seats:5,eng:'',price:'',dep:100,age:21,exp:2,km:250,del:false}:DB.cars.filter(function(x){return x.id===CB.form})[0];
 var yrs=[];for(var y=new Date().getFullYear()+1;y>=2005;y--)yrs.push(y);
 return '<form class="acard new" onsubmit="return saveCar(this)" oninput="if(this.querySelector(\'.miss\'))carMiss(this)"><h4>'+(CB.form==='new'?t('d.newCar'):t('d.editCar'))+'</h4>'
 +'<div class="afield">'+t('f.photos')+'<div class="pstrip" id="pstrip">'+photoStrip()+'</div></div>'
 +'<div class="two">'+sel2(t('f.brand'),'brand',BRANDS.map(function(b){return b.n}),c.brand)+fld2(t('f.model'),'model',c.model,'maxlength="30" placeholder="Camry"')+'</div>'
 +'<div class="two">'+sel2(t('year'),'year',yrs,c.year)+fld2(t('priceDayCur'),'price',c.price,'type="number" inputmode="numeric" min="1"')+'</div>'
 +'<div class="two">'+sel2(t('class'),'cls',CLASSES,c.cls,vv)+sel2(t('trans'),'tr',TRANS,c.tr,vv)+'</div>'
 +'<div class="two">'+sel2(t('fuel'),'fuel',['Benzin','Dizel','Hibrid','Elektrik','Qaz'],c.fuel,vv)+sel2(t('seats'),'seats',[2,4,5,7,8,9],c.seats)+'</div>'
 +'<div class="two">'+sel2(t('color')+' *','color',[''].concat(Object.keys(COLORS)),c.color||'',function(o){return o?vv(o):t('f.pick')})+fld2(t('hp')+' *','hp',c.hp||'','type="number" inputmode="numeric" min="0" max="2000" placeholder="150"')+'</div>'
 +'<div class="two">'+sel2(t('eng')+' *','eng',engList(engNorm(c.eng)),engNorm(c.eng),function(o){return o||t('f.pick')})+fld2(t('dep')+', ₼','dep',c.dep,'type="number" inputmode="numeric" min="0"')+'</div>'
 +'<div class="two">'+fld2(t('minAge'),'age',c.age,'type="number" inputmode="numeric" min="18"')+fld2(t('exp'),'exp',c.exp,'type="number" inputmode="numeric" min="0"')+'</div>'
 +'<div class="two">'+fld2(t('km')+', '+t('u.km'),'km',c.km,'type="number" inputmode="numeric" min="0"')+sel2(t('del'),'del',['1','0'],c.del?'1':'0',function(o){return o==='1'?t('yes'):t('no')})+'</div>'
 +(CB.msg?'<p class="cabmsg" style="display:block;margin:0">'+esc2(CB.msg)+'</p>':'')
 +'<div class="abtns"><button class="abtn blue" type="submit">'+t('d.save')+'</button><button class="abtn" type="button" onclick="CB.form=null;CB.msg=\'\';CB.photos=[];CB.enter=true;renderCab()">'+t('d.cancel')+'</button></div></form>'}
function photoStrip(){return CB.photos.map(function(p,i){return '<span class="pth"><img alt="" src="'+p+'"><button type="button" aria-label="'+t('d.del')+'" onclick="CB.photos.splice('+i+',1);$(\'pstrip\').innerHTML=photoStrip()">×</button></span>'}).join('')
 +(CB.photos.length<6?'<label class="padd">'+IC.cam+'<small>'+t('f.addPhoto')+'</small><input type="file" accept="image/*" multiple hidden onchange="addPhotos(this)"></label>':'')}
function addPhotos(inp){var files=[].slice.call(inp.files||[]).slice(0,6-CB.photos.length);var left=files.length;if(!left)return;
 files.forEach(function(f){var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){var M=1000,w=im.width,h=im.height,k=Math.min(1,M/Math.max(w,h));var cv=document.createElement('canvas');cv.width=Math.round(w*k);cv.height=Math.round(h*k);var cx=cv.getContext('2d');cx.drawImage(im,0,0,cv.width,cv.height);
   if(CB.photos.length<6)CB.photos.push(cv.toDataURL('image/jpeg',.72));if(--left===0)$('pstrip').innerHTML=photoStrip()};im.onerror=function(){if(--left===0)$('pstrip').innerHTML=photoStrip()};im.src=rd.result};rd.readAsDataURL(f)});inp.value=''}
function saveCar(f){var co=cabCo();if(!co)return false;var e=f.elements,num=function(n,d){var v=parseInt(e[n].value,10);return isNaN(v)?d:v};
 var d={wm:1,color:e.color.value,brand:e.brand.value,model:clean2(e.model.value),year:num('year',2020),cls:e.cls.value,tr:e.tr.value,fuel:e.fuel.value,seats:num('seats',5),eng:clean2(e.eng.value),hp:Math.max(0,parseInt(e.hp.value,10)||0)||'',price:num('price',0),dep:num('dep',0),age:num('age',21),exp:num('exp',0),km:num('km',0),del:e.del.value==='1',photos:CB.photos.slice()};
 var miss=carMiss(f);if(miss.length){toast(t('f.miss'));miss[0].scrollIntoView({block:'center',behavior:'smooth'});return false}
 if(!d.model||!d.price){CB.msg=t('f.req');renderCab();return false}
 var c;if(CB.form==='new'){c={id:Date.now(),co:co.id,status:'pending',busy:false,created:Date.now()};DB.cars.push(c)}else{c=DB.cars.filter(function(x){return x.id===CB.form})[0];if(c.status==='rejected')c.status='pending'}
 for(var k in d)c[k]=d[k];
 var wasNew=CB.form==='new';
 if(!saveDB2()){CB.msg=t('f.full');if(wasNew)DB.cars.pop();renderCab();return false}
 CB.form=null;CB.photos=[];CB.ok=true;CB.enter=true;CB.msg=wasNew?t('f.sent'):t('f.saved');renderCab();return false}

/* app.js-dən sonra yükləndiyi üçün cari səhifəni yenidən göstər */
if(/^#\/(kabinet|sirket)/.test(location.hash))route(true);

/* ---------- ELAN HAQQI: bir ümumi hesab ---------- */
function cardI(){return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="M2 10h20M6 15h4"/></svg>'}
function billMsg(co){return t('b.wa').replace('{co}',co.name).replace('{n}',billCount(co)).replace('{sum}',billSum(co))}
function billNotice(co){var st=billState(co),s=SET(),u=billUntil(co),sum=billSum(co),btn='<button class="abtn blue" onclick="CB.tab=\'pay\';CB.enter=true;renderCab()">'+t('b.open')+'</button>';
 if(feeSoon())return '<div class="bnote info"><span class="bic">'+cardI()+'</span><span><b>'+t('b.soonT').replace('{d}',dmy(s.feeFrom))+'</b><small>'+t('b.soonP').replace('{d}',dmy(s.feeFrom)).replace('{fee}',FEE)+'</small></span></div>';
 if(st==='soon')return '<div class="bnote info"><span class="bic">'+cardI()+'</span><span><b>'+t('b.remT').replace('{n}',daysLeft(u)).replace('{sum}',sum)+'</b><small>'+(co.bill&&co.bill.auto?t('b.remAuto'):t('b.remP').replace('{d}',dmy(u)))+'</small>'+btn+'</span></div>';
 if(st==='due')return '<div class="bnote warn"><span class="bic">'+cardI()+'</span><span><b>'+t('b.dueT').replace('{sum}',sum)+'</b><small>'+t('b.dueP').replace('{d}',dmy(u+GRACE*DAY))+'</small>'+btn+'</span></div>';
 if(st==='hold')return '<div class="bnote bad"><span class="bic">'+cardI()+'</span><span><b>'+t('b.holdT')+'</b><small>'+t('b.holdP').replace('{sum}',sum)+'</small>'+btn+'</span></div>';
 return ''}
function payTab(co){var st=billState(co),s=SET(),n=billCount(co),sum=billSum(co),u=billUntil(co),auto=!!(co.bill&&co.bill.auto);
 var lbl={off:t('b.stSoon').replace('{d}',dmy(s.feeFrom)),none:t('b.stNone'),ok:t('b.stOk').replace('{d}',dmy(u)),soon:t('b.stSoonPay').replace('{d}',dmy(u)),due:t('b.stDue'),hold:t('b.stHold')}[st];
 var cls={ok:'',none:'',off:'',soon:' pend',due:' pend',hold:' off'}[st];
 var h='<div class="acard bill"><div class="bl1"><small>'+t('b.month')+'</small><span class="badge'+cls+'">'+lbl+'</span></div><b class="bsum">'+sum+' ₼<span> / '+t('b.mo')+'</span></b>'
 +'<div class="bkrow"><span>'+t('b.active')+'</span><b>'+n+' × '+FEE+' ₼</b></div>'
 +'<div class="bkrow"><span>'+t('b.next')+'</span><b>'+dmy(st==='off'?s.feeFrom:u)+'</b></div>'
 +'<p class="bhint">'+t('b.hint')+'</p>'
 +(st!=='off'&&st!=='ok'&&st!=='none'?'<button class="btn-main paybtn" onclick="cabPay(\'bill\')">'+cardI()+t('b.payAll')+' · '+sum+' ₼</button><p class="paynote">Apple Pay · Google Pay · '+t('d.card')+'</p><a class="walink" target="_blank" rel="noopener" href="https://wa.me/'+CONTACT.wa.replace(/\D/g,'')+'?text='+encodeURIComponent(billMsg(co))+'">'+t('b.payWa')+'</a>':'')
 +'</div>'
 +'<div class="acard"><label class="swrow"><span><b>'+t('b.auto')+'</b><small>'+t('b.autoP')+'</small></span><input type="checkbox" class="sw" '+(auto?'checked':'')+' onchange="cabAuto(this.checked)"></label></div>';
 var ps=(DB.pays||[]).filter(function(p){return p.co===co.id}).sort(function(a,b){return b.at-a.at});
 h+='<div class="sech">'+U(t('b.hist'))+'</div>'+(ps.length?'<div class="acard">'+ps.slice(0,12).map(function(p){return '<div class="bkrow"><span>'+dmy(p.at)+' · '+(p.what==='bill'?t('b.histBill').replace('{n}',p.n||0):esc2(p.what))+'</span><b>'+p.sum+' ₼</b></div>'}).join('')+'</div>':'<p class="count" style="text-align:center;padding:14px 0">'+t('b.histEmpty')+'</p>');
 return h}
function cabAuto(v){var co=cabCo();if(!co)return;co.bill=co.bill||{};co.bill.auto=!!v;saveDB2();toast(v?t('b.autoOn'):t('b.autoOff'))}

/* ---------- ÖDƏNİŞ AXINI: ödəniş olan kimi hər şey avtomatik aktivləşir ---------- */
var PAY_LIVE=false; /* ödəniş şirkəti qoşulanda true olacaq */
function payActivate(co,kind,info){var now=Date.now();DB.pays=DB.pays||[];
 if(kind==='bill'){billPay(co,info.sum);if(co.sample)DB.pays[DB.pays.length-1].sample=true}
 else{var c=DB.cars.filter(function(x){return x.id===info.id})[0];if(!c)return;applyPromo(c,info.t,info.d);DB.pays.push({at:now,co:co.id,car:c.id,what:PROMO[info.t].n+' · '+info.d+' gün',sum:info.sum,sample:!!co.sample})}
 saveDB2()}
function cabPay(kind){var co=cabCo();if(!co)return;var info;
 if(kind==='bill')info={sum:billSum(co)};else{var s=CB.pr;info={id:s.id,t:s.t,d:s.d,sum:PROMO[s.t].d[s.d]}}
 if(!PAY_LIVE){toast(t('d.paySoon'));return}
 paySheet(co,kind,info)}
function paySheet(co,kind,info){var w=document.getElementById('paysh');if(!w){w=document.createElement('div');w.id='paysh';document.body.appendChild(w)}
 var ttl=kind==='bill'?t('b.month')+' · '+billCount(co)+' × '+FEE+' ₼':(info.t==='prem'?'Premium':'VIP')+' · '+t('d.days').replace('{n}',info.d);
 var m=function(ic,n){return '<button class="pmeth" onclick="payGo(this)">'+ic+'<span>'+n+'</span></button>'};
 w.innerHTML='<div class="pshade" onclick="payClose()"></div><div class="pbox"><i class="pgrab"></i><small>'+esc2(co.name)+'</small><b class="psum">'+info.sum+' ₼</b><p class="pttl">'+ttl+'</p>'
 +m('<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.9-.9-3-.8-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.5 1.3-2.6-.1 0-2.5-.9-2.5-3.8zM14.1 5.8c.6-.8 1.1-1.8 1-2.8-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.7-1 2.7 1 .1 2-.5 2.7-1.3z"/></svg>','Apple Pay')
 +m('<svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.3-.2-1.9H12v3.6h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.2z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.4 14a6 6 0 0 1 0-3.9V7.4H3.1a10 10 0 0 0 0 9.1z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4l3.3 2.6C7.2 7.7 9.4 6 12 6z"/></svg>','Google Pay')
 +m(cardI(),t('d.card'))
 +'<button class="pcancel" onclick="payClose()">'+t('d.cancel')+'</button></div>';
 w._k={co:co.id,kind:kind,info:info};requestAnimationFrame(function(){w.classList.add('on')})}
function payClose(){var w=document.getElementById('paysh');if(w)w.classList.remove('on')}
function payGo(btn){var w=document.getElementById('paysh'),k=w._k;w.querySelectorAll('.pmeth').forEach(function(b){b.disabled=true});btn.classList.add('busy');
 setTimeout(function(){var co=findCo(k.co);payActivate(co,k.kind,k.info);var b=w.querySelector('.pbox');b.innerHTML='<span class="pok"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span><b class="psum" style="font-size:20px">'+t('b.paidT')+'</b><p class="pttl">'+(k.kind==='bill'?t('b.paidBill').replace('{d}',dmy(co.bill.until)):t('b.paidPromo').replace('{d}',dmy(pr(DB.cars.filter(function(x){return x.id===k.info.id})[0],k.info.t).until)))+'</p>';
  CB.pr=null;CB.soft=true;renderCab();setTimeout(payClose,1700)},900)}

/* ---------- ŞİRKƏTLƏR SİYAHISI ---------- */
function renderCoList(){try{syncData()}catch(e){}var ids={};var list=DB.companies.filter(function(x){return x&&x.active!==false&&x.name&&!ids[x.id]&&(ids[x.id]=1)}).sort(function(a,b){var na=CARS.filter(function(c){return c.co===a.id}).length,nb=CARS.filter(function(c){return c.co===b.id}).length;return nb-na||a.name.localeCompare(b.name)});
 var h='<div class="wrap" style="display:flex;flex-direction:column;gap:18px;padding-bottom:24px">'
 +'<div class="cotop"><button class="rb" style="background:var(--soft);flex:none" aria-label="'+t('back')+'" onclick="goBack()">'+IC.back+'</button><h1>'+t('coList')+'</h1></div>'
 +(list.length?'<div class="colist">'+list.map(function(co){var n=CARS.filter(function(c){return c.co===co.id}).length;return '<button class="coitem" onclick="location.hash=\'#/sirket/'+co.id+'\'">'+coAv(co,'lg colg')+'<span style="flex:1;min-width:0"><b>'+esc2(co.name)+'</b><small>'+esc2(vv(co.addr||'Bakı'))+' · '+nCars(n)+'</small></span>'+CHEV+'</button>'}).join('')+'</div>':'<p class="count" style="text-align:center;padding:30px 0">'+t('soon')+'</p>')
 +'</div>';
 $('v-co').innerHTML=h}
