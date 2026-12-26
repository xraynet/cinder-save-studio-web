(function(){
'use strict';
const carArt=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 696 218">
<defs>
 <linearGradient id="body" x2=".07" y2="1">
  <stop stop-color="#a8b6c1"/><stop offset=".07" stop-color="#f5f2ec"/><stop offset=".23" stop-color="#83919f"/><stop offset=".4" stop-color="#b0c2cd"/><stop offset=".49" stop-color="#e1e7ea"/><stop offset=".51" stop-color="#bac2ca"/><stop offset=".57" stop-color="#8d9ca7"/><stop offset=".70" stop-color="#c4cdd0"/><stop offset=".77" stop-color="#afbac1"/><stop offset=".95" stop-color="#6d7883"/><stop offset="1" stop-color="#e8eff0"/>
 </linearGradient>
 <linearGradient id="glass" x1=".1" y1="1" x2=".55" y2="0"><stop stop-color="#24323f"/><stop offset=".43" stop-color="#091118"/><stop offset="1" stop-color="#3d4c56"/></linearGradient>
 <linearGradient id="lower" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#647785"/><stop offset=".42" stop-color="#cad3d7"/><stop offset=".8" stop-color="#7b8895"/><stop offset="1" stop-color="#414a56"/></linearGradient>
 <linearGradient id="wheel" x2=".3" y2="1"><stop stop-color="#f9edda"/><stop offset=".45" stop-color="#9198a0"/><stop offset=".6" stop-color="#3b424b"/><stop offset="1" stop-color="#a4b2bd"/></linearGradient>
 <radialGradient id="tire"><stop offset=".68" stop-color="#08090c"/><stop offset=".9" stop-color="#181e24"/><stop offset="1" stop-color="#05070b"/></radialGradient>
 <radialGradient id="shadow"><stop/><stop offset=".62" stop-color="#020303" stop-opacity=".88"/><stop offset="1" stop-opacity="0"/></radialGradient>
 <path id="spoke" d="M-5 -5L-7 -31L5 -33L4 -7L2 1Z" fill="url(#wheel)" stroke="#17191b" stroke-width=".8"/>
 <g id="w">
  <circle r="48" fill="url(#tire)" stroke="#090a0d" stroke-width="3"/>
  <circle r="44" fill="none" stroke="#262a31" stroke-width="1.5" stroke-dasharray="24 7 1 3"/>
  <circle r="36" fill="#0a0f14" stroke="#9ca1a2" stroke-width="2"/>
  <circle r="33" fill="#0d1017" stroke="#414952" stroke-width="3"/>
  <circle r="25" fill="#34393e" stroke="#222632" stroke-width="4"/>
  <circle r="21" fill="none" stroke="#0b1013" stroke-width="2.5" stroke-dasharray="1.3 4"/>
  <path d="M-25 -13Q-33 0 -25 12L-19 9L-19 -11Z" fill="#d4622e"/>
  <use href="#spoke"/><use href="#spoke" transform="rotate(60)"/><use href="#spoke" transform="rotate(120)"/><use href="#spoke" transform="rotate(180)"/><use href="#spoke" transform="rotate(240)"/><use href="#spoke" transform="rotate(300)"/>
  <circle r="10" fill="#60666b" stroke="#303339" stroke-width="3"/><circle r="5" fill="#161921"/><circle r="8" fill="none" stroke="#b9b4a6" stroke-width="2.1" stroke-dasharray="2 8.05"/>
 </g>
</defs>
<ellipse cx="346" cy="192" rx="348" ry="20" fill="url(#shadow)"/>
<path d="M26 158L124 103L536 80L655 120L644 159L570 176L56 176Z" fill="#05090d"/>
<path d="M596 69L660 69L655 64L660 49L632 51L623 63Z" fill="url(#body)" stroke="#4a525a" stroke-width="1.5"/>
<path d="M607 47L668 43L669 50L616 52Z" fill="#8e9da7"/><path d="M607 47L668 43" stroke="#f8e5cd" stroke-width="2"/>
<path d="M26 112L33 106Q48 90 205 76Q255 48 314 26Q334 19 382 20L449 21Q472 22 502 33L588 64L651 63L665 72L662 106L670 112L667 143L615 154L607 153C609 82 495 81 496 155L493 173L203 174L201 150C202 76 91 80 91 150L89 174L16 170L13 159L17 151L16 130L26 126Z" fill="url(#body)" stroke="#222e38" stroke-width="2"/>
<path d="M30 107Q82 93 207 79L292 65L588 65L651 64L655 68L335 85L221 90L52 111Z" fill="#e6edf1" opacity=".82"/>
<path d="M52 101L198 80L206 79L185 88Z" fill="#fff" opacity=".65"/>
<path d="M212 79Q267 46 317 29Q353 19 444 24Q469 25 501 37L565 65L361 75Z" fill="#131a22" stroke="#48535d" stroke-width="1.5"/>
<path d="M229 74L279 48L327 29L316 35L250 74Z" fill="#aebfc8"/>
<path d="M257 73L324 35Q342 27 375 28L422 29L427 65Z" fill="url(#glass)"/>
<path d="M440 29Q466 29 492 39L541 61L446 65Z" fill="url(#glass)"/>
<path d="M349 29L318 70L335 70L391 28ZM484 38L459 64L489 62L501 43Z" fill="#c8dce4" opacity=".072"/>
<path d="M430 28L437 67L443 67L437 28Z" fill="#515c64"/><path d="M265 74L559 62" stroke="#050b11" stroke-width="5"/>
<path d="M239 84L588 67" fill="none" stroke="#e4e9eb" stroke-width="1.7"/>
<path d="M12 159L20 151L85 150L82 163L89 172L17 170Z" fill="url(#lower)"/>
<path d="M14 166L89 167L90 174L11 174Z" fill="#343f49"/>
<path d="M20 135L64 132L58 146L19 149Z" fill="#10191f"/><path d="M21 138L57 136M18 143L54 140" stroke="#525e68" stroke-width="1.4"/>
<path d="M21 112L62 105L66 109L56 121L25 127Z" fill="#17242b"/><path d="M24 113L58 108L55 117L22 123Z" fill="#eff5f5"/><path d="M49 109L60 108L55 117L48 118Z" fill="#ffae55"/>
<path d="M630 73L664 72L662 90L638 90Z" fill="#6f141e"/><path d="M639 77H665L662 84H641Z" fill="#ff392d"/><path d="M641 77H662" stroke="#ffb5a4" stroke-width="2"/>
<path d="M659 105L618 106L614 112L664 111M604 138L660 130L663 140L609 151Z" fill="#53616c"/>
<path d="M595 101L657 100L661 105L602 108M199 118L497 106L490 113L202 125M18 127L87 120L84 126L17 133" fill="#1f2933"/>
<path d="M201 121L491 109M608 104L656 102" stroke="#84919a" stroke-width="1.4"/>
<path d="M88 154C82 75 206 74 205 153M494 153C492 75 604 75 611 152" fill="none" stroke="#697a86" stroke-width="3.5"/>
<path d="M85 146C86 108 116 93 143 93Q193 92 204 136M490 144C492 104 526 91 553 91Q594 91 610 133" fill="none" stroke="#dce4e9" stroke-width="3"/>
<path d="M208 147L487 141L485 159L208 160Z" fill="url(#lower)"/>
<path d="M202 161L493 158L493 173L201 173Z" fill="url(#lower)"/><path d="M204 164L491 161" stroke="#f4f4f2" stroke-width="1.7"/>
<path d="M204 173L493 171L497 176H201Z" fill="#1a232c"/>
<path d="M236 80Q219 92 224 126L228 155L425 153Q449 148 452 114L452 77L442 69M452 79L476 77M572 66L603 101" fill="none" stroke="#36434f" stroke-width="1.4"/>
<rect x="405" y="86" width="30" height="7" rx="3.5" fill="#3c4953" transform="rotate(-3 405 86)"/><path d="M408 86L433 85" stroke="#ccd4d8" stroke-width="2.5"/>
<path d="M259 79L267 63L286 59L294 69L287 76L267 75Z" fill="#161f28"/>
<path d="M264 66L271 60L287 59Q296 62 292 69L266 71Z" fill="url(#body)"/>
<rect x="206" y="96" width="11" height="4" rx="2" fill="#ff9b3a"/><path d="M204 152L218 153L207 129Z" fill="#25343e"/>
<path d="M16 155L72 154M223 138L433 133M619 117L659 114" stroke="#fff" opacity=".42" stroke-width="1.5"/>
<path d="M613 148L639 143L639 151L616 155Z" fill="#10171c"/><path d="M616 151L637 147" stroke="#768087" stroke-width="2"/>
<use href="#w" transform="translate(146 149) rotate(12)"/><use href="#w" transform="translate(552 149) rotate(12)"/>
</svg>`;
const paths={
 folder:'M3 19V5a1 1 0 0 1 1-1h5l2 3h8a2 2 0 0 1 2 2v1H6L3 19a1 1 0 0 0 1 1h14a2 2 0 0 0 2-1.5L22 10h-2',
 file:'M6 3h8l5 5v12H6zM14 3v6h5M9 13h7m-7 3h5',
 right:'m9 5 7 7-7 7',down:'m5 9 7 7 7-7',back:'M20 12H4m7-7-7 7 7 7',arr:'M4 12h16m-7-7 7 7-7 7',
 warn:'M10.6 4.3a1.6 1.6 0 0 1 2.8 0l8.3 14A1.6 1.6 0 0 1 20.3 21H3.7a1.6 1.6 0 0 1-1.4-2.7ZM12 9v5m0 3v.4',
 edit:'m15 5 4 4M4 20l4.5-1L21 6.5 17.5 3 5 15.5Z',
 tune:'M3 7h3m4 0h11M3 17h11m4 0h3M8 4v6m8 4v6',
 cup:'M7 3h10v5a5 5 0 1 1-10 0ZM7 5H3v2q0 5 6 5m8-7h4v2q0 5-6 5m-3 2v5m-4 2h8',
 book:'M12 6Q9 3 3 5v14q5-2 9 1 4-3 9-1V5q-6-2-9 1Zm0 0v14',
 car:'M3 12l2-2 2-6h10l2 6 2 2v7h-3v-2H6v2H3Zm2-2h14M6 14h2m8 0h2',
 wheel:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 11q9-3 18 0M3 12q8 1 8 9m10-9q-8 1-8 9M12 13v.1',
 bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',
 lock:'M6 10h12a1 1 0 0 1 1 1v9H5v-9a1 1 0 0 1 1-1Zm2 0V7a4 4 0 0 1 8 0v3m-4 4v2',
 unlock:'M6 10h12a1 1 0 0 1 1 1v9H5v-9a1 1 0 0 1 1-1Zm2 0V7a4 4 0 0 1 7.5-2.2M12 15v2',
 shield:'M12 2Q9 5 4 5v6q0 7 8 11 8-4 8-11V5q-5 0-8-3ZM8.5 12l2.5 2.5 5-5',
 check:'m4 12 5 5L20 6',plus:'M4 12h16m-8-8v16',minus:'M4 12h16',
 info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5m0-9v.2',
 reset:'M4 5v6h6m-6 0a8 8 0 1 1 2 7',
 del:'M9 5H21v14H9l-7-7ZM12 9l6 6m0-6-6 6',
 cross:'m6 6 12 12M18 6 6 18',save:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 swap:'M4 7h16l-4-4M20 17H4l4 4',dot:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM8 12l3 3 5-6',
 search:'M21 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0M21 21l-4.3-4.3'
}
const I=(n,s=19)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[n]}"/></svg>`
const logo='<svg class="logo" viewBox="0 0 31 20"><path fill="#ffb17c" d="M8 1h7L7 19H0Zm9 0h7l-8 18H9Zm9 0h5l-8 18h-5Z"/></svg>';
const names={km:['车辆里程',16777215,'km'],race:['对战场次',999999,'场'],story:['已完成章节',5009,'章'],title:['称号编号',32766,''],power:['动力点数',24,'点'],handling:['操控点数',24,'点'],stars:['对战星数',999999,''],streak:['连胜记录',32766,''],wins:['对战胜场',2147483647,'']};
const hp=[0,360,400,420,450,470,500,530,550,580,600,620,640,660,680,700,720,740,760,780,800,810,815,820,825];
const numeric=['km','race','story','title'];
const protectedKeys=['stars','streak','wins'];
const editable=[...numeric,'power','handling'];
// 解锁限制开关：?unlock（或 #unlock）路由参数，或短时间快速点车图 10 次切换
const urlParams=new URLSearchParams(location.search);
const urlUnlock=(urlParams.has('unlock')&&!/^(0|false|off)$/i.test(urlParams.get('unlock')||'1'))||/(^|[#&])unlock(=1|=true|=on)?($|&)/i.test(location.hash||'');
let unlocked=urlUnlock;
const isUnlocked=()=>data?!!data.unlock:unlocked;
const fmt=x=>Number(x).toLocaleString('en-US');
const grade=p=>p>=21?['DG','极速偏向']:p>=19?['D','动力偏向']:p>=15.5?['B','均衡型']:p>=13.5?['G','操控偏向']:['HG','操控优先'];
const btn=(act,cls,label,text)=>`<button data-a="${act}" class="${cls}" aria-label="${label}">${text}</button>`;
const head=(name,reset='')=>`<header>${btn('back','headbtn','返回',I('back',21))}<strong>${name}</strong>${reset?btn('reset','right','重置',I('reset',16)+'重置'):''}</header>`;
const foot=(a,t,n,ico='check')=>`<div class="foot">${n?`<div class="note">${I('shield',15)}${n}</div>`:''}${btn(a,'cta',t,ico==='arr'?t+I(ico,19):I(ico,19)+t)}</div>`;
const row=(a,ico,t,v,d='')=>btn(a,'row'+(d?' more':''),t,`<span class="icon">${I(ico)}</span><span>${t}${d?'<b>'+d+'</b>':''}</span><span class="value">${v}</span>${I('right',15)}`);
const ring=(x,y,r,a)=>[x+Math.sin(a*Math.PI/180)*r,y-Math.cos(a*Math.PI/180)*r].map(n=>n.toFixed(2)).join(',');
function dial(p,h,stock){
 let g='';for(let i=0;i<=64;i++){
 const a=-101+i*202/64,on=i<=Math.round(p/24*64);
 g+=`<path d="M${ring(170,154,i%8?121:115,a)} L${ring(170,154,135,a)}" stroke="${on?(i>55?'#ff805f':'#ffb17c'):'#3b4653'}" stroke-width="${i%8?3:4}" stroke-linecap="round"/>`
 }
 for(let i=0;i<=4;i++){let pos=ring(170,154,106,-101+i*50.5).split(',');g+=`<text x="${pos[0]}" y="${+pos[1]+4}" text-anchor="middle" fill="#909dad" font-size="12" font-weight="550">${[0,6,12,18,24][i]}</text>`;}
 const a=-101+p/24*202;
 return `<svg viewBox="0 0 340 202">${g}<path transform="translate(170,154) rotate(${a})" d="M0 -142l-5 18 5 6 5-6Z" fill="#fff1da"/></svg><div class="readout"><div><span class="metric">${p?hp[p]:stock}</span><small>马力</small></div><div class="grade"><b>${grade((34+p-h)/2)[0]}</b> · ${grade((34+p-h)/2)[1]}</div></div>`
}

const el=document.querySelector('main'),q=s=>el.querySelector(s);
const send=(op,x={})=>window.Cinder.send(JSON.stringify({op,index,...x}));
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const number=s=>s==null?'—':/^\d+(\.\d+)?$/.test(s)?String(s).replace(/^\d+/,v=>v.replace(/\B(?=(\d{3})+(?!\d))/g,',')):esc(s);
const invalid=(n,k)=>n!=null&&(!(k==='km'?/^\d+(\.\d{1,3})?$/:k==='wins'?/^\d{1,10}$/:/^\d{1,9}$/).test(n)||+n>(k==='km'?16777215.999:names[k][1]));
// 称号数据库（titles.js）：数据来自 Project Cinder 1.01 名字字符与称号对照表，按名称 / 日文原名 / 编号筛选
const TD=window.CINDER_TITLES||{total:0,list:[]};
const titleMap=new Map();for(const t of TD.list)titleMap.set(t[0],{zh:t[1],ja:t[2]||''});
let titleQuery='',titleLimit=120;
const titleInfo=id=>titleMap.get(+id)||null;
const titleText=id=>{const t=titleInfo(id);return (t?t.zh:'未知称号')+' · #'+id};
function titleFilter(qs){
 const q=String(qs||'').trim().toLowerCase(),out=[];
 if(!q){for(const t of TD.list)out.push({id:t[0],zh:t[1]});return out}
 for(const t of TD.list){const id=t[0],zh=t[1],ja=t[2]||'';if(zh.toLowerCase().includes(q)||(ja&&ja.toLowerCase().includes(q))||String(id).includes(q))out.push({id,zh})}
 if(/^\d+$/.test(q)){const n=+q,idx=out.findIndex(x=>x.id===n);if(idx>0){const exact=out.splice(idx,1)[0];out.unshift(exact)}}
 return out;
}
function titleListHtml(list,cur){
 const shown=list.slice(0,titleLimit);
 if(!shown.length)return `<p class="tempty">${I('search',22)}没有匹配的称号</p>`;
 return shown.map(t=>`<button data-a="title-pick" data-id="${t.id}" class="trow${String(t.id)===String(cur)?' on':''}"><span class="tname">${esc(t.zh)}</span><span class="tid">#${t.id}</span>${String(t.id)===String(cur)?I('check',16):''}</button>`).join('');
}
function updateTitleList(){
 const listEl=q('.tlist');if(!listEl||!data||page!=='title')return;
 const cur=String(car().now.title),list=titleFilter(titleQuery),shown=Math.min(list.length,titleLimit);
 listEl.innerHTML=titleListHtml(list,cur);
 const mt=q('.tmatch');if(mt)mt.textContent='匹配 '+list.length+' 个';
 const more=q('.tmore');
 if(more){const rest=list.length-shown;more.hidden=rest<=0;if(rest>0)more.innerHTML=I('down',16)+'显示更多（剩余 '+rest+' 个）'}
 const clr=q('.tclear');if(clr)clr.hidden=!titleQuery;
 const inp=q('#title-q');if(inp&&inp.value!==titleQuery)inp.value=titleQuery;
 if(window.I18N){window.I18N.localize(listEl);if(mt)window.I18N.localize(mt);if(more)window.I18N.localize(more)}
}
const dirty=c=>{const keys=isUnlocked()?editable.concat(protectedKeys):editable;return keys.filter(k=>c.before[k]!==c.now[k]);};
// 车卡姓名编辑器（namechars.js）：5 个字符编码（0–255），未用槽位 -1，按表格「名字字符」映射
const NC=window.CINDER_NAME_CHARS||{total:0,chars:[]};
const nameChars=NC.chars||[];
const nameNormMap=new Map();
for(let i=0;i<nameChars.length;i++){
 const c=nameChars[i];if(!c||!c[0])continue;
 const k=c[0].normalize('NFKC');if(k.length===1&&!nameNormMap.has(k))nameNormMap.set(k,i);
}
const NAME_TABS=[['kata','片假名'],['hira','平假名'],['latin','字母'],['digit','数字'],['symbol','符号'],['other','其他'],['all','全部']];
const nameGroups={};NAME_TABS.forEach(([k])=>nameGroups[k]=[]);
for(let i=0;i<nameChars.length;i++){
 const cat=(nameChars[i]&&nameChars[i][1])||'';
 const g=cat==='片假名'?'kata':cat==='平假名'?'hira':(cat==='大写字母'||cat==='小写字母')?'latin':cat==='数字'?'digit':cat==='符号'?'symbol':'other';
 nameGroups[g].push(i);nameGroups.all.push(i);
}
const NAME_MARKS=new Set(['゛','゜','ﾞ','ﾟ','\u3099','\u309A','\u309B','\u309C']);
const NAME_HAND=new Set(['゜','ﾟ','\u309A','\u309C']);
function parseNameText(raw){
 const codes=[],bad=[];
 for(const ch of Array.from(String(raw||''))){
  if(NAME_MARKS.has(ch)){
   const mark=NAME_HAND.has(ch)?'\u309A':'\u3099';
   if(codes.length){
    const prev=codes[codes.length-1],base=(nameChars[prev]&&nameChars[prev][0])||'';
    const comp=(base+mark).normalize('NFC'),nk=comp.normalize('NFKC');
    if(nk.length===1&&nameNormMap.has(nk)){codes[codes.length-1]=nameNormMap.get(nk);continue}
   }
   codes.push(NAME_HAND.has(ch)?39:38);continue;
  }
  let id=nameNormMap.get(ch);
  if(id===undefined){const n=ch.normalize('NFKC');if(n.length===1)id=nameNormMap.get(n)}
  if(id===undefined){if(!bad.includes(ch))bad.push(ch);continue}
  codes.push(id);
 }
 let err='';
 if(bad.length)err='不支持的字符：'+bad.map(c=>'「'+c+'」').join('');
 else if(codes.length>5)err='最多 5 个字符（当前 '+codes.length+' 个）';
 const slots=[-1,-1,-1,-1,-1];for(let i=0;i<Math.min(5,codes.length);i++)slots[i]=codes[i];
 return {codes:slots,count:codes.length,err};
}
function nameTextFromCodes(codes){
 let s='';if(!codes)return s;
 for(const c of codes){if(c<0)break;const row=nameChars[c];if(row)s+=row[0]}
 return s;
}
const nameGlyph=code=>{const c=nameChars[code];if(!c)return '?';return c[0]==='\u3000'?'␣':c[0]};
const nameEmptyText=()=>window.I18N&&window.I18N.isEN()?'Empty':'空';
const nameListEq=(a,b)=>!!a&&!!b&&a.length===b.length&&a.every((v,i)=>v===b[i]);
const nameDataDirty=()=>!!(data&&data.name&&!nameListEq(data.name.before,data.name.now));
function namePickerHtml(){
 const ids=nameGroups[nameCat]||nameGroups.kata||[];
 return ids.map(id=>{
  const c=nameChars[id]||['?'];
  const isSp=c[0]==='\u3000';
  const label=(isSp?(window.I18N&&window.I18N.isEN()?'space':'空格'):c[0])+' #'+id;
  return `<button data-a="name-char" data-id="${id}" class="ncell${isSp?' sp':''}" aria-label="${esc(label)}" title="${esc(label)}"><span class="ncell-ch">${esc(isSp?'␣':c[0])}</span><small>#${id}</small></button>`;
 }).join('');
}
function nameChipsHtml(){
 const TR=window.I18N?window.I18N.tr:(s=>s);
 return NAME_TABS.map(([k,t])=>`<button data-a="name-cat" data-cat="${k}" class="nchip${nameCat===k?' on':''}">${esc(TR(t))}</button>`).join('');
}
const mainHeader=()=>`<header><div class="brand">${logo}CINDER<i></i><span>存档工坊</span></div><div class="head-actions"><button class="headbtn langbtn" data-a="lang" aria-label="切换语言" title="切换语言">${window.I18N&&window.I18N.isEN()?'中':'EN'}</button><a class="headbtn link" href="https://github.com/xraynet/cinder-save-studio-web" target="_blank" rel="noopener" aria-label="GitHub 仓库" title="GitHub 仓库"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.15 0 .3.2.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg></a><a class="star-btn" href="https://github.com/xraynet/cinder-save-studio-web/stargazers" target="_blank" rel="noopener" aria-label="在 GitHub 上 Star 本仓库" title="在 GitHub 上 Star"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.2l3.1 6.3 6.9 1-5 4.9 1.2 6.9L12 18l-6.2 3.3L7 14.4 2 9.5l6.9-1L12 2.2Z"/></svg><span>Star</span></a>${btn('open','headbtn','打开存档',I('folder',20))}</div></header>`;
const COUNTER_URL='https://count.getloli.com/get/@xraynet-cinder-save-studio?theme=rule34';
const counterRow=()=>`<div class="counter"><img src="${COUNTER_URL}" width="315" height="100" alt="本站访问计数" loading="lazy" referrerpolicy="no-referrer"></div>`;
const tagFor=c=>`<div class="tag">${I('car',17)} ${esc(c.label)}${isUnlocked()?'<span class="badge">已解锁限制</span>':''}</div>`;
const protectedRow=()=>`<div class="protected" role="group" aria-label="${isUnlocked()?'记录（已解锁可编辑）':'只读记录'}"><span>${I(isUnlocked()?'unlock':'lock',15)} 对战星数 <b>${number(car().stars)}</b></span><i></i><span>${I(isUnlocked()?'unlock':'lock',15)} 连胜记录 <b>${number(car().streak)}</b></span></div>`;
const opts=(act,t)=>btn(act,'smallbtn',t,t);
const help='在游戏启动器打开「资源管理 → 存档管理」，导出需要处理的槽位（Cinder 原始导出存档通常命名为 Cinder-Save-*.bin，例如 Cinder-Save-3.bin）。\n\n如果普通导出失败，请在原设备使用游戏内的修复功能，或使用兼容版本的「只读救援导出」生成 .cinderrescue 文件。\n\n独立工具无法访问游戏私有目录。请勿卸载游戏、清除数据或覆盖原档。';
function aboutHtml(){
 const en=window.I18N&&window.I18N.isEN();
 const lnk=(href,label)=>`<a class="lnk" href="${href}" target="_blank" rel="noopener">${label}</a>`;
 const BILI='https://space.bilibili.com/1195339737',ORIG='https://github.com/Allannn-sudo',NICE='https://niceapi.net/',ARX='https://github.com/ARX233',REPO='https://github.com/xraynet/cinder-save-studio-web',SONIC_BILI='https://space.bilibili.com/3645643',SONIC_GH='https://github.com/xraynet',SUPER='https://github.com/smolderyguest/Super3DXPlus',SUPER_AUTHOR='https://github.com/smolderyguest',NX='https://nova-net.work/',TIRA='https://github.com/Tira-tw';
 const duo=(a1,h1,a2,h2)=>`<span class="who">${lnk(h1,a1)}/${lnk(h2,a2)}</span>`;
 const lead=en
  ? `${lnk(NICE,'Project Cinder')} is a WMMT3DX+ Recomp Mobile Port Project made by ${lnk(ARX,'ARX')}. The original project ${lnk(ORIG,'RE3DX+')} has been taken down; ${lnk(NICE,'Cinder')} is one of the successor maintenance branches of ${lnk(ORIG,'RE3DX+')}.`
  : `${lnk(NICE,'Project Cinder')} 是由 ${lnk(ARX,'ARX')} 制作的 WMMT3DX+ 的 Recomp Mobile Port Project。原项目 ${lnk(ORIG,'RE3DX+')} 已下架，${lnk(NICE,'Cinder')} 是 ${lnk(ORIG,'RE3DX+')} 的后续继任维护分支之一。`;
 const credits=en
  ? `<div class="credit"><span class="role">Original ${lnk(ORIG,'RE3DX+')} project (taken down)</span>${duo('高桥凉介のFC',BILI,'Allannn-sudo',ORIG)}</div><div class="credit"><span class="role">${lnk(NICE,'Cinder')} game and save editor</span>${lnk(ARX,'ARX')}</div><div class="credit"><span class="role">RE3DX+ fork ${lnk(SUPER,'Super3DX+')}</span><span class="who">${lnk(SUPER_AUTHOR,'smolderyguest')}</span></div><div class="credit"><span class="role">RE3DX+ fork ${lnk(NX,'NX3DX+')}</span><span class="who">a_lexis/${lnk(TIRA,'Nxy')}</span></div><div class="credit"><span class="role">${lnk(REPO,'Web save editor')}</span>${duo('Sonic',SONIC_BILI,'xraynet',SONIC_GH)}</div>`
  : `<div class="credit"><span class="role">原项目 ${lnk(ORIG,'RE3DX+')}（已下架）</span>${duo('高桥凉介のFC',BILI,'Allannn-sudo',ORIG)}</div><div class="credit"><span class="role">${lnk(NICE,'Cinder')} 游戏及存档编辑器</span>${lnk(ARX,'ARX')}</div><div class="credit"><span class="role">RE3DX+ 分支 ${lnk(SUPER,'Super3DX+')}</span><span class="who">${lnk(SUPER_AUTHOR,'smolderyguest')}</span></div><div class="credit"><span class="role">RE3DX+ 分支 ${lnk(NX,'NX3DX+')}</span><span class="who">a_lexis/${lnk(TIRA,'Nxy')}</span></div><div class="credit"><span class="role">${lnk(REPO,'网页版存档编辑器')}</span>${duo('Sonic',SONIC_BILI,'xraynet',SONIC_GH)}</div>`;
 const note=en
  ? `This web save editor is based on the original APK ${lnk('apk/Cinder-Save-Studio-2.0.apk','Cinder-Save-Studio-2.0')} and adds a Chinese/English UI, Unlock mode, a title picker with filtering, card-name editing from the 256-character table, full save-text editing with line-by-line diff review, plaintext garage editing, and more. Supports Cinder-exported saves (the game's original export is usually named Cinder-Save-*.bin; exported/imported through the game, with save validation, so modified copies may not work) and plaintext garages from RE3DX+, NX3DX+, and Super3DX+ (extracted unencrypted garage source files from the save directory; edit, save, then replace the garage source file — no Cinder validation, and usability depends on in-game testing). Plaintext editing has only been tested on some fields and samples; for more changes, learn the format and edit manually via "Full save text", keep a backup, and test it yourself.`
  : `本 Web 版存档编辑器基于原版 APK ${lnk('apk/Cinder-Save-Studio-2.0.apk','Cinder-Save-Studio-2.0')} 制作，并在原版基础上新增中英双语界面、解锁限制模式、称号选择器与筛选、车卡姓名编辑（256 字符表）、完整存档文本编辑、行级差异核对、明文 garage 文本编辑等功能。支持 Cinder 导出的存档（游戏原始导出通常命名为 Cinder-Save-*.bin），以及 RE3DX+、NX3DX+、Super3DX+ 的明文 garage。Cinder 存档通过游戏「导出 / 导入」并有校验，修改后的副本不一定可用；明文 garage 是从存档目录提取的未加密 garage 源文件，修改并另存后替换回原 garage 源文件，不走 Cinder 校验，修改可用性以游戏实测为准。明文编辑仅测试过部分字段与样本，更多修改请自行了解格式并通过「完整存档文本」手动编辑，修改前请保留原档并自行测试。`;
 const disc=en
  ? 'Disclaimer: This is an unofficial fan project, not affiliated with, authorized by, or endorsed by Bandai Namco Entertainment Inc. or its affiliates. Wangan Midnight and related names, trademarks, and game content belong to Bandai Namco and their respective owners. This project is for study, research, and save-file maintenance only. Please support the official release.'
  : '免责声明：本项目为非官方粉丝项目，与株式会社万代南梦宫娱乐（Bandai Namco Entertainment Inc.）及其关联公司无任何关联，未获其授权或认可。Wangan Midnight（湾岸ミッドナイト）等相关名称、商标与游戏内容版权归万代南梦宫及各自权利人所有。本项目仅供学习研究与存档维护，请支持正版。';
 return `<div class="about"><p class="lead">${lead}</p><p class="note">${note}</p><div class="credits">${credits}</div><p class="disc">${disc}</p></div>`;
}
function hero(c){
 const text=c?c.label.replace(/－/g,'-'):'PROJECT CINDER',model=text.match(/\[([^\]]+)\]$/);
 const brand=text.split(' ')[0],name=text.slice(brand.length+1).replace(/\s*\[[^\]]+\]$/,'');
 return `<div class="stage ${c?'':'intro'}"><div class="speed"><i></i><i></i><i></i></div><div class="model"><div class="over">${c?esc(brand.toUpperCase()):'SAVE STUDIO   /   2.0'}</div><div class="spread"><h1 class="${c&&name.length>18?'long':''}">${c?esc(name):'PROJECT CINDER'}</h1>${model?'<div class="plate">'+esc(model[1])+'</div>':''}</div></div><div class="car">${carArt}</div></div>`;
}
let page='start',data=null,index=0,key='',draft='',selected=false,reset=false,power=0,handling=0,timer;
let rawDraft='',rawInitial='';
let nameSlots=[-1,-1,-1,-1,-1],nameBefore=[-1,-1,-1,-1,-1],nameSel=0,nameCat='kata',nameErr='';
let taps=0,tapLast=0,tapTimer=0;
const car=()=>data.cars[index];
function go(next){page=next;paint()}
function initNameState(){
 const src=data&&data.name;
 nameBefore=(src?src.before:[-1,-1,-1,-1,-1]).slice(0,5);
 nameSlots=(src?src.now:[-1,-1,-1,-1,-1]).slice(0,5);
 while(nameSlots.length<5)nameSlots.push(-1);
 const empty=nameSlots.indexOf(-1);
 nameSel=empty<0?4:empty;nameErr='';
}
function nameSlotsDirty(){return !nameListEq(nameSlots,nameBefore)}
function syncNameInput(){
 const inp=q('#name-text');if(inp)inp.value=nameTextFromCodes(nameSlots);
}
function updateNameUI(opts={}){
 if(page!=='name'||!data)return;
 const sl=q('.nslots');
 if(sl){
  sl.innerHTML=nameSlots.map((code,i)=>{
   const empty=code<0;
   const glyph=empty?'—':nameGlyph(code);
   return `<button data-a="name-slot" data-i="${i}" class="nslot${i===nameSel?' on':''}${empty?' empty':''}" aria-label="${i+1}: ${empty?'-1':esc(glyph)}"><span class="nslot-ch">${esc(glyph)}</span><small>${empty?'-1':'#'+code}</small></button>`;
  }).join('');
 }
 const nc=q('.ncodes');
 if(nc)nc.textContent='name '+nameSlots.map(c=>c<0?'-1':c).join(' ');
 if(opts.grid){
  const ch=q('.nchips'),gr=q('.ngrid');
  if(ch)ch.innerHTML=nameChipsHtml();
  if(gr)gr.innerHTML=namePickerHtml();
 }
 const inp=q('#name-text');
 if(inp&&!opts.keepInput&&inp.value!==nameTextFromCodes(nameSlots))inp.value=nameTextFromCodes(nameSlots);
 const wrap=q('.ninput');if(wrap)wrap.classList.toggle('bad',!!nameErr);
 const er=q('.nerr'),hint=q('.nhint');
 if(er){er.classList.toggle('show',!!nameErr);if(nameErr){const TR=window.I18N?window.I18N.tr:(s=>s);er.innerHTML=I('warn',15)+'<span>'+esc(TR(nameErr))+'</span>'}else er.innerHTML=''}
 if(hint)hint.hidden=!!nameErr;
 const cta=q('.cta');if(cta)cta.disabled=!!nameErr||!nameSlotsDirty();
 if(window.I18N){if(sl)window.I18N.localize(sl);if(opts.grid){const ch=q('.nchips'),gr=q('.ngrid');if(ch)window.I18N.localize(ch);if(gr)window.I18N.localize(gr)}}
}
function hideTapProgress(){const i=q('.tapind');if(i)i.remove()}
function showTapProgress(n){
 let ind=q('.tapind');
 if(!ind){ind=document.createElement('div');ind.className='tapind';ind.setAttribute('aria-hidden','true');el.appendChild(ind)}
 ind.textContent='🔒（'+n+'/10）';
 const c=q('.car'),pr=el.getBoundingClientRect(),cr=c&&c.getBoundingClientRect();
 if(cr){ind.style.left=(cr.left-pr.left+cr.width/2)+'px';ind.style.top=(cr.bottom-pr.top-12)+'px'}
 ind.classList.remove('pop');void ind.offsetWidth;ind.classList.add('pop');
}
function registerTap(){
 const now=Date.now();
 if(now-tapLast>900){taps=0;hideTapProgress()}
 tapLast=now;taps++;
 clearTimeout(tapTimer);tapTimer=setTimeout(()=>{taps=0;hideTapProgress()},1500);
 if(taps>=10){taps=0;clearTimeout(tapTimer);hideTapProgress();toggleUnlock();return}
 if(!isUnlocked())showTapProgress(taps);
}
function toggleUnlock(){
 const next=!(data?!!data.unlock:unlocked);
 unlocked=next;
 if(data){
  data.unlock=next;
  if(!next)for(const c of data.cars){
   c.stars=c.before.stars;c.streak=c.before.streak;c.wins=c.before.wins;
   c.now.stars=c.before.stars;c.now.streak=c.before.streak;c.now.wins=c.before.wins;
  }
 }
 send('unlock',{on:next});
 if(page==='home'||page==='start'||page==='other')paint();
 notice(next?'已解锁限制：调校上限与只读战绩已开放。Cinder 存档有校验机制，解锁后的修改通过游戏导入不一定可行，请自行测试；明文 garage 修改后替换回存档目录的 garage 源文件，可用性以游戏实测为准。':'已恢复标准限制（未另存的战绩改动已放弃）。');
}
function paint(){
 let ui='',c=data&&car(),v=c&&c.now,base=c&&c.before,tag=c&&tagFor(c);
 if(page==='start'){
 ui=mainHeader()+`<div class="content">${hero(null)}<h2 class="topline">修复或编辑存档</h2>
 <div class="filebox"><div class="heading gap">${I('file',21)} 打开存档备份或 garage 源文件</div><p class="fine">支持 Cinder 游戏导出的存档（原始导出通常命名为 Cinder-Save-*.bin，也支持 .cindergarage / .cinderrescue / 本地 .cgp；通过游戏导出 / 导入，带存档校验），以及明文 garage 文本（.txt / .garage / 无扩展名；从存档目录提取 garage 源文件，修改后替换回源文件，不执行 Cinder 校验）。请选择对应文件。</p></div>
 ${isUnlocked()?`<div class="callout wrap">${I('unlock',16)} 限制已解锁：调校点数与只读战绩（星数/连胜/胜场）可自由编辑。<br>Cinder 存档有校验机制，解锁后的修改通过游戏导入不一定可行，请自行测试；明文 garage 修改后替换回存档目录的 garage 源文件，可用性以游戏实测为准。</div>`:''}
 <div class="title">操作流程</div><div class="group"><div class="row"><span class="icon">01</span>检查存档，选择车辆<span class="pin"></span></div><div class="row"><span class="icon">02</span>修复异常或手动调整<span class="pin"></span></div><div class="row"><span class="icon">03</span>备份原件，另存新副本<span class="pin"></span></div></div>
 <div class="spread">${opts('help','游戏里导不出来怎么办？')}${opts('about','署名与声明')}</div></div>`+counterRow()+foot('open','选择存档文件','离线处理，不上传存档','folder');
 }else if(page==='home'){
 const any=data.cars.some(a=>a.bad),changes=data.cars.reduce((n,a)=>n+dirty(a).length,0)+(nameDataDirty()?1:0);
 ui=mainHeader()+`<div class="content">${btn('cars','source','切换车辆',I('file',16)+'<span>'+esc(data.source)+'</span><span class="pin">车辆 '+(c?index+1:0)+' / '+data.cars.length+'</span>'+I('down',14))}`;
 if(c){
 const bad=invalid(v.km,'km'),issue=numeric.find(k=>invalid(v[k],k));
 ui+=hero(c)+`<div class="alert ${bad?'':'ok'}"><div class="heading ${bad?'warning':'mint'}">${I(bad?'warn':'dot',17)}${bad?'车辆里程异常':'车辆里程正常'}</div>
 <div class="spread"><div><span class="metric">${number(v.km)}</span>${v.km.endsWith(' m')?'':'<span class="unit">km</span>'}</div>${btn('edit-km','mini','手动修改里程',I('edit',15)+'手动修改')}</div>
 <p>${bad?'请手动输入 0 至 16,777,215 km 的整数。':v.km!==c.before.km?'已调整，等待另存副本。':'原始里程在允许范围内。'}</p></div>
 <div class="spread title">车辆数据<small>${changes?'共修改 '+changes+' 项 · ':''}${isUnlocked()?'限制已解锁 · ':''}车辆插图仅供示意</small></div>
 <div class="group">${c.tunable?row('tune','tune','性能调校',(v.power?hp[v.power]:c.stock)+' 马力 / '+grade((34+v.power-v.handling)/2)[0]):''}${row('other','book','其他数值',issue&&issue!=='km'?'有异常值':(isUnlocked()?'场次 · 章节 · 称号 · 战绩':'场次 · 章节 · 称号'))}${protectedRow()}</div>
 <div class="spread title">高级编辑<small>车卡姓名 · 完整文本输入框模式</small></div>
 <div class="group">${data.name?row('edit-name','edit','车卡姓名',esc(nameTextFromCodes(data.name.now)||nameEmptyText())):''}${row('raw-edit','edit','完整存档文本','手动编辑')}</div>`;
 }else ui+='<div class="callout">这份旧存档没有独立的车辆记录，可以尝试格式修复。</div>';
 if(data.garageOnly){
 if(data.source==='明文车库文件')ui+='<p class="fine">明文 garage 文本模式：不执行 Cinder 存档校验，仅按原文本修改并原样保留其他行。</p>';
 else ui+='<p class="fine">仅含单独车库，不含计时、剧情凭据、车卡选择及化身历史。</p>';
 }
 if(data.problem||data.automatic)ui+='<div class="callout wrap">'+esc(data.problem||data.automatic)+'</div>';
 ui+=`<div class="spread">${opts('copy','复制诊断摘要')}${opts('help','使用说明')}</div></div>`+foot(any?'fix':'review',any?'处理异常数值':'核对修复并另存','本机处理，保留原始存档','arr');

 }else if(page==='edit'){
 let [label,max,unit]=names[key],badOrig=invalid(base[key],key);
 ui=head(key==='km'?'修改里程':'修改'+label,'reset')+`<div class="content">${tag}
 <div class="original"><span class="inline gap muted">原始${key==='km'?'里程':'数值'}${badOrig?'<span class="badge">超限</span>':''}</span><span><span class="metric">${number(base[key])}</span><span class="unit">${String(base[key]).endsWith(" m")?"":unit}</span></span></div>
 <div class="edit"><div class="spread"><span>${key==='km'?'新里程':'新数值'}</span>${btn('max','mini','填入上限','填入上限')}</div>
 <div class="input"><input aria-label="输入${label}" inputmode="none" autocomplete="off" spellcheck="false" placeholder="请输入" maxlength="18" value="${draft?fmt(draft):''}"><span class="unit">${unit}</span></div>
 <div class="help"></div></div>
 <div class="keys">${[1,2,3,4,5,6,7,8,9,'清空',0,'删除'].map(x=>btn('key-'+x,typeof x==='string'?'soft':'',''+x,x==='删除'?I('del',25):x)).join('')}</div><div class="fill"></div>
 </div>${foot('apply','确认修改','仅修改副本，保留原档')}`;
 }else if(page==='tune'){
 const u=isUnlocked(),total=(c.before.power+c.before.handling);
 if(!u){const lo=Math.max(0,total-24),hi=Math.min(24,total);power=Math.max(lo,Math.min(hi,power));handling=total-power}
 ui=head('性能调校','reset')+`<div class="content">${tag}<div class="gauge"></div>
 <div class="total"><span>调校点数 <b>${u?power+handling:total}</b><small>${u?' / 已解锁':' / 34'}</small></span><span class="inline ${u?'mint':''}" style="gap:5px;font-size:13px">${I(u?'unlock':'lock',14)}${u?'限制已解锁':'上限锁定'}</span></div>
 ${['动力','操控'].map((t,i)=>`<div class="tuner" data-side="${i}"><div class="spread"><span class="inline">${I(i?'wheel':'bolt',19)}${t}</span><div><strong></strong><small> / 24</small></div></div><div class="control">${btn(u?'adj-'+i+'-minus':'step-'+(i?'up':'down'),'step','减少'+t,I('minus',18))}<div class="range">${'<i></i>'.repeat(24)}<input type="range" aria-label="${t}点数" min="${u?0:Math.max(0,total-24)}" max="${u?24:Math.min(24,total)}" step="1"></div>${btn(u?'adj-'+i+'-plus':'step-'+(i?'down':'up'),'step','增加'+t,I('plus',18))}</div></div>`).join('')}
 <div class="fine">${I(u?'unlock':'info',16)}<span>${u?'限制已解锁：动力与操控各自 0–24 可任意设置，不受 34 点总预算和原值约束（可 24+24，也可 0+0）。<br>Cinder 存档有校验机制：超限数值不会通过游戏标准格式校验，通过游戏导入不一定可行，请自行测试；明文 garage 修改后替换回存档目录的 garage 源文件，可用性以游戏实测为准。':'单项最多 24 点，合计最多 34 点。<br>'+(total?'按现有点数分配，增加一项会等量减少另一项。':'此车尚无可分配的调校点数。')}</span></div>
 </div>${foot('tuneOK','确认调校','')}`
 }else if(page==='other'){
 const list=['race','story','title'].filter(k=>v[k]!=null),u=isUnlocked();
 const prot=[['stars','cup'],['streak','bolt'],['wins','cup']].filter(([k])=>v[k]!=null);
 const protHtml=u
  ? `<div class="spread title">战绩记录<small>已解锁可编辑</small></div>${prot.length?`<div class="group">${prot.map(([k,ico])=>row('edit-'+k,ico,names[k][0],number(v[k]),(invalid(v[k],k)?'异常 · ':'')+'允许 0 至 '+fmt(names[k][1]))).join('')}</div>`:'<p class="fine">此车原档没有战绩记录。</p>'}<div class="fine">${I('unlock',16)}限制已解锁：对战星数、连胜、胜场可编辑并随副本另存。</div>`
  : `<div class="spread title">只读记录</div><div class="group">${protectedRow()}<div class="protected"><span>${I('lock',15)} 对战胜场 <b>${number(c.wins)}</b></span></div></div><div class="fine">${I('shield',16)}对战星数、连胜和胜场只读，修复和手动编辑均保留原值。</div>`;
 ui=head('其他数值')+`<div class="content">${tag}<p class="sub">仅列出原档已有的记录。请选择游戏已收录的称号编号，否则可能显示未知称号。</p><div class="group">${list.map(k=>row('edit-'+k,k==='race'?'cup':'book',k==='title'?'称号':names[k][0],k==='title'?esc(titleText(v[k])):number(v[k]),(invalid(v[k],k)?'异常 · ':'')+'允许 0 至 '+fmt(names[k][1]))).join('')}</div>${protHtml}</div>${foot('home','返回车辆总览','编辑中的数值尚未写入文件')}`

 }else if(page==='title'){
 const cur=String(v.title),ti=titleInfo(cur),list=titleFilter(titleQuery),shown=Math.min(list.length,titleLimit),changedTitle=cur!==String(base.title);
 ui=head('选择称号')+`<div class="content">${tag}
 <div class="tcur"><div class="tcur-main"><span class="tcur-k">当前称号</span><strong class="tcur-n">${esc(ti?ti.zh:'未知称号')}</strong></div><div class="tcur-side"><span class="tcur-id">#${esc(cur)}</span>${changedTitle?btn('title-restore','mini','还原为原档称号','还原原档'):''}</div></div>
 <div class="tsearch">${I('search',17)}<input id="title-q" type="search" autocomplete="off" spellcheck="false" placeholder="搜索称号名称或编号" aria-label="搜索称号" value="${esc(titleQuery)}"><button data-a="title-clear" class="tclear" aria-label="清空搜索" title="清空搜索"${titleQuery?'':' hidden'}>${I('cross',15)}</button></div>
 <div class="tmeta"><span>共 ${TD.total} 个称号</span><span class="tmatch">匹配 ${list.length} 个</span></div>
 <div class="tlist">${titleListHtml(list,cur)}</div>
 ${list.length>shown?`<button data-a="title-more" class="tmore">${I('down',16)}显示更多（剩余 ${list.length-shown} 个）</button>`:''}
 <div class="tfoot">${opts('title-manual','手动输入编号')}</div>
 </div>`;

 }else if(page==='name'){
 const orig=nameTextFromCodes(data.name?data.name.before:null);
 ui=head('编辑车卡姓名','reset')+`<div class="content namepage">
 <div class="ncard">
  <div class="spread"><span class="ncard-k">车卡姓名 · 5 位字符</span><span class="ncard-orig"><span>原档：</span>${esc(orig||nameEmptyText())}</span></div>
  <div class="nslots"></div>
  <div class="ncodes"></div>
 </div>
 <div class="nedit">
  <div class="spread"><span>输入姓名</span><span>${btn('name-back','mini','退格','退格')}${btn('name-clear','mini','清空','清空')}</span></div>
  <div class="ninput">${I('edit',17)}<input id="name-text" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="24" placeholder="输入姓名（最多 5 个字符）" aria-label="输入姓名"></div>
  <div class="nerr" role="alert"></div>
  <div class="nhint">${I('info',15)}<span>直接输入英文、数字或假名，或点选下方字符；不足 5 位自动用 -1 补齐。</span></div>
 </div>
 <div class="spread title">字符选择器<small>共 256 个字符 · 点击上方槽位选择位置</small></div>
 <div class="nchips"></div>
 <div class="ngrid"></div>
 </div>${foot('name-apply','确认修改','仅修改副本，保留原档')}`;
}else if(page==='raw'){
 const lineCount=rawDraft===''?0:rawDraft.split('\n').length,mod=rawDraft!==rawInitial;
 ui=head('完整存档文本','reset')+`<div class="content rawpage">${tag||''}
 <div class="rawmeta"><span class="rawmeta-line">共 ${lineCount} 行 · ${rawDraft.length} 字符</span><span class="rawstate${mod?' mod':''}">${mod?'已修改':'未修改'}</span></div>
 <textarea id="raw-text" class="rawtext" spellcheck="false" autocomplete="off" autocapitalize="off" wrap="off" aria-label="完整存档文本"></textarea>
 <div class="fine">${I('info',16)}<span>直接编辑整份车库文本（UTF-8），可手动修改姓名编码等任意字段。每行须保持游戏格式。<br>Cinder 存档有校验机制，文本修改后通过游戏导入不一定可行；明文 garage 另存后替换回存档目录中的 garage 源文件，可用性以游戏实测为准，请自行测试。</span></div>
 </div>${foot('raw-apply','应用文本','仅修改副本，保留原档')}`;

 }else if(page==='review'){
 const plainMode=data.source==='明文车库文件', canSave=data.backup||plainMode;
 ui=head('核对修改')+`<div class="content">${data.garageOnly&&!plainMode?'<p class="alert warning">仅恢复车库，请优先使用完整备份。</p>':''}<div class="callout wrap">${esc(data.review)}</div>`;
 if(data.rawDiff&&data.rawDiff.length){
  ui+=`<div class="spread title">文本改动<small>${data.rawDiff.length} 处改动</small></div><div class="rawdiff">`+data.rawDiff.map(x=>`<div class="rawrow">${x.o!=null?`<div class="rawold">- ${esc(x.o)}</div>`:''}${x.n!=null?`<div class="rawnew">+ ${esc(x.n)}</div>`:''}</div>`).join('')+`</div>`;
 }
 if(data.name&&!nameListEq(data.name.before,data.name.now)){
  const nb=esc(nameTextFromCodes(data.name.before)||nameEmptyText()),nn=esc(nameTextFromCodes(data.name.now)||nameEmptyText());
  ui+=`<div class="item nitem"><span>车卡姓名</span><div class="pair"><span class="muted">${nb} <small>name ${esc(data.name.before.join(' '))}</small></span>${I('arr',14)}<span class="mint">${nn} <small>name ${esc(data.name.now.join(' '))}</small></span></div></div>`;
 }
 for(const a of data.cars){
 const keys=dirty(a);if(!keys.length)continue;
 ui+=tagFor(a)+keys.map(k=>{const isT=k==='title';const bv=isT?esc(titleText(a.before[k])):number(a.before[k]),av=isT?esc(titleText(a.now[k])):number(a.now[k])+' '+names[k][2];return `<div class="item"><span>${isT?'称号':names[k][0]}</span><div class="pair"><span class="muted">${bv}</span>${I('arr',14)}<span class="mint">${av}</span></div></div>`}).join('');
 if(a.racePower&&keys.includes('power'))ui+='<p class="fine">调校后清除上次比赛的临时马力设置。</p>';
 }
 const reviewSummary=isUnlocked()?(plainMode?'已解锁限制：战绩与调校可超出原版范围；明文 garage 从存档目录提取 garage 源文件，修改并另存后替换回该源文件，可用性以游戏实测为准。':'已解锁限制：战绩与调校可超出原版范围，另存副本未经游戏标准格式校验；Cinder 存档有校验机制，通过游戏导入不一定可行，请自行测试。'):'保留原档、对战星数、连胜和胜场。';
 const fb=!!data.writeFallback;
 const reviewBackup=plainMode?'明文 garage 无需先备份原件，核对后可直接另存副本；另存后替换回存档目录中的 garage 源文件，原档不会被修改，可用性以游戏实测为准。':(data.backup?(fb?'备份已发起下载（未回读验证）。':'原件备份已核验。'):'请先保存一份原始文件备份。');
 ui+=`<div class="fine">${I(isUnlocked()?'unlock':'shield',18)}<span>${reviewSummary}${reviewBackup}新文件未加密，请妥善保管。</span></div>`;
 if(!plainMode&&data.backup&&fb)ui+=`<div class="spread">${opts('redownload','再次下载备份')}</div>`;
 ui+=`</div>`+foot(canSave?'save':'backup',plainMode?'另存明文副本':(data.backup?'另存可导入副本':'先备份原件'),'请选择新的空文件','save');
 }else if(page==='done'){
 const plainDone=data.source==='明文车库文件', fb=!!data.writeFallback;
 const doneTitle=fb?'已发起下载':'已保存并回读验证';
 const fbNote=fb?'<br><br>浏览器降级模式无法回读磁盘文件。请确认下载目录中已出现文件；若未收到，请检查下载权限或拦截设置，然后点击“再次下载副本”。':'';
 ui=head('已另存副本')+`<div class="content">${hero(null)}<h2 class="mint">${doneTitle}</h2><div class="callout">${plainDone?'将刚才另存的明文 garage 文件替换回游戏存档目录中的 garage 源文件（如游戏要求固定文件名，请改回原名，例如 garage1）。':'在 Cinder 启动器打开「资源管理 → 存档管理 → 导入存档」，选择一个空位，导入刚才另存的 .cindergarage 文件（Cinder 原始导出通常是 Cinder-Save-*.bin）。'}<br><br>${plainDone?'修改是否可用以游戏实测为准，请核对车辆与进度后再继续游戏。原档未被修改。':'请核对车辆与进度，再继续游戏。原件和备份都已保留；Cinder 存档有校验机制，修改后导入不一定可行，请以游戏实测为准。'}${fbNote}</div>${fb?`<div class="spread">${opts('redownload','再次下载副本')}</div>`:''}</div>`+foot('open','打开其他存档','','folder');
 }
 el.innerHTML=ui;
 if(page==='raw')initRaw();
 if(page==='edit')updateValue();
 if(page==='name')updateNameUI({grid:true});
 if(page==='tune')updateTune();
 if(window.I18N)window.I18N.localize(el);
}
function initRaw(){
 const t=q('#raw-text');if(!t)return;
 t.value=rawDraft;
 updateRawState();
}
function updateRawState(){
 const t=q('#raw-text');if(!t)return;
 const lines=rawDraft===''?0:rawDraft.split('\n').length,mod=rawDraft!==rawInitial;
 const ml=q('.rawmeta-line'),st=q('.rawstate'),cta=q('.cta');
 if(ml){ml.textContent='共 '+lines+' 行 · '+rawDraft.length+' 字符';if(window.I18N)window.I18N.localize(ml)}
 if(st){st.textContent=mod?'已修改':'未修改';st.classList.toggle('mod',mod);if(window.I18N)window.I18N.localize(st)}
 if(cta)cta.disabled=!mod||rawDraft.trim()==='';
}
function updateValue(){
 const bad=!reset&&(draft===''||!/^\d+$/.test(draft)||+draft>names[key][1]);
 const f=q('input');f.value=reset?number(car().before[key]):draft===''?'':number(draft);
 f.style.fontSize=f.value.length>10?'28px':'';
 q('.edit').classList.toggle('invalid',bad&&draft!=='');
 q('.help').innerHTML=I('info',16)+(reset?'保留原值及精度':(bad&&draft!==''?'超出范围，请输入 ':'允许范围  ')+ '0 – '+fmt(names[key][1])+' '+names[key][2]);
 if(window.I18N)window.I18N.localize(q('.help'));
 q('.cta').disabled=bad;
}
function updateTune(){
 const u=isUnlocked();
 if(u){
  power=Math.max(0,Math.min(24,power));handling=Math.max(0,Math.min(24,handling));
  q('.gauge').innerHTML=dial(power,handling,car().stock);
  const tb=q('.total b');if(tb)tb.textContent=power+handling;
  el.querySelectorAll('.tuner').forEach((t,i)=>{
   const n=i?handling:power;
   t.style.color=i?'var(--mint)':'var(--orange)';
   t.querySelector('strong').textContent=n;
   const inp=t.querySelector('input');inp.value=n;inp.disabled=false;
   t.querySelectorAll('i').forEach((v,k)=>v.classList.toggle('on',k<n));
   t.querySelectorAll('button')[0].disabled=n<=0;t.querySelectorAll('button')[1].disabled=n>=24;
  });
  return;
 }
 const total=car().before.power+car().before.handling,lo=Math.max(0,total-24),hi=Math.min(24,total);
 power=Math.max(lo,Math.min(hi,power));handling=total-power;
 q('.gauge').innerHTML=dial(power,handling,car().stock);
 el.querySelectorAll('.tuner').forEach((t,i)=>{
 const n=i?total-power:power;
 t.style.color=i?'var(--mint)':'var(--orange)';
 t.querySelector('strong').textContent=n;
 t.querySelector('input').value=n;t.querySelector('input').disabled=lo===hi;
 t.querySelectorAll('i').forEach((v,k)=>v.classList.toggle('on',k<n));
 t.querySelectorAll('button')[0].disabled=n<=lo;t.querySelectorAll('button')[1].disabled=n>=hi;
 });
}
function sheet(title,body){
 const panel=document.createElement('div');panel.className='bottomsheet';
 panel.innerHTML=`<div class="sheet"><div class="spread"><h2>${title}</h2>${btn('close','headbtn','关闭',I('cross'))}</div>${body}</div>`;
 el.appendChild(panel);
 if(window.I18N)window.I18N.localize(panel);
}
window.notice=msg=>{
 const old=q('.toast');if(old)old.remove();
 clearTimeout(timer);
 const text=window.I18N?window.I18N.tr(msg):msg;
 const t=document.createElement('div');t.className='toast';t.textContent=text;el.appendChild(t);timer=setTimeout(()=>t.remove(),text.length>28?6000:3500);
};
window.working=b=>document.querySelector('#busy').hidden=!b;
window.failed=msg=>sheet('暂时无法完成',`<div class="callout wrap">${esc(msg)}</div>${opts('copy','复制诊断摘要')}`);
window.opened=d=>{data=d;unlocked=!!d.unlock;index=Math.max(0,d.cars.findIndex(a=>a.bad));go('home')};
window.receive=d=>{data=d;unlocked=!!d.unlock;go(d.review?'review':((page==='edit'&&key!=='km')||page==='title')?'other':'home')};
window.rawopened=d=>{rawDraft=d&&typeof d.text==='string'?d.text:'';rawInitial=rawDraft;go('raw')};
window.written=backup=>{
 const lw=window.Cinder&&window.Cinder.lastWrite,fb=!!(lw&&lw.fallback);
 if(data)data.writeFallback=fb;
 if(backup){if(data)data.backup=true;go('review');notice(fb?'已发起备份下载，请检查浏览器下载。':'原件已备份并核验。')}else go('done')
};
window.goBack=()=>{
 const panel=q('.bottomsheet');if(panel){panel.remove();return true}
 if(page==='start')return false;
 if(page==='done'){data=null;go('start');return true}
 if(page==='home'){
  if(data.cars.some(c=>dirty(c).length)||nameDataDirty()){sheet('关闭当前存档？','<p class="fine">未另存的修改会丢失，原文件不会改变。</p>'+btn('discard','cta','关闭存档','关闭存档'));return true}
  data=null;go('start');return true;
 }
 if(page==='raw'){go('home');return true}
 if(page==='edit'&&key!=='km'||page==='title'){go('other');return true}
 go('home');return true;
};
function edit(k){
 const allowed=isUnlocked()?numeric.concat(protectedKeys):numeric;
 if(!allowed.includes(k)||car().now[k]==null)return;
 key=k;const value=car().now[k];draft=invalid(value,k)?'':String(Math.trunc(+value));
 selected=true;reset=draft!==''&&value===car().before[k]&&!Number.isInteger(+value);go('edit');
}
el.addEventListener('focusin',e=>{if(e.target.matches('.input input')&&selected)e.target.select()});
el.addEventListener('input',e=>{
 if(page==='raw'&&e.target.id==='raw-text'){rawDraft=e.target.value;updateRawState();return}
 if(page==='name'&&e.target.id==='name-text'){
  const res=parseNameText(e.target.value);
  nameSlots=res.codes;nameErr=res.err;
  const empty=nameSlots.indexOf(-1);nameSel=empty<0?4:empty;
  updateNameUI({keepInput:true});return;
 }
 if(page==='title'&&e.target.id==='title-q'){titleQuery=e.target.value;titleLimit=120;updateTitleList();return}
 if(page==='edit'){
 const raw=e.target.value.replace(/,/g,'').trim();
 if(/^\d{0,12}$/.test(raw))draft=raw.replace(/^0+(?=\d)/,'');
 else {draft='';notice('请输入范围内的整数')}
 selected=false;reset=false;updateValue();
 }else if(page==='tune'){
 const side=+e.target.closest('.tuner').dataset.side,val=Number(e.target.value);
 if(isUnlocked()){if(side===0)power=val;else handling=val}
 else{const total=car().before.power+car().before.handling;power=side?total-val:val;handling=total-power}
 updateTune();
 }
});
el.addEventListener('click',e=>{
 if(e.target.classList.contains('bottomsheet')){e.target.remove();return}
 const carTap=e.target.closest&&e.target.closest('.car');
 if(carTap&&(page==='home'||page==='start')&&!e.target.closest('button')){registerTap();return}
 const b=e.target.closest('button');if(!b || b.disabled)return;
 const a=b.dataset.a;
 if(a==='lang'){window.I18N.setLang(window.I18N.isEN()?'zh':'en');return}
 if(a==='close'){q('.bottomsheet').remove();return}
 if(a==='copy')return send('copy');
 if(a==='back')return goBack();
 if(a==='help')return sheet('取出存档',`<p class="callout wrap">${help}</p>`);
 if(a==='about')return sheet('署名与声明',aboutHtml());
 if(a==='discard'){data=null;return go('start')}
 if(a==='open'&&data&&page!=='done'&&(data.cars.some(c=>dirty(c).length)||nameDataDirty()))
 return sheet('切换存档？','<p class="fine">打开其他文件会丢弃未另存的修改。</p>'+btn('switch','cta','继续选择','继续选择'));
 if(a==='open'||a==='switch'){if(q('.bottomsheet'))q('.bottomsheet').remove();return send('open')}
 if(a==='redownload')return send('redownload');
 if(a==='cars')return sheet('选择车辆',data.cars.map((c,i)=>btn('car-'+i,'entry','车辆 '+(i+1),esc(c.label)+(c.bad?'<span class="warning">异常</span>':dirty(c).length?'<span class="mint">已修改</span>':I('right',15)))).join('')||'<p class="fine">无独立车辆记录</p>');
 if(a.startsWith('car-')){index=+a.slice(4);return go('home')}
 if(a==='fix'){
 index=data.cars.findIndex(c=>c.bad);
 const k=numeric.find(field=>invalid(car().now[field],field));
 if(k)return edit(k);
 go('home');return notice('请检查该车的异常数值。');
 }
 if(a==='edit-name'){initNameState();return go('name')}
 if(a==='name-cat'){nameCat=b.dataset.cat||'kata';updateNameUI({grid:true,keepInput:true});return}
 if(a==='name-char'){
  const id=+b.dataset.id;
  if(!Number.isInteger(id)||id<0||id>=nameChars.length)return;
  let filled=nameSlots.indexOf(-1);if(filled<0)filled=5;
  if(nameSel<filled)nameSlots[nameSel]=id;
  else if(filled<5){nameSlots[filled]=id;nameSel=Math.min(filled+1,4)}
  else{nameSel=Math.min(nameSel,4);nameSlots[nameSel]=id}
  nameErr='';updateNameUI();return;
 }
 if(a==='name-slot'){
  const i=+b.dataset.i;let filled=nameSlots.indexOf(-1);if(filled<0)filled=5;
  if(i>=0&&i<=filled){nameSel=Math.min(i,4);updateNameUI()}
  return;
 }
 if(a==='name-back'){
  const inp=q('#name-text'),canonical=nameTextFromCodes(nameSlots);
  if(inp&&inp.value!==canonical){
   inp.value=Array.from(inp.value).slice(0,-1).join('');
   const res=parseNameText(inp.value);nameSlots=res.codes;nameErr=res.err;
   const empty=nameSlots.indexOf(-1);nameSel=empty<0?4:empty;
   updateNameUI({keepInput:true});return;
  }
  let filled=nameSlots.indexOf(-1);if(filled<0)filled=5;
  if(filled>0){nameSlots[filled-1]=-1;nameSel=filled-1}
  nameErr='';updateNameUI();return;
 }
 if(a==='name-clear'){nameSlots=[-1,-1,-1,-1,-1];nameSel=0;nameErr='';updateNameUI();return}
 if(a==='name-apply'){if(!nameErr)send('name',{codes:nameSlots});return}
 if(a==='raw-edit'){send('rawedit');return}
 if(a==='raw-apply'){if(rawDraft!==rawInitial&&rawDraft.trim()!=='')send('raw',{text:rawDraft});return}
 if(a==='edit-title'){titleQuery='';titleLimit=120;return go('title')}
 if(a==='title-manual')return edit('title');
 if(a==='title-restore')return send('edit',{key:'title',reset:true});
 if(a==='title-pick'){const id=b.dataset.id;if(id!=null&&id!=='')return send('edit',{key:'title',value:String(id),reset:false});return}
 if(a==='title-clear'){titleQuery='';titleLimit=120;updateTitleList();return}
 if(a==='title-more'){titleLimit+=120;updateTitleList();return}
 if(a.startsWith('edit-'))return edit(a.slice(5));
 if(a==='reset'){
 if(page==='raw'){rawDraft=rawInitial;const t=q('#raw-text');if(t)t.value=rawDraft;updateRawState()}
 else if(page==='name'){nameSlots=nameBefore.slice(0,5);while(nameSlots.length<5)nameSlots.push(-1);const empty=nameSlots.indexOf(-1);nameSel=empty<0?4:empty;nameErr='';updateNameUI()}
 else if(page==='tune'){power=car().before.power;handling=car().before.handling;updateTune()}else{
 const n=car().before[key];reset=!invalid(n,key);draft=reset?String(Math.trunc(+n)):'';selected=true;updateValue()
 }return;
 }
 if(a==='max'){draft=String(names[key][1]);selected=true;reset=false;updateValue();return}
 if(a.startsWith('key-')){
 let k=a.slice(4);if(k==='清空')draft='';else if(k==='删除')draft=draft.slice(0,-1);
 else if(selected||draft==='0')draft=k;else if(draft.length<12)draft+=k;
 selected=false;reset=false;updateValue();return;
 }
 if(a==='apply')return send('edit',{key,value:draft,reset:!!reset});
 if(a==='tune'){power=car().now.power;handling=car().now.handling;return go('tune')}
 if(a.startsWith('adj-')){
 const p=a.split('-'),side=+p[1],d=p[2]==='plus'?1:-1;
 if(side===0)power=Math.max(0,Math.min(24,power+d));else handling=Math.max(0,Math.min(24,handling+d));
 updateTune();return;
 }
 if(a.startsWith('step-')){const total=car().before.power+car().before.handling;if(a==='step-up')power+=1;else power-=1;handling=total-power;updateTune();return}
 if(a==='tuneOK')return send('tune',{power,handling});
 if(['backup','review','save'].includes(a))return send(a);
 if(a==='other'||a==='home')go(a);
});
if(window.I18N)window.I18N.onChange=()=>{const p=q('.bottomsheet');if(p)p.remove();paint();};
if(urlUnlock)send('unlock',{on:true});
paint();


})();
