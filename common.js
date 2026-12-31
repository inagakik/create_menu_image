/* ===== つむぎごはん 共通スクリプト（lunch_menu.html / info.html / menu.html） =====
   各ページの <script> より前に読み込む。ページ側で使う関数・定数をここにまとめている。 */

/* ロゴ（つむぎごはんのアイコン） */
const LOGO_SRC="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9Ii0xNjAgMTMgOTAwIDkwMCIgd2lkdGg9IjY0MCIgaGVpZ2h0PSI2NDAiPjxyZWN0IHg9Ii0xNjAiIHk9IjEzIiB3aWR0aD0iOTAwIiBoZWlnaHQ9IjkwMCIgZmlsbD0iIzE2NWU4NCIvPjxwYXRoIGQ9Ik0gMzEwLDEyMCBDIDM5MCwxMTUgNDc1LDE4MCA1MTAsMjc1IEMgNTQ1LDM3NSA1MzUsNTE1IDQ5NSw2MjUgQyA0NTUsNzM1IDM3NSw4MDUgMjgwLDgwNSBDIDE4NSw4MDUgMTEwLDcyMCA3NSw2MDUgQyA0MCw0OTAgMzUsMzgwIDg1LDMyMCBDIDExNSwyODUgMTY1LDI3NSAxODgsMjQyIEMgMjEwLDIxMCAyMDUsMTY1IDIzNSwxNDAgQyAyNTgsMTIyIDI4NSwxMjEgMzEwLDEyMCBaIiBmaWxsPSJub25lIiBzdHJva2U9IiNGRkZGRkYiIHN0cm9rZS13aWR0aD0iMjAiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPjxnIGZpbGw9IiNGRkZGRkYiPjxwYXRoIGQ9Ik0gMjUwLDIzNSBDIDI5NSwyMTIgMzY1LDIwOCAzOTIsMjQwIEMgNDE4LDI3MiA0MDAsMzIyIDM0MiwzNDAgQyAzMjAsMzQ3IDI5NSwzNDcgMjg4LDMzMiBDIDI4MiwzMTggMjk1LDMwNSAzMTYsMzAwIEMgMzQ4LDI5MiAzNjUsMjc1IDM1MiwyNTggQyAzNDAsMjQyIDI5OCwyNTIgMjYyLDI2OCBDIDI0NSwyNzYgMjMyLDI2OCAyMzIsMjU2IEMgMjMyLDI0NiAyNDAsMjQwIDI1MCwyMzUgWiIvPjxwYXRoIGQ9Ik0gMjM1LDQxOCBMIDI2OCw0MTUgTCAyNzAsMzk4IEMgMjcxLDM4NSAyODgsMzg1IDI5MCwzOTggTCAyOTEsNDEzIEwgMzIyLDQxMCBDIDMzNCw0MDkgMzM2LDQyOCAzMjIsNDMxIEwgMjkyLDQzNCBMIDI5Miw0NTggQyAyOTgsNDY4IDI5OCw0ODggMjg2LDUwMiBMIDI4NSw1MjIgQyAyODUsNTMyIDI5Miw1MzYgMzA4LDUzNiBDIDMyNiw1MzYgMzQwLDUzMCAzNDYsNTEyIEMgMzUwLDQ5OCAzNTgsNDk0IDM2OCw0OTggQyAzNzYsNTAyIDM3OCw1MTIgMzc0LDUyNCBDIDM2NSw1NTIgMzM4LDU2NCAzMDIsNTY0IEMgMjY4LDU2NCAyNTIsNTUwIDI1Miw1MjAgTCAyNTIsNTEwIEMgMjMyLDUwOCAyMjAsNDkyIDIyMiw0NzIgQyAyMjQsNDUyIDI0MCw0NDIgMjU4LDQ0MiBMIDI1OCw0MzcgTCAyMzYsNDM5IEMgMjIyLDQ0MCAyMjEsNDE5IDIzNSw0MTggWiBNIDI1OCw0NjQgQyAyNDgsNDY0IDI0NCw0NzAgMjQ0LDQ3OCBDIDI0NCw0ODYgMjQ5LDQ5MiAyNTgsNDkyIEMgMjY2LDQ5MiAyNzEsNDg1IDI3MSw0NzggQyAyNzEsNDcwIDI2Niw0NjQgMjU4LDQ2NCBaIi8+PHBhdGggZD0iTSAzNTgsNDAyIEMgMzY2LDM5NiAzNzgsNDAyIDM4OCw0MTggQyAzOTYsNDMyIDM5Niw0NDUgMzg2LDQ1MCBDIDM3Niw0NTYgMzYyLDQ0NiAzNTQsNDMyIEMgMzQ2LDQxOCAzNDksNDA4IDM1OCw0MDIgWiIvPjxwYXRoIGQ9Ik0gMjMyLDYyNSBDIDI2OCw2MjIgMzA4LDYxOCAzMzgsNjEyIEMgMzUwLDYxMCAzNTQsNjI5IDM0MCw2MzMgQyAzMDgsNjQwIDI3MCw2NDQgMjM0LDY0NyBDIDIyMCw2NDggMjE4LDYyNiAyMzIsNjI1IFoiLz48cGF0aCBkPSJNIDIyNiw2NjUgQyAyNjYsNjYyIDMxMCw2NTYgMzQ0LDY0OSBDIDM1OCw2NDYgMzYyLDY2NyAzNDgsNjcxIEMgMzE0LDY3OCAyNjgsNjg0IDIyOCw2ODcgQyAyMTQsNjg4IDIxMiw2NjYgMjI2LDY2NSBaIi8+PHBhdGggZD0iTSAyNzIsNjA2IEMgMjcxLDU5MyAyOTIsNTkxIDI5NCw2MDQgQyAyOTgsNjMyIDMwNCw2NTggMzEyLDY4NCBDIDMyMCw3MDIgMzE2LDcxOCAyOTgsNzE4IEMgMjc0LDcxOCAyNTgsNzIyIDI1OCw3MzIgQyAyNTgsNzQyIDI3Niw3NDYgMzA0LDc0NiBMIDMyMiw3NDYgQyAzMzYsNzQ2IDMzNiw3NjggMzIyLDc2OCBMIDMwMCw3NjggQyAyNTYsNzY4IDIzMiw3NTYgMjMyLDczMiBDIDIzMiw3MDggMjU0LDY5NiAyODYsNjk2IEMgMjgxLDY3MCAyNzUsNjM4IDI3Miw2MDYgWiIvPjxwYXRoIGQ9Ik0gMzU4LDU5NiBDIDM2NSw1OTIgMzc0LDU5OCAzNzgsNjA4IEMgMzgyLDYxNiAzNzgsNjI0IDM3MCw2MjYgQyAzNjIsNjI4IDM1NCw2MjEgMzUxLDYxMSBDIDM0OCw2MDMgMzUxLDU5OSAzNTgsNTk2IFoiLz48cGF0aCBkPSJNIDM4Miw1ODIgQyAzODksNTc4IDM5OCw1ODQgNDAyLDU5NCBDIDQwNiw2MDIgNDAyLDYxMCAzOTQsNjEyIEMgMzg2LDYxNCAzNzgsNjA3IDM3NSw1OTcgQyAzNzIsNTg5IDM3NSw1ODUgMzgyLDU4MiBaIi8+PC9nPjwvc3ZnPgo=";

