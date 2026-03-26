// ═══════════════════════════════════════════
// marriage.js — Marriage compatibility tool
// ═══════════════════════════════════════════
function populateDateSelects(){
  ['1','2'].forEach(p=>{
    const dSel=document.getElementById('day'+p);
    const mSel=document.getElementById('mon'+p);
    const ySel=document.getElementById('yr'+p);
    const l=uiLang;
    const dayLbl=l==='ar'?'يوم':l==='en'?'Day':'Maalin';
    const monLbl=l==='ar'?'شهر':l==='en'?'Month':'Bil';
    const yrLbl=l==='ar'?'سنة':l==='en'?'Year':'Sanad';
    // Days
    const curD=dSel.value;
    dSel.innerHTML=`<option value="">${dayLbl}</option>`;
    for(let i=1;i<=31;i++){const o=document.createElement('option');o.value=i;o.textContent=i;if(String(i)===String(curD))o.selected=true;dSel.appendChild(o);}
    // Months
    const months={so:['Jannaayo','Febraayo','Maarso','Abriil','Maayo','Juun','Luulyo','Ogosto','Sibtember','Oktoobar','Noofember','Disember'],
                  ar:['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],
                  en:['January','February','March','April','May','June','July','August','September','October','November','December']};
    const curM=mSel.value;
    mSel.innerHTML=`<option value="">${monLbl}</option>`;
    (months[l]||months.so).forEach((m,i)=>{const o=document.createElement('option');o.value=i+1;o.textContent=m;if(String(i+1)===String(curM))o.selected=true;mSel.appendChild(o);});
    // Years
    const curY=ySel.value;
    const now=new Date().getFullYear();
    ySel.innerHTML=`<option value="">${yrLbl}</option>`;
    for(let y=now;y>=1930;y--){const o=document.createElement('option');o.value=y;o.textContent=y;if(String(y)===String(curY))o.selected=true;ySel.appendChild(o);}
  });
}

// Get lunar mansion from birth date using Julian Day calculation
function getBirthMansion(day,mon,year){
  // Julian Day Number
  const a=Math.floor((14-mon)/12);
  const y=year+4800-a;
  const m=mon+12*a-3;
  const jdn=day+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)-32045;
  // Moon mansion: reference JD 2451545.0 (J2000.0), Moon at mansion 0
  const refJD=2451545.0;
  const daysSince=jdn-refJD;
  const mansionIdx=Math.floor(((daysSince%27.3+27.3)%27.3)/27.3*28)%28;
  return{idx:mansionIdx,mansion:mansionNames[mansionIdx]};
}

function onPersonChange(p){
  const day=document.getElementById('day'+p).value;
  const mon=document.getElementById('mon'+p).value;
  const yr=document.getElementById('yr'+p).value;
  const res=document.getElementById('result'+p);
  if(!day||!mon||!yr){res.style.display='none';checkCalcReady();return;}
  const signIdx=getSignFromDateParts(parseInt(mon),parseInt(day));
  const z=zodiac[signIdx];
  const {idx,mansion}=getBirthMansion(parseInt(day),parseInt(mon),parseInt(yr));
  const l=uiLang;
  const signName=l==='ar'?z.arName:l==='en'?z.enName:z.soName;
  const mName=l==='ar'?mansion.ar:l==='en'?mansion.en:mansion.so;
  const elName=l==='ar'?z.elAr:l==='en'?z.elEn:z.elSo;
  document.getElementById('r'+p+'Icon').textContent=z.icon;
  document.getElementById('r'+p+'Sign').textContent=signName+' '+z.symbol;
  document.getElementById('r'+p+'Manzil').textContent=mName+' ('+(idx+1)+')';
  document.getElementById('r'+p+'El').textContent=z.icon+' '+elName;
  res.style.display='block';
  // Store data
  window['person'+p]={signIdx,mansionIdx:idx,element:z.element,z};
  checkCalcReady();
}

function getSignFromDateParts(mon,day){
  for(const s of signDates){
    const[fm,fd]=s.from,[tm,td]=s.to;
    if(fm<=tm){if((mon===fm&&day>=fd)||(mon===tm&&day<=td)||(mon>fm&&mon<tm))return s.idx;}
    else{if((mon===fm&&day>=fd)||(mon===tm&&day<=td)||mon>fm||mon<tm)return s.idx;}
  }
  return 11;
}

