/* AvtoLand.az */
/* Əlaqə məlumatları — boş olanlar «Tezliklə» kimi göstərilir */
var CONTACT={wa:'+994 55 391 20 20',phone:'',instagram:'',email:'info@avtoland.az'};

var DEFAULT_CO=[];
var ALL_CARS=[];
var CMP=[];try{CMP=JSON.parse(localStorage.getItem('al_cmp'))||[]}catch(e){}
var SCALE='<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M0.00,13.59 0.09,14.55 0.30,14.98 0.39,15.38 0.78,15.99 1.35,16.60 1.87,16.99 2.53,17.34 3.70,17.60 4.79,17.55 5.66,17.34 6.36,16.99 7.19,16.29 7.58,15.81 7.93,15.20 8.23,14.03 8.23,13.55 7.84,12.41 7.67,12.15 7.54,11.54 7.01,10.41 6.88,9.76 6.62,9.36 6.49,8.75 5.92,7.45 5.84,7.01 5.23,5.58 5.14,5.14 4.88,4.66 4.70,3.96 5.05,3.79 10.58,3.79 10.80,3.92 10.89,4.18 10.85,16.42 10.24,17.03 9.76,17.86 9.50,18.03 7.14,17.99 6.40,18.25 5.97,19.03 5.97,20.65 6.10,20.82 6.27,20.86 17.90,20.82 18.03,20.65 17.99,18.90 17.90,18.64 17.55,18.25 17.03,18.03 14.50,18.03 14.16,17.73 13.89,17.21 13.15,16.42 13.11,4.09 13.24,3.88 13.46,3.79 18.90,3.79 19.08,3.83 19.25,4.05 19.17,4.53 18.86,5.14 18.73,5.71 18.51,6.10 18.38,6.62 18.21,6.88 18.08,7.49 17.47,8.89 17.38,9.41 17.12,9.84 17.03,10.28 16.81,10.63 16.68,11.24 16.42,11.72 16.29,12.33 16.07,12.68 15.99,13.15 15.77,13.55 15.77,14.03 16.07,15.16 16.73,16.20 17.60,16.94 18.60,17.42 18.86,17.42 19.43,17.60 20.43,17.60 21.52,17.29 21.82,17.07 22.13,16.99 22.65,16.60 23.56,15.46 24.00,14.11 23.96,13.24 23.70,12.85 23.56,12.24 23.35,11.85 23.22,11.32 23.00,10.98 22.95,10.63 22.34,9.15 22.21,8.54 21.95,8.15 21.87,7.67 21.60,7.14 21.47,6.58 21.26,6.23 21.17,5.75 20.91,5.27 20.78,4.75 20.56,4.36 20.47,3.88 20.21,3.35 19.91,3.14 3.96,3.18 3.83,3.31 3.57,3.92 3.40,4.66 3.18,4.97 2.79,6.23 2.13,7.80 2.09,8.15 1.83,8.58 1.66,9.32 1.44,9.67 1.35,10.15 1.09,10.63 1.00,11.06 0.78,11.46 0.30,12.94ZM19.86,4.97 20.04,4.97 20.17,5.14 20.25,5.53 20.52,6.05 20.60,6.53 21.21,7.97 21.30,8.45 21.56,8.89 21.65,9.36 21.95,10.02 22.08,10.54 22.26,10.80 22.39,11.37 22.61,11.72 22.74,12.28 23.00,12.81 23.04,13.02 22.82,13.28 16.94,13.28 16.73,13.11 16.73,12.85 16.99,12.41 17.38,11.15 17.64,10.67 17.81,9.93 18.03,9.63 18.16,9.06 18.34,8.80 18.38,8.49 18.77,7.58 19.17,6.36 19.38,6.01 19.47,5.49 19.64,5.14ZM4.05,4.92 4.18,4.97 4.44,5.27 4.57,5.84 5.18,7.27 5.27,7.75 5.49,8.10 5.66,8.80 5.79,8.97 6.05,9.80 6.23,10.11 6.36,10.67 6.84,11.76 7.06,12.59 7.27,12.85 7.27,13.15 7.10,13.28 1.18,13.28 1.00,13.11 1.00,12.81 1.66,11.24 1.79,10.63 2.00,10.24 2.09,9.84 2.31,9.50 2.40,9.06 2.70,8.41 3.14,7.01 3.35,6.66 3.83,5.10Z"/></svg>';
var DOCI='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h9a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M10 8h6M10 12h6M10 16h4"/><path d="M6 6H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2"/></svg>';
var CMPI='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v18M16 3v18"/><path d="M4 8l4-4 4 4M12 16l4 4 4-4"/></svg>';
var PROMO={vip:{n:'VIP',d:{1:1,5:4,15:9,30:15}},prem:{n:'Premium',d:{1:3,5:9,15:19,30:29}}};var PDAYS=[1,5,15,30];
function promoSave(t,d){var P=PROMO[t].d;return d===1?0:Math.round((1-P[d]/(P[1]*d))*100)}
function promoMig(c){if(c&&c.promo){c.promos=c.promos||{};if(c.promo.t&&!c.promos[c.promo.t])c.promos[c.promo.t]={until:c.promo.until,since:c.promo.since||c.promo.until};delete c.promo}return c}
function pr(c,t){promoMig(c);return c&&c.promos&&c.promos[t]||null}
function promoHas(c,t){var p=pr(c,t);return !!(p&&p.until>Date.now())}
function promoTypes(c){return ['prem','vip'].filter(function(t){return promoHas(c,t)})}
function promoRank(c){return (promoHas(c,'prem')?2:0)+(promoHas(c,'vip')?1:0)}
function applyPromo(c,t,d){promoMig(c);c.promos=c.promos||{};var now=Date.now(),on=promoHas(c,t),p=c.promos[t];c.promos[t]={until:(on?p.until:now)+d*DAY,since:on&&p.since?p.since:now};return c.promos[t]}
function promoEndedT(c,t){var p=pr(c,t);return !!(p&&p.until<=Date.now()&&Date.now()-p.until<7*DAY)}
function promoEnded(c){return ['prem','vip'].filter(function(t){return promoEndedT(c,t)&&!promoHas(c,t)})[0]||null}
function promoLine(c){var nm=function(x){return x==='prem'?ICP+'Premium':ICV+'VIP'};
 return ['prem','vip'].map(function(p){var q=pr(c,p);if(!q)return '';if(q.until>Date.now()){var n=daysLeft(q.until),soon=n<=2;return '<div class="promoln '+p+(soon?' soon':'')+'"><b>'+nm(p)+'</b><span>'+t('d.until').replace('{d}',dmy(q.until))+' · '+(soon?t('d.soon'):t('d.daysLeft').replace('{n}',n))+'</span></div>'}
 if(promoEndedT(c,p))return '<div class="promoln end"><b>'+nm(p)+'</b><span>'+t('d.endedP').replace('{d}',dmy(q.until))+'</span></div>';return ''}).join('')}
