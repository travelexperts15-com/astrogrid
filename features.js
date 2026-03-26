// ═══════════════════════════════════════════
// features.js — Moon, Birth, Save, Share, Compatibility
// ═══════════════════════════════════════════
const mansionNames=[
  {so:'Al-Sharatain',ar:'الشرطين',en:'Al-Sharatain'},{so:'Al-Butayn',ar:'البطين',en:'Al-Butayn'},
  {so:'Al-Thurayya',ar:'الثريا',en:'Al-Thurayya'},{so:'Al-Dabaran',ar:'الدبران',en:'Al-Dabaran'},
  {so:"Al-Haq'ah",ar:'الهقعة',en:"Al-Haq'ah"},{so:"Al-Han'ah",ar:'الهنعة',en:"Al-Han'ah"},
  {so:'Al-Dhira',ar:'الذراع',en:'Al-Dhira'},{so:'Al-Nathra',ar:'النثرة',en:'Al-Nathra'},
  {so:'Al-Tarf',ar:'الطرف',en:'Al-Tarf'},{so:'Al-Jabhah',ar:'الجبهة',en:'Al-Jabhah'},
  {so:'Al-Zubra',ar:'الزبرة',en:'Al-Zubra'},{so:'Al-Sarfah',ar:'الصرفة',en:'Al-Sarfah'},
  {so:'Al-Awwa',ar:'العواء',en:'Al-Awwa'},{so:'Al-Simak',ar:'السماك',en:'Al-Simak'},
  {so:'Al-Ghafr',ar:'الغفر',en:'Al-Ghafr'},{so:'Al-Zubana',ar:'الزبانا',en:'Al-Zubana'},
  {so:'Al-Iklil',ar:'الإكليل',en:'Al-Iklil'},{so:'Al-Qalb',ar:'القلب',en:'Al-Qalb'},
  {so:'Al-Shawla',ar:'الشولة',en:'Al-Shawla'},{so:"Al-Na'am",ar:'النعائم',en:"Al-Na'am"},
  {so:'Al-Baldah',ar:'البلدة',en:'Al-Baldah'},{so:"Sa'd al-Dhabih",ar:'سعد الذابح',en:"Sa'd al-Dhabih"},
  {so:"Sa'd al-Bula",ar:'سعد البلع',en:"Sa'd al-Bula"},{so:"Sa'd al-Su'ud",ar:'سعد السعود',en:"Sa'd al-Su'ud"},
  {so:"Sa'd al-Akhbiya",ar:'سعد الأخبية',en:"Sa'd al-Akhbiya"},{so:'Al-Fargh al-Awwal',ar:'الفرغ الأول',en:'Al-Fargh al-Awwal'},
  {so:'Al-Fargh al-Thani',ar:'الفرغ الثاني',en:'Al-Fargh al-Thani'},{so:'Al-Risha',ar:'الرشاء',en:'Al-Risha'}
];
function getMoonMansion(){
  const ref=new Date('2024-01-06').getTime();
  const days=(Date.now()-ref)/(86400000);
  const idx=Math.floor(((days%27.3)+27.3)%27.3/27.3*28)%28;
  return{idx,mansion:mansionNames[idx]};
}
function updateMoonDisplay(){
  const{idx,mansion}=getMoonMansion();const l=uiLang;
  const name=l==='ar'?mansion.ar:l==='en'?mansion.en:mansion.so;
  document.getElementById('moonMansion').textContent=name;
  document.getElementById('moonBadge').textContent=(l==='ar'?'منزل ':l==='en'?'Mansion ':'Manzil ')+(idx+1);
}

// ═══════════════════════════════════════════════════
// 🔍 BIRTH DATE → ZODIAC SIGN
// ═══════════════════════════════════════════════════
const signDates=[
  {idx:0,from:[3,21],to:[4,19]},{idx:1,from:[4,20],to:[5,20]},
  {idx:2,from:[5,21],to:[6,20]},{idx:3,from:[6,21],to:[7,22]},
  {idx:4,from:[7,23],to:[8,22]},{idx:5,from:[8,23],to:[9,22]},
  {idx:6,from:[9,23],to:[10,22]},{idx:7,from:[10,23],to:[11,21]},
  {idx:8,from:[11,22],to:[12,21]},{idx:9,from:[12,22],to:[1,19]},
  {idx:10,from:[1,20],to:[2,18]},{idx:11,from:[2,19],to:[3,20]}
];
function getSignFromDate(ds){
  const d=new Date(ds),m=d.getMonth()+1,day=d.getDate();
  for(const s of signDates){
    const[fm,fd]=s.from,[tm,td]=s.to;
    if(fm<=tm){if((m===fm&&day>=fd)||(m===tm&&day<=td)||(m>fm&&m<tm))return s.idx;}
    else{if((m===fm&&day>=fd)||(m===tm&&day<=td)||m>fm||m<tm)return s.idx;}
  }
  return 11;
}
function findMySign(){
  const val=document.getElementById('birthDate').value;
  if(!val)return;
  const idx=getSignFromDate(val);const z=zodiac[idx];
  const name=uiLang==='ar'?z.arName:uiLang==='en'?z.enName:z.soName;
  document.getElementById('birthIcon').textContent=z.icon;
  document.getElementById('birthName').textContent=name+' '+z.symbol;
  document.getElementById('birthResult').style.display='flex';
  document.getElementById('saveFromBirth').dataset.idx=idx;
}
function saveFromBirthFn(){
  const idx=parseInt(document.getElementById('saveFromBirth').dataset.idx||'0');
  saveSign(idx);
}

