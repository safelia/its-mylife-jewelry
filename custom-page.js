
const copy = {
  th:{
    announcement:"✦ HANDMADE WITH LOVE <span>|</span> MADE TO BE YOURS",
    back:"กลับหน้าร้าน",nav:"ออกแบบกำไล",kicker:"THE GEMSTONE ATELIER",
    title:'สร้างกำไลที่เป็น<span>คุณ</span>',subtitle:"เลือกหินที่ชอบ กำหนดขนาด แล้วชมแบบกำไลของคุณได้ทันที",
    stoneHeading:"เลือกอัญมณี",stoneCaption:"เลือกได้หลายชนิด เพื่อสร้างคู่สีในแบบคุณ",
    selectionNote:"เลือกหินเพื่อใช้งาน แล้วลากไปวางบนเม็ดกำไลแต่ละตำแหน่ง (มือถือ: แตะหิน แล้วแตะเม็ดที่ต้องการเปลี่ยน)",
    sizeHeading:"เลือกขนาดเม็ดหิน",sizeCaption:"ขนาดเม็ดหินมีผลต่อสัดส่วนและจำนวนเม็ด",
    wristHeading:"เลือกขนาดข้อมือ",wristCaption:"เลือกขนาดที่ใส่สบาย",
    overline:"YOUR DESIGN, YOUR STORY",live:"LIVE PREVIEW",
    count:"จำนวนเม็ดโดยประมาณ",diameter:"ขนาดเม็ดหิน",wrist:"รอบข้อมือ",
    chosen:"หินที่เลือก",reset:"เริ่มใหม่",save:"บันทึกแบบของฉัน",
    footnote:"ภาพตัวอย่างเพื่อประกอบการออกแบบ จำนวนเม็ดจริงอาจเปลี่ยนแปลงตามขนาดหินและวิธีร้อย",
    empty:"กรุณาเลือกหินอย่างน้อย 1 ชนิด",saved:"บันทึกแบบกำไลไว้ในอุปกรณ์นี้แล้ว",
    beadUnit:"เม็ด",language:"ภาษา"
  },
  en:{
    announcement:"✦ HANDMADE WITH LOVE <span>|</span> MADE TO BE YOURS",
    back:"Back to shop",nav:"Custom bracelet",kicker:"THE GEMSTONE ATELIER",
    title:'Create a bracelet that is <span>you</span>',subtitle:"Choose your gemstones and sizes, then see your design come to life.",
    stoneHeading:"Choose your gemstones",stoneCaption:"Mix and match stones to create your own color story.",
    selectionNote:"Select a gemstone, then drag it onto any bead. On mobile: tap a gemstone, then tap a bead to replace it.",
    sizeHeading:"Choose bead size",sizeCaption:"Bead size changes the look and estimated bead count.",
    wristHeading:"Choose wrist size",wristCaption:"Select the fit that feels comfortable.",
    overline:"YOUR DESIGN, YOUR STORY",live:"LIVE PREVIEW",
    count:"Estimated bead count",diameter:"Gemstone size",wrist:"Wrist circumference",
    chosen:"Your gemstones",reset:"Start over",save:"Save my design",
    footnote:"Preview is for design reference. Final bead count may vary with actual stones and stringing.",
    empty:"Please select at least one gemstone.",saved:"Your bracelet design has been saved on this device.",
    beadUnit:"beads",language:"Language"
  },
  zh:{
    announcement:"✦ 匠心手作 <span>|</span> 为你而设计",
    back:"返回商店",nav:"定制手链",kicker:"天然宝石设计工坊",
    title:'设计一条<span>属于你的</span>手链',subtitle:"挑选喜爱的天然石与尺寸，即时预览专属设计。",
    stoneHeading:"选择天然石",stoneCaption:"可混搭多种宝石，创造专属配色。",
    selectionNote:"先选择宝石，再拖动到手链上的珠子位置。（手机：先点宝石，再点要替换的珠子。）",
    sizeHeading:"选择珠子尺寸",sizeCaption:"珠子尺寸会影响手链比例与数量。",
    wristHeading:"选择手腕尺寸",wristCaption:"选择舒适的佩戴尺寸。",
    overline:"你的设计，你的故事",live:"即时预览",
    count:"预计珠子数量",diameter:"珠子尺寸",wrist:"手腕周长",
    chosen:"已选宝石",reset:"重新设计",save:"保存我的设计",
    footnote:"此预览仅供设计参考，实际数量会因宝石尺寸与串珠方式而有所不同。",
    empty:"请至少选择一种宝石。",saved:"手链设计已保存在此设备中。",
    beadUnit:"颗",language:"语言"
  }
};
const gemNames = {
  rose:{th:"โรสควอตซ์",en:"Rose Quartz",zh:"粉晶",color:"#d9a7b3"},
  moon:{th:"มูนสโตน",en:"Moonstone",zh:"月光石",color:"#d9ded4"},
  amethyst:{th:"อเมทิสต์",en:"Amethyst",zh:"紫水晶",color:"#9a79bd"},
  jade:{th:"หยก",en:"Jade",zh:"翡翠",color:"#8eae91"},
  tiger:{th:"ไทเกอร์อาย",en:"Tiger's Eye",zh:"虎眼石",color:"#b7773d"},
  lapis:{th:"ลาพิสลาซูลี",en:"Lapis Lazuli",zh:"青金石",color:"#345b9b"},
  obsidian:{th:"ออบซิเดียน",en:"Obsidian",zh:"黑曜石",color:"#29282d"},
  citrine:{th:"ซิทริน",en:"Citrine",zh:"黄水晶",color:"#d7a13f"}
};
let lang = localStorage.getItem("mylife-language") || "th";
let selected = ["rose"];
let beadSize = 8;
let wristSize = 16;
let activeGem = "rose";
let beadAssignments = Array(20).fill("rose");

function setCustomLanguage(next){
  lang = copy[next] ? next : "th";
  localStorage.setItem("mylife-language",lang);
  document.documentElement.lang = lang==="zh" ? "zh-CN" : lang;
  const t=copy[lang];
  const map={
    "custom-announcement":"announcement","back-home":"back","custom-nav-label":"nav",
    "custom-kicker":"kicker","custom-title":"title","custom-subtitle":"subtitle",
    "stone-heading":"stoneHeading","stone-caption":"stoneCaption","selection-note":"selectionNote",
    "size-heading":"sizeHeading","size-caption":"sizeCaption","wrist-heading":"wristHeading",
    "wrist-caption":"wristCaption","preview-overline":"overline","preview-live":"live",
    "preview-count-label":"count","preview-diameter-label":"diameter","preview-wrist-label":"wrist",
    "chosen-label":"chosen","reset-label":"reset","save-label":"save","custom-footnote":"footnote",
    "language-label":"language"
  };
  Object.entries(map).forEach(([id,key])=>{
    const el=document.getElementById(id);
    if(el) el.innerHTML=t[key];
  });
  document.querySelectorAll(".gem-choice").forEach(btn=>{
    const id=btn.dataset.stone;
    btn.querySelector("b").textContent=gemNames[id][lang];
  });
  document.getElementById("language-select").value=lang;
  renderBracelet();
}
function estimatedCount(){
  return Math.max(12,Math.round((wristSize*10)/(beadSize+0.15)));
}
function renderBracelet(){
  const t=copy[lang];
  const render=document.getElementById("bracelet-render");
  render.innerHTML="";
  const count=estimatedCount();
  while(beadAssignments.length<count) beadAssignments.push(activeGem || "rose");
  if(beadAssignments.length>count) beadAssignments=beadAssignments.slice(0,count);
  const diameter=Math.max(17,Math.min(29,beadSize*2.25));
  const radius=111;
  for(let i=0;i<count;i++){
    const id=beadAssignments[i] || "rose";
    const gem=gemNames[id];
    const bead=document.createElement("button");
    bead.type="button";
    bead.className="bracelet-bead";
    bead.dataset.index=String(i);
    bead.setAttribute("aria-label",`${i+1}: ${gemNames[id][lang]}`);
    bead.title=`${i+1}. ${gemNames[id][lang]} — ${lang==="th"?"ลากหินมาวางหรือแตะเพื่อเปลี่ยน":"Drop or tap to change"}`;
    bead.draggable=false;
    const angle=(Math.PI*2*i/count)-Math.PI/2;
    bead.style.width=diameter+"px";
    bead.style.height=diameter+"px";
    bead.style.background=`radial-gradient(circle at 31% 24%,#fff 0%,${gem.color} 42%,${gem.color} 72%,#6b4c4c 145%)`;
    bead.style.transform=`translate(-50%,-50%) translate(${Math.cos(angle)*radius}px,${Math.sin(angle)*radius}px)`;
    bead.addEventListener("click",()=>paintBead(i,activeGem));
    bead.addEventListener("dragover",e=>{e.preventDefault();bead.classList.add("drop-target");});
    bead.addEventListener("dragleave",()=>bead.classList.remove("drop-target"));
    bead.addEventListener("drop",e=>{
      e.preventDefault();bead.classList.remove("drop-target");
      const dropped=e.dataTransfer.getData("text/gemstone");
      if(dropped && gemNames[dropped]) paintBead(i,dropped);
    });
    render.appendChild(bead);
  }
  document.getElementById("preview-count").textContent=count+" "+t.beadUnit;
  document.getElementById("preview-diameter").textContent=beadSize+" mm";
  document.getElementById("preview-wrist").textContent=wristSize+" cm";
  document.getElementById("chosen-stones").innerHTML=selected.length
    ? selected.map(id=>`<span class="${id===activeGem?'active-gem-chip':''}">${gemNames[id][lang]}</span>`).join("")
    : `<span>${t.empty}</span>`;
  document.querySelectorAll(".gem-choice").forEach(btn=>{
    const id=btn.dataset.stone;
    const active=selected.includes(id);
    btn.classList.toggle("selected",active);
    btn.classList.toggle("painting",id===activeGem);
    btn.setAttribute("aria-pressed",String(id===activeGem));
    btn.draggable=true;
    btn.querySelector("em").textContent=id===activeGem?"●":(active?"✓":"＋");
  });
  document.querySelectorAll("[data-size]").forEach(btn=>btn.classList.toggle("active",Number(btn.dataset.size)===beadSize));
  document.querySelectorAll("[data-wrist]").forEach(btn=>btn.classList.toggle("active",Number(btn.dataset.wrist)===wristSize));
}
function paintBead(index,gemId){
  if(!gemNames[gemId]) return;
  if(!selected.includes(gemId)) selected.push(gemId);
  activeGem=gemId;
  beadAssignments[index]=gemId;
  renderBracelet();
}

