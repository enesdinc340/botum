/* =========================================================
   W-Gym Club — site ayarları
   Telefon, WhatsApp, Instagram, çalışma saatleri ve üyelik
   paketlerini sadece bu CONFIG bölümünden düzenleyin.
   ========================================================= */
const CONFIG = {
  // Görünen telefon numarası, ör. "0 (532) 123 45 67". Boş bırakılırsa Yandex Haritalar sayfasına yönlendirilir.
  phone: "",
  // WhatsApp numarası: ülke koduyla, boşluksuz, ör. "905321234567"
  whatsapp: "",
  // Instagram profil adresi, ör. "https://instagram.com/wgymclub"
  instagram: "",
  // İşletmenin harita sayfası (telefon/saat boşsa yedek bağlantı olarak kullanılır)
  mapUrl: "https://yandex.com.tr/maps/org/w_gym_club/149166852537/",

  // ÇALIŞMA SAATLERİ — lütfen gerçek saatlerinizle güncelleyin
  hours: [
    { days: "Pazartesi – Cumartesi", time: "08:00 – 23:00" },
    { days: "Pazar", time: "10:00 – 20:00" },
  ],

  // ÜYELİK PAKETLERİ — price: null ise "Bilgi Alın" yazar. Fiyat yazmak için ör. price: "1.500", period: "/ ay"
  plans: [
    {
      name: "Aylık Üyelik",
      desc: "Esnek başlangıç için ideal.",
      price: null, period: "/ ay",
      features: ["Tüm alanlara sınırsız giriş", "Kardiyo ve ağırlık bölümü", "Başlangıç programı", "Soyunma odası ve duş"],
    },
    {
      name: "3 Aylık Üyelik",
      desc: "Sonuç görmek için en çok tercih edilen.",
      price: null, period: "/ 3 ay",
      featured: true, tag: "En Popüler",
      features: ["Aylık üyeliğin tüm avantajları", "Kişiye özel antrenman programı", "Aylık ölçüm ve gelişim takibi", "Avantajlı fiyat"],
    },
    {
      name: "Kişisel Antrenör",
      desc: "Birebir takip ile maksimum verim.",
      price: null, period: "/ paket",
      features: ["Birebir antrenman seansları", "Doğru form ve teknik eğitimi", "Beslenme önerileri", "Haftalık ilerleme değerlendirmesi"],
    },
  ],
};

/* ========================================================= */
(function () {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (str) => String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const digits = CONFIG.phone.replace(/\D/g, "");
  const telHref = digits ? "tel:+90" + digits.replace(/^0/, "").replace(/^90/, "") : CONFIG.mapUrl;
  const waNumber = CONFIG.whatsapp.replace(/\D/g, "");
  const waHref = (text) => waNumber
    ? "https://wa.me/" + waNumber + (text ? "?text=" + encodeURIComponent(text) : "")
    : (digits ? telHref : CONFIG.mapUrl);
  const isExternal = (href) => /^https?:/.test(href);

  // Telefon
  $$("[data-phone-text]").forEach((el) => { el.textContent = CONFIG.phone || "Harita sayfasında görüntüle"; });
  $$("[data-phone-link]").forEach((el) => {
    el.href = telHref;
    if (isExternal(telHref)) { el.target = "_blank"; el.rel = "noopener"; }
  });

  // WhatsApp
  const waDefault = waHref("Merhaba, W-Gym Club hakkında bilgi almak istiyorum.");
  $$("[data-whatsapp-link]").forEach((el) => {
    el.href = waDefault;
    if (isExternal(waDefault)) { el.target = "_blank"; el.rel = "noopener"; }
  });
  if (!waNumber && !digits) { const f = $(".wa-float"); if (f) f.hidden = true; }

  // Instagram
  $$("[data-instagram-link]").forEach((el) => {
    if (CONFIG.instagram) { el.href = CONFIG.instagram; el.target = "_blank"; el.rel = "noopener"; }
    else el.remove();
  });

  // Çalışma saatleri
  const hoursEl = $("#hours");
  if (hoursEl) {
    hoursEl.innerHTML = CONFIG.hours
      .map((h) => `<span class="hours-row"><span>${esc(h.days)}</span><b>${esc(h.time)}</b></span>`)
      .join("");
  }

  // Paketler
  const plansEl = $("#plans");
  if (plansEl) {
    plansEl.innerHTML = CONFIG.plans.map((p) => {
      const price = p.price
        ? `<div class="plan__price">₺${esc(p.price)}<small>${esc(p.period || "")}</small></div>`
        : `<div class="plan__price plan__price--ask">Bilgi Alın</div>`;
      const msg = `Merhaba, "${p.name}" paketi hakkında bilgi almak istiyorum.`;
      const href = waHref(msg);
      const ext = isExternal(href) ? ' target="_blank" rel="noopener"' : "";
      return `
        <article class="plan reveal${p.featured ? " plan--featured" : ""}">
          ${p.tag ? `<span class="plan__tag">${esc(p.tag)}</span>` : ""}
          <h3>${esc(p.name)}</h3>
          <p class="plan__desc">${esc(p.desc)}</p>
          ${price}
          <ul>${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
          <a class="btn ${p.featured ? "btn--primary" : "btn--ghost"} btn--block" href="${esc(href)}"${ext}>Bilgi Al</a>
        </article>`;
    }).join("");
  }

  // Yıl
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  // Nav: scroll + mobil menü
  const nav = $("#nav");
  const toggle = $("#navToggle");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 30);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Kaydırınca görünme animasyonu
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // VKİ hesaplayıcı
  const bmiForm = $("#bmiForm");
  if (bmiForm) {
    bmiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const h = parseFloat($("#height").value);
      const w = parseFloat(String($("#weight").value).replace(",", "."));
      const valueEl = $(".bmi__value", bmiForm);
      const labelEl = $(".bmi__label", bmiForm);
      const marker = $("#bmiMarker");
      if (!(h >= 100 && h <= 250) || !(w >= 30 && w <= 300)) {
        valueEl.textContent = "—";
        labelEl.textContent = "Lütfen geçerli boy (100–250 cm) ve kilo (30–300 kg) girin";
        marker.style.opacity = 0;
        return;
      }
      const bmi = w / Math.pow(h / 100, 2);
      let label, color;
      if (bmi < 18.5) { label = "Zayıf"; color = "#4fa3ff"; }
      else if (bmi < 25) { label = "Normal kilolu"; color = "#3ecf8e"; }
      else if (bmi < 30) { label = "Fazla kilolu"; color = "#ffb020"; }
      else { label = "Obez"; color = "#ff4d2e"; }
      valueEl.textContent = bmi.toFixed(1).replace(".", ",");
      valueEl.style.color = color;
      labelEl.textContent = label;
      // Çubuk ölçeği: 15 – 40 arası
      const pct = Math.min(100, Math.max(0, ((bmi - 15) / 25) * 100));
      marker.style.left = pct + "%";
      marker.style.opacity = 1;
    });
  }

  // İletişim formu → WhatsApp
  const form = $("#contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      $$(".field", form).forEach((f) => f.classList.remove("is-invalid"));
      let ok = true;
      if (name.length < 2) { form.name.closest(".field").classList.add("is-invalid"); ok = false; }
      if (phone.replace(/\D/g, "").length < 10) { form.phone.closest(".field").classList.add("is-invalid"); ok = false; }
      const note = $("#formNote");
      if (!ok) { note.textContent = "Lütfen adınızı ve geçerli bir telefon numarası girin."; return; }
      const text =
        `Merhaba W-Gym Club,\n` +
        `Ad Soyad: ${name}\nTelefon: ${phone}\nHedef: ${form.goal.value}` +
        (form.message.value.trim() ? `\nMesaj: ${form.message.value.trim()}` : "");
      if (waNumber) {
        window.open(waHref(text), "_blank", "noopener");
        note.textContent = "WhatsApp açılıyor… Mesajı göndermeyi unutmayın.";
        form.reset();
      } else {
        note.textContent = "Online form şu an aktif değil, lütfen bizi arayın veya salonumuza uğrayın.";
      }
    });
  }
})();