var DAY=864e5;
var CROWN2='<svg width="18" height="18" viewBox="0 0 24 24" fill="#2B1D00"><path d="M3 18h18l-1.5-10-5 4L12 5l-2.5 7-5-4z"/></svg>';
var CROWN='<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18l-1.5-10-5 4L12 5l-2.5 7-5-4z"/></svg>';
var ICP='<span class="pic"><svg width="10" height="10" viewBox="2 1.5 20 20" fill="currentColor"><path d="M3 18h18l-1.5-10-5 4L12 5l-2.5 7-5-4z"/></svg></span>';
var ICV='<span class="pic v"><svg width="9" height="9" viewBox="1 0.5 22 22" fill="currentColor"><path d="M12 2l3 7h7l-5.5 4.5 2 7.5L12 16.5 5.5 21l2-7.5L2 9h7z"/></svg></span>';
var BRANDS=[{n:'Acura',f:'acura'},{n:'Alfa Romeo',f:'alfa-romeo'},{n:'Audi',f:'audi'},{n:'Avatr',f:'avatr'},{n:'BAIC',f:'baic-motor'},{n:'Bentley',f:'bentley'},{n:'BMW',f:'bmw'},{n:'BYD',f:'byd'},{n:'Cadillac',f:'cadillac'},{n:'Changan',f:'changan'},{n:'Chery',f:'chery'},{n:'Chevrolet',f:'chevrolet'},{n:'Chrysler',f:'chrysler'},{n:'Citroën',f:'citroen'},{n:'Cupra',f:'cupra'},{n:'Daewoo',f:'daewoo'},{n:'Deepal',f:'deepal'},{n:'Dodge',f:'dodge'},{n:'Dongfeng',f:'dongfeng'},{n:'Exeed',f:'exeed'},{n:'FAW',f:'faw'},{n:'Ferrari',f:'ferrari'},{n:'Fiat',f:'fiat'},{n:'Ford',f:'ford'},{n:'GAC',f:'gac-group'},{n:'GAZ',f:'gaz'},{n:'Geely',f:'geely'},{n:'Genesis',f:'genesis'},{n:'GMC',f:'gmc'},{n:'Great Wall',f:'great-wall'},{n:'Haval',f:'haval'},{n:'Honda',f:'honda'},{n:'Hongqi',f:'hongqi'},{n:'Hummer',f:'hummer'},{n:'Hyundai',f:'hyundai'},{n:'Infiniti',f:'infiniti'},{n:'Iran Khodro',f:'ikco'},{n:'Isuzu',f:'isuzu'},{n:'JAC',f:'jac'},{n:'Jaecoo',f:'jaecoo'},{n:'Jaguar',f:'jaguar'},{n:'Jeep',f:'jeep'},{n:'Jetour',f:'jetour'},{n:'Kaiyi',f:'kaiyi'},{n:'Kia',f:'kia'},{n:'Lada',f:'lada'},{n:'Lamborghini',f:'lamborghini'},{n:'Land Rover',f:'land-rover'},{n:'Leapmotor',f:'leapmotor'},{n:'Lexus',f:'lexus'},{n:'Li Auto',f:'li-auto'},{n:'Lifan',f:'lifan'},{n:'Lincoln',f:'lincoln'},{n:'Lynk & Co',f:'lynk-and-co'},{n:'Maserati',f:'maserati'},{n:'Maybach',f:'maybach'},{n:'Mazda',f:'mazda'},{n:'Mercedes-Benz',f:'mercedes-benz'},{n:'MG',f:'mg'},{n:'Mini',f:'mini'},{n:'Mitsubishi',f:'mitsubishi'},{n:'Nissan',f:'nissan'},{n:'Omoda',f:'omoda'},{n:'Opel',f:'opel'},{n:'Peugeot',f:'peugeot'},{n:'Polestar',f:'polestar'},{n:'Porsche',f:'porsche'},{n:'RAM',f:'ram'},{n:'Renault',f:'renault'},{n:'Rolls-Royce',f:'rolls-royce'},{n:'Saipa',f:'saipa'},{n:'SEAT',f:'seat'},{n:'Skoda',f:'skoda'},{n:'Smart',f:'smart'},{n:'SsangYong',f:'ssangyong'},{n:'Subaru',f:'subaru'},{n:'Suzuki',f:'suzuki'},{n:'Tank',f:'tank'},{n:'Tesla',f:'tesla'},{n:'Toyota',f:'toyota'},{n:'UAZ',f:'uaz'},{n:'Volkswagen',f:'volkswagen'},{n:'Volvo',f:'volvo'},{n:'Voyah',f:'voyah'},{n:'Zeekr',f:'zeekr'}];
/* ---------- MƏLUMAT BAZASI (hələlik cihazda) ---------- */
function genCode(){var c;do{c=String(10000000+Math.floor(Math.random()*90000000))}while(DB&&DB.companies.some(function(x){return x.code===c}));return c}
function genPass(){var a='abcdefghjkmnpqrstuvwxyz23456789',r=new Uint32Array(8),p='';crypto.getRandomValues(r);for(var i=0;i<8;i++)p+=a[r[i]%a.length];return p}
var DB=null;try{DB=JSON.parse(localStorage.getItem('al_db'))}catch(e){}
if(!DB||!Array.isArray(DB.companies)){DB={companies:[],hidden:[]};DEFAULT_CO.forEach(function(c){c.code=genCode();c.pass=genPass();c.wa='';c.active=true;c.created=Date.now();DB.companies.push(c)})}
if(!Array.isArray(DB.hidden))DB.hidden=[];if(!Array.isArray(DB.cars))DB.cars=[];
if((DB.v||0)<3){DB.companies=DB.companies.filter(function(c){return ['a','b','c','d'].indexOf(c.id)<0});DB.hidden=[];DB.v=3}
function saveDB(){try{localStorage.setItem('al_db',JSON.stringify(DB))}catch(e){}syncData()}
var COMPANIES=[],CARS=[];
(function(){delete DB.demoOn;DB.pays=(DB.pays||[]).filter(function(p){return !p.sample&&p.co!=='s1'&&p.co!=='s2'&&p.co!=='s3'});if(DB.cars.some(function(c){return c.sample})||DB.companies.some(function(c){return c.sample})){DB.companies=DB.companies.filter(function(c){return !c.sample});DB.cars=DB.cars.filter(function(c){return !c.sample});try{localStorage.setItem('al_db',JSON.stringify(DB))}catch(e){}}})();
(function(){var ch=false;DB.cars.forEach(function(c){if(c.sample&&c.photos&&c.photos.length){c.photos=[];ch=true}});if(ch)try{localStorage.setItem('al_db',JSON.stringify(DB))}catch(e){}})();
(function(){var d=DB.companies.filter(function(c){return c.id==='demo'}).map(function(c){return c.id});if(d.length){DB.companies=DB.companies.filter(function(c){return d.indexOf(c.id)<0});DB.cars=DB.cars.filter(function(c){return d.indexOf(c.co)<0})}})();
/* ---- Elan yerləşdirmə haqqı yoxdur (ləğv edilib) ---- */
var FEE=10,GRACE=0;
function SET(){if(!DB.set)DB.set={fee:false,feeFrom:0,promo:true};return DB.set}
function feeOn(){return false}
function feeSoon(){return false}
function nextFirst(ts){var d=new Date(ts);return new Date(d.getFullYear(),d.getMonth()+1,1).getTime()}
function billUntil(co){return Math.max(co.bill&&co.bill.until||0,SET().feeFrom||0)}
function billCount(co){return DB.cars.filter(function(c){return c.co===co.id&&c.status==='active'}).length}
function billSum(co){return billCount(co)*FEE}
function billState(co){if(!feeOn())return 'off';if(!billCount(co))return 'none';var u=billUntil(co),n=Date.now();if(n<u-3*864e5)return 'ok';if(n<u)return 'soon';if(n<u+GRACE*864e5)return 'due';return 'hold'}
function billPay(co,sum){var n=Date.now(),u=billUntil(co),base=n<u+GRACE*864e5?Math.max(u,SET().feeFrom||n):n;if(base<n&&u<n-GRACE*864e5)base=n;co.bill=co.bill||{};co.bill.until=nextFirst(base);DB.pays=DB.pays||[];DB.pays.push({at:n,co:co.id,car:null,what:'bill',sum:sum,n:billCount(co)})}
function syncData(){COMPANIES=DB.companies.filter(function(c){return c&&c.active!==false});CARS=ALL_CARS.concat(DB.cars.filter(function(c){return c.status==='active'})).filter(function(c){return DB.hidden.indexOf(c.id)<0&&COMPANIES.some(function(x){return x.id===c.co&&billState(x)!=='hold'})})}
syncData();try{localStorage.setItem('al_db',JSON.stringify(DB))}catch(e){}
var TOP=['Hyundai','Kia','Toyota','Chevrolet','Mercedes-Benz','Changan','Nissan','BMW'];
var CLASSES=['Ekonom','Sedan','SUV','Biznes','Minivan'],TRANS=['Avtomat','Mexanika'];
var COLORS={'Ağ':'#FFFFFF','Qara':'#111111','Gümüşü':'#C4C8CE','Boz':'#7B8089','Göy':'#1D4ED8','Mavi':'#60A5FA','Qırmızı':'#DC2626','Bordo':'#7F1D1D','Yaşıl':'#16A34A','Qəhvəyi':'#7C4A2D','Bej':'#D9C3A0','Sarı':'#FACC15','Narıncı':'#F97316','Bənövşəyi':'#7C3AED'};
function cdot(c){return '<i class="cdot" style="background:'+(COLORS[c]||'transparent')+'"></i>'}
var SORTS=['new','cheap','exp'];
var QUICK=[['','50','q.50'],['50','100','']];
var S={companies:[],brands:[],models:[],classes:[],trans:[],colors:[],pmin:'',pmax:'',sort:'new'};var BV=null;
var FAV=[];try{FAV=JSON.parse(localStorage.getItem('fav')||'[]')}catch(e){}
if(!Array.isArray(FAV))FAV=[];

/* ---------- DİL ---------- */
var LANG='az';try{LANG=localStorage.getItem('lang')||'az'}catch(e){}if(!I18N[LANG])LANG='az';var langOpen=false;
function t(k){var d=I18N[LANG];if(d&&d[k]!=null)return d[k];return I18N.az[k]!=null?I18N.az[k]:k}
function vv(x){var d=I18N[LANG];return (d&&d['v.'+x])||x}
function ruF(n,a,b,c){var m=n%10,h=n%100;return (m===1&&h!==11)?a:(m>=2&&m<=4&&(h<12||h>14))?b:c}
function nCars(n){if(LANG==='ru')return n+' '+ruF(n,'автомобиль','автомобиля','автомобилей');if(LANG==='en')return n+(n===1?' car':' cars');return n+' avtomobil'}
function adsTxt(n){if(LANG==='ru')return n+' '+ruF(n,'объявление','объявления','объявлений');if(LANG==='en')return n+(n===1?' listing':' listings');return n+' elan'}
function foundTxt(n){if(LANG==='ru')return 'Найдено автомобилей: '+n;if(LANG==='en')return nCars(n)+' found';return n+' avtomobil tapıldı'}
function showTxt(n){if(LANG==='ru')return 'Показать '+nCars(n);if(LANG==='en')return 'Show '+nCars(n);return n+' avtomobili göstər'}
function ageTxt(n){if(LANG==='ru')return n+' '+ruF(n,'год','года','лет');if(LANG==='en')return n+(n===1?' year':' years');return n+' yaş'}
function expTxt(n){if(LANG==='ru')return n+' '+ruF(n,'год','года','лет');if(LANG==='en')return n+(n===1?' year':' years');return n+' il'}
function U(x){try{return String(x).toLocaleUpperCase(LANG==='az'?'az-AZ':LANG)}catch(e){return String(x).toUpperCase()}}
function applyI18n(){
 document.documentElement.lang=LANG;document.title=t('title');
 document.querySelectorAll('[data-i]').forEach(function(e){var v=t(e.getAttribute('data-i'));e.textContent=e.classList.contains('rac')?U(v):v});
 document.querySelectorAll('[data-ih]').forEach(function(e){e.innerHTML=t(e.getAttribute('data-ih'))});
 document.querySelectorAll('[data-ip]').forEach(function(e){e.placeholder=t(e.getAttribute('data-ip'))});
 document.querySelectorAll('[data-ia]').forEach(function(e){e.setAttribute('aria-label',t(e.getAttribute('data-ia')))})}
function setLang(l){if(l===LANG){accT(null);return}LANG=l;langOpen=false;try{localStorage.setItem('lang',l)}catch(e){}applyI18n();route(true)}

