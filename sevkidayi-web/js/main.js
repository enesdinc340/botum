/* =========================================================================
   ŞEVKİ DAYI'NIN YERİ — site script
   ========================================================================= */

/* -------------------------------------------------------------------------
   İŞLETME AYARLARI — sadece bu bloğu düzenleyin.
   phone / whatsapp boş bırakılırsa "Ara" düğmeleri Google işletme
   profiline (oradan tek dokunuşla aranabilir) yönlenir.
   ------------------------------------------------------------------------- */
const SITE = {
  phone: "",            // örn. "+90 362 000 00 00"
  whatsapp: "",         // örn. "905320000000" (ülke koduyla, boşluksuz)
  instagram: "",        // örn. "https://instagram.com/sevkidayininyeri"
  facebook: "",
  googleProfile: "https://share.google/ZJw1wUAJvm65jYlZH",
  mapsQuery: "Şevki Dayı'nın Yeri Meşhur Çarşamba Köftecisi, Yeni Samsun Cd. No:19/C, Çarşamba, Samsun",
  timeZone: "Europe/Istanbul"
};

(() => {
  "use strict";
  document.documentElement.classList.remove("no-js");

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt = new Intl.NumberFormat("tr-TR");
  const price = (n) => `<span class="pv">${fmt.format(n)}<span class="cur">₺</span></span>`;
  const priceText = (n) => `${fmt.format(n)} ₺`;
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* yok say */ } }
  };

  /* ---------------- Contact links ---------------- */
  const q = encodeURIComponent(SITE.mapsQuery);
  const LINKS = {
    google: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
    apple: `https://maps.apple.com/?daddr=${q}`,
    yandex: `https://yandex.com.tr/harita/?mode=search&text=${q}`,
    embed: `https://maps.google.com/maps?q=${q}&z=16&output=embed`
  };

  $$("[data-directions]").forEach((a) => {
    if (a.target === "_blank") a.href = LINKS.google;
  });
  $$("[data-maps]").forEach((a) => { a.href = LINKS[a.dataset.maps]; });

  if (SITE.phone) {
    const tel = "tel:" + SITE.phone.replace(/[^\d+]/g, "");
    $$("[data-call]").forEach((a) => { a.href = tel; a.removeAttribute("target"); a.removeAttribute("rel"); });
    $$("[data-phone-label]").forEach((s) => { s.textContent = SITE.phone; });
  }

  const social = $("[data-social]");
  if (social) {
    const parts = [];
    if (SITE.instagram) parts.push(`<a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a>`);
    if (SITE.facebook) parts.push(`<a href="${SITE.facebook}" target="_blank" rel="noopener">Facebook</a>`);
    parts.push(`<a href="${SITE.googleProfile}" target="_blank" rel="noopener">Google</a>`);
    social.innerHTML = parts.join("");
  }

  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------------- "Şu an" mesajı (Türkiye saati) ---------------- */
  const nowEls = $$("[data-now]");
  const nowShort = $("[data-now-short]");
  function trTime() {
    const parts = new Intl.DateTimeFormat("tr-TR", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: SITE.timeZone }).formatToParts(new Date());
    const h = +parts.find((p) => p.type === "hour").value % 24;
    const m = parts.find((p) => p.type === "minute").value;
    return { h, label: `${String(h).padStart(2, "0")}:${m}` };
  }
  function moment(h) {
    if (h < 5) return "gece yarısı kelle paça vakti";
    if (h < 11) return "sıcak bir çorba ve kahvaltı vakti";
    if (h < 15) return "öğle köftesi vakti";
    if (h < 18) return "ikindi ateşi harlı";
    if (h < 22) return "akşam ızgarası vakti";
    return "gece köftesi vakti";
  }
  function tickNow() {
    const t = trTime();
    nowEls.forEach((el) => { el.innerHTML = `Çarşamba'da saat <b>${t.label}</b> — ${moment(t.h)}. Kapımız açık.`; });
    if (nowShort) nowShort.textContent = `Şu an Çarşamba'da saat ${t.label} ve açığız.`;
  }
  tickNow();
  setInterval(tickNow, 30000);

  /* ---------------- Nav ---------------- */
  const nav = $(".nav");
  const burger = $(".nav__burger");
  const drawer = $("#drawer");
  const actionbar = $(".actionbar");
  let lastY = window.scrollY;
  let ticking = false;

  function onScroll() {
    const y = window.scrollY;
    const heroH = window.innerHeight * 0.6;
    nav.classList.toggle("is-solid", y > 40);
    const goingDown = y > lastY + 4;
    const goingUp = y < lastY - 4;
    if (!drawer.hidden) { /* menü açıkken gizleme */ }
    else if (goingDown && y > heroH) { nav.classList.add("is-hidden"); document.body.classList.add("nav-hidden"); }
    else if (goingUp || y < heroH) { nav.classList.remove("is-hidden"); document.body.classList.remove("nav-hidden"); }
    lastY = y;
    ticking = false;
  }
  window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();

  function setDrawer(open) {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    drawer.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    nav.classList.toggle("is-solid", open || window.scrollY > 40);
    if (actionbar) actionbar.classList.toggle("is-hidden", open);
  }
  burger.addEventListener("click", () => setDrawer(drawer.hidden));
  drawer.addEventListener("click", (e) => { if (e.target.closest("a")) setDrawer(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !drawer.hidden) { setDrawer(false); burger.focus(); } });

  // aktif bölüm
  const navLinks = $$(".nav__links a");
  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["hikaye", "ocak", "olcu", "menu", "ziyaret"].forEach((id) => { const s = document.getElementById(id); if (s) sectionObs.observe(s); });

  /* ---------------- Reveal on scroll ---------------- */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add("is-in");
      revealObs.unobserve(en.target);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  // kardeş öğeler arasında küçük gecikme
  const groups = new Map();
  $$(".reveal").forEach((el) => {
    const p = el.parentElement;
    const i = groups.get(p) || 0;
    el.style.setProperty("--d", `${Math.min(i * 0.08, 0.4)}s`);
    groups.set(p, i + 1);
    revealObs.observe(el);
  });

  /* ---------------- Hero embers ---------------- */
  const canvas = $(".hero__embers");
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = 1, parts = [], running = true, raf = 0;
    const rand = (a, b) => a + Math.random() * (b - a);
    function spawn(initial) {
      return {
        x: rand(0, w),
        y: initial ? rand(h * 0.2, h) : h + rand(0, 40),
        r: rand(0.6, 2.4),
        vy: rand(0.25, 1.1),
        vx: rand(-0.25, 0.25),
        life: 0,
        max: rand(260, 620),
        hue: rand(18, 42),
        wob: rand(0, Math.PI * 2),
        ws: rand(0.008, 0.03)
      };
    }
    function resize() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width; h = rect.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(90, Math.max(28, w / 18)));
      parts = Array.from({ length: count }, () => spawn(true));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];
        p.life++;
        p.wob += p.ws;
        p.x += p.vx + Math.sin(p.wob) * 0.35;
        p.y -= p.vy;
        const t = p.life / p.max;
        const alpha = Math.max(0, Math.sin(Math.PI * Math.min(t, 1))) * (0.55 + 0.45 * Math.sin(p.life * 0.15 + p.wob));
        if (t >= 1 || p.y < -10) { parts[i] = spawn(false); continue; }
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
        g.addColorStop(0, `hsla(${p.hue}, 100%, 70%, ${alpha})`);
        g.addColorStop(0.4, `hsla(${p.hue - 8}, 100%, 55%, ${alpha * 0.45})`);
        g.addColorStop(1, `hsla(${p.hue - 15}, 100%, 45%, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";
      if (running) raf = requestAnimationFrame(frame);
    }
    const start = () => { if (!running) { running = true; raf = requestAnimationFrame(frame); } };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    resize();
    raf = requestAnimationFrame(frame);
    let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
    new IntersectionObserver(([en]) => (en.isIntersecting ? start() : stop())).observe(canvas);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  }

  /* ---------------- Menu ---------------- */
  const MENU = window.MENU || [];
  const body = $("[data-menu-body]");
  const chips = $("[data-menu-chips]");
  const search = $("[data-menu-search]");
  const empty = $("[data-menu-empty]");
  const bar = $(".menu__bar");
  const TR = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u" };
  const norm = (s) => s.toLocaleLowerCase("tr").replace(/[çğıöşüâîû]/g, (c) => TR[c])
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ITEMS = new Map(); // key -> {cat, name, price}

  function renderMenu() {
    chips.innerHTML = MENU.map((c) => `<a href="#menu-${c.id}" data-chip="${c.id}">${esc(c.short || c.title)}</a>`).join("");

    body.innerHTML = MENU.map((cat, ci) => {
      const groupsHtml = cat.groups.map((g, gi) => {
        const wide = g.cols && g.cols.length > 2 ? " mgroup--wide" : "";
        const head = g.title ? `<h4 class="mgroup__title">${esc(g.title)}</h4>` : "";
        const cols = g.cols ? `<div class="mgroup__cols" aria-hidden="true">${g.cols.map((c) => `<span>${esc(c)}</span>`).join("")}</div>` : "";
        const rows = g.items.map((it, ii) => {
          const star = it.star ? `<span class="mitem__star">Usta önerir</span>` : "";
          const search = norm(`${cat.title} ${g.title || ""} ${it.n}`);
          if (Array.isArray(it.p)) {
            const btns = it.p.map((pv, pi) => {
              const key = `${cat.id}|${gi}|${ii}|${pi}`;
              ITEMS.set(key, { cat: cat.short || cat.title, name: `${it.n} (${g.cols[pi]})`, price: pv });
              return `<button type="button" class="mprice" data-add="${key}" aria-label="${esc(it.n)}, ${esc(g.cols[pi])}: ${priceText(pv)} — sipariş notuna ekle"><small>${esc(g.cols[pi])}</small>${price(pv)}<span class="plus" aria-hidden="true">+</span></button>`;
            }).join("");
            return `<div class="mitem mitem--cols" data-search="${esc(search)}"><span class="mitem__name">${esc(it.n)}${star}</span><div class="mprices">${btns}</div></div>`;
          }
          const key = `${cat.id}|${gi}|${ii}|0`;
          ITEMS.set(key, { cat: cat.short || cat.title, name: it.n, price: it.p });
          return `<div class="mitem" data-search="${esc(search)}" data-key="${key}"><span class="mitem__name">${esc(it.n)}${star}</span><button type="button" class="mitem__add" data-add="${key}" aria-label="${esc(it.n)}: ${priceText(it.p)} — sipariş notuna ekle">${price(it.p)}<span class="plus" aria-hidden="true">+</span></button></div>`;
        }).join("");
        return `<div class="mgroup${wide}">${head}${cols}${rows}</div>`;
      }).join("");
      return `<section class="mcat" id="menu-${cat.id}" data-cat="${cat.id}" aria-labelledby="mt-${cat.id}">
        <header class="mcat__head">
          <span class="mcat__no">${String(ci + 1).padStart(2, "0")}</span>
          <div><h3 class="mcat__title" id="mt-${cat.id}">${esc(cat.title)}</h3>${cat.lead ? `<p class="mcat__lead">${esc(cat.lead)}</p>` : ""}</div>
        </header>
        <div class="mcat__groups">${groupsHtml}</div>
      </section>`;
    }).join("");
  }
  renderMenu();

  // arama
  function applySearch() {
    const v = norm(search.value.trim());
    let any = false;
    $$(".mcat", body).forEach((cat) => {
      let catAny = false;
      $$(".mgroup", cat).forEach((g) => {
        let gAny = false;
        $$(".mitem", g).forEach((it) => {
          const ok = !v || it.dataset.search.includes(v);
          it.hidden = !ok;
          if (ok) gAny = true;
        });
        g.hidden = !gAny;
        if (gAny) catAny = true;
      });
      cat.hidden = !catAny;
      if (catAny) any = true;
      const chip = chips.querySelector(`[data-chip="${cat.dataset.cat}"]`);
      if (chip) chip.style.display = catAny ? "" : "none";
    });
    empty.hidden = any;
  }
  let st;
  search.addEventListener("input", () => { clearTimeout(st); st = setTimeout(applySearch, 80); });
  $("[data-clear-search]").addEventListener("click", () => { search.value = ""; applySearch(); search.focus(); });

  // chip scroll + aktif kategori
  chips.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    const target = document.getElementById(a.getAttribute("href").slice(1));
    if (!target) return;
    const offset = (bar ? bar.offsetHeight : 0) + 12;
    const y = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
    history.replaceState(null, "", a.getAttribute("href"));
  });
  function setActiveChip(id) {
    $$("a", chips).forEach((a) => a.classList.toggle("is-active", a.dataset.chip === id));
    const act = chips.querySelector(".is-active");
    if (act) {
      const left = act.offsetLeft - chips.clientWidth / 2 + act.clientWidth / 2;
      chips.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }
  const catObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) setActiveChip(en.target.dataset.cat); });
  }, { rootMargin: "-30% 0px -60% 0px" });
  $$(".mcat", body).forEach((c) => catObs.observe(c));

  // sticky bar gölgesi
  if (bar) {
    const menuSec = document.getElementById("menu");
    const checkStuck = () => {
      const top = parseFloat(getComputedStyle(bar).top) || 0;
      const r = bar.getBoundingClientRect();
      const m = menuSec.getBoundingClientRect();
      bar.classList.toggle("is-stuck", r.top <= top + 1 && m.top < top && m.bottom > r.bottom + 40);
    };
    window.addEventListener("scroll", () => requestAnimationFrame(checkStuck), { passive: true });
    window.addEventListener("resize", checkStuck);
    checkStuck();
  }

  // Pilllar / dış linkler: menü kategorisine gidince offset
  $$('a[href^="#menu-"]').forEach((a) => {
    if (a.closest("[data-menu-chips]")) return;
    a.addEventListener("click", (e) => {
      const t = document.getElementById(a.getAttribute("href").slice(1));
      if (!t) return;
      e.preventDefault();
      const y = t.getBoundingClientRect().top + window.scrollY - ((bar ? bar.offsetHeight : 0) + 12);
      window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
    });
  });

  /* ---------------- Ekmek ölçüsü ---------------- */
  const SIZE_NAMES = { 1: "Çeyrek Ekmek", 2: "Yarım Ekmek", 3: "Yarım Çeyrek Ekmek", 4: "Bütün Ekmek" };
  const FRAC = { 1: "¼", 2: "½", 3: "¾", 4: "1" };
  const OLCU_CATS = [["kofte", "Köfte"], ["tavuk", "Tavuk"], ["ciger", "Ciğer"], ["kokorec", "Kokoreç"], ["sucuk", "Sucuk"], ["et", "Et"]];
  const loaf = $(".loaf");
  const olcuList = $("[data-olcu-prices]");
  function sandwichPrice(catId, size) {
    const cat = MENU.find((c) => c.id === catId);
    if (!cat) return null;
    const g = cat.groups.find((gr) => gr.title === "Ekmek Arası");
    if (!g) return null;
    const it = g.items.find((i) => i.n === SIZE_NAMES[size]);
    return it ? it.p : null;
  }
  function setSize(size) {
    if (!loaf) return;
    loaf.dataset.size = size;
    loaf.querySelector(".loaf__fill").style.setProperty("--fill", size / 4);
    loaf.querySelector("[data-frac]").textContent = FRAC[size];
    $$(".sizes button").forEach((b) => b.setAttribute("aria-checked", String(+b.dataset.size === size)));
    olcuList.innerHTML = OLCU_CATS.map(([id, label]) => {
      const p = sandwichPrice(id, size);
      return `<li class="pop"><span>${label}</span>${p ? `<strong>${price(p)}</strong>` : `<strong class="na">Bu ölçü yok</strong>`}</li>`;
    }).join("");
  }
  const sizeBtns = $$(".sizes button");
  sizeBtns.forEach((b, i) => {
    b.addEventListener("click", () => setSize(+b.dataset.size));
    b.addEventListener("keydown", (e) => {
      const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
      if (!dir) return;
      e.preventDefault();
      const n = sizeBtns[(i + dir + sizeBtns.length) % sizeBtns.length];
      n.focus(); setSize(+n.dataset.size);
    });
  });
  setSize(2);

  /* ---------------- Sipariş notu (tray) ---------------- */
  const fab = $("[data-tray-open]");
  const tray = $("#tray");
  const list = $("[data-tray-list]");
  const wa = $("[data-tray-whatsapp]");
  let cart = store.get("sdy-cart") || {};
  Object.keys(cart).forEach((k) => { if (!ITEMS.has(k)) delete cart[k]; });

  const totals = () => Object.entries(cart).reduce((acc, [k, q]) => {
    const it = ITEMS.get(k); acc.count += q; acc.sum += it.price * q; return acc;
  }, { count: 0, sum: 0 });

  function renderTray() {
    const { count, sum } = totals();
    $("[data-tray-count]").textContent = count;
    $("[data-tray-total]").innerHTML = price(sum);
    $("[data-tray-sum]").innerHTML = price(sum);
    fab.hidden = count === 0;
    const keys = Object.keys(cart);
    list.innerHTML = keys.length ? keys.map((k) => {
      const it = ITEMS.get(k);
      return `<li>
        <div><span class="t-cat">${esc(it.cat)}</span><span class="t-name">${esc(it.name)}</span></div>
        <span class="t-price">${price(it.price * cart[k])}</span>
        <div class="qty" role="group" aria-label="${esc(it.name)} adedi">
          <button type="button" data-dec="${k}" aria-label="Azalt">−</button><span>${cart[k]}</span><button type="button" data-inc="${k}" aria-label="Arttır">+</button>
        </div>
      </li>`;
    }).join("") : `<li class="tray__empty">Henüz bir şey eklemediniz.<br>Menüden bir ürüne dokunun.</li>`;

    $$(".mitem[data-key]", body).forEach((row) => row.classList.toggle("is-added", !!cart[row.dataset.key]));

    if (SITE.whatsapp && count) {
      const lines = keys.map((k) => { const it = ITEMS.get(k); return `• ${cart[k]} × ${it.cat} — ${it.name}`; });
      const msg = `Merhaba, Şevki Dayı'nın Yeri'nden sipariş vermek istiyorum:\n\n${lines.join("\n")}\n\nTahmini toplam: ${priceText(sum)}`;
      wa.href = `https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`;
      wa.hidden = false;
    } else {
      wa.hidden = true;
    }
    store.set("sdy-cart", cart);
  }

  body.addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const k = b.dataset.add;
    cart[k] = (cart[k] || 0) + 1;
    renderTray();
    b.classList.remove("flash"); void b.offsetWidth; b.classList.add("flash");
    fab.classList.remove("bump"); void fab.offsetWidth; fab.classList.add("bump");
  });
  list.addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]"); const dec = e.target.closest("[data-dec]");
    if (inc) cart[inc.dataset.inc]++;
    if (dec) { const k = dec.dataset.dec; cart[k]--; if (cart[k] <= 0) delete cart[k]; }
    if (inc || dec) renderTray();
  });
  let lastFocus = null;
  function openTray() {
    lastFocus = document.activeElement;
    tray.hidden = false; document.body.style.overflow = "hidden";
    $(".tray__x", tray).focus();
  }
  function closeTray() {
    tray.hidden = true; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  fab.addEventListener("click", openTray);
  $$("[data-tray-close]").forEach((b) => b.addEventListener("click", closeTray));
  $("[data-tray-clear]").addEventListener("click", () => { cart = {}; renderTray(); });
  document.addEventListener("keydown", (e) => {
    if (tray.hidden) return;
    if (e.key === "Escape") closeTray();
    if (e.key === "Tab") { // odak tuzağı
      const f = $$("button, a[href]:not([hidden])", $(".tray__panel")).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  renderTray();

  /* ---------------- Harita (tıklayınca yükle) ---------------- */
  const mapBtn = $("[data-map-load]");
  if (mapBtn) {
    mapBtn.addEventListener("click", () => {
      const f = document.createElement("iframe");
      f.src = LINKS.embed;
      f.title = "Şevki Dayı'nın Yeri harita konumu";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.allowFullscreen = true;
      mapBtn.replaceWith(f);
    }, { once: true });
  }
})();
