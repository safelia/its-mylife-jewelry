
const translations = {
  th: {
    announcement:"✦ ส่งฟรีเมื่อช้อปครบ 1,500 บาท <span> | </span> Handmade with love",
    navHome:"หน้าแรก",navShop:"สินค้า",navCollections:"คอลเลกชัน",navStory:"เรื่องราวของเรา",navContact:"ติดต่อเรา",
    heroText:"เครื่องประดับที่บอกเล่าเรื่องราว<br>และความเป็นตัวคุณ",shopNow:"เลือกชมสินค้า",
    categoryTitle:"เลือกชิ้นที่ใช่",categoryEm:"ในแบบคุณ",categorySubtitle:"เติมประกายเล็ก ๆ ให้ทุกวันพิเศษขึ้น",
    catNecklace:"สร้อยคอ",catRings:"แหวน",catBracelets:"กำไล",catEarrings:"ต่างหู",
    bestSellerTitle:"สินค้าขายดี",searchPlaceholder:"ค้นหาสินค้า...",
    productRose:"กำไล Rose Quartz",productRuby:"สร้อยคอ Ruby Glow",productTourmaline:"แหวน Pink Tourmaline",productFloral:"ต่างหู Floral",
    addCart:"เพิ่มลงตะกร้า",demoNote:"* รูปและรายการสินค้าเป็นตัวอย่าง สามารถเปลี่ยนเป็นภาพและสินค้าจริงภายหลังได้",
    bannerText:"ทุกชิ้นมีเรื่องราว และเรื่องราวนั้นเป็นของคุณ",discover:"ค้นพบคอลเลกชัน",
    newsletterTitle:"เรื่องราวดี ๆ ส่งถึงคุณ",newsletterText:"ติดตามคอลเลกชันใหม่และข่าวสารจาก It's mylife",
    instagram:"ติดตาม Instagram ของเรา",footerText:"Handcrafted with love, made for you.",
    cartTitle:"ตะกร้าสินค้า",emptyCart:"ยังไม่มีสินค้าในตะกร้า",total:"ยอดรวม",checkout:"ดำเนินการสั่งซื้อ",
    checkoutAlert:"ระบบสั่งซื้อจะเชื่อมต่อในขั้นตอนถัดไป"
  },
  en: {
    announcement:"✦ FREE SHIPPING ON ORDERS OVER ฿1,500 <span> | </span> Handmade with love",
    navHome:"Home",navShop:"Shop",navCollections:"Collections",navStory:"Our story",navContact:"Contact",
    heroText:"Jewelry that tells your story<br>and celebrates who you are.",shopNow:"SHOP NOW",
    categoryTitle:"Find your favorite",categoryEm:"your way",categorySubtitle:"A little sparkle to make every day special.",
    catNecklace:"Necklaces",catRings:"Rings",catBracelets:"Bracelets",catEarrings:"Earrings",
    bestSellerTitle:"Best sellers",searchPlaceholder:"Search jewelry...",
    productRose:"Rose Quartz Bracelet",productRuby:"Ruby Glow Necklace",productTourmaline:"Pink Tourmaline Ring",productFloral:"Floral Earrings",
    addCart:"ADD TO BAG",demoNote:"* Product images and listings are samples and can be replaced with your actual products.",
    bannerText:"Every piece has a story. Make it yours.",discover:"DISCOVER THE COLLECTION",
    newsletterTitle:"A little something for your inbox",newsletterText:"Be the first to hear about new collections and news from It's mylife.",
    instagram:"Follow us on Instagram",footerText:"Handcrafted with love, made for you.",
    cartTitle:"Your bag",emptyCart:"Your bag is empty",total:"Subtotal",checkout:"Continue to checkout",
    checkoutAlert:"Online checkout will be connected in a future update."
  },
  zh: {
    announcement:"✦ 订单满 ฿1,500 即享免费配送 <span> | </span> Handmade with love",
    navHome:"首页",navShop:"商品",navCollections:"系列",navStory:"品牌故事",navContact:"联系我们",
    heroText:"让珠宝诉说你的故事<br>展现独一无二的你。",shopNow:"立即选购",
    categoryTitle:"找到你的心仪之选",categoryEm:"专属风格",categorySubtitle:"一点闪耀，让每一天都更加特别。",
    catNecklace:"项链",catRings:"戒指",catBracelets:"手链",catEarrings:"耳饰",
    bestSellerTitle:"热销商品",searchPlaceholder:"搜索商品...",
    productRose:"粉晶手链",productRuby:"红宝石光芒项链",productTourmaline:"粉碧玺戒指",productFloral:"花朵耳饰",
    addCart:"加入购物袋",demoNote:"* 商品图片与商品信息仅为示例，之后可替换为真实商品内容。",
    bannerText:"每一件珠宝都有故事，让它成为你的故事。",discover:"探索系列",
    newsletterTitle:"把美好送到你身边",newsletterText:"第一时间获取 It's mylife 的新品系列与品牌消息。",
    instagram:"关注我们的 Instagram",footerText:"用心手作，为你而造。",
    cartTitle:"购物袋",emptyCart:"购物袋还是空的",total:"合计",checkout:"前往结账",
    checkoutAlert:"线上结账功能将在后续版本中接入。"
  }
};

const productNames = {
  rose:{th:"กำไล Rose Quartz",en:"Rose Quartz Bracelet",zh:"粉晶手链"},
  ruby:{th:"สร้อยคอ Ruby Glow",en:"Ruby Glow Necklace",zh:"红宝石光芒项链"},
  tourmaline:{th:"แหวน Pink Tourmaline",en:"Pink Tourmaline Ring",zh:"粉碧玺戒指"},
  floral:{th:"ต่างหู Floral",en:"Floral Earrings",zh:"花朵耳饰"}
};
let currentLanguage = localStorage.getItem("mylife-language") || "th";
let cart = [];

function setLanguage(language) {
  currentLanguage = translations[language] ? language : "th";
  localStorage.setItem("mylife-language", currentLanguage);
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : currentLanguage;
  const picker = document.getElementById("language-select");
  if (picker) picker.value = currentLanguage;
  const t = translations[currentLanguage];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (t[key] !== undefined) el.placeholder = t[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const key = el.dataset.i18nAria;
    if (t[key] !== undefined) el.setAttribute("aria-label", t[key]);
  });
  renderCart();
}

function productName(id) {
  return productNames[id]?.[currentLanguage] || productNames[id]?.th || id;
}
function productIdFromName(name) {
  if (name.includes("Rose Quartz")) return "rose";
  if (name.includes("Ruby Glow")) return "ruby";
  if (name.includes("Pink Tourmaline")) return "tourmaline";
  if (name.includes("Floral")) return "floral";
  return ({ "กำไล Rose Quartz":"rose", "สร้อยคอ Ruby Glow":"ruby", "แหวน Pink Tourmaline":"tourmaline", "ต่างหู Floral":"floral" })[name] || "rose";
}
function addToCart(name, price) {
  const id = productIdFromName(name);
  const found = cart.find(x => x.id === id);
  if (found) found.qty++;
  else cart.push({id, price, qty:1});
  renderCart();
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("scrim").classList.add("show");
}
function renderCart() {
  const t = translations[currentLanguage];
  document.getElementById("cart-count").textContent = cart.reduce((n,x)=>n+x.qty,0);
  document.getElementById("cart-items").innerHTML = cart.length
    ? cart.map(x => `<div class="cart-item"><span>${productName(x.id)} × ${x.qty}</span><strong>฿${(x.price*x.qty).toLocaleString("en-US")}</strong></div>`).join("")
    : `<p class="empty-cart">${t.emptyCart}</p>`;
  document.getElementById("cart-total").textContent = "฿" + cart.reduce((n,x)=>n+x.price*x.qty,0).toLocaleString("en-US");
}
function toggleCart() {
  document.getElementById("cart-drawer").classList.toggle("open");
  document.getElementById("scrim").classList.toggle("show");
}
function filterProducts() {
  const q = document.getElementById("search").value.toLowerCase();
  document.querySelectorAll(".product-card").forEach(card => {
    card.style.display = card.dataset.name.toLowerCase().includes(q) ? "" : "none";
  });
}
document.querySelectorAll(".heart").forEach(button => button.addEventListener("click",()=>{
  button.textContent = button.textContent === "♡" ? "♥" : "♡";
  button.style.color = "#a94f68";
}));
document.querySelector(".checkout").addEventListener("click",()=>alert(translations[currentLanguage].checkoutAlert));
setLanguage(currentLanguage);
