(() => {
  const cfg = window.KAMALZONE || {};
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  // Fill social links and branded labels from the editable config.
  $$("[data-social]").forEach(a => {
    const key = a.dataset.social;
    if (cfg[key]) { a.href = cfg[key]; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  });
  $$("[data-brand]").forEach(el => el.textContent = cfg.brand || "Kamalzone");
  $$("[data-creator]").forEach(el => el.textContent = cfg.creator || "Kamalpreet Matharu");

  // Mobile navigation
  const toggle = $(".menu-toggle"), nav = $(".nav-links");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  $$(".nav-links a").forEach(a => a.addEventListener("click", () => nav?.classList.remove("open")));

  // Share: native share where supported, otherwise copy current URL.
  const share = $("#share-site");
  if (share) share.addEventListener("click", async () => {
    const data = { title: cfg.brand || "Kamalzone", text: "Explore my world. Follow my journey.", url: location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(location.href); share.textContent = "Link copied ✓"; }
    } catch (_) {}
  });

  // Animated counters (manual values only; no invented audience numbers).
  const counts = cfg.counts || {};
  $$("[data-count]").forEach(el => {
    const n = Number(counts[el.dataset.count] || 0);
    el.textContent = n.toLocaleString("en-IN");
  });

  // Video cards: paste a YouTube video ID (the part after v=) into config.js.
  const videoGrid = $("#video-grid");
  if (videoGrid) {
    videoGrid.innerHTML = (cfg.videos || []).slice(0,3).map(v => {
      const id = (v.id || "").trim();
      const embed = /^[A-Za-z0-9_-]{6,}$/.test(id);
      return `<article class="video-card">
        ${embed ? `<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="${escapeHTML(v.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>` :
        `<a class="video-placeholder" href="${cfg.youtube || '#'}" target="_blank" rel="noopener noreferrer"><span class="play">▶</span><span>Add a video ID in config.js</span></a>`}
        <div class="video-info"><h3>${escapeHTML(v.title || "YouTube video")}</h3><p>${escapeHTML(v.note || "Watch on YouTube")}</p></div>
      </article>`;
    }).join("");
  }

  // Gallery cards; add image paths such as assets/images/photo-1.jpg in config.js.
  const gallery = $("#gallery-grid");
  if (gallery) {
    gallery.innerHTML = (cfg.gallery || []).slice(0,6).map((g,i) => {
      const src = (g.image || "").trim();
      return `<button class="gallery-item" type="button" data-gallery-src="${escapeAttr(src)}" aria-label="View ${escapeAttr(g.caption || 'gallery image')}">
        ${src ? `<img src="${escapeAttr(src)}" alt="${escapeAttr(g.caption || 'Instagram gallery image')}" loading="lazy">` :
        `<span class="gallery-placeholder"><span>✦</span><small>Add photo ${i+1}</small></span>`}
      </button>`;
    }).join("");
    gallery.addEventListener("click", e => {
      const item = e.target.closest(".gallery-item");
      if (!item) return;
      const src = item.dataset.gallerySrc;
      if (src) {
        const modal = $("#image-modal"), img = $("#modal-image");
        img.src = src; modal.classList.add("show"); modal.setAttribute("aria-hidden","false");
      } else window.open(cfg.instagram, "_blank", "noopener");
    });
  }
  const modal = $("#image-modal");
  if (modal) {
    const close = () => { modal.classList.remove("show"); modal.setAttribute("aria-hidden","true"); $("#modal-image").src=""; };
    $(".modal-close",modal).addEventListener("click",close);
    modal.addEventListener("click",e => { if(e.target===modal) close(); });
    document.addEventListener("keydown",e => { if(e.key==="Escape") close(); });
  }

  // Subtle reveal effects
  const reveal = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    }), {threshold:.12});
    reveal.forEach(el => observer.observe(el));
  } else reveal.forEach(el => el.classList.add("visible"));

  function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function escapeAttr(s){return escapeHTML(s);}
})();