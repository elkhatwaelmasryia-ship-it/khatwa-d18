/* ============================================================
   الخطوة أكاديمي — الراوتر والتفاعل
   ============================================================ */
(function () {
  const D = window.DATA, I = window.ICON, V1 = window.VIEWS1, V2 = window.VIEWS2, S = window.S, t = window.t;
  const $ = s => document.querySelector(s);
  const main = $("#main"), hdr = $("#hdr"), tabbar = $("#tabbar"), toastEl = $("#toast"), sheet = $("#sheet"), sheetBody = $("#sheet-body");

  const LS = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- الحالة المحفوظة ---------- */
  const savedTheme = LS.get("d18_theme", "dark");
  const savedAccent = LS.get("d18_accent", null);
  const savedLang = LS.get("d18_lang", "ar");
  const savedRoute = LS.get("d18_route", "");

  function applyTheme(v) {
    S.theme = v;
    document.documentElement.setAttribute("data-theme", v);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", v === "dark" ? "#04122B" : "#E7F0FE");
    LS.set("d18_theme", v);
  }
  function applyAccent(a, a2, a3) {
    S.accent = a; S.accent2 = a2; S.accent3 = a3;
    const r = document.documentElement.style;
    r.setProperty("--acc", a);
    r.setProperty("--acc-2", a2);
    r.setProperty("--acc-3", a3);
    r.setProperty("--acc-wash", hexA(a, .16));
    r.setProperty("--glow", hexA(a, .45));
    LS.set("d18_accent", [a, a2, a3]);
  }
  function hexA(hex, a) {
    const h = hex.replace("#", "");
    const n = parseInt(h.length === 3 ? h.split("").map(c => c + c).join("") : h, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }
  function applyLang(v) {
    S.lang = v;
    document.documentElement.setAttribute("lang", v === "en" ? "en" : "ar");
    document.documentElement.setAttribute("dir", v === "en" ? "ltr" : "rtl");
    LS.set("d18_lang", v);
  }

  applyTheme(savedTheme);
  if (savedAccent) applyAccent(savedAccent[0], savedAccent[1], savedAccent[2]);
  applyLang(savedLang);

  /* ---------- الراوتر ---------- */
  const tabs = () => [
    ["home", t("الرئيسية", "Home"), "home", "#/home"],
    ["courses", t("الكورسات", "Courses"), "grid", "#/courses"],
    ["packages", t("الباقات", "Packages"), "layers", "#/packages"],
    ["store", t("المتجر", "Store"), "bag", "#/store"],
    ["account", t("حسابي", "Account"), "user", "#/account"]
  ];

  function route() {
    const raw = (location.hash || "#/home").replace(/^#\/?/, "");
    const [path, ...rest] = raw.split("/");
    const id = rest[0], idx = rest[1];
    switch (path) {
      case "splash": return V1.splash();
      case "auth": return V1.auth();
      case "courses": return V1.courses();
      case "course": return V1.course(id);
      case "lesson": return V1.lesson(id, idx);
      case "quiz": return V2.quiz(id);
      case "teachers": return V2.teachers();
      case "teacher": return V2.teacher(id);
      case "packages": return V2.packages();
      case "store": return V2.store();
      case "account": return V2.account();
      case "my-courses": return V2.myCourses();
      case "saved": return V2.savedPage();
      case "notifications": return V2.notifications();
      case "wallet": return V2.wallet();
      case "settings": return V2.settings();
      case "support": return V2.support();
      case "admin": return V2.admin();
      default: return V1.home();
    }
  }

  let lastRoute = "";

  function render() {
    const v = route();
    closeSheet();
    lastRoute = location.hash;
    LS.set("d18_route", location.hash);

    // الهيدر
    if (v.noHeader) {
      hdr.style.display = "none";
    } else {
      hdr.style.display = "";
      const backIcon = S.lang === "en" ? I.chevronLeft : I.chevronRight;
      hdr.innerHTML = `
        ${v.back ? `<button class="iconbtn ghost" data-go="${v.back}" aria-label="${t("رجوع", "Back")}">${backIcon}</button>` : ``}
        <div class="hdr-ctx">
          <span class="hdr-eyebrow"><span class="dot"></span>${v.eyebrow || ""}</span>
          <span class="hdr-title">${v.title || ""}</span>
        </div>
        <div class="hdr-actions">
          <button class="iconbtn ghost" data-go="#/courses" aria-label="${t("بحث", "Search")}">${I.search}</button>
          <button class="iconbtn ghost" data-go="#/notifications" aria-label="${t("إشعارات", "Notifications")}">${I.bell}<span class="badge-dot"></span></button>
        </div>`;
    }

    // التاب بار
    if (v.noTab) {
      tabbar.style.display = "none";
      main.classList.add("no-tab");
    } else {
      tabbar.style.display = "";
      main.classList.remove("no-tab");
      tabbar.innerHTML = tabs().map(([key, label, ic, href]) => `
        <button class="tab" data-go="${href}" ${v.tab === key ? 'aria-current="page"' : ""}>
          ${I[ic]}<span>${label}</span>
        </button>`).join("");
    }

    main.innerHTML = v.html;
    main.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

    // سبلاش → تحويل
    if (v.id === "splash") {
      clearTimeout(window.__splashT);
      window.__splashT = setTimeout(() => {
        const seen = LS.get("d18_seen", false);
        LS.set("d18_seen", true);
        location.hash = seen ? "#/home" : "#/auth";
      }, 2000);
    }

    // الرابط النشط في التاب بار
    document.title = (v.title ? v.title + " · " : "") + "الخطوة أكاديمي";
  }

  window.addEventListener("hashchange", render);

  /* ---------- التنقل ---------- */
  function go(hash) {
    if (!hash) return;
    if (location.hash === hash) { render(); return; }
    location.hash = hash;
  }

  /* ---------- توست ---------- */
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("show"), 2100);
  }
  window.__toast = toast;

  /* ---------- شيت ---------- */
  function openSheet(html) {
    sheetBody.innerHTML = html;
    sheet.classList.add("open");
    sheet.setAttribute("aria-hidden", "false");
  }
  function closeSheet() {
    sheet.classList.remove("open");
    sheet.setAttribute("aria-hidden", "true");
  }

  /* ---------- مشغل وهمي ---------- */
  let playing = false, playT;
  function togglePlay() {
    playing = !playing;
    const btn = main.querySelector(".big-play");
    if (btn) btn.innerHTML = playing ? I.pause : I.play;
    const bar = main.querySelector(".player .progress i");
    if (playing) {
      toast(t("الفيديو تجريبي — الصوت مش متاح", "Demo video — audio not available"));
      let w = bar ? parseFloat(bar.style.width) || 58 : 58;
      clearInterval(playT);
      playT = setInterval(() => {
        if (!bar || !document.body.contains(bar)) { clearInterval(playT); return; }
        w = Math.min(100, w + .8);
        bar.style.width = w + "%";
        if (w >= 100) { clearInterval(playT); playing = false; if (btn) btn.innerHTML = I.play; }
      }, 400);
    } else {
      clearInterval(playT);
    }
  }

  /* ---------- التفاعل ---------- */
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-go],[data-soon],[data-act],[data-role],[data-authmode],[data-filter],[data-skind],[data-tview],[data-chapter],[data-lessontab],[data-accent],[data-lang],[data-toggle],[data-faq],[data-star],[data-close]");
    if (!el) return;

    if (el.hasAttribute("data-go")) { go(el.getAttribute("data-go")); return; }

    if (el.hasAttribute("data-close")) { closeSheet(); return; }

    if (el.hasAttribute("data-soon")) {
      toast(`${t("قريبًا", "Coming soon")} · ${el.getAttribute("data-soon")}`);
      return;
    }

    if (el.hasAttribute("data-role")) { S.role = el.getAttribute("data-role"); render(); return; }
    if (el.hasAttribute("data-authmode")) { S.authMode = el.getAttribute("data-authmode"); render(); return; }
    if (el.hasAttribute("data-filter")) { S.filter = el.getAttribute("data-filter"); render(); return; }
    if (el.hasAttribute("data-skind")) { S.skind = el.getAttribute("data-skind"); render(); return; }
    if (el.hasAttribute("data-tview")) { S.tview = el.getAttribute("data-tview"); render(); return; }
    if (el.hasAttribute("data-chapter")) {
      const i = Number(el.getAttribute("data-chapter"));
      S.chapterOpen = S.chapterOpen === i ? -1 : i;
      render(); return;
    }
    if (el.hasAttribute("data-lessontab")) { S.lessonTab = el.getAttribute("data-lessontab"); render(); return; }
    if (el.hasAttribute("data-faq")) {
      const i = Number(el.getAttribute("data-faq"));
      S.faqOpen = S.faqOpen === i ? -1 : i; render(); return;
    }
    if (el.hasAttribute("data-star")) {
      S.rating = Number(el.getAttribute("data-star"));
      toast(`${t("قيّمت الدرس", "You rated")} ${S.rating}/5`);
      render(); return;
    }
    if (el.hasAttribute("data-accent")) {
      const [a, b, c] = el.getAttribute("data-accent").split("|");
      applyAccent(a, b, c); render();
      toast(t("اتغير لون الأكسنت", "Accent colour updated"));
      return;
    }
    if (el.hasAttribute("data-lang")) {
      applyLang(el.getAttribute("data-lang")); render(); return;
    }
    if (el.hasAttribute("data-toggle")) {
      const on = el.getAttribute("aria-checked") === "true";
      el.setAttribute("aria-checked", String(!on));
      toast(!on ? t("اتفعّل", "On") : t("اتقفل", "Off"));
      return;
    }

    const act = el.getAttribute("data-act");
    switch (act) {
      case "theme": {
        applyTheme(S.theme === "dark" ? "light" : "dark");
        render();
        toast(S.theme === "dark" ? t("الوضع الداكن", "Dark mode") : t("الوضع الفاتح", "Light mode"));
        break;
      }
      case "sort": {
        const order = ["الأحدث", "الأقل سعرًا", "الأعلى تقييمًا"];
        S.sort = order[(order.indexOf(S.sort) + 1) % order.length];
        render();
        break;
      }
      case "subscribe": {
        const id = el.getAttribute("data-id");
        const c = window.HELP.byId(id);
        S.subscribed[id] = true;
        toast(t("تم الاشتراك — الفصول اتفتحت", "Subscribed — chapters unlocked"));
        render();
        openSheet(`<h3>${t("تم تفعيل الكورس", "Course unlocked")}</h3>
          <p class="sub">${c.title}</p>
          <div class="panel tight mb12"><div class="between"><span class="xs muted">${t("المدفوع", "Paid")}</span><span class="strong">${c.price === 0 ? t("مجاني", "Free") : window.money(c.price) + " ج.م"}</span></div></div>
          <button class="btn btn-primary btn-block" data-close="1">${t("ابدأ أول درس", "Start first lesson")}</button>`);
        break;
      }
      case "locked": {
        toast(t("الفصل مقفول — اشترك عشان تفتحه", "Locked — subscribe to unlock"));
        break;
      }
      case "play": togglePlay(); break;
      case "next-lesson": {
        const m = location.hash.match(/#\/lesson\/([^/]+)\/(\d+)/);
        if (m) go(`#/lesson/${m[1]}/${Number(m[2]) + 1}`);
        break;
      }
      case "save-note": {
        const ta = main.querySelector("#note");
        S.notes = ta ? ta.value : "";
        toast(t("اتحفظت الملاحظة", "Note saved"));
        break;
      }
      case "add-cart": {
        S.cart++;
        toast(t("اتضاف للسلة", "Added to cart"));
        render();
        break;
      }
      case "checkout": {
        openSheet(`<h3>${t("إتمام الطلب", "Checkout")}</h3>
          <p class="sub">${S.cart} ${t("قطعة · التوصيل ٤٨ ساعة", "items · 48h delivery")}</p>
          <div class="panel tight mb12">
            <div class="between" style="padding:6px 0"><span class="xs muted">${t("الإجمالي", "Total")}</span><span class="strong">${(S.cart * 180).toLocaleString("en-US")} ج.م</span></div>
            <div class="between" style="padding:6px 0"><span class="xs muted">${t("طريقة الدفع", "Payment")}</span><span class="chip">${I.card} ${t("فودافون كاش", "Vodafone Cash")}</span></div>
          </div>
          <button class="btn btn-primary btn-block" data-soon="تأكيد الطلب">${t("تأكيد الطلب", "Place order")}</button>
          <p class="xs muted center mt8">${t("الدفع مش مفعّل في النسخة التجريبية", "Payment is not enabled in this prototype")}</p>`);
        break;
      }
      case "read-all": {
        D.notifications.forEach(n => { n.unread = false; });
        render();
        toast(t("اتقروا كلهم", "All marked read"));
        break;
      }
      case "answer": {
        S.quiz.answers[S.quiz.i] = Number(el.getAttribute("data-i"));
        render();
        break;
      }
      case "quiz-next": {
        if (S.quiz.i < D.quiz.questions.length - 1) { S.quiz.i++; }
        else { S.quiz.done = true; }
        render();
        break;
      }
      case "quiz-restart": {
        S.quiz = { i: 0, answers: [], done: false };
        render();
        break;
      }
    }
  });

  /* بحث */
  document.addEventListener("input", e => {
    if (e.target.id === "q") {
      S.q = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const inp = main.querySelector("#q");
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    }
    if (e.target.id === "note") S.notes = e.target.value;
  });

  /* سكرول: إخفاء التاب بار + تثبيت الهيدر */
  let lastY = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    hdr.classList.toggle("stuck", y > 4);
    if (Math.abs(y - lastY) > 6) {
      if (y > lastY && y > 80) tabbar.classList.add("hide");
      else tabbar.classList.remove("hide");
      lastY = y;
    }
  }, { passive: true });

  /* بدء */
  if (!location.hash) {
    location.hash = savedRoute || "#/splash";
  }
  render();
})();
