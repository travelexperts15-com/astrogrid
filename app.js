// ═══════════════════════════════════════════
// app.js — Core app logic
// ═══════════════════════════════════════════
function gN(z,l){const n=l==='ar'?z.arName:l==='en'?z.enName:z.soName;return typeof n==='string'?n:(z.enName||z.en||'');}
function gM(z,l){if(!z.mansion)return'';if(typeof z.mansion==='string')return z.mansion;const m=l==='ar'?z.mansion.ar:l==='en'?z.mansion.en:(z.mansion.so||z.mansion.en);return typeof m==='string'?m:'';}
function gE(z,l){const e=l==='ar'?z.elAr:l==='en'?z.elEn:z.elSo;return typeof e==='string'?e:'';}
function gD(z,l){
  // Try descXx first, fallback to colorXx (both are short descriptors), fallback to element
  if(l==='ar'){if(typeof z.descAr==='string')return z.descAr;if(typeof z.colorAr==='string')return z.colorAr;}
  if(l==='en'){if(typeof z.descEn==='string')return z.descEn;if(typeof z.colorEn==='string')return z.colorEn;}
  if(typeof z.descSo==='string')return z.descSo;
  if(typeof z.colorSo==='string')return z.colorSo;
  return z.elSo||'';
}
function gColor(z,l){
  if(l==='ar')return typeof z.colorAr==='string'?z.colorAr:'';
  if(l==='en')return typeof z.colorEn==='string'?z.colorEn:'';
  return typeof z.colorSo==='string'?z.colorSo:'';
}

function setLang(lang){
  uiLang=lang;
  document.querySelectorAll('.lbtn').forEach(b=>b.classList.toggle('active',b.onclick.toString().includes("'"+lang+"'")));
  const u=ui[lang];
  document.getElementById('hEye').textContent=u.eye;
  document.getElementById('hTitle').innerHTML=u.title;
  document.getElementById('hDesc').textContent=u.desc;
  document.getElementById('hTag').textContent=u.tag;
  document.getElementById('hSub').textContent=u.sub;
  document.getElementById('hHint').textContent=u.hint;
  document.getElementById('closeBtn').textContent=u.close;
  document.getElementById('footer').innerHTML=u.footer;
  document.body.style.direction=lang==='ar'?'rtl':'ltr';
  rebuildCards();
  if(activeIdx!==null)showDetail(activeIdx,true);
  updateFeaturesLang();
  updateMarriageLang();
}
function setDetailLang(lang){
  detailLang=lang;
  document.querySelectorAll('.dtab').forEach(b=>b.classList.toggle('active',b.onclick.toString().includes("'"+lang+"'")));
  if(activeIdx!==null)renderDetailContent(activeIdx);
}
function rebuildCards(){
  const grid=document.getElementById('grid');grid.innerHTML='';
  zodiac.forEach((z,i)=>{
    const card=document.createElement('div');
    card.className='card'+(i===activeIdx?' active':'');
    card.style.setProperty('--c-main',z.color);
    card.style.setProperty('--c-pale',z.pale);
    const nf=uiLang==='ar'?'font-family:Amiri,serif;direction:rtl;':uiLang==='en'?'font-family:"Playfair Display",serif;':'font-family:"Playfair Display",serif;';
    card.innerHTML=`<div class="c-hdr"><div class="c-ico">${z.icon}</div><span class="c-sym">${z.symbol}</span></div>
      <span class="c-name" style="${nf}">${gN(z,uiLang)}</span>
      <span class="c-sub">${uiLang==='ar'?z.en:uiLang==='en'?z.arName:z.enName}</span>
      <span class="c-mansion">🌙 ${gM(z,uiLang)}</span>
      <div class="tags"><span class="tag ${elMap[z.element]}">${gE(z,uiLang)}</span><span class="tag tag-d">${gD(z,uiLang)}</span></div>`;
    card.addEventListener('click',()=>showDetail(i));
    grid.appendChild(card);
  });
}
function showDetail(idx,noScroll){
  activeIdx=idx;const z=zodiac[idx];
  const panel=document.getElementById('detailPanel');
  panel.style.setProperty('--c-main',z.color);panel.style.setProperty('--c-pale',z.pale);
  document.getElementById('dIcon').textContent=z.icon;
  const dl=detailLang;
  const nf=dl==='ar'?'font-family:Amiri,serif;':'font-family:"Playfair Display",serif;';
  document.getElementById('dName').style.cssText=nf;
  document.getElementById('dName').textContent=z.symbol+' '+gN(z,dl);
  document.getElementById('dSub').textContent=z.arName+' · '+z.enName+' · '+(z.soName||z.en);
  const cn=gColor(z,dl);
  document.getElementById('dBadges').innerHTML=`<span class="badge tag ${elMap[z.element]}">${gE(z,dl)}</span><span class="badge b-mansion">🌙 ${gM(z,dl)}</span><span class="badge b-color"><span class="bdot" style="background:${z.color}"></span>${cn}</span>`;
  renderDetailContent(idx);
  panel.classList.add('visible');rebuildCards();
  if(!noScroll)setTimeout(()=>panel.scrollIntoView({behavior:'smooth',block:'nearest'}),50);
}
function renderDetailContent(idx){
  const z=zodiac[idx],lang=detailLang,d=z[lang];
  const T=ui[lang].sec;const r=lang==='ar';
  const tf=r?'font-family:Amiri,serif;font-size:15px;line-height:2.1;direction:rtl;text-align:right;':'font-size:13.5px;line-height:1.9;';
  const lf=r?'font-family:Amiri,serif;font-size:14px;direction:rtl;':'font-size:13px;';
  const dr=r?'direction:rtl;text-align:right;':'';
  document.getElementById('dName').textContent=z.symbol+' '+gN(z,lang);
  document.getElementById('dSections').innerHTML=`
    <div class="sbox"><div class="s-title" style="${dr}">${T[0]}</div><p class="s-text" style="${tf}">${d.buruj}</p></div>
    <div class="sbox"><div class="s-title" style="${dr}">${T[1]}</div><p class="s-text" style="${tf}">${d.manzil}</p></div>
    <div class="sbox full"><div class="s-title" style="${dr}">${T[2]}</div><p class="s-text" style="${tf}">${d.rabita}</p></div>
    <div class="sbox full"><div class="s-title" style="${dr}">${T[3]}</div><ul class="t-ul" style="${r?'direction:rtl;':''}">${d.traits.map(t=>`<li style="${lf}">${t}</li>`).join('')}</ul></div>`;
}
function closePanel(){document.getElementById('detailPanel').classList.remove('visible');activeIdx=null;rebuildCards();}

// ═══════════════════════════════════════════════════
// 🌙 MOON TODAY — 28 Lunar Mansions
// ═══════════════════════════════════════════════════
