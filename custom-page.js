
const GEM={
 rose:{th:"โรสควอตซ์",en:"Rose Quartz",zh:"粉晶",color:"#d9a7b3"},
 moon:{th:"มูนสโตน",en:"Moonstone",zh:"月光石",color:"#d9ded4"},
 amethyst:{th:"อเมทิสต์",en:"Amethyst",zh:"紫水晶",color:"#9a79bd"},
 jade:{th:"หยก",en:"Jade",zh:"翡翠",color:"#8eae91"},
 tiger:{th:"ไทเกอร์อาย",en:"Tiger's Eye",zh:"虎眼石",color:"#b7773d"},
 lapis:{th:"ลาพิสลาซูลี",en:"Lapis Lazuli",zh:"青金石",color:"#345b9b"},
 obsidian:{th:"ออบซิเดียน",en:"Obsidian",zh:"黑曜石",color:"#29282d"},
 citrine:{th:"ซิทริน",en:"Citrine",zh:"黄水晶",color:"#d7a13f"},
 amazonite:{th:"อะมาซอนไนต์",en:"Amazonite",zh:"天河石",color:"#83b9ad"},
 yellowAgate:{th:"เยลโล่อาเกต",en:"Yellow Agate",zh:"黄玛瑙",color:"#e0b64f"}
};
const TXT={
 th:{back:"หน้าร้าน",nav:"ออกแบบกำไล",title:'ออกแบบกำไล<span>ในแบบคุณ</span>',desc:"เลือกหิน กำหนดขนาด และจัดเรียงเม็ดหินได้อย่างอิสระ",stones:"เลือกหินของคุณ",stonesDesc:"เลือกหินเพื่อใช้จัดวางบนกำไล",drag:"เลือกหินแล้วลากไปวางบนเม็ดกำไล หรือเลือกหินแล้วแตะเม็ดที่ต้องการ",bead:"ขนาดเม็ดหิน",beadDesc:"เลือกขนาดที่ต้องการ",wrist:"ขนาดรอบข้อมือ",wristDesc:"เลือกขนาดที่สวมใส่สบาย",preview:"แบบกำไลของคุณ",center:"เลือกหินเพื่อเริ่มออกแบบ",count:"จำนวนเม็ดโดยประมาณ",size:"ขนาดหิน",circ:"รอบข้อมือ",selected:"หินที่ใช้ในแบบนี้",reset:"เริ่มใหม่",save:"บันทึกแบบของฉัน",note:"คลิกเม็ดหินบนกำไลเพื่อเปลี่ยนเป็นหินที่เลือกอยู่ สามารถจัดเรียงแต่ละเม็ดได้อย่างอิสระ",saved:"บันทึกแบบกำไลไว้ในอุปกรณ์นี้แล้ว",beads:"เม็ด",lang:"ภาษา"},
 en:{back:"Shop",nav:"Custom bracelet",title:'Design a bracelet<span>that is yours</span>',desc:"Choose your gemstones, set the size and arrange every bead your way.",stones:"Choose your gemstones",stonesDesc:"Select a stone to place on the bracelet.",drag:"Drag a stone onto a bracelet bead, or select a stone and tap a bead.",bead:"Bead size",beadDesc:"Choose your preferred bead size.",wrist:"Wrist size",wristDesc:"Choose your comfortable fit.",preview:"Your bracelet design",center:"Choose a stone to begin",count:"Estimated beads",size:"Bead size",circ:"Wrist size",selected:"Stones in this design",reset:"Reset design",save:"Save my design",note:"Click any bead to replace it with the selected gemstone. Arrange each bead individually.",saved:"Your bracelet design has been saved on this device.",beads:"beads",lang:"LANGUAGE"},
 zh:{back:"返回商店",nav:"定制手链",title:'设计专属<span>天然石手链</span>',desc:"挑选宝石、设定尺寸，自由排列每一颗珠子。",stones:"选择天然石",stonesDesc:"选择宝石并放置到手链上。",drag:"将宝石拖到手链珠子上，或先选择宝石再点击珠子。",bead:"珠子尺寸",beadDesc:"选择喜欢的珠子尺寸。",wrist:"手腕尺寸",wristDesc:"选择舒适的佩戴尺寸。",preview:"你的手链设计",center:"选择宝石开始设计",count:"预计珠子数量",size:"珠子尺寸",circ:"手腕尺寸",selected:"此设计使用的宝石",reset:"重新设计",save:"保存设计",note:"点击手链上的珠子即可替换为当前选中的宝石，每颗珠子都可单独调整。",saved:"设计已保存在此设备中。",beads:"颗",lang:"语言"}
};
let language=localStorage.getItem("mylife-language")||"th";
if(!TXT[language]) language="th";
let activeGem="rose",beadSize=8,wristSize=16;
let assignments=[];
let drag=null,dragged=false,suppressClick=false;