var X='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
var CK='<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';
var STAR='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z"/></svg>';
var CHEV='<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>';
var WA_SVG='<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path fill="#25D366" d="M12 2.4a9.3 9.3 0 0 0-8 14l-1.3 4.9 5-1.3A9.3 9.3 0 1 0 12 2.4z"/><path fill="#fff" d="M9.1 7.4c-.2-.4-.4-.4-.6-.4H8c-.2 0-.5.1-.7.3-.3.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.2.7.5-.1 1.6-.7 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3l-1.9-.9c-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6l.4-.5.3-.5c.1-.2 0-.4 0-.5l-.9-2.1z"/></svg>';
var CARF='<path d="M6.4 10.3 7.6 7Q8 5.9 9.2 5.9H14.8Q16 5.9 16.4 7L17.6 10.3"/><path d="M3.7 9.7Q4.4 9.4 5 9.8Q12 13 19 9.8Q19.6 9.4 20.3 9.7"/><path d="M5.6 10.9Q4.3 12.3 4.3 14.3V16.3Q4.3 17.3 5.3 17.3H18.7Q19.7 17.3 19.7 16.3V14.3Q19.7 12.3 18.4 10.9"/><circle cx="8.2" cy="13.9" r="1.15" fill="currentColor" stroke="none"/><circle cx="15.8" cy="13.9" r="1.15" fill="currentColor" stroke="none"/><rect x="5.1" y="17" width="2.3" height="2.6" rx="1" fill="currentColor" stroke="none"/><rect x="16.6" y="17" width="2.3" height="2.6" rx="1" fill="currentColor" stroke="none"/>';
function money(n){return '<span class="money">'+n+'<svg class="azn" viewBox="0 0 20 20" aria-label="manat" role="img"><path d="M3.6 19.2V11.6a6.4 6.4 0 0 1 12.8 0v7.6M10 2.2v17" fill="none" stroke="currentColor" stroke-width="3"/></svg></span>'}
function VB(sz){return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" aria-hidden="true"><path style="fill:var(--blue)" d="M12 1.8l2.5 1.9 3.1-.1.9 3 2.6 1.8-1 2.9 1 2.9-2.6 1.8-.9 3-3.1-.1L12 20.6l-2.5-1.9-3.1.1-.9-3-2.6-1.8 1-2.9-1-2.9 2.6-1.8.9-3 3.1.1z"/><path d="M8.3 11.4l2.6 2.6 4.9-5" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
function $(id){return document.getElementById(id)}
var BCOL={audi:'BB0A30',bmw:'0066B1',chery:'C8102E',chevrolet:'C69214',citroen:'6E6E6E',fiat:'941711',ford:'00274E',geely:'1F4E9C',haval:'C8102E',honda:'E40521',hyundai:'002C5F',infiniti:'111111',jaguar:'111111',jeep:'2B3A24',kia:'05141F',lada:'ED6B21',landrover:'005A2B',mazda:'101010',mercedes:'242424',mini:'111111',mitsubishi:'E60012',nissan:'C3002F',opel:'D4A700',peugeot:'111111',porsche:'B12B28',renault:'E8A400',skoda:'4BA82E',subaru:'013C74',suzuki:'E30613',tesla:'CC0000',toyota:'EB0A1E',volkswagen:'151F5D',volvo:'003057'};
function lum(h){var r=parseInt(h.substr(0,2),16)/255,g=parseInt(h.substr(2,2),16)/255,b=parseInt(h.substr(4,2),16)/255;return .2126*r+.7152*g+.0722*b}
function bcol(sl){var c=BCOL[sl]||'1D4ED8',dk=document.documentElement.getAttribute('data-theme')==='dark';if(dk&&lum(c)<.18)return 'E5E7EB';if(!dk&&lum(c)>.85)return '111111';return c}
function logo(b,sz){var o=BRANDS.filter(function(x){return x.n===b})[0];var w=Math.round(sz*1.5);if(!o)return '<span class="bl" style="width:'+w+'px;height:'+sz+'px"><b style="color:var(--blue);font-weight:700">'+b.charAt(0)+'</b></span>';return '<span class="bl" style="width:'+w+'px;height:'+sz+'px"><img alt="" loading="lazy" decoding="async" src="logos/'+o.f+'.webp"></span>'}
function coName(id){for(var i=0;i<COMPANIES.length;i++)if(COMPANIES[i].id===id)return COMPANIES[i].name}
function coOf(id){for(var i=0;i<COMPANIES.length;i++)if(COMPANIES[i].id===id)return COMPANIES[i]}
function carName(c){return c.brand+' '+c.model}
function toggle(arr,v){var i=arr.indexOf(v);if(i<0)arr.push(v);else arr.splice(i,1)}

/* ---------- REKLAM SLAYDERİ ---------- */
/* Reklam əlavə etmək üçün: {img:'şəkil.jpg', href:'https://...'} — boşdursa öz reklam slaydımız göstərilir */
var ADS=[];
var adTimer=null,adIdx=0,adHold=false;
var SELFLOGO='<svg class="lo" style="width:.61em;height:.61em;overflow:visible;margin:0 .1em 0 .04em;vertical-align:-.03em;display:inline-block;color:#fff" viewBox="0 0 55.0 55.0" aria-hidden="true"><circle cx="27.5" cy="27.5" r="19.663" fill="none" stroke="currentColor" stroke-width="15.675"/><path d="M24.12 -4.70 A32.375 32.375 0 0 1 58.91 19.67 L44.65 23.22 A17.674999999999997 17.674999999999997 0 0 0 25.65 9.92Z" fill="#0B1020" stroke="#0B1020" stroke-width="6.20" stroke-linejoin="round"/><path d="M24.12 -4.70 A32.375 32.375 0 0 1 58.91 19.67 L44.65 23.22 A17.674999999999997 17.674999999999997 0 0 0 25.65 9.92Z" fill="#3B82F6" stroke="#3B82F6" stroke-width="1.8" stroke-linejoin="round"/></svg>';
function selfSlides(){var ar='<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
 var cards=[[0,12,-8,0],[62,-6,0,1],[124,14,8,2]].map(function(c){return '<div class="mc" style="--x:'+c[0]+'px;--y:'+c[1]+'px;--r:'+c[2]+'deg;animation-delay:-'+(c[3]*1.3)+'s"><i></i><b></b><s></s></div>'}).join('');
 return ['<a class="banner cob" href="#/menyu/qeydiyyat"><div class="cards">'+cards+'</div><div class="tx"><span class="ey" data-i="cob.ey"></span><h3><span data-i="cob.h1"></span><br><em data-i="cob.h2"></em></h3><p data-i="cob.p"></p><span class="bt"><span data-i="cob.b"></span>'+ar+'</span></div></a>','<div class="banner cob b2"><img class="b2img" src="ban2.jpg?v=1" alt="" decoding="async"><i class="b2sh"></i><div class="b2tx" data-ih="b2.t"></div></div>']}
function renderAds(){var sl=ADS.length?ADS.map(function(a){return '<a class="banner adimg" href="'+a.href+'" target="_blank" rel="noopener"><img src="'+a.img+'" alt=""><span class="adlbl" data-i="ad.tag"></span></a>'}):['<a class="banner" href="#/menyu/reklam"><span class="adlbl" data-i="ad.tag"></span><h2 data-ih="ad.h"></h2><span class="btn-dark" data-i="ad.btn"></span></a>'];if(!ADS.length)sl=selfSlides();else sl=selfSlides().concat(sl);
 $('adtrack').innerHTML=sl.join('')+(sl.length>1?sl[0]:'');$('addots').innerHTML=sl.length>1?sl.map(function(_,i){return '<i class="'+(i?'':'on')+'"></i>'}).join(''):'';
 clearInterval(adTimer);if(sl.length>1){adTimer=setInterval(function(){if(adHold||!$('v-home').classList.contains('on'))return;var tr=$('adtrack');adWrap();adIdx=Math.round(tr.scrollLeft/tr.clientWidth)+1;tr.scrollTo({left:adIdx*tr.clientWidth,behavior:'smooth'})},5000);
  var tr=$('adtrack');tr.addEventListener('touchstart',function(){adHold=true},{passive:true});tr.addEventListener('touchend',function(){setTimeout(function(){adHold=false},3000)},{passive:true})}}
var adEnd=null;
function adWrap(){var tr=$('adtrack'),n=tr.children.length-1;if(n>1&&tr.clientWidth&&tr.scrollLeft>=n*tr.clientWidth-2)tr.scrollTo({left:0,behavior:'instant'})}
function adSync(){var tr=$('adtrack'),n=tr.children.length,i=Math.round(tr.scrollLeft/tr.clientWidth);if(n>1)i%=n-1;clearTimeout(adEnd);adEnd=setTimeout(function(){if(!adHold)adWrap()},140);document.querySelectorAll('#addots i').forEach(function(d,k){d.classList.toggle('on',k===i)})}

/* ---------- KATALOQ ---------- */
function filtered(st){st=st||S;var r=CARS.filter(function(c){
 if(st.companies.length&&st.companies.indexOf(c.co)<0)return false;
 if(st.brands.length&&st.brands.indexOf(c.brand)<0)return false;
 if(st.models&&st.models.length){var mb=st.models.filter(function(m){return m.split('|')[0]===c.brand});if(mb.length&&mb.indexOf(c.brand+'|'+c.model)<0)return false}
 if(st.classes.length&&st.classes.indexOf(c.cls)<0)return false;
 if(st.trans.length&&st.trans.indexOf(c.tr)<0)return false;
 if(st.colors&&st.colors.length&&st.colors.indexOf(c.color)<0)return false;
 if(st.pmin!==''&&c.price<+st.pmin)return false;
 if(st.pmax!==''&&c.price>+st.pmax)return false;return true});
 var on=SET().promo;r.sort(function(a,b){var pa=on?promoRank(a):0,pb=on?promoRank(b):0;if(pa!==pb)return pb-pa;if(st.sort==='cheap')return a.price-b.price;if(st.sort==='exp')return b.price-a.price;return b.id-a.id});return r}
function pics(c){return c.photos&&c.photos.length?c.photos:null}
function pubTypes(c){return SET().promo?promoTypes(c):[]}
function promoMarks(c){var ts=pubTypes(c);return ts.length?'<span class="pmk">'+ts.map(function(x){return x==='prem'?ICP:ICV}).join('')+'</span>':''}
function carHTML(c,i){var on=FAV.indexOf(c.id)>=0;return '<article class="car" style="--i:'+(i||0)+'" role="link" tabindex="0" onclick="location.hash=\'#/avto/'+c.id+'\'"><div class="ph">'+(pics(c)?'<img class="phimg" loading="lazy" decoding="async" alt="" src="'+c.photos[0]+'">':'')+(c.busy?'<span class="busyb">'+t('busy')+'</span>':'')+'<button class="heart'+(on?' on':'')+'" aria-label="'+t('addFav')+'" aria-pressed="'+on+'" onclick="event.stopPropagation();favToggle('+c.id+',this)">'+STAR.replace(/20/g,'16')+'</button></div><div class="bd"><span class="cl">'+vv(c.cls)+'</span><span class="nm">'+c.brand.replace('Mercedes-Benz','Mercedes')+' '+c.model+'</span><span class="mt">'+vv(c.tr)+' | '+vv(c.fuel)+'</span><span class="pr"><span>'+money(c.price)+' <small>/ '+t('perDay')+'</small></span>'+promoMarks(c)+'</span></div></article>'}
function renderCompanies(){var sb=$('cobarSub');if(sb)sb.textContent=S.companies.length?COMPANIES.filter(function(c){return S.companies.indexOf(c.id)>=0}).map(function(c){return c.name}).join(', '):(COMPANIES.length?t('coCount').replace('{n}',COMPANIES.length):t('soon'));if(!COMPANIES.length){$('companies').innerHTML=[0,1,2,3].map(function(){return '<div class="co co-empty" aria-hidden="true"><small>'+t('soon')+'</small></div>'}).join('');return}$('companies').innerHTML=COMPANIES.slice().map(function(co){var n=CARS.filter(function(c){return c.co===co.id}).length;var sel=S.companies.indexOf(co.id)>=0;return '<button class="co'+(sel?' sel':'')+'" aria-label="'+co.name+'" aria-pressed="'+sel+'" onclick="location.hash=\'#/sirket/'+co.id+'\'"><span class="ck">'+CK+'</span><b class="coname">'+co.name+'</b></button>'}).join('')}
function renderActive(){var h=[];
 S.companies.forEach(function(v){h.push(chip(coName(v),"rm('companies','"+v+"')"))});
 S.brands.forEach(function(v){var ms=modelsOf(v);if(ms.length)ms.forEach(function(m){h.push(chip(v+' '+m,"rmModel('"+esq(v+'|'+m)+"')"))});else h.push(chip(v,"rm('brands','"+esq(v)+"')"))});
 S.classes.forEach(function(v){h.push(chip(vv(v),"rm('classes','"+v+"')"))});
 S.trans.forEach(function(v){h.push(chip(vv(v),"rm('trans','"+v+"')"))});
 if(S.pmin!==''||S.pmax!=='')h.push(chip((S.pmin||0)+'–'+(S.pmax||'∞')+' ₼',"S.pmin='';S.pmax='';render()"));
 if(h.length>1)h.push('<button class="clear" onclick="S.brands=[];S.models=[];resetFilters(1);clearCompanies()">'+t('clearAll')+'</button>');
 $('active').innerHTML=h.join('');$('active').style.display=h.length?'flex':'none';
 $('fdot').style.display=(S.classes.length||S.trans.length||S.pmin!==''||S.pmax!=='')?'block':'none'}
function chip(x,fn){return '<span class="chip">'+x+'<button aria-label="'+t('rm')+': '+x+'" onclick="'+fn+'">'+X+'</button></span>'}
function rm(k,v){toggle(S[k],v);if(k==='brands')S.models=S.models.filter(function(m){return m.split('|')[0]!==v});render()}
function coAv(co,cls){var im=co&&co.ava;return '<span class="coav'+(cls?' '+cls:'')+(im?' im':'')+'">'+(im?'<img alt="" src="'+co.ava+'">':esc2((co&&co.name||'?').charAt(0)))+'</span>'}
function avaObj(id,btn){if(id==='new'){var f=btn&&btn.form,n=f&&f.elements.name?f.elements.name.value:'';return {id:'new',name:n||'?',ava:(window.AD&&AD.newAva)||''}}return DB.companies.filter(function(c){return String(c.id)===String(id)})[0]}
function avaSet(id,v){if(id==='new'){AD.newAva=v;return}var co=avaObj(id);if(!co)return;if(v)co.ava=v;else delete co.ava;saveDB()}
function avaRefresh(id,btn){var o=avaObj(id,btn),b=btn&&btn.closest('.avblk');if(o&&b)b.outerHTML=avaBlock(o);if(id!=='new'){var hd=document.querySelector('.cbhead .coav');if(hd&&o)hd.outerHTML=coAv(o,'sm')}}
function avaPick(id,btn){var f=document.createElement('input');f.type='file';f.accept='image/*';f.onchange=function(){var fl=f.files&&f.files[0];if(!fl)return;var rd=new FileReader();rd.onload=function(){var im=new Image();im.onload=function(){var S=320,s=Math.min(im.width,im.height),cv=document.createElement('canvas');cv.width=cv.height=S;var x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,S,S);x.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,0,0,S,S);avaSet(id,cv.toDataURL('image/jpeg',.85));avaRefresh(id,btn)};im.src=rd.result};rd.readAsDataURL(fl)};f.click()}
function avaDel(id,btn){avaSet(id,'');avaRefresh(id,btn)}
function avaBlock(co){var q="'"+String(co.id).replace(/'/g,'')+"'";return '<div class="avblk">'+coAv(co)+'<div class="avtx"><b>'+t('ava.t')+'</b><small>'+t('ava.h')+'</small><div class="abtns"><button type="button" class="abtn blue" onclick="avaPick('+q+',this)">'+(co.ava?t('ava.ch'):t('ava.up'))+'</button>'+(co.ava?'<button type="button" class="abtn" onclick="avaDel('+q+',this)">'+t('ava.del')+'</button>':'')+'</div></div></div>'}
function esc2(x){return String(x==null?'':x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function reportLink(c){return 'https://wa.me/'+CONTACT.wa.replace(/\D/g,'')+'?text='+encodeURIComponent(t('wa.report').replace('{car}',carName(c)+' ('+c.year+')').replace('{id}',c.id))}
function esq(x){return String(x).replace(/\\/g,'\\\\').replace(/'/g,"\\'")}
function modelsOf(b){return S.models.filter(function(m){return m.split('|')[0]===b}).map(function(m){return m.split('|')[1]})}
function rmModel(key){toggle(S.models,key);var b=key.split('|')[0];if(!modelsOf(b).length){var i=S.brands.indexOf(b);if(i>=0)S.brands.splice(i,1)}render()}
function brandLabelTxt(){return S.brands.map(function(b){var ms=modelsOf(b);return ms.length?b+' '+ms.join(', '):b}).join(' · ')}
function emptyHTML(icon,h,p,extra){return '<div class="empty" style="grid-column:1/-1"><div class="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icon+'</svg></div><h4>'+h+'</h4><p>'+p+'</p>'+(extra||'')+'</div>'}
function anyFilter(){return !!(S.companies.length||S.brands.length||S.classes.length||S.trans.length||S.pmin!==''||S.pmax!=='')}
function render(){renderCompanies();renderPrem();renderActive();var r=filtered();
 var any=anyFilter();$('count').textContent=foundTxt(r.length);$('count').style.display=any?'block':'none';
 $('grid').innerHTML=r.length?r.map(carHTML).join(''):!CARS.length?emptyHTML(CARF,t('noCars'),t('noCarsP')):emptyHTML('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',t('notFound'),t('notFoundP'));
 $('brandLabel').textContent=S.brands.length?brandLabelTxt():t('allBrands');renderFav()}
var FTAB='fav';
function setFTab(x){FTAB=x;renderFav()}
function renderFav(){cmpClean&&cmpClean();var r=CARS.filter(function(c){return FAV.indexOf(c.id)>=0});
 $('favTabs').innerHTML='<button class="'+(FTAB==='fav'?'on':'')+'" onclick="setFTab(\'fav\')">'+DOCI+t('f.ads')+(r.length?' <i>'+r.length+'</i>':'')+'</button><button class="'+(FTAB==='cmp'?'on':'')+'" onclick="setFTab(\'cmp\')">'+SCALE+t('cmp.h')+(CMP.length?' <i>'+CMP.length+'</i>':'')+'</button>';
 $('favGrid').style.display=FTAB==='fav'?'':'none';$('favCmp').style.display=FTAB==='cmp'?'':'none';
 if(FTAB==='cmp'){$('favCmp').innerHTML=cmpHTML();return}
 $('favGrid').innerHTML=r.length?r.map(carHTML).join(''):emptyHTML('<path d="M12 3l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.8z"/>',t('favEmpty'),t('favEmptyP'),'<a class="btn-dark" href="#/">'+t('browse')+'</a>')}
function favToggle(id){toggle(FAV,id);try{localStorage.setItem('fav',JSON.stringify(FAV))}catch(e){}var on=FAV.indexOf(id)>=0;function gl(el){el.classList.remove('glow');if(on){void el.offsetWidth;el.classList.add('glow');setTimeout(function(){el.classList.remove('glow')},850)}}document.querySelectorAll('.heart').forEach(function(h){if(h.getAttribute('onclick').indexOf('('+id+',')>0){h.classList.toggle('on',on);h.setAttribute('aria-pressed',on);gl(h)}});var d=$('dStar');if(d&&+d.dataset.id===id){d.classList.toggle('on',on);d.setAttribute('aria-pressed',on);gl(d)}if(location.hash.indexOf('secilmis')>=0)renderFav()}
function pickCompany(id){toggle(S.companies,id);render();if(S.companies.indexOf(id)>=0)setTimeout(function(){$('cars').scrollIntoView({behavior:'smooth',block:'start'})},120)}
function clearCompanies(){S.companies=[];render()}
function openModels(b){BV=b;renderModels();$('sh-model').classList.add('on');var mb=document.querySelector('#sh-model .sh-body');if(mb)mb.scrollTop=0}
function backBrands(){BV=null;$('sh-model').classList.remove('on');renderBrands()}
function allModels(b){var on=S.brands.indexOf(b)>=0&&!modelsOf(b).length;S.models=S.models.filter(function(m){return m.split('|')[0]!==b});var i=S.brands.indexOf(b);if(on){if(i>=0)S.brands.splice(i,1)}else if(i<0)S.brands.push(b);renderModels()}
function pickModel(b,m){toggle(S.models,b+'|'+m);var has=modelsOf(b).length,i=S.brands.indexOf(b);if(has&&i<0)S.brands.push(b);if(!has&&i>=0)S.brands.splice(i,1);renderModels()}
function resetModels(){var b=BV;S.models=S.models.filter(function(m){return m.split('|')[0]!==b});var i=S.brands.indexOf(b);if(i>=0)S.brands.splice(i,1);renderModels()}
function renderModels(){var b=BV;if(!b)return;var mc={},tot=0;CARS.forEach(function(c){if(c.brand===b){mc[c.model]=(mc[c.model]||0)+1;tot++}});var ms=Object.keys(mc).sort(),sel=modelsOf(b),allOn=S.brands.indexOf(b)>=0&&!sel.length;
 var h='<div class="bhead">'+logo(b,34)+'<span><b>'+b+'</b><small>'+adsTxt(tot)+'</small></span></div>';
 if(!tot)h+='<p class="count" style="text-align:center;padding:36px 0">'+t('noModels')+'</p>';
 else h+='<div class="blist"><button class="brow'+(allOn?' on':'')+'" onclick="allModels(\''+esq(b)+'\')"><span class="bn">'+t('allModels')+'</span><small class="bcnt">'+tot+'</small><span class="bx">'+(allOn?CK:'')+'</span></button>'+ms.map(function(m){var on=sel.indexOf(m)>=0;return '<button class="brow'+(on?' on':'')+'" onclick="pickModel(\''+esq(b)+'\',\''+esq(m)+'\')"><span class="bn">'+m+'</span><small class="bcnt">'+mc[m]+'</small><span class="bx">'+(on?CK:'')+'</span></button>'}).join('')+'</div>';
 $('mlist').innerHTML=h;renderBrands()}
function renderBrands(q){q=(q!==undefined?q:$('bq').value||'').toLowerCase();var cnt={};CARS.forEach(function(c){cnt[c.brand]=(cnt[c.brand]||0)+1});var h='';

 if(!q){h+='<div class="lbl" style="margin:0">'+t('popular')+'</div><div class="btiles">'+TOP.map(function(b){var on=S.brands.indexOf(b)>=0;return '<button class="btile'+(on?' on':'')+'" onclick="openModels(\''+esq(b)+'\')">'+logo(b,36)+'<span>'+b.replace('Mercedes-Benz','Mercedes')+'</span><small class="bcnt">'+(cnt[b]||0)+'</small></button>'}).join('')+'</div><div class="lbl" style="margin:8px 0 0">'+t('allBrands')+'</div>'}
 var list=BRANDS.map(function(x){return x.n}).filter(function(b){return !q||b.toLowerCase().indexOf(q)>=0});
 h+='<div class="blist">'+(list.map(function(b){var on=S.brands.indexOf(b)>=0;var n=cnt[b]||0;var ms=modelsOf(b);return '<button class="brow'+(on?' on':'')+'" onclick="openModels(\''+esq(b)+'\')">'+logo(b,26)+'<span class="bn">'+b+(on?'<small class="bsub">'+(ms.length?ms.join(', '):t('allModels'))+'</small>':'')+'</span><small class="bcnt">'+n+'</small>'+CHEV+'</button>'}).join('')||'<p class="count">'+t('nothing')+'</p>')+'</div>';
 $('blist').innerHTML=h;updCount()}
function renderCompanySheet(){if(!COMPANIES.length){$('clist').innerHTML='<p class="count" style="text-align:center;padding:40px 0;opacity:.7">'+t('soon')+'</p>';updCount();return}$('clist').innerHTML=COMPANIES.map(function(co){var n=CARS.filter(function(c){return c.co===co.id}).length;var on=S.companies.indexOf(co.id)>=0;return '<button class="brow'+(on?' on':'')+'" onclick="toggle(S.companies,\''+co.id+'\');renderCompanySheet()"><span class="hico" style="width:40px;height:40px;border-radius:12px"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" style="color:#fff">'+CARF+'</svg></span><span class="bn cobn">'+co.name+'</span><small>'+nCars(n)+'</small><span class="bx">'+(on?CK:'')+'</span></button>'}).join('');updCount()}
var COLV=false;
function colView(v){COLV=v;renderFilter();var e=$('colorPick'),b=e&&e.closest('.sh-body');if(b&&v)b.scrollTop=0}
function renderFilter(){
 $('sortSeg').innerHTML=SORTS.map(function(s){var on=S.sort===s;return '<button class="srow'+(on?' on':'')+'" aria-pressed="'+on+'" onclick="S.sort=\''+s+'\';renderFilter()"><span>'+t('s.'+s)+'</span><span class="rd">'+(on?'<i></i>':'')+'</span></button>'}).join('');
 $('pquick').innerHTML=QUICK.map(function(q){var on=S.pmin===q[0]&&S.pmax===q[1];return '<button class="'+(on?'on':'')+'" onclick="S.pmin=\''+q[0]+'\';S.pmax=\''+q[1]+'\';renderFilter()">'+(q[2]?t(q[2]):q[0]+'–'+q[1]+' ₼')+'</button>'}).join('');
 $('classPick').innerHTML=CLASSES.map(function(c){return '<button class="'+(S.classes.indexOf(c)>=0?'on':'')+'" onclick="toggle(S.classes,\''+c+'\');renderFilter()">'+vv(c)+'</button>'}).join('');
 $('transPick').innerHTML=TRANS.map(function(c){return '<button class="'+(S.trans.indexOf(c)>=0?'on':'')+'" onclick="toggle(S.trans,\''+c+'\');renderFilter()">'+vv(c)+'</button>'}).join('');
 var cp=$('colorPick');if(cp){var bd=cp.closest('.sh-body');if(bd)bd.classList.toggle('csub',COLV);
  cp.innerHTML=COLV?'<button class="cback" onclick="colView(false)"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg><span>'+t('color')+'</span></button><div class="blist">'+Object.keys(COLORS).map(function(c){var on=S.colors.indexOf(c)>=0;return '<button class="brow'+(on?' on':'')+'" aria-pressed="'+on+'" onclick="toggle(S.colors,\''+c+'\');renderFilter()"><span class="bn">'+vv(c)+'</span><span class="bx">'+(on?CK:'')+'</span></button>'}).join('')+'</div>'
  :'<button class="cgo" onclick="colView(true)"><span>'+t('color')+'</span><small>'+(S.colors.length?S.colors.map(vv).join(', '):t('rz.all'))+'</small>'+CHEV+'</button>'}
 $('pmin').value=S.pmin;$('pmax').value=S.pmax;updCount()}
function updCount(){var x=showTxt(filtered().length);['fApply','bApply','cApply','mApply'].forEach(function(id){var e=$(id);if(e)e.textContent=x})}
function resetFilters(silent){S.classes=[];S.trans=[];S.colors=[];S.pmin='';S.pmax='';S.sort='new';if(silent)return render();renderFilter()}
function applyAll(){closeAll();if(COLV){COLV=false;renderFilter()}render();setTimeout(function(){$('cars').scrollIntoView({behavior:'smooth',block:'start'})},200)}

/* ---------- AVTOMOBİL ---------- */
var ICO={tr:'<circle cx="5" cy="6" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="19" cy="6" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="12" cy="18" r="2"/><path d="M5 8v8M12 8v8M19 8v2a2 2 0 0 1-2 2H5"/>',fuel:'<path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M5 11h10M15 8l3 2v8a1.5 1.5 0 0 0 3 0v-6l-3-3"/>',year:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',seats:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 0 1 0 6M21 20c0-2.6-1.6-4.8-4-5.6"/>',eng:'<path d="M5 10h2V8h4V6h4v2h2l2 3v5h-2v2h-4l-2-2H7v-2H5z"/>',color:'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4-4-7.2-9-7.2z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>',cls:CARF.replace(/fill="currentColor"/g,'style="fill:var(--blue)"')};
function spec(k,label,val){return '<div class="spec"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="stroke:var(--blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+ICO[k]+'</svg><small>'+label+'</small><b>'+val+'</b></div>'}
var PH=[1,2,3];
var GP=PH;
function engTxt(c){var p=[];if(c.eng)p.push(String(c.eng).replace(/\s*l$/i,' L'));if(c.hp)p.push(c.hp+' '+t('u.hp'));if(c.fuel)p.push(vv(c.fuel));return p.join(' / ')||'—'}
function rowsHTML(r){return '<div class="cond rows">'+r.map(function(x){return '<div><span>'+x[0]+'</span><b>'+x[1]+'</b></div>'}).join('')+'</div>'}
function renderCar(id){var c=CARS.filter(function(x){return x.id===id})[0];if(!c){location.hash='#/';return}
 GP=pics(c)||PH;
 var co=coOf(c.co),on=FAV.indexOf(c.id)>=0,ts=pubTypes(c);
 var sim=CARS.filter(function(x){return x.id!==c.id&&(x.cls===c.cls||Math.abs(x.price-c.price)<=30)}).slice(0,4);
 var real=pics(c),n=real?real.length:0;
 var h='<div class="wrap cpage" style="display:flex;flex-direction:column;gap:20px;padding-bottom:20px">'
 +'<div class="ctop"><button class="rb cbk" aria-label="'+t('back')+'" onclick="goBack()"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><span class="cact"><button class="rb fshare" aria-label="'+t('share')+'" onclick="shareCar('+c.id+')"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg></button><button class="rb fcmp'+(CMP.indexOf(c.id)>=0?' on':'')+'" id="dCmp" aria-label="'+t('cmp.add')+'" onclick="cmpToggle('+c.id+')">'+SCALE.replace('width="22" height="22"','width="23" height="23"')+'</button><button class="rb fstar'+(on?' on':'')+'" id="dStar" data-id="'+c.id+'" aria-label="'+t('addFav')+'" aria-pressed="'+on+'" onclick="favToggle('+c.id+')">'+STAR.replace(/20/g,'22')+'</button>'+'</span></div>'
 +'<div class="gal2"><div class="gview">'
  
 +'<div class="track" id="gtrack" onscroll="galSync()">'+GP.map(function(p,i){return '<button class="ph2" onclick="openViewer('+i+')" aria-label="'+t('zoom')+'">'+(typeof p==='string'?'<img alt="" src="'+p+'">':'')+'</button>'}).join('')+'</div>'
 +'<div class="gbot">'+(ts.length?'<span class="gpm">'+ts.map(function(x){return x==='prem'?ICP:ICV}).join('')+'</span>':'<span></span>')+(n>1?'<span class="gcnt" id="gcnt">1/'+n+'</span>':'<span></span>')+(n>1?'<button class="gall" onclick="openAll()">'+t('allPh')+'</button>':'<span></span>')+'</div>'
 +'</div></div>'
 +(c.busy?'<div class="busynote">'+t('busyNote')+'</div>':'')
 +'<div class="dh"><div class="prow"><div class="pr">'+money(c.price)+' <small>/ '+t('perDay')+'</small></div></div><h1>'+carName(c)+', '+c.year+'</h1></div>'
 +'<button class="rzbtn" onclick="rzOpen('+c.id+')"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'+t('rz.btn')+'</button>'
 +rowsHTML([[t('class'),vv(c.cls)],[t('year'),c.year],[t('color'),c.color?vv(c.color):'—'],[t('seats'),c.seats||'—'],[t('eng'),engTxt(c)],[t('trans'),vv(c.tr)]])
 +'<div style="display:flex;flex-direction:column;gap:12px"><h2 class="h2 hh"><span class="hico"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/></svg></span><span class="rac nc">'+t('terms')+'</span></h2>'+rowsHTML([[t('dep'),money(c.dep)],[t('minAge'),ageTxt(c.age)],[t('exp'),expTxt(c.exp)],[t('km'),c.km+' '+t('u.km')],[t('del'),c.del?t('yes'):t('no')]])+'</div>'
 +'<div style="display:flex;flex-direction:column;gap:12px"><h2 class="h2 hh"><span class="hico" style="color:#fff"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+CARF+'</svg></span><span class="rac nc">'+t('company')+'</span></h2><button class="cobox" onclick="location.hash=\'#/sirket/'+co.id+'\'" style="text-align:left;width:100%">'+coAv(co,'lg colg')+'<span style="flex:1"><b>'+co.name+'</b><small>'+vv(co.addr)+' · '+nCars(CARS.filter(function(x){return x.co===co.id}).length)+'</small></span>'+CHEV+'</button></div>'
 +(sim.length?'<div class="simsec"><h2 class="h2 rac">'+U(t('similar'))+'</h2><div class="grid">'+sim.map(carHTML).join('')+'</div></div>':'')
 +'</div>';
 $('v-car').innerHTML=h;
 var tel=(co.phone||co.wa||'').replace(/\D/g,'');
 $('abCall').href=tel?'tel:+'+tel:'tel:';var wtel=co.wa?co.wa.replace(/\D/g,''):tel;
 $('abWa').href='https://wa.me/'+wtel+'?text='+encodeURIComponent(t('wa.car').replace('{car}',carName(c)+' ('+c.year+')'));
 cmpBar();
}
function openAll(){var w=$('allph');if(!w){w=document.createElement('div');w.id='allph';document.body.appendChild(w)}
 var real=GP.filter(function(p){return typeof p==='string'});
 w.innerHTML='<div class="aphd"><b>'+t('allPh')+' · '+real.length+'</b><button class="rb" aria-label="'+t('close')+'" onclick="allClose()"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="aplist">'+real.map(function(p,i){return '<button onclick="openViewer('+i+')"><img alt="" loading="lazy" src="'+p+'"></button>'}).join('')+'</div>';
 w.scrollTop=0;requestAnimationFrame(function(){w.classList.add('on')});document.body.style.overflow='hidden'}
function allClose(){var w=$('allph');if(w)w.classList.remove('on');document.body.style.overflow=''}
function galSync(){var g=$('gtrack'),i=Math.round(g.scrollLeft/g.clientWidth);var gc=$('gcnt');if(gc)gc.textContent=(i+1)+'/'+g.children.length;document.querySelectorAll('#gdots i').forEach(function(d,k){d.classList.toggle('on',k===i)});document.querySelectorAll('.thumbs .th').forEach(function(d,k){d.classList.toggle('on',k===i)})}
function galGo(i){var g=$('gtrack');g.scrollTo({left:i*g.clientWidth,behavior:'smooth'})}
function openViewer(i){var v=$('viewer');$('vtrack').innerHTML=GP.map(function(p){return '<div class="vph"><div class="vimg'+(typeof p==='string'?' hasimg':'')+'">'+(typeof p==='string'?'<img alt="" src="'+p+'"><span class="vwm">AVTOLAND.AZ</span>':'')+'</div></div>'}).join('');zReset(false);v.classList.add('on');document.body.style.overflow='hidden';setTimeout(function(){$('vtrack').scrollLeft=i*$('vtrack').clientWidth;vSync()},10)}
function closeViewer(){$('viewer').classList.remove('on');document.body.style.overflow='';zReset(false)}
function vSync(){var g=$('vtrack');$('vcnt').textContent=(Math.round(g.scrollLeft/g.clientWidth)+1)+' / '+GP.length;if(Z.s>1&&Z.el&&Z.el!==curImg())zReset(true)}
/* Şəkil böyütmə (pinch / iki dəfə toxunma) */
var Z={s:1,x:0,y:0,el:null,d0:0,s0:1,px:0,py:0,x0:0,y0:0,pan:false,pinch:false,lastTap:0,ty:null};
function curImg(){var g=$('vtrack'),k=Math.round(g.scrollLeft/g.clientWidth);var v=g.querySelectorAll('.vimg')[k];return v||null}
function zApply(anim){var e=Z.el;if(!e)return;e.classList.toggle('anim',!!anim);e.style.transform='translate('+Z.x+'px,'+Z.y+'px) scale('+Z.s+')';$('vtrack').style.overflowX=Z.s>1?'hidden':''}
function zClamp(){var e=Z.el;if(!e)return;var w=e.offsetWidth,h=e.offsetHeight,mx=w*(Z.s-1)/2,my=Math.max(0,(h*Z.s-window.innerHeight)/2)+h*(Z.s-1)/2*.6;Z.x=Math.max(-mx,Math.min(mx,Z.x));Z.y=Math.max(-my,Math.min(my,Z.y))}
function zReset(anim){if(Z.el){Z.s=1;Z.x=0;Z.y=0;zApply(anim)}Z.s=1;Z.x=0;Z.y=0;if(!anim)Z.el=null;var g=$('vtrack');if(g)g.style.overflowX=''}
function dist(t){var a=t[0].clientX-t[1].clientX,b=t[0].clientY-t[1].clientY;return Math.sqrt(a*a+b*b)}
function vts(e){var t=e.touches;Z.el=curImg();
 if(t.length===2){Z.pinch=true;Z.pan=false;Z.d0=dist(t);Z.s0=Z.s;Z.ty=null;return}
 if(t.length===1){var now=Date.now();if(now-Z.lastTap<300){Z.lastTap=0;if(Z.s>1){Z.s=1;Z.x=0;Z.y=0}else{Z.s=2.5;var r=Z.el.getBoundingClientRect();Z.x=(r.left+r.width/2-t[0].clientX)*1.5;Z.y=(r.top+r.height/2-t[0].clientY)*1.5;zClamp()}zApply(true);e.preventDefault();return}Z.lastTap=now;
  if(Z.s>1){Z.pan=true;Z.px=t[0].clientX;Z.py=t[0].clientY;Z.x0=Z.x;Z.y0=Z.y;Z.ty=null}else{Z.ty=t[0].clientY}}}
function vtm(e){var t=e.touches;
 if(Z.pinch&&t.length===2){e.preventDefault();Z.s=Math.max(1,Math.min(4,Z.s0*dist(t)/Z.d0));zClamp();zApply(false);return}
 if(Z.pan&&t.length===1){e.preventDefault();Z.x=Z.x0+t[0].clientX-Z.px;Z.y=Z.y0+t[0].clientY-Z.py;zClamp();zApply(false)}}
function vte(e){if(Z.pinch&&e.touches.length<2){Z.pinch=false;if(Z.s<1.08){Z.s=1;Z.x=0;Z.y=0}zClamp();zApply(true)}
 if(Z.pan&&e.touches.length===0)Z.pan=false;
 if(Z.ty!==null&&Z.s===1&&e.changedTouches[0].clientY-Z.ty>90)closeViewer();if(e.touches.length===0)Z.ty=null}
/* Saytın özünü böyütməyə icazə verilmir */
document.addEventListener('gesturestart',function(e){e.preventDefault()});
document.addEventListener('gesturechange',function(e){e.preventDefault()});
document.addEventListener('touchmove',function(e){if(e.touches.length>1&&!(e.target.closest&&e.target.closest('#viewer')))e.preventDefault()},{passive:false});

/* ---------- MENYU ---------- */
var MI={offer:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13l2 2 4-4"/>',about:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',reg:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>',ads:'<path d="M4 10v4a1 1 0 0 0 1 1h2l5 4V5L7 9H5a1 1 0 0 0-1 1z"/><path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/>',contact:'<path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5z"/>',terms:'<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',rules:'<path d="M10 6h10M10 12h10M10 18h10"/><path d="M3.5 6l1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17"/>',privacy:'<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.4-7.5 9.5-4.3-1.1-7.5-4.9-7.5-9.5V6z"/><path d="M9 12l2 2 4-4"/>'};
var SLUG={offer:'oferta',about:'haqqimizda',reg:'qeydiyyat',ads:'reklam',contact:'elaqe',terms:'razilasma',rules:'qaydalar',privacy:'mexfilik'};
function mi(k){return '<span class="mi"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="stroke:var(--blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+MI[k]+'</svg></span>'}
function mrow(k){return '<a class="mrow" href="#/menyu/'+SLUG[k]+'">'+mi(k)+'<span class="tx">'+t('p.'+k)+'</span>'+CHEV+'</a>'}
function renderMenu(){
 $('v-menu').innerHTML='<div class="mhead"><h1 class="rac">'+U(t('menu'))+'</h1><button class="x" aria-label="'+t('close')+'" onclick="closeMenu()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'
 +'<div class="wrap" style="display:flex;flex-direction:column;gap:22px;padding-bottom:28px">'
 +'<div class="mgroup">'+accLang()+accTheme()+'</div>'
 +'<div class="mgroup">'+['about','reg','ads','contact'].map(mrow).join('')+'</div>'
 +'<div><div class="mlbl">'+t('legal')+'</div><div class="mgroup">'+['terms','rules','privacy','offer'].map(mrow).join('')+'</div></div>'
  +'<div class="mfoot">© 2026 AvtoLand.az · Asgarov Group</div></div>'}
var CHD='<svg class="chd" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
var OKC='<svg class="okc" width="18" height="18" viewBox="0 0 24 24" fill="none" style="stroke:var(--blue)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function miRaw(p){return '<span class="mi"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="stroke:var(--blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg></span>'}
function accLang(){return '<div class="acc" id="acc-lang"><button class="mrow" aria-expanded="false" onclick="accT(\'lang\')">'+miRaw('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9M12 3c-2.5 2.6-3.8 5.6-3.8 9s1.3 6.4 3.8 9"/>')+'<span class="tx">'+t('lang')+'</span><span class="aval">'+FLAGS[LANG]+'</span>'+CHD+'</button><div class="acc-b"><div>'+['az','ru','en'].map(function(l){return '<button class="opt'+(l===LANG?' on':'')+'" aria-label="'+LNAME[l]+'" onclick="setLang(\''+l+'\')">'+FLAGS[l]+OKC+'</button>'}).join('')+'</div></div></div>'}
function accTheme(){return '<div class="acc" id="acc-theme"><button class="mrow" aria-expanded="false" onclick="accT(\'theme\')">'+miRaw(TI.auto)+'<span class="tx">'+t('theme')+'</span><span class="aval" id="thVal">'+t('th.'+THEME)+'</span>'+CHD+'</button><div class="acc-b"><div>'+['light','dark','auto'].map(function(k){return '<button class="opt'+(k===THEME?' on':'')+'" data-th="'+k+'" onclick="setTheme(\''+k+'\')"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+TI[k]+'</svg><span>'+t('th.'+k)+'</span>'+OKC+'</button>'}).join('')+'</div></div></div>'}
function accT(k){['lang','theme'].forEach(function(x){var e=$('acc-'+x);if(!e)return;var o=x===k&&!e.classList.contains('open');e.classList.toggle('open',o);e.querySelector('.mrow').setAttribute('aria-expanded',o)})}
var CI={wa:WA_SVG.replace(/22/g,'20'),phone:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="stroke:var(--blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',instagram:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="stroke:var(--blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" style="fill:var(--blue)" stroke="none"/></svg>',email:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" style="stroke:var(--blue)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/></svg>'};
function waLink(key){return 'https://wa.me/'+CONTACT.wa.replace(/\D/g,'')+'?text='+encodeURIComponent(t(key))}
function contactRows(){var L={wa:'WhatsApp',phone:t('phone'),instagram:'Instagram',email:t('email')};
 return '<div class="mgroup" style="margin-top:6px">'+['wa','instagram','email'].map(function(k){var v=CONTACT[k],href='';
  if(v){href=k==='wa'?'https://wa.me/'+v.replace(/\D/g,''):k==='phone'?'tel:+'+v.replace(/\D/g,''):k==='instagram'?'https://instagram.com/'+v.replace('@',''):'mailto:'+v}
  var inner='<span class="mi">'+CI[k]+'</span><span class="tx">'+L[k]+'<small>'+(v?(k==='wa'?t('waBtn'):v):t('soon'))+'</small></span>'+(v?CHEV:'');
  return v?'<a class="mrow" href="'+href+'"'+(k==='wa'||k==='instagram'?' target="_blank" rel="noopener"':'')+'>'+inner+'</a>':'<div class="mrow">'+inner+'</div>'}).join('')+'</div>'}
function renderPage(k){var P=(PAGES[LANG]||PAGES.az)[k];if(!P){location.hash='#/menyu';return}
 var b=P.map(function(x){switch(x[0]){
  case 'p':return '<p>'+x[1]+'</p>';
  case 'h':return '<h2>'+x[1]+'</h2>';
  case 'ul':case 'ol':return '<'+x[0]+'>'+x[1].map(function(li){return '<li>'+li+'</li>'}).join('')+'</'+x[0]+'>';
  case 'wa':return '<a class="btn-wa" href="'+waLink(x[1])+'" target="_blank" rel="noopener">'+WA_SVG+t('waBtn')+'</a>';
  case 'contact':return contactRows();
  case 'upd':return '<p class="upd">'+t('upd')+'</p>';
  case 'note':return '<p class="upd"><a href="#/menyu/oferta" style="color:var(--blue);font-weight:600">'+t(x[1])+'</a></p>'}}).join('');
 $('v-page').innerHTML='<div class="phead"><button class="rb" aria-label="'+t('back')+'" onclick="pageBack()"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg></button><h1 class="rac">'+U(t('p.'+k))+'</h1><span></span></div><div class="wrap doc">'+b+'</div>'}
function closeMenu(){if(prevH&&prevH.indexOf('#/menyu')<0)history.back();else location.hash=lastList}
function pageBack(){if(prevH)history.back();else location.hash='#/menyu'}

/* ---------- KABİNET GİRİŞİ ---------- */
function cabLogin(f){var code=f.elements[0].value.trim(),pass=f.elements[1].value,c=DB.companies.filter(function(x){return x.code===code&&x.pass===pass})[0],m=$('cabMsg');
 if(c&&c.active){try{sessionStorage.setItem('al_co',c.id)}catch(e){}if(window.CB)CB.enter=true;m.style.display='none';f.reset();renderCab();window.scrollTo(0,0);return false}
 m.className='cabmsg';m.textContent=!c?t('cab.err'):t('cab.blocked');m.style.display='block';return false}

/* ---------- TEMA ---------- */
var THEME='auto';try{THEME=localStorage.getItem('theme')||'auto'}catch(e){}
var MQ=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
function applyTheme(anim){var d=THEME==='dark'||(THEME==='auto'&&MQ&&MQ.matches),r=document.documentElement;
 if(anim){r.classList.add('tt');setTimeout(function(){r.classList.remove('tt')},500)}
 r.setAttribute('data-theme',d?'dark':'light');var m=$('tc');if(m){var n=document.createElement('meta');n.name='theme-color';n.id='tc';n.content=d?'#0D0F14':'#ffffff';m.parentNode.replaceChild(n,m)}}
function setTheme(x){THEME=x;try{localStorage.setItem('theme',x)}catch(e){}applyTheme(true);document.querySelectorAll('#acc-theme .opt').forEach(function(o){o.classList.toggle('on',o.dataset.th===x)});var v=$('thVal');if(v)v.textContent=t('th.'+x);setTimeout(function(){accT(null)},350)}
if(MQ&&MQ.addEventListener)MQ.addEventListener('change',function(){if(THEME==='auto')applyTheme(true)});
var TI={light:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',dark:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',auto:'<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17A8.5 8.5 0 0 0 12 3.5z" fill="currentColor" stroke="none"/>'};
function themeSeg(){return '<div class="seg tseg">'+['light','dark','auto'].map(function(k){var on=THEME===k;return '<button class="'+(on?'on':'')+'" aria-pressed="'+on+'" onclick="setTheme(\''+k+'\')"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+TI[k]+'</svg>'+t('th.'+k)+'</button>'}).join('')+'</div>'}

/* ---------- PANELLƏR ---------- */
var lastList='#/',prevH='',curH='';
function goBack(){if(history.length>1)history.back();else location.hash=lastList}
var openId=null;
function openSheet(n){closeAll(true);COLV=false;openId='sh-'+n;BV=null;if(n==='filter')renderFilter();if(n==='brand'){$('bq').value='';renderBrands()}if(n==='company')renderCompanySheet();$('scrim').classList.add('on');$(openId).classList.add('on');document.body.style.overflow='hidden'}
function closeAll(keep){BV=null;['sh-brand','sh-filter','sh-company','sh-model'].forEach(function(i){$(i).classList.remove('on')});if(!keep){$('scrim').classList.remove('on');document.body.style.overflow=''}openId=null}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeAll();closeViewer()}});
var FLAGS={az:'<svg width="36" height="24" viewBox="0 0 36 24" style="border-radius:4px;display:block"><rect width="36" height="8" fill="#00B5E2"/><rect y="8" width="36" height="8" fill="#EF3340"/><rect y="16" width="36" height="8" fill="#509E2F"/><circle cx="16.6" cy="12" r="3.6" fill="#fff"/><circle cx="17.6" cy="12" r="2.9" fill="#EF3340"/><polygon points="21.20,9.70 21.58,11.08 22.83,10.37 22.12,11.62 23.50,12.00 22.12,12.38 22.83,13.63 21.58,12.92 21.20,14.30 20.82,12.92 19.57,13.63 20.28,12.38 18.90,12.00 20.28,11.62 19.57,10.37 20.82,11.08" fill="#fff"/></svg>',ru:'<svg width="36" height="24" viewBox="0 0 36 24" style="border-radius:4px;display:block;box-shadow:inset 0 0 0 1px #E5E7EB"><rect width="36" height="8" fill="#fff"/><rect y="8" width="36" height="8" fill="#0039A6"/><rect y="16" width="36" height="8" fill="#D52B1E"/></svg>',en:'<svg width="36" height="24" viewBox="0 0 36 24" style="border-radius:4px;display:block"><rect width="36" height="24" fill="#012169"/><path d="M0 0L36 24M36 0L0 24" stroke="#fff" stroke-width="5"/><path d="M0 0L36 24M36 0L0 24" stroke="#C8102E" stroke-width="1.8"/><path d="M18 0V24M0 12H36" stroke="#fff" stroke-width="7"/><path d="M18 0V24M0 12H36" stroke="#C8102E" stroke-width="4"/></svg>'},LNAME={az:'Azərbaycan dili',ru:'Русский язык',en:'English'};
function renderLang(){var el=$('lang');if(!el)return;var h='<button class="lflag cur" aria-label="'+t('lang')+': '+LNAME[LANG]+'" aria-expanded="'+langOpen+'" onclick="langOpen=!langOpen;renderLang()">'+FLAGS[LANG]+'<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" style="transition:transform .2s;transform:rotate('+(langOpen?180:0)+'deg)"><path d="M6 9l6 6 6-6"/></svg></button>';
 if(langOpen)h+='<div class="lopts">'+['az','ru','en'].filter(function(l){return l!==LANG}).map(function(l){return '<button class="lflag" aria-label="'+LNAME[l]+'" onclick="setLang(\''+l+'\')">'+FLAGS[l]+'</button>'}).join('')+'</div>';
 el.innerHTML=h}

/* ---------- MARŞRUT ---------- */
var homeY=0;
function route(keep){
 if(!keep){if($('v-home').classList.contains('on'))homeY=window.scrollY;prevH=curH;curH=location.hash}
 var h=location.hash,m=h.match(/^#\/avto\/(\d+)/),mc=h.match(/^#\/sirket\/([\w-]+)/)||(h.indexOf('#/sirketler')===0?[h,null]:null),mm=h.match(/^#\/menyu(?:\/(\w+))?/),pk=null;
 if(mm&&mm[1]){for(var k in SLUG)if(SLUG[k]===mm[1])pk=k}
 var v=m?'car':mc?'co':mm?(pk?'page':'menu'):h.indexOf('#/admin')===0?'admin':h.indexOf('#/premium')===0?'prem':h.indexOf('#/muqayise')===0?'cmp':h.indexOf('secilmis')>=0?'fav':h.indexOf('kabinet')>=0?'cab':'home';
 if(v==='home'||v==='fav'||v==='cab'||v==='prem')lastList=h||'#/';
 ['home','fav','cab','car','menu','page','admin','co','prem','cmp'].forEach(function(x){$('v-'+x).classList.toggle('on',x===v)});
 document.body.classList.toggle('detail',v==='car');
 document.body.classList.toggle('full',v==='menu'||v==='page'||v==='admin');
 document.querySelectorAll('nav.tabs a').forEach(function(a){a.classList.toggle('on',a.dataset.tab===v)});
 if(!keep){if(v==='admin'&&window.AD)AD.enter=true;if(v==='cab'&&window.CB)CB.enter=true}if(v==='car'){renderCar(+m[1]);if(!keep)stHit('c',m[1])}if(v==='co'){if(mc[1]&&window.renderCoPage)renderCoPage(mc[1]);else if(window.renderCoList)renderCoList()}if($('allph'))allClose();if(v==='cab'&&window.renderCab)renderCab();if(v==='fav')renderFav();if(v==='prem')renderPremPage();if(v==='cmp')renderCmp();if(v==='home')render();if(v==='menu')renderMenu();if(v==='page')renderPage(pk);if(v==='admin'&&window.renderAdmin)renderAdmin();
 if(!keep)window.scrollTo(0,v==='home'?homeY:0);onScroll()}
function onScroll(){var f=document.querySelector('#v-home .foot');var on=$('v-home').classList.contains('on')&&$('cars').getBoundingClientRect().top<40&&!(f&&f.getBoundingClientRect().top<window.innerHeight);$('fab').classList.toggle('show',on)}
window.addEventListener('hashchange',function(){var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(document.startViewTransition&&!rm&&!document.querySelector('.sheet.on')){try{document.startViewTransition(function(){route()});return}catch(e){}}route()});window.addEventListener('scroll',onScroll,{passive:true});
FAV=FAV.filter(function(id){return CARS.some(function(c){return c.id===id})});try{localStorage.setItem('fav',JSON.stringify(FAV))}catch(e){}
renderAds();applyI18n();render();route();
(function(){var r=document.documentElement,sp=$('splash');if(!r.classList.contains('splash')||!sp)return;try{sessionStorage.setItem('al_sp','1')}catch(e){}
 var go=function(){if(r.classList.contains('spf'))return;r.classList.add('spf')};var w0=Date.now();(function wt(){if(!r.classList.contains('spf')&&Date.now()-w0<1600)return setTimeout(wt,30);go();setTimeout(function(){sp.classList.add('hide');setTimeout(function(){r.classList.remove('splash');applyTheme()},650)},1000)})()})();

function toast(m){var e=document.getElementById('toast');if(!e){e=document.createElement('div');e.id='toast';e.className='toast';document.body.appendChild(e)}e.textContent=m;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('on')},1800)}
function shareCar(id){var c=CARS.filter(function(x){return String(x.id)===String(id)})[0];if(!c)return;var url=location.href.split('#')[0]+'#/avto/'+c.id;var ttl=carName(c)+', '+c.year+' — AVTOLAND.AZ';var txt=carName(c)+', '+c.year+' · '+c.price+' AZN / '+t('perDay');
 if(navigator.share){navigator.share({title:ttl,text:txt,url:url}).catch(function(){});return}
 var done=function(){toast(t('copied'))};
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(url).then(done,function(){prompt('',url)})}else{prompt('',url)}}

function trialEnd(co){if(co.freeUntil)return co.freeUntil;var d=new Date(co.created||Date.now());d.setMonth(d.getMonth()+3);return d.getTime()}
function dmy(ts){var d=new Date(ts);return ('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear()}
function trialLeft(co){return Math.ceil((trialEnd(co)-Date.now())/864e5)}

/* ---- Tariflər və reklam ---- */
function daysLeft(ts){return Math.max(0,Math.ceil((ts-Date.now())/DAY))}
function promoOf(c){return promoTypes(c)[0]||null}
function pubPromo(c){return SET().promo?promoOf(c):null}
function premList(){var l=CARS.filter(function(c){return pubPromo(c)==='prem'});l.sort(function(a,b){return (pr(b,'prem').since||0)-(pr(a,'prem').since||0)||b.id-a.id});return l}
function renderPremPage(){var l=premList();$('premGrid').innerHTML=l.length?l.map(carHTML).join(''):emptyHTML(CARF,t('noCars'),'')}
function premGhost(){return '<div class="car prem ghost" aria-hidden="true"><div class="ph"><span class="vtag gd">Premium</span></div><div class="bd"><i class="sk" style="width:38%"></i><i class="sk" style="width:78%;height:12px"></i><i class="sk" style="width:58%"></i><i class="sk" style="width:46%;height:12px;margin-top:6px"></i></div></div>'}
function renderPrem(){var e=$('premsec');if(e){e.style.display='none';e.innerHTML=''}}

/* ---- Statistika ---- */
var ST=null;
function dkey(t){var d=new Date(t||Date.now());return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function stLoad(){try{ST=JSON.parse(localStorage.getItem('al_st'))}catch(e){}if(!ST||!ST.d)ST={d:{},car:{}};return ST}
function stSave(){var lim=dkey(Date.now()-62*DAY);for(var k in ST.d)if(k<lim)delete ST.d[k];for(var c in ST.car){for(var k2 in ST.car[c])if(k2<lim)delete ST.car[c][k2]}try{localStorage.setItem('al_st',JSON.stringify(ST))}catch(e){}}
function stHit(k,id){try{if(sessionStorage.getItem('al_admin')==='1')return}catch(e){}stLoad();var dk=dkey(),d=ST.d[dk]||(ST.d[dk]={u:0,v:0,c:0,w:0,p:0});d[k]=(d[k]||0)+1;
 if(id){var o=ST.car[id]||(ST.car[id]={});o[dk]=(o[dk]||0)+1}stSave()}
(function(){try{if(sessionStorage.getItem('al_admin')==='1')return;if(!sessionStorage.getItem('al_vis')){sessionStorage.setItem('al_vis','1');var dk=dkey();if(localStorage.getItem('al_u')!==dk){localStorage.setItem('al_u',dk);stHit('u')}stHit('v')}}catch(e){}})();
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('#abWa,#abCall');if(!a)return;var m=location.hash.match(/^#\/avto\/(\d+)/);stHit(a.id==='abWa'?'w':'p',m?m[1]:null)},true);

/* ---- Nümunə elanlar (yalnız admin cihazında) ---- */
function hasSamples(){return false}


/* Premium karusel: növbə ilə sürüşür, əllə də sürüşdürmək olar */
(function(){var hold=0;
 function row(){return document.querySelector('#premsec .premrow')}
 function half(r){var tr=r.firstElementChild,c=r.querySelector('.car');return tr&&c&&tr.dataset.n>2?tr.dataset.n*(c.offsetWidth+12):0}
 document.addEventListener('touchstart',function(e){if(e.target.closest&&e.target.closest('.premrow'))hold=Date.now()},{passive:true});
 document.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('.premrow'))hold=Date.now()});
 document.addEventListener('scroll',function(e){var r=e.target;if(!r.classList||!r.classList.contains('premrow'))return;var h=half(r);if(h&&r.scrollLeft>=h){r.style.scrollSnapType='none';r.scrollLeft-=h;r.offsetWidth;r.style.scrollSnapType=''}},true);
 setInterval(function(){var r=row();if(!r||!r.offsetParent||document.hidden||Date.now()-hold<4000)return;var h=half(r);if(!h)return;var c=r.querySelector('.car');if(!c)return;glide(r,c.offsetWidth+12)},3200);
 function glide(r,dx){var s=r.scrollLeft,t0=performance.now(),D=750;r.style.scrollSnapType='none';(function f(now){var p=Math.min(1,(now-t0)/D),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;r.scrollLeft=s+dx*e;if(p<1&&Date.now()-hold>300)requestAnimationFrame(f);else{var h=half(r);if(h&&r.scrollLeft>=h-1)r.scrollLeft-=h;r.style.scrollSnapType=''}})(t0)}
})();

function rlinkFx(b){b.classList.remove('spin');void b.offsetWidth;b.classList.add('spin');setTimeout(function(){b.classList.remove('spin')},520)}

/* ---- Müqayisə ---- */
function cmpSave(){try{localStorage.setItem('al_cmp',JSON.stringify(CMP))}catch(e){}}
function cmpClean(){var ids=CARS.map(function(c){return c.id});var n=CMP.filter(function(id){return ids.indexOf(id)>=0});if(n.length!==CMP.length){CMP=n;cmpSave()}}
function cmpBtn(id){var on=CMP.indexOf(id)>=0;return on?'<div class="cmpb on"><span>'+CMPI+t('cmp.in')+'</span><a href="#/muqayise">'+t('cmp.go')+' ('+CMP.length+') →</a><button onclick="cmpToggle('+id+')" aria-label="'+t('cmp.rm')+'">✕</button></div>':'<button class="cmpb" onclick="cmpToggle('+id+')">'+CMPI+t('cmp.add')+'</button>'}
function cmpToggle(id){var i=CMP.indexOf(id);if(i>=0)CMP.splice(i,1);else{if(CMP.length>=3){toast(t('cmp.max'));return}CMP.push(id);toast(t('cmp.added'))}cmpSave();var d=$('dCmp');if(d)d.classList.toggle('on',CMP.indexOf(id)>=0);if($('v-fav').classList.contains('on'))renderFav()}
function cmpBar(){var b=$('cmpbar');if(b)b.remove();document.body.classList.remove('hascmp')}
function renderCmp(){FTAB='cmp';location.replace('#/secilmisler')}
function cmpHTML(){cmpClean();var L=CMP.map(function(id){return CARS.filter(function(c){return c.id===id})[0]}).filter(Boolean);
 var h='<div style="display:flex;flex-direction:column;gap:14px;padding-bottom:12px">'+(L.length?'<div style="display:flex;justify-content:flex-end;margin:-4px 0 -6px"><button class="rlink" style="margin:0" onclick="CMP=[];cmpSave();renderFav()">'+t('cmp.clear')+'</button></div>':'');
 if(!L.length){return h+emptyHTML('<path d="M8 3v18M16 3v18"/><path d="M4 8l4-4 4 4M12 16l4 4 4-4"/>',t('cmp.empty'),t('cmp.emptyP'))+'</div>'}
 function best(f,dir){var vals=L.map(f).filter(function(x){return typeof x==='number'&&!isNaN(x)});if(L.length<2||!vals.length)return null;var b=dir>0?Math.max.apply(null,vals):Math.min.apply(null,vals);return vals.filter(function(x){return x===b}).length===vals.length?null:b}
 var rows=[
  [t('priceDay'),function(c){return c.price},-1,function(c){return money(c.price)+' <small>/ '+t('perDay')+'</small>'}],
  [t('class'),null,0,function(c){return vv(c.cls)}],
  [t('year'),function(c){return +c.year},1,function(c){return c.year}],
  [t('trans'),null,0,function(c){return vv(c.tr)}],
  [t('fuel'),null,0,function(c){return vv(c.fuel)}],
  [t('seats'),function(c){return +c.seats},1,function(c){return c.seats}],
  [t('eng'),null,0,function(c){return c.eng||'—'}],
  [t('dep'),function(c){return +c.dep},-1,function(c){return money(c.dep)}],
  [t('minAge'),function(c){return +c.age},-1,function(c){return ageTxt(c.age)}],
  [t('exp'),function(c){return +c.exp},-1,function(c){return expTxt(c.exp)}],
  [t('km'),function(c){return +c.km},1,function(c){return c.km+' '+t('u.km')}],
  [t('del'),null,0,function(c){return c.del?t('yes'):t('no')}],
  [t('company'),null,0,function(c){var co=coOf(c.co);return co?esc2(co.name):'—'}]];
 var col='grid-template-columns:repeat('+L.length+',minmax(0,1fr))';
 h+='<div class="cmpt"><div class="cmph" style="'+col+'">'+L.map(function(c){var p=pics(c);return '<div class="cmpc"><button class="cmpx" onclick="cmpToggle('+c.id+')" aria-label="'+t('cmp.rm')+'">✕</button><a href="#/avto/'+c.id+'" class="cmpph">'+(p?'<img alt="" src="'+p[0]+'">':'')+'</a><a href="#/avto/'+c.id+'" class="cmpn">'+carName(c)+'</a></div>'}).join('')+'</div>'
 +rows.map(function(r){var b=r[1]?best(r[1],r[2]):null;return '<div class="cmpr"><div class="cmpl">'+r[0]+'</div><div class="cmpv" style="'+col+'">'+L.map(function(c){var win=b!==null&&r[1](c)===b;return '<div'+(win?' class="win"':'')+'>'+r[3](c)+'</div>'}).join('')+'</div></div>'}).join('')+'</div>';
 if(L.length<3)h+='<a class="cmpadd" href="#/">+ '+t('cmp.more')+'</a>';
 h+='<p class="count" style="margin:0;font-size:12px">'+t('cmp.note')+'</p></div>';
 return h}
window.addEventListener('hashchange',function(){setTimeout(cmpBar,30)});setTimeout(cmpBar,300);

/* ---- Kompüter versiyası ---- */
var DQ=window.matchMedia?matchMedia('(min-width:1024px)'):null;
function dockFilter(){var f=$('sh-filter'),side=$('dside');if(!f||!side)return;var on=DQ&&DQ.matches;
 if(on&&f.parentNode!==side){side.appendChild(f);f.classList.add('docked');renderFilter()}
 else if(!on&&f.parentNode===side){document.body.appendChild(f);f.classList.remove('docked','on')}}
(function(){var uc=window.updCount;if(uc){window.updCount=updCount=function(){uc.apply(this,arguments);var f=$('sh-filter');if(f&&f.classList.contains('docked')&&$('v-home').classList.contains('on'))render()}}})();
(function(){var rf=renderFilter;window.renderFilter=renderFilter=function(){rf();var f=$('sh-filter');if(f&&f.classList.contains('docked')&&$('v-home').classList.contains('on'))render()}})();
function dLangNext(){var L=['az','ru','en'];setLang(L[(L.indexOf(LANG)+1)%3]);dHead()}
function dLangTog(e){e&&e.stopPropagation();var w=$('dLang').parentNode;w.classList.toggle('open')}
document.addEventListener('click',function(e){var w=document.querySelector('.dlw.open');if(w&&!w.contains(e.target))w.classList.remove('open')});
function dPick(l){document.querySelector('.dlw').classList.remove('open');setLang(l);dHead()}
function dHead(){var b=$('dLang');if(b){b.innerHTML=FLAGS[LANG]+'<svg class="chv" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';b.setAttribute('aria-label',LNAME[LANG]);var m=$('dLm');if(m)m.innerHTML=['az','ru','en'].map(function(l){return '<button class="'+(l===LANG?'on':'')+'" onclick="dPick(\''+l+'\')">'+FLAGS[l]+'<span>'+LNAME[l]+'</span></button>'}).join('')}var v=document.querySelector('.view.on');var id=v?v.id.slice(2):'';document.querySelectorAll('.dnav a[data-dt]').forEach(function(a){a.classList.toggle('on',a.dataset.dt===id)})}
if(DQ){DQ.addEventListener?DQ.addEventListener('change',dockFilter):DQ.addListener(dockFilter)}
window.addEventListener('hashchange',function(){setTimeout(dHead,20)});
dockFilter();dHead();applyI18n&&applyI18n();

/* ---- Şəkillərə su nişanı: AVTOLAND.AZ ---- */
function wmDraw(x,w,h){var s=Math.max(w,h);x.save();x.textAlign='center';x.textBaseline='middle';
 x.font='600 '+Math.round(w*0.085)+'px Poppins, Arial, sans-serif';x.shadowColor='rgba(0,0,0,.25)';x.shadowBlur=Math.round(s*0.006);
 x.fillStyle='rgba(255,255,255,.30)';try{x.letterSpacing=Math.round(w*0.006)+'px'}catch(e){}x.fillText('AVTOLAND.AZ',w/2,h/2);
x.restore()}
function wmPhoto(src){return new Promise(function(ok){var im=new Image();im.onload=function(){try{var cv=document.createElement('canvas');cv.width=im.naturalWidth;cv.height=im.naturalHeight;var x=cv.getContext('2d');x.drawImage(im,0,0);wmDraw(x,cv.width,cv.height);ok(cv.toDataURL('image/jpeg',.72))}catch(e){ok(src)}};im.onerror=function(){ok(src)};im.src=src})}


/* ---- Təsadüfi kliklərin qarşısı: sürüşdürmədən sonra klik sayılmır ---- */
(function(){var sx=0,sy=0,moved=false,t0=0;
 document.addEventListener('touchstart',function(e){var p=e.touches[0];sx=p.clientX;sy=p.clientY;moved=false;t0=Date.now()},{passive:true,capture:true});
 document.addEventListener('touchmove',function(e){var p=e.touches[0];if(Math.abs(p.clientX-sx)>10||Math.abs(p.clientY-sy)>10)moved=true},{passive:true,capture:true});
 document.addEventListener('click',function(e){if(moved&&Date.now()-t0<1200){e.stopPropagation();e.preventDefault();moved=false}},true)})();

/* ---------- REZERVASİYA ---------- */
function isoDay(add){var d=new Date();d.setDate(d.getDate()+(add||0));return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function isoTxt(s){return s.split('-').reverse().join('.')}
function bookings(c){var n=isoDay(0);return (c.bookings||[]).filter(function(b){return b.t>=n}).sort(function(a,b){return a.f<b.f?-1:1})}
function rzCar(id){return CARS.filter(function(x){return x.id===id})[0]}
function rzOpen(id){var c=rzCar(id);if(!c)return;rzClose();var b=bookings(c),d=document.createElement('div');d.id='rzv';
 d.innerHTML='<div class="rzbg" onclick="rzClose()"></div><div class="rzbox" role="dialog" aria-modal="true"><div class="rzhd"><b>'+t('rz.h')+'</b><button aria-label="×" onclick="rzClose()">×</button></div><p class="rzcar">'+esc2(carName(c))+', '+c.year+' · '+money(c.price)+' / '+t('perDay')+'</p>'
 +'<div class="two"><label class="afield">'+t('rz.from')+'<input class="inp" type="date" id="rzf" min="'+isoDay(0)+'" value="'+isoDay(1)+'" onchange="rzCalc('+id+')"></label><label class="afield">'+t('rz.to')+'<input class="inp" type="date" id="rzt" min="'+isoDay(1)+'" value="'+isoDay(2)+'" onchange="rzCalc('+id+')"></label></div>'
 +(b.length?'<div class="rzbusy"><small>'+t('rz.busy')+'</small>'+b.map(function(x){return '<span>'+isoTxt(x.f)+' – '+isoTxt(x.t)+'</span>'}).join('')+'</div>':'')
 +'<div class="cond rows" id="rzsum"></div><p class="rzerr" id="rzerr"></p><button class="btn-main" id="rzgo" onclick="rzSend('+id+')">'+t('rz.send')+'</button><p class="rznote">'+t('rz.note')+'</p></div>';
 document.body.appendChild(d);rzCalc(id)}
function rzClose(){var d=document.getElementById('rzv');if(d)d.remove()}
function rzInfo(c){var f=$('rzf').value,to=$('rzt').value;if(!f||!to||f<isoDay(0)||to<=f)return {err:t('rz.err')};
 var n=Math.round((Date.parse(to)-Date.parse(f))/864e5);
 var clash=bookings(c).some(function(b){return f<b.t&&to>b.f||f===b.f});
 return {f:f,t:to,n:n,sum:n*c.price,err:clash?t('rz.over'):''}}
function rzCalc(id){var c=rzCar(id),r=rzInfo(c);$('rzsum').innerHTML=r.n?'<div><span>'+t('rz.days')+'</span><b>'+r.n+'</b></div><div><span>'+t('rz.total')+'</span><b>'+money(r.sum)+'</b></div>':'';$('rzsum').style.display=r.n?'':'none';$('rzerr').textContent=r.err;$('rzgo').disabled=!!r.err}
function rzSend(id){var c=rzCar(id),r=rzInfo(c);if(r.err){rzCalc(id);return}var co=coOf(c.co),tel=String(co.wa||co.phone||'').replace(/\D/g,'');
 var m=t('rz.wa').replace('{co}',co.name).replace('{car}',carName(c)+' ('+c.year+')').replace('{f}',isoTxt(r.f)).replace('{t}',isoTxt(r.t)).replace('{n}',r.n).replace('{sum}',r.sum);
 window.open('https://wa.me/'+tel+'?text='+encodeURIComponent(m),'_blank');rzClose()}
window.addEventListener('hashchange',rzClose);