function checkCalcReady(){
  const ok=window.person1&&window.person2;
  const btn=document.getElementById('calcBtn');
  if(btn)btn.disabled=!ok;
}

// Mansion compatibility table — based on classical Arabic astrology
// Groups: Harmonious(H), Neutral(N), Challenging(C)
function getMansionCompat(m1,m2){
  const diff=Math.abs(m1-m2);
  const minDiff=Math.min(diff,28-diff);
  // Classical rules: mansions 7 apart = very good, 14 = opposition, 4-5 = trine
  if(minDiff===0)return{score:95,key:'same'};
  if(minDiff===7||minDiff===14)return{score:88,key:'harmonic'};
  if(minDiff===4||minDiff===5||minDiff===9||minDiff===10)return{score:75,key:'good'};
  if(minDiff===1||minDiff===2||minDiff===3)return{score:60,key:'close'};
  if(minDiff===6||minDiff===8)return{score:55,key:'neutral'};
  return{score:45,key:'challenging'};
}

const mansionCompatText={
  so:{same:'Labaduba hal manzil — aad u gaar, is-waafaqsanaanta dabeecadda waa qiimo sarreeya',
      harmonic:'Manziladu waa is-waafiqa — dhaqanka Carabiga waa calaamad aad u wanaagsan',
      good:'Manziladu waxay leeyihiin xiriir wanaagsan — dadaal yar ayaa loo baahan',
      close:'Manziladu waa u dhow — waxay wadaagaan tamarta, laakiin kala-duwanaansho yar',
      neutral:'Manziladu waa dhexdhexaad — guur fiican ayaa la dhisi karaa haddii labadoodu ku dadaalaan',
      challenging:'Manziladu waa kala fog — dhaqanka Carabiga wuxuu sheegayaa in dadaal badan loo baahan yahay'},
  ar:{same:'كلاهما في نفس المنزل — توافق نادر وعميق جداً',
      harmonic:'المنزلان في تناغم كلاسيكي — علامة جيدة جداً في التراث العربي',
      good:'المنزلان في علاقة إيجابية — توافق جيد مع بعض الجهد',
      close:'المنزلان متقاربان — يتشاركان الطاقة مع بعض الاختلاف',
      neutral:'المنزلان في وضع محايد — الزواج الجيد ممكن بالتفاهم المتبادل',
      challenging:'المنزلان متباعدان — يحتاجان جهداً كبيراً للتوافق'},
  en:{same:'Both share the same mansion — a rare and deeply compatible match',
      harmonic:'The mansions are in classical harmony — a very good sign in Arabic tradition',
      good:'The mansions have a positive relationship — good compatibility with some effort',
      close:'The mansions are close — sharing energy with minor differences',
      neutral:'The mansions are neutral — a good marriage is possible with mutual understanding',
      challenging:'The mansions are distant — significant effort needed for compatibility'}
};

const elementCompatText={
  so:{great:'Curiyahanku waa is-waafiqa si dabiici ah — xoogga iyo xasilloonida waa jiraan',
      good:'Curiyahanku waxay leeyihiin xiriir wanaagsan — waxay is-dheelitiraan',
      moderate:'Curiyahanku waa is-waafiqa xoogaa — dadaal ayaa gacan ka geysan',
      hard:'Curiyahanku waa kala-duwan — kala-soocnimada waa jiraan laakiin is-burin darteed waa la dhisi karaa'},
  ar:{great:'العنصران في توافق طبيعي رائع — القوة والاستقرار موجودان',
      good:'العنصران في علاقة جيدة — يكمّلان بعضهما',
      moderate:'العنصران في توافق معتدل — الجهد المشترك سيساعد',
      hard:'العنصران مختلفان — التوافق ممكن لكن يحتاج عملاً مشتركاً'},
  en:{great:'The elements are naturally compatible — strength and stability are present',
      good:'The elements have a good relationship — they complement each other',
      moderate:'The elements are moderately compatible — shared effort will help',
      hard:'The elements are different — compatibility is possible but needs work'}
};

function getElementCompatKey(e1,e2){
  const pairs={fire:{fire:'great',air:'great',earth:'moderate',water:'hard'},
               earth:{earth:'great',water:'great',fire:'moderate',air:'hard'},
               air:{air:'great',fire:'great',water:'moderate',earth:'hard'},
               water:{water:'great',earth:'great',air:'moderate',fire:'hard'}};
  return(pairs[e1]&&pairs[e1][e2])||'moderate';
}

function calcMarriage(){
  const p1=window.person1,p2=window.person2;
  if(!p1||!p2)return;
  const l=uiLang;
  const n1=document.getElementById('name1').value||'Qof 1';
  const n2=document.getElementById('name2').value||'Qof 2';

  // Scores
  const manzCompat=getMansionCompat(p1.mansionIdx,p2.mansionIdx);
  const elKey=getElementCompatKey(p1.element,p2.element);
  const elScores={great:90,good:75,moderate:55,hard:40};
  const elScore=elScores[elKey];
  const signCompat=compatMatrix[p1.element][p2.element];
  const signScore=signCompat[0];

  // Weighted total: mansion 50%, element 30%, sign 20%
  const total=Math.round(manzCompat.score*0.5+elScore*0.3+signScore*0.2);
  const totalLabel=total>=85?(l==='ar'?'ممتاز ✨':l==='en'?'Excellent ✨':'Aad u wanaagsan ✨'):
                   total>=70?(l==='ar'?'جيد جداً':l==='en'?'Very Good':'Wanaagsan'):
                   total>=55?(l==='ar'?'متوسط':l==='en'?'Moderate':'Dhexdhexaad'):
                   (l==='ar'?'يحتاج جهداً':l==='en'?'Needs Work':'Dadaal ayaa baahan');

  // Ring color
  const ringColor=total>=80?'#2a8848':total>=60?'#b8922a':'#c04030';
  const ringDeg=total/100*360;
  const rot=-90+(ringDeg>180?ringDeg-180:0);

  // Fill results
  document.getElementById('mrName1').textContent=n1;
  document.getElementById('mrName2').textContent=n2;
  document.getElementById('scoreNum').textContent=total;
  document.getElementById('scoreLbl').textContent=totalLabel;
  const ring=document.getElementById('scoreRing');
  ring.style.setProperty('--ring-color',ringColor);
  ring.style.setProperty('--ring-rot',rot+'deg');

  // Details grid
  const manzDesc=(mansionCompatText[l]||mansionCompatText.so)[manzCompat.key];
  const elDesc=(elementCompatText[l]||elementCompatText.so)[elKey];
  const elDescSign=l==='ar'?signCompat[2]:l==='en'?signCompat[3]:signCompat[1];
  const m1name=l==='ar'?mansionNames[p1.mansionIdx].ar:l==='en'?mansionNames[p1.mansionIdx].en:mansionNames[p1.mansionIdx].so;
  const m2name=l==='ar'?mansionNames[p2.mansionIdx].ar:l==='en'?mansionNames[p2.mansionIdx].en:mansionNames[p2.mansionIdx].so;
  const secTitles=l==='ar'?['🌙 المنازل القمرية','🔥 العناصر','♈ البروج','📊 الملخص']:
                  l==='en'?['🌙 Lunar Mansions','🔥 Elements','♈ Signs','📊 Summary']:
                  ['🌙 Manzilada Qamarku','🔥 Curiyayaasha','♈ Burujyada','📊 Koobaad'];
  const boxes=[
    {t:secTitles[0],txt:`${p1.z.icon} ${m1name} (${p1.mansionIdx+1}) + ${p2.z.icon} ${m2name} (${p2.mansionIdx+1})\n${manzDesc}`,score:manzCompat.score},
    {t:secTitles[1],txt:`${p1.z.icon} ${l==='ar'?p1.z.elAr:l==='en'?p1.z.elEn:p1.z.elSo} + ${p2.z.icon} ${l==='ar'?p2.z.elAr:l==='en'?p2.z.elEn:p2.z.elSo}\n${elDesc}`,score:elScore},
    {t:secTitles[2],txt:`${p1.z.icon} ${l==='ar'?p1.z.arName:l==='en'?p1.z.enName:p1.z.soName} + ${p2.z.icon} ${l==='ar'?p2.z.arName:l==='en'?p2.z.enName:p2.z.soName}\n${elDescSign}`,score:signScore}
  ];
  const summaryText=total>=80?
    (l==='ar'?`يُشير التراث الفلكي العربي إلى توافق إيجابي بين ${n1} و${n2}. المنازل القمرية والعناصر تدعم علاقة قائمة على الاحترام المتبادل والتفاهم.`:
     l==='en'?`Arabic astronomical tradition indicates positive compatibility between ${n1} and ${n2}. The lunar mansions and elements support a relationship based on mutual respect and understanding.`:
     `Dhaqanka xiddigiska Carabiga wuxuu tilmaamayaa waafaqsanaan wanaagsan oo u dhaxeysa ${n1} iyo ${n2}. Manzilada qamarku iyo curiyayaashu waxay taageeraan xiriir ku dhisan xishoodka iyo is-fahmida.`):
    total>=55?
    (l==='ar'?`يُشير التراث إلى توافق معتدل. هناك اختلافات يمكن تجاوزها بالتفاهم والصبر المتبادل.`:
     l==='en'?`Tradition indicates moderate compatibility. Differences can be overcome with mutual understanding and patience.`:
     `Dhaqanku wuxuu tilmaamayaa waafaqsanaan dhexdhexaad. Kala-duwanaanshaha waxaa lagu xalli karaa is-fahmida iyo dulqaadka.`):
    (l==='ar'?`يُشير التراث إلى تحديات. الزواج الناجح ممكن لكنه يتطلب جهداً مشتركاً وتفاهماً عميقاً.`:
     l==='en'?`Tradition indicates challenges. A successful marriage is possible but requires shared effort and deep understanding.`:
     `Dhaqanku wuxuu tilmaamayaa caqabado. Guur guuleysta waa suurtagal laakiin dadaal wadaag ayaa loo baahan.`);
  boxes.push({t:secTitles[3],txt:summaryText,full:true});

  document.getElementById('mrGrid').innerHTML=boxes.map(b=>`
    <div class="mr-box${b.full?' full':''}">
      <div class="mrb-title">${b.t}${b.score!==undefined?` <span style="margin-left:auto;color:${b.score>=70?'#2a8848':b.score>=55?'#b8922a':'#c04030'};font-size:11px;font-weight:700;">${b.score}%</span>`:''}</div>
      <div class="mrb-text" style="white-space:pre-line">${b.txt}</div>
    </div>`).join('');

  const disclTxt=l==='ar'?'⚠️ تنبيه: هذه النتائج مستمدة من التراث الفلكي العربي التاريخي — وليست حكماً دينياً. قرار الزواج يعتمد على الدين الإسلامي والتفاهم الشخصي وموافقة الأسرة.':
                 l==='en'?'⚠️ Disclaimer: These results are based on classical Arabic astronomical tradition — not religious ruling. Marriage decisions depend on Islamic principles, personal compatibility, and family agreement.':
                 '⚠️ Digniin: Natiijadan waxay ku salaysantahay dhaqanka taariikhdda ah ee Carabiga — ma ahan xukun diini. Go\'aanka guurku wuxuu ku xidanyahay diinta Islaamka, aqoonsiga shakhsiga, iyo heshiiska qoyska.';
  document.getElementById('mrDisclaimer').textContent=disclTxt;

  document.getElementById('marriageResult').style.display='block';
  setTimeout(()=>document.getElementById('marriageResult').scrollIntoView({behavior:'smooth',block:'nearest'}),80);

  // Store for sharing
  window.lastMarriageResult={n1,n2,total,totalLabel};
}

