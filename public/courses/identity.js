/* Bad Glitch — Unified Course Notes Chrome */
(function () {
  var P = "/posts/";
  var COURSES = {
    "cysa-plus-notes.html": { series: "CySA+ (CS0-003)", tag: "CERTIFICATION NOTES", post: P + "courses-notes/cysa-003---notes/cysa-plus-notes/", group: "cert", order: 1 },
    "security-plus-notes.html": { series: "Security+ (SY0-701)", tag: "CERTIFICATION NOTES", post: P + "courses-notes/security---notes/security--notes/", group: "cert", order: 2 },
    "ejptv2-notes.html": { series: "eJPTv2", tag: "CERTIFICATION NOTES", post: P + "courses-notes/ejptv2---notes/ejpt-notes/", group: "cert", order: 3 },
    "ewptv2-notes.html": { series: "eWPTv2", tag: "CERTIFICATION NOTES", post: P + "courses-notes/ewptv2---notes/ewptv2-notes/", group: "cert", order: 4 },
    "ecir-notes.html": { series: "eCIR v3", tag: "CERTIFICATION NOTES", post: P + "courses-notes/ecirv3---notes/ecirv3---notes/", group: "cert", order: 5 },
    "threat-hunting-notes.html": { series: "eCTHPv3 · Threat Hunting", tag: "CERTIFICATION NOTES", post: P + "courses-notes/ecthpv3---notes/threat-hunting-notes/", group: "cert", order: 6 },
    "osint-toolkit.html": { series: "OSINT Toolkit", tag: "FIELD TOOLKIT", post: P + "osint-toolkit/osint-toolkit/", group: "cert", order: 7 },
    "eais/module-01.html": { series: "eAIS · Module 1 / 7", tag: "eAIS COURSE NOTES", post: P + "courses-notes/eais---notes/1---ai-llm-systems-and-security-architecture/eais/", group: "eais", order: 1 },
    "eais/module-02.html": { series: "eAIS · Module 2 / 7", tag: "eAIS COURSE NOTES", post: P + "courses-notes/eais---notes/2---exploiting-ai-systems-prompt-injection-and-abuse-techniques/eais/", group: "eais", order: 2 },
    "eais/module-03.html": { series: "eAIS · Module 3 / 7", tag: "eAIS COURSE NOTES", post: P + "courses-notes/eais---notes/3---secure-ai-systems-engineering/eais/", group: "eais", order: 3 },
    "eais/module-04.html": { series: "eAIS · Module 4 / 7", tag: "eAIS COURSE NOTES", post: P + "courses-notes/eais---notes/4---exploiting-ai-systems-ai-agents-and-tool-abuse/eais/", group: "eais", order: 4 },
    "eais/module-05.html": { series: "eAIS · Module 5 / 7", tag: "eAIS COURSE NOTES", post: P + "courses-notes/eais---notes/5---ai-security-testing-and-validation/eais/", group: "eais", order: 5 },
    "eais/module-06.html": { series: "eAIS · Module 6 / 7", tag: "eAIS COURSE NOTES", post: P + "courses-notes/eais---notes/6---secure-operational-use-of-ai-in-it-and-security/eais/", group: "eais", order: 6 },
    "eais/module-07.html": { series: "eAIS · Module 7 / 7", tag: "eAIS COURSE NOTES", post: P + "courses-notes/eais---notes/7---ai-in-soc-operations/eais/", group: "eais", order: 7 }
  };

  var path = location.pathname.replace(/^\/courses\//, "").replace(/index\.html$/, "");
  var key = Object.keys(COURSES).filter(function (k) { return k.replace(/\.html$/, "") === path.replace(/\.html$/, ""); })[0];
  var meta = key ? COURSES[key] : null;
  if (!meta) return;

  var MARK = "/bad-glitch-mark.svg";
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }

  // Brand favicon for standalone notes
  if (!document.querySelector('link[rel~="icon"]')) {
    var ico = document.createElement('link');
    ico.rel = 'icon'; ico.type = 'image/svg+xml'; ico.href = '/bad-glitch-avatar.svg';
    document.head.appendChild(ico);
  }

  // Title branding
  if (document.title.indexOf("Bad Glitch") === -1) document.title += " | Bad Glitch";

  // Prev / next links within the same group
  var siblings = Object.keys(COURSES).filter(function (k) { return COURSES[k].group === meta.group; })
    .sort(function (a, b) { return COURSES[a].order - COURSES[b].order; });
  var idx = siblings.indexOf(key);
  var prev = idx > 0 ? siblings[idx - 1] : null;
  var next = idx < siblings.length - 1 ? siblings[idx + 1] : null;
  var fileUrl = function (k) { return "/courses/" + k; };

  // Fixed top bar + progress bar
  var progress = el("div", "bg-progress");
  var bar = el("header", "bg-top");
  var brand = el("a", "bg-top-brand", '<img src="' + MARK + '" alt="BG"><span>BAD <b>GLITCH</b></span></a>');
  brand.href = "/";
  bar.appendChild(brand);
  bar.appendChild(el("span", "bg-top-sep"));
  bar.appendChild(el("span", "bg-top-series", meta.series));
  var links = el("div", "bg-top-links");
  var blog = el("a", "bg-btn bg-primary bg-hide-sm", "↩ رجوع للبوست");
  blog.href = meta.post;
  links.appendChild(blog);
  if (prev) { var a = el("a", "bg-btn bg-hide-sm", "→ السابق"); a.href = fileUrl(prev); a.title = COURSES[prev].series; links.appendChild(a); }
  if (next) { var b = el("a", "bg-btn bg-hide-sm", "← التالي"); b.href = fileUrl(next); b.title = COURSES[next].series; links.appendChild(b); }
  var up = el("button", "bg-up", "↑");
  up.type = "button";
  up.setAttribute("aria-label", "العودة لأعلى الصفحة");
  up.onclick = function () { window.scrollTo({ top: 0, behavior: "smooth" }); };
  links.appendChild(up);
  bar.appendChild(links);
  document.body.insertBefore(progress, document.body.firstChild);
  document.body.insertBefore(bar, document.body.firstChild.nextSibling);

  // Reading stats from the actual document
  var sections = document.querySelectorAll("h2").length;
  var tables = document.querySelectorAll("table").length;
  var words = (document.body.innerText || "").trim().length;
  var minutes = Math.max(3, Math.round(words / 700));

  var strip = el("div", "bg-hero-meta",
    '<span class="bg-series-tag">' + meta.tag + ' · ' + meta.series + '</span>' +
    '<span class="bg-pill"><b>' + sections + '</b> قسم</span>' +
    '<span class="bg-pill"><b>' + tables + '</b> جدول</span>' +
    '<span class="bg-pill">⏱ <b>' + minutes + '</b> دقيقة قراءة</span>' +
    '<span class="bg-spacer"></span>' +
    '<a href="' + meta.post + '">النوتس على المدونة ↗</a>'
  );
  var anchor = document.querySelector(".banner") || document.querySelector("header.hero") || document.querySelector(".page > h1") || document.querySelector(".cysa-rtl-notes .wrap > h1");
  if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(strip, anchor.nextSibling);
  else document.body.insertBefore(strip, bar.nextSibling);

  // Unified Bad Glitch footer
  var footer = el("footer", "bg-footer",
    '<a class="bg-footer-brand" href="/"><img src="' + MARK + '" alt="BG"><span>BAD <b>GLITCH</b></span></a>' +
    '<p>ملفات مراجعة وتوثيق من Bad Glitch — Offensive Security · Red Teaming · Notes<br>' + meta.series + '</p>' +
    '<nav>' +
      '<a href="/">الرئيسية</a>' +
      '<a href="/archive/">الأرشيف</a>' +
      '<a href="/about/">عن المدونة</a>' +
      '<a href="' + meta.post + '">البوست الأصلي</a>' +
      '<a href="https://github.com/Bad-Glitch" target="_blank" rel="noopener">GitHub</a>' +
    '</nav>' +
    '<div class="bg-copy">© Bad Glitch · Amr Abdel Hamide</div>'
  );
  document.body.appendChild(footer);

  // Scroll progress
  var ticking = false;
  function update() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0) + "%";
    ticking = false;
  }

  // Mobile TOC drawer toggle + backdrop
  var tocBtn = el("a", "bg-btn bg-toc-btn", "☰ الفهرس");
  tocBtn.href = "#toc";
  tocBtn.onclick = function (e) {
    e.preventDefault();
    var open = document.body.classList.toggle("bg-toc-open");
    tocBtn.textContent = open ? "✕ إغلاق" : "☰ الفهرس";
  };
  links.insertBefore(tocBtn, up);
  var backdrop = el("div", "bg-toc-backdrop");
  backdrop.onclick = function () {
    document.body.classList.remove("bg-toc-open");
    tocBtn.textContent = "☰ الفهرس";
  };
  document.body.appendChild(backdrop);

  // Active section highlighting in TOC
  var toc = document.querySelector("nav.toc");
  var tocLinks = toc ? [].slice.call(toc.querySelectorAll('a[href^="#"]')) : [];
  var entries = [];
  tocLinks.forEach(function (a) {
    var id = a.getAttribute("href").slice(1);
    var target = document.getElementById(id);
    if (target) {
      a.classList.remove("bg-toc-active");
      entries.push({ a: a, target: target });
    }
  });
  var lastActive = null;
  function highlight() {
    var active = entries[0] || null;
    for (var i = 0; i < entries.length; i++) {
      if (entries[i].target.getBoundingClientRect().top <= 140) active = entries[i];
    }
    if (active && active !== lastActive) {
      if (lastActive) lastActive.a.classList.remove("bg-toc-active");
      active.a.classList.add("bg-toc-active");
      if (window.innerWidth >= 1180 && toc) {
        var r = active.a.getBoundingClientRect(), tr = toc.getBoundingClientRect();
        if (r.top < tr.top + 12 || r.bottom > tr.bottom - 12) {
          toc.scrollTop += r.top - tr.top - tr.height / 2;
        }
      }
      lastActive = active;
    }
  }

  // Copy buttons on code blocks
  function copyText(text, btn) {
    function done() {
      var old = btn.textContent;
      btn.textContent = "تم النسخ ✓";
      btn.classList.add("bg-copied");
      setTimeout(function () { btn.textContent = old; btn.classList.remove("bg-copied"); }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;opacity:0;pointer-events:none";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }
  [].slice.call(document.querySelectorAll("pre")).forEach(function (pre) {
    var btn = el("button", "bg-copy-btn", "نسخ");
    btn.type = "button";
    btn.title = "نسخ الكود";
    btn.onclick = function () { copyText(pre.innerText.replace(/\s+$/, ""), btn); };
    pre.insertBefore(btn, pre.firstChild);
  });

  var raf = false;
  window.addEventListener("scroll", function () {
    if (!raf) { raf = true; requestAnimationFrame(function () { update(); highlight(); raf = false; }); }
  }, { passive: true });
  highlight();

  update();
})();