document.getElementById("language-select").addEventListener("change",e=>setCustomLanguage(e.target.value));
document.getElementById("gemstone-choices").addEventListener("click",e=>{
  const btn=e.target.closest(".gem-choice");
  if(!btn)return;
  const id=btn.dataset.stone;
  activeGem=id;
  if(!selected.includes(id)) selected.push(id);
  renderBracelet();
});
document.getElementById("gemstone-choices").addEventListener("dragstart",e=>{
  const btn=e.target.closest(".gem-choice");
  if(!btn)return;
  const id=btn.dataset.stone;
  activeGem=id;
  if(!selected.includes(id)) selected.push(id);
  e.dataTransfer.setData("text/gemstone",id);
  e.dataTransfer.effectAllowed="copy";
});
document.getElementById("bead-size-buttons").addEventListener("click",e=>{
  const btn=e.target.closest("[data-size]");
  if(!btn)return;
  beadSize=Number(btn.dataset.size);
  renderBracelet();
});
document.getElementById("wrist-size-buttons").addEventListener("click",e=>{
  const btn=e.target.closest("[data-wrist]");
  if(!btn)return;
  wristSize=Number(btn.dataset.wrist);
  renderBracelet();
});
document.getElementById("reset-design").addEventListener("click",()=>{
  selected=["rose"];activeGem="rose";beadSize=8;wristSize=16;
  beadAssignments=Array(20).fill("rose");
  document.getElementById("save-feedback").textContent="";
  renderBracelet();
});
document.getElementById("save-design").addEventListener("click",()=>{
  const feedback=document.getElementById("save-feedback");
  if(!selected.length){feedback.textContent=copy[lang].empty;return;}
  localStorage.setItem("mylife-custom-bracelet",JSON.stringify({
    stones:selected,beadAssignments,beadSize,wristSize,language:lang,savedAt:new Date().toISOString()
  }));
  feedback.textContent=copy[lang].saved;
});
setCustomLanguage(lang);