function shareMarriage(){
  const r=window.lastMarriageResult;
  if(!r)return;
  const l=uiLang;
  const text=l==='ar'?
    `💍 توافق الزواج\n${r.n1} × ${r.n2}\n⭐ النتيجة: ${r.total}% — ${r.totalLabel}\n\n✦ مكتب علم الأبراج\n📞 +974 5518 9022 | +252 614 900 313`:
    l==='en'?
    `💍 Marriage Compatibility\n${r.n1} × ${r.n2}\n⭐ Score: ${r.total}% — ${r.totalLabel}\n\n✦ Astrology Office\n📞 +974 5518 9022 | +252 614 900 313`:
    `💍 Waafaqsanaanta Guurka\n${r.n1} × ${r.n2}\n⭐ Dhibcaha: ${r.total}% — ${r.totalLabel}\n\n✦ Xaafiska Cilmiga Xiddigaha\n📞 +974 5518 9022 | +252 614 900 313`;
  if(navigator.share){navigator.share({title:'Marriage Compatibility',text}).catch(()=>{});}
  else{navigator.clipboard.writeText(text).then(()=>showToast(l==='ar'?'✓ تم النسخ!':l==='en'?'✓ Copied!':'✓ La koobiyeeyay!')).catch(()=>{});}
}

