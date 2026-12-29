(() => {
const $ = id => document.getElementById(id);
const fmt = n => {
  if (n >= 1e12) return (n/1e12).toFixed(2).replace(/\.?0+$/,'')+'T';
  if (n >= 1e9) return (n/1e9).toFixed(2).replace(/\.?0+$/,'')+'B';
  if (n >= 1e6) return (n/1e6).toFixed(2).replace(/\.?0+$/,'')+'M';
  if (n >= 1e3) return (n/1e3).toFixed(2).replace(/\.?0+$/,'')+'K';
  return Math.floor(n).toLocaleString('en-GB');
};
const characters = [
['Historical Figures & Legends','Joy Boy','☀',150],['Historical Figures & Legends','Imu','👁',300],['Historical Figures & Legends','Gol D. Roger','👑',550],['Historical Figures & Legends','Rocks D. Xebec','☠',900],['Historical Figures & Legends','Edward Newgate (Prime)','⚓',1400],['Historical Figures & Legends','Nefertari D. Lily','🌺',2100],['Historical Figures & Legends','Ryuma','⚔',3000],['Historical Figures & Legends','The Ancient Kingdom Scholar','📜',4300],['Historical Figures & Legends','Davy Jones','🌊',6000],['Historical Figures & Legends','Nika','☀',8500],
['Pirates','Monkey D. Luffy','🍖',80],['Pirates','Roronoa Zoro','⚔',130],['Pirates','Nami','🍊',190],['Pirates','Usopp','🎯',260],['Pirates','Sanji','🔥',350],['Pirates','Tony Tony Chopper','🦌',460],['Pirates','Nico Robin','📚',590],['Pirates','Franky','🤖',740],['Pirates','Brook','🎻',920],['Pirates','Jinbe','🌊',1150],['Pirates','Portgas D. Ace','🔥',1450],['Pirates','Sabo','🔥',1800],['Pirates','Shanks','🍶',2250],['Pirates','Dracule Mihawk','🗡',2800],['Pirates','Buggy','🤡',3500],['Pirates','Trafalgar Law','🐆',4300],['Pirates','Eustass Kid','🧲',5200],['Pirates','Boa Hancock','🐍',6300],['Pirates','Crocodile','☀',7600],['Pirates','Donquixote Doflamingo','🦩',9200],['Pirates','Kaido','🐉',11000],['Pirates','Charlotte Linlin','🍰',13500],['Pirates','King','🪽',16500],['Pirates','Marco','🪽',20000],['Pirates','Silvers Rayleigh','⚔',24000],
['Revolutionaries','Monkey D. Dragon','🌪',3200],['Revolutionaries','Emporio Ivankov','💄',4700],['Revolutionaries','Belo Betty','🚩',6500],['Revolutionaries','Karasu','🐦',8800],['Revolutionaries','Morley','⛏',11500],['Revolutionaries','Lindbergh','🛠',14500],['Revolutionaries','Koala','🐨',18000],['Revolutionaries','Bartholomew Kuma','📖',22000],
['World Government & Navy','Monkey D. Garp','👊',500],['World Government & Navy','Sengoku','🦚',900],['World Government & Navy','Kong','⭐',1500],['World Government & Navy','Akainu','🌋',2300],['World Government & Navy','Aokiji','❄',3300],['World Government & Navy','Kizaru','✨',4600],['World Government & Navy','Fujitora','🌌',6200],['World Government & Navy','Greenbull','🌳',8000],['World Government & Navy','Smoker','💨',10000],['World Government & Navy','Tashigi','⚔',12500],['World Government & Navy','Koby','🌸',15500],['World Government & Navy','Rob Lucci','🐆',19000],['World Government & Navy','Kaku','🦒',23000],['World Government & Navy','Stussy','🦇',27500],['World Government & Navy','Saint Jaygarcia Saturn','🕷',33000],['World Government & Navy','Saint Figarland Garling','🌙',40000]
];
const upgrades = [
 {id:'tap',name:'Haki Training',desc:'Increase clicks earned per tap.',icon:'👊',kind:'click',base:35,step:1,max:10},
 {id:'crew',name:'Recruit a Deckhand',desc:'Earn passive clicks every second.',icon:'⚓',kind:'cps',base:90,step:1,max:10},
 {id:'dojo',name:'Advanced Haki Dojo',desc:'Sharpen your click power.',icon:'🥋',kind:'click',base:450,step:5,max:10},
 {id:'ship',name:'Thousand Sunny Engine',desc:'Increase clicks per second.',icon:'🚢',kind:'cps',base:700,step:5,max:10},
 {id:'conqueror',name:'Conqueror’s Haki',desc:'A huge boost to every tap.',icon:'⚡',kind:'click',base:4500,step:25,max:10},
 {id:'fleet',name:'Grand Fleet',desc:'Build a powerful passive fleet.',icon:'🏴‍☠️',kind:'cps',base:6500,step:25,max:10}
];
const skins = [
 {id:'strawhat',name:'Straw Hat Pirates',icon:'☠',cost:0,color:'#f4fff6',accent:'#00a83e'},
 {id:'redhair',name:'Red Hair Pirates',icon:'✖',cost:1200,color:'#f8e7d8',accent:'#a83232'},
 {id:'heart',name:'Heart Pirates',icon:'♥',cost:4500,color:'#ffe7ee',accent:'#d74772'},
 {id:'beast',name:'Beasts Pirates',icon:'龍',cost:12000,color:'#f5e4c8',accent:'#8d55bd'},
 {id:'whitebeard',name:'Whitebeard Pirates',icon:'☾',cost:28000,color:'#fff',accent:'#2684c7'},
 {id:'blackbeard',name:'Blackbeard Pirates',icon:'☠',cost:60000,color:'#fff0d2',accent:'#7b5b34'},
 {id:'crossguild',name:'Cross Guild',icon:'☠',cost:125000,color:'#fff',accent:'#c72b2b'},
 {id:'sun',name:'Sun Pirates',icon:'☀',cost:250000,color:'#fff3c4',accent:'#e38b24'}
];
const defaults = {clicks:0,lifetime:0,clickPower:1,cps:0,ownedChars:[],levels:{},ownedSkins:['strawhat'],skin:'strawhat',rebirths:0,codes:[],tab:'all'};
let state;
try { state = {...defaults,...JSON.parse(localStorage.getItem('grandLineClicker')||'{}')}; } catch { state={...defaults}; }
state.levels ||= {}; state.ownedChars ||= []; state.ownedSkins ||= ['strawhat']; state.codes ||= [];
let activeTab='all', titleClicks=0, footerClicks=0;
const codeRewards = {
 'JOYBOY800': {label:'+800 clicks',apply:()=>state.clicks+=800},
 'SUNNY100': {label:'+100 click power',apply:()=>state.clickPower+=100},
 'WILLD': {label:'2x clicks for this run',apply:()=>{state.clicks*=2;state.clickPower*=2;state.cps*=2;}}
};
function save(){localStorage.setItem('grandLineClicker',JSON.stringify(state));}
function mult(){return 1+state.rebirths*.5;}
function charPower(c){return Math.max(1,Math.floor(Math.sqrt(c[3])*0.12));}
function renderStats(){
 $('balance').textContent=fmt(state.clicks);$('rate').textContent=`CLICKS PER SECOND: ${fmt(state.cps*mult())}`;
 $('clickPower').textContent=fmt(state.clickPower*mult());$('crewCount').textContent=`${state.ownedChars.length} / ${characters.length}`;
 $('skinCount').textContent=state.ownedSkins.length;$('lifetime').textContent=fmt(state.lifetime);
 $('rebirthCount').textContent=state.rebirths;$('multiplier').textContent='x'+mult().toFixed(1);
 const maxed=upgrades.every(u=>(state.levels[u.id]||0)>=u.max);
 $('rebirthButton').disabled=!maxed;$('rebirthButton').textContent=maxed?'REBIRTH NOW':'LOCKED';
}
function itemCard({type,icon,title,desc,cost,owned,disabled,onBuy,tag=''}){
 const el=document.createElement('article');el.className=`item ${type}`;
 el.innerHTML=`<div class="item-icon">${icon}</div><div class="item-info"><div class="tag">${tag}</div><div class="item-title"></div><div class="item-desc"></div><div class="item-meta"><span class="price"></span><button class="buy"></button></div></div>`;
 el.querySelector('.item-title').textContent=title;el.querySelector('.item-desc').textContent=desc;
 el.querySelector('.price').textContent=owned?'':`COST: ${fmt(cost)}`;
 const b=el.querySelector('.buy');b.textContent=owned?'OWNED':`BUY · ${fmt(cost)}`;b.disabled=!!disabled||!!owned;b.addEventListener('click',onBuy);
 if(owned)el.querySelector('.item-meta').innerHTML='<span class="owned">✓ OWNED</span>';
 return el;
}
function renderShop(){
 const list=$('shopList');list.innerHTML='';
 let entries=[];
 characters.forEach((c,i)=>entries.push({cost:c[3],type:'character',i}));
 upgrades.forEach(u=>entries.push({cost:u.base*Math.pow(2.15,state.levels[u.id]||0),type:'upgrade',u}));
 skins.forEach(s=>{if(s.id!=='strawhat')entries.push({cost:s.cost,type:'skin',s});});
 entries.sort((a,b)=>a.cost-b.cost);
 entries=entries.filter(e=>activeTab==='all'||(activeTab==='characters'&&e.type==='character')||(activeTab==='upgrades'&&e.type==='upgrade')||(activeTab==='skins'&&e.type==='skin'));
 $('shopCount').textContent=entries.length+' ITEMS';
 entries.forEach(e=>{
  if(e.type==='character'){
   const c=characters[e.i],owned=state.ownedChars.includes(e.i);
   const el=itemCard({type:'character',icon:c[2],title:c[1],desc:`${c[0]} · Adds +${fmt(charPower(c))} click power.`,cost:c[3],owned,disabled:state.clicks<c[3],tag:c[0].toUpperCase(),onBuy:()=>{if(state.clicks<c[3])return;state.clicks-=c[3];state.ownedChars.push(e.i);state.clickPower+=charPower(c);render();}});
   list.append(el);
  } else if(e.type==='upgrade'){
   const u=e.u,l=state.levels[u.id]||0,cost=Math.floor(u.base*Math.pow(2.15,l)),owned=l>=u.max;
   const el=itemCard({type:'upgrade',icon:u.icon,title:u.name,desc:`${u.desc} Level ${l}/${u.max} · +${u.step} ${u.kind==='click'?'click power':'clicks/sec'} per level.`,cost,owned,disabled:state.clicks<cost,tag:u.kind==='click'?'CLICK POWER':'CLICKS PER SECOND',onBuy:()=>{if(state.clicks<cost||l>=u.max)return;state.clicks-=cost;state.levels[u.id]=l+1;if(u.kind==='click')state.clickPower+=u.step;else state.cps+=u.step;render();}});
   list.append(el);
  } else {
   const s=e.s,owned=state.ownedSkins.includes(s.id),active=state.skin===s.id;
   const el=itemCard({type:'skin',icon:s.icon,title:s.name,desc:active?'Currently equipped · Cosmetic only.':(owned?'Owned · equip this cosmetic flag.':'Jolly Roger skin · Cosmetic only, no gameplay bonus.'),cost:owned?0:s.cost,owned:active,disabled:active||(!owned&&state.clicks<s.cost),tag:'FLAG SKIN',onBuy:()=>{if(owned){state.skin=s.id;applySkin();render();return;}if(state.clicks<s.cost)return;state.clicks-=s.cost;state.ownedSkins.push(s.id);state.skin=s.id;applySkin();render();}});
   if(owned&&!active){const b=el.querySelector('.buy');b.textContent='EQUIP';b.disabled=false;}
   list.append(el);
  }
 });
 $('secretFooter').style.opacity=activeTab==='all'||activeTab==='skins'?'1':'.25';
}
function applySkin(){
 const s=skins.find(x=>x.id===state.skin)||skins[0];
 $('jollySvg').querySelector('.flag-ring').style.fill=s.color;
 $('jollySvg').querySelector('.flag-inner').style.fill=s.accent;
 $('skullMark').style.fill=s.color;$('skullMark').style.stroke=s.color;
 $('clickButton').style.background=`linear-gradient(145deg,${s.accent},${s.accent}cc)`;
}
function render(){renderStats();renderShop();save();}
function clickAt(x,y){
 const gain=Math.floor(state.clickPower*mult());state.clicks+=gain;state.lifetime+=gain;
 const f=document.createElement('span');f.className='float';f.textContent='+'+fmt(gain);f.style.left=(x||50)+'%';f.style.top=(y||50)+'%';$('floatingLayer').append(f);setTimeout(()=>f.remove(),900);
 renderStats();save();
}
$('clickButton').addEventListener('click',e=>{const r=$('clickStage')?.getBoundingClientRect()||$('clickButton').getBoundingClientRect();const x=((e.clientX-r.left)/r.width)*100;const y=((e.clientY-r.top)/r.height)*100;clickAt(x,y);});
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.toggle('active',x===b));activeTab=b.dataset.tab;renderShop();}));
function redeem(){
 const code=$('codeInput').value.trim().toUpperCase();const msg=$('codeMessage');
 if(!code){msg.textContent='Enter a code first.';return;}
 if(state.codes.includes(code)){msg.textContent='That code has already been used.';return;}
 if(!codeRewards[code]){msg.textContent='Invalid code. Keep exploring the seas!';return;}
 codeRewards[code].apply();state.codes.push(code);msg.textContent='SUCCESS: '+codeRewards[code].label+' claimed!';$('codeInput').value='';render();
}
$('redeemButton').addEventListener('click',redeem);$('codeInput').addEventListener('keydown',e=>{if(e.key==='Enter')redeem();});
$('rebirthButton').addEventListener('click',()=>{
 if(!upgrades.every(u=>(state.levels[u.id]||0)>=u.max))return;
 if(!confirm('Rebirth now? Your clicks, crew and upgrade levels reset. You keep skins, codes and gain a permanent +50% multiplier.'))return;
 state.clicks=0;state.clickPower=1;state.cps=0;state.ownedChars=[];state.levels={};state.rebirths++;render();
});
$('brandMark').addEventListener('click',()=>{titleClicks++;if(titleClicks===7)$('tickerText').textContent='THE SUN WILL RISE AGAIN — JOYBOY800';});
$('secretFooter').addEventListener('click',()=>{footerClicks++;if(footerClicks===5)$('tickerText').textContent='A WILL PASSED DOWN THROUGH GENERATIONS: WILLD';});
let hiddenTimer=0;
document.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='g'){hiddenTimer++;if(hiddenTimer===4)$('tickerText').textContent='THE SHIP’S LOG HAS A SECRET: SUNNY100';}else if(e.key!=='Shift')hiddenTimer=0;});
setInterval(()=>{if(state.cps>0){const gain=state.cps*mult();state.clicks+=gain;state.lifetime+=gain;renderStats();save();}},1000);
applySkin();render();
})();