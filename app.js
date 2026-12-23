/* ==========================================================
   Interactive Website Engine — Computer Architecture AR/EN
   Zero dependencies, works 100% offline in any modern browser
   ========================================================== */

(function () {
  const LS_KEY = 'ca_guide_state_v1';
  let state = {
    view: 'home',
    done: {},         // { 'ch1-s1': true }
    quizAnswers: {},  // { qId: chosenIndex }
    quizMode: 'instant', // 'instant' | 'exam'
    quizFilter: { ch: 'all', type: 'all', diff: 'all' },
    dark: false,
    fontSize: 16
  };

  try {
    const saved = JSON.parse(localStorage.getItem(LS_KEY) || '{}');
    state = { ...state, ...saved, quizFilter: { ...state.quizFilter, ...(saved.quizFilter || {}) } };
  } catch (e) {}

  function save() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {}
  }

  // Apply theme & font size
  if (state.dark) document.body.classList.add('dark');
  document.documentElement.style.setProperty('--font-size', state.fontSize + 'px');

  const viewEl = document.getElementById('view');
  const searchResultsEl = document.getElementById('searchResults');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');

  // Helper counts
  const allSections = () => window.CHAPTERS.flatMap(c => c.sections.map(s => ({ ...s, chId: c.id, chNum: c.num })));

  function updateProgress() {
    const secs = allSections();
    const doneCount = secs.filter(s => state.done[s.id]).length;
    const pct = secs.length ? Math.round((doneCount / secs.length) * 100) : 0;
    const pText = document.getElementById('progressText');
    const pFill = document.getElementById('progressFill');
    if (pText) pText.textContent = `${doneCount} / ${secs.length} (${pct}%)`;
    if (pFill) pFill.style.width = pct + '%';

    // Update sidebar chapter badges
    window.CHAPTERS.forEach(c => {
      const b = document.getElementById(`badge-${c.id}`);
      if (!b) return;
      const d = c.sections.filter(s => state.done[s.id]).length;
      b.textContent = `${d}/${c.sections.length}`;
    });
  }

  function setActiveNav(v) {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === v);
    });
  }

  function closeMobileMenu() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
  }

  function navigate(v, scrollTarget) {
    state.view = v;
    save();
    setActiveNav(v);
    searchResultsEl.classList.add('hidden');
    closeMobileMenu();
    if (v === 'home') renderHome();
    else if (v === 'ch1' || v === 'ch2' || v === 'ch3') renderChapter(v);
    else if (v === 'labs') renderLabs();
    else if (v === 'quiz') renderQuiz();
    else if (v === 'flashcards') renderFlashcards();
    else if (v === 'cheatsheet') renderCheatsheet();

    if (scrollTarget) {
      setTimeout(() => {
        const el = document.getElementById(scrollTarget);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    updateProgress();
  }

  window.navigate = navigate;

  /* ==================== HOME DASHBOARD ==================== */
  function renderHome() {
    const secs = allSections();
    const doneCount = secs.filter(s => state.done[s.id]).length;
    const answered = Object.keys(state.quizAnswers).length;
    const correct = window.QUESTIONS.filter(q => state.quizAnswers[q.id] === q.ans).length;

    viewEl.innerHTML = `
      <section class="hero">
        <h2>دليل التقفيل الشامل — <span class="en">Computer Architecture</span></h2>
        <p>ملخص ذكي متداخل <strong>عربي + <span class="en">English</span></strong> لـ <strong>113 سلايد</strong> كاملة (M. Morris Mano): شروحات مبسّطة، رسومات هندسية تفاعلية، حل كل الأمثلة غير المحلولة، <strong>60 سؤال امتحاني</strong>، <strong>30 فلاش كارد</strong>، ومعامل محاكاة حية!</p>
        <div class="hero-actions">
          <button class="btn btn-white" onclick="navigate('ch1')">🚀 ابدأ المذاكرة — Chapter 1</button>
          <button class="btn btn-glass" onclick="navigate('quiz')">📝 اختبر نفسك (60 سؤال)</button>
          <button class="btn btn-glass" onclick="navigate('labs')">🧪 المعامل التفاعلية</button>
          <a class="btn btn-glass" href="Computer_Architecture_Complete_Guide_AR_EN.pdf" target="_blank" style="text-decoration:none;">📄 فتح نسخة الـ PDF</a>
        </div>
      </section>

      <div class="stats-grid">
        <div class="stat-card"><div class="stat-num">${doneCount}/${secs.length}</div><div class="stat-label">أجزاء تم إنجازها ✅</div></div>
        <div class="stat-card"><div class="stat-num">${correct}/${answered || 0}</div><div class="stat-label">نتيجتك في الأسئلة 🎯</div></div>
        <div class="stat-card"><div class="stat-num">60</div><div class="stat-label">سؤال امتحاني محلول 📝</div></div>
        <div class="stat-card"><div class="stat-num">4</div><div class="stat-label">معامل محاكاة تفاعلية 🧪</div></div>
      </div>

      <div class="chapters-grid">
        ${window.CHAPTERS.map(c => {
          const d = c.sections.filter(s => state.done[s.id]).length;
          return `
            <div class="ch-card ${c.cssClass}">
              <div class="ch-tag">CHAPTER ${c.num} • ${c.slides}</div>
              <h3>${c.titleAr}<br><small style="color:var(--text-muted);font-weight:600;" class="en">${c.titleEn}</small></h3>
              <p>${c.desc}</p>
              <div style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">التقدم: ${d}/${c.sections.length} أقسام</div>
              <div class="ch-card-actions">
                <button class="btn btn-primary" onclick="navigate('${c.id}')">ذاكر الشابتر</button>
                <button class="btn btn-outline" onclick="openChapterQuiz(${c.num})">أسئلة (${window.QUESTIONS.filter(q=>q.ch===c.num).length})</button>
              </div>
            </div>`;
        }).join('')}
      </div>

      <div class="section-card">
        <div class="section-head"><h3>🗺️ خطة المذاكرة السريعة لتقفيل الامتحان</h3></div>
        <ol class="bullet-list">
          <li><strong>الخطوة 1:</strong> اقرأ ملخص كل شابتر وركّز على الصناديق الصفراء <strong>(⚠️ تريكات الامتحان)</strong> والخضراء <strong>(✅ حل الأمثلة)</strong> — ثم علّم على زر "تمت المذاكرة".</li>
          <li><strong>الخطوة 2:</strong> جرّب <strong>المعامل التفاعلية</strong>: افهم الـ Shift/Overflow، واحسب MUX Bus، وفكّ شفرة أي Hex Instruction بضغطة زر.</li>
          <li><strong>الخطوة 3:</strong> راجع الـ <strong>Flashcards</strong> (30 كارت للمراجعة السريعة) وورقة <strong>الـ Cheatsheet</strong>.</li>
          <li><strong>الخطوة 4:</strong> ادخل <strong>بنك الأسئلة (60 سؤال)</strong> بوضع <span class="en">Exam Mode</span> وراجع إجاباتك الخاطئة — مبروك الـ Full Mark! 🎓</li>
        </ol>
      </div>
    `;
  }

  window.openChapterQuiz = function (chNum) {
    state.quizFilter = { ch: String(chNum), type: 'all', diff: 'all' };
    navigate('quiz');
  };

  /* ==================== CHAPTER VIEW ==================== */
  function renderChapter(chId) {
    const ch = window.CHAPTERS.find(c => c.id === chId);
    if (!ch) return;
    const chIdx = window.CHAPTERS.findIndex(c => c.id === chId);
    const prevCh = window.CHAPTERS[chIdx - 1];
    const nextCh = window.CHAPTERS[chIdx + 1];

    viewEl.innerHTML = `
      <div class="chapter-header ${ch.cssClass}">
        <div class="ch-tag" style="margin-bottom:0.2rem;">CHAPTER ${ch.num} • ${ch.slides}</div>
        <h2>${ch.titleAr}</h2>
        <p class="sub"><span class="en">${ch.titleEn}</span> — ${ch.desc}</p>
        <div class="topic-pills">
          ${ch.sections.map(s => `<a class="topic-pill" href="#${s.id}">${s.title.split('.')[0]}. ${s.titleEn}</a>`).join('')}
        </div>
      </div>

      ${ch.sections.map(s => {
        const checked = !!state.done[s.id];
        return `
          <article class="section-card" id="${s.id}">
            <div class="section-head">
              <div>
                <h3>${s.title}</h3>
                <div style="margin-top:0.25rem;display:flex;gap:0.4rem;flex-wrap:wrap;align-items:center;">
                  <span class="en" style="font-size:0.84rem;color:var(--text-muted);font-weight:600;">${s.titleEn}</span>
                  <span class="slide-ref">${s.ref}</span>
                </div>
              </div>
              <button class="done-toggle ${checked ? 'checked' : ''}" onclick="toggleDone('${s.id}', this)">
                ${checked ? '✅ تم الإنجاز' : '☐ علّم كمكتمل'}
              </button>
            </div>
            ${s.html}
          </article>`;
      }).join('')}

      <div class="section-card" style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:0.7rem;align-items:center;">
        <div>
          <strong>جاهز تختبر فهمك في Chapter ${ch.num}؟</strong><br>
          <span style="font-size:0.86rem;color:var(--text-muted);">في 20 سؤال متنوّع (MCQ, T/F, Calc) بالشرح العربي والإنجليزي!</span>
        </div>
        <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
          <button class="btn btn-accent" onclick="openChapterQuiz(${ch.num})">📝 حل أسئلة Chapter ${ch.num}</button>
          ${prevCh ? `<button class="btn btn-outline" onclick="navigate('${prevCh.id}')">→ السابق: Ch ${prevCh.num}</button>` : ''}
          ${nextCh ? `<button class="btn btn-primary" onclick="navigate('${nextCh.id}')">التالي: Ch ${nextCh.num} ←</button>` : `<button class="btn btn-primary" onclick="navigate('labs')">المعامل التفاعلية ←</button>`}
        </div>
      </div>
    `;
  }

  window.toggleDone = function (secId, btn) {
    state.done[secId] = !state.done[secId];
    save();
    const checked = state.done[secId];
    btn.classList.toggle('checked', checked);
    btn.innerHTML = checked ? '✅ تم الإنجاز' : '☐ علّم كمكتمل';
    updateProgress();
  };

  /* ==================== INTERACTIVE LABS ==================== */
  let labA = [1,1,0,1,1,1,0,1]; // default Slide 46!
  let labB = [1,0,1,1,0,1,0,0];

  function toBinStr(arr) { return arr.join(''); }
  function toSigned(arr) {
    let v = parseInt(toBinStr(arr), 2);
    return v >= 128 ? v - 256 : v;
  }

  function renderLabs() {
    viewEl.innerHTML = `
      <div class="chapter-header ch2">
        <h2>🧪 المعامل التفاعلية <span class="en">(Interactive Architecture Labs)</span></h2>
        <p class="sub">جرّب القوانين والدوائر بنفسك عشان تحل مسائل التتبع والـ Design في الامتحان من غير ما تحفظ حفظ أعمى!</p>
      </div>

      <!-- Lab 1: Logic & Shift Simulator -->
      <div class="lab-card">
        <h3>1. محاكي العمليات المنطقية والإزاحة <span class="en">(8-bit Logic &amp; Shift Simulator)</span></h3>
        <p style="font-size:0.9rem;color:var(--text-muted);margin:0 0 0.7rem;">اضغط على أي بت لتبديله بين <code>0</code> و <code>1</code>، وجرّب عمليات Bit Manipulation والإزاحة الثلاثة (البداية مضبوطة على مثال Slide 46: <code>11011101</code>!):</p>
        <div id="bitSimArea"></div>
        <div class="lab-btns">
          <button class="btn btn-primary" onclick="runBitOp('sset')">Selective-Set (A∨B)</button>
          <button class="btn btn-primary" onclick="runBitOp('scomp')">Selective-Comp (A⊕B)</button>
          <button class="btn btn-primary" onclick="runBitOp('sclr')">Selective-Clear (A∧B')</button>
          <button class="btn btn-primary" onclick="runBitOp('mask')">Mask (A∧B)</button>
          <button class="btn btn-accent" onclick="runBitOp('shr')">shr A (Logical →)</button>
          <button class="btn btn-accent" onclick="runBitOp('shl')">shl A (Logical ←)</button>
          <button class="btn btn-accent" onclick="runBitOp('cir')">cir A (Circular →)</button>
          <button class="btn btn-accent" onclick="runBitOp('cil')">cil A (Circular ←)</button>
          <button class="btn btn-outline" onclick="runBitOp('ashr')">ashr A (Arith →)</button>
          <button class="btn btn-outline" onclick="runBitOp('ashl')">ashl A (Arith ← + V)</button>
          <button class="btn btn-outline" onclick="applyLabResult()">⬆️ اجعل النتيجة هي A الجديدة</button>
        </div>
        <div class="lab-output" id="bitSimOut">اختر أي عملية بالأعلى لمشاهدة النتيجة والخطوات وشرط الـ Overflow!</div>
      </div>

      <!-- Lab 2: Bus & RAM Calculator -->
      <div class="lab-card">
        <h3>2. حاسبة الناقل المشترك والذاكرة <span class="en">(MUX Bus &amp; RAM Calculator)</span></h3>
        <div class="two-col">
          <div class="mini-card">
            <h4>Common Bus with Multiplexers (Slide 19)</h4>
            <div class="input-row">
              <div class="field"><label>عدد المسجلات (R)</label><input id="busR" type="number" min="2" max="1024" value="32" oninput="calcBus()"></div>
              <div class="field"><label>حجم المسجل (B bits)</label><input id="busB" type="number" min="1" max="256" value="64" oninput="calcBus()"></div>
            </div>
            <div class="result-grid" id="busRes"></div>
          </div>
          <div class="mini-card">
            <h4>RAM Unit Dimensions (Slide 21)</h4>
            <div class="input-row">
              <div class="field"><label>عدد الكلمات (r words)</label><input id="ramW" type="number" min="2" value="4096" oninput="calcRam()"></div>
              <div class="field"><label>طول الكلمة (n bits)</label><input id="ramN" type="number" min="1" value="16" oninput="calcRam()"></div>
            </div>
            <div class="result-grid" id="ramRes"></div>
          </div>
        </div>
      </div>

      <!-- Lab 3: Basic Computer Hex Instruction Decoder -->
      <div class="lab-card">
        <h3>3. مفكّك شفرات تعليمات Basic Computer <span class="en">(Hex Instruction Decoder)</span></h3>
        <p style="font-size:0.9rem;color:var(--text-muted);margin:0 0 0.6rem;">اكتب أي كود تعليمة من 4 خانات Hex (مثل أمثلة المنهج بالأسفل) لتشوف تحليلها الكامل بالثنائي والـ RTL:</p>
        <div class="input-row">
          <div class="field"><label>Hex Code (4 digits)</label><input id="hexIn" maxlength="4" value="2107" oninput="decodeHex()" style="text-transform:uppercase;"></div>
          <div class="lab-btns" style="margin:0;">
            ${['2107','A350','1106','5135','610A','7200','7004','7001','F800','F200'].map(h =>
              `<button class="icon-btn" onclick="document.getElementById('hexIn').value='${h}';decodeHex()"><code>${h}</code></button>`
            ).join('')}
          </div>
        </div>
        <div class="lab-output" id="hexOut"></div>
      </div>

      <!-- Lab 4: 4-bit ALSU Simulator -->
      <div class="lab-card">
        <h3>4. محاكي وحدة ALSU <span class="en">(4-bit Arithmetic Logic Shift Unit)</span></h3>
        <div class="input-row">
          <div class="field"><label>S3</label><select id="alS3" onchange="calcALSU()"><option>0</option><option>1</option></select></div>
          <div class="field"><label>S2</label><select id="alS2" onchange="calcALSU()"><option>0</option><option>1</option></select></div>
          <div class="field"><label>S1</label><select id="alS1" onchange="calcALSU()"><option>0</option><option>1</option></select></div>
          <div class="field"><label>S0</label><select id="alS0" onchange="calcALSU()"><option>0</option><option>1</option></select></div>
          <div class="field"><label>Cin</label><select id="alCin" onchange="calcALSU()"><option>0</option><option>1</option></select></div>
          <div class="field"><label>A (0–15)</label><input id="alA" type="number" min="0" max="15" value="10" oninput="calcALSU()" style="min-width:85px;"></div>
          <div class="field"><label>B (0–15)</label><input id="alB" type="number" min="0" max="15" value="3" oninput="calcALSU()" style="min-width:85px;"></div>
        </div>
        <div class="lab-output" id="alsuOut"></div>
      </div>
    `;

    drawBitSim(null);
    calcBus();
    calcRam();
    decodeHex();
    calcALSU();
  }

  let lastLabRes = null;
  function drawBitSim(res) {
    lastLabRes = res;
    const area = document.getElementById('bitSimArea');
    if (!area) return;
    const row = (label, arr, editable, which) => `
      <div class="bit-row">
        <div class="bit-row-label">${label}</div>
        <div class="bit-grid">
          ${arr.map((b, i) => `<button class="bit-cell ${b ? 'on' : ''} ${i===0 ? 'sign' : ''} ${!editable ? 'result' : ''}" ${editable ? `onclick="flipBit('${which}',${i})"` : 'disabled'} title="Bit ${7-i}">${b}</button>`).join('')}
        </div>
        <span class="mono" style="font-size:0.86rem;color:var(--text-muted);">Hex: <code>${parseInt(toBinStr(arr),2).toString(16).toUpperCase().padStart(2,'0')}</code> | Unsigned: <strong>${parseInt(toBinStr(arr),2)}</strong> | Signed: <strong>${toSigned(arr)}</strong></span>
      </div>`;
    area.innerHTML = row('Register A', labA, true, 'A') + row('Register B', labB, true, 'B') + (res ? row('Result', res, false, 'R') : '');
  }

  window.flipBit = function (which, idx) {
    if (which === 'A') labA[idx] = labA[idx] ? 0 : 1;
    else labB[idx] = labB[idx] ? 0 : 1;
    drawBitSim(lastLabRes);
  };

  window.applyLabResult = function () {
    if (!lastLabRes) return;
    labA = [...lastLabRes];
    drawBitSim(null);
  };

  window.runBitOp = function (op) {
    const A = labA, B = labB;
    let res = [], msg = '';
    if (op === 'sset') { res = A.map((v,i)=>v|B[i]); msg = '<strong>Selective-Set:</strong> <code>A ← A ∨ B</code> — أي بت يساوي <code>1</code> في B خلا نفس البت في A يصبح <code>1</code>.'; }
    else if (op === 'scomp') { res = A.map((v,i)=>v^B[i]); msg = '<strong>Selective-Complement:</strong> <code>A ← A ⊕ B</code> — أي بت يساوي <code>1</code> في B عكس نفس البت في A.'; }
    else if (op === 'sclr') { res = A.map((v,i)=>v&(1-B[i])); msg = '<strong>Selective-Clear:</strong> <code>A ← A ∧ B\'</code> — أي بت يساوي <code>1</code> في B صفّر نفس البت في A.'; }
    else if (op === 'mask') { res = A.map((v,i)=>v&B[i]); msg = '<strong>Mask (Delete):</strong> <code>A ← A ∧ B</code> — أي بت يساوي <code>0</code> في B صفّر نفس البت في A.'; }
    else if (op === 'shr') { res = [0, ...A.slice(0,7)]; msg = '<strong>Logical Shift Right (<code>shr</code>):</strong> دخل <code>0</code> من اليسار، والبت <code>A(0)=' + A[7] + '</code> خرج.'; }
    else if (op === 'shl') { res = [...A.slice(1), 0]; msg = '<strong>Logical Shift Left (<code>shl</code>):</strong> دخل <code>0</code> من اليمين، والبت <code>A(7)=' + A[0] + '</code> خرج.'; }
    else if (op === 'cir') { res = [A[7], ...A.slice(0,7)]; msg = '<strong>Circular Shift Right (<code>cir</code>):</strong> البت <code>A(0)=' + A[7] + '</code> لفّ ودخل من اليسار (مفيش فقد!).'; }
    else if (op === 'cil') { res = [...A.slice(1), A[0]]; msg = '<strong>Circular Shift Left (<code>cil</code>):</strong> البت <code>A(7)=' + A[0] + '</code> لفّ ودخل من اليمين (مفيش فقد!).'; }
    else if (op === 'ashr') { res = [A[0], ...A.slice(0,7)]; msg = `<strong>Arithmetic Shift Right (<code>ashr</code>):</strong> احتفظ ببت الإشارة <code>${A[0]}</code> (${toSigned(A)} ÷ 2 ≈ <strong>${toSigned(res)}</strong>).`; }
    else if (op === 'ashl') {
      const ov = A[0] ^ A[1];
      res = [...A.slice(1), 0];
      msg = `<strong>Arithmetic Shift Left (<code>ashl</code>):</strong> ${toSigned(A)} × 2 ⇒ الناتج المقطوع: ${toSigned(res)} | فحص Overflow قبل الإزاحة: <code>V = A(7)⊕A(6) = ${A[0]}⊕${A[1]} = <strong>${ov}</strong></code> ` +
            (ov ? '<span style="color:var(--danger);font-weight:800;">⚠️ OVERFLOW حدث! تغيّرت الإشارة!</span>' : '<span style="color:var(--success);font-weight:800;">✅ لا يوجد Overflow.</span>');
    }
    drawBitSim(res);
    document.getElementById('bitSimOut').innerHTML = `${msg}<br>النتيجة: <code>${toBinStr(res)}</code>`;
  };

  window.calcBus = function () {
    const R = Math.max(2, parseInt(document.getElementById('busR').value) || 2);
    const B = Math.max(1, parseInt(document.getElementById('busB').value) || 1);
    const sel = Math.ceil(Math.log2(R));
    const direct = R * (R - 1);
    document.getElementById('busRes').innerHTML = `
      <div class="result-tile"><div class="val">${B}</div><div class="lbl">عدد الـ MUX (= B)</div></div>
      <div class="result-tile"><div class="val">${R}×1</div><div class="lbl">حجم كل MUX</div></div>
      <div class="result-tile"><div class="val">${sel}</div><div class="lbl">Select Lines (⌈log₂R⌉)</div></div>
      <div class="result-tile"><div class="val">${direct}</div><div class="lbl">خطوط لو توصيل مباشر n(n-1)</div></div>`;
  };

  window.calcRam = function () {
    const W = Math.max(2, parseInt(document.getElementById('ramW').value) || 2);
    const N = Math.max(1, parseInt(document.getElementById('ramN').value) || 1);
    const k = Math.ceil(Math.log2(W));
    const bytes = Math.round((W * N) / 8);
    document.getElementById('ramRes').innerHTML = `
      <div class="result-tile"><div class="val">${k}</div><div class="lbl">خطوط العنوان (k)</div></div>
      <div class="result-tile"><div class="val">${N}</div><div class="lbl">خطوط الإدخال والإخراج (n)</div></div>
      <div class="result-tile"><div class="val">0..${W-1}</div><div class="lbl">مدى العناوين</div></div>
      <div class="result-tile"><div class="val">${bytes >= 1024 ? (bytes/1024).toFixed(1)+' KB' : bytes+' B'}</div><div class="lbl">السعة الكلية (تقريباً)</div></div>`;
  };

  const MRI_MAP = {
    0: { sym: 'AND', rtl: 'DR ← M[AR]; AC ← AC ∧ DR, SC ← 0', desc: 'AND memory word to AC' },
    1: { sym: 'ADD', rtl: 'DR ← M[AR]; AC ← AC + DR, E ← Cout, SC ← 0', desc: 'Add memory word to AC' },
    2: { sym: 'LDA', rtl: 'DR ← M[AR]; AC ← DR, SC ← 0', desc: 'Load AC from memory' },
    3: { sym: 'STA', rtl: 'M[AR] ← AC, SC ← 0', desc: 'Store AC into memory' },
    4: { sym: 'BUN', rtl: 'PC ← AR, SC ← 0', desc: 'Branch unconditionally' },
    5: { sym: 'BSA', rtl: 'M[AR] ← PC, AR ← AR+1; PC ← AR, SC ← 0', desc: 'Branch & save return address' },
    6: { sym: 'ISZ', rtl: 'DR ← M[AR]; DR ← DR+1; M[AR] ← DR, if(DR=0) PC←PC+1, SC←0', desc: 'Increment & skip if zero' }
  };
  const RRI_MAP = {
    '7800': ['CLA', 'AC ← 0'], '7400': ['CLE', 'E ← 0'], '7200': ['CMA', "AC ← AC'"],
    '7100': ['CME', "E ← E'"], '7080': ['CIR', 'AC ← shr AC, AC(15) ← E, E ← AC(0)'],
    '7040': ['CIL', 'AC ← shl AC, AC(0) ← E, E ← AC(15)'], '7020': ['INC', 'AC ← AC + 1'],
    '7010': ['SPA', 'if (AC(15)=0) PC ← PC+1'], '7008': ['SNA', 'if (AC(15)=1) PC ← PC+1'],
    '7004': ['SZA', 'if (AC=0) PC ← PC+1'], '7002': ['SZE', 'if (E=0) PC ← PC+1'],
    '7001': ['HLT', 'S ← 0 (Halt)']
  };
  const IO_MAP = {
    'F800': ['INP', 'AC(0-7) ← INPR, FGI ← 0'], 'F400': ['OUT', 'OUTR ← AC(0-7), FGO ← 0'],
    'F200': ['SKI', 'if (FGI=1) PC ← PC+1'], 'F100': ['SKO', 'if (FGO=1) PC ← PC+1'],
    'F080': ['ION', 'IEN ← 1'], 'F040': ['IOF', 'IEN ← 0']
  };

  window.decodeHex = function () {
    const raw = (document.getElementById('hexIn').value || '').trim().toUpperCase();
    const out = document.getElementById('hexOut');
    if (!/^[0-9A-F]{4}$/.test(raw)) {
      out.innerHTML = '⚠️ اكتب 4 خانات Hex صحيحة (من <code>0000</code> إلى <code>FFFF</code>).';
      return;
    }
    const val = parseInt(raw, 16);
    const bin = val.toString(2).padStart(16, '0');
    const I = bin[0];
    const opStr = bin.slice(1, 4);
    const op = parseInt(opStr, 2);
    const addrBin = bin.slice(4);
    const addrHex = raw.slice(1);
    const visual = `<code><span style="color:#be123c">${I}</span> | <span style="color:#1d4ed8">${opStr}</span> | ${addrBin.match(/.{1,4}/g).join(' ')}</code>`;

    if (op < 7) {
      const m = MRI_MAP[op];
      out.innerHTML = `<div><strong>Binary (15..0):</strong> ${visual}</div>
        <div style="margin-top:0.35rem;"><strong>النوع:</strong> Memory-Reference (MRI) | <strong>التعليمة:</strong> <code>${m.sym} ${addrHex}${I==='1'?' I':''}</code></div>
        <div><strong>وضع العنونة:</strong> ${I==='1'?'Indirect (I=1) → EA = M['+addrHex+'] في T3':'Direct (I=0) → EA = '+addrHex}</div>
        <div><strong>RTL:</strong> <code>${m.rtl}</code></div>`;
    } else if (I === '0') {
      const r = RRI_MAP[raw];
      out.innerHTML = `<div><strong>Binary (15..0):</strong> ${visual}</div>
        <div style="margin-top:0.35rem;"><strong>النوع:</strong> Register-Reference (<code>r = D7I'T3</code>)</div>
        <div><strong>التعليمة:</strong> ${r ? `<code>${r[0]}</code> → <code>${r[1]}</code>` : '⚠️ قيمة غير قياسية (تُفعل بت واحد فقط B0..B11)'}</div>`;
    } else {
      const io = IO_MAP[raw];
      out.innerHTML = `<div><strong>Binary (15..0):</strong> ${visual}</div>
        <div style="margin-top:0.35rem;"><strong>النوع:</strong> Input-Output (<code>p = D7IT3</code>)</div>
        <div><strong>التعليمة:</strong> ${io ? `<code>${io[0]}</code> → <code>${io[1]}</code>` : '⚠️ قيمة غير قياسية (تُفعل بت واحد فقط B6..B11)'}</div>`;
    }
  };

  window.calcALSU = function () {
    const s3 = +document.getElementById('alS3').value;
    const s2 = +document.getElementById('alS2').value;
    const s1 = +document.getElementById('alS1').value;
    const s0 = +document.getElementById('alS0').value;
    const cin = +document.getElementById('alCin').value;
    const A = Math.max(0, Math.min(15, parseInt(document.getElementById('alA').value) || 0));
    const B = Math.max(0, Math.min(15, parseInt(document.getElementById('alB').value) || 0));
    let f = 0, name = '', eq = '', cout = '—';
    const bComp = (~B) & 0xF;
    if (s3 === 0 && s2 === 0) {
      const code = (s1 << 2) | (s0 << 1) | cin;
      const tbl = [
        ['Transfer A', 'F = A', A],
        ['Increment A', 'F = A + 1', A + 1],
        ['Addition', 'F = A + B', A + B],
        ['Add with carry', 'F = A + B + 1', A + B + 1],
        ['Subtract w/ borrow', "F = A + B' (A-B-1)", A + bComp],
        ['Subtraction', "F = A + B' + 1 (A-B)", A + bComp + 1],
        ['Decrement A', 'F = A - 1 (A+1111)', A + 15],
        ['Transfer A', 'F = A (A-1+1)', A + 15 + 1]
      ];
      name = tbl[code][0]; eq = tbl[code][1];
      const raw = tbl[code][2];
      cout = (raw >> 4) & 1; f = raw & 0xF;
    } else if (s3 === 0 && s2 === 1) {
      const code = (s1 << 1) | s0;
      const tbl = [['AND','F = A ∧ B',A&B], ['OR','F = A ∨ B',A|B], ['XOR','F = A ⊕ B',A^B], ['Complement A',"F = A'",(~A)&0xF]];
      name = tbl[code][0]; eq = tbl[code][1]; f = tbl[code][2];
    } else if (s3 === 1 && s2 === 0) {
      name = 'Shift Right A'; eq = 'F = shr A'; f = A >> 1;
    } else {
      name = 'Shift Left A'; eq = 'F = shl A'; f = (A << 1) & 0xF;
    }
    const b4 = x => x.toString(2).padStart(4, '0');
    document.getElementById('alsuOut').innerHTML = `
      <strong>العملية المختارة:</strong> <span class="term">${name}</span> &nbsp; <code>${eq}</code><br>
      <strong>المدخلات:</strong> A = <code>${b4(A)}</code> (${A}) , B = <code>${b4(B)}</code> (${B}) , Cin = <code>${cin}</code><br>
      <strong>الناتج:</strong> F = <code><strong>${b4(f)}</strong></code> (${f}) &nbsp;|&nbsp; Cout = <code>${cout}</code>`;
  };

  /* ==================== QUIZ BANK ==================== */
  function getFilteredQuestions() {
    const f = state.quizFilter;
    return window.QUESTIONS.filter(q =>
      (f.ch === 'all' || String(q.ch) === f.ch) &&
      (f.type === 'all' || q.type === f.type) &&
      (f.diff === 'all' || q.diff === f.diff)
    );
  }

  let examSubmitted = false;

  function renderQuiz() {
    const qs = getFilteredQuestions();
    const answered = qs.filter(q => state.quizAnswers[q.id] !== undefined).length;
    const correct = qs.filter(q => state.quizAnswers[q.id] === q.ans).length;
    const showKey = state.quizMode === 'instant' || examSubmitted;
    const f = state.quizFilter;

    viewEl.innerHTML = `
      <div class="chapter-header ch3">
        <h2>📝 بنك الأسئلة التفاعلي <span class="en">(60 Exam-Grade Questions)</span></h2>
        <p class="sub">أسئلة متداخلة عربي + إنجليزي تغطي كل تريكة في الـ 3 شابترات — اختر <span class="en">Instant Mode</span> للتصحيح الفوري أو <span class="en">Exam Mode</span> لمحاكاة الامتحان الحقيقي!</p>
      </div>

      <div class="quiz-controls">
        <div class="filter-group">
          <select class="select-ctrl" onchange="setQuizFilter('ch', this.value)">
            <option value="all" ${f.ch==='all'?'selected':''}>كل الشابترات (60)</option>
            <option value="1" ${f.ch==='1'?'selected':''}>Chapter 1 (20)</option>
            <option value="2" ${f.ch==='2'?'selected':''}>Chapter 2 (20)</option>
            <option value="3" ${f.ch==='3'?'selected':''}>Chapter 3 (20)</option>
          </select>
          <select class="select-ctrl" onchange="setQuizFilter('type', this.value)">
            <option value="all" ${f.type==='all'?'selected':''}>كل الأنواع</option>
            <option value="MCQ" ${f.type==='MCQ'?'selected':''}>MCQ اختياري</option>
            <option value="T/F" ${f.type==='T/F'?'selected':''}>صح / خطأ</option>
            <option value="Calc" ${f.type==='Calc'?'selected':''}>مسائل وتتبع</option>
          </select>
          <select class="select-ctrl" onchange="setQuizFilter('diff', this.value)">
            <option value="all" ${f.diff==='all'?'selected':''}>كل المستويات</option>
            <option value="easy" ${f.diff==='easy'?'selected':''}>سهل</option>
            <option value="med" ${f.diff==='med'?'selected':''}>متوسط</option>
            <option value="hard" ${f.diff==='hard'?'selected':''}>صعب / تريكة</option>
          </select>
          <select class="select-ctrl" onchange="setQuizMode(this.value)">
            <option value="instant" ${state.quizMode==='instant'?'selected':''}>تصحيح فوري (Study)</option>
            <option value="exam" ${state.quizMode==='exam'?'selected':''}>وضع امتحان (Exam)</option>
          </select>
        </div>
        <div class="quiz-scorebar">
          <span class="pill-score">المحلول: ${answered}/${qs.length}</span>
          ${showKey ? `<span class="pill-score ok">صح: ${correct}</span><span class="pill-score bad">غلط: ${answered-correct}</span>` : `<button class="btn btn-primary" onclick="submitExam()">📊 تصحيح الامتحان</button>`}
          <button class="icon-btn" onclick="resetQuiz()">🔄 إعادة ضبط</button>
        </div>
      </div>

      ${examSubmitted && state.quizMode==='exam' ? `
        <div class="callout important">
          <div class="callout-title">🏆 نتيجتك النهائية: ${correct} / ${qs.length} (${qs.length?Math.round(correct/qs.length*100):0}%)</div>
          ${correct === qs.length ? 'ما شاء الله! أداء أسطوري — إنت جاهز تقفّل الامتحان! 🎉' : 'راجع الأسئلة الملوّنة بالأحمر بالأسفل واقرأ الشرح عشان تثبّت كل تريكة.'}
        </div>` : ''}

      ${qs.length === 0 ? `<div class="section-card">لا توجد أسئلة مطابقة للفلتر الحالي. جرّب تغيير الفلتر.</div>` : qs.map((q, idx) => {
        const chosen = state.quizAnswers[q.id];
        const revealed = showKey && (chosen !== undefined || examSubmitted);
        const diffLabel = q.diff === 'easy' ? 'سهل' : q.diff === 'med' ? 'متوسط' : 'تريكة 🔥';
        return `
          <div class="q-card" id="q-${q.id}">
            <div class="q-meta">
              <span class="q-badge">Ch ${q.ch} • Q${idx+1}</span>
              <span class="q-badge type">${q.type}</span>
              <span class="q-badge diff-${q.diff}">${diffLabel}</span>
            </div>
            <div class="q-text">${q.q}</div>
            <div class="q-options">
              ${q.opts.map((opt, oi) => {
                let cls = 'q-opt';
                if (chosen === oi) cls += ' selected';
                if (revealed) {
                  if (oi === q.ans) cls += ' correct';
                  else if (chosen === oi && oi !== q.ans) cls += ' wrong';
                }
                const letter = ['A','B','C','D'][oi];
                return `<button class="${cls}" ${state.quizMode==='instant' && chosen!==undefined ? 'disabled' : ''} onclick="answerQ('${q.id}', ${oi})">
                  <span class="opt-letter">${letter}</span><span>${opt}</span>
                </button>`;
              }).join('')}
            </div>
            <div class="q-explanation ${revealed ? 'show' : ''}">
              <strong>${chosen === q.ans ? '✅ إجابة صحيحة!' : '💡 الإجابة الصحيحة: ' + ['A','B','C','D'][q.ans]}</strong><br>${q.exp}
            </div>
          </div>`;
      }).join('')}
    `;
  }

  window.setQuizFilter = function (key, val) {
    state.quizFilter[key] = val;
    examSubmitted = false;
    save();
    renderQuiz();
  };
  window.setQuizMode = function (m) {
    state.quizMode = m;
    examSubmitted = false;
    save();
    renderQuiz();
  };
  window.answerQ = function (qId, oi) {
    state.quizAnswers[qId] = oi;
    save();
    renderQuiz();
  };
  window.submitExam = function () {
    examSubmitted = true;
    renderQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  window.resetQuiz = function () {
    const qs = getFilteredQuestions();
    qs.forEach(q => delete state.quizAnswers[q.id]);
    examSubmitted = false;
    save();
    renderQuiz();
  };

  /* ==================== FLASHCARDS ==================== */
  let fcIdx = 0;
  let fcList = [...window.FLASHCARDS];

  function renderFlashcards() {
    const card = fcList[fcIdx];
    viewEl.innerHTML = `
      <div class="chapter-header">
        <h2>🃏 بطاقات المراجعة السريعة <span class="en">(Active-Recall Flashcards)</span></h2>
        <p class="sub">اضغط على البطاقة لقلبها — استخدم أسهم الكيبورد أو زر Space للمراجعة بسرعة البرق قبل اللجنة!</p>
      </div>
      <div class="fc-wrap">
        <div class="filter-group">
          <button class="icon-btn" onclick="filterFC('all')">الكل (${window.FLASHCARDS.length})</button>
          <button class="icon-btn" onclick="filterFC('Ch 1')">Ch 1</button>
          <button class="icon-btn" onclick="filterFC('Ch 2')">Ch 2</button>
          <button class="icon-btn" onclick="filterFC('Ch 3')">Ch 3</button>
          <button class="icon-btn" onclick="shuffleFC()">🔀 خلط</button>
        </div>
        <div class="flashcard" id="fcEl" onclick="this.classList.toggle('flipped')">
          <div class="fc-inner">
            <div class="fc-face">
              <span class="fc-cat">${card.cat}</span>
              <div class="fc-main">${card.q}</div>
              <div class="fc-sub">اضغط لقلب البطاقة وإظهار الإجابة ↺</div>
            </div>
            <div class="fc-face fc-back">
              <span class="fc-cat">${card.cat} • الإجابة</span>
              <div class="fc-main" style="font-size:1.08rem;">${card.a}</div>
            </div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:0.9rem;">
          <button class="btn btn-outline" onclick="stepFC(-1)">→ السابق</button>
          <strong>${fcIdx + 1} / ${fcList.length}</strong>
          <button class="btn btn-primary" onclick="stepFC(1)">التالي ←</button>
        </div>
      </div>
    `;
  }

  window.stepFC = function (d) {
    fcIdx = (fcIdx + d + fcList.length) % fcList.length;
    renderFlashcards();
  };
  window.filterFC = function (prefix) {
    fcList = prefix === 'all' ? [...window.FLASHCARDS] : window.FLASHCARDS.filter(c => c.cat.startsWith(prefix));
    fcIdx = 0;
    renderFlashcards();
  };
  window.shuffleFC = function () {
    fcList = [...fcList].sort(() => Math.random() - 0.5);
    fcIdx = 0;
    renderFlashcards();
  };

  /* ==================== CHEATSHEET ==================== */
  function renderCheatsheet() {
    viewEl.innerHTML = `
      <div class="chapter-header ch1">
        <h2>⚡ ورقة ليلة الامتحان الذهبية <span class="en">(One-Page Master Cheatsheet)</span></h2>
        <p class="sub">كل القوانين والرموز والأكواد اللي بتتكرر في كل امتحان — مجمّعة في شاشة واحدة!</p>
      </div>
      <div class="two-col">
        <div class="section-card">
          <h3>📐 قوانين Chapter 1 الحاسمة</h3>
          <ul class="bullet-list">
            <li>Direct connect <code>n</code> registers: <strong><code>n(n-1)</code> lines</strong>, <code>O(n²)</code>.</li>
            <li>MUX Bus (<code>R</code> regs × <code>B</code> bits): <strong><code>B</code> MUXes</strong>, size <strong><code>R×1</code></strong>, select <strong><code>⌈log₂R⌉</code></strong>.</li>
            <li>RAM (<code>r=2ᵏ</code> words × <code>n</code> bits): <code>k</code> addr, <code>n</code> in, <code>n</code> out, R/W.</li>
            <li>Logic functions for <code>n</code> vars: <strong><code>2^(2ⁿ)</code></strong> (n=2 → 16).</li>
            <li>Selective-Set: <code>A∨B</code> | Selective-Comp: <code>A⊕B</code> | Selective-Clear: <code>A∧B'</code> | Mask: <code>A∧B</code> | Insert: <code>(A∧B)∨C</code>.</li>
            <li><code>ashl</code> Overflow: <strong><code>V = MSB ⊕ next_MSB</code></strong> (before shift).</li>
            <li>Arith Circuit: <code>000:A+B</code> | <code>001:A+B+1</code> | <code>010:A+B'</code> | <code>011:A-B</code> | <code>100:A</code> | <code>101:A+1</code> | <code>110:A-1</code> | <code>111:A</code>.</li>
          </ul>
        </div>
        <div class="section-card">
          <h3>🖥️ ثوابت Chapter 2 (Basic Computer)</h3>
          <ul class="bullet-list">
            <li>Memory: <strong><code>4096 × 16</code></strong> (12-bit address, 16-bit word).</li>
            <li>Registers: <strong>12-bit:</strong> <code>AR, PC</code> | <strong>16-bit:</strong> <code>DR, AC, IR, TR</code> | <strong>8-bit:</strong> <code>INPR, OUTR</code>.</li>
            <li>Bus Select <code>S2S1S0</code>: <code>1:AR 2:PC 3:DR 4:AC 5:IR 6:TR 7:Mem</code>.</li>
            <li>Format: <code>[15: I] [14-12: Opcode] [11-0: Addr]</code>.</li>
            <li>MRI: <code>AND=0/8, ADD=1/9, LDA=2/A, STA=3/B, BUN=4/C, BSA=5/D, ISZ=6/E</code>.</li>
            <li>RRI (<code>7xxx</code>): <code>CLA 7800, CLE 7400, CMA 7200, CME 7100, CIR 7080, CIL 7040, INC 7020, SPA 7010, SNA 7008, SZA 7004, SZE 7002, HLT 7001</code>.</li>
            <li>I/O (<code>Fxxx</code>): <code>INP F800, OUT F400, SKI F200, SKO F100, ION F080, IOF F040</code>.</li>
            <li>Flags init: <strong><code>FGI=0, FGO=1</code></strong>.</li>
            <li>Interrupt: <code>T0'T1'T2'(IEN)(FGI+FGO): R←1</code> | <code>M[0]←PC, PC←1, IEN←0, R←0</code>.</li>
          </ul>
        </div>
      </div>
      <div class="section-card">
        <h3>💻 قواعد Chapter 3 (Programming &amp; Assembler)</h3>
        <ul class="bullet-list">
          <li><strong>Label:</strong> ≤ 3 chars, ends with comma <code>,</code> | <strong>Comment:</strong> starts with <code>/</code>.</li>
          <li><strong>Pseudo-instructions:</strong> <code>ORG N</code> (Hex, no LC++), <code>END</code>, <code>DEC N</code>, <code>HEX N</code>.</li>
          <li><strong>Subtract <code>MIN - SUB</code>:</strong> <code>LDA SUB; CMA; INC; ADD MIN; STA DIF</code>.</li>
          <li><strong>OR via De Morgan:</strong> <code>(A' ∧ B')'</code> | <strong>Logical Shifts:</strong> <code>CLE; CIR</code> (right), <code>CLE; CIL</code> (left).</li>
          <li><strong>Two-Pass Assembler:</strong> Pass 1 → Address-Symbol Table (via LC) | Pass 2 → 4 tables (Pseudo, MRI, Non-MRI, Address-Symbol).</li>
          <li><strong>Loops:</strong> Store <code>-N</code> in counter <code>CTR</code>, then <code>ISZ CTR; BUN LOP</code>.</li>
          <li><strong>Subroutines:</strong> Call <code>BSA SUB</code>, return <code>BUN SUB I</code>. If inline param follows <code>BSA</code>: <code>LDA SUB I</code> then <code>ISZ SUB</code> before <code>BUN SUB I</code>!</li>
        </ul>
      </div>
    `;
  }

  /* ==================== LIVE SEARCH ==================== */
  document.getElementById('searchInput').addEventListener('input', function () {
    const q = this.value.trim().toLowerCase();
    if (q.length < 2) {
      searchResultsEl.classList.add('hidden');
      return;
    }
    const hits = [];
    window.CHAPTERS.forEach(c => {
      c.sections.forEach(s => {
        const plain = (s.title + ' ' + s.titleEn + ' ' + s.html.replace(/<[^>]+>/g, ' ')).toLowerCase();
        if (plain.includes(q)) {
          hits.push({ label: `Ch ${c.num} — ${s.title} (${s.titleEn})`, action: () => navigate(c.id, s.id) });
        }
      });
    });
    window.QUESTIONS.forEach((qq, i) => {
      const plain = (qq.q + ' ' + qq.exp + ' ' + qq.opts.join(' ')).replace(/<[^>]+>/g, ' ').toLowerCase();
      if (plain.includes(q)) {
        hits.push({ label: `📝 سؤال Ch ${qq.ch} #${i+1}: ${qq.q.replace(/<[^>]+>/g,'').slice(0,80)}…`, action: () => { state.quizFilter = { ch: String(qq.ch), type:'all', diff:'all' }; navigate('quiz', 'q-'+qq.id); } });
      }
    });

    if (hits.length === 0) {
      searchResultsEl.innerHTML = `<div style="color:var(--text-muted);">مفيش نتائج لـ "<strong>${q}</strong>".</div>`;
    } else {
      window._searchHits = hits;
      searchResultsEl.innerHTML = `<div style="font-weight:800;margin-bottom:0.4rem;">نتائج البحث (${hits.length}):</div>` +
        hits.slice(0, 12).map((h, i) => `<div class="search-hit" onclick="window._searchHits[${i}].action()">${h.label}</div>`).join('');
    }
    searchResultsEl.classList.remove('hidden');
  });

  /* ==================== CONTROLS ==================== */
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => navigate(btn.dataset.view));
  });
  document.getElementById('themeBtn').addEventListener('click', () => {
    state.dark = !state.dark;
    document.body.classList.toggle('dark', state.dark);
    save();
  });
  document.getElementById('fontIncBtn').addEventListener('click', () => {
    state.fontSize = Math.min(20, state.fontSize + 1);
    document.documentElement.style.setProperty('--font-size', state.fontSize + 'px');
    save();
  });
  document.getElementById('fontDecBtn').addEventListener('click', () => {
    state.fontSize = Math.max(13, state.fontSize - 1);
    document.documentElement.style.setProperty('--font-size', state.fontSize + 'px');
    save();
  });
  document.getElementById('menuBtn').addEventListener('click', () => {
    sidebar.classList.toggle('open');
    backdrop.classList.toggle('show');
  });
  backdrop.addEventListener('click', closeMobileMenu);

  // Keyboard shortcuts for flashcards
  document.addEventListener('keydown', e => {
    if (state.view !== 'flashcards') return;
    if (e.target.tagName === 'INPUT') return;
    if (e.code === 'Space') {
      e.preventDefault();
      const fc = document.getElementById('fcEl');
      if (fc) fc.classList.toggle('flipped');
    } else if (e.code === 'ArrowLeft') stepFC(1);
    else if (e.code === 'ArrowRight') stepFC(-1);
  });

  /* ==================== BOOT ==================== */
  if (location.hash === '#ch1') state.view = 'ch1';
  else if (location.hash === '#ch2') state.view = 'ch2';
  else if (location.hash === '#ch3') state.view = 'ch3';
  else if (location.hash === '#labs') state.view = 'labs';
  else if (location.hash === '#quiz') state.view = 'quiz';
  else if (location.hash === '#flashcards') state.view = 'flashcards';
  else if (location.hash === '#cheatsheet') state.view = 'cheatsheet';
  navigate(state.view);
})();
