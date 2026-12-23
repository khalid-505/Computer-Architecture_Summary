/* ==========================================================
   Complete Study Content — All 3 Chapters (113 Slides)
   Smart Interleaved Arabic + English (RTL/LTR Bidi-Safe)
   Shared between index.html (website) and pdf_book.html (PDF)
   ========================================================== */

const D = window.DIAGRAMS;

window.CHAPTERS = [
  /* ===================== CHAPTER 1 ===================== */
  {
    id: 'ch1',
    num: 1,
    cssClass: 'ch1',
    titleAr: 'نقل المسجلات والعمليات الدقيقة',
    titleEn: 'Register Transfer & Microoperations',
    slides: 'Slides 1–50',
    desc: 'لغة نقل المسجلات (RTL)، الناقل المشترك (Common Bus)، الذاكرة (RAM)، والعمليات الحسابية والمنطقية والإزاحة ووحدة ALSU.',
    sections: [
      {
        id: 'ch1-s1',
        title: '1. الأنظمة الرقمية البسيطة ولغة نقل المسجلات',
        titleEn: 'Simple Digital Systems & RTL',
        ref: 'Slides 3–10',
        html: `
          <p>أي <span class="term">Digital Computer</span> مبني في الأساس من نوعين من الدوائر: <span class="term">Combinational Circuits</span> (دوائر توافقية زي الـ Adders والـ MUXes) و <span class="term">Sequential Circuits</span> (دوائر تتابعية ليها ذاكرة زي الـ Flip-Flops والـ Registers). عشان نوصف النظام ده على مستوى الهاردوير منخفض المستوى، بنستخدم <span class="term">Register Transfer Level (RTL)</span> وبنركز على 3 حاجات أساسية:</p>
          <ul class="bullet-list">
            <li>مجموعة المسجلات ووظيفة كل واحد: <strong><span class="en">Set of registers and their functions</span></strong>.</li>
            <li>مجموعة العمليات المسموح تنفيذها: <strong><span class="en">Microoperations set</span></strong>.</li>
            <li>إشارات التحكم اللي بتشغّل العمليات بالترتيب: <strong><span class="en">Control signals</span></strong>.</li>
          </ul>
          <div class="callout important">
            <div class="callout-title">📌 تعريف ذهبي للامتحان — Microoperation</div>
            <strong><span class="en">An elementary operation performed (during one clock pulse) on the information stored in one or more registers.</span></strong><br>
            يعني: عملية بسيطة وأساسية بتتنفّذ <strong>في نبضة ساعة واحدة <span class="en">(One Clock Pulse)</span></strong> على البيانات المخزّنة جوه Register أو أكتر، زي: <code>Shift</code>, <code>Load</code>, <code>Clear</code>, <code>Increment</code>, <code>Add</code>, <code>Subtract</code>, <code>Complement</code>, <code>AND</code>, <code>OR</code>, <code>XOR</code>.
            <div class="formula">R ← f(R, R)   (during 1 clock cycle)</div>
          </div>
          <h4>تسمية وتمثيل المسجلات <span class="term">Designation of Registers</span></h4>
          <p>المسجلات بنسمّيها بحروف كبيرة <span class="en">Capital Letters</span> وقد يتبعها أرقام (مثل <code>A</code>, <code>R13</code>, <code>MAR</code>, <code>PC</code>, <code>IR</code>)، وأحياناً الاسم بيدل على الوظيفة:</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>الرمز</th><th>الاسم الكامل</th><th>الوظيفة</th><th>أمثلة على أجزاء المسجل (Subfields)</th></tr></thead>
              <tbody>
                <tr><td><code>MAR</code> / <code>AR</code></td><td class="ltr-left">Memory Address Register</td><td class="ar-left">يحمل عنوان الذاكرة المطلوب الوصول ليه</td><td><code>PC(0-7)</code> أو <code>PC(L)</code> (Low byte)</td></tr>
                <tr><td><code>PC</code></td><td class="ltr-left">Program Counter</td><td class="ar-left">يحمل عنوان <strong>التعليمة التالية</strong> <span class="en">(next instruction)</span></td><td><code>PC(8-15)</code> أو <code>PC(H)</code> (High byte)</td></tr>
                <tr><td><code>IR</code></td><td class="ltr-left">Instruction Register</td><td class="ar-left">يحمل كود التعليمة الحالية بعد جلبها</td><td><code>IR(12-14)</code> للـ Opcode</td></tr>
              </tbody>
            </table>
          </div>
          <p>الترقيم في المسجلات بيكون من <strong>اليمين لليسار</strong>: البت الأقل أهمية <span class="en">LSB = 0</span> والبت الأكثر أهمية <span class="en">MSB = n-1</span> (مثلاً مسجل 16-bit بيتعد من <code>0</code> إلى <code>15</code>).</p>
        `
      },
      {
        id: 'ch1-s2',
        title: '2. نقل المسجلات، دوال التحكم، والرموز الأساسية',
        titleEn: 'Register Transfer & Control Functions',
        ref: 'Slides 11–16',
        html: `
          <p>نسخ محتوى مسجل لمسجل تاني بنسميه <span class="term">Register Transfer</span> وبنكتبه بسهم: <code>R2 ← R1</code>. خلي بالك من 3 خصائص مهمة جداً بتيجي صح وغلط واختياري:</p>
          <ul class="bullet-list">
            <li><strong><span class="en">Simultaneous Transfer</span> (نقل متزامن):</strong> كل البتّات بتتنقل مع بعض في نفس الـ <span class="en">Clock Pulse</span>.</li>
            <li><strong><span class="en">Non-destructive</span> (غير مُتلِف):</strong> محتوى المصدر <code>R1</code> <strong>لا يتغير</strong> بعد النسخ، إنما الوجهة <code>R2</code> هي اللي قيمتها القديمة بتتمسح وتتحط الجديدة.</li>
            <li><strong>متطلبات الهاردوير</strong> عشان <code>R3 ← R5</code> تشتغل: (1) <span class="en">Data lines</span> من <code>R5</code> إلى <code>R3</code>، (2) <span class="en">Parallel load</span> في الوجهة <code>R3</code>، (3) <span class="en">Control lines</span> لتفعيل النقل.</li>
          </ul>
          <h4>دوال التحكم <span class="term">Control Functions</span></h4>
          <p>أغلب العمليات لازم تحصل فقط لو شرط معين اتحقق (شبه جملة <code>if</code> في البرمجة). بنمثل الشرط ده بمتغير منطقي <span class="en">Control Signal</span> يتبعه نقطتين رأسيتين <code>:</code>:</p>
          <div class="formula">P: R2 ← R1   ⟺   if (P = 1) then (R2 ← R1)</div>
          <p>لو عايزين عمليتين يحصلوا <strong>في نفس اللحظة</strong> (نفس الـ clock)، بنفصل بينهم بفاصلة <code>,</code>: مثال <code>P: R3 ← R5, MAR ← IR</code>. ونفس الـ Clock بتتحكم في الـ Control Circuit وفي مسجل الوجهة، وكل المسجلات بنفترض إنها <span class="term">Positive-Edge-Triggered Flip-Flops</span> — يعني قيمة <code>Load</code> بتتجهز في النبضة <code>t</code> والنقل الفعلي بيحصل عند الحافة الصاعدة التالية <code>t+1</code>.</p>
          ${D.registerTransferTiming}
          <h4>جدول الرموز الأساسية لـ RTL <span class="term">Basic Symbols Table</span></h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>الرمز <span class="en">Symbol</span></th><th>الوصف <span class="en">Description</span></th><th>مثال <span class="en">Example</span></th></tr></thead>
              <tbody>
                <tr><td><code>A, R2, MAR</code></td><td class="ar-left">حروف كبيرة وأرقام تدل على <span class="en">Register</span></td><td><code>MAR, R2</code></td></tr>
                <tr><td><code>( )</code></td><td class="ar-left">الأقواس تدل على <strong>جزء</strong> من مسجل <span class="en">Part of a register</span></td><td><code>R2(0-7), R2(L)</code></td></tr>
                <tr><td><code>←</code></td><td class="ar-left">سهم النقل <span class="en">Transfer of information</span></td><td><code>R2 ← R1</code></td></tr>
                <tr><td><code>:</code></td><td class="ar-left">انتهاء دالة التحكم الشرطية <span class="en">Termination of control function</span></td><td><code>P:</code></td></tr>
                <tr><td><code>,</code></td><td class="ar-left">فصل عمليتين متزامنتين <span class="en">Simultaneous microoperations</span></td><td><code>A ← B, B ← A</code> (Swap!)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout trap">
            <div class="callout-title">⚠️ تركة امتحان — Swap في خطوة واحدة!</div>
            العبارة <code>A ← B, B ← A</code> بتبدّل <span class="en">(swap)</span> محتوى <code>A</code> و <code>B</code> في <strong>نبضة ساعة واحدة</strong> بشرط استخدام دوائر تخزين وسيطة/Flip-Flops متزامنة؛ لأن كل القيم بتتقري قبل الحافة الصاعدة وتتخزن معاً عند نفس الـ clock edge.
          </div>
        `
      },
      {
        id: 'ch1-s3',
        title: '3. الناقل المشترك ونقل الذاكرة',
        titleEn: 'Common Bus & Memory Transfers',
        ref: 'Slides 17–26',
        html: `
          <p>ليه منوصلش كل مسجل بكل مسجل تاني مباشرة؟ لأن لو عندك <code>n</code> مسجلات، التوصيل المباشر الكامل هيحتاج <strong><code>n(n - 1)</code></strong> خط نقل، يعني تكلفة <span class="term">O(n²)</span> وده غير عملي نهائياً! الحل العبقري هو استخدام <span class="term">Common Bus System</span> (مجموعة أسلاك مركزية مشتركة مع <span class="en">Multiplexers</span> بتختار مين المصدر).</p>
          ${D.commonBus4x4}
          <div class="callout example">
            <div class="callout-title">🎯 قانون الامتحان الذهبي لـ MUX Bus (Slide 19 — لازم ييجي!)</div>
            افترض عندنا <strong><code>R</code> registers</strong>، كل واحد حجمه <strong><code>B</code> bits</strong>، والـ Bus مبني بـ Multiplexers:
            <ul class="bullet-list">
              <li><strong>عدد الـ Multiplexers = حجم المسجل = <code>B</code></strong> (<span class="en">No. of MUX = register size</span>).</li>
              <li><strong>حجم كل Multiplexer = <code>R × 1</code></strong> (<span class="en">Size of each MUX = No. of registers × 1</span>).</li>
              <li><strong>عدد خطوط الاختيار <span class="en">Selection Lines</span> = <code>⌈log₂(R)⌉</code></strong>.</li>
            </ul>
            <strong>مثال السلايد (Slide 19):</strong> 32 registers, each 64-bit:
            (a) عدد الـ MUX = <strong>64</strong> | (b) حجم كل MUX = <strong>32×1</strong> | (c) عدد خطوط الاختيار = <strong>log₂(32) = 5</strong>.
          </div>
          <p><strong>تمثيل النقل بالناقل في RTL:</strong> ممكن تكتبه ضمنياً <span class="en">(Implicit)</span>: <code>R2 ← R1</code>، وممكن صراحةً <span class="en">(Explicit)</span>: <code>BUS ← R1, R2 ← BUS</code>.</p>
          <h4>الذاكرة <span class="term">Memory (RAM)</span> ونقل البيانات</h4>
          <p>الـ RAM ممكن نبصلها على إنها مجموعة <code>r = 2ᵏ</code> مسجل (كلمة <span class="en">word</span>)، كل كلمة بتشيل <code>n</code> بت، والعناوين بتتراوح من <code>0</code> إلى <code>r - 1</code>. وعشان تشتغل محتاجة: <code>n</code> خطوط إدخال بيانات، <code>n</code> خطوط إخراج، <code>k</code> خطوط عنوان، خط تحكم <code>Read</code>، وخط تحكم <code>Write</code>.</p>
          ${D.ramUnit}
          <div class="two-col">
            <div class="mini-card">
              <h4>📥 القراءة من الذاكرة — <span class="en">Memory Read</span></h4>
              <div class="formula">R1 ← M[MAR]  (أو DR ← M)</div>
              <ol class="bullet-list">
                <li>محتوى <code>MAR</code> يروح لخطوط العنوان.</li>
                <li>تفعيل إشارة <code>Read = 1</code>.</li>
                <li>البيانات عند العنوان تطلع على خطوط الإخراج.</li>
                <li>البيانات تتبعت على الـ Bus وتتحمّل في <code>R1</code>.</li>
              </ol>
            </div>
            <div class="mini-card">
              <h4>📤 الكتابة في الذاكرة — <span class="en">Memory Write</span></h4>
              <div class="formula">M[MAR] ← R1  (أو M ← DR)</div>
              <ol class="bullet-list">
                <li>محتوى <code>MAR</code> يروح لخطوط العنوان.</li>
                <li>تفعيل إشارة <code>Write = 1</code>.</li>
                <li>قيمة <code>R1</code> تتبعت على الـ Bus لخطوط الإدخال.</li>
                <li>البيانات تتخزن جوه العنوان المحدد في الذاكرة.</li>
              </ol>
            </div>
          </div>
          <div class="callout example">
            <div class="callout-title">✅ حل مثال السلايد (Slide 25)</div>
            <ul class="bullet-list">
              <li><code>R2 ← M[AR]</code>: <strong>Memory Read</strong> — قراءة الكلمة الموجودة عند العنوان <code>AR</code> وتحميلها في <code>R2</code>.</li>
              <li><code>M[AR] ← R3</code>: <strong>Memory Write</strong> — كتابة محتوى <code>R3</code> في مكان الذاكرة الذي عنوانه <code>AR</code>.</li>
              <li><code>R5 ← M[R5]</code>: <strong>Memory Read (Indirect-style)</strong> — استخدام قيمة <code>R5</code> كـ <strong>عنوان</strong> في الذاكرة، ثم جلب محتوى هذا العنوان ووضعه داخل <code>R5</code> نفسه (يستبدل العنوان بالبيانات!).</li>
            </ul>
          </div>
        `
      },
      {
        id: 'ch1-s4',
        title: '4. العمليات الدقيقة الحسابية والدائرة الحسابية',
        titleEn: 'Arithmetic Microoperations & Circuit',
        ref: 'Slides 27–30',
        html: `
          <p>أنواع العمليات الدقيقة <span class="en">(Microoperations)</span> في أي كمبيوتر <strong>4 أنواع</strong> فقط:
          (1) <span class="term">Register Transfer</span> | (2) <span class="term">Arithmetic</span> | (3) <span class="term">Logic</span> | (4) <span class="term">Shift</span>.</p>
          <p>العمليات الحسابية الأساسية: <code>Addition</code>, <code>Subtraction</code>, <code>Increment</code>, <code>Decrement</code>. والإضافية: <code>Add with carry</code>, <code>Subtract with borrow</code>, <code>Transfer/Load</code>.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>RTL Statement</th><th>الوصف</th><th>ملاحظة مهمة</th></tr></thead>
              <tbody>
                <tr><td><code>R3 ← R1 + R2</code></td><td class="ar-left">جمع محتوى R1 و R2 ووضع الناتج في R3</td><td>—</td></tr>
                <tr><td><code>R3 ← R1 - R2</code></td><td class="ar-left">الطرح (غالباً يُنفّذ بالجمع مع المكمّل الثاني)</td><td>لا توجد دائرة طرح منفصلة</td></tr>
                <tr><td><code>R2 ← R2'</code></td><td class="ar-left">المكمّل الأول <span class="en">(1's complement)</span></td><td>عكس كل بت</td></tr>
                <tr><td><code>R2 ← R2' + 1</code></td><td class="ar-left">المكمّل الثاني <span class="en">(2's complement / negate)</span></td><td>تغيير إشارة الرقم</td></tr>
                <tr><td><code>R3 ← R1 + R2' + 1</code></td><td class="ar-left">الطرح <code>R1 - R2</code> باستخدام الـ Adder</td><td><code>Cin = 1</code> + عكس <code>R2</code></td></tr>
                <tr><td><code>R1 ← R1 + 1</code> / <code>R1 - 1</code></td><td class="ar-left">زيادة بـ 1 <span class="en">(Increment)</span> / نقصان بـ 1 <span class="en">(Decrement)</span></td><td>Incrementer = سلسلة Half Adders</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>ملخص الدوائر الأساسية (Slide 29):</strong>
          • <strong>Binary Adder:</strong> سلسلة Full Adders (<code>FA</code>) مربوطة بـ ripple carry.
          • <strong>Binary Adder-Subtractor:</strong> لكل بت بوابة <code>XOR</code> بين <code>Bᵢ</code> وخط الوضع <code>M</code> (اللي بيدخل كمان في <code>C0</code>): لو <code>M=0</code> → <code>B⊕0 = B</code> (جمع)، ولو <code>M=1</code> → <code>B⊕1 = B'</code> و <code>C0=1</code> (طرح <code>A + B' + 1</code>!).
          • <strong>Binary Incrementer:</strong> سلسلة <strong>Half Adders</strong> (<code>HA</code>) مع وضع <code>1</code> ثابت على مدخل الـ LSB.</p>
          <h4>الدائرة الحسابية 4-bit <span class="term">Arithmetic Circuit</span> (مهمة جداً في الامتحان!)</h4>
          ${D.arithmeticCircuit4bit}
          <div class="table-wrap">
            <table>
              <thead><tr><th>S1</th><th>S0</th><th>Cin</th><th>Y</th><th>المعادلة Output</th><th>العملية <span class="en">Microoperation</span></th></tr></thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>0</td><td><code>B</code></td><td><code>D = A + B</code></td><td>Add</td></tr>
                <tr><td>0</td><td>0</td><td>1</td><td><code>B</code></td><td><code>D = A + B + 1</code></td><td>Add with carry</td></tr>
                <tr><td>0</td><td>1</td><td>0</td><td><code>B'</code></td><td><code>D = A + B'</code></td><td>Subtract with borrow (<code>A - B - 1</code>)</td></tr>
                <tr><td>0</td><td>1</td><td>1</td><td><code>B'</code></td><td><code>D = A + B' + 1</code></td><td>Subtract (<code>A - B</code>)</td></tr>
                <tr><td>1</td><td>0</td><td>0</td><td><code>0</code></td><td><code>D = A</code></td><td>Transfer A</td></tr>
                <tr><td>1</td><td>0</td><td>1</td><td><code>0</code></td><td><code>D = A + 1</code></td><td>Increment A</td></tr>
                <tr><td>1</td><td>1</td><td>0</td><td><code>1</code> (all 1s)</td><td><code>D = A - 1</code></td><td>Decrement A (<code>A + 2's comp of 1</code>)</td></tr>
                <tr><td>1</td><td>1</td><td>1</td><td><code>1</code> (all 1s)</td><td><code>D = A</code></td><td>Transfer A (<code>A - 1 + 1</code>)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout trap">
            <div class="callout-title">⚠️ تركة امتحان — ليه <code>110</code> بتطرح 1؟</div>
            لما يكون كل بت في <code>Y</code> بيساوي <code>1</code>، يعني في 4-bit بنجمع <code>1111</code> اللي هو بيمثل <strong><code>-1</code></strong> بنظام المكمّل الثاني <span class="en">(2's complement of 1)</span>! عشان كده <code>A + 1111 = A - 1</code>، ولما نزود <code>Cin = 1</code> ترجع <code>A - 1 + 1 = A</code> (Transfer A تاني!).
          </div>
        `
      },
      {
        id: 'ch1-s5',
        title: '5. العمليات المنطقية وتطبيقاتها على البتّات',
        titleEn: 'Logic Microoperations & Bit Manipulation',
        ref: 'Slides 31–42',
        html: `
          <p>العمليات المنطقية <span class="term">Logic Microoperations</span> بتشتغل <span class="term">Bit-wise</span> (يعني على كل بت لوحده بشكل مستقل من غير carry). لمتغيرين ثنائيين عندنا <strong>16 دالة منطقية</strong>، والقاعدة العامة لـ <code>n</code> متغيرات هي:</p>
          <div class="formula">Number of logic functions for n binary variables = 2^(2ⁿ)   →   n = 2 ⇒ 2⁴ = 16 functions</div>
          <p>لكن في الواقع، أغلب الأجهزة بتبني <strong>4 عمليات أساسية</strong> فقط (<code>AND</code>, <code>OR</code>, <code>XOR</code>, <code>NOT/Complement</code>) والباقي بيتكون منهم باستخدام <code>4×1 MUX</code>.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>التسلسل</th><th>القيم (00,01,10,11)</th><th>الدالة</th><th>Microoperation</th><th>الاسم</th></tr></thead>
              <tbody>
                <tr><td><code>F0</code></td><td><code>0000</code></td><td><code>0</code></td><td><code>F ← 0</code></td><td>Clear</td></tr>
                <tr><td><code>F1</code></td><td><code>0001</code></td><td><code>xy</code></td><td><code>F ← A ∧ B</code></td><td>AND</td></tr>
                <tr><td><code>F2</code></td><td><code>0010</code></td><td><code>xy'</code></td><td><code>F ← A ∧ B'</code></td><td>—</td></tr>
                <tr><td><code>F3</code></td><td><code>0011</code></td><td><code>x</code></td><td><code>F ← A</code></td><td>Transfer A</td></tr>
                <tr><td><code>F4</code></td><td><code>0100</code></td><td><code>x'y</code></td><td><code>F ← A' ∧ B</code></td><td>—</td></tr>
                <tr><td><code>F5</code></td><td><code>0101</code></td><td><code>y</code></td><td><code>F ← B</code></td><td>Transfer B</td></tr>
                <tr><td><code>F6</code></td><td><code>0110</code></td><td><code>x ⊕ y</code></td><td><code>F ← A ⊕ B</code></td><td>XOR</td></tr>
                <tr><td><code>F7</code></td><td><code>0111</code></td><td><code>x + y</code></td><td><code>F ← A ∨ B</code></td><td>OR</td></tr>
                <tr><td><code>F8</code></td><td><code>1000</code></td><td><code>(x + y)'</code></td><td><code>F ← (A ∨ B)'</code></td><td>NOR</td></tr>
                <tr><td><code>F9</code></td><td><code>1001</code></td><td><code>(x ⊕ y)'</code></td><td><code>F ← (A ⊕ B)'</code></td><td>XNOR</td></tr>
                <tr><td><code>F10</code></td><td><code>1010</code></td><td><code>y'</code></td><td><code>F ← B'</code></td><td>Complement B</td></tr>
                <tr><td><code>F11</code></td><td><code>1011</code></td><td><code>x + y'</code></td><td><code>F ← A ∨ B'</code></td><td><small>(انتبه! خطأ مطبعي بالسلايد)</small></td></tr>
                <tr><td><code>F12</code></td><td><code>1100</code></td><td><code>x'</code></td><td><code>F ← A'</code></td><td>Complement A</td></tr>
                <tr><td><code>F13</code></td><td><code>1101</code></td><td><code>x' + y</code></td><td><code>F ← A' ∨ B</code></td><td>—</td></tr>
                <tr><td><code>F14</code></td><td><code>1110</code></td><td><code>(xy)'</code></td><td><code>F ← (A ∧ B)'</code></td><td>NAND</td></tr>
                <tr><td><code>F15</code></td><td><code>1111</code></td><td><code>1</code></td><td><code>F ← all 1's</code></td><td>Set to all 1's</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout trap">
            <div class="callout-title">🔍 ملحوظة دقيقة من السلايد (Slide 32)</div>
            في السلايد رقم 32 عند <code>F11</code> كاتب الدالة البوليانية صح <code>x + y'</code> لكن نسي علامة الـ prime في عمود الـ Microoperation وكتب <code>A ∨ B</code> — الصحيح هو <strong><code>F ← A ∨ B'</code></strong>.
          </div>
          ${D.logicCircuit1stage}
          <h4>تطبيقات العمليات المنطقية على البتّات <span class="term">Bit Manipulation</span> (مضمونة في الامتحان!)</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>العملية</th><th>المعادلة</th><th>تأثير كل بت في <code>B</code> على <code>A</code></th><th>مثال (<code>A=1100, B=1010</code>)</th></tr></thead>
              <tbody>
                <tr><td><strong>Selective-Set</strong></td><td><code>A ← A ∨ B</code></td><td class="ar-left">لو <code>B=1</code> → خلي <code>A=1</code>؛ لو <code>0</code> تفضل زي ما هي</td><td><code>1110</code></td></tr>
                <tr><td><strong>Selective-Complement</strong></td><td><code>A ← A ⊕ B</code></td><td class="ar-left">لو <code>B=1</code> → اعكس بت <code>A</code>؛ لو <code>0</code> تفضل زي ما هي</td><td><code>0110</code></td></tr>
                <tr><td><strong>Selective-Clear</strong></td><td><code>A ← A ∧ B'</code></td><td class="ar-left">لو <code>B=1</code> → صفّر بت <code>A</code>؛ لو <code>0</code> تفضل زي ما هي</td><td><code>0100</code></td></tr>
                <tr><td><strong>Mask (Delete)</strong></td><td><code>A ← A ∧ B</code></td><td class="ar-left">لو <code>B=0</code> → صفّر بت <code>A</code>؛ لو <code>1</code> تفضل زي ما هي</td><td><code>1000</code></td></tr>
                <tr><td><strong>Clear</strong></td><td><code>A ← A ⊕ B</code></td><td class="ar-left">لو البتّين متساويين → <code>0</code>؛ مختلفين → <code>1</code> (لو <code>B=A</code> تتصفر كلها!)</td><td><code>0110</code></td></tr>
                <tr><td><strong>Insert</strong></td><td><code>A ← (A ∧ B) ∨ C</code></td><td class="ar-left">خطوتين: <strong>Mask</strong> لتصفير المكان ثم <strong>OR</strong> لإدخال البتات الجديدة</td><td>مثال Slide 41 بالأسفل</td></tr>
                <tr><td><strong>Compare</strong></td><td><code>A ← A ⊕ B</code></td><td class="ar-left">لو الناتج كله أصفار ← المسجلين متطابقين!</td><td><code>0110</code> (غير متطابقين)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout example">
            <div class="callout-title">✅ حل أمثلة السلايدات غير المحلولة (Slides 34, 41, 42)</div>
            <p><strong>مثال Slide 34:</strong> <code>A = 11011001</code>، عايزين نغيّره إلى <code>01101101</code>. إيه قيمة <code>B</code> والعملية؟<br>
            نبص للبتات اللي اتغيرت: البتات <code>7, 5, 4, 2</code> اتعكست (<code>1→0, 0→1, 1→0, 0→1</code>) والباقي زي ما هو! ده معناه إن العملية <strong>Selective-Complement (XOR)</strong> أو نستخدم <code>B = A ⊕ Desired</code>:<br>
            <code>11011001 ⊕ 01101101 = <strong>10110100</strong></code> ← إذن <strong><code>B = 10110100</code> والعملية <code>XOR (Selective-Complement)</code></strong>.</p>
            <p><strong>مثال Slide 41 (Insert):</strong> إدخال <code>1010</code> مكان آخر 4 بت في <code>A = 1101 1000 1011 0001</code>:<br>
            (1) Mask مع <code>1111 1111 1111 0000</code> → الناتج <code>1101 1000 1011 0000</code>.<br>
            (2) OR مع <code>0000 0000 0000 1010</code> → الناتج النهائي <code>1101 1000 1011 <strong>1010</strong></code>.</p>
            <p><strong>مثال Slide 42:</strong> تصميم مرحلة واحدة لـ <code>XOR, XNOR, NOR, NAND</code>:</p>
            ${D.exampleLogicCircuit}
          </div>
        `
      },
      {
        id: 'ch1-s6',
        title: '6. عمليات الإزاحة ووحدة الحساب والمنطق والإزاحة (ALSU)',
        titleEn: 'Shift Microoperations & ALSU',
        ref: 'Slides 43–50',
        html: `
          <p>الفرق الوحيد بين أنواع الإزاحة الثلاثة هو: <strong>إيه اللي بيدخل في الـ <span class="term">Serial Input</span></strong>!</p>
          ${D.shiftTypes}
          <ul class="bullet-list">
            <li><strong>Logical Shift (<code>shr</code>, <code>shl</code>):</strong> المدخل التسلسلي دايماً <strong><code>0</code></strong>. (تُستخدم للأرقام غير الموقّعة unsigned).</li>
            <li><strong>Circular Shift / Rotate (<code>cir</code>, <code>cil</code>):</strong> البت اللي بتخرج من طرف بتلف وتدخل من الطرف التاني — <strong>مفيش أي بت بتضيع!</strong></li>
            <li><strong>Arithmetic Shift (<code>ashr</code>, <code>ashl</code>):</strong> مخصّصة للأرقام <strong>الموقّعة <span class="en">(Signed Binary Numbers)</span></strong>؛ <code>ashl</code> تضرب في <strong>2</strong> و <code>ashr</code> تقسم على <strong>2</strong> مع <strong>الحفاظ على إشارة الرقم</strong> (في <code>ashr</code> بت الإشارة بتتكرر في مكانها).</li>
          </ul>
          <div class="callout trap">
            <div class="callout-title">🔥 شرط الـ Overflow في Arithmetic Shift Left (Slide 48)</div>
            <div class="formula">V = R(n-1) ⊕ R(n-2)   (BEFORE the shift!)</div>
            قبل تنفيذ <code>ashl</code>، لو <strong>أول بتّين على اليسار مختلفين</strong> (<code>01</code> أو <code>10</code>)، فالإزاحة لليسار هتغيّر إشارة الرقم وهيحصل <strong>Overflow (<code>V = 1</code>)</strong>!
          </div>
          <div class="callout example">
            <div class="callout-title">✅ حل مثال السلايد (Slide 46) — تتابع الإزاحات</div>
            القيمة المبدئية: <code>R = 11011101</code><br>
            1. <code>shl</code> (إزاحة منطقية يسار، دخول 0 من اليمين): <strong><code>10111010</code></strong><br>
            2. <code>cir</code> (إزاحة دائرية يمين، البت 0 من اليمين تلف لليسار): <strong><code>01011101</code></strong><br>
            3. <code>shr</code> (إزاحة منطقية يمين، دخول 0 من اليسار): <strong><code>00101110</code></strong><br>
            4. <code>cil</code> (إزاحة دائرية يسار، البت 0 من اليسار تلف لليمين): <strong><code>01011100</code></strong>
          </div>
          <h4>وحدة <span class="term">Arithmetic Logic Shift Unit (ALSU)</span></h4>
          <p>بتدمج الدائرة الحسابية + الدائرة المنطقية + الإزاحة في مرحلة واحدة بتتحكم فيها <strong>5 إشارات</strong>: <code>S3, S2, S1, S0, Cin</code>.</p>
          ${D.alsuBlock}
          <div class="table-wrap">
            <table>
              <thead><tr><th>S3</th><th>S2</th><th>S1</th><th>S0</th><th>Cin</th><th>العملية</th><th>الوظيفة</th></tr></thead>
              <tbody>
                <tr><td>0</td><td>0</td><td>0</td><td>0</td><td>0 / 1</td><td><code>F = A</code> / <code>A + 1</code></td><td>Transfer A / Increment A</td></tr>
                <tr><td>0</td><td>0</td><td>0</td><td>1</td><td>0 / 1</td><td><code>F = A + B</code> / <code>A + B + 1</code></td><td>Addition / Add with carry</td></tr>
                <tr><td>0</td><td>0</td><td>1</td><td>0</td><td>0 / 1</td><td><code>F = A + B'</code> / <code>A + B' + 1</code></td><td>Sub w/ borrow / Subtract</td></tr>
                <tr><td>0</td><td>0</td><td>1</td><td>1</td><td>0 / 1</td><td><code>F = A - 1</code> / <code>A</code></td><td>Decrement A / Transfer A</td></tr>
                <tr><td>0</td><td>1</td><td>0</td><td>0</td><td>X</td><td><code>F = A ∧ B</code></td><td>AND</td></tr>
                <tr><td>0</td><td>1</td><td>0</td><td>1</td><td>X</td><td><code>F = A ∨ B</code></td><td>OR</td></tr>
                <tr><td>0</td><td>1</td><td>1</td><td>0</td><td>X</td><td><code>F = A ⊕ B</code></td><td>XOR</td></tr>
                <tr><td>0</td><td>1</td><td>1</td><td>1</td><td>X</td><td><code>F = A'</code></td><td>Complement A</td></tr>
                <tr><td>1</td><td>0</td><td>X</td><td>X</td><td>X</td><td><code>F = shr A</code></td><td>Shift right A</td></tr>
                <tr><td>1</td><td>1</td><td>X</td><td>X</td><td>X</td><td><code>F = shl A</code></td><td>Shift left A</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>ملحوظة سريعة:</strong> جرب كل العمليات دي بنفسك عملياً في قسم <strong>"المعامل التفاعلية"</strong> عشان تثبت في دماغك للأبد!</p>
        `
      }
    ]
  },

  /* ===================== CHAPTER 2 ===================== */
  {
    id: 'ch2',
    num: 2,
    cssClass: 'ch2',
    titleAr: 'تنظيم وتصميم الحاسب الأساسي',
    titleEn: 'Basic Computer Organization & Design',
    slides: 'Slides 51–88',
    desc: 'نموذج M. Morris Mano للحاسب الأساسي (4096×16)، التعليمات وأنماط العنونة، المسجلات الـ 8، الناقل المشترك، وحدة التحكم، دورة التعليمة، الإدخال/الإخراج والمقاطعة (Interrupt).',
    sections: [
      {
        id: 'ch2-s1',
        title: '1. نموذج الحاسب الأساسي وصيغ التعليمات وأنماط العنونة',
        titleEn: 'Basic Computer, Formats & Addressing Modes',
        ref: 'Slides 52–56 & 63',
        html: `
          <p>نموذج <span class="term">Basic Computer (BC)</span> من كتاب M. Morris Mano بيتكون من <strong>CPU</strong> و <strong>Memory</strong> بحجم <strong><code>4096 × 16</code></strong> (يعني <code>4096 = 2¹²</code> كلمة ← محتاجين <strong>12-bit address</strong>، وكل كلمة طولها <strong>16 bits</strong>).</p>
          ${D.instructionFormats}
          <ul class="bullet-list">
            <li><strong>Bit 15 = <code>I</code> (Addressing Mode):</strong> <code>0</code> يعني <span class="en">Direct Addressing</span>، و <code>1</code> يعني <span class="en">Indirect Addressing</span>.</li>
            <li><strong>Bits 14–12 = Opcode (3 bits):</strong> بتدي <code>2³ = 8</code> احتمالات (<code>000</code> إلى <code>110</code> للـ Memory-Reference، و <code>111</code> للـ Register-Reference لو <code>I=0</code> أو I/O لو <code>I=1</code>).</li>
            <li><strong>Bits 11–0 (12 bits):</strong> عنوان الذاكرة في MRI، أو بتّات العملية في Register-Ref / I/O.</li>
          </ul>
          ${D.addressingModes}
          <div class="callout important">
            <div class="callout-title">📌 تعريف مهم — Effective Address (EA)</div>
            هو العنوان الفعلي المباشر اللي نقدر نستخدمه فوراً من غير أي تعديل عشان نجيب الـ <span class="en">operand</span> (أو نقفز ليه في تعليمات الـ branch).
            • في <strong>Direct (<code>I=0</code>):</strong> <code>EA = Address field</code> (مثال: <code>457</code>).<br>
            • في <strong>Indirect (<code>I=1</code>):</strong> <code>EA = M[Address field]</code> (مثال: <code>M[300] = 1350</code>).
          </div>
        `
      },
      {
        id: 'ch2-s2',
        title: '2. مسجلات الحاسب الأساسي والناقل المشترك (16-bit Bus)',
        titleEn: 'BC Registers & 16-bit Common Bus',
        ref: 'Slides 57–62',
        html: `
          <p>الحاسب الأساسي فيه <strong>8 مسجلات أساسية</strong> (+ <code>SC</code> كعداد تسلسل 4-bit). احفظ حجم كل واحد صم — ده سؤال كلاسيكي في كل امتحان!</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>المسجل</th><th>الحجم (Bits)</th><th>الاسم الكامل</th><th>الوظيفة</th><th>رقم مدخل Bus</th></tr></thead>
              <tbody>
                <tr><td><code>AR</code></td><td><strong>12</strong></td><td class="ltr-left">Address Register</td><td class="ar-left">يحمل عنوان الذاكرة</td><td><code>1</code> (<code>001</code>)</td></tr>
                <tr><td><code>PC</code></td><td><strong>12</strong></td><td class="ltr-left">Program Counter</td><td class="ar-left">يحمل عنوان التعليمة القادمة</td><td><code>2</code> (<code>010</code>)</td></tr>
                <tr><td><code>DR</code></td><td><strong>16</strong></td><td class="ltr-left">Data Register</td><td class="ar-left">يحمل الـ operand المقروء من الذاكرة</td><td><code>3</code> (<code>011</code>)</td></tr>
                <tr><td><code>AC</code></td><td><strong>16</strong></td><td class="ltr-left">Accumulator</td><td class="ar-left">المسجل العام الوحيد للحساب والمنطق</td><td><code>4</code> (<code>100</code>)</td></tr>
                <tr><td><code>IR</code></td><td><strong>16</strong></td><td class="ltr-left">Instruction Register</td><td class="ar-left">يحمل كود التعليمة الحالية</td><td><code>5</code> (<code>101</code>)</td></tr>
                <tr><td><code>TR</code></td><td><strong>16</strong></td><td class="ltr-left">Temporary Register</td><td class="ar-left">تخزين مؤقت للبيانات الوسيطة (مثل Interrupt)</td><td><code>6</code> (<code>110</code>)</td></tr>
                <tr><td><code>Memory</code></td><td><strong>4096×16</strong></td><td class="ltr-left">RAM Unit</td><td class="ar-left">البرامج والبيانات</td><td><code>7</code> (<code>111</code>)</td></tr>
                <tr><td><code>INPR</code></td><td><strong>8</strong></td><td class="ltr-left">Input Register</td><td class="ar-left">حرف الإدخال (يدخل فقط لـ ALU→AC)</td><td>— (مش ع الـ Bus!)</td></tr>
                <tr><td><code>OUTR</code></td><td><strong>8</strong></td><td class="ltr-left">Output Register</td><td class="ar-left">حرف الإخراج (ياخد أقل 8 بت من الـ Bus)</td><td>— (يستقبل فقط)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout trap">
            <div class="callout-title">⚠️ تريكات الـ Common Bus (Slide 62)</div>
            <ul class="bullet-list">
              <li><code>S2S1S0 = 000</code> ← لا يوجد مصدر مختار (<code>none / x</code>).</li>
              <li>لما <code>AR</code> أو <code>PC</code> (12-bit) يتحطّوا على الـ 16-bit Bus، بيتحط <strong>4 أصفار (<code>0000</code>) في أعلى 4 بت</strong>.</li>
              <li>لما <code>OUTR</code> (8-bit) يقرأ من الـ Bus، بياخد <strong>أقل 8 بت <span class="en">(low-order 8 bits)</span></strong>.</li>
              <li>المسجلين <code>IR</code> و <code>OUTR</code> عندهم إشارة <code>LD</code> فقط (بدون <code>INR</code> أو <code>CLR</code>).</li>
              <li><code>INPR</code> ملهوش خط للخروج على الـ Common Bus؛ بيتوصل مباشرة بالـ <strong>Adder &amp; Logic Circuit</strong> المتصل بـ <code>AC</code>!</li>
            </ul>
          </div>
        `
      },
      {
        id: 'ch2-s3',
        title: '3. مجموعة تعليمات الحاسب الأساسي الكاملة (25 تعليمة)',
        titleEn: 'Complete Instruction Set (Hex Codes)',
        ref: 'Slides 64–65',
        html: `
          <p>إجمالي التعليمات في الحاسب الأساسي = <strong>25 تعليمة</strong>: 7 Memory-Reference + 12 Register-Reference + 6 Input-Output.</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>الفئة</th><th>الرمز</th><th>Hex (I=0)</th><th>Hex (I=1)</th><th>الوصف</th></tr></thead>
              <tbody>
                <tr><td rowspan="7"><strong>Memory<br>Ref</strong><br><small>(MRI)</small></td><td><code>AND</code></td><td><code>0xxx</code></td><td><code>8xxx</code></td><td class="ar-left">AND memory word to AC</td></tr>
                <tr><td><code>ADD</code></td><td><code>1xxx</code></td><td><code>9xxx</code></td><td class="ar-left">Add memory word to AC (carry → E)</td></tr>
                <tr><td><code>LDA</code></td><td><code>2xxx</code></td><td><code>Axxx</code></td><td class="ar-left">Load AC from memory</td></tr>
                <tr><td><code>STA</code></td><td><code>3xxx</code></td><td><code>Bxxx</code></td><td class="ar-left">Store AC into memory</td></tr>
                <tr><td><code>BUN</code></td><td><code>4xxx</code></td><td><code>Cxxx</code></td><td class="ar-left">Branch unconditionally</td></tr>
                <tr><td><code>BSA</code></td><td><code>5xxx</code></td><td><code>Dxxx</code></td><td class="ar-left">Branch and save return address</td></tr>
                <tr><td><code>ISZ</code></td><td><code>6xxx</code></td><td><code>Exxx</code></td><td class="ar-left">Increment and skip if zero</td></tr>
                <tr><td rowspan="12"><strong>Register<br>Ref</strong><br><small>(<code>r = D7I'T3</code>)</small></td><td><code>CLA</code></td><td colspan="2"><code>7800</code> (B11)</td><td class="ar-left"><code>AC ← 0</code> (Clear AC)</td></tr>
                <tr><td><code>CLE</code></td><td colspan="2"><code>7400</code> (B10)</td><td class="ar-left"><code>E ← 0</code> (Clear E)</td></tr>
                <tr><td><code>CMA</code></td><td colspan="2"><code>7200</code> (B9)</td><td class="ar-left"><code>AC ← AC'</code> (Complement AC)</td></tr>
                <tr><td><code>CME</code></td><td colspan="2"><code>7100</code> (B8)</td><td class="ar-left"><code>E ← E'</code> (Complement E)</td></tr>
                <tr><td><code>CIR</code></td><td colspan="2"><code>7080</code> (B7)</td><td class="ar-left">Circulate right AC &amp; E</td></tr>
                <tr><td><code>CIL</code></td><td colspan="2"><code>7040</code> (B6)</td><td class="ar-left">Circulate left AC &amp; E</td></tr>
                <tr><td><code>INC</code></td><td colspan="2"><code>7020</code> (B5)</td><td class="ar-left"><code>AC ← AC + 1</code></td></tr>
                <tr><td><code>SPA</code></td><td colspan="2"><code>7010</code> (B4)</td><td class="ar-left">Skip if AC positive (<code>AC(15) = 0</code>)</td></tr>
                <tr><td><code>SNA</code></td><td colspan="2"><code>7008</code> (B3)</td><td class="ar-left">Skip if AC negative (<code>AC(15) = 1</code>)</td></tr>
                <tr><td><code>SZA</code></td><td colspan="2"><code>7004</code> (B2)</td><td class="ar-left">Skip if AC = 0</td></tr>
                <tr><td><code>SZE</code></td><td colspan="2"><code>7002</code> (B1)</td><td class="ar-left">Skip if E = 0</td></tr>
                <tr><td><code>HLT</code></td><td colspan="2"><code>7001</code> (B0)</td><td class="ar-left">Halt computer (<code>S ← 0</code>)</td></tr>
                <tr><td rowspan="6"><strong>I/O</strong><br><small>(<code>p = D7IT3</code>)</small></td><td><code>INP</code></td><td colspan="2"><code>F800</code> (B11)</td><td class="ar-left"><code>AC(0-7) ← INPR, FGI ← 0</code></td></tr>
                <tr><td><code>OUT</code></td><td colspan="2"><code>F400</code> (B10)</td><td class="ar-left"><code>OUTR ← AC(0-7), FGO ← 0</code></td></tr>
                <tr><td><code>SKI</code></td><td colspan="2"><code>F200</code> (B9)</td><td class="ar-left">If <code>FGI = 1</code> then <code>PC ← PC + 1</code></td></tr>
                <tr><td><code>SKO</code></td><td colspan="2"><code>F100</code> (B8)</td><td class="ar-left">If <code>FGO = 1</code> then <code>PC ← PC + 1</code></td></tr>
                <tr><td><code>ION</code></td><td colspan="2"><code>F080</code> (B7)</td><td class="ar-left"><code>IEN ← 1</code> (Interrupt On)</td></tr>
                <tr><td><code>IOF</code></td><td colspan="2"><code>F040</code> (B6)</td><td class="ar-left"><code>IEN ← 0</code> (Interrupt Off)</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>اكتمال مجموعة التعليمات <span class="term">Instruction Set Completeness</span> (4 فئات):</strong>
          (1) <strong>Functional</strong> (حسابية ومنطقية وإزاحة: <code>ADD, CMA, INC, CIR, CIL, AND, CLA</code>) •
          (2) <strong>Transfer</strong> (نقل بين الذاكرة والمسجلات: <code>LDA, STA</code>) •
          (3) <strong>Control</strong> (تحكم في التسلسل: <code>BUN, BSA, ISZ</code>) •
          (4) <strong>Input/Output</strong> (<code>INP, OUT</code>).</p>
        `
      },
      {
        id: 'ch2-s4',
        title: '4. وحدة التحكم والتوقيت (Hardwired vs Micro-programmed)',
        titleEn: 'Control Unit, Timing & Instruction Cycle',
        ref: 'Slides 66–71',
        html: `
          <div class="table-wrap">
            <table>
              <thead><tr><th>وجه المقارنة</th><th>Hardwired Control (المستخدمة في BC)</th><th>Micro-programmed Control</th></tr></thead>
              <tbody>
                <tr><td><strong>البنية</strong></td><td class="ar-left">دوائر توافقية وتتابعية <span class="en">(gates, decoders, FFs)</span></td><td class="ar-left">معلومات التحكم مخزنة في <span class="en">Control Memory</span></td></tr>
                <tr><td><strong>السرعة</strong></td><td class="ar-left"><strong>أسرع جداً</strong> <span class="en">(optimized for speed)</span></td><td class="ar-left">أبطأ نسبياً (تقرأ من ذاكرة داخلية)</td></tr>
                <tr><td><strong>سهولة التعديل</strong></td><td class="ar-left">صعبة — تحتاج تغيير أسلاك وهاردوير</td><td class="ar-left">سهلة — تحديث الـ micro-program فقط!</td></tr>
              </tbody>
            </table>
          </div>
          ${D.controlUnitBC}
          <p>التوقيت بيتم عبر <strong>4-bit Sequence Counter (SC)</strong> متوصل بـ <strong>4×16 Decoder</strong> لإخراج إشارات التوقيت <code>T0, T1, …, T15</code>. ولو حصل شرط معين زي <code>D3T4: SC ← 0</code> فالعداد بيتصفر ويرجع لـ <code>T0</code>.</p>
          <h4>مراحل دورة التعليمة <span class="term">Instruction Cycle</span> (4 خطوات)</h4>
          <ol class="bullet-list">
            <li><strong>Fetch</strong> (<code>T0, T1</code>): جلب التعليمة من الذاكرة وزيادة <code>PC</code>.</li>
            <li><strong>Decode</strong> (<code>T2</code>): فك شفرة <code>IR(12-14)</code>، وضع <code>IR(0-11)</code> في <code>AR</code>، و <code>IR(15)</code> في <code>I</code>.</li>
            <li><strong>Read Effective Address</strong> (<code>T3</code> لو كانت MRI غير مباشرة <code>D7'IT3</code>): <code>AR ← M[AR]</code>.</li>
            <li><strong>Execute</strong>: تنفيذ التعليمة وتصفير <code>SC ← 0</code>.</li>
          </ol>
          ${D.instructionCycleFlow}
          <div class="rtl-box">
<span class="sig">T0:</span> AR ← PC                              <span class="cmt">; Bus select S2S1S0 = 010 (PC → Bus), LD(AR)</span>
<span class="sig">T1:</span> IR ← M[AR],  PC ← PC + 1             <span class="cmt">; Bus select S2S1S0 = 111 (Mem → Bus), Read, LD(IR), INR(PC)</span>
<span class="sig">T2:</span> D0..D7 ← Decode IR(12-14),
    AR ← IR(0-11),  I ← IR(15)
<span class="sig">D7'IT3:</span>  AR ← M[AR]                      <span class="cmt">; Indirect MRI: fetch effective address</span>
<span class="sig">D7'I'T3:</span> Nothing                         <span class="cmt">; Direct MRI: EA is already in AR</span>
<span class="sig">D7I'T3:</span>  Execute Register-Ref, SC ← 0    <span class="cmt">; r = D7 I' T3</span>
<span class="sig">D7IT3:</span>   Execute Input-Output, SC ← 0    <span class="cmt">; p = D7 I T3</span>
          </div>
        `
      },
      {
        id: 'ch2-s5',
        title: '5. تعليمات المرجع للذاكرة (MRI) بالتفصيل و BSA/ISZ',
        titleEn: 'Memory-Reference Instructions & RTL',
        ref: 'Slides 72–77',
        html: `
          <p>كل تعليمات MRI بتبدأ تنفيذها عند التوقيت <strong><code>T4</code></strong> (لأن <code>T3</code> محجوز لجلب الـ EA لو كانت indirect):</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>التعليمة</th><th>Decoder</th><th>عمليات RTL بالترتيب الزمني</th><th>عدد النبضات</th></tr></thead>
              <tbody>
                <tr><td><code>AND</code></td><td><code>D0</code></td><td class="ltr-left"><code>D0T4: DR ← M[AR]</code><br><code>D0T5: AC ← AC ∧ DR, SC ← 0</code></td><td>T4–T5</td></tr>
                <tr><td><code>ADD</code></td><td><code>D1</code></td><td class="ltr-left"><code>D1T4: DR ← M[AR]</code><br><code>D1T5: AC ← AC + DR, E ← Cout, SC ← 0</code></td><td>T4–T5</td></tr>
                <tr><td><code>LDA</code></td><td><code>D2</code></td><td class="ltr-left"><code>D2T4: DR ← M[AR]</code><br><code>D2T5: AC ← DR, SC ← 0</code></td><td>T4–T5</td></tr>
                <tr><td><code>STA</code></td><td><code>D3</code></td><td class="ltr-left"><code>D3T4: M[AR] ← AC, SC ← 0</code></td><td>T4 فقط!</td></tr>
                <tr><td><code>BUN</code></td><td><code>D4</code></td><td class="ltr-left"><code>D4T4: PC ← AR, SC ← 0</code></td><td>T4 فقط!</td></tr>
                <tr><td><code>BSA</code></td><td><code>D5</code></td><td class="ltr-left"><code>D5T4: M[AR] ← PC, AR ← AR + 1</code><br><code>D5T5: PC ← AR, SC ← 0</code></td><td>T4–T5</td></tr>
                <tr><td><code>ISZ</code></td><td><code>D6</code></td><td class="ltr-left"><code>D6T4: DR ← M[AR]</code><br><code>D6T5: DR ← DR + 1</code><br><code>D6T6: M[AR] ← DR, if(DR=0) PC ← PC+1, SC ← 0</code></td><td>T4–T6 (الأطول!)</td></tr>
              </tbody>
            </table>
          </div>
          ${D.bsaDiagram}
          <div class="callout trap">
            <div class="callout-title">⚠️ تركة امتحان — ليه <code>LDA</code> بتعدّي على <code>DR</code>؟</div>
            لأن مفيش توصيلة مباشرة من الذاكرة لمدخل التحميل في <code>AC</code>؛ لازم تمر عبر <code>DR</code> (المتوصل بالـ Adder &amp; Logic Circuit اللي بيغذي <code>AC</code>). وكمان لاحظ إن <strong><code>ISZ</code> أطول تعليمة</strong> (بتخلص عند <code>T6</code>)، بينما <strong><code>STA</code> و <code>BUN</code> الأقصر</strong> (بيخلصوا عند <code>T4</code>).
          </div>
        `
      },
      {
        id: 'ch2-s6',
        title: '6. الإدخال والإخراج والمقاطعة (I/O & Interrupt Cycle)',
        titleEn: 'I/O Configuration & Interrupt',
        ref: 'Slides 78–83',
        html: `
          ${D.ioConfigDiagram}
          <p>العناصر: <code>INPR</code> (8-bit)، <code>OUTR</code> (8-bit)، علم الإدخال <code>FGI</code> (1-bit)، علم الإخراج <code>FGO</code> (1-bit)، وتمكين المقاطعة <code>IEN</code> (1-bit). الاتصال مع الـ Terminal بيكون <strong>Serial</strong>، ومع الـ AC بيكون <strong>Parallel</strong>. ووظيفة الـ Flags هي <strong>مزامنة فرق السرعة <span class="en">(synchronize timing difference)</span></strong> بين الأجهزة البطيئة والـ CPU السريع.</p>
          <div class="two-col">
            <div class="mini-card">
              <h4>⌨️ عملية الإدخال (Input — <code>FGI</code>)</h4>
              <ol class="bullet-list">
                <li>في البداية: <strong><code>FGI = 0</code></strong>.</li>
                <li>عند ضغط زر: يُشَفَّت الحرف (8-bit) إلى <code>INPR</code> ويُضبط <strong><code>FGI = 1</code></strong>.</li>
                <li>طالما <code>FGI = 1</code>، لا يمكن كتابة حرف جديد فوق <code>INPR</code>.</li>
                <li>الكمبيوتر يقرأ الحرف إلى <code>AC(0-7)</code> ويصفّر <strong><code>FGI = 0</code></strong>.</li>
              </ol>
            </div>
            <div class="mini-card">
              <h4>🖨️ عملية الإخراج (Output — <code>FGO</code>)</h4>
              <ol class="bullet-list">
                <li>في البداية: <strong><code>FGO = 1</code></strong> (انتبه! عكس FGI!).</li>
                <li>لو <code>FGO = 1</code>: ينقل <code>AC(0-7)</code> إلى <code>OUTR</code> ويصفّر <strong><code>FGO = 0</code></strong>.</li>
                <li>طالما <code>FGO = 0</code>، الطابعة مشغولة وممنوع تحميل حرف جديد.</li>
                <li>عند انتهاء الطباعة: الجهاز يعيد ضبط <strong><code>FGO = 1</code></strong>.</li>
              </ol>
            </div>
          </div>
          <h4>دورة المقاطعة <span class="term">Interrupt Cycle</span> (Flip-Flop <code>R</code>)</h4>
          <p>من الوصف الكامل للحاسب (Slide 82)، ده هو المنطق الكامل للمقاطعة (سؤال امتحان خطير جداً!):</p>
          <div class="rtl-box">
<span class="cmt">; Interrupt Flip-Flop R set condition:</span>
<span class="sig">T0'T1'T2'(IEN)(FGI + FGO):</span>  R ← 1

<span class="cmt">; Interrupt Cycle (when R = 1, instead of normal Fetch!):</span>
<span class="sig">RT0:</span>  AR ← 0,  TR ← PC
<span class="sig">RT1:</span>  M[AR] ← TR,  PC ← 0        <span class="cmt">; Save return address at M[0]!</span>
<span class="sig">RT2:</span>  PC ← PC + 1,  IEN ← 0,  R ← 0,  SC ← 0  <span class="cmt">; Jump to M[1] &amp; disable interrupts!</span>
          </div>
          <p><strong>لاحظ الفرق العبقري:</strong> دورة الـ Fetch العادية شرطها <strong><code>R'T0, R'T1, R'T2</code></strong>، ودورة الـ Interrupt شرطها <strong><code>RT0, RT1, RT2</code></strong>. في المقاطعة عنوان العودة بيتخزّن في <strong><code>M[0]</code></strong> والتنفيذ يبدأ من <strong><code>M[1]</code></strong> (اللي غالباً فيها <code>BUN</code> لروتين المقاطعة ISR).</p>
        `
      },
      {
        id: 'ch2-s7',
        title: '7. تصميم الحاسب الأساسي ودوائر التحكم في AR و Bus و AC',
        titleEn: 'Design of BC, AR, Common Bus & AC Logic',
        ref: 'Slides 84–88',
        html: `
          <p><strong>مكونات الحاسب الأساسي الكاملة (Slide 84):</strong>
          ذاكرة <code>4096×16</code> • <strong>9 مسجلات</strong> (<code>AR, PC, DR, AC, IR, TR, OUTR, INPR, SC</code>) • <strong>7 Flip-Flops للحالة</strong> (<code>I, S, E, R, IEN, FGI, FGO</code>) • محلّلي شفرة (<code>3×8</code> و <code>4×16</code>) • <code>16-bit Common Bus</code> • بوابات التحكم • دائرة <code>Adder &amp; Logic</code> متصلة بـ <code>AC</code>.</p>
          <h4>مثال تصميم إشارات التحكم لمسجل <code>AR</code> (Slide 85)</h4>
          <p>بندوّر في جدول الـ Complete Computer Description على <strong>كل</strong> سطر بيغيّر قيمة <code>AR</code>:</p>
          <div class="formula">LD(AR) = R'T0 + R'T2 + D'7IT3   |   CLR(AR) = RT0   |   INR(AR) = D5T4</div>
          ${D.arControlCircuit}
          <h4>التحكم في الناقل المشترك <span class="term">Common Bus Encoder</span> (Slide 86)</h4>
          <p>معادلات الـ <strong>Encoder</strong> ذو 7 مداخل (<code>x1..x7</code>) لإخراج <code>S2, S1, S0</code>:</p>
          <div class="formula">S0 = x1 + x3 + x5 + x7   |   S1 = x2 + x3 + x6 + x7   |   S2 = x4 + x5 + x6 + x7</div>
          <p>ولإيجاد معادلة أي <code>xᵢ</code> بنبحث عن كل جملة يكون فيها المسجل رقم <code>i</code> هو <strong>المصدر (الطرف الأيمن)</strong>. مثال السلايد لـ <code>AR</code> (رقم <code>x1</code>):
          <code>D4T4: PC ← AR</code> و <code>D5T5: PC ← AR</code> ← إذن <strong><code>x1 = D4T4 + D5T5</code></strong>.</p>
          <h4>تصميم منطق الـ Accumulator (<code>AC</code>) — Slides 87–88</h4>
          <p>العمليات الـ 9 اللي بتغيّر <code>AC</code> بتتجمع على 3 خطوط تحكم رئيسية:</p>
          <ul class="bullet-list">
            <li><strong><code>LD(AC)</code> =</strong> <code>D0T5</code> (AND) + <code>D1T5</code> (ADD) + <code>D2T5</code> (DR) + <code>pB11</code> (INPR) + <code>rB9</code> (COM) + <code>rB7</code> (SHR) + <code>rB6</code> (SHL) — <strong>7 مداخل OR</strong>!</li>
            <li><strong><code>INR(AC)</code> =</strong> <code>rB5</code> (INC).</li>
            <li><strong><code>CLR(AC)</code> =</strong> <code>rB11</code> (CLA).</li>
          </ul>
          <p>مداخل دائرة الـ <code>Adder and Logic Circuit</code> المتصلة بـ <code>AC</code> هي: <strong><code>AC</code> (16-bit)</strong> + <strong><code>DR</code> (16-bit)</strong> + <strong><code>INPR</code> (8-bit)</strong>.</p>
        `
      }
    ]
  },

  /* ===================== CHAPTER 3 ===================== */
  {
    id: 'ch3',
    num: 3,
    cssClass: 'ch3',
    titleAr: 'برمجة الحاسب الأساسي',
    titleEn: 'Programming the Basic Computer',
    slides: 'Slides 89–113',
    desc: 'لغة الآلة والتجميع (Assembly)، التعليمات الوهمية (Pseudo-instructions)، البرامج الحسابية والمنطقية، المُجمّع ثنائي المرور (Two-Pass Assembler)، الحلقات (Loops)، والدوال الفرعية (Subroutines).',
    sections: [
      {
        id: 'ch3-s1',
        title: '1. هرمية لغات البرمجة وقواعد لغة التجميع (Assembly Syntax)',
        titleEn: 'Language Hierarchy, Syntax & Pseudo-Instructions',
        ref: 'Slides 90–97',
        html: `
          <div class="two-col">
            <div class="mini-card">
              <h4>مستويات اللغات الثلاثة</h4>
              <ol class="bullet-list">
                <li><strong>Machine Language:</strong> كود ثنائي <code>0/1</code> أو سادس عشري <code>Hex</code> (مثال: <code>2004, 1005, 3006, 7001</code>).</li>
                <li><strong>Assembly Language:</strong> كود رمزي <span class="en">(Symbolic Code)</span> يُترجم بواسطة <strong><span class="en">Assembler</span></strong>.</li>
                <li><strong>High-Level Language:</strong> مثل <code>Fortran</code> (مثال: <code>C = A + B</code>) يُترجم بواسطة <strong><span class="en">Compiler</span></strong>.</li>
              </ol>
            </div>
            <div class="mini-card">
              <h4>أعمدة سطر Assembly الـ 3 (Fields)</h4>
              <ol class="bullet-list">
                <li><strong>Label field:</strong> اختياري، عنوان رمزي بحد أقصى <strong>3 حروف</strong>، وينتهي بفاصلة <code>,</code>.</li>
                <li><strong>Instruction field:</strong> تعليمة آلة (MRI مثل <code>ADD OPR</code> أو <code>ADD PTR I</code>، أو Non-MRI بدون عنوان) أو <strong>Pseudo-instruction</strong>.</li>
                <li><strong>Comment field:</strong> اختياري، يبدأ بـ <code>/</code>.</li>
              </ol>
            </div>
          </div>
          <h4>التعليمات الوهمية <span class="term">Pseudo-Instructions</span> (Slide 97)</h4>
          <p>هي توجيهات للـ Assembler نفسه ومش بتتحول لكود آلة مباشرة (ما عدا <code>DEC/HEX</code> اللي بتخزّن أرقام):</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>التعليمة</th><th>المعنى</th><th>ملاحظة امتحانية</th></tr></thead>
              <tbody>
                <tr><td><code>ORG N</code></td><td class="ar-left">عنوان البداية (بالـ <strong>Hexadecimal</strong>) للسطر التالي</td><td>يضبط قيمة <code>LC ← N</code> ولا يأخذ مكاناً في الذاكرة</td></tr>
                <tr><td><code>END</code></td><td class="ar-left">نهاية البرنامج الرمزي <span class="en">(End of symbolic program)</span></td><td>يوقف عملية التجميع</td></tr>
                <tr><td><code>DEC N</code></td><td class="ar-left">تحويل رقم عشري موقّع <span class="en">(Signed Decimal)</span> إلى Binary</td><td>مثلاً <code>DEC 83</code> → <code>0053</code> و <code>DEC -23</code> → <code>FFE9</code></td></tr>
                <tr><td><code>HEX N</code></td><td class="ar-left">تحويل رقم سادس عشري إلى Binary</td><td>مثلاً <code>HEX 0</code> → <code>0000</code></td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout trap">
            <div class="callout-title">💡 حيلة سريعة لتحويل رقم سالب في Hex (زي <code>-23</code> = <code>FFE9</code>)</div>
            23 بالثنائي = <code>0000 0000 0001 0111</code> (<code>0017</code>). هات الـ 1's complement = <code>FFE8</code>، وزوّد 1 للـ 2's complement = <strong><code>FFE9</code></strong>! (أو احسب <code>FFFF - 0017 + 1 = FFE9</code>).
          </div>
        `
      },
      {
        id: 'ch3-s2',
        title: '2. برمجة العمليات الحسابية والمنطقية والإزاحة في BC',
        titleEn: 'Arithmetic, Logic & Shift Programs',
        ref: 'Slides 98–103',
        html: `
          <h4>أ) الطرح باستخدام المكمّل الثاني: <code>83 - (-23) = 106</code> (Slides 98–99)</h4>
          <p>مفيش تعليمة <code>SUB</code> في الحاسب الأساسي! بنعملها بـ: <strong>تحميل المطروح (SUB) ← <code>CMA</code> ← <code>INC</code> ← <code>ADD MIN</code> ← <code>STA DIF</code></strong>.</p>
          <div class="rtl-box">
<span class="cmt">Addr   Hex    Label   Instruction    Comment</span>
<span class="num">---</span>    ----           <span class="kw">ORG</span> 100        <span class="cmt">; Start at hex address 100</span>
<span class="num">100</span>    <span class="sig">2107</span>           LDA SUB        <span class="cmt">; LDA(2) + direct(0) + SUB(107) = 2107</span>
<span class="num">101</span>    <span class="sig">7200</span>           CMA            <span class="cmt">; 1's complement of SUB</span>
<span class="num">102</span>    <span class="sig">7020</span>           INC            <span class="cmt">; 2's complement (-SUB)</span>
<span class="num">103</span>    <span class="sig">1106</span>           ADD MIN        <span class="cmt">; ADD(1) + MIN(106) = 1106</span>
<span class="num">104</span>    <span class="sig">3108</span>           STA DIF        <span class="cmt">; STA(3) + DIF(108) = 3108</span>
<span class="num">105</span>    <span class="sig">7001</span>           HLT            <span class="cmt">; Halt computer</span>
<span class="num">106</span>    <span class="sig">0053</span>    <span class="lbl">MIN,</span>   DEC 83         <span class="cmt">; 83 = 53₁₆</span>
<span class="num">107</span>    <span class="sig">FFE9</span>    <span class="lbl">SUB,</span>   DEC -23        <span class="cmt">; -23 = FFE9₁₆</span>
<span class="num">108</span>    <span class="sig">0000</span>    <span class="lbl">DIF,</span>   HEX 0          <span class="cmt">; Result 106 = 006A₁₆ stored here</span>
<span class="num">---</span>    ----           <span class="kw">END</span>
          </div>
          <h4>ب) العمليات المنطقية (مفيش غير <code>AND</code> و <code>CMA</code>! — Slides 101–102)</h4>
          <p>نطبّق <strong>قانون دي مورغان <span class="en">(De Morgan's Law)</span></strong> لبناء <code>OR</code> و <code>XOR</code>:</p>
          <div class="two-col">
            <div class="mini-card">
              <h4>OR: <code>A + B = (A' · B')'</code></h4>
              <div class="rtl-box">LDA A
CMA         <span class="cmt">; AC = A'</span>
STA TMP     <span class="cmt">; Save A'</span>
LDA B
CMA         <span class="cmt">; AC = B'</span>
AND TMP     <span class="cmt">; AC = A' · B'</span>
CMA         <span class="cmt">; AC = (A'·B')' = A + B</span></div>
            </div>
            <div class="mini-card">
              <h4>XOR: <code>A ⊕ B = A'B + AB' = ((A'B)' · (AB')')'</code></h4>
              <div class="rtl-box">LDA A
CMA         <span class="cmt">; A'</span>
AND B       <span class="cmt">; A'·B</span>
CMA         <span class="cmt">; (A'·B)'</span>
STA X
LDA B
CMA         <span class="cmt">; B'</span>
AND A       <span class="cmt">; A·B'</span>
CMA         <span class="cmt">; (A·B')'</span>
AND X       <span class="cmt">; (A'·B)'·(A·B')'</span>
CMA         <span class="cmt">; A ⊕ B !</span>
STA RES</div>
            </div>
          </div>
          <h4>ج) عمليات الإزاحة في BC (Slide 103 — سؤال مضمون!)</h4>
          <p>الحاسب الأساسي فيه <strong>Circular Shift فقط</strong> (<code>CIR</code>, <code>CIL</code>). عشان نعمل <strong>Logical Shift</strong>، لازم نصفّر البت <code>E</code> الأول قبل الـ circulate!</p>
          <div class="formula">Logical Shift Right:  CLE  ثم  CIR   |   Logical Shift Left:  CLE  ثم  CIL</div>
        `
      },
      {
        id: 'ch3-s3',
        title: '3. المُجمّع ثنائي المرور (Two-Pass Assembler)',
        titleEn: 'First Pass & Second Pass Assembler',
        ref: 'Slides 104–107',
        html: `
          <p>الـ <span class="term">Assembler</span> بيحوّل الـ <strong>Source Program</strong> (برنامج Assembly رمزي) إلى <strong>Object Program</strong> (برنامج آلة ثنائي). وبيشتغل على <strong>مرحلتين (Two Passes)</strong> لأن في تعليمات ممكن تشير لـ label متعرّف تحت في الكود <span class="en">(Forward Reference)</span> مثل <code>LDA SUB</code>!</p>
          ${D.twoPassFlow}
          <div class="two-col">
            <div class="mini-card">
              <h4>1st Pass (بناء جدول الرموز)</h4>
              <p>يمشي بـ <span class="term">Location Counter (LC)</span> من أول سطر لـ <code>END</code> ويولّد <strong>Address-Symbol Table</strong> يربط كل <code>Label</code> بعنوانه بالـ Hex.</p>
              <div class="table-wrap"><table><thead><tr><th>Address Symbol</th><th>Hex Address</th></tr></thead><tbody><tr><td><code>MIN</code></td><td><code>106</code></td></tr><tr><td><code>SUB</code></td><td><code>107</code></td></tr><tr><td><code>DIF</code></td><td><code>108</code></td></tr></tbody></table></div>
            </div>
            <div class="mini-card">
              <h4>2nd Pass (الترجمة للثنائي)</h4>
              <p>بيعتمد على <strong>4 جداول بحث <span class="en">(Table-Lookup)</span></strong> — احفظهم صم:</p>
              <ol class="bullet-list">
                <li><strong>Pseudo-Instruction Table</strong> (<code>ORG, END, DEC, HEX</code>).</li>
                <li><strong>MRI Table</strong> (<code>AND..ISZ</code> مع الـ opcode).</li>
                <li><strong>Non-MRI Table</strong> (<code>CLA..HLT, INP..IOF</code>).</li>
                <li><strong>Address-Symbol Table</strong> (الناتج من Pass 1!).</li>
              </ol>
            </div>
          </div>
          <div class="callout trap">
            <div class="callout-title">⚠️ تركة امتحان — <code>ORG</code> بيعمل إيه في <code>LC</code>؟</div>
            لما الـ Assembler يشوف <code>ORG 100</code>، بيحط <code>LC ← 100</code> <strong>ولا يزوّد <code>LC</code> بعدها</strong>! إنما لو السطر تعليمة عادية أو <code>DEC/HEX</code>، بعد ما يترجمه أو يسجل الـ label، يزوّد <code>LC ← LC + 1</code>.
          </div>
        `
      },
      {
        id: 'ch3-s4',
        title: '4. الحلقات (Loops) والدوال الفرعية (Subroutines)',
        titleEn: 'Program Loops, Pointers & Subroutines',
        ref: 'Slides 108–113',
        html: `
          <h4>أ) فكرة الحلقات في BC (<code>ISZ</code> + عداد سالب! — Slides 108–111)</h4>
          <p>بما إن <code>ISZ</code> بتزود القيمة وتعمل skip لما توصل <strong><code>0</code></strong>، عشان نلفّ <code>N</code> مرات بنخزّن في العداد <code>CTR</code> قيمة <strong><code>-N</code></strong>! (مثلاً لجمع 100 رقم نحط <code>NBR, DEC -100</code>).</p>
          <div class="two-col">
            <div class="mini-card">
              <h4>ضرب رقمين موجبين بالجمع المتكرر (Slide 109)</h4>
              <div class="rtl-box">     ORG 100
     LDA Y
     SZA           <span class="cmt">; If Y=0, product=0</span>
     BUN NZ
     STA Z
     HLT
<span class="lbl">NZ,</span>  CMA
     INC
     STA CTR       <span class="cmt">; CTR = -Y</span>
     CLA           <span class="cmt">; AC = 0</span>
<span class="lbl">LOP,</span> ADD X         <span class="cmt">; Repeated addition</span>
     ISZ CTR       <span class="cmt">; CTR++ ; skip if 0</span>
     BUN LOP       <span class="cmt">; Repeat!</span>
     STA Z
     HLT</div>
            </div>
            <div class="mini-card">
              <h4>جمع 100 رقم باستخدام Pointer (Slide 111)</h4>
              <div class="rtl-box">     ORG 100
     LDA ADS       <span class="cmt">; Load 1st addr (150)</span>
     STA PTR       <span class="cmt">; Store in pointer</span>
     LDA NBR       <span class="cmt">; Load -100</span>
     STA CTR
     CLA
<span class="lbl">LOP,</span> ADD PTR I     <span class="cmt">; Indirect! Add M[PTR]</span>
     ISZ PTR       <span class="cmt">; Next element addr</span>
     ISZ CTR       <span class="cmt">; Done 100 times?</span>
     BUN LOP
     STA SUM
     HLT</div>
            </div>
          </div>
          <h4>ب) الدوال الفرعية وربط البيانات <span class="term">Subroutines &amp; Data Linkage</span> (Slides 112–113)</h4>
          <p><strong>Subroutine:</strong> مجموعة تعليمات مشتركة بتتكرر في البرنامج. بننده عليها بـ <strong><code>BSA SUB</code></strong> (تحفظ عنوان العودة في أول خانة من الدالة <code>SUB</code> وتقفز لـ <code>SUB + 1</code>)، ونرجع منها بـ <strong><code>BUN SUB I</code></strong> (Indirect!). وتمرير المعاملات <span class="en">(Parameters)</span> بيتم عن طريق <strong>الـ Registers</strong> أو <strong>أماكن الذاكرة</strong>.</p>
          <div class="two-col">
            <div class="mini-card">
              <h4>مثال 1: <code>SH4</code> (Logical Shift Left 4 times)</h4>
              <div class="rtl-box"><span class="num">101</span>      BSA SH4     <span class="cmt">; Return addr (102) → M[109]</span>
<span class="num">102</span>      STA X
...
<span class="num">109</span> <span class="lbl">SH4,</span> HEX 0       <span class="cmt">; Stores return address</span>
<span class="num">10A</span>      CIL         <span class="cmt">; Shift left 4 times</span>
<span class="num">10B</span>      CIL
<span class="num">10C</span>      CIL
<span class="num">10D</span>      CIL
<span class="num">10E</span>      AND MSK     <span class="cmt">; MSK = FFF0 (clears AC(0-3)!)</span>
<span class="num">10F</span>      BUN SH4 I   <span class="cmt">; Return to 102!</span></div>
            </div>
            <div class="mini-card">
              <h4>مثال 2: <code>OR</code> Subroutine (Parameter in Memory!)</h4>
              <div class="rtl-box"><span class="num">200</span>      LDA X       <span class="cmt">; Param 1 passed in AC</span>
<span class="num">201</span>      BSA OR      <span class="cmt">; Saves 202 in M[207]</span>
<span class="num">202</span>      HEX 3AF6    <span class="cmt">; Param 2 right after BSA!</span>
<span class="num">203</span>      STA Y       <span class="cmt">; Real return address!</span>
...
<span class="num">207</span> <span class="lbl">OR,</span>  HEX 0       <span class="cmt">; Initially = 202</span>
<span class="num">208</span>      CMA
<span class="num">209</span>      STA TMP
<span class="num">20A</span>      LDA OR I    <span class="cmt">; Loads M[202] = 3AF6!</span>
<span class="num">20B</span>      CMA
<span class="num">20C</span>      AND TMP
<span class="num">20D</span>      CMA         <span class="cmt">; AC = X OR 3AF6</span>
<span class="num">20E</span>      ISZ OR      <span class="cmt">; Increment return: 202→203!</span>
<span class="num">20F</span>      BUN OR I    <span class="cmt">; Return to 203 (NOT 202!)</span></div>
            </div>
          </div>
          <div class="callout trap">
            <div class="callout-title">🔥 أخطر تركة في شابتر 3 — ليه عملنا <code>ISZ OR</code> قبل <code>BUN OR I</code>؟</div>
            لأن بعد <code>BSA OR</code> كان عنوان العودة المحفوظ في <code>OR</code> هو <code>202</code> — وده مكان <strong>البيانات (<code>HEX 3AF6</code>)</strong> مش كود! فلو رجعنا لـ <code>202</code> مباشرة الكمبيوتر هينفّذ <code>3AF6</code> كأنها تعليمة <code>STA 3AF6</code> ويخرّب الذاكرة! لذلك بنزود <code>OR</code> بـ <code>ISZ OR</code> عشان تبقى <code>203</code> قبل <code>BUN OR I</code>.
          </div>
        `
      }
    ]
  }
];
