/* ============================================================
   الخطوة أكاديمي — الشاشات (١) سبلاش · دخول · رئيسية · كورسات · كورس · درس
   ============================================================ */
(function () {
  const D = window.DATA, I = window.ICON;

  const S = window.S = window.S || {
    lang: "ar", theme: "dark", accent: "#2E72DB", accent2: "#66A4FF", accent3: "#9CC4FF",
    subscribed: {}, saved: {}, cart: 0, notes: "", rating: 0, quiz: { i: 0, answers: [], done: false },
    filter: "الكل", sort: "الأحدث", q: "", lessonTab: "attachments", chapterOpen: 0, role: "student", authMode: "login"
  };
  D.courses.forEach(c => { S.subscribed[c.id] = !!c.subscribed; });
  D.saved.forEach(id => { S.saved[id] = true; });

  /* ---------- أدوات ---------- */
  const t = (ar, en) => (S.lang === "en" ? en : ar);
  window.t = t;

  const nf = n => Number(n).toLocaleString("en-US");
  const money = n => (n === 0 ? t("مجاني", "Free") : nf(n));
  window.money = money;

  const byId = id => D.courses.find(c => c.id === id);
  const teacherOf = c => D.teachers.find(x => x.id === c.teacher) || D.teachers[0];

  function priceHTML(n, cls) {
    if (n === 0) return `<span class="price ${cls || ""}"><span class="chip ok">${t("مجاني", "Free")}</span></span>`;
    return `<span class="price ${cls || ""}">${nf(n)}<span class="cur">ج.م</span></span>`;
  }

  function stars(v) {
    let h = '<span class="stars">';
    for (let i = 1; i <= 5; i++) h += i <= Math.round(v) ? I.starFill : I.star;
    return h + "</span>";
  }

  function cover(c, cls) {
    const tag = c.tag ? `<span class="tag"><span class="chip solid">${c.tag}</span></span>` : "";
    const dur = c.hours ? `<span class="dur">${nf(c.hours)} ${t("ساعة", "hrs")}</span>` : "";
    return `<div class="cover ${cls || ""}">
      <div class="mesh"></div>
      ${tag}
      <span class="glyph">${I[c.icon] || I.book}</span>
      <div class="scrim"></div>
      ${dur}
    </div>`;
  }

  function courseCard(c) {
    return `<button class="ccard" data-go="#/course/${c.id}">
      ${cover(c, "wide")}
      <div class="body">
        <h4>${c.title}</h4>
        <div class="sub">${teacherOf(c).name} · ${c.grade}</div>
        <div class="row">
          ${S.subscribed[c.id]
            ? `<span class="chip ok">${I.check} ${t("مشترك", "Enrolled")}</span>`
            : priceHTML(c.price)}
          <span class="rate-row">${I.starFill}<span class="num">${c.rating}</span></span>
        </div>
      </div>
    </button>`;
  }

  function courseRow(c) {
    return `<button class="lrow" data-go="#/course/${c.id}">
      <span class="thumb">${cover(c, "")}</span>
      <span class="grow">
        <h4>${c.title}</h4>
        <span class="sub">${teacherOf(c).name} · ${c.chapters.length} ${t("فصول", "chapters")}</span>
        <span class="sub" style="display:flex;gap:8px;margin-top:5px;align-items:center">
          ${S.subscribed[c.id]
            ? `<span class="chip ok">${I.check} ${t("مشترك", "Enrolled")}</span>`
            : priceHTML(c.price)}
          <span class="xs muted">${I.starFill.replace("<svg", '<svg style="width:11px;height:11px;vertical-align:-1px"')} ${c.rating} (${c.ratings})</span>
        </span>
      </span>
      <span class="end">
        ${S.subscribed[c.id] ? `<span class="xs muted num">${c.progress}%</span>` : `<span class="xs muted">${c.hours} ${t("ساعة", "hrs")}</span>`}
        <span class="chev" style="color:var(--txt-4)">${I.chevronLeft}</span>
      </span>
    </button>`;
  }

  function teacherCard(x) {
    return `<button class="tcard" data-go="#/teacher/${x.id}">
      <div class="avatar ring">${x.initials}</div>
      <h4>${x.name}</h4>
      <div class="sub">${x.subject}</div>
      <div class="rate">${I.starFill.replace("<svg", '<svg style="width:10px;height:10px;vertical-align:-1px"')} ${x.rate}</div>
    </button>`;
  }

  /* ---------- ١ · سبلاش ---------- */
  function splash() {
    return {
      id: "splash", tab: "", noTab: true, bare: true, noHeader: true,
      html: `<div class="splash">
        <div class="splash-in">
          <div class="splash-plate"><img src="logo.png" alt="الخطوة أكاديمي"></div>
          <div class="splash-tag">${D.academy.tagline}</div>
          <div class="splash-sub">${D.academy.latin}</div>
          <div class="splash-bar"><i></i></div>
        </div>
        <div class="splash-foot">${t("منصة تعليمية · نسخة تجريبية للتصميم", "Learning platform · design prototype")}</div>
      </div>`
    };
  }

  /* ---------- ٢ · دخول / تسجيل ---------- */
  function auth() {
    const roleBtn = (id, label, ic) => `<button class="role" data-role="${id}" aria-pressed="${S.role === id}">${ic}<span>${label}</span></button>`;
    return {
      id: "auth", tab: "", noTab: true, noHeader: true, eyebrow: "", title: "",
      html: `<div class="view stagger">
        <div class="auth-hero">
          <div class="auth-plate"><img src="logo.png" alt="الخطوة أكاديمي"></div>
          <h1 class="auth-title">${t("أهلاً بيك في الخطوة", "Welcome to Al-Khotwa")}</h1>
          <p class="auth-sub">${t("اختار نوع حسابك وابدأ أول خطوة", "Pick your role and take the first step")}</p>
        </div>

        <div class="roles">
          ${roleBtn("student", t("طالب", "Student"), I.user)}
          ${roleBtn("parent", t("ولي أمر", "Parent"), I.users)}
          ${roleBtn("teacher", t("محاضر", "Teacher"), I.headset)}
        </div>

        <div class="panel">
          <div class="seg" style="margin-bottom:14px">
            <button data-authmode="login" aria-pressed="${S.authMode === "login"}">${t("دخول", "Sign in")}</button>
            <button data-authmode="signup" aria-pressed="${S.authMode === "signup"}">${t("حساب جديد", "Sign up")}</button>
          </div>

          ${S.authMode === "signup" ? `<div class="field"><label>${t("الاسم بالكامل", "Full name")}</label><input class="input" placeholder="${t("زياد الشريف", "Ziad Elshiekh")}"></div>` : ""}
          <div class="field"><label>${t("رقم الموبايل أو البريد", "Phone or email")}</label><input class="input" placeholder="01xxxxxxxxx" inputmode="tel"></div>
          <div class="field"><label>${t("كلمة السر", "Password")}</label><input class="input" type="password" placeholder="••••••••"></div>

          ${S.authMode === "signup" ? `<div class="chip-row" style="margin:4px 0 12px">
            <span class="chip ok">${I.check} ${t("٨ أحرف على الأقل", "8+ characters")}</span>
            <span class="chip">${I.check} ${t("رقم", "a number")}</span>
            <span class="chip">${I.check} ${t("حرف كبير", "uppercase")}</span>
          </div>` : `<div class="between" style="margin:2px 0 12px">
            <span class="xs muted">${t("نسيت كلمة السر؟", "Forgot password?")}</span>
            <span class="xs muted">${t("الدخول بكود المدرسة", "School code")}</span>
          </div>`}

          <button class="btn btn-primary btn-block" data-go="#/home">${t("يلا نبدأ", "Let's start")}</button>

          <div class="or">${t("أو", "or")}</div>
          <div class="social">
            <button class="btn btn-ghost btn-sm" data-soon="تسجيل Google">Google</button>
            <button class="btn btn-ghost btn-sm" data-soon="تسجيل Apple">Apple</button>
          </div>
        </div>

        <p class="legal">${t("بالدخول أنت موافق على شروط الاستخدام وسياسة الخصوصية الخاصة بأكاديمية الخطوة.", "By continuing you agree to Al-Khotwa's terms and privacy policy.")}</p>
      </div>`
    };
  }

  /* ---------- ٣ · الرئيسية ---------- */
  function home() {
    const c2 = byId("c2"), c4 = byId("c4");
    const mine = D.courses.filter(c => S.subscribed[c.id]);
    return {
      id: "home", tab: "home",
      eyebrow: t("الرئيسية", "Home"),
      title: t("كل خطوة بتبني مستقبلك", "Every step builds your future"),
      html: `<div class="view stagger">
        <div class="hello">
          <div class="avatar">${D.user.initials}</div>
          <div class="grow">
            <div class="xs muted">${t("صباح الخير", "Good morning")}</div>
            <div class="strong" style="font-size:15px">${D.user.name}</div>
          </div>
          <span class="chip acc">${D.user.grade}</span>
        </div>

        <div class="resume">
          <div class="resume-top">
            <div>
              <div class="eyebrow" style="color:var(--acc-3)">${t("أكمل المشاهدة", "Continue watching")}</div>
              <h3>${c2.chapters[1].lessons[1].title}</h3>
              <div class="meta">${c2.title} · ${t("الفصل", "Chapter")} 2</div>
            </div>
            <span class="chip solid">${c2.progress}%</span>
          </div>
          <div class="resume-play">
            <button class="play-btn" data-go="#/lesson/c2/4" aria-label="${t("شغّل", "Play")}">${I.play}</button>
            <div class="grow">
              <div class="progress"><i style="width:${c2.progress}%"></i></div>
              <div class="xs muted mt8">${t("فات من الدرس", "Watched")} 11:20 ${t("من", "of")} 19:30</div>
            </div>
          </div>
        </div>

        <div class="stats">
          <div class="stat"><b>${D.user.hours}</b><span>${t("ساعة مشاهدة", "hours")}</span></div>
          <div class="stat"><b>${D.user.lessons}</b><span>${t("درس مكتمل", "lessons")}</span></div>
          <div class="stat"><b>${D.user.points}</b><span>${t("نقطة خطوة", "points")}</span></div>
          <div class="stat"><b>#${D.user.rank}</b><span>${t("ترتيبك", "rank")}</span></div>
        </div>

        <div class="sec-head">
          <h2>${t("كورساتي", "My courses")}</h2>
          <button class="link" data-go="#/my-courses">${t("الكل", "All")}</button>
        </div>
        <div class="course-scroll">${mine.map(courseCard).join("")}</div>

        <div class="sec-head"><h2>${t("الباقات والعروض", "Packages")}</h2><button class="link" data-go="#/packages">${t("الكل", "All")}</button></div>
        <div class="banner">
          <span class="chip solid">${t("خصم ٢٥٪", "25% off")}</span>
          <h3 class="mt8">${t("باقة الثانوية العامة — علمي علوم", "Thanaweya package — Science")}</h3>
          <p>${t("٥ كورسات كاملة + مذكرات + بنك أسئلة، بسعر واحد.", "5 full courses + booklets + question bank, one price.")}</p>
          <button class="btn btn-primary btn-sm" data-go="#/packages">${t("اعرض الباقة", "View package")} ${I.arrowLeft}</button>
        </div>

        <div class="sec-head"><h2>${t("المحاضرين", "Teachers")}</h2><button class="link" data-go="#/teachers">${t("الكل", "All")}</button></div>
        <div class="teacher-scroll">${D.teachers.slice(0, 5).map(teacherCard).join("")}</div>

        <div class="sec-head"><h2>${t("المتجر", "Store")}</h2><button class="link" data-go="#/store">${t("الكل", "All")}</button></div>
        <div class="grid2">
          ${D.products.slice(0, 2).map(p => `<button class="prod" data-go="#/store">
            <div class="ph">${I[p.icon] || I.book}</div>
            <div class="body"><h4>${p.name}</h4>${priceHTML(p.price)}</div>
          </button>`).join("")}
        </div>

        <div class="foot">
          <div class="plate"><img src="logo-mark.png" alt="الخطوة أكاديمي"></div>
          <div class="line">${D.academy.line}</div>
          <div>${D.academy.name} · <span class="num-ltr">${D.academy.phone}</span></div>
          <div class="xs" style="margin-top:6px">${t("نموذج تصميم — بيانات تجريبية", "Design prototype — demo data")}</div>
        </div>
      </div>`
    };
  }

  /* ---------- ٤ · الكورسات ---------- */
  function courses() {
    const subjects = ["الكل", ...new Set(D.courses.map(c => c.subject))];
    let list = D.courses.filter(c => S.filter === "الكل" || c.subject === S.filter);
    if (S.q.trim()) list = list.filter(c => (c.title + c.subject + teacherOf(c).name).includes(S.q.trim()));
    if (S.sort === "الأقل سعرًا") list = list.slice().sort((a, b) => a.price - b.price);
    if (S.sort === "الأعلى تقييمًا") list = list.slice().sort((a, b) => b.rating - a.rating);

    return {
      id: "courses", tab: "courses",
      eyebrow: t("المكتبة", "Library"),
      title: t("الكورسات", "Courses"),
      html: `<div class="view">
        <div class="searchbar">
          <input class="input" id="q" value="${S.q}" placeholder="${t("دوّر على كورس أو محاضر", "Search courses or teachers")}">
          <button class="iconbtn" data-act="sort">${I.sort}</button>
        </div>
        <div class="filters">
          ${subjects.map(s => `<button class="fchip" data-filter="${s}" aria-pressed="${S.filter === s}">${s}</button>`).join("")}
        </div>
        <div class="results-meta">
          <span>${list.length} ${t("كورس", "courses")} · ${t("ترتيب:", "sort:")} <b style="color:var(--txt-2)">${S.sort}</b></span>
          <span>${t("محتوى عربي", "Arabic")}</span>
        </div>
        ${list.length ? list.map(courseRow).join("") : `<div class="empty"><div class="ic">${I.search}</div>${t("مفيش نتايج مطابقة", "No matches")}</div>`}
      </div>`
    };
  }

  /* ---------- ٥ · صفحة كورس ---------- */
  function course(id) {
    const c = byId(id) || D.courses[0];
    const tc = teacherOf(c);
    const open = S.subscribed[c.id];
    let li = 0;
    return {
      id: "course", tab: "courses",
      eyebrow: t("الكورسات", "Courses"),
      title: c.title,
      back: "#/courses",
      html: `<div class="view">
        <div class="course-hero">
          ${cover(c, "tall")}
          <div class="overlay">
            <h1>${c.title}</h1>
            <div class="sub">${tc.name} · ${c.grade}</div>
          </div>
        </div>

        <div class="buybar">
          <div>
            ${c.price === 0
              ? `<div class="amount">${t("مجاني", "Free")}</div><div class="note">${t("الكورس مفتوح بالكامل", "Fully open course")}</div>`
              : `<div class="amount">${nf(c.price)}<span class="cur">ج.م</span></div>
                 <div class="note">${c.oldPrice ? `<span style="text-decoration:line-through;opacity:.6">${nf(c.oldPrice)} ج.م</span> · ` : ""}${t("دفعة واحدة", "one payment")}</div>`}
          </div>
          ${open
            ? `<button class="btn btn-ghost" data-go="#/lesson/${c.id}/0">${I.play} ${t("كمّل", "Resume")}</button>`
            : `<button class="btn btn-primary" data-act="subscribe" data-id="${c.id}">${c.price === 0 ? t("اشترك مجانًا", "Join free") : t("اشترك في الكورس", "Subscribe")}</button>`}
        </div>

        <div class="chip-row wrap mt12">
          <span class="chip">${I.starFill.replace("<svg", '<svg style="width:11px;height:11px;vertical-align:-1px"')} ${c.rating} (${c.ratings})</span>
          <span class="chip">${I.users} ${nf(c.students)}</span>
          <span class="chip">${I.clock} ${nf(c.hours)} ${t("ساعة", "hrs")}</span>
          <span class="chip">${I.layers} ${c.chapters.length} ${t("فصول", "chapters")}</span>
          <span class="chip">${I.target} ${c.level}</span>
        </div>

        <div class="sec-head"><h2>${t("عن الكورس", "About")}</h2></div>
        <div class="panel"><p class="bio">${c.desc}</p></div>

        <div class="sec-head">
          <h2>${t("المحتوى", "Content")}</h2>
          <span class="xs muted">${c.chapters.reduce((n, ch) => n + ch.lessons.length, 0)} ${t("درس", "lessons")}</span>
        </div>
        ${open ? "" : `<div class="panel tight mb12" style="border-color:var(--line-2);display:flex;gap:10px;align-items:center">
          ${I.lock}<span class="xs" style="color:var(--txt-2)">${t("الفصول مقفولة لحد ما تشترك — تقدر تشوف عناوين الدروس.", "Chapters stay locked until you subscribe — titles are visible.")}</span>
        </div>`}

        ${c.chapters.map((ch, ci) => {
          const isOpen = S.chapterOpen === ci;
          return `<div class="chapter ${open ? "open" : "locked"} ${isOpen ? "open" : ""}">
            <button class="chapter-head" data-chapter="${ci}">
              <span class="idx">${ci + 1}</span>
              <span class="grow"><h4>${ch.title}</h4><span class="sub">${ch.lessons.length} ${t("دروس", "lessons")} · ${ch.lessons.reduce((s, l) => s + 15, 0)} ${t("دقيقة", "min")}</span></span>
              ${open ? `<span class="chip ok">${I.unlock} ${t("مفتوح", "Open")}</span>` : `<span class="chip lock">${I.lock} ${t("مقفول", "Locked")}</span>`}
              <span class="chev">${I.chevronDown}</span>
            </button>
            ${isOpen ? ch.lessons.map((l, i) => {
              const done = !!l.done;
              return `<button class="lesson ${open ? "" : "locked"} ${done ? "done" : ""}" ${open ? `data-go="#/lesson/${c.id}/${li}"` : `data-act="locked"`}>
                <span class="ic">${open ? (done ? I.check : I.play) : I.lock}</span>
                <span class="t">${l.title}</span>
                <span class="d">${l.dur}</span>
              </button>`;
            }).join("") : ""}
          </div>`;
        }).join("")}

        <div class="sec-head"><h2>${t("المحاضر", "Teacher")}</h2><button class="link" data-go="#/teacher/${tc.id}">${t("الملف", "Profile")}</button></div>
        <div class="panel">
          <div class="teacher-hero">
            <div class="avatar lg">${tc.initials}</div>
            <div class="grow">
              <h4 style="font-size:14px">${tc.name} <span class="verified">${I.checkCircle} ${t("موثّق", "Verified")}</span></h4>
              <div class="xs muted mt4">${tc.subject} · ${tc.years} ${t("سنة خبرة", "yrs exp.")}</div>
              <div class="rate-row mt8">${stars(tc.rate)} <span class="num">${tc.rate}</span> <span class="muted">· ${nf(tc.students)} ${t("طالب", "students")}</span></div>
            </div>
          </div>
        </div>

        <div class="sec-head"><h2>${t("تقييمات الطلبة", "Reviews")}</h2><span class="xs muted">${c.ratings} ${t("تقييم", "reviews")}</span></div>
        <div class="panel">
          <div class="between mb12">
            <div class="row"><span class="rate-big">${c.rating}</span><div><div>${stars(c.rating)}</div><div class="xs muted">${t("من ٥ نجوم", "out of 5")}</div></div></div>
            <span class="chip acc">${I.trend} ${t("٩٢٪ راضيين", "92% satisfied")}</span>
          </div>
          <hr class="hair">
          ${D.reviews.map(r => `<div style="padding:9px 0;border-bottom:1px solid var(--line)">
            <div class="between"><span class="strong" style="font-size:12.5px">${r.name}</span><span class="xs muted">${r.time}</span></div>
            <div class="mt4">${stars(r.stars)}</div>
            <p class="xs muted mt4" style="line-height:1.8">${r.text}</p>
          </div>`).join("")}
        </div>
        <div style="height:8px"></div>
      </div>`
    };
  }

  /* ---------- ٦ · مشغل الدرس ---------- */
  function lesson(cid, idx) {
    const c = byId(cid) || D.courses[0];
    const flat = [];
    c.chapters.forEach((ch, ci) => ch.lessons.forEach(l => flat.push({ ...l, ch: ch.title, ci })));
    const cur = flat[Math.min(Number(idx) || 0, flat.length - 1)];
    const next = flat[flat.indexOf(cur) + 1];
    const tabs = [
      ["attachments", t("مرفقات", "Files"), I.file],
      ["quiz", t("كويز", "Quiz"), I.note],
      ["notes", t("ملاحظات", "Notes"), I.note],
      ["rate", t("تقييم", "Rate"), I.star],
      ["support", t("دعم", "Support"), I.headset]
    ];

    const panel = {
      attachments: `<div class="panel">
        <div class="attach"><span class="ic">${I.file}</span><span class="t">${t("ملزمة الدرس", "Lesson booklet")}<div class="s">PDF · 2.4 MB</div></span><button class="iconbtn ghost" data-soon="تحميل المرفق">${I.download}</button></div>
        <div class="attach"><span class="ic">${I.file}</span><span class="t">${t("أسئلة الدرس", "Practice sheet")}<div class="s">PDF · 780 KB</div></span><button class="iconbtn ghost" data-soon="تحميل المرفق">${I.download}</button></div>
        <div class="attach" style="margin-bottom:0"><span class="ic">${I.note}</span><span class="t">${t("ملخص في صفحة", "One-page summary")}<div class="s">PNG · 320 KB</div></span><button class="iconbtn ghost" data-soon="تحميل المرفق">${I.download}</button></div>
      </div>`,
      quiz: `<div class="panel">
        <div class="between"><div><h4 style="font-size:14px">${D.quiz.title}</h4><div class="xs muted mt4">${D.quiz.questions.length} ${t("أسئلة", "questions")} · ${D.quiz.time}</div></div><span class="chip acc">${t("مفتوح", "Open")}</span></div>
        <button class="btn btn-primary btn-block mt12" data-go="#/quiz/${c.id}">${t("ابدأ الكويز", "Start quiz")}</button>
      </div>`,
      notes: `<div class="panel">
        <div class="between mb8"><h4 style="font-size:14px">${t("ملاحظاتي", "My notes")}</h4><span class="xs muted" id="note-saved">${t("بيتحفظ تلقائي", "Autosaved")}</span></div>
        <textarea class="textarea" id="note" placeholder="${t("اكتب ملاحظاتك على الدرس هنا…", "Write your notes here…")}">${S.notes}</textarea>
        <button class="btn btn-ghost btn-block btn-sm mt8" data-act="save-note">${t("حفظ الملاحظة", "Save note")}</button>
      </div>`,
      rate: `<div class="panel center">
        <h4 style="font-size:14px">${t("قيّم الدرس", "Rate this lesson")}</h4>
        <p class="xs muted mt4 mb12">${t("تقييمك بيساعدنا نطوّر الشرح", "Your rating helps us improve")}</p>
        <div class="rating-input" style="justify-content:center" data-act="rating">
          ${[1, 2, 3, 4, 5].map(i => `<button data-star="${i}" class="${S.rating >= i ? "on" : ""}" aria-label="${i}">${S.rating >= i ? I.starFill : I.star}</button>`).join("")}
        </div>
        <div class="xs muted mt8">${S.rating ? `${t("شكرًا — قيّمت", "Thanks — you rated")} ${S.rating}/5` : t("لسه مقيّمتش", "Not rated yet")}</div>
      </div>`,
      support: `<div class="panel">
        <div class="between"><div><h4 style="font-size:14px">${t("محتاج مساعدة؟", "Need help?")}</h4><div class="xs muted mt4">${t("فريق الدعم متاح ٩ص—٧م", "Support 9am—7pm")}</div></div><span class="chip ok">${I.headset} ${t("متاح", "Online")}</span></div>
        <div class="row mt12" style="gap:8px">
          <button class="btn btn-ghost btn-sm grow" data-go="#/support">${t("افتح الدعم", "Open support")}</button>
          <button class="btn btn-primary btn-sm grow" data-soon="محادثة مباشرة">${t("محادثة", "Chat")}</button>
        </div>
      </div>`
    }[S.lessonTab] || "";

    return {
      id: "lesson", tab: "courses",
      eyebrow: c.title, title: cur.title,
      back: `#/course/${c.id}`,
      html: `<div class="view">
        <div class="player">
          <div class="stage">
            <button class="big-play" data-act="play">${I.play}</button>
          </div>
          <div class="bar">
            <span class="num">11:20</span>
            <div class="progress"><i style="width:58%"></i></div>
            <span class="num">19:30</span>
          </div>
        </div>

        <div class="between mt12">
          <div class="grow">
            <div class="xs muted">${cur.ch} · ${t("الدرس", "Lesson")} ${flat.indexOf(cur) + 1} ${t("من", "of")} ${flat.length}</div>
            <h2 style="font-size:15px;margin-top:3px">${cur.title}</h2>
          </div>
          <span class="chip">${I.clock} ${cur.dur}</span>
        </div>

        <div class="row mt12" style="gap:8px">
          <button class="btn btn-primary grow" data-act="next-lesson" ${next ? "" : "disabled"}>
            ${next ? `${t("التالي", "Next")}: ${next.title.replace("الدرس ", "د")}` : t("مفيش دروس تانية", "No more lessons")}
          </button>
          <button class="iconbtn" data-soon="تحميل الدرس">${I.download}</button>
          <button class="iconbtn" data-soon="مشاركة الدرس">${I.share}</button>
        </div>

        <div class="tabs mt16">
          ${tabs.map(([k, label, ic]) => `<button data-lessontab="${k}" aria-pressed="${S.lessonTab === k}">${label}</button>`).join("")}
        </div>
        <div class="mt12">${panel}</div>

        <div class="sec-head"><h2>${t("دروس الكورس", "In this course")}</h2></div>
        ${c.chapters.map((ch, ci) => `<div class="chapter open">
          <div class="chapter-head" style="cursor:default"><span class="idx">${ci + 1}</span><span class="grow"><h4>${ch.title}</h4><span class="sub">${ch.lessons.length} ${t("دروس", "lessons")}</span></span></div>
          ${ch.lessons.map(l => {
            const k = flat.findIndex(f => f.title === l.title && f.ch === ch.title);
            const on = f => f.title === l.title && f.ch === ch.title;
            return `<button class="lesson ${on(cur) ? "done" : ""}" data-go="#/lesson/${c.id}/${k}">
              <span class="ic">${on(cur) ? I.play : I.play}</span><span class="t">${l.title}</span><span class="d">${l.dur}</span>
            </button>`;
          }).join("")}
        </div>`).join("")}
        <div style="height:8px"></div>
      </div>`
    };
  }

  window.VIEWS1 = { splash, auth, home, courses, course, lesson };
  window.HELP = { nf, money, priceHTML, stars, cover, courseCard, courseRow, teacherCard, byId, teacherOf, t };
})();
