# It's mylife jewelry — Cart & Checkout update

Responsive static storefront for Render.

## Included in this version
- Persistent browser cart (`localStorage`): cart contents remain after refresh on the same browser/device.
- Increase/decrease quantities and remove products.
- Automatic subtotal, shipping fee, free-shipping threshold and grand total.
- Checkout form for recipient name, phone, address, postcode, shipping option and order note.
- Generates a copyable order summary with a reference number.
- Mobile-friendly cart and checkout layout.

## Shipping settings
Edit `app.js` near the top:
- `FREE_SHIPPING_THRESHOLD = 1500`
- `SHIPPING_RATES = { standard: 50, express: 80 }`

These are starter values and should be changed to the shop's actual carrier rates and policy before accepting real orders.

## Important limitations
This is still a **static front-end website**. Checkout currently prepares a copyable order summary in the customer's browser; it does not send orders to the shop, store orders in a central database, verify stock, accept payments, create carrier labels, or provide parcel tracking. A backend/order service and a payment provider or manual payment workflow must be connected before using it as a live online store.

## Deploy on Render
Connect the GitHub repository as a Static Site. Build command: blank. Publish directory: `.`. `render.yaml` is included.


## Category pages update
- Homepage category tiles now use the jewelry photos supplied by the owner.
- Each category opens `category.html?category=...` as a separate page.
- Category tabs allow switching between necklaces, rings, bracelets, bangles, and earrings.
- Desktop product grid uses five columns; responsive layouts reduce columns on smaller screens.
- Existing product names and prices are retained; empty categories are clearly marked as coming soon rather than inventing stock.
- Font families: Athiti (Thai), Bebas Neue (English), Ma Shan Zheng (Chinese).


## อัปเดตแก้ไขรูปภาพและสัดส่วนหน้าเว็บ
- ฝังรูปหมวดหมู่และรูปสินค้าหลักไว้ใน HTML โดยตรง เพื่อลดปัญหา path รูปไม่พบหลังอัปโหลด
- ปรับหัวข้อหมวดหมู่ให้เล็กลงและจัดระยะห่าง/สัดส่วนการ์ดใหม่
- ให้อัปโหลดไฟล์ทั้งหมดจาก ZIP นี้เข้า GitHub โดยรักษาไฟล์ index.html, category.html และ style.css ไว้ที่ระดับรากของ repository


## เพิ่มสินค้าในหน้าหมวดหมู่
- เพิ่มสินค้า 20 ชิ้นต่อหมวดหมู่ รวม 100 รายการใน 5 หมวดหมู่
- เพิ่มภาพสินค้าใหม่ 20 ภาพใน assets/products/catalog
- ปรับการ์ดสินค้าให้มุมโค้งมน ชื่อสินค้าอยู่บรรทัดเดียว และปุ่มเพิ่มลงตะกร้ากว้างเท่ากัน
- รูปสินค้าและปุ่มเพิ่มลงตะกร้าทำงานผ่าน localStorage ของเว็บ


## ตรวจทานและปรับปรุงรอบล่าสุด

- ใช้แถบเมนูและชุดฟอนต์เดียวกันทั้งหน้าแรก หน้าหมวดสินค้า และหน้าออกแบบกำไล
- เพิ่มเส้นขอบทองอ่อนและพื้นหลังงาช้าง/ชมพูแบบเรียบหรู โดยคุมความหนาเส้นและเงาไม่ให้รก
- เพิ่มรายการโปรดที่บันทึกในอุปกรณ์ (localStorage) ทั้งหน้าร้านและหน้าหมวดสินค้า
- เพิ่มจำนวนรายการโปรดและจำนวนสินค้าในรถเข็นบนแถบเมนู
- เพิ่มส่วนวิธีสั่งซื้อและคำถามที่พบบ่อย พร้อมแสดงเงื่อนไขค่าจัดส่งตามที่ตั้งไว้ในระบบ
- เพิ่มส่วนท้ายเว็บไซต์ในหน้าหมวดสินค้าและหน้าออกแบบกำไล
- แก้ยอดค่าจัดส่งในรถเข็นไม่ให้แสดงค่าจัดส่งเมื่อรถเข็นยังว่าง
- ตรวจสอบจำนวนรายการสินค้า: 20 ชิ้นต่อหมวดหมู่ รวม 100 รายการ และตรวจสอบไฟล์ภาพที่อ้างอิงจากแค็ตตาล็อก

## ข้อจำกัดระบบสั่งซื้อ

เว็บไซต์รุ่นนี้ยังเป็นหน้าร้านแบบ Static: ตะกร้าและรายการโปรดบันทึกในเบราว์เซอร์, แบบฟอร์มจัดส่งสร้างสรุปคำสั่งซื้อให้คัดลอกได้ แต่ยังไม่มีฐานข้อมูลคำสั่งซื้อ, ระบบสมาชิก, การชำระเงินออนไลน์, การแจ้งร้านค้าอัตโนมัติ หรือเชื่อมต่อผู้ให้บริการขนส่งจริง การเปิดใช้ระบบเหล่านี้ต้องเชื่อม Backend, ช่องทางชำระเงิน และบัญชีผู้ให้บริการที่ร้านเลือก


## Design refresh — 11 December 2026

The latest storefront refresh uses warm ivory, muted rose, rose berry, champagne gold and deep teal. Gold is used as a fine outline/accent; deep teal is used for contrast and structure; rose berry is used for key actions. All three pages share the same navigation layout, typography and responsive styling.

See `QA-REPORT.md` for the static review, interaction inventory and remaining production limitations.


### Hero image fix
The homepage now uses a locally stored jewelry still-life photograph in `assets/homepage-jewelry-banner.webp`. The CSS explicitly layers the image, overlay, and text so the hero photograph remains visible. The brighter rose/ivory/teal/gold palette is shared across the storefront pages.


## แก้ไขภาพแบนเนอร์หน้าแรก (V7)
ภาพแบนเนอร์หน้าแรกถูกฝังไว้ใน `index.html` โดยตรงแล้ว จึงไม่ต้องโหลดจากโฟลเดอร์ `assets` และไม่ควรเกิดไอคอนรูปเสียจากการอัปโหลดไฟล์ภาพแยกไม่ครบ
**สำคัญ:** ให้อัปโหลดและ Commit ไฟล์ทั้งหมดจาก ZIP นี้ลงใน root ของ GitHub repository เดิม โดยแทนที่ `index.html` เดิม แล้วรอ Render deploy ใหม่


## V8 — Luxe visual refinement
- ปรับโทนรวมให้เข้ากับภาพเครื่องประดับจริง: ivory, ruby wine, dusty rose และ champagne gold
- ตัดสีน้ำเงิน/ฟ้าและ gradient เก่าที่ขัดกับภาพออกจากส่วนหลัก
- ปรับพื้นหลัง ตัวอักษร ปุ่ม ขอบโค้งมน การ์ดสินค้า หมวดหมู่ แถบจุดเด่น ตะกร้า และ footer ให้เป็นระบบสีเดียวกัน
- คงภาพแบนเนอร์ที่ฝังไว้ใน `index.html` เพื่อไม่ให้รูปหายจากการอัปโหลด assets
- เพิ่ม cache-busting ให้ CSS โหลดเวอร์ชันใหม่


## V10 — Benefits strip and transitions
- Refined the three craftsmanship/benefit items into a balanced, compact panel with subtle gold dividers and matching typography.
- Added gentle hover, press, focus, and page-entry/page-exit transitions.
- Honors the device's reduced-motion accessibility preference.
- Added `transition.js`; keep it in the project root when uploading.


## V11 — Readable typography and counters
- Replaced the overly condensed English display font (Bebas Neue) with DM Sans across English text and headings.
- Increased the readability of the LANGUAGE label and selected language.
- Restyled wishlist and cart number badges with larger, bold, high-contrast numerals and consistent circular sizing.
- Rebalanced the three-item benefits strip with readable English labels and Thai descriptions on desktop and mobile.
