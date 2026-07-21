/* IMPORTEX — interactions (vanilla) */
(function () {
    "use strict";
    const D = window.IMPORTEX_DATA;
    const $ = (s, c = document) => c.querySelector(s);
    const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  
    /* ---------- WhatsApp links ---------- */
    const WA_PHONE = "573000000000"; // TODO: reemplazar por el número real
    const WA_MSG = encodeURIComponent("Hola IMPORTEX, quiero comprar un producto en promoción 🙌");
    const WA_URL = `https://wa.me/${WA_PHONE}?text=${WA_MSG}`;
    $$("[data-wa]").forEach((a) => {
      a.setAttribute("href", WA_URL);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener");
    });
  
    /* ---------- Render products ---------- */
    const grid = $("#product-grid");
    function productCard(p) {
      return `
        <article class="product" data-cat="${p.cat}">
          <div class="product-media">
            <span class="disc">${p.disc}</span>
            <span class="limited"><i data-lucide="flame"></i> Tiempo limitado</span>
            <image-slot id="prod-${p.id}" shape="rect" fit="cover" placeholder="Foto ${p.name}"></image-slot>
          </div>
          <div class="product-body">
            <span class="cat">${p.catLabel}</span>
            <h3 class="pname">${p.name}</h3>
            <div class="price"><span class="now">${p.now}</span><span class="was">${p.was}</span></div>
            <a href="#" class="btn btn-navy" data-wa-prod="${encodeURIComponent(p.name)}"><i data-lucide="shopping-bag"></i> Lo quiero</a>
          </div>
        </article>`;
    }
    if (grid) {
      grid.innerHTML = D.products.map(productCard).join("");
      // per-product whatsapp
      $$("[data-wa-prod]", grid).forEach((a) => {
        const name = decodeURIComponent(a.getAttribute("data-wa-prod"));
        const msg = encodeURIComponent(`Hola IMPORTEX, me interesa: ${name} 🛒`);
        a.setAttribute("href", `https://wa.me/${WA_PHONE}?text=${msg}`);
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener");
      });
    }
  
    /* ---------- Filters ---------- */
    $("#filters")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter");
      if (!btn) return;
      $$("#filters .filter").forEach((b) => b.classList.toggle("active", b === btn));
      const f = btn.dataset.filter;
      $$(".product", grid).forEach((card) => {
        const show = f === "all" || card.dataset.cat === f;
        card.style.display = show ? "" : "none";
      });
    });
  
    /* ---------- Benefits ---------- */
    const bg = $("#benefit-grid");
    if (bg) {
      bg.innerHTML = D.benefits
        .map(
          (b) => `
        <div class="benefit">
          <div class="b-ic"><i data-lucide="${b.ic}"></i></div>
          <h3>${b.t}</h3>
          <p>${b.d}</p>
        </div>`
        )
        .join("");
    }
  
    /* ---------- Testimonials ---------- */
    const tt = $("#testi-track");
    function stars(n) {
      return Array.from({ length: 5 }, (_, i) =>
        `<i data-lucide="star" style="${i < n ? "" : "opacity:.28"}"></i>`
      ).join("");
    }
    if (tt) {
      tt.innerHTML = D.testimonials
        .map(
          (t, i) => `
        <article class="testi-card">
          <div>
            <p class="tc-quote">“${t.quote}”</p>
            <div class="stars">${stars(t.rating)}</div>
            <div class="tc-name">${t.name}</div>
            <div class="tc-city">${t.city}</div>
          </div>
          <div class="tc-avatar"><image-slot id="testi-${i}" shape="rounded" radius="24" placeholder="Foto"></image-slot></div>
        </article>`
        )
        .join("");
    }
  
    /* ---------- FAQ ---------- */
    const fl = $("#faq-list");
    if (fl) {
      fl.innerHTML = D.faqs
        .map(
          (f) => `
        <div class="faq-item">
          <button class="faq-q"><span>${f.q}</span><span class="ic"><i data-lucide="plus"></i></span></button>
          <div class="faq-a"><div class="inner">${f.a}</div></div>
        </div>`
        )
        .join("");
      fl.addEventListener("click", (e) => {
        const q = e.target.closest(".faq-q");
        if (!q) return;
        const item = q.parentElement;
        const ans = item.querySelector(".faq-a");
        const isOpen = item.classList.contains("open");
        $$(".faq-item", fl).forEach((it) => {
          it.classList.remove("open");
          it.querySelector(".faq-a").style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("open");
          ans.style.maxHeight = ans.scrollHeight + "px";
        }
      });
    }
  
    /* ---------- Render lucide icons (after all injection) ---------- */
    function renderIcons() {
      if (window.lucide) window.lucide.createIcons();
    }
    renderIcons();
  
    /* ---------- Generic carousel ---------- */
    function makeCarousel(trackSel, prevSel, nextSel) {
      const track = $(trackSel);
      if (!track) return;
      let idx = 0;
      function maxIdx() {
        const card = track.children[0];
        if (!card) return 0;
        const cardW = card.getBoundingClientRect().width + 26; // gap
        const visible = Math.max(1, Math.round(track.parentElement.clientWidth / cardW));
        return Math.max(0, track.children.length - visible);
      }
      function go(n) {
        idx = Math.max(0, Math.min(n, maxIdx()));
        const card = track.children[0];
        const cardW = card.getBoundingClientRect().width + 26;
        track.style.transform = `translateX(${-idx * cardW}px)`;
      }
      $$(prevSel).forEach((b) => b.addEventListener("click", () => go(idx - 1)));
      $$(nextSel).forEach((b) => b.addEventListener("click", () => go(idx + 1)));
      window.addEventListener("resize", () => go(idx));
      return go;
    }
    makeCarousel("#how-track", '[data-how="prev"]', '[data-how="next"]');
    makeCarousel("#testi-track", '[data-testi="prev"]', '[data-testi="next"]');
  
    /* ---------- Marquee: duplicate for seamless loop ---------- */
    const mt = $("#marquee-track");
    if (mt) mt.innerHTML += mt.innerHTML;
  
    /* ---------- Header scroll ---------- */
    const header = $("#header");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  
    /* ---------- Mobile drawer ---------- */
    const drawer = $("#drawer");
    $("#burger")?.addEventListener("click", () => drawer.classList.add("open"));
    $$("[data-close-drawer]").forEach((el) =>
      el.addEventListener("click", () => drawer.classList.remove("open"))
    );
  
    /* ---------- Quote form ---------- */
    $("#quote-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const link = $("#quote-link").value.trim();
      $("#quote-form").style.display = "none";
      $("#quote-ok").classList.add("show");
      const msg = encodeURIComponent(`Hola IMPORTEX, quiero cotizar este producto: ${link}`);
      setTimeout(() => window.open(`https://wa.me/${WA_PHONE}?text=${msg}`, "_blank"), 600);
    });
  
    /* ---------- Reveal on scroll (scroll-based, IO-independent) ---------- */
    function revealInView() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      $$(".reveal:not(.in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) el.classList.add("in");
      });
    }
    window.addEventListener("scroll", revealInView, { passive: true });
    window.addEventListener("resize", revealInView);
    revealInView();
    // run a few frames in case layout/fonts shift after load
    requestAnimationFrame(revealInView);
    setTimeout(revealInView, 200);
    // hard safety: never leave content hidden, regardless of scroll/IO support
    setTimeout(() => $$(".reveal").forEach((el) => el.classList.add("in")), 1400);
  })();
  