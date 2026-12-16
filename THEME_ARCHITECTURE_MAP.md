# Gấu Bông Q7 (`gaubongquan7.com`) — Master Website & Theme Architecture Map

> **Purpose:** Blueprint of every page, required DOM ID, JavaScript hook, CSS layer, external data integration, and visual-styling rule across the entire `gaubongq7` site.
> **When generating a new theme** (e.g., Tết Nguyên Đán, Valentine 14/2, 8/3, Trung Thu, Halloween, Noel, Sakura), follow this contract so the new theme fits **all 6 pages immediately on the first pass** with zero missing features, broken contrast, or misaligned elements.

---

## 0. Golden Rules (Why Past Theme Changes Broke & How to Prevent It)

1. **NEVER overwrite HTML files from an older backup or template snapshot.**
   - When Costa Plum Noel was deployed on Dec 3, it overwrote `index.html` and `store-settings.html` from `v2026.11.30-02`, wiping out Dec 2–3 features (Sort/Filter, Big Size >= 90cm, Multi-Category checkboxes, modal thumb active ring, Pre-Order admin controls, `gbq7-ver` auto-refresh).
   - **Rule:** Always build themes cleanly on top of the latest `origin/main` code (preferably via CSS Variables / `<style>` theme overrides + targeted asset swaps), **preserving every DOM ID and JS function below**.
2. **Every theme update MUST cover ALL 6 HTML pages** (not just `index.html`).
   - Note: As of `2026-12-15`, `index.html`, `store-settings.html`, `blog.html`, `sakura-settings.html`, and `huong-dan-mua-va-tim-duong.html` use **Costa Plum Noel**, while `analytics.html` still has the older light **Sakura** styling. A complete theme pack should update all 6.
3. **Never touch dynamic JS HTML contrast without updating template strings.**
   - `index.html` (`createInStockCard`, `renderProducts`, `openModal`) and `store-settings.html` (`renderList`, `renderGalleryThumbnails`, `renderGhAuthBar`, `setSyncBadge`) generate Tailwind HTML strings inside `<script>`. If you change card/modal background from light to dark (or vice versa), you MUST update those JS template strings AND any live theme-toggle overrides (`body.theme-sakura`, etc.).
4. **Always keep Incognito CORS & Mobile Overflow guards intact.**
   - Never add `Cache-Control` headers to Google Sheet `fetch()` requests (breaks Incognito CORS preflight).
   - Keep `overflow-hidden min-w-0` wrappers around horizontally scrollable pill/chip bars so mobile `< 390px` viewports never overflow horizontally.
5. **Always bump `meta[name="gbq7-ver"]` and `#siteVersionBadge`** (`vYYYY.MM.DD-NN`) on `index.html` and `store-settings.html` so returning tabs auto-reload cleanly behind Cloudflare.

---

## 1. Site Inventory (All Pages & Key Assets)

| File / Asset | Route / Role | Current Visual Theme | Auth Required | Auto-Refresh |
| :--- | :--- | :--- | :--- | :--- |
| `index.html` | Public storefront, live catalog, modal, 3D mascot, particle FX, maps, FAQ | Costa Plum Noel (default) + `.theme-sakura` live toggle | No | `gbq7-ver` (`v2026.12.04-03`) |
| `store-settings.html` | Admin store manager: Hero, Watermark, Product order/badges/stock/Pre-Order, multi-cat editor + GitHub image upload | Costa Plum Noel | Pass `080219` (`gbq7_admin_unlocked`) | `gbq7-ver` (`v2026.12.04-03`) |
| `blog.html` | SEO gift guide & Fanpage articles (`data-date`, `data-cat`, `data-featured`) | Costa Plum Noel via `body.theme-noel-blog` CSS layer | No | ETag/Last-Modified |
| `huong-dan-mua-va-tim-duong.html` | Interactive SVG 2-route map, 24/7 pickup guide, live Google Drive photo gallery | Costa Plum Noel (`bg-gradient-to-b from-[#32001e]...`) | No | ETag/Last-Modified |
| `sakura-settings.html` | 3D particle settings UI + 2-layer live canvas preview (`gbq7_sakura_settings`) | Costa Plum Noel CSS overrides over `.glass-card` | No | No |
| `analytics.html` | Real-time CounterAPI, GA4, Clarity & top-product dashboard (`Chart.js`) | **Still Light Sakura (`#fff5f8`)** | Pass `080219` (`gbq7_admin_unlocked`) | No |
| `vercel.json`, `CNAME`, `robots.txt`, `sitemap.xml` | Custom domain (`gaubongquan7.com`), SEO crawl & no-cache HTML header rules | Infrastructure | — | — |
| `models/*.glb`, `models/noel_test/*.glb` | 3D mascots: `penguin.glb`, `duck.glb`, `snowman_cute.glb`, `snowglobe.glb` | Mixed (Noel + base) | — | — |
| `images/noel/*`, `images/guide/*`, `images/custom/*`, `images/drive/*`, `images/fb/*` | Decorative PNGs, store guide photos, Web-Manager uploads, Drive/FB product photos | Theme PNGs live in `images/<theme>/` | — | — |

---

## 2. Z-Index Stacking Hierarchy (`index.html` — STRICT ORDER)

Breaking this order causes background pine trees/petals to cover clickable sort dropdowns, product cards, or floating buttons.

| `z-index` | Element / Layer | Purpose | Pointer Events |
| :--- | :--- | :--- | :--- |
| `z-2` (`z-[2]`) | `#sakuraTreeWrap` | Fixed full-screen corner garlands / seasonal trees | `none` |
| `z-5` | `#sakuraBackCanvas` | Far-plane 3D falling petals / snowflakes (`CoC` blur) | `none` |
| `z-10` | `#heroBanner`, `<main>`, `<footer>` | Primary page content blocks | `auto` |
| `z-15` | `#sakuraMidCanvas` | Mid-plane falling particles (in front of Hero bg, behind Cards) | `none` |
| `z-20` | `#heroSnowCanvas` (inside Hero), Tabs & Search `<section>`, `#sortFilterBar`, `.card-popout-sakura`, `#cua-hang-thuc-te` | Interactive toolbar, sort dropdown & product cards | `auto` (except Hero canvas `none`) |
| `z-25` | `.card-popout-sakura:hover` | Elevated hovered product card | `auto` |
| `z-35` | `#sakuraFrontCanvas` | Near-plane bokeh particles (in front of cards, behind Header/Modals) | `none` |
| `z-38` | `.tree-shake-hotspot` (`#treeHotspotsContainer` children) | Clickable seasonal ornaments/flowers that shake tree & burst particles | `auto` |
| `z-40` | `<header>`, Floating Action Buttons (`#backToTopBtn`, Call, Messenger, Zalo) | Sticky nav & persistent CTAs | `auto` |
| `z-50` | `#productModal`, `#photoPreviewModal` | Full-screen overlays & modals | `auto` |
| `z-100` (`z-[100]`) | `#scrollProgress`, Admin lock `#adminLockOverlay` (on admin pages) | Top progress bar / Admin auth lock | `none` / `auto` |
| `z-[9999]` | `.animate-float-heart` | Click heart/sparkle bursts (`triggerCuteBurst`) | `none` |
| `z-[99998]` | `#sakuraPartingIntro` | Initial fairy-lights / curtain loader reveal overlay | `auto` → hidden |
| `z-[99999]` | `#cursorPenguin` (`#mascot3dCanvas`) | 3D GLB mouse-companion mascot (hidden on touch/coarse pointers) | `none` |

---

## 3. Contract per Page (Required DOM IDs, JS Hooks & Business Logic)

### 3.1 `index.html` (Main Storefront)

#### A. Fixed Overlays, Intro & Header Controls
* **Seasonal Frame & Particles:** `#sakuraTreeWrap`, `#sakuraTreeSvg`, `#treeHotspotsContainer`, `#sakuraBackCanvas`, `#sakuraMidCanvas`, `#sakuraFrontCanvas`.
* **Intro Curtain:** `#sakuraPartingIntro`, `#sakuraPartingCanvas`, `#introLoaderBox`, `#introLoadStatus`, `#introLoadBar`, `#introLoadPct` — driven by `window.setIntroProgress(pct, msg)` & `window.triggerFairyLightsReveal()` (fallback auto-dismiss `3200ms`).
* **3D Mascot (`THREE.GLTFLoader` + `DRACOLoader`):** `#cursorPenguin`, `#penguinInner`, `#penguinSweat`, `#penguinBreath`, `#mascot3dCanvas`, `#mascotToggleBtn`, `#mascotToggleIcon`.
  * Functions: `toggleMascotModel()`, `initPenguinMascot()`, `window.updateMascotThemeHat(showSantaHat)` (draws 3D hat mesh in JS — update per theme or toggleable!), `window.onHotspotManualClick(hx, hy)`.
  * Models: `MASCOT_ORDER = ['penguin', 'snowman', 'snowglobe', 'duck']` saved in `localStorage['gbq7_mascot']`.
* **Header Quick Cluster:**
  * Store settings link (`href="store-settings.html"`)
  * `#mascotToggleBtn` → `toggleMascotModel()`
  * `#visitorStatsBtn` + `#visitorStatsNum` (`href="analytics.html"`)
  * `#themeSwitchBtn` (`#themeSwitchIcon`, `#themeSwitchLabel`) → `toggleSiteTheme()` (`localStorage['gbq7_theme']`: `'noel'` | `'sakura'` or new primary theme slug)
  * `#toggleSakuraBtn` (`href="sakura-settings.html"`)

#### B. Hero Banner (`#heroBanner`)
* **Canvases:** `#heroMeshCanvas` (`initHeroMesh()`), `#heroSnowCanvas` (`initHeroSnow()` — seasonal particles inside Hero card).
* **Dynamic Gas-Synced Text Slots:** `#heroTitleLine1`, `#heroTitleLine2`, `#heroDescText` (populated by `renderProximityWords()` + `loadCatalogData()` from Apps Script `storeCfg.hero`, overwriting static placeholder text cleanly).
  * **Theme Rule:** `#heroTitleLine1` and `#heroTitleLine2` contain `.prox-char` spans generated dynamically by `renderProximityWords(el, text, extraClass)`. Notice `SVG` stroke-dash (`noel-svg-text`, `#noelBulbRadial`, `#noelHaloGrad`, `#noelGradText`) is decorative inside Hero, while `#heroTitleLine1`/`2` MUST keep their IDs!

#### C. Catalog Controls, Category Filter, Quick Filter & Price Sort
* **View Switcher & Search:**
  * `#tabModels` (`switchView('models')`), `#modelCount`
  * `#tabAllPhotos` (`switchView('photos')`), `#allPhotosLabelDesktop`, `#allPhotosLabelMobile`
  * `#searchInput` (`oninput="handleSearch()"`), `#clearSearch` (`onclick="clearSearchInput()"`)
* **Category Filter Bar (`#categoryChipsBar`):**
  * `.filter-chip` buttons calling `filterCategory(cat, this)` where `cat` ∈ `all`, `bobova`, `om-ngu`, `sanrio`, `jellycat`, `thu-cung`, **`pre-order` (`#chipPreOrder`, `#preOrderChipCount`)**, **`big-size` (`#chipBigSize`, `#bigSizeChipCount`)**.
  * **Active class:** `.chip-active`! Any theme CSS MUST define clear high-contrast styles for both `.chip-active` and `.filter-chip:not(.chip-active)` AND any `body.theme-*` toggle override!
* **Quick Status/Size Filter & Sort Bar (`#sortFilterBar` — visible in `'models'` view, hidden in `'photos'` view):**
  * `#quickFilterPills`: `.qfilter-chip` buttons with `data-qfilter="all|ready|preorder|bigsize"` calling `setQuickFilter(mode, this)`:
    * `ready` → `#qfReadyCount`
    * `preorder` → `#qfPreOrderCount`
    * `bigsize` → `#qfBigSizeCount`
  * **Active/Inactive hook:** JS sets inline/utility classes in `updateQuickFilterUI(mode)` and uses `.qfilter-inactive` for unselected pills — remember to update `updateQuickFilterUI()` + `.qfilter-inactive` whenever changing theme palette!
  * `#sortSelect` (`onchange="setSortOrder(this.value)"`): options `default`, `price-desc`, `price-asc`.

#### D. Product Grids & Sections (`<main>`)
* `#productGrid` (`.bento-grid-container`) + `#productLoadSentinel` (`#loadMoreProductsBtn` `appendNextProductBatch()`, `PRODUCT_BATCH_SIZE = 12`, `#remainingProductsCount`).
* `#photosGrid` + `#photosLoadSentinel` (`#loadMorePhotosBtn` `appendNextPhotosBatch()`, `PHOTOS_BATCH_SIZE = 25`, `#remainingPhotosCount`).
* `#preOrderSection` (`#preOrderCount`, `#preOrderGrid`) — auto-populated with `p.isPreOrder && !p.isOutOfStock` (hidden in `isDirectGridMode` or empty).
* `#bigSizeSection` (`#bigSizeCount`, `#bigSizeGrid`) — auto-populated with `!p.isOutOfStock && isProductBigSize(p)` where `isProductBigSize()` matches category `big-size`/`bigsize`, badge `big size`, **or parsed max dimension `>= 90`cm (`1m`, `90cm`, `1m2`, `120cm`, etc.)** via `getProductSizeMaxCm()`.
* `#outOfStockSection` (`#outOfStockCount`, `#outOfStockGrid`) — `p.isOutOfStock && !p.isPreOrder`.
* `#emptyState` (`resetFilters()`).
* `#aboutShopSection` + `#cua-hang-thuc-te` (animated SVG route map `#homeMotoPath`, `#homeCarPath` with `.route-dash-anim`, `.pin-pulse`, `#auroraCanvas`).
* `<footer>` + `#siteVersionBadge`.

#### E. Modals & Floating Action Buttons
* **Product Modal (`#productModal`):**
  * `#modalMainImg`, `#modalGallery`, `#modalBadge`, `#modalCategory`, `#modalTitle`, `#modalDesc`, `#modalDynamicPrice`, `#modalSizeSection`, `#modalStockStatus`, `#modalSizeChips`, `#modalZaloBtn`.
  * **CRITICAL Thumbnail Rule:** Thumbnails inside `#modalGallery` MUST be `<button type="button">` wrapping `<img data-no-wm="1" draggable="false" class="pointer-events-none select-none">` so the watermark anti-save handler (`img.gb-wm-img { pointer-events: none }`) never blocks clicks! Clicked button gets `aria-current="true"` + visible active border/ring + `scrollIntoView()`.
* **Full Photo Preview Modal (`#photoPreviewModal`):** `#previewImgSrc`, `#previewZaloBtn`, `closePhotoPreview()`.
* **Floating Action Buttons (`z-40` bottom-right stack):**
  * `#backToTopBtn` (shown when `window.scrollY > 240`)
  * Phone Call (`tel:0333870846`)
  * Messenger Chat (`https://m.me/gaubongq7`, tracked `gaubongq7-click-messenger-fab`)
  * Zalo Chat (`https://zalo.me/0333870846`)

---

### 3.2 `store-settings.html` (Admin Store Manager)

* **Head / Versioning:** Keep `<meta http-equiv="Cache-Control|Pragma|Expires">` and `<meta name="gbq7-ver" content="vYYYY.MM.DD-NN">` + `initManagerAutoRefresh()` (pauses reload while `#editorModal` is open!).
* **Admin Lock Overlay:** `#adminLockOverlay`, `#adminPassInput`, `#adminPassErr` (password `'080219'`, `localStorage['gbq7_admin_unlocked']`).
* **Header Actions:**
  * `#saveStatus` (`setSyncBadge()`), `#headerGhBtn` (`promptGhPat()`, `renderGhAuthBar()` using `localStorage['gbq7_gh_pat']`), `+ Thêm Mẫu Mới` (`openProductEditor()`), **`📦 + Thêm Pre-Order` (`openProductEditor(null, true)`)**, `resetAllOverrides()`, `lockAdmin()`.
* **Hero & Watermark Editors:**
  * Hero: `#heroTitle1Input`, `#heroTitle2Input`, `#heroDescInput`, `applyHeroPreset('default'|'noel'|'valentine'|'women')`, `saveHeroFromInputs()`.
  * Watermark: `#wmEnabledInput`, `#wmShowLogoInput`, `#wmText1Input`, `#wmText2Input`, `#wmSizeInput` (`#wmSizeVal`), `#wmOpacityInput` (`#wmOpacityVal`), `#wmPosXInput` (`#wmPosXVal`), `#wmPosYInput` (`#wmPosYVal`), `#wmPreviewPortrait`/`#wmPreviewBoxP`, `#wmPreviewLandscape`/`#wmPreviewBoxL`, `setWmPresetPos()`, `saveWatermarkFromInputs()`.
* **Filter Bar & Sortable Product List:**
  * `#filterInput`, `#totalBadge`.
  * `#statusFilterBar` (`setListFilter(mode, this)`): buttons for `all`, `in` (`#cntIn`), `preorder` (`#cntPre`), `bigsize` (`#cntBig`), `out` (`#cntOut`).
  * `#productSettingsList` (`Sortable.create` enabled when search is empty and filter mode is `'all'`).
  * Row controls per item: Drag handle `⋮⋮`, Rank `.rank-num`, `✏️ Sửa` (`openProductEditor(id)`), **`📦 Pre-Order` (`togglePreOrderStatus(id)`)**, **`🟢 Còn Hàng / 🔴 Hết Hàng` (`toggleStockStatus(id)`)**, `🔥 Best Seller` / `✨ New` / `💖 Hot Trend` (`setBadge`), `⏫` / `↑` / `↓` (`moveToTop`, `moveItem`).
  * **Contrast Rule:** `.glass-card` hosts all sections & product rows; never mix `text-slate-900` inside a dark `.glass-card` background!
* **Product Editor Modal (`#editorModal`):**
  * `#editorTitle`, `#edId`, **`#edCatCount`**, **`#editCatsGrid` with `.ed-cat-cb` checkboxes** (7 options: `bobova`, `om-ngu`, `sanrio`, `jellycat`, `thu-cung`, `big-size`, `pre-order` — comma-joined on save via `getSelectedCategories()`), `#edName`, `#edBadge`, `#edShowPrice`.
  * Sizes 1–3: `#edS1Name`/`Price`/`Ton` .. `#edS3Name`/`Price`/`Ton`.
  * Images (with client-side `heic2any` + canvas resize 1000px + GitHub Contents API upload to `images/custom/`): `#ghAuthBar`, `#edCoverPreview`, `#edCoverEmpty`, `#coverUploadStatus`, `#edCover`, `#galleryCount`, `#edGalleryGrid`, `#edGallery`, `#edDesc`, `#edDeleteBtn`.

---

### 3.3 `blog.html`
* **Structure & Hooks:**
  * `#blogCountAll`, `#blogSortSelect` (`onchange="sortAndFilterBlogPosts()"`), `#blogFeedList`.
  * Articles `.blog-item` with `data-date="YYYY-MM-DD"`, `data-cat="news|guide|..."`, `data-featured="1|0"`.
  * Category filter buttons calling `setBlogFilter(cat, this)`.
  * `#seo-keywords-footer`.
  * `triggerSakuraJumpGlow()` highlights anchor target on hash jump (`sakura-jump-glow` class).
* **Theme Mechanism:** Uses a single body skin class (`body.theme-noel-blog`) that overrides card/text/button colors cleanly while keeping structural article HTML semantic. Future themes can either follow that same `body.theme-<name>-blog` override pattern or CSS variables.

### 3.4 `huong-dan-mua-va-tim-duong.html`
* **Structure & Hooks:**
  * Animated 2-route SVG map: `#motoRoutePath`, `#carRoutePath` (`.route-dash-anim`, `.pin-pulse`).
  * Live Google Drive store photos section `#anh-that-tai-tiem`: `#driveGalleryBadge`, `#liveDriveGalleryGrid` fetched from `GBQ7_SYNC_URL?action=drive_photos&folder=1P8JiYfIvhyy1xd12PBYEWfPw5tN1euRu`.
  * Lightbox modal: `#guidePhotoModal`, `#guidePhotoModalImg`, `openGuidePhoto(src, alt)`.
  * `#seo-keywords-footer`.
* **Theme Rule:** Currently uses inline dark plum Tailwind classes (`from-[#32001e]...`). Remember to theme header, hero, cards, FAQ/notes, Drive gallery figures, and footer together cleanly.

### 3.5 `sakura-settings.html`
* **Structure & Hooks:**
  * Read/write `localStorage['gbq7_sakura_settings']` (keys: `enabled`, `dofEnabled`, `count`, `minSize`, `maxSize`, `speedMultiplier`, `backRatio`, `windStrength`, `treeHotspotCount`, `treeBurstSpread`).
  * Controls: `#optEnabled`, `#optDof`, `#optCount`/`#valCount`, `#optMinSize`/`#valMinSize`, `#optMaxSize`/`#valMaxSize`, `#optSpeed`/`#valSpeed`, `#optBackRatio`/`#valBackRatio`, `#optWind`/`#valWind`, `#optHotspots`/`#valHotspots`, `#optSpread`/`#valSpread`, `#saveToast`.
  * 2-Layer Preview Canvas: `#previewStage` (`#prevBackCanvas` `z-[5]`, center preview card `z-[15]`, `#prevFrontCanvas` `z-[25]`).
* **Theme Rule:** Note that `rebuildPreviewPetals()` draws particle sprites; `.glass-card` CSS overrides handle dark mode text colors.

### 3.6 `analytics.html`
* **Structure & Hooks:**
  * Admin Lock: `#adminLockOverlay`, `#adminPassInput`, `#adminPassErr`, `ADMIN_AUTH_KEY = 'gbq7_admin_unlocked'`, pass `'080219'`.
  * KPIs & Charts: `#liveSyncBadge`, `#kpiPageviews`, `#kpiTotalActions`, `#kpiActionBreakdown`, `#kpiConvRate`, `#kpiMobileRatio`, `#kpiDeviceDetail`, `#sourceChart`, `#actionChart`, `#hourChart` (`Chart.js` instances — remember chart text/grid tick colors must also match dark vs light theme!), `#productCountBadge`, `#topProductsBody`, `#clarityStatusBadge`, `#ga4StatusBadge`.
* **Current Gap:** Still uses Sakura light theme (`#fff5f8`, `bg-white`, `text-slate-900`). Any full-site theme generator should include `analytics.html` so it matches the other 5 pages.

---

## 4. External Data & Integration Contract (Invariant)

| Integration | Constant / Endpoint / Key | Rules |
| :--- | :--- | :--- |
| **Google Sheet (Catalog)** | `GOOGLE_SHEET_ID = "10ylwZCFYsBWnx4dp5lZ8s8HWyba2RNnyhicAs-0AjFw"` | Primary: `gviz/tq?tqx=out:csv&headers=0`, fallback `export?format=csv`, JSONP `tqx=responseHandler:...`, static `products.json`. **NEVER send `Cache-Control` request header** (causes Incognito CORS failure). |
| **Google Apps Script (Config & Write)** | `GBQ7_SYNC_URL = "https://script.google.com/macros/s/AKfycbzFSYTMoSm8MG861nAFVol2Z9JX1Pg3QM4lAkwtkS5B7PckQHJ-qTRso7xUtEzNNz9mgQ/exec"` | GET config (`order`, `badges`, `stockOverrides`, `hero`, `watermark`) + `?action=drive_photos&folder=1P8JiYfIvhyy1xd12PBYEWfPw5tN1euRu`; POST (`Content-Type: text/plain;charset=utf-8`) for config updates & `upsert_product`/`delete_product`. |
| **GitHub Repo (Image Upload & Hosting)** | `https://api.github.com/repos/lanhoang0802-boop/gaubongq7/contents/images/custom/...` | Token stored in `localStorage['gbq7_gh_pat']`. Client compresses max `1000px` JPG + auto-converts `.heic/.heif` via `heic2any`. |
| **Watermark & Anti-Save** | `initGaubongWatermarkProtection()` + `setGaubongWatermarkConfig()` | Marks protected parents `.gb-wm-protected`, frames `.gb-wm-frame` (`z-index: 6`), blocks `contextmenu`/`dragstart`, scales dynamically by `Math.min(w, h)`. Skips `#modalGallery` or `[data-no-wm="1"]`. |
| **Analytics & Counters** | CounterAPI `https://countapi.mileshilliard.com/api/v1/{get,hit}/gaubongq7-*`, GA4 `G-TX0DMCYJCY`, Clarity `zkita9udlg` | `gaubongq7-pageviews`, `gaubongq7-src-*`, `gaubongq7-dev-*`, `gaubongq7-hr-*`, `gaubongq7-prod-*`, `gaubongq7-click-{zalo-modal,zalo-quick,call,maps,messenger-fab,modal-open}`. |
| **Shop Contact & SEO** | Phone/Zalo: `0333870846` (`0333.870.846`), Messenger: `m.me/gaubongq7`, Fanpage: `facebook.com/gaubongq7`, Address: `90 Đường 77, P. Tân Quy, Quận 7, TP.HCM`, Coords: `10.7413342,106.7056507` | Preserve Schema.org JSON-LD (`LocalBusiness`, `FAQPage`, `Blog`) and verification meta tags (`01lKFnHp2Cey67j5ZzvbErDuF3lSRScurPTPIeE-YrI`, `ouZ1uCL_uGIacJxkBudtgJFf8axVNUHm5fRE3Xp8hiQ`). |

---

## 5. Recommended Theme Design Pattern (For Instant Plug-and-Play Themes)

When creating a new theme next time, **only change the Theme Layer** instead of rewriting page structure:

1. **Theme Palette Tokens (CSS Custom Properties + Tailwind M3 Config):**
   * Define one coherent palette across:
     * Page background (`--bg-page-start`, `--bg-page-end`)
     * Elevated card & section surface (`--bg-card`, `--bg-card-alt`, `--border-card`)
     * Modal & drawer surface (`--bg-modal`, `--bg-input`, `--border-input`)
     * Typography (`--text-heading`, `--text-body`, `--text-muted`) — **must enforce >= 4.5:1 contrast** on both normal cards AND form modals (`<label>`, `<input>`, `<select>`, `#productSettingsList`, `#editorModal`).
     * Primary CTA / Active chip / Highlight ring (`--accent-primary`, `--on-accent-primary`, `--accent-secondary` for Pre-Order & Big Size).
2. **Optional Dual-Theme Toggle (`applySiteTheme` in `index.html`):**
   * If keeping a live toggle button (`#themeSwitchBtn`), check **every newly added interactive bar and section** (`.filter-chip`, `.chip-active`, `.qfilter-chip`, `.qfilter-inactive`, `#sortSelect`, `#preOrderSection`, `#bigSizeSection`, `#outOfStockSection`, `#productModal`, `.card-popout-sakura`) under BOTH default mode and toggled `body.theme-*` mode!
3. **Seasonal Decorations (`index.html`):**
   * Background images inside `#sakuraTreeSvg` (`images/<theme>/...`)
   * `#treeHotspotsContainer` SVG generator (`renderHotspotFlowerSvg()`)
   * 3-plane particle sprite drawing (`buildSakuraSprites()`) + Hero particle canvas (`initHeroSnow()`) + Hero mesh (`initHeroMesh()`)
   * Intro loader icon/gradient inside `#sakuraPartingIntro` + Favicon emoji/color across all 6 pages
   * 3D mascot accessory (`updateMascotThemeHat()`) & default `MASCOT_ORDER`
4. **Versioning:**
   * Bump `meta[name="gbq7-ver"]` and `#siteVersionBadge` in `index.html` and `store-settings.html`.

---

## 6. Post-Theme Verification Checklist (Run Before Every `git push`)

1. **No Missing IDs or Functions:** Verify all DOM IDs and JS functions listed in Section 3 still exist across all 6 pages.
2. **`index.html` Functional Pass (Desktop + 390px Mobile):**
   * Catalog loads from live Sheet with 0 console errors and 0 horizontal overflow on mobile.
   * `#categoryChipsBar` (incl. `#chipPreOrder`, `#chipBigSize`), `#sortFilterBar` (`all`, `ready`, `preorder`, `bigsize`, `#sortSelect` desc/asc/default) filter & sort properly; tab switch (`Ảnh Gấu Bông`) hides `#sortFilterBar`, `#preOrderSection`, `#bigSizeSection`.
   * Product modal opens, clicking thumbnails switches `#modalMainImg` and highlights the selected thumbnail button (`aria-current="true"`).
   * If a theme switcher (`#themeSwitchBtn`) exists, toggle it and verify contrast on all bars, cards, sections, and modal.
3. **`store-settings.html` Functional Pass:**
   * Pass `080219` unlocks `#adminLockOverlay`; Banner, Watermark, Status Filter (`#statusFilterBar`), Pre-Order badge/toggle, Big Size badge, and Multi-Category `.ed-cat-cb` checkboxes inside `#editorModal` are all legible with proper contrast and 0 console errors.
4. **`blog.html`, `huong-dan-mua-va-tim-duong.html`, `sakura-settings.html`, `analytics.html` Pass:**
   * Visual theme parity, interactive map routes & Drive gallery load, particle preview renders, Chart.js axes/labels readable.
5. **Cloudflare Deploy:** After `git push origin main`, allow GitHub Pages ~30–60s (or Purge Cache on Cloudflare if `CF-Cache-Status: HIT` holds stale `gbq7-ver`).
