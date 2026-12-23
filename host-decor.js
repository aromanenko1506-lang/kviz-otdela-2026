"use strict";
// Host-only decorations. Shared quiz functions and the player are unchanged.
(()=>{
const glyphs={};
function ink(name,path,view='0 0 64 64',weight=2.35){
  glyphs[name]='<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" viewBox="'+view+'" fill="none" stroke="#241934" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+weight+'">'+path+'</svg>';
}
ink('snowman',`
<path stroke-width="3" d="M17 42 5 35m1 1-1-6m1 6-5 1M45 40l12-11m-2 2 1-7m0 7 6-1"/>
<path fill="#fffdf8" d="M21 31C6 38 7 60 29 61 53 63 58 45 42 32Z"/>
<path d="M16 45q0 15 23 12" stroke="#c3e2ff" stroke-width="4"/>
<path fill="#fffefa" d="M16 21C13 39 48 41 47 24 48 4 19 6 16 21Z"/>
<path fill="#ffb5ad" stroke="none" d="M20 27a4 2.5 0 1 0 8 0 4 2.5 0 1 0-8 0m18 0a3 2 0 1 0 6 0 3 2 0 1 0-6 0"/>
<g fill="#221839" stroke="none"><circle cx="27" cy="23" r="1.85"/><circle cx="39" cy="22.5" r="1.85"/><circle cx="33" cy="44" r="1.9"/><circle cx="33" cy="51" r="1.9"/></g>
<path d="M29 30q4 4 8-1" stroke-width="1.8"/>
<path d="M32 25q0-2 10 0-9 5-10 2Z" fill="#ff9a2c" stroke-width="1.5"/>
<path d="M19 18C17 8 26-1 35 5q7 1 10 10Z" fill="#ff5772"/>
<path d="M26 10q0-4 5-5" stroke="#ffb2b5"/><path d="M15 22q-5-7 2-9l25-3q7-1 5 7-14-1-32 5Z" fill="#ff839b"/>
<path d="M34 4c-1-7 10-7 9 0q-4 7-9 0" fill="#fff"/>
<path d="M20 37q-1 6-10 10l5 8q9-6 13-16Z" fill="#e84562"/>
<path d="m14 46 4 5" stroke="white"/>
<path d="M18 31q11 6 26 0 6 0 3 6-16 7-30 0-4-4 1-6Z" fill="#ff5d77"/>
<path stroke="#fffde7" d="M24 35l-1 2m9-1-1 2m10-3-1 2"/>`,'-2 -3 68 67');
ink('mittens',`
<path d="M15 23C9-2 31 16 31 8s-12 5 4 9q20-15 17 2" stroke="#493055" stroke-width="2"/>
<g transform="rotate(18 14 38)"><path d="M6 28C4 48 7 56 18 55c7-1 10-7 9-14 9-7 2-15-5-7l-1-8Z" fill="#fd6b87"/><path d="M5 24q-2-4 5-5l11 1q5 1 3 9L5 28Z" fill="#fff9f9"/>
<path d="m16 33 .3 13m-5.8-9 11 5m-11 0 11-6" stroke="#fffef3"/></g>
<g transform="rotate(-16 49 35)"><path d="M43 25v6c-7-8-13 0-5 8-2 21 24 23 22 2l-1-17Z" fill="#ff7291"/><path d="M42 25q-4-8 2-9h13q5 0 3 9Z" fill="#fff"/><path d="m50 31 .3 13m-5.8-9 11 5m-11 0 11-6" stroke="#fffdf6"/></g>`,'-2 0 70 60');
ink('flight',`
<g stroke="#889ade" stroke-dasharray="3.3 5.2" stroke-width="1.6"><path d="M2 42c17-17 42-9 36-2-7 6-14-8 15-12"/></g>
<g transform="translate(41 0) rotate(-5 54 28)">
<path d="M41 32Q84 47 107 20M41 28Q76 40 104 18" stroke="#926648" stroke-width="1.4"/>
<path d="M15 17q-7-8-9-3l1 5q-11 5-2 16l17-4q5-8-3-13l3-7q-8-5-7 6Z" fill="#f3aa4a"/>
<path d="M7 18h10" stroke="#f14966"/>
<path fill="#ff5369" d="M21 30q-2-14 12-10 7-4 13 3l2 9Z"/>
<path fill="#fff" d="M23 18q-4-14 12-12 10 2 8 14l-2 8q-8 0-15-5Z"/>
<path fill="#ffccae" d="M30 11q12-1 12 3 7 2 1 5l-7-1q-8 2-6-7Z"/>
<path d="M38 14v.9"/>
<path fill="#ff5068" d="M24 13q-4-3-8-1Q24-6 39 8Z"/>
<path d="M23 11q8-6 18-3l1 4q-9-2-17 4Z" fill="#fff"/><circle fill="#fff" cx="16" cy="13" r="3.6"/>
<path d="M43 24q5-4 8 2 0 6-6 4Z" fill="#5a9e91"/>
<path fill="#ff5775" d="M2 25q19 10 45 3 7-9 11-2 0 3-4 3l-5 8-33 2Q9 38 8 30Z"/>
<path d="M17 33q15 3 26-1" stroke="#fff4d8" stroke-width="1.7"/>
<path d="M23 40l-1 3m19-5-1 4M13 44l35-1q11 0 11-7" stroke="#7f5039" stroke-width="2.1"/>
<path d="M86 28l-8 9-8-2m24-12 14-1 7 5" stroke-width="4.3"/>
<path d="M86 28l-8 9-6-1m22-13 14-1 5 4" stroke="#d39056" stroke-width="1.6"/>
<path d="M80 24q-9-10-10-4-1 4 8 7M98 17q-4 4-13 4-11-1-9 10l-9-1-5 6 3.5 1 4-4q11 3 15-2 7 0 12-2l7 6 11-2-1-3-8 1-4-7 3-5Z" fill="#d89a57"/>
<path d="M93 22q0 3 5 5" stroke="#e84154" stroke-width="3.2"/>
<circle cx="99" cy="28" r="2" fill="#ffda59" stroke-width="1.25"/>
<path d="M103 11q-5-3-3-9m-1 5-4-2m11 5 3-8m-1 3 4-1"/>
<path fill="#e5b07a" d="M100 16c-12 0-10-8-1-5 4-6 12-5 15 1l5 2q-1 9-12 7l-6-1Z"/>
<path d="M109 13v1m0 4q3 2 5 0" stroke-width="1.4"/>
<circle cx="119" cy="14" r="2.7" fill="#ff4255"/>
</g>`,'0 -4 165 56',1.8);
ink('ginger',`
<path fill="#c87d45" d="M20 23C9 10 22 1 32 2c16-1 19 14 12 22 10 0 14-6 17 2 4 10-10 12-16 13 4 6 15 13 7 20-7 6-15-5-20-10-5 6-14 17-21 9-6-7 6-15 8-20C-4 35-1 19 10 22Z"/>
<path d="M17 25q-15-5-9 3m6 22 9-11m26 15 1-1m2-28 4 2M21 15q1-10 14-9" stroke="#f6af65" stroke-width="3"/>
<path d="M13 25q-5 2-2 7m42-7q4 3 2 7M15 49q6-1 7 5m21 0q1-6 7-5" stroke="#fffce9" stroke-width="3"/>
<path d="M25 14v1.3M38 14v1.3m-10 3q4 6 8 0" stroke-width="2.8"/>
<path d="M21 18h2m17 0h2" stroke="#ff9c8b" stroke-width="3.5"/>
<path d="M32 28q-12-9-9 1-2 10 9 3 12 7 9-3 2-9-9-1Z" fill="#ff456a" stroke-width="1.9"/><circle cx="32" cy="30" r="3" fill="#ff8f9c" stroke-width="1.7"/>
<path d="M32 38v.1m0 5v.1" stroke="#fff" stroke-width="3.8"/>`);
ink('cane',`
<path d="M21 56V20C21 3 45 2 45 22" stroke-width="14"/><path d="M21 56V20C21 3 45 2 45 22" stroke="#fffef9" stroke-width="9"/>
<path d="m18 54 6-4m-6-6 6-4m-6-6 6-4m-6-6 6-4m-3-8 7 1m3-8 6 7m8 1-1 5" stroke="#f44965" stroke-width="5"/>
<path d="M24 34q11-10 14-3 0 4-11 8l10 7-9 1-7-10q-17 3-13-7 3-6 16 4Z" fill="#ffb0bc"/>
<circle cx="22" cy="35" r="4" fill="#ff6c92"/>`);
ink('sweet',`
<path d="M22 30Q-3 6 4 30l-2 7 4 4 15-5m21-8 18-8-1 10q6 20-18 6Z" fill="#ff97b2"/>
<circle cx="32" cy="32" r="15.6" fill="#fffdf4"/>
<path d="M32 32q0-11-10-9m10 9q10-2 7-11m-7 11q1 10 11 7m-11-7q-11 0-7 11" stroke="#fb5164" stroke-width="5"/>
<path d="m9 30 7 2m39 1-7-2" stroke="#d65273"/>`);
ink('holly',`
<path fill="#76c5a6" d="M29 38Q21 39 14 31 17 25 3 19 9 14 8 6 23 14 26 10 25 21 33 23ZM34 42Q37 27 44 31 47 24 60 26 53 36 58 40 46 42 48 49 38 47 34 42Z"/>
<path d="M15 16 30 39m8 1 13-6" stroke-width="1.7"/>
<g fill="#ff5570"><circle r="7" cx="25" cy="42"/><circle r="7" cx="36" cy="37"/><circle r="8" cx="36" cy="50"/></g>
<path d="M22 40l1-1m11-4 1-1m-2 14 1-1" stroke="#fff"/>`);
ink('snow',icons.flake,'0 0 24 24',1.5);
ink('glint',icons.shine,'0 0 24 24',1.45);
ink('twirl','<path d="M1 9Q9-2 13 3T8 10Q6 6 21 5"/>','0 0 22 13',2);
ink('speck','<circle cx="5" cy="5" r="3.4" fill="currentColor" stroke="none"/>','0 0 10 10');
ink('cross','<path d="M5 1v8M1 5h8" stroke="currentColor"/>','0 0 10 10',1.85);
ink('frost','<path d="M0 0H44V42H0Z" stroke="none"/><g stroke="none" fill="#9baeed"><circle cx="4" cy="9" r="2.6"/><circle cx="34" cy="19" r="3.4"/><circle cx="12" cy="36" r="2.2"/></g>','0 0 44 42');
const sky='#8093ef', coral='#ff7e9c', honey='#ffc15f',mint='#71bfad';
const shared=[
 ['snow',-3.8,43,21,17],['glint',15,90.6,17,-12],
 ['frost',15,12,30,17],['frost',97,83,27,42],['frost',50,50,24,-20],['snow',76,8.5,20,7],
 ['glint',52,30,13,5],['speck',36,81,6,0,coral],['cross',48,87,10,9,honey],['speck',91,8,7,0,coral],
 ['speck',48.5,37,5,0,mint],['speck',58,88,7,0,sky],['cross',3.3,13,9,13,coral],['speck',4,84,5,0,sky],['frost',39,61,24,3],
 ['speck',104,30,6,0,honey],['cross',34,21,9,17,mint],['speck',26,91,5,0,honey],['frost',86,90,30,38]
];


const strand=document.querySelector('.string');
function makeLights(){
  const width=Math.round(strand.getBoundingClientRect().width);
  if(!width||Number(strand.dataset.size)===width)return;
  strand.dataset.size=width;
  const small=innerWidth<=690, mid=width<430;
  const height=small?47:innerWidth<=880?63:80;
  const sections=width>463?3:2;
  const ends=sections===3?[-5,1,1,-6]:[-4,1,-5];
  const unit=(width-12)/sections;
  const number=Math.max(4,Math.round(unit/(small?29:31)));
  const scale=small ? .62 : mid ? .83 : 1;
  const colors=['#ff6291','#51d4bb','#93a0ff','#ffc54e','#ff8da8','#ffce60','#8198fb','#ff7094','#ffcb59','#62d4bb','#ff799e','#94a7fc','#ffcc57','#fa678d','#78d6c1','#ffbc48','#92a2fe','#ff759c'];
  let definitions='', cords='', parts='';
  for(let i=0;i<sections;i++){
    const peak=height-(small?22:mid?29:39)-(i===1&&sections===3?0:3);
    const x0=6+unit*i, y0=ends[i], y2=ends[i+1], y1=peak*2-(y0+y2)*.5;
    cords+='<path d="M'+x0+' '+y0+' Q'+(x0+unit/2)+' '+y1+' '+(x0+unit)+' '+y2+'"/>';
    for(let b=0;b<number;b++){
      const start=i===0 ? .52 : .7, end=i===sections-1 ? .52 : .7;
      const n=i*number+b,t=(b+start)/(number-1+start+end);
      const x=x0+t*unit, y=(1-t)**2*y0+2*(1-t)*t*y1+t*t*y2;
      const tilt=(.5-t)*43+Math.sin(n*28.5)*3;
      const hue=colors[n%colors.length],delay=(n*.59+(n%4)*.16)%3.9;
      const name='lit'+n;
      definitions+='<radialGradient id="'+name+'"><stop stop-color="#fff9d8"/><stop offset=".27" stop-color="'+hue+'" stop-opacity=".87"/><stop offset=".56" stop-color="'+hue+'" stop-opacity=".33"/><stop offset="1" stop-color="'+hue+'" stop-opacity="0"/></radialGradient>';
      parts+='<g class="bulb" transform="translate('+x+' '+y+') rotate('+tilt+') scale('+scale+')" style="--phase:-'+delay+'s;--speed:'+(3.45+(n%4)*.29)+'s">'+
       '<circle cx="0" cy="19" r="26" fill="url(#'+name+')" class="shine" stroke="none"/>'+
       '<path d="M0 0v5" stroke-width="2"/><path d="M-4.1 11-4 6q.4-2 4-2t4 2l.6 5" fill="#765057"/>'+
       '<path stroke="#ffe0a6" d="M-2 6.7h4m-3.8 2h3.4" stroke-width="1"/>'+
       '<path fill="'+hue+'" d="M-4.5 10C-10 15-8 30 .4 30 9 30 10 16 4.3 10Q.5 9-4.5 10Z"/>'+
       '<ellipse class="glow" cx="0" cy="19" rx="6.8" ry="9.3" fill="url(#warm-bulb)" stroke="none"/>'+
       '<path d="M-4 19q-.2-3 1.6-5" stroke="#fff" stroke-width="2.3"/><path d="M2.9 25.7l1-.9" stroke="#fff7d8" stroke-width="1.45"/></g>';
    }
  }
  strand.innerHTML='<svg width="'+width+'" height="'+height+'" viewBox="0 0 '+width+' '+height+'" fill="none" stroke="#2b1939" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><defs><radialGradient id="warm-bulb"><stop stop-color="#ffffef"/><stop offset=".42" stop-color="#fff6c2" stop-opacity=".87"/><stop offset="1" stop-color="#fff6c2" stop-opacity="0"/></radialGradient>'+definitions+'</defs><g stroke-width="'+(small?1.4:2)+'">'+cords+'</g>'+parts+'</svg>';
}
makeLights();
const headerWatch=new ResizeObserver(makeLights);
headerWatch.observe(strand);

const current=document.querySelector('.trinkets');
const onCover=[
 ['flight',43,13.8,164,-6],['snowman',41.3,74,52,-13],['mittens',69,88.5,45,13],
 ['holly',88,10,37,-9],['glint',44.3,68.5,15,12],['snow',36.4,86,20,-7]
];
function doodle([name,x,y,w,angle,color],i){
  return '<span class="trinket '+name+' k'+i+'" style="left:'+x+'%;top:'+y+'%;--w:'+w+';--turn:'+angle+'deg;--delay:-'+((i*1.65)%6)+'s;--pace:'+(5+(i%6)*.68)+'s;color:'+(color||sky)+'">'+glyphs[name]+'</span>';
}
current.innerHTML=[...shared,...onCover].map(doodle).join('');
function clearText(){
  if(innerWidth<=690){
    const gap=(document.querySelector('.config-link').getBoundingClientRect().bottom+document.querySelector('.birds').getBoundingClientRect().top)/2;
    current.style.setProperty('--flight-y',(gap-current.getBoundingClientRect().top)+'px');
  }
  const targets=[...document.querySelectorAll('.intro .overline, h1, .config-link, #welcome p, #create, .ticket > *, #start, #join-hint, #players')].map(e=>e.getBoundingClientRect()).filter(r=>r.width);
  const flags=Array.from(current.children,el=>{
    const r=el.getBoundingClientRect(),pad=el.classList.contains('flight')?13:7;
    return r.width&&targets.some(t=>r.left<t.right+pad&&r.right>t.left-pad&&r.top<t.bottom+pad&&r.bottom>t.top-pad);
  });
  Array.from(current.children).forEach((el,i)=>el.style.visibility=flags[i]?'hidden':'');
}
const guard=new ResizeObserver(clearText);
guard.observe(document.querySelector('.hero'));
guard.observe(document.querySelector('.intro'));
document.fonts.ready.then(clearText);
function cluster(parent,name,items,extra=''){
  const group=document.createElement('span');
  group.className='festoon '+name;
  group.setAttribute('aria-hidden','true');
  group.innerHTML=extra+items.map((item,k)=>doodle(item,40+k)).join('');
  document.querySelector(parent).appendChild(group);
}
cluster('.settings-title h2','cookie',[
 ['twirl',12,66,21,-4],['ginger',58,42,50,-15],['glint',94,9,14,18]
]);
cluster('#settings > .wrap','sugar-dots',[
 ['glint',-3.5,8,19,-18],['snow',102.9,29,25,11,'#6775d2'],['cross',-3.7,66,11,17,coral],
 ['speck',43,4,7,0,coral],['snow',54,10,22,-13,'#7780d2'],['frost',71,1,25,28],
 ['glint',101.7,84,17,10],['frost',4,99,29,-5],['cross',26,95,10,20,'#fc668b']
]);
cluster('#settings > .wrap','goodies',[
 ['cane',15,50,48,9],['sweet',83,49,46,-16],['glint',3,20,17,13],['glint',97,69,14,12],
 ['cross',62,14,10,14,'#f6608e'],['speck',27,78,6,0,'#819cea']
],'<svg class="ribbon" viewBox="0 0 170 44" fill="none" stroke="#e380a3" stroke-width="2" stroke-dasharray="3.3 6.5" stroke-linecap="round"><path d="M4 23C37-7 76 41 93 23 115-1 67-6 79 21Q100 55 166 20"/></svg>');


const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
const motionPrefs=[['twinkle','Мерцание гирлянды','shine','steady'],['still','Движение фигурок','flake','paused']];
for (const [id,label,art,offClass] of motionPrefs){
  const row=document.createElement('label');
  row.className='motion-choice';
  row.innerHTML=icon(art)+label+'<input id="'+id+'" role="switch" type="checkbox" aria-label="'+label+'"><span aria-hidden="true" class="mini-switch"></span>';
  document.getElementById('themes').appendChild(row);
  const control=row.querySelector('input');
  const pref='december-quiz-motion-'+id;
  function refresh(){
    let enabled=!motionQuery.matches;
    try{if(localStorage.getItem(pref)==='off')enabled=false;}catch{}
    control.checked=enabled;
    document.body.classList.toggle(offClass,!enabled);
  }
  refresh();
  control.addEventListener('change',()=>{
    document.body.classList.toggle(offClass,!control.checked);
    try{localStorage.setItem(pref,control.checked?'on':'off');}catch{}
  });
  motionQuery.addEventListener('change',refresh);
}

})();
