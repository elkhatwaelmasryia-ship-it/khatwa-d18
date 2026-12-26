/* ============================================================
   الخطوة أكاديمي — الشاشات (٢) كويز · محاضرين · باقات · متجر · حساب · إعدادات · دعم · أدمن
   ============================================================ */
(function () {
  const D = window.DATA, I = window.ICON, H = window.HELP;
  const { t, nf, money, priceHTML, stars, cover, courseCard, courseRow, teacherCard, byId, teacherOf } = H;
  const S = window.S;

  /* ---------- ٧ · الكويز ---------- */
  function quiz(cid) {
    const Q = D.quiz, q = Q.questions[S.quiz.i], total = Q.questions.length;
    const answered = S.quiz.answers[S.quiz.i];

    if (S.quiz.done) {
      const right = Q.questions.reduce((n, qq, i) => n + (S.quiz.answers[i] === qq.correct ? 1 : 0), 0);
      const pct = Math.round((right / total) * 100);
      const R = 52, C = 2 * Math.PI * R, off = C * (1 - pct / 100);
      return {
        id: "quiz", tab: "courses",
        eyebrow: t("الكويز", "Quiz"), title: Q.title,
        back: `#/lesson/${cid}/4`,
        html: `<div class="view">
          <div class="qcard center">
            <div class="score-ring">
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="${R}" stroke="rgba(150,192,255,.16)" stroke-width="9" fill="none"/>
                <circle cx="60" cy="60" r="${R}" stroke="url(#g)" stroke-width="9" fill="none" stroke-linecap="round"
                  stroke-dasharray="${C}" stroke-dashoffset="${off}"/>
                <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stop-color="#66A4FF"/><stop offset="1" stop-color="#9CC4FF"/>
                </linearGradient></defs>
              </svg>
              <span class="val">${pct}%</span>
            </div>
            <h3 class="mt12">${pct >= 60 ? t("شغل حلو يا زياد", "Nice work, Ziad") : t("محتاج مراجعة بسيطة", "A quick review helps")}</h3>
            <p class="xs muted mt4">${right} ${t("صح من", "correct of")} ${total} · ${t("الوقت", "time")} 6:12</p>
            <div class="row mt16" style="gap:8px">
              <button class="btn btn-ghost grow btn-sm" data-act="quiz-restart">${t("أعد الكويز", "Retry")}</button>
              <button class="btn btn-primary grow btn-sm" data-go="#/course/${cid}">${t("رجوع للكورس", "Back to course")}</button>
            </div>
          </div>

          <div class="sec-head"><h2>${t("المراجعة", "Review")}</h2><span class="xs muted">${total} ${t("أسئلة", "questions")}</span></div>
          <div class="panel">
            ${Q.questions.map((qq, i) => {
              const ok = S.quiz.answers[i] === qq.correct;
              return `<div class="review-row">
                <span class="mark ${ok ? "ok" : "no"}">${ok ? "✓" : "✕"}</span>
                <span class="grow">
                  <span style="color:var(--txt)">${qq.q}</span>
                  <span class="xs muted" style="display:block;margin-top:4px">
                    ${t("إجابتك:", "Your answer:")} ${qq.opts[S.quiz.answers[i]] || "—"}
                    ${ok ? "" : ` · ${t("الصح:", "Correct:")} ${qq.opts[qq.correct]}`}
                  </span>
                </span>
              </div>`;
            }).join("")}
          </div>
          <div style="height:8px"></div>
        </div>`
      };
    }

    return {
      id: "quiz", tab: "courses",
      eyebrow: `${t("سؤال", "Question")} ${S.quiz.i + 1} ${t("من", "of")} ${total}`,
      title: Q.title,
      back: `#/lesson/${cid}/4`,
      html: `<div class="view">
        <div class="between mb12">
          <span class="chip acc">${t("الدرس", "Lesson")} 4 · ${t("الجهاز الدوري", "Circulatory")}</span>
          <span class="chip">${I.clock} ${Q.time}</span>
        </div>
        <div class="qcard">
          <div class="xs muted mb8">${t("اختر إجابة واحدة", "Choose one answer")}</div>
          <h3 style="font-size:15px;line-height:1.7">${q.q}</h3>
          <div class="mt16">
            ${q.opts.map((o, i) => `<button class="opt" data-act="answer" data-i="${i}" aria-pressed="${answered === i}">
              <span class="k">${"أبجد"[i] || i + 1}</span><span>${o}</span>
            </button>`).join("")}
          </div>
          <div class="qdots">
            ${Q.questions.map((_, i) => `<i class="${i === S.quiz.i ? "on" : ""}"></i>`).join("")}
          </div>
          <button class="btn btn-primary btn-block mt16" data-act="quiz-next" ${answered === undefined ? "disabled" : ""}>
            ${S.quiz.i === total - 1 ? t("اعرض النتيجة", "See result") : t("السؤال التالي", "Next question")}
          </button>
        </div>
        <p class="xs muted center mt12">${t("الكويز محسوب ضمن درجاتك — محاولة واحدة كل ٢٤ ساعة", "Counted toward your grade — one attempt per 24h")}</p>
      </div>`
    };
  }

  /* ---------- ٨ · المحاضرين ---------- */
  function teachers() {
    const grid = S.tview === "grid";
    return {
      id: "teachers", tab: "courses",
      eyebrow: t("الفريق", "Faculty"), title: t("المحاضرين", "Teachers"),
      html: `<div class="view">
        <div class="between mb12">
          <span class="xs muted">${D.teachers.length} ${t("محاضر", "teachers")} · ${t("كل التخصصات", "all subjects")}</span>
          <div class="seg" style="width:120px">
            <button data-tview="list" aria-pressed="${!grid}">${t("قائمة", "List")}</button>
            <button data-tview="grid" aria-pressed="${grid}">${t("شبكة", "Grid")}</button>
          </div>
        </div>
        ${grid
          ? `<div class="grid2">${D.teachers.map(x => `<button class="tcard" style="width:auto" data-go="#/teacher/${x.id}">
              <div class="avatar ring" style="width:52px;height:52px;border-radius:17px;font-size:17px">${x.initials}</div>
              <h4>${x.name}</h4><div class="sub">${x.subject}</div>
              <div class="rate">${x.rate} ★ · ${nf(x.students)}</div>
            </button>`).join("")}</div>`
          : D.teachers.map(x => `<button class="lrow" data-go="#/teacher/${x.id}">
              <span class="avatar ring" style="width:48px;height:48px;border-radius:15px">${x.initials}</span>
              <span class="grow">
                <h4>${x.name} <span class="verified">${I.checkCircle}</span></h4>
                <span class="sub">${x.subject} · ${x.tag}</span>
                <span class="sub" style="display:flex;gap:10px;margin-top:4px">
                  <span>${I.starFill.replace("<svg", '<svg style="width:10px;height:10px;vertical-align:-1px"')} ${x.rate}</span>
                  <span>${nf(x.students)} ${t("طالب", "students")}</span>
                </span>
              </span>
              <span class="chev" style="color:var(--txt-4)">${I.chevronLeft}</span>
            </button>`).join("")}
      </div>`
    };
  }

  /* ---------- ٩ · صفحة محاضر ---------- */
  function teacher(id) {
    const x = D.teachers.find(z => z.id === id) || D.teachers[0];
    const his = D.courses.filter(c => c.teacher === x.id);
    return {
      id: "teacher", tab: "courses",
      eyebrow: t("المحاضرين", "Teachers"), title: x.name, back: "#/teachers",
      html: `<div class="view">
        <div class="panel panel-glow">
          <div class="teacher-hero">
            <div class="avatar lg" style="width:72px;height:72px;border-radius:22px;font-size:24px">${x.initials}</div>
            <div class="grow">
              <h2 style="font-size:16px">${x.name}</h2>
              <div class="verified mt4">${I.checkCircle} ${t("محاضر موثّق", "Verified teacher")}</div>
              <div class="xs muted mt4">${x.subject} · ${x.tag}</div>
            </div>
          </div>
          <div class="stats" style="grid-template-columns:repeat(3,1fr)">
            <div class="stat"><b>${x.rate}</b><span>${t("التقييم", "rating")}</span></div>
            <div class="stat"><b>${nf(x.students)}</b><span>${t("طالب", "students")}</span></div>
            <div class="stat"><b>${his.length}</b><span>${t("كورسات", "courses")}</span></div>
          </div>
          <p class="bio mt12">${x.bio}</p>
          <div class="row mt12" style="gap:8px">
            <button class="btn btn-ghost btn-sm grow" data-soon="متابعة المحاضر">${t("متابعة", "Follow")}</button>
            <button class="btn btn-primary btn-sm grow" data-soon="محادثة المحاضر">${t("كلمه", "Message")}</button>
          </div>
        </div>

        <div class="sec-head"><h2>${t("كورساته", "Courses")}</h2><span class="xs muted">${his.length}</span></div>
        ${his.length ? his.map(courseRow).join("") : `<div class="empty"><div class="ic">${I.book}</div>${t("مفيش كورسات متاحة حاليًا", "No courses yet")}</div>`}

        <div class="sec-head"><h2>${t("مواعيد لايف", "Live sessions")}</h2></div>
        <div class="panel tight">
          <div class="attach" style="margin:0"><span class="ic">${I.video || I.play}</span><span class="t">${t("مراجعة الكهربية — الأحد ٨ م", "Physics review — Sun 8pm")}<div class="s">${t("حصّة مباشرة · ٩٠ دقيقة", "Live · 90 min")}</div></span><button class="btn btn-ghost btn-sm" data-soon="حجز الحصة">${t("احجز", "Join")}</button></div>
        </div>
      </div>`
    };
  }

  /* ---------- ١٠ · الباقات ---------- */
  function packages() {
    return {
      id: "packages", tab: "packages",
      eyebrow: t("العروض", "Offers"), title: t("الباقات", "Packages"),
      html: `<div class="view stagger">
        <div class="banner">
          <span class="chip solid">${t("عرض الشهر", "This month")}</span>
          <h3 class="mt8">${t("وفّر لحد ٢٥٪ لما تشترك في باقة", "Save up to 25% with a package")}</h3>
          <p>${t("الباقة بتفتح كل كورسات التخصص بسعر واحد، وبتشمل المذكرات والامتحانات.", "One price opens every course in your track, booklets and exams included.")}</p>
        </div>
        <div class="sec-head"><h2>${t("الباقات المتاحة", "Available packages")}</h2><span class="xs muted">${D.packages.length}</span></div>
        ${D.packages.map(p => `<div class="pkg">
          <div class="top">
            <div class="between">
              <h3>${p.title}</h3>
              ${p.tag ? `<span class="chip solid">${p.tag}</span>` : ""}
            </div>
            <div class="sub mt4">${p.sub}</div>
            <div class="feats">
              ${p.feats.map(f => `<div class="feat">${I.checkCircle}<span>${f}</span></div>`).join("")}
            </div>
            <div class="foot">
              <div>
                ${p.oldPrice ? `<div class="old">${nf(p.oldPrice)} ج.م</div>` : ""}
                <div class="now">${nf(p.price)}<span class="cur">ج.م</span></div>
                <div class="xs" style="color:rgba(215,232,255,.6);margin-top:2px">${p.count} ${t("كورسات · صلاحية سنة", "courses · 1 year")}</div>
              </div>
              <button class="btn btn-primary btn-sm" data-soon="شراء الباقة">${t("اشترك في الباقة", "Subscribe")}</button>
            </div>
          </div>
        </div>`).join("")}
        <div class="panel tight mt12">
          <div class="between"><span class="xs muted">${t("كل الأسعار بالجنيه المصري وتشمل ضريبة القيمة المضافة.", "All prices in EGP, VAT included.")}</span><span class="chip">${I.card} ${t("دفع آمن", "Secure")}</span></div>
        </div>
      </div>`
    };
  }

  /* ---------- ١١ · المتجر ---------- */
  function store() {
    const kinds = ["الكل", ...new Set(D.products.map(p => p.kind))];
    let list = D.products.filter(p => (S.skind || "الكل") === "الكل" || p.kind === S.skind);
    return {
      id: "store", tab: "store",
      eyebrow: t("المتجر", "Store"), title: t("المتجر", "Store"),
      html: `<div class="view">
        <div class="banner">
          <span class="chip solid">${t("توصيل للجيزة", "Delivery to Giza")}</span>
          <h3 class="mt8">${t("ملازم وأدوات الخطوة", "Booklets & gear")}</h3>
          <p>${t("اطلب الملازم والكتب وتوصلك لحد باب البيت خلال ٤٨ ساعة.", "Order booklets and books, delivered within 48 hours.")}</p>
        </div>
        <div class="filters mt12">
          ${kinds.map(k => `<button class="fchip" data-skind="${k}" aria-pressed="${(S.skind || "الكل") === k}">${k}</button>`).join("")}
        </div>
        <div class="results-meta"><span>${list.length} ${t("منتج", "items")}</span><span class="chip">${I.cart} ${S.cart}</span></div>
        <div class="grid2">
          ${list.map(p => `<div class="prod">
            <div class="ph">${I[p.icon] || I.book}</div>
            <div class="body">
              <h4>${p.name}</h4>
              <div class="xs muted mb8">${p.kind}</div>
              <div class="between">${priceHTML(p.price)}<button class="iconbtn" data-act="add-cart" data-id="${p.id}" aria-label="${t("أضف للسلة", "Add to cart")}">${I.plus}</button></div>
            </div>
          </div>`).join("")}
        </div>
        ${S.cart > 0 ? `<button class="btn btn-primary btn-block mt16" data-act="checkout">${I.cart} ${t("إتمام الطلب", "Checkout")} · ${S.cart} ${t("قطعة", "items")}</button>` : ""}
        <div style="height:8px"></div>
      </div>`
    };
  }

  /* ---------- ١٢ · الحساب ---------- */
  function account() {
    const mine = D.courses.filter(c => S.subscribed[c.id]);
    const row = (ic, label, val, go) => `<button class="menu-row" ${go ? `data-go="${go}"` : ""}>
      <span class="ic">${ic}</span><span class="t">${label}</span><span class="v">${val || ""}</span><span class="chev">${I.chevronLeft}</span>
    </button>`;
    return {
      id: "account", tab: "account",
      eyebrow: t("حسابي", "Account"), title: t("حسابي", "Account"),
      html: `<div class="view stagger">
        <div class="panel">
          <div class="profile-card">
            <div class="avatar lg">${D.user.initials}</div>
            <div class="grow">
              <h2 style="font-size:16px">${D.user.name}</h2>
              <div class="xs muted mt4">${D.user.grade}</div>
              <div class="row mt8" style="gap:6px">
                <span class="chip acc">${D.user.role}</span>
                <span class="chip">${t("كود", "ID")} ${D.user.code}</span>
              </div>
            </div>
          </div>
          <div class="stats" style="grid-template-columns:repeat(3,1fr)">
            <div class="stat"><b>${mine.length}</b><span>${t("كورس مشترك", "courses")}</span></div>
            <div class="stat"><b>${D.user.points}</b><span>${t("نقطة", "points")}</span></div>
            <div class="stat"><b>${D.user.streak}</b><span>${t("يوم متواصل", "day streak")}</span></div>
          </div>
        </div>

        <div class="sec-head"><h2>${t("التعلّم", "Learning")}</h2></div>
        <div class="menu">
          ${row(I.book, t("كورساتي", "My courses"), mine.length, "#/my-courses")}
          ${row(I.bookmark, t("المحفوظات", "Saved"), Object.keys(S.saved).filter(k => S.saved[k]).length, "#/saved")}
          ${row(I.note, t("الإشعارات", "Notifications"), D.notifications.filter(n => n.unread).length, "#/notifications")}
          ${row(I.wallet, t("المحفظة", "Wallet"), `${nf(D.wallet.balance)} ج.م`, "#/wallet")}
        </div>

        <div class="sec-head"><h2>${t("المنصة", "Platform")}</h2></div>
        <div class="menu">
          ${row(I.settings, t("الإعدادات", "Settings"), "", "#/settings")}
          ${row(I.headset, t("الدعم الفني", "Support"), "", "#/support")}
          ${row(I.chart, t("لوحة الأدمن", "Admin panel"), "", "#/admin")}
          ${row(I.share, t("ادعُ صديق", "Invite a friend"), "", "")}
        </div>

        <div class="menu mt12">
          <button class="menu-row" data-go="#/auth"><span class="ic" style="color:#FFB4B4;background:rgba(255,110,110,.1);border-color:rgba(255,110,110,.2)">${I.logout}</span><span class="t">${t("تسجيل الخروج", "Sign out")}</span></button>
        </div>

        <div class="foot">
          <div class="plate"><img src="logo-mark.png" alt=""></div>
          <div class="line">${D.academy.line}</div>
          <div>${t("الإصدار", "Version")} 1.0 · ${t("نموذج تصميم", "design prototype")}</div>
        </div>
      </div>`
    };
  }

  /* ---------- ١٣ · كورساتي ---------- */
  function myCourses() {
    const mine = D.courses.filter(c => S.subscribed[c.id]);
    return {
      id: "my-courses", tab: "account",
      eyebrow: t("حسابي", "Account"), title: t("كورساتي", "My courses"), back: "#/account",
      html: `<div class="view">
        <div class="stats" style="grid-template-columns:repeat(3,1fr);margin-bottom:14px">
          <div class="stat"><b>${mine.length}</b><span>${t("كورس", "courses")}</span></div>
          <div class="stat"><b>${mine.reduce((n, c) => n + c.progress, 0) / Math.max(mine.length, 1) | 0}%</b><span>${t("متوسط التقدم", "avg progress")}</span></div>
          <div class="stat"><b>${D.user.lessons}</b><span>${t("درس مكتمل", "done")}</span></div>
        </div>
        ${mine.map(c => `<div class="panel tight mb12">
          <div class="row">
            <span class="thumb" style="width:72px;height:72px;border-radius:12px;overflow:hidden;flex:0 0 auto">${cover(c, "")}</span>
            <div class="grow">
              <h4 style="font-size:13px">${c.title}</h4>
              <div class="xs muted mt4">${teacherOf(c).name}</div>
              <div class="row mt8" style="gap:8px">
                <div class="progress sm"><i style="width:${c.progress}%"></i></div>
                <span class="xs num muted">${c.progress}%</span>
              </div>
            </div>
          </div>
          <div class="row mt12" style="gap:8px">
            <button class="btn btn-primary btn-sm grow" data-go="#/lesson/${c.id}/0">${I.play} ${t("كمّل", "Resume")}</button>
            <button class="btn btn-quiet btn-sm" data-go="#/course/${c.id}">${t("التفاصيل", "Details")}</button>
          </div>
        </div>`).join("")}
        <div class="sec-head"><h2>${t("اقتراحات ليك", "Suggested")}</h2></div>
        ${D.courses.filter(c => !S.subscribed[c.id]).slice(0, 2).map(courseRow).join("")}
      </div>`
    };
  }

  /* ---------- ١٤ · المحفوظات ---------- */
  function savedPage() {
    const list = D.courses.filter(c => S.saved[c.id]);
    return {
      id: "saved", tab: "account",
      eyebrow: t("حسابي", "Account"), title: t("المحفوظات", "Saved"), back: "#/account",
      html: `<div class="view">
        ${list.length ? list.map(courseRow).join("") : `<div class="empty"><div class="ic">${I.bookmark}</div>${t("مفيش كورسات محفوظة", "Nothing saved yet")}</div>`}
        <div class="panel tight mt12"><div class="between"><span class="xs muted">${t("المحفوظات بتتزامن مع حسابك على كل الأجهزة.", "Saved items sync across your devices.")}</span><span class="chip">${I.shield} ${t("متزامن", "Synced")}</span></div></div>
      </div>`
    };
  }

  /* ---------- ١٥ · الإشعارات ---------- */
  function notifications() {
    return {
      id: "notifications", tab: "account",
      eyebrow: t("حسابي", "Account"), title: t("الإشعارات", "Notifications"), back: "#/account",
      html: `<div class="view">
        <div class="between mb12">
          <span class="xs muted">${D.notifications.filter(n => n.unread).length} ${t("جديد", "new")}</span>
          <button class="btn btn-quiet btn-sm" data-act="read-all">${t("تحديد الكل كمقروء", "Mark all read")}</button>
        </div>
        ${D.notifications.map(n => `<div class="panel tight mb8" style="${n.unread ? "border-color:var(--line-2)" : "opacity:.72"}">
          <div class="row" style="align-items:flex-start">
            <span class="ic" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:rgba(46,114,219,.14);border:1px solid var(--line);color:var(--acc-3);flex:0 0 auto">${I.bell}</span>
            <div class="grow">
              <div class="between"><span class="strong" style="font-size:12.5px">${n.title}</span><span class="xs muted">${n.time}</span></div>
              <p class="xs muted mt4" style="line-height:1.75">${n.body}</p>
            </div>
            ${n.unread ? `<span class="badge-dot" style="position:static;width:7px;height:7px;border-radius:50%;background:var(--acc-2);flex:0 0 auto;margin-top:6px"></span>` : ""}
          </div>
        </div>`).join("")}
      </div>`
    };
  }

  /* ---------- ١٦ · المحفظة ---------- */
  function wallet() {
    return {
      id: "wallet", tab: "account",
      eyebrow: t("حسابي", "Account"), title: t("المحفظة", "Wallet"), back: "#/account",
      html: `<div class="view">
        <div class="wallet-card">
          <div class="xs" style="color:rgba(215,232,255,.72)">${t("رصيد المحفظة", "Wallet balance")}</div>
          <div class="bal mt4">${nf(D.wallet.balance)}<span class="cur">ج.م</span></div>
          <div class="row mt16" style="gap:8px">
            <button class="btn btn-primary btn-sm grow" data-soon="شحن الرصيد">${t("شحن الرصيد", "Top up")}</button>
            <button class="btn btn-ghost btn-sm grow" data-soon="تحويل رصيد">${t("تحويل", "Transfer")}</button>
          </div>
        </div>
        <div class="sec-head"><h2>${t("آخر العمليات", "Recent activity")}</h2><span class="xs muted">${D.wallet.tx.length}</span></div>
        <div class="panel">
          ${D.wallet.tx.map(x => `<div class="between" style="padding:10px 0;border-bottom:1px solid var(--line)">
            <div><div style="font-size:12.5px">${x.label}</div><div class="xs muted mt4">${x.time}</div></div>
            <span class="num" style="font-size:12.5px;font-weight:700;color:${x.amount > 0 ? "#BFE4FF" : "var(--txt-2)"}">${x.amount > 0 ? "+" : ""}${nf(x.amount)} ${t("ج.م", "EGP")}</span>
          </div>`).join("")}
        </div>
        <div class="panel tight mt12"><div class="between"><span class="xs muted">${t("طرق الدفع المتاحة", "Payment methods")}</span><span class="chip">${I.card} ${t("فودافون كاش · فيزا · إنستاباي", "Vodafone · Visa · InstaPay")}</span></div></div>
      </div>`
    };
  }

  /* ---------- ١٧ · الإعدادات ---------- */
  function settings() {
    const accents = [
      ["#2E72DB", "#66A4FF", "#9CC4FF", t("أزرق ملكي", "Royal")],
      ["#1B4FC4", "#5B87F0", "#9DB6FF", t("كوبالت", "Cobalt")],
      ["#2E9BE6", "#6FC4FF", "#A8E0FF", t("سماوي", "Sky")],
      ["#4A5BE0", "#8A97FF", "#BCC4FF", t("نيلي", "Indigo")],
      ["#1597B8", "#4FCBE4", "#9DEAF8", t("فيروزي", "Teal")],
      ["#6FA8FF", "#A8C8FF", "#D6E5FF", t("جليدي", "Ice")]
    ];
    const sw = accents.map(([a, b, c, label]) => `<button class="swatch" title="${label}" data-accent="${a}|${b}|${c}" aria-pressed="${S.accent === a}" style="background:linear-gradient(140deg,${b},${a})"></button>`).join("");
    return {
      id: "settings", tab: "account",
      eyebrow: t("حسابي", "Account"), title: t("الإعدادات", "Settings"), back: "#/account",
      html: `<div class="view">
        <div class="sec-head" style="margin-top:0"><h2>${t("المظهر", "Appearance")}</h2></div>
        <div class="panel">
          <div class="setting">
            <span class="ic" style="width:34px;height:34px;border-radius:11px;display:grid;place-items:center;background:rgba(46,114,219,.14);border:1px solid var(--line);color:var(--acc-3)">${S.theme === "dark" ? I.moon : I.sun}</span>
            <span class="t">${t("الوضع الداكن", "Dark mode")}<span class="s">${t("أزرق غامق افتراضي", "Deep blue by default")}</span></span>
            <button class="switch" data-act="theme" aria-checked="${S.theme === "dark"}" role="switch"><i></i></button>
          </div>
          <div class="setting" style="display:block">
            <div class="between"><span class="t">${t("لون الأكسنت", "Accent colour")}<span class="s">${t("كل الألوان داخل عائلة الأزرق", "All within the blue family")}</span></span></div>
            <div class="swatches mt12">${sw}</div>
          </div>
          <div class="setting">
            <span class="t">${t("اللغة", "Language")}</span>
            <div class="langseg">
              <button data-lang="ar" aria-pressed="${S.lang === "ar"}">عربي</button>
              <button data-lang="en" aria-pressed="${S.lang === "en"}">EN</button>
            </div>
          </div>
        </div>

        <div class="sec-head"><h2>${t("التشغيل", "Playback")}</h2></div>
        <div class="panel">
          <div class="setting"><span class="t">${t("تشغيل تلقائي للدرس التالي", "Autoplay next lesson")}</span><button class="switch" data-toggle="autoplay" aria-checked="true" role="switch"><i></i></button></div>
          <div class="setting"><span class="t">${t("جودة عالية على الواي فاي", "HD on Wi-Fi")}</span><button class="switch" data-toggle="hd" aria-checked="true" role="switch"><i></i></button></div>
          <div class="setting"><span class="t">${t("إشعارات الدروس الجديدة", "New lesson alerts")}</span><button class="switch" data-toggle="notify" aria-checked="true" role="switch"><i></i></button></div>
        </div>

        <div class="sec-head"><h2>${t("الحساب", "Account")}</h2></div>
        <div class="menu">
          <button class="menu-row" data-soon="تعديل البيانات"><span class="ic">${I.user}</span><span class="t">${t("بياناتي", "My details")}</span><span class="chev">${I.chevronLeft}</span></button>
          <button class="menu-row" data-soon="تغيير كلمة السر"><span class="ic">${I.shield}</span><span class="t">${t("كلمة السر والأمان", "Password & security")}</span><span class="chev">${I.chevronLeft}</span></button>
          <button class="menu-row" data-soon="حذف الحساب"><span class="ic" style="color:#FFB4B4;background:rgba(255,110,110,.1);border-color:rgba(255,110,110,.2)">${I.trash}</span><span class="t">${t("حذف الحساب", "Delete account")}</span><span class="chev">${I.chevronLeft}</span></button>
        </div>

        <div class="panel tight mt16"><div class="between"><span class="xs muted">${t("الإصدار 1.0 · نموذج تصميم ببيانات تجريبية", "v1.0 · design prototype, demo data")}</span><span class="chip acc">d18</span></div></div>
      </div>`
    };
  }

  /* ---------- ١٨ · الدعم ---------- */
  function support() {
    const faqs = [
      [t("إزاي أشترك في كورس؟", "How do I subscribe?"), t("افتح صفحة الكورس واضغط «اشترك في الكورس»، وبعد الدفع بتفتح كل الفصول فورًا.", "Open the course page and tap Subscribe; all chapters unlock right after payment.")],
      [t("الفيديو بيقطع عندي", "Video keeps buffering"), t("جرّب تقليل الجودة من إعدادات المشغل، أو شغّل على الواي فاي. لو المشكلة مستمرة كلمنا على الدعم.", "Lower the player quality or switch to Wi-Fi; if it persists, contact support.")],
      [t("إزاي أحصل على المذكرة المطبوعة؟", "How do I get the printed booklet?"), t("الملازم بتتطلب من المتجر وتوصلك خلال ٤٨ ساعة على عنوانك في الجيزة.", "Order from the store; delivered within 48 hours to your Giza address.")],
      [t("نقاط الخطوة بتتحول لكورس إزاي؟", "How do Step points work?"), t("كل فيديو بنسبة مشاهدة ٩٠٪ بيدي نقطتين، و٣٦٥ نقطة = كورس مجاني.", "2 points per video watched 90%+, and 365 points = one free course.")]
    ];
    return {
      id: "support", tab: "account",
      eyebrow: t("المساعدة", "Help"), title: t("الدعم الفني", "Support"), back: "#/account",
      html: `<div class="view">
        <div class="panel support-hero">
          <div class="ring">${I.headset}</div>
          <h3>${t("إحنا معاك", "We're here")}</h3>
          <p class="xs muted mt4">${t("فريق الدعم متاح من السبت للخميس، ٩ ص — ٧ م.", "Support is available Sat–Thu, 9am–7pm.")}</p>
          <div class="row mt16" style="gap:8px">
            <button class="btn btn-primary btn-sm grow" data-soon="محادثة الدعم">${t("محادثة", "Chat")}</button>
            <button class="btn btn-ghost btn-sm grow" data-soon="اتصال بالدعم">${t("اتصال", "Call")}</button>
          </div>
        </div>

        <div class="sec-head"><h2>${t("قنوات التواصل", "Contact")}</h2></div>
        <div class="menu">
          <button class="menu-row" data-soon="اتصال"><span class="ic">${I.headset}</span><span class="t">${t("الدعم الفني", "Support line")}</span><span class="v num num-ltr">${D.academy.support}</span></button>
          <button class="menu-row" data-soon="واتساب"><span class="ic">${I.share}</span><span class="t">WhatsApp</span><span class="v num num-ltr">${D.academy.phone}</span></button>
          <button class="menu-row" data-soon="بريد"><span class="ic">${I.file}</span><span class="t">${t("البريد", "Email")}</span><span class="v">${D.academy.email}</span></button>
        </div>

        <div class="sec-head"><h2>${t("أسئلة متكررة", "FAQ")}</h2></div>
        ${faqs.map(([q, a], i) => `<div class="faq ${S.faqOpen === i ? "open" : ""}">
          <button data-faq="${i}"><span class="grow">${q}</span><span class="chev" style="transform:rotate(${S.faqOpen === i ? 180 : 0}deg);transition:.2s">${I.chevronDown}</span></button>
          <div class="a">${a}</div>
        </div>`).join("")}
        <p class="xs muted center mt16">${D.academy.address} · ${D.academy.hours}</p>
      </div>`
    };
  }

  /* ---------- ١٩ · لوحة الأدمن ---------- */
  function admin() {
    const max = Math.max(...D.admin.months.map(m => m.v));
    return {
      id: "admin", tab: "account",
      eyebrow: t("إدارة", "Admin"), title: t("لوحة الأدمن", "Admin panel"), back: "#/account",
      html: `<div class="view stagger">
        <div class="between mb12">
          <span class="xs muted">${t("ديسمبر ٢٠٢٦ · بيانات تجريبية", "Dec 2026 · demo data")}</span>
          <span class="chip ok">${I.shield} ${t("أدمن", "Admin")}</span>
        </div>
        <div class="kpis">
          ${D.admin.kpis.map(k => `<div class="kpi">
            <div class="lbl">${k.label}</div>
            <div class="val">${k.value}${k.unit ? `<span class="xs muted" style="font-weight:600"> ${k.unit}</span>` : ""}</div>
            <div class="delta ${k.down ? "down" : ""}">${k.delta} ${t("عن الشهر اللي فات", "vs last month")}</div>
          </div>`).join("")}
        </div>

        <div class="sec-head"><h2>${t("الإيرادات", "Revenue")}</h2><span class="xs muted">${t("٦ شهور", "6 months")}</span></div>
        <div class="panel">
          <div class="between mb8">
            <div><div class="xs muted">${t("إجمالي الربع", "Quarter total")}</div><div style="font-size:17px;font-weight:700">1,284,900 <span class="xs muted">ج.م</span></div></div>
            <span class="chip acc">${I.trend} +14.2%</span>
          </div>
          <div class="chart">
            ${D.admin.months.map((m, i) => `<div class="bar ${i === D.admin.months.length - 1 ? "peak" : ""}">
              <i style="height:${(m.v / max) * 100}%;animation-delay:${i * .06}s"></i><span>${m.m}</span>
            </div>`).join("")}
          </div>
        </div>

        <div class="sec-head"><h2>${t("آخر الطلاب", "Recent students")}</h2><button class="link" data-soon="كل الطلاب">${t("الكل", "All")}</button></div>
        <div class="panel tight">
          <table class="tbl">
            <thead><tr><th>${t("الطالب", "Student")}</th><th>${t("الكورس", "Course")}</th><th>${t("الحالة", "Status")}</th><th>${t("دفع", "Paid")}</th></tr></thead>
            <tbody>
              ${D.admin.students.map(s => `<tr>
                <td><span class="who"><span class="avatar sm" style="width:24px;height:24px;border-radius:8px;font-size:9px">${s.name.slice(0, 1)}</span>${s.name}</span><span class="xs muted" style="display:block;margin-inline-start:31px">${s.grade}</span></td>
                <td>${s.course}</td>
                <td><span class="pill">${s.status}</span></td>
                <td class="num">${s.paid}</td>
              </tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div class="sec-head"><h2>${t("إجراءات سريعة", "Quick actions")}</h2></div>
        <div class="grid2">
          <button class="btn btn-ghost btn-sm" data-soon="إضافة كورس">${I.plus} ${t("كورس جديد", "New course")}</button>
          <button class="btn btn-ghost btn-sm" data-soon="إرسال إشعار">${I.bell} ${t("إشعار جماعي", "Broadcast")}</button>
          <button class="btn btn-ghost btn-sm" data-soon="تقرير المبيعات">${I.chart} ${t("تقرير", "Report")}</button>
          <button class="btn btn-ghost btn-sm" data-soon="إدارة الكوبونات">${I.card} ${t("كوبونات", "Coupons")}</button>
        </div>
        <div style="height:8px"></div>
      </div>`
    };
  }

  window.VIEWS2 = { quiz, teachers, teacher, packages, store, account, myCourses, savedPage, notifications, wallet, settings, support, admin };
})();