/* ===== 小さな道具 ===== */
const val=id=>{const el=document.getElementById(id);return el?el.value:""};
const num=id=>Number(val(id))||0;
const chk=id=>{const el=document.getElementById(id);return !!(el&&el.checked)};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

function roundedRect(c,x,y,w,h,r){
  r=Math.max(0,Math.min(r,w/2,h/2));
  c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
  c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();
}
// ファイル名用の日付。"2026-09-06" を渡すとその日、空なら今日
function fileStamp(dateStr){
  const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr||""));
  if(m)return m[1]+m[2]+m[3];
  const d=new Date(),p=n=>String(n).padStart(2,"0");
  return `${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}`;
}
function hexA(hex,a){
  const h=String(hex||"#ffffff").replace("#","");
  const n=h.length===3?h.split("").map(x=>x+x).join(""):h;
  const r=parseInt(n.slice(0,2),16),g=parseInt(n.slice(2,4),16),b=parseInt(n.slice(4,6),16);
  return `rgba(${r},${g},${b},${a})`;
}

/* ===== フォント ===== */
const FONTS=[
  {id:"mincho",label:"明朝（標準）",css:'"Hiragino Mincho ProN","Noto Serif JP","Yu Mincho","YuMincho","MS Mincho",serif'},
  {id:"gothic",label:"ゴシック（標準）",css:'"Noto Sans JP","Yu Gothic",Meiryo,sans-serif'}
];
const FONT_STORE="tsumugiLocalFonts";
let localFams=[];
try{localFams=JSON.parse(localStorage.getItem(FONT_STORE)||"[]")||[]}catch(e){localFams=[]}
function fontCss(id){
  if(typeof id==="string"&&id.slice(0,6)==="local:"){
    const fam=id.slice(6).replace(/["\\]/g,"");
    return '"'+fam+'","Noto Sans JP","Yu Gothic",sans-serif';
  }
  const f=FONTS.find(x=>x.id===id);
  return f?f.css:FONTS[0].css;
}
function fontSpec(conf,weight){
  return (weight||conf.weight||700)+" "+conf.size+"px "+fontCss(conf.font);
}
function buildFontOptions(){
  document.querySelectorAll("select.fontsel").forEach(sel=>{
    const keep=sel.value;
    sel.innerHTML="";
    const g1=document.createElement("optgroup");g1.label="標準";
    FONTS.forEach(f=>{const o=document.createElement("option");o.value=f.id;o.textContent=f.label;g1.appendChild(o)});
    sel.appendChild(g1);
    if(localFams.length){
      const g2=document.createElement("optgroup");g2.label="この端末のフォント";
      localFams.forEach(fam=>{const o=document.createElement("option");o.value="local:"+fam;o.textContent=fam;g2.appendChild(o)});
      sel.appendChild(g2);
    }
    if(keep)sel.value=keep;
  });
}
function ensureFontOption(v){
  if(!v||v.slice(0,6)!=="local:")return;
  const fam=v.slice(6);
  if(localFams.indexOf(fam)<0){localFams.push(fam);buildFontOptions();}
}
function fontNote(msg){
  const row=document.getElementById("fontNote");
  if(!row)return;
  row.hidden=!msg;row.querySelector(".msg").textContent=msg||"";
}
async function loadLocalFonts(){
  if(!window.queryLocalFonts){
    fontNote("このブラウザでは端末のフォント一覧を取得できません（パソコンの Chrome / Edge のみ対応）。標準の明朝・ゴシックでの表示になります。");
    return;
  }
  try{
    const fonts=await window.queryLocalFonts();
    const set=new Set();
    fonts.forEach(f=>{if(f.family)set.add(f.family)});
    localFams=Array.from(set).sort((a,b)=>a.localeCompare(b,"ja"));
    try{localStorage.setItem(FONT_STORE,JSON.stringify(localFams))}catch(e){}
    buildFontOptions();
    fontNote(localFams.length+"件のフォントを読み込みました。「この端末のフォント」から選べます（他の人の端末に無いフォントは標準の書体で表示されます）。");
  }catch(e){
    fontNote("フォントの読み込みが許可されませんでした。アドレスバーのアイコンから「フォント」を許可にして、もう一度お試しください。");
  }
}

/* ===== 文字描画 ===== */
function drawLine(c,t,x,y,conf,align){
  if(!t)return;
  c.save();
  c.font=fontSpec(conf);
  c.textAlign=align||"left";
  c.textBaseline="alphabetic";
  if(conf.strokeOn){
    c.lineJoin="round";c.lineCap="round";
    c.lineWidth=Math.max(2,conf.size*0.16);
    c.strokeStyle=conf.strokeColor;
    c.strokeText(t,x,y);
  }
  c.fillStyle=conf.color;
  c.fillText(t,x,y);
  c.restore();
}
function wrapByWidth(c,text,conf,maxW){
  c.save();c.font=fontSpec(conf);
  const out=[];
  String(text).split(/\r?\n/).forEach(par=>{
    if(par===""){out.push("");return}
    let line="";
    for(const ch of par){
      if(c.measureText(line+ch).width>maxW&&line){out.push(line);line=ch}
      else line+=ch;
    }
    out.push(line);
  });
  c.restore();
  return out;
}
function measureW(c,t,conf){
  c.save();c.font=fontSpec(conf);const w=c.measureText(t).width;c.restore();return w;
}
// 幅 maxW に収まるよう文字サイズだけ小さくした書式を返す（収まるならそのまま）
function fitConf(c,t,conf,maxW,minSize){
  if(!t||maxW<=0)return conf;
  const w=measureW(c,t,conf);
  if(w<=maxW)return conf;
  const size=Math.max(minSize||12,Math.floor(conf.size*maxW/w));
  return Object.assign({},conf,{size:size});
}

/* ===== 書式ダイアログ ===== */
let fmtTarget=null,fmtTitle="";
const fmtModal=document.getElementById("fmtModal");
const $id=id=>document.getElementById(id);
function paintFmt(){
  if(!fmtTarget)return;
  const c=fmtTarget;
  $id("fmtTitle").textContent=fmtTitle;
  $id("fmtSize").value=c.size;
  $id("fmtSizeVal").textContent=c.size;
  ensureFontOption(c.font);
  $id("fmtFont").value=c.font;
  $id("fmtColor").value=c.color;
  $id("fmtStrokeOn").checked=!!c.strokeOn;
  $id("fmtStrokeColor").value=c.strokeColor||"#ffffff";
  const alignRow=$id("fmtAlignRow");
  if(alignRow){
    alignRow.hidden=!c.align;
    document.querySelectorAll("#fmtAlign button").forEach(b=>b.classList.toggle("on",b.dataset.align===c.align));
  }
  // 背景色の行は、背景色を持つ書式（ランチの一言）のときだけ出す
  const bgRow=$id("fmtBgRow");
  if(bgRow){
    bgRow.hidden=!("bgOn" in c);
    if("bgOn" in c){$id("fmtBgOn").checked=!!c.bgOn;$id("fmtBgColor").value=c.bgColor||"#ffffff"}
  }
  fontNote(localFams.length?"":"「端末から読込」を押すと、このパソコンのフォントが選択肢に並びます。");
}
function openFmt(conf,title,sizeMin,sizeMax){
  fmtTarget=conf;fmtTitle=title||"書式";
  const s=$id("fmtSize");
  s.min=sizeMin||16;s.max=sizeMax||140;
  paintFmt();
  fmtModal.hidden=false;
}
function closeFmt(){fmtModal.hidden=true;fmtTarget=null}
if(fmtModal){
  $id("fmtClose").addEventListener("click",closeFmt);
  $id("fmtBack").addEventListener("click",closeFmt);
  const bindFmt=(id,fn)=>{
    const el=$id(id);if(!el)return;
    const h=()=>{if(!fmtTarget)return;fn(fmtTarget,el);draw();scheduleSave()};
    el.addEventListener("input",h);el.addEventListener("change",h);
  };
  bindFmt("fmtSize",(c,el)=>{c.size=Number(el.value);$id("fmtSizeVal").textContent=el.value});
  bindFmt("fmtFont",(c,el)=>{c.font=el.value});
  bindFmt("fmtColor",(c,el)=>{c.color=el.value});
  bindFmt("fmtStrokeOn",(c,el)=>{c.strokeOn=el.checked});
  bindFmt("fmtStrokeColor",(c,el)=>{c.strokeColor=el.value});
  bindFmt("fmtBgOn",(c,el)=>{c.bgOn=el.checked});
  bindFmt("fmtBgColor",(c,el)=>{c.bgColor=el.value});
  document.querySelectorAll("#fmtAlign button").forEach(b=>{
    b.addEventListener("click",()=>{
      if(!fmtTarget||!fmtTarget.align)return;
      fmtTarget.align=b.dataset.align;paintFmt();draw();scheduleSave();
    });
  });
  $id("fontLoad").addEventListener("click",loadLocalFonts);
}
buildFontOptions();

/* ===== 画像の位置・大きさダイアログ =====
   openAdjust({st, img?, cw, ch, shape:"circle"|"rect", f, radius?, title})
   img を省くと st.img を使う */
const adjModal=document.getElementById("adjModal");
const adjCv=document.getElementById("adjCanvas"),adjCtx=adjCv?adjCv.getContext("2d"):null;
let adjT=null;
const adjImg=t=>t&&(t.img||(t.st&&t.st.img));
function drawAdjust(){
  if(!adjT)return;
  const f=adjT.f,cw=Math.round(adjT.cw*f),ch=Math.round(adjT.ch*f);
  if(adjCv.width!==cw||adjCv.height!==ch){adjCv.width=cw;adjCv.height=ch}
  const st=adjT.st,img=adjImg(adjT);
  adjCtx.clearRect(0,0,cw,ch);
  adjCtx.fillStyle="#dce8ed";adjCtx.fillRect(0,0,cw,ch);
  adjCtx.save();
  if(adjT.shape==="circle"){adjCtx.beginPath();adjCtx.arc(cw/2,ch/2,Math.min(cw,ch)/2,0,Math.PI*2);adjCtx.clip()}
  else{roundedRect(adjCtx,0,0,cw,ch,(adjT.radius||18)*f);adjCtx.clip()}
  const iw=img.width,ih=img.height;
  const sc=Math.max(cw/iw,ch/ih)*st.scale;
  adjCtx.drawImage(img,cw/2-iw*sc/2+st.x*f,ch/2-ih*sc/2+st.y*f,iw*sc,ih*sc);
  adjCtx.restore();
  const pct=Math.round(st.scale*100);
  $id("adjZoom").value=pct;
  $id("adjZoomVal").textContent=pct+"%";
}
function openAdjust(t){
  if(!t||!t.st||!adjImg(t))return;
  adjT=t;
  $id("adjTitle").textContent=t.title||"位置と大きさ";
  adjModal.hidden=false;
  drawAdjust();
}
const adjPts=new Map();
let adjG=null;
function closeAdjust(){adjModal.hidden=true;adjT=null;adjPts.clear();adjG=null;draw();scheduleSave()}
const clampScale=s=>Math.min(4,Math.max(0.5,s));
const adjAvg=a=>({x:a.reduce((s,p)=>s+p.x,0)/a.length,y:a.reduce((s,p)=>s+p.y,0)/a.length});
const adjDist=a=>a.length<2?0:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
function adjStart(){
  if(!adjT)return;
  const a=[...adjPts.values()],c=adjAvg(a);
  adjG={n:a.length,cx:c.x,cy:c.y,d:adjDist(a),x:adjT.st.x,y:adjT.st.y,scale:adjT.st.scale};
}
function adjEnd(e){
  if(!adjPts.has(e.pointerId))return;
  adjPts.delete(e.pointerId);
  if(adjPts.size)adjStart();
  else{adjG=null;draw();scheduleSave()}
}
if(adjModal){
  $id("adjClose").addEventListener("click",closeAdjust);
  $id("adjBack").addEventListener("click",closeAdjust);
  $id("adjDone").addEventListener("click",closeAdjust);
  $id("adjReset").addEventListener("click",()=>{
    if(!adjT)return;adjT.st.x=0;adjT.st.y=0;adjT.st.scale=1;drawAdjust();draw();scheduleSave();
  });
  $id("adjZoom").addEventListener("input",e=>{
    if(!adjT)return;adjT.st.scale=clampScale(Number(e.target.value)/100);drawAdjust();draw();scheduleSave();
  });
  adjCv.addEventListener("pointerdown",e=>{
    if(!adjT)return;
    e.preventDefault();
    try{adjCv.setPointerCapture(e.pointerId)}catch(err){}
    adjPts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    adjStart();
  });
  adjCv.addEventListener("pointermove",e=>{
    if(!adjT||!adjG||!adjPts.has(e.pointerId))return;
    adjPts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const a=[...adjPts.values()];
    if(a.length!==adjG.n){adjStart();return}
    const rect=adjCv.getBoundingClientRect();
    const k=rect.width?adjT.cw/rect.width:1;
    const c=adjAvg(a);
    adjT.st.x=adjG.x+(c.x-adjG.cx)*k;
    adjT.st.y=adjG.y+(c.y-adjG.cy)*k;
    if(a.length>=2&&adjG.d>0)adjT.st.scale=clampScale(adjG.scale*adjDist(a)/adjG.d);
    drawAdjust();draw();
    e.preventDefault();
  },{passive:false});
  adjCv.addEventListener("pointerup",adjEnd);
  adjCv.addEventListener("pointercancel",adjEnd);
  adjCv.addEventListener("wheel",e=>{
    if(!adjT)return;
    e.preventDefault();
    adjT.st.scale=clampScale(adjT.st.scale*(e.deltaY<0?1.06:0.94));
    drawAdjust();draw();scheduleSave();
  },{passive:false});
}
document.addEventListener("keydown",e=>{
  if(e.key!=="Escape")return;
  if(adjModal&&!adjModal.hidden)closeAdjust();
  else if(fmtModal&&!fmtModal.hidden)closeFmt();
});

/* ===== 自動保存（IndexedDB） =====
   各ページで STORE_KEY / IMG と、pageSnapshot・pageRestore・pageRebuild・pageAfterRestore・draw を用意する。
   - 入力欄（#ctl 内）と書式・位置は STORE_KEY に小さな JSON で保存
   - 画像は縮小した Blob（透明部分があれば PNG、なければ JPEG）を「STORE_KEY:img:キー」に、選んだときだけ保存
   - data-nosave を付けた入力欄は保存しない */
const DB_NAME="tsumugiStore";
let dbPromise=null;
function idbOpen(){
  if(dbPromise)return dbPromise;
  dbPromise=new Promise((res,rej)=>{
    const r=indexedDB.open(DB_NAME,1);
    r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains("kv"))r.result.createObjectStore("kv")};
    r.onsuccess=()=>{
      const db=r.result;
      // 設定の「ローカルデータを削除」で DB を消すときは、この接続を手放す
      db.onversionchange=()=>{db.close();dbPromise=null};
      db.onclose=()=>{dbPromise=null};
      res(db);
    };
    r.onerror=()=>{dbPromise=null;rej(r.error)};
  });
  return dbPromise;
}
async function idbTx(mode,fn){
  for(let attempt=0;;attempt++){
    const db=await idbOpen();
    let tx;
    try{tx=db.transaction("kv",mode)}
    catch(e){dbPromise=null;if(attempt)throw e;continue}   // 接続が閉じられていたら開き直して一度だけ再試行
    return await new Promise((res,rej)=>{
      const rq=fn(tx.objectStore("kv"));
      tx.oncomplete=()=>res(rq?rq.result:undefined);
      tx.onerror=()=>rej(tx.error);
      tx.onabort=()=>rej(tx.error);
    });
  }
}
const idbGet=k=>idbTx("readonly",s=>s.get(k));
const idbPut=(k,v)=>idbTx("readwrite",s=>s.put(v,k));
const idbDel=k=>idbTx("readwrite",s=>s.delete(k));
const imgKey=k=>STORE_KEY+":img:"+k;

let restoring=true,saveTimer=null;
function scheduleSave(){
  if(restoring)return;
  clearTimeout(saveTimer);
  saveTimer=setTimeout(saveAll,700);
}
function snapshot(){
  const o={v:2,f:{},extra:pageSnapshot(),pos:{}};
  document.querySelectorAll("#ctl input[id],#ctl select[id],#ctl textarea[id]").forEach(el=>{
    if(el.type==="file"||el.hasAttribute("data-nosave"))return;
    o.f[el.id]=el.type==="checkbox"?el.checked:el.value;
  });
  Object.keys(IMG).forEach(k=>{
    const st=IMG[k];
    o.pos[k]={x:st.x||0,y:st.y||0,scale:st.scale||1,img:!!st.img};
  });
  return o;
}
async function saveAll(){
  clearTimeout(saveTimer);saveTimer=null;
  try{await idbPut(STORE_KEY,snapshot());dropPending()}catch(e){}
}
// 画面を閉じる途中は IndexedDB への書き込みが間に合わないことがあるので、保存待ちの内容を
// localStorage にも控えておき、次に開いたときに優先して読む（画像は含まない小さな JSON）
const pendingKey=()=>"tsumugiPending:"+STORE_KEY;
function dropPending(){try{localStorage.removeItem(pendingKey())}catch(e){}}
function readPending(){try{return JSON.parse(localStorage.getItem(pendingKey()))}catch(e){return null}}
function flushSave(){
  if(!saveTimer||restoring)return;
  try{localStorage.setItem(pendingKey(),JSON.stringify(snapshot()))}catch(e){}
  saveAll();
}
function loadImgFrom(src){
  return new Promise(res=>{
    const im=new Image();
    im.onload=()=>res(im);im.onerror=()=>res(null);im.src=src;
  });
}
// 透明・半透明の画素があるか
function hasAlpha(cx,w,h){
  const d=new Uint32Array(cx.getImageData(0,0,w,h).data.buffer);
  for(let i=0;i<d.length;i++)if(d[i]>>>24!==255)return true;
  return false;
}
// 保存用に縮小する。JPEG は透明部分が黒くなるので、透明な画像だけ PNG にする
function shrinkToBlob(img,mayAlpha){
  return new Promise(res=>{
    try{
      const max=1800;
      const sc=Math.min(1,max/Math.max(img.width,img.height));
      const c=document.createElement("canvas");
      c.width=Math.max(1,Math.round(img.width*sc));
      c.height=Math.max(1,Math.round(img.height*sc));
      const cx=c.getContext("2d");
      cx.drawImage(img,0,0,c.width,c.height);
      const png=mayAlpha&&hasAlpha(cx,c.width,c.height);
      c.toBlob(b=>res(b),png?"image/png":"image/jpeg",0.85);
    }catch(e){res(null)}
  });
}
// サムネイル（id="thumb-キー"）と st.thumb をそろえる
function setThumb(k,url){
  const st=IMG[k];
  if(st.thumb&&st.thumb!==url&&st.thumb.slice(0,5)==="blob:")URL.revokeObjectURL(st.thumb);
  st.thumb=url||null;
  const th=document.getElementById("thumb-"+k);
  if(th){if(url)th.src=url;else th.removeAttribute("src")}
}
// ファイルから画像を読み込んで IMG[k] に入れ、縮小版を保存する
function loadImageFile(k,file,after){
  const url=URL.createObjectURL(file);
  const im=new Image();
  im.onload=async()=>{
    const st=IMG[k];
    st.img=im;st.x=0;st.y=0;st.scale=1;
    setThumb(k,url);
    if(after)after(k);
    draw();
    const blob=await shrinkToBlob(im,file.type!=="image/jpeg");
    // 縮小している間に削除・差し替えされた画像は保存しない
    if(blob&&st.img===im){
      try{await idbPut(imgKey(k),blob)}catch(e){}
    }
    scheduleSave();
  };
  im.onerror=()=>{
    URL.revokeObjectURL(url);
    alert("この画像は読み込めませんでした。JPEG か PNG の画像を選んでください。");
  };
  im.src=url;
}
function clearImage(k){
  const st=IMG[k];
  st.img=null;st.x=0;st.y=0;st.scale=1;
  setThumb(k,null);
  idbDel(imgKey(k)).catch(()=>{});
}
// 以前の保存形式（画像を dataURL で丸ごと持っていた形）を今の形にそろえる
function upgradeSaved(o){
  if(o&&o.v===2)return o;
  const src=o.img||o.pics||{};
  const pos={},legacy={};
  // 以前の版では、削除した項目の写真も保存に残っていた。使っていない項目の分は引き継がない
  const unused=Array.isArray(o.pool)?o.pool:[];
  Object.keys(src).forEach(k=>{
    if(unused.includes(k))return;
    const p=src[k]||{};
    pos[k]={x:p.x,y:p.y,scale:p.scale,img:!!p.data};
    if(p.data)legacy[k]=p.data;
  });
  return {v:2,f:o.f||o.inputs||{},
    extra:o.extra||{order:o.order,pool:o.pool,tgOrder:o.tgOrder,tgPool:o.tgPool,tgConf:o.tgConf},
    pos:pos,legacy:legacy};
}
async function restoreAll(){
  let raw=null;
  try{raw=await idbGet(STORE_KEY)}catch(e){}
  const pending=readPending();
  if(pending)raw=pending;
  if(raw){
    try{
      const o=upgradeSaved(raw);
      if(o.extra)pageRestore(o.extra);
      pageRebuild();
      Object.keys(o.f||{}).forEach(id=>{
        const el=document.getElementById(id);
        if(!el||el.type==="file"||el.hasAttribute("data-nosave"))return;
        if(el.type==="checkbox")el.checked=!!o.f[id];else el.value=o.f[id];
      });
      for(const k of Object.keys(o.pos||{})){
        const st=IMG[k],p=o.pos[k];
        if(!st||!p)continue;
        st.x=Number(p.x)||0;st.y=Number(p.y)||0;st.scale=Number(p.scale)||1;
        if(!p.img)continue;
        let blob=null;
        if(o.legacy&&o.legacy[k]){
          try{blob=await (await fetch(o.legacy[k])).blob();await idbPut(imgKey(k),blob)}catch(e){}
        }else{
          try{blob=await idbGet(imgKey(k))}catch(e){}
        }
        if(!(blob instanceof Blob))continue;
        const url=URL.createObjectURL(blob);
        const im=await loadImgFrom(url);
        if(!im){URL.revokeObjectURL(url);continue}
        st.img=im;
        setThumb(k,url);
      }
      pageAfterRestore();
      if(o.legacy||pending)await saveAll();
    }catch(e){}
  }
  restoring=false;
  draw();
}
function bindAutoSave(){
  const box=document.getElementById("ctl");
  box.addEventListener("input",scheduleSave);
  box.addEventListener("change",scheduleSave);
  document.addEventListener("click",()=>scheduleSave());
  // 画面を離れる・閉じる・アプリを切り替えるときは待たずに保存
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")flushSave()});
  window.addEventListener("pagehide",flushSave);
  const cl=document.getElementById("clearSaved");
  if(cl)cl.addEventListener("click",async()=>{
    const what=Object.keys(IMG).length?"入力内容と画像":"入力内容";
    if(!confirm("この画面に保存されている"+what+"を消して、最初の状態に戻します。よろしいですか？"))return;
    restoring=true;clearTimeout(saveTimer);dropPending();
    try{
      await idbDel(STORE_KEY);
      for(const k of Object.keys(IMG))await idbDel(imgKey(k));
    }catch(e){}
    location.reload();
  });
}

/* ===== PNG 書き出し =====
   スマホ（タッチ操作の端末）では共有シートを開き、そのまま Instagram などへ送れるようにする。
   共有できないときはダウンロード。dpi を渡すと PNG に解像度情報（pHYs）を入れる */
const CRC_TABLE=(()=>{
  const t=new Uint32Array(256);
  for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}
  return t;
})();
function crc32(bytes){
  let c=0xffffffff;
  for(let i=0;i<bytes.length;i++)c=CRC_TABLE[(c^bytes[i])&0xff]^(c>>>8);
  return (c^0xffffffff)>>>0;
}
async function pngWithDpi(blob,dpi){
  const src=new Uint8Array(await blob.arrayBuffer());
  const dv=new DataView(src.buffer);
  const ppm=Math.round(dpi/0.0254);
  const phys=new Uint8Array(21),pv=new DataView(phys.buffer);
  pv.setUint32(0,9);phys.set([0x70,0x48,0x59,0x73],4);   // "pHYs"
  pv.setUint32(8,ppm);pv.setUint32(12,ppm);phys[16]=1;   // 1 = メートル単位
  pv.setUint32(17,crc32(phys.subarray(4,17)));
  const parts=[src.subarray(0,8)];
  let p=8;
  while(p+8<=src.length){
    const len=dv.getUint32(p),end=p+12+len;
    const type=String.fromCharCode(src[p+4],src[p+5],src[p+6],src[p+7]);
    if(type!=="pHYs")parts.push(src.subarray(p,end));
    if(type==="IHDR")parts.push(phys);
    p=end;
  }
  return new Blob(parts,{type:"image/png"});
}
async function exportPng(cv,name,opt){
  opt=opt||{};
  let blob=await new Promise(r=>cv.toBlob(r,"image/png"));
  if(!blob)return;
  if(opt.dpi){try{blob=await pngWithDpi(blob,opt.dpi)}catch(e){}}
  const touch=!!(window.matchMedia&&matchMedia("(pointer: coarse)").matches);
  if(touch&&navigator.share&&navigator.canShare&&typeof File==="function"){
    const file=new File([blob],name,{type:"image/png"});
    if(navigator.canShare({files:[file]})){
      try{await navigator.share({files:[file]});return}
      catch(e){if(e&&e.name==="AbortError")return}   // 自分で閉じたときは何もしない。それ以外はダウンロードへ
    }
  }
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;a.download=name;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
}
