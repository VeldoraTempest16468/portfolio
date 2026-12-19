/* ==========================================================
   Engineering portfolio — shared behavior (no dependencies)
   ========================================================== */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---- Light / dark theme switch ---- */
  var themeButton = $(".theme-toggle");
  var savedTheme = null;
  try { savedTheme = window.localStorage.getItem("portfolio-theme"); } catch (e) {}
  var applyTheme = function (theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (themeButton) {
      var light = theme === "light";
      themeButton.textContent = light ? "☀ Light" : "☾ Dark";
      themeButton.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
      themeButton.setAttribute("aria-pressed", String(light));
    }
  };
  applyTheme(savedTheme === "light" ? "light" : "dark");
  if (themeButton) themeButton.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { window.localStorage.setItem("portfolio-theme", next); } catch (e) {}
  });

  /* ---- Mobile navigation ---- */
  var toggle = $(".nav-toggle");
  var nav = $("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- Mark the current navigation section ---- */
  if (nav) {
    var currentPath = window.location.pathname;
    $$('a', nav).forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href) return;
      var target = new URL(href, window.location.href).pathname;
      var isProjectPage = currentPath.indexOf('/projects/') !== -1 && target.endsWith('/projects.html');
      if (target === currentPath || isProjectPage) a.setAttribute('aria-current', 'page');
    });
  }

  /* ---- Footer year ---- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---- Image placeholders ----
     If an image file is missing, show a labeled placeholder that
     tells you the exact filename to add to assets/img/. */
  function toPlaceholder(img) {
    if (img.dataset.ph) return;
    img.dataset.ph = "1";
    var file = (img.getAttribute("src") || "").replace(/^(\.\.\/)?/, "");
    var kind = img.dataset.kind || "Photo";
    var box = document.createElement("div");
    box.className = "ph";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", kind + " placeholder: " + (img.alt || file));

    var a = document.createElement("strong");
    a.textContent = kind + " placeholder";
    var b = document.createElement("span");
    b.textContent = img.alt || "";
    var c = document.createElement("span");
    c.className = "fn";
    c.textContent = "Add file: " + file;
    box.appendChild(a);
    if (img.alt) box.appendChild(b);
    box.appendChild(c);

    var link = img.closest("a");
    img.replaceWith(box);
    if (link) link.classList.add("is-ph");
  }
  $$("img:not(.event-thumb)").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) toPlaceholder(img);
    else img.addEventListener("error", function () { toPlaceholder(img); });
  });

  /* ---- Gallery lightbox ---- */
  var galleries = $$(".gallery");
  if (galleries.length && typeof HTMLDialogElement !== "undefined") {
    var dlg = document.createElement("dialog");
    dlg.className = "lightbox";
    dlg.setAttribute("aria-label", "Image viewer");
    dlg.innerHTML =
      '<button type="button" class="lb-close" aria-label="Close image viewer">Close</button>' +
      '<button type="button" class="lb-prev" aria-label="Previous image">Previous</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="lb-next" aria-label="Next image">Next</button>';
    document.body.appendChild(dlg);

    var items = [], idx = 0;
    var big = $("img", dlg), cap = $("figcaption", dlg);
    var show = function (n) {
      idx = (n + items.length) % items.length;
      var a = items[idx], thumb = $("img", a);
      big.src = a.href;
      big.alt = thumb ? thumb.alt : "";
      cap.textContent = a.dataset.caption || big.alt;
    };

    galleries.forEach(function (g) {
      g.addEventListener("click", function (e) {
        var a = e.target.closest("a");
        if (!a) return;
        e.preventDefault();
        if (a.classList.contains("is-ph")) return;
        items = $$("a:not(.is-ph)", g);
        show(items.indexOf(a));
        dlg.showModal();
      });
    });
    $(".lb-close", dlg).addEventListener("click", function () { dlg.close(); });
    $(".lb-prev", dlg).addEventListener("click", function () { show(idx - 1); });
    $(".lb-next", dlg).addEventListener("click", function () { show(idx + 1); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* ---- Expand / collapse all technical sections ---- */
  $$("[data-expand]").forEach(function (btn) {
    var group = btn.closest(".tech-group");
    var all = function () { return $$("details.tech", group); };
    btn.addEventListener("click", function () {
      var open = btn.dataset.state !== "open";
      all().forEach(function (d) { d.open = open; });
      btn.dataset.state = open ? "open" : "closed";
      btn.textContent = open ? "Collapse all" : "Expand all";
    });
  });

  /* ---- Highlight current section in project table of contents ---- */
  var toc = $$(".toc a");
  if (toc.length && "IntersectionObserver" in window) {
    var map = {};
    toc.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          toc.forEach(function (a) { a.classList.remove("on"); });
          if (map[en.target.id]) map[en.target.id].classList.add("on");
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  /* ---- Home page event slideshow ---- */
  var slider = $("[data-slider]");
  if (slider) {
    var slides = $$(".event-slide", slider);
    var dots = $$('[data-slide-to]', slider);
    var active = 0;
    var description = $(".event-description");
    var descriptionYear = description ? $("[data-event-year]", description) : null;
    var descriptionTitle = description ? $("[data-event-title]", description) : null;
    var descriptionText = description ? $("[data-event-description]", description) : null;
    var setSlide = function (n) {
      active = (n + slides.length) % slides.length;
      slides.forEach(function (slide, i) {
        slide.classList.toggle("is-active", i === active);
        slide.setAttribute("aria-hidden", String(i !== active));
      });
      dots.forEach(function (dot, i) {
        dot.classList.toggle("is-active", i === active);
        dot.setAttribute("aria-pressed", String(i === active));
      });
      var current = slides[active];
      if (descriptionYear) descriptionYear.textContent = current.dataset.eventYear || "";
      if (descriptionTitle) descriptionTitle.textContent = current.dataset.eventTitle || "";
      if (descriptionText) descriptionText.textContent = current.dataset.eventDescription || "";
    };
    var prev = $("[data-slide-prev]", slider);
    var next = $("[data-slide-next]", slider);
    if (prev) prev.addEventListener("click", function () { setSlide(active - 1); });
    if (next) next.addEventListener("click", function () { setSlide(active + 1); });
    dots.forEach(function (dot) { dot.addEventListener("click", function () { setSlide(Number(dot.dataset.slideTo)); }); });
    slider.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") setSlide(active - 1);
      if (e.key === "ArrowRight") setSlide(active + 1);
    });
    var touchStart = null;
    slider.addEventListener("touchstart", function (e) {
      touchStart = e.changedTouches.length ? e.changedTouches[0].clientX : null;
    }, { passive: true });
    slider.addEventListener("touchend", function (e) {
      if (touchStart === null || !e.changedTouches.length) return;
      var delta = e.changedTouches[0].clientX - touchStart;
      if (Math.abs(delta) > 45) setSlide(active + (delta < 0 ? 1 : -1));
      touchStart = null;
    }, { passive: true });
    slider.tabIndex = 0;
    setSlide(0);
  }

  /* ---- Contact form: opens the visitor's own email app (no server needed) ---- */
  var form = $("#contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var to = form.dataset.email || "";
      var status = $("#form-status");
      if (!to || to.indexOf("@") < 0 || to === "you@example.com") {
        status.textContent = "This form is not set up yet. Add your email address to the data-email attribute in contact.html.";
        return;
      }
      var name = form.elements.name.value.trim();
      var from = form.elements.email.value.trim();
      var msg = form.elements.message.value.trim();
      var subject = "Portfolio message from " + name;
      var body = msg + "\n\n" + name + "\n" + from;
      status.textContent = "Opening your email app. If nothing opens, email me directly at " + to + ".";
      window.location.href = "mailto:" + encodeURIComponent(to).replace("%40", "@") +
        "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }
})();

// Optional thumbnails. Keep the text at full width until a photo loads.
(() => {
 const entries=document.querySelectorAll('.connect-entry[data-photo]');
 if(!entries.length)return;
 const viewer=document.createElement('dialog');
 viewer.className='photo-view';
 viewer.setAttribute('aria-label','Event photo');
 viewer.innerHTML='<button aria-label="Close photo">×</button><img alt="">';
 document.body.append(viewer);
 viewer.onclick=()=>viewer.close();
 for(const row of entries){
   const photo=new Image();
   photo.alt=row.querySelector('h2').textContent;
   photo.className='event-thumb';
   photo.onload=()=>{
     const thumb=document.createElement('button');
     thumb.className='photo-link';
     thumb.setAttribute('aria-label','Enlarge photo for '+photo.alt);
     thumb.append(photo);
     thumb.onclick=()=>{
       const full=viewer.querySelector('img');
       full.src=photo.src;full.alt=photo.alt;viewer.showModal();
     };
     row.append(thumb);
     row.classList.add('has-photo');
   };
   photo.src='assets/connect/'+row.dataset.photo+'.jpg';
 }
})();