// ═══════════════════════════════════════════════════
// 💾 SAVE SIGN
// ═══════════════════════════════════════════════════
function saveSign(idx){
  try{localStorage.setItem('savedZodiacIdx',idx);}catch(e){}
  showSavedBanner(idx);
  showToast(uiLang==='ar'?'✓ تم الحفظ!':uiLang==='en'?'✓ Saved!':'✓ La keydinay!');
}
function saveCurrentSign(){if(activeIdx!==null)saveSign(activeIdx);}
function loadSavedSign(){
  try{const s=localStorage.getItem('savedZodiacIdx');if(s!==null)showSavedBanner(parseInt(s));}catch(e){}
}
function showSavedBanner(idx){
  if(idx<0||idx>=zodiac.length)return;
  const z=zodiac[idx];
  const name=uiLang==='ar'?z.arName:uiLang==='en'?z.enName:z.soName;
  document.getElementById('sbIcon').textContent=z.icon;
  document.getElementById('sbName').textContent=name+' '+z.symbol;
  document.getElementById('savedBanner').style.display='flex';
  document.getElementById('sbLabel').textContent=uiLang==='ar'?'برجك المحفوظ:':uiLang==='en'?'Your saved sign:':'Burjigaaga la keydinay:';
  document.getElementById('sbViewBtn').textContent=uiLang==='ar'?'👁 عرض':uiLang==='en'?'👁 View':'👁 Arag';
}
function viewSaved(){
  try{const s=localStorage.getItem('savedZodiacIdx');if(s!==null)showDetail(parseInt(s));}catch(e){}
}
function clearSaved(){
  try{localStorage.removeItem('savedZodiacIdx');}catch(e){}
  document.getElementById('savedBanner').style.display='none';
}

// ═══════════════════════════════════════════════════
// 📤 SHARE
// ═══════════════════════════════════════════════════
function shareCurrentSign(){
  if(activeIdx===null)return;
  const z=zodiac[activeIdx];const l=uiLang;
  const name=l==='ar'?z.arName:l==='en'?z.enName:z.soName;
  const mansion=l==='ar'?z.mansion.ar:l==='en'?z.mansion.en:z.mansion.so;
  const el=l==='ar'?z.elAr:l==='en'?z.elEn:z.elSo;
  const text=`${z.icon} ${name} ${z.symbol}\n🌙 ${mansion}\n⚡ ${el}\n\n✦ Xaafiska Cilmiga Xiddigaha\n📞 +974 5518 9022 | +252 614 900 313`;
  if(navigator.share){navigator.share({title:name,text}).catch(()=>{});}
  else{navigator.clipboard.writeText(text).then(()=>{
    showToast(l==='ar'?'✓ تم النسخ!':l==='en'?'✓ Copied!':'✓ La koobiyeeyay!');
  }).catch(()=>showToast('✓ OK'));}
}
function showToast(msg){
  const t=document.getElementById('shareToast');
  t.textContent=msg;t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),2500);
}

// ═══════════════════════════════════════════════════
// ⚖️ COMPATIBILITY
// ═══════════════════════════════════════════════════
const compatMatrix={
  fire:{fire:[88,'Labaduba dab — xooggan laakiin is-burin kartaa','كلاهما نار — طاقة هائلة قد تتصادم','Both fire — powerful but may clash'],
        earth:[52,'Dab iyo dhul — adagtahay laakiin is-burin kartaa','النار مع التراب — صعب لكن ممكن','Fire & earth — challenging but workable'],
        air:[93,'Dab iyo hawo — midnimo xiiso leh!','النار مع الهواء — توافق رائع!','Fire & air — excellent match!'],
        water:[42,'Dab iyo biyo — kala-duwan aad u badan','النار مع الماء — تناقض كبير','Fire & water — very different']},
  earth:{fire:[52,'Dhul iyo dab — kala-duwan laakiin is-dheelitiri karaan','التراب مع النار — متناقضان لكن يتوازنان','Earth & fire — opposites that balance'],
         earth:[87,'Labaduba dhul — xasilloon, is-fahmaan fiican','كلاهما تراب — ثبات ومتانة','Both earth — stable, great understanding'],
         air:[48,'Dhul iyo hawo — adagtahay in la mid noqdo','التراب مع الهواء — صعب التوافق','Earth & air — difficult to align'],
         water:[91,'Dhul iyo biyo — midnimo dabiici ah!','التراب مع الماء — توافق طبيعي رائع!','Earth & water — natural harmony!']},
  air:  {fire:[93,'Hawo iyo dab — xooggan, midnimo!','الهواء مع النار — توافق ممتاز!','Air & fire — excellent!'],
         earth:[48,'Hawo iyo dhul — adagtahay','الهواء مع التراب — صعب','Air & earth — difficult'],
         air:[79,'Labaduba hawo — xoriyad iyo fikir wadaag','كلاهما هواء — حرية وتبادل فكري','Both air — freedom & intellect'],
         water:[61,'Hawo iyo biyo — dadaal ayaa baahan','الهواء مع الماء — يحتاج جهداً','Air & water — needs effort']},
  water:{fire:[42,'Biyo iyo dab — aad u adagtahay','الماء مع النار — صعب جداً','Water & fire — very challenging'],
         earth:[91,'Biyo iyo dhul — midnimo xooggan!','الماء مع التراب — توافق رائع!','Water & earth — great harmony!'],
         air:[61,'Biyo iyo hawo — dadaal ayaa baahan','الماء مع الهواء — يحتاج جهداً','Water & air — needs effort'],
         water:[83,'Labaduba biyo — faham qoto dheer','كلاهما ماء — فهم عميق ومشاعر مشتركة','Both water — deep understanding']}
};

function populateCompatSelects(){
  ['compat1','compat2'].forEach(id=>{
    const sel=document.getElementById(id);const cur=sel.value;
    sel.innerHTML=`<option value="">${uiLang==='ar'?'— برج —':uiLang==='en'?'— Sign —':'— Buruj —'}</option>`;
    zodiac.forEach((z,i)=>{
      const name=uiLang==='ar'?z.arName:uiLang==='en'?z.enName:z.soName;
      const o=document.createElement('option');
      o.value=i;o.textContent=`${z.icon} ${name}`;
      if(String(i)===String(cur))o.selected=true;
      sel.appendChild(o);
    });
  });
}
function checkCompat(){
  const i1=document.getElementById('compat1').value;
  const i2=document.getElementById('compat2').value;
  if(i1===''||i2===''){document.getElementById('compatResult').style.display='none';return;}
  const z1=zodiac[i1],z2=zodiac[i2];
  const row=compatMatrix[z1.element][z2.element];
  const score=row[0];
  const desc=uiLang==='ar'?row[2]:uiLang==='en'?row[3]:row[1];
  const label=score>=85?(uiLang==='ar'?'ممتاز ✨':uiLang==='en'?'Excellent ✨':'Aad u wanaagsan ✨'):
               score>=70?(uiLang==='ar'?'جيد جداً':uiLang==='en'?'Very Good':'Wanaagsan'):
               score>=55?(uiLang==='ar'?'متوسط':uiLang==='en'?'Moderate':'Dhexdhexaad'):
               (uiLang==='ar'?'يحتاج جهداً':uiLang==='en'?'Needs Work':'Dadaal ayaa baahan');
  document.getElementById('compatScore').textContent=score+'%';
  document.getElementById('compatLabel').textContent=label;
  document.getElementById('compatDetail').textContent=`${z1.icon} ${z2.icon} — ${desc}`;
  document.getElementById('compatResult').style.display='flex';
}

// ═══════════════════════════════════════════════════
// UPDATE FEATURES WHEN LANG CHANGES
// ═══════════════════════════════════════════════════
function updateFeaturesLang(){
  const l=uiLang;
  document.getElementById('moonTitle').textContent=l==='ar'?'القمر اليوم':l==='en'?'Moon Today':'Dayaxa Maanta';
  document.getElementById('moonSub').textContent=l==='ar'?'المنزل القمري الحالي':l==='en'?'Current lunar mansion':'Manzilka Qamarku maanta';
  document.getElementById('birthTitle').textContent=l==='ar'?'اكتشف برجك':l==='en'?'Find Your Sign':'Raadi Burjigaaga';
  document.getElementById('birthSub').textContent=l==='ar'?'أدخل تاريخ ميلادك':l==='en'?'Enter your birth date':'Geli taariikhda dhalashada';
  document.getElementById('compatTitle').textContent=l==='ar'?'⚖️ توافق الأبراج':l==='en'?'⚖️ Compatibility':'⚖️ Barbar-dhig Burujyada';
  document.getElementById('saveDetailBtn').textContent=l==='ar'?'💾 احفظ':l==='en'?'💾 Save':'💾 Keydi';
  document.getElementById('shareDetailBtn').textContent=l==='ar'?'📤 شارك':l==='en'?'📤 Share':'📤 Wadaag';
  updateMoonDisplay();
  populateCompatSelects();
  checkCompat();
  try{const s=localStorage.getItem('savedZodiacIdx');if(s!==null)showSavedBanner(parseInt(s));}catch(e){}
}

// ═══════════════════════════════════════════════════
// 💍 MARRIAGE COMPATIBILITY TOOL
// ═══════════════════════════════════════════════════