function allowedGemsForSize(size){
 if(size===18) return ["amazonite","yellowAgate"];
 if(size===20) return ["tiger"];
 return Object.keys(GEM);
}
function applySizeRules(){
 const allowed=allowedGemsForSize(beadSize);
 document.querySelectorAll(".stone-option").forEach(btn=>{
  const ok=allowed.includes(btn.dataset.stone);
  btn.disabled=!ok;
  btn.classList.toggle("unavailable",!ok);
  btn.setAttribute("aria-disabled",String(!ok));
 });
 if(!allowed.includes(activeGem)) activeGem=allowed[0];
 assignments=assignments.map(id=>id===null?null:(allowed.includes(id)?id:null));
}
function countBeads(){return Math.max(8,Math.round(wristSize*10/beadSize));}
function setText(){
 const t=TXT[language];
 document.querySelectorAll(".unified-header .nav a[data-th],.site-footer nav a[data-th]").forEach(a=>a.textContent=a.dataset[language]||a.dataset.th);
 document.documentElement.lang=language==="zh"?"zh-CN":language;
 const ids={"back-home":"back","nav-custom":"nav","page-title":"title","page-desc":"desc","stones-title":"stones","stones-desc":"stonesDesc","drag-instruction":"drag","bead-title":"bead","bead-desc":"beadDesc","wrist-title":"wrist","wrist-desc":"wristDesc","preview-title":"preview","center-hint":"center","meta-count-label":"count","meta-size-label":"size","meta-wrist-label":"circ","selected-label":"selected","preview-note":"note"};
 Object.entries(ids).forEach(([id,key])=>{const el=document.getElementById(id);if(el){if(id==="drag-instruction")el.innerHTML=`<span>↗</span> ${t[key]}`;else el.innerHTML=t[key];}});
 document.getElementById("reset-design").textContent=t.reset;
 document.getElementById("save-design").innerHTML=`${t.save}<span>→</span>`;
 document.getElementById("language-select").value=language;
 document.querySelectorAll(".stone-option").forEach(btn=>btn.querySelector("b").textContent=GEM[btn.dataset.stone][language]);
 updateSummaries();
}
function stoneBackground(id){
 const c=GEM[id].color;
 return `radial-gradient(circle at 31% 24%,#fff 0%,${c} 43%,${c} 73%,#594448 150%)`;
}
function updateSummaries(){
 const t=TXT[language],count=assignments.length;
 document.getElementById("preview-count").textContent=count+" "+t.beads;
 document.getElementById("preview-size").textContent=beadSize+" mm";
 document.getElementById("preview-wrist").textContent=wristSize+" cm";
 const used=[...new Set(assignments.filter(Boolean))];
 document.getElementById("selected-stones").innerHTML=used.map(id=>`<span>${GEM[id][language]}</span>`).join("");
 document.querySelectorAll(".stone-option").forEach(btn=>{
  const active=btn.dataset.stone===activeGem;
  btn.classList.toggle("active",active);
  btn.querySelector("em").textContent=active?(language==="th"?"เลือกอยู่":"✓"):"+";
 });
 document.querySelectorAll("[data-size]").forEach(b=>b.classList.toggle("active",Number(b.dataset.size)===beadSize));
 document.querySelectorAll("[data-wrist]").forEach(b=>b.classList.toggle("active",Number(b.dataset.wrist)===wristSize));
}
function updateOneBead(index){
 const bead=document.querySelector(`.bracelet-bead[data-index="${index}"]`);
 if(!bead)return;
 const id=assignments[index];
 bead.style.width=beadDiameter()+"px";
 bead.style.height=beadDiameter()+"px";
 bead.classList.toggle("empty-slot",!id);
 if(id){
  const gem=GEM[id];
  bead.style.background=stoneBackground(id);
  bead.setAttribute("aria-label",`${index+1}: ${gem[language]}`);
  bead.title=`${index+1} · ${gem[language]}`;
 }else{
  bead.style.background="transparent";
  bead.setAttribute("aria-label",`${index+1}: ${language==="th"?"ช่องว่าง":language==="zh"?"空位":"Empty slot"}`);
  bead.title=language==="th"?`เม็ดที่ ${index+1} · ช่องว่าง`:language==="zh"?`第 ${index+1} 颗 · 空位`:`Bead ${index+1} · Empty`;
 }
}
function beadDiameter(){
 // Larger, more tactile slots; scale with the selected gemstone size.
 return Math.round(Math.max(24, Math.min(52, beadSize*3.0)));
}
function renderBracelet(){
 const holder=document.getElementById("bracelet-render");
 const count=countBeads();
 if(assignments.length<count) assignments.push(...Array(count-assignments.length).fill(null));
 if(assignments.length>count) assignments=assignments.slice(0,count);
 holder.innerHTML="";
 const radius=34.5,diameter=beadDiameter();
 for(let i=0;i<count;i++){
  const angle=(-90+i*360/count)*Math.PI/180;
  const bead=document.createElement("button");
  bead.type="button";bead.className="bracelet-bead";bead.dataset.index=i;
  bead.style.left=(50+Math.cos(angle)*radius)+"%";
  bead.style.top=(50+Math.sin(angle)*radius)+"%";
  bead.style.width=diameter+"px";bead.style.height=diameter+"px";
  const assigned=assignments[i];
  bead.classList.toggle("empty-slot",!assigned);
  bead.style.background=assigned?stoneBackground(assigned):"transparent";
  bead.setAttribute("aria-label",assigned?`${i+1}: ${GEM[assigned][language]}`:`${i+1}: ${language==="th"?"ช่องว่าง":language==="zh"?"空位":"Empty slot"}`);
  bead.title=assigned?`${i+1} · ${GEM[assigned][language]}`:`${i+1} · ${language==="th"?"ช่องว่าง":language==="zh"?"空位":"Empty"}`;
  bead.addEventListener("click",()=>{
   if(suppressClick){suppressClick=false;return;}
   assignments[i]=activeGem;updateOneBead(i);updateSummaries();
  });
  holder.appendChild(bead);
 }
 updateSummaries();
}
function selectGem(id){
 activeGem=id;
 updateSummaries();
}
document.getElementById("language-select").addEventListener("change",e=>{
 language=e.target.value;localStorage.setItem("mylife-language",language);setText();
 document.querySelectorAll(".bracelet-bead").forEach((b,i)=>updateOneBead(i));
});
document.getElementById("gemstone-choices").addEventListener("click",e=>{
 const card=e.target.closest(".stone-option");if(!card||card.disabled)return;
 selectGem(card.dataset.stone);
});
document.getElementById("bead-size-buttons").addEventListener("click",e=>{
 const b=e.target.closest("[data-size]");if(!b)return;
 beadSize=Number(b.dataset.size);applySizeRules();renderBracelet();
});
document.getElementById("wrist-size-buttons").addEventListener("click",e=>{
 const b=e.target.closest("[data-wrist]");if(!b)return;
 wristSize=Number(b.dataset.wrist);renderBracelet();
});
document.getElementById("reset-design").addEventListener("click",()=>{
 activeGem="rose";beadSize=8;wristSize=16;assignments=Array(countBeads()).fill(null);applySizeRules();
 document.getElementById("save-feedback").textContent="";
 renderBracelet();
});
document.getElementById("save-design").addEventListener("click",()=>{
 localStorage.setItem("mylife-custom-bracelet",JSON.stringify({stones:[...new Set(assignments)],beadAssignments:assignments,beadSize,wristSize,savedAt:new Date().toISOString()}));
 document.getElementById("save-feedback").textContent=TXT[language].saved;
});