function updateMarriageLang(){
  const l=uiLang;
  document.getElementById('mhTitle').innerHTML=
    l==='ar'?'بحث <em>الزواج</em> — علم الأبراج':
    l==='en'?'<em>Marriage</em> Compatibility — Astrology':
    'Raadinta <em>Guurka</em> — Cilmiga Xiddigaha';
  document.getElementById('mhSub').textContent=
    l==='ar'?'أدخل تاريخَي ميلاد الشخصين لمعرفة التوافق بناءً على التراث الفلكي العربي':
    l==='en'?'Enter both birth dates to discover compatibility based on classical Arabic astronomical tradition':
    'Geli taariikhdaha dhalashada labada qof si aad u aragto waafaqsanaanthooda ku salaysan dhaqanka Carabiga';
  document.getElementById('mwText').textContent=
    l==='ar'?'تنبيه: هذه النتائج مستمدة من التراث الفلكي العربي التاريخي — وليست حكماً دينياً. قرار الزواج يعتمد على الإسلام والتفاهم الشخصي وموافقة الأسرة.':
    l==='en'?'Disclaimer: Results are based on classical Arabic astronomical tradition — not religious ruling. Marriage decisions depend on Islamic principles, personal compatibility, and family agreement.':
    'Digniin: Natiijadan waxay ku salaysantahay dhaqanka taariikhdda ah ee Carabiga — ma ahan xukun diini. Go\'aanka guurku wuxuu ku xidanyahay diinta Islaamka, aqoonsiga qofeed, iyo heshiiska qoyska.';
  const plLbl=l==='ar'?'الاسم...':l==='en'?'Name...':'Magaca...';
  document.getElementById('name1').placeholder=plLbl;
  document.getElementById('name2').placeholder=plLbl;
  document.getElementById('p1DateLabel').textContent=l==='ar'?'تاريخ الميلاد':l==='en'?'Date of Birth':'Taariikhda Dhalashada';
  document.getElementById('p2DateLabel').textContent=l==='ar'?'تاريخ الميلاد':l==='en'?'Date of Birth':'Taariikhda Dhalashada';
  document.getElementById('calcBtn').textContent=l==='ar'?'💫 احسب التوافق':l==='en'?'💫 Calculate Compatibility':'💫 Xisaabi Waafaqsanaanta';
  ['r1SignLbl','r2SignLbl'].forEach(id=>document.getElementById(id).textContent=l==='ar'?'برج':l==='en'?'Sign':'Burji');
  ['r1ManzLbl','r2ManzLbl'].forEach(id=>document.getElementById(id).textContent=l==='ar'?'منزل':l==='en'?'Mansion':'Manzil');
  ['r1ElLbl','r2ElLbl'].forEach(id=>document.getElementById(id).textContent=l==='ar'?'عنصر':l==='en'?'Element':'Curiyaha');
  populateDateSelects();
  // Re-run if data exists
  if(window.person1)onPersonChange(1);
  if(window.person2)onPersonChange(2);
}

// Hook into setLang
const _origSetLang=setLang;
// ═══════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════
rebuildCards();
updateMoonDisplay();
populateCompatSelects();
populateDateSelects();
loadSavedSign();