// Drag interaction deliberately has no floating/animated clone. The bead itself is the drop target.
const palette=document.getElementById("gemstone-choices");
palette.addEventListener("pointerdown",e=>{
 const card=e.target.closest(".stone-option");if(!card||card.disabled||e.button!==0)return;
 drag={id:card.dataset.stone,pointerId:e.pointerId,x:e.clientX,y:e.clientY,moved:false,card};
},{passive:true});
document.addEventListener("pointermove",e=>{
 if(!drag||e.pointerId!==drag.pointerId)return;
 if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>8){
  drag.moved=true;document.body.classList.add("stone-is-dragging");drag.card.classList.add("dragging-stone");
 }
 if(!drag.moved)return;
 const under=document.elementFromPoint(e.clientX,e.clientY);
 const bead=under?.closest?.(".bracelet-bead");
 document.querySelectorAll(".bracelet-bead.drop-target").forEach(b=>{if(b!==bead)b.classList.remove("drop-target");});
 if(bead)bead.classList.add("drop-target");
},{passive:true});
function finishDrag(e,cancel=false){
 if(!drag||e.pointerId!==drag.pointerId)return;
 const current=drag;drag=null;
 document.body.classList.remove("stone-is-dragging");
 current.card.classList.remove("dragging-stone");
 document.querySelectorAll(".bracelet-bead.drop-target").forEach(b=>b.classList.remove("drop-target"));
 if(current.moved&&!cancel){
  const under=document.elementFromPoint(e.clientX,e.clientY);
  const bead=under?.closest?.(".bracelet-bead");
  if(bead){
   const index=Number(bead.dataset.index);activeGem=current.id;assignments[index]=current.id;
   updateOneBead(index);updateSummaries();suppressClick=true;
   setTimeout(()=>{suppressClick=false;},160);
  }
 }
}
document.addEventListener("pointerup",e=>finishDrag(e,false));
document.addEventListener("pointercancel",e=>finishDrag(e,true));

setText();
assignments=Array(countBeads()).fill(null);
applySizeRules();
renderBracelet();

// Keep the shared header badges in sync with the shopping bag and saved favorites.
(function(){
 try{
  const wishlist=JSON.parse(localStorage.getItem("its-mylife-wishlist-v1")||"[]");
  const cart=JSON.parse(localStorage.getItem("its-mylife-cart-v2")||"[]");
  const fav=document.getElementById("custom-wishlist-count");
  const bag=document.getElementById("custom-cart-count");
  if(fav)fav.textContent=Array.isArray(wishlist)?wishlist.length:0;
  if(bag)bag.textContent=Array.isArray(cart)?cart.reduce((n,x)=>n+(Number(x.qty)||0),0):0;
 }catch(e){}
 document.querySelectorAll(".unified-header .nav a").forEach(a=>a.addEventListener("click",()=>{document.body.classList.remove("nav-open");document.querySelector(".menu-toggle")?.setAttribute("aria-expanded","false")}));
})();
