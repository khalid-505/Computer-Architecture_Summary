/* ==========================================================
   60 High-Yield Bilingual Exam Questions (20 per Chapter)
   Mix of MCQ, True/False, Tracing/Calc & Short Answer
   Shared between index.html (interactive quiz) & pdf_book.html
   ========================================================== */

window.QUESTIONS = [
  /* ===================== CHAPTER 1 (20 Questions) ===================== */
  {
    id: 'c1q1', ch: 1, type: 'MCQ', diff: 'easy',
    q: 'العملية الأساسية التي تُنفَّذ خلال <span class="en">one clock pulse</span> على البيانات داخل مسجل أو أكثر تُسمى:',
    opts: ['Machine Instruction', 'Microoperation', 'Pseudo-instruction', 'Interrupt Cycle'],
    ans: 1,
    exp: 'تعريف <strong>Microoperation</strong> (Slide 5): <span class="en">An elementary operation performed during one clock pulse on the information stored in one or more registers.</span>'
  },
  {
    id: 'c1q2', ch: 1, type: 'T/F', diff: 'easy',
    q: 'في عملية النقل <code>R2 ← R1</code>، يتم تدمير (مسح) محتوى المسجل المصدر <code>R1</code> بعد نسخه إلى <code>R2</code>.',
    opts: ['صح (True)', 'خطأ (False)'],
    ans: 1,
    exp: 'خطأ! عملية <span class="en">Register Transfer</span> هي عملية <strong>غير مُتلِفة (Non-destructive)</strong>: محتوى المصدر <code>R1</code> لا يتغير، إنما الوجهة <code>R2</code> هي التي تستقبل النسخة الجديدة.'
  },
  {
    id: 'c1q3', ch: 1, type: 'MCQ', diff: 'easy',
    q: 'ما هو الرمز المستخدم في لغة RTL للفصل بين عمليتين دقيقتين تحدثان <strong>في نفس اللحظة</strong> <span class="en">(simultaneously)</span>؟',
    opts: ['النقطتان الرأسيتان (<code>:</code>)', 'الفاصلة (<code>,</code>)', 'السهم (<code>←</code>)', 'الأقواس <code>()</code>'],
    ans: 1,
    exp: 'الفاصلة <code>,</code> تفصل العمليات المتزامنة مثل <code>P: R3 ← R5, MAR ← IR</code>. أما النقطتان <code>:</code> فتدل على انتهاء دالة التحكم <span class="en">Control Function</span>.'
  },
  {
    id: 'c1q4', ch: 1, type: 'MCQ', diff: 'med',
    q: 'كم خط توصيل مباشر <span class="en">(direct data lines)</span> نحتاج لتوصيل <strong>10 مسجلات</strong> ببعضها توصيلاً كاملاً بدون <span class="en">Common Bus</span>؟',
    opts: ['20', '45', '90', '100'],
    ans: 2,
    exp: 'القانون (Slide 17): <code>n(n - 1) = 10 × 9 = 90</code> خط نقل! بتكلفة <span class="en">O(n²)</span>.'
  },
  {
    id: 'c1q5', ch: 1, type: 'Calc', diff: 'med',
    q: 'نظام حاسب يحتوي على <span class="en">Common Bus</span> مبني بـ Multiplexers لعدد <strong>16 registers</strong>، كل مسجل حجمه <strong>32 bits</strong>. ما هي مواصفات الـ MUXات المطلوبة بالترتيب (العدد، الحجم، عدد خطوط الاختيار)؟',
    opts: ['16 MUX، حجم 32×1، و 5 select lines', '32 MUX، حجم 16×1، و 4 select lines', '32 MUX، حجم 16×1، و 5 select lines', '16 MUX، حجم 16×1، و 4 select lines'],
    ans: 1,
    exp: 'القاعدة الذهبية (Slide 19):<br>• عدد الـ MUX = حجم المسجل = <strong>32</strong><br>• حجم كل MUX = عدد المسجلات × 1 = <strong>16×1</strong><br>• عدد Select Lines = <code>log₂(16) = 4</code>.'
  },
  {
    id: 'c1q6', ch: 1, type: 'Calc', diff: 'med',
    q: 'ذاكرة RAM سعتها <strong><code>8192 words × 16 bits</code></strong>. كم عدد خطوط العنوان <span class="en">(address lines k)</span> وخطوط إخراج البيانات <span class="en">(data output lines n)</span>؟',
    opts: ['k = 12, n = 16', 'k = 13, n = 16', 'k = 13, n = 8', 'k = 14, n = 16'],
    ans: 1,
    exp: '<code>8192 = 2¹³</code> ← إذن <strong><code>k = 13</code></strong> خطوط عنوان، وطول الكلمة = <strong><code>n = 16</code></strong> خطوط بيانات.'
  },
  {
    id: 'c1q7', ch: 1, type: 'MCQ', diff: 'easy',
    q: 'ماذا تعني الجملة التالية بلغة RTL: <code>R5 ← M[R5]</code> ؟ (Slide 25)',
    opts: ['كتابة R5 في الذاكرة عند العنوان R5', 'نسخ محتوى R5 إلى R5 مباشرة', 'قراءة كلمة من الذاكرة عند العنوان المخزّن في R5 وتخزينها داخل R5', 'زيادة قيمة R5 بمقدار 1'],
    ans: 2,
    exp: 'هذه عملية <strong>Memory Read</strong> حيث تُستخدم القيمة الحالية في <code>R5</code> كعنوان في الذاكرة، ثم يُستبدل محتوى <code>R5</code> بالكلمة المقروءة <code>M[R5]</code>.'
  },
  {
    id: 'c1q8', ch: 1, type: 'MCQ', diff: 'med',
    q: 'في الـ <span class="en">Binary Adder-Subtractor</span> (Slide 29)، عند وضع إشارة التحكم <code>M = 1</code> فإن الدائرة تُنفّذ:',
    opts: ['<code>A + B</code>', '<code>A + B\'</code>', '<code>A + B\' + 1</code> (الطرح A - B)', '<code>A + 1</code>'],
    ans: 2,
    exp: 'عندما <code>M = 1</code> فإن بوابة <code>XOR</code> تعكس <code>B</code> لتصبح <code>B\'</code> ويدخل <code>C0 = 1</code>، فتجمع الدائرة <code>A + B\' + 1 = A - B</code>.'
  },
  {
    id: 'c1q9', ch: 1, type: 'MCQ', diff: 'easy',
    q: 'الدائرة الرقمية <span class="en">Binary Incrementer</span> (Slide 29) تُبنى عادةً باستخدام سلسلة من:',
    opts: ['Full Adders', 'Half Adders', 'Multiplexers', 'Decoders'],
    ans: 1,
    exp: 'الـ <strong>Binary Incrementer</strong> يتكون من سلسلة <strong>Half Adders (HA)</strong> مع إدخال القيمة الثابتة <code>1</code> في الـ LSB.'
  },
  {
    id: 'c1q10', ch: 1, type: 'MCQ', diff: 'hard',
    q: 'في جدول الدائرة الحسابية 4-bit (Slide 30)، ما هي العملية الناتجة عند <strong><code>S1 = 1, S0 = 1, Cin = 0</code></strong>؟',
    opts: ['<code>D = A + 1</code> (Increment A)', '<code>D = A</code> (Transfer A)', '<code>D = A - 1</code> (Decrement A)', '<code>D = A + B\'</code> (Sub w/ borrow)'],
    ans: 2,
    exp: 'عند <code>S1S0 = 11</code> يختار الـ MUX القيمة <code>1</code> لجميع البتات (أي <code>1111 = -1</code> بـ 2\'s complement). ومع <code>Cin = 0</code> يصبح الناتج <code>D = A - 1</code> (Decrement A).'
  },
  {
    id: 'c1q11', ch: 1, type: 'MCQ', diff: 'med',
    q: 'في نفس الدائرة الحسابية، إذا كان <code>S1 = 0, S0 = 1, Cin = 0</code>، فإن الناتج <code>D = A + B\'</code> يُمثل:',
    opts: ['Subtract (A - B)', 'Subtract with borrow (A - B - 1)', 'Add with carry (A + B + 1)', 'Complement B'],
    ans: 1,
    exp: 'لأن <code>A - B = A + B\' + 1</code>، فبدون <code>Cin = 1</code> ينقص الناتج بمقدار 1، أي <strong><code>A - B - 1</code> (Subtract with borrow)</strong>.'
  },
  {
    id: 'c1q12', ch: 1, type: 'MCQ', diff: 'easy',
    q: 'كم عدد الدوال المنطقية المختلفة <span class="en">(logic functions)</span> التي يمكن تعريفها على <strong>3 متغيرات ثنائية</strong>؟',
    opts: ['8', '16', '64', '256'],
    ans: 3,
    exp: 'القانون (Slide 32): <code>2^(2ⁿ)</code>. عند <code>n = 3</code>: <code>2^(2³) = 2⁸ = 256</code> دالة!'
  },
  {
    id: 'c1q13', ch: 1, type: 'MCQ', diff: 'med',
    q: 'إذا كان <code>A = 1100</code> و <code>B = 1010</code>، ما ناتج عملية <strong><span class="en">Selective-Clear</span></strong> على <code>A</code> باستخدام <code>B</code>؟',
    opts: ['<code>1110</code>', '<code>0110</code>', '<code>0100</code>', '<code>1000</code>'],
    ans: 2,
    exp: '<strong>Selective-Clear:</strong> <code>A ← A ∧ B\'</code>. بما أن <code>B\' = 0101</code>، فإن <code>1100 ∧ 0101 = <strong>0100</strong></code> (كل بت يقابل 1 في <code>B</code> يُصفَّر).'
  },
  {
    id: 'c1q14', ch: 1, type: 'MCQ', diff: 'med',
    q: 'الفرق الأساسي بين عملية <strong>Mask</strong> وعملية <strong>Selective-Clear</strong> هو:',
    opts: ['Mask تستخدم OR، و Selective-Clear تستخدم XOR', 'Mask تصفّر بتات A عند 0 في B، أما Selective-Clear فتصفّرها عند 1 في B', 'كلاهما نفس المعادلة بالضبط', 'Mask تستخدم XOR لتصفير المتشابهين'],
    ans: 1,
    exp: 'في <strong>Mask</strong> (<code>A ∧ B</code>): الـ 0 في <code>B</code> هو الذي يمسح بت <code>A</code>. في <strong>Selective-Clear</strong> (<code>A ∧ B\'</code>): الـ 1 في <code>B</code> هو الذي يمسح بت <code>A</code>.'
  },
  {
    id: 'c1q15', ch: 1, type: 'Calc', diff: 'hard',
    q: 'المسجل <code>A = 11011001</code> ونريد تحويله إلى <code>01101101</code> باستخدام عملية منطقية واحدة مع <code>B</code> (Slide 34). ما هي العملية وقيمة <code>B</code>؟',
    opts: ['OR مع B = 01101101', 'XOR مع B = 10110100', 'AND مع B = 01001001', 'Selective-Clear مع B = 10110100'],
    ans: 1,
    exp: 'نحسب <code>B = A ⊕ Desired = 11011001 ⊕ 01101101 = <strong>10110100</strong></code>. البتات المقابلة للـ 1 في <code>B</code> انعكست، والباقي ظل كما هو (<strong>Selective-Complement / XOR</strong>).'
  },
  {
    id: 'c1q16', ch: 1, type: 'MCQ', diff: 'med',
    q: 'عملية <strong><span class="en">Insert Operation</span></strong> لإدخال نمط بتات جديد في جزء من المسجل <code>A</code> تتم بخطوتين هما:',
    opts: ['XOR ثم AND', 'OR ثم NOT', 'Mask (AND) ثم OR', 'Shift ثم Add'],
    ans: 2,
    exp: 'المعادلة (Slide 35 & 41): <code>A ← (A ∧ B) ∨ C</code> — أولاً <strong>Mask</strong> لتصفير الخانات المطلوبة، ثم <strong>OR</strong> لإدخال البتات الجديدة.'
  },
  {
    id: 'c1q17', ch: 1, type: 'Calc', diff: 'hard',
    q: 'بدأت قيمة المسجل <code>R = 11011101</code>. ما هي القيمة النهائية بعد تنفيذ: <code>shl</code> ثم <code>cir</code> ثم <code>shr</code> ثم <code>cil</code> بالترتيب؟ (Slide 46)',
    opts: ['<code>01011100</code>', '<code>10111010</code>', '<code>00101110</code>', '<code>11011101</code>'],
    ans: 0,
    exp: 'الخطوات:<br>1) <code>shl</code> → <code>10111010</code><br>2) <code>cir</code> → <code>01011101</code><br>3) <code>shr</code> → <code>00101110</code><br>4) <code>cil</code> → <strong><code>01011100</code></strong>.'
  },
  {
    id: 'c1q18', ch: 1, type: 'MCQ', diff: 'med',
    q: 'في عملية <strong><span class="en">Arithmetic Shift Left (ashl)</span></strong>، متى يحدث <strong>Overflow (V = 1)</strong>؟',
    opts: ['عندما يكون آخر بت على اليمين 1', 'إذا كان أول بتّين على اليسار مختلفين قبل الإزاحة', 'إذا كان أول بتّين على اليسار متشابهين قبل الإزاحة', 'لا يحدث Overflow في الإزاحة الحسابية أبداً'],
    ans: 1,
    exp: 'القاعدة (Slide 48): <code>V = R(n-1) ⊕ R(n-2)</code> قبل الإزاحة؛ اختلافهما يعني أن إشارة الرقم ستتغير بعد الضرب في 2 فيحدث Overflow.'
  },
  {
    id: 'c1q19', ch: 1, type: 'MCQ', diff: 'easy',
    q: 'أي من الأرقام التالية (8-bit signed) سيُسبب <strong>Overflow</strong> عند تنفيذ <code>ashl</code> عليه؟',
    opts: ['<code>00010100</code> (+20)', '<code>11101100</code> (-20)', '<code>01001000</code> (+72)', '<code>00111111</code> (+63)'],
    ans: 2,
    exp: 'نختبر أول بتّين من اليسار:<br>• <code>00</code> → لا يوجد<br>• <code>11</code> → لا يوجد<br>• <strong><code>01</code> → مختلفين! ⇒ Overflow!</strong> (72×2 = 144 خارج مدى 8-bit signed: -128..+127).'
  },
  {
    id: 'c1q20', ch: 1, type: 'MCQ', diff: 'med',
    q: 'في وحدة <strong>ALSU</strong> (Slide 50)، إذا كانت خطوط الاختيار <code>S3 S2 S1 S0 = 0 1 1 0</code>، فإن العملية المنفّذة هي:',
    opts: ['<code>F = A + B</code>', '<code>F = A ⊕ B</code> (XOR)', '<code>F = A\'</code> (Complement)', '<code>F = shr A</code>'],
    ans: 1,
    exp: '<code>S3S2 = 01</code> يختار الدائرة المنطقية <code>Eᵢ</code>، ثم <code>S1S0 = 10</code> يختار العملية رقم 2 في الـ Logic Circuit وهي <strong><code>XOR (A ⊕ B)</code></strong>.'
  },

  /* ===================== CHAPTER 2 (20 Questions) ===================== */
  {
    id: 'c2q1', ch: 2, type: 'MCQ', diff: 'easy',
    q: 'ما هي سعة الذاكرة وحجم الكلمة في نموذج <strong>Basic Computer</strong> (M. Morris Mano)؟',
    opts: ['1024 × 8 bits', '4096 × 12 bits', '4096 × 16 bits', '65536 × 16 bits'],
    ans: 2,
    exp: 'ذاكرة BC تحتوي <strong><code>4096 (= 2¹²)</code> كلمة</strong>، كل كلمة طولها <strong>16 bits</strong>. لذا تحتاج 12 بت للعنوان.'
  },
  {
    id: 'c2q2', ch: 2, type: 'MCQ', diff: 'easy',
    q: 'في صيغة تعليمة Basic Computer (16-bit)، ماذا يُمثل البت رقم <strong>15</strong> والبتات <strong>14–12</strong>؟',
    opts: ['15: Opcode، 14–12: Mode', '15: Addressing Mode (I)، 14–12: Opcode', '15: Sign bit، 14–12: Address', '15: Enable، 14–12: Flag'],
    ans: 1,
    exp: 'توزيع الـ 16 بت (Slide 55): <code>I</code> في بت 15 | <code>Opcode</code> (3 bits) في 14–12 | <code>Address</code> (12 bits) في 11–0.'
  },
  {
    id: 'c2q3', ch: 2, type: 'Calc', diff: 'med',
    q: 'إذا كان في العنوان <code>35</code> التعليمة <code>1 ADD 300</code>، ومحتوى الخلية <code>300</code> هو <code>1350</code>، ومحتوى <code>1350</code> هو <code>0042</code>. فما هو الـ <strong>Effective Address (EA)</strong> والـ <strong>Operand</strong>؟',
    opts: ['EA = 300, Operand = 1350', 'EA = 1350, Operand = 0042', 'EA = 35, Operand = 300', 'EA = 0042, Operand = 1350'],
    ans: 1,
    exp: 'بما أن <code>I = 1</code> (<span class="en">Indirect Addressing</span>): <code>EA = M[300] = <strong>1350</strong></code>، والـ Operand هو <code>M[EA] = M[1350] = <strong>0042</strong></code>.'
  },
  {
    id: 'c2q4', ch: 2, type: 'MCQ', diff: 'easy',
    q: 'أي من المسجلات التالية في Basic Computer حجمه <strong>12 bits</strong> فقط؟',
    opts: ['AC و DR', 'IR و TR', 'AR و PC', 'INPR و OUTR'],
    ans: 2,
    exp: 'أحجام المسجلات (Slide 59): <strong><code>AR, PC</code> = 12 bits</strong> | <code>DR, AC, IR, TR</code> = 16 bits | <code>INPR, OUTR</code> = 8 bits.'
  },
  {
    id: 'c2q5', ch: 2, type: 'MCQ', diff: 'med',
    q: 'أي مسجل في Basic Computer <strong>لا يملك</strong> خط إخراج متصل بالـ 16-bit Common Bus مباشرةً؟',
    opts: ['PC', 'DR', 'INPR', 'TR'],
    ans: 2,
    exp: 'المسجل <strong><code>INPR</code></strong> يتوصل مباشرةً بدائرة الـ <strong>Adder and Logic Circuit</strong> التي تُغذي <code>AC</code>، وليس له خط على الـ Common Bus (Slide 61).'
  },
  {
    id: 'c2q6', ch: 2, type: 'T/F', diff: 'med',
    q: 'عندما يُحمّل المسجل <code>OUTR</code> (8-bit) بيانات من الـ Common Bus، فإنه يأخذ أعلى 8 بت <span class="en">(high-order 8 bits)</span> من الناقل.',
    opts: ['صح (True)', 'خطأ (False)'],
    ans: 1,
    exp: 'خطأ! <code>OUTR</code> يأخذ <strong>أقل 8 بت <span class="en">(low-order 8 bits)</span></strong> من الـ Bus (Slide 62). أما <code>AR</code> و <code>PC</code> فيُضاف لهما 4 أصفار في الـ high-order 4 bits عند وضعهما على الـ Bus.'
  },
  {
    id: 'c2q7', ch: 2, type: 'MCQ', diff: 'easy',
    q: 'التعليمة التي كودها الست عشري <strong><code>A250</code></strong> هي:',
    opts: ['ADD 250 (direct)', 'LDA 250 (direct)', 'LDA 250 (indirect)', 'STA 250 (indirect)'],
    ans: 2,
    exp: 'الخانة الأولى <code>A = 1010₂</code> ⇒ <code>I = 1</code> (Indirect) و <code>Opcode = 010</code> (= <code>LDA</code>). إذن هي <strong><code>LDA 250 I</code></strong>.'
  },
  {
    id: 'c2q8', ch: 2, type: 'MCQ', diff: 'med',
    q: 'ما هو الكود الست عشري لتعليمة <strong><code>CMA</code></strong> (Complement AC) وتعليمة <strong><code>HLT</code></strong> بالترتيب؟',
    opts: ['<code>7400</code> و <code>7002</code>', '<code>7200</code> و <code>7001</code>', '<code>7800</code> و <code>F040</code>', '<code>7100</code> و <code>7004</code>'],
    ans: 1,
    exp: 'من جدول Slide 64: <code>CMA = 7200</code> (B9) و <code>HLT = 7001</code> (B0).'
  },
  {
    id: 'c2q9', ch: 2, type: 'MCQ', diff: 'easy',
    q: 'إحدى الفئات التالية ليست ضمن ميزات <span class="en">Micro-programmed Control</span> مقارنة بـ <span class="en">Hardwired Control</span>:',
    opts: ['تخزن معلومات التحكم في Control Memory', 'سهولة التعديل بتحديث الـ microprogram', 'سرعة تنفيذ أعلى من Hardwired', 'لا تتطلب تغيير أسلاك عند تعديل التصميم'],
    ans: 2,
    exp: '<strong>Hardwired Control</strong> هي <strong>الأسرع</strong> لأنها مبنية مباشرة ببوابات منطقية (Slide 66)، بينما Micro-programmed أبطأ لكنها أسهل في التعديل.'
  },
  {
    id: 'c2q10', ch: 2, type: 'MCQ', diff: 'med',
    q: 'خلال مرحلة الـ Fetch عند التوقيت <strong><code>T1</code></strong>، ما هي قيم خطوط اختيار الناقل <strong><code>S2S1S0</code></strong> لتنفيذ <code>IR ← M[AR], PC ← PC + 1</code>؟',
    opts: ['<code>010</code>', '<code>101</code>', '<code>111</code>', '<code>001</code>'],
    ans: 2,
    exp: 'المصدر هو الذاكرة <code>M[AR]</code>، ورقم مدخل الذاكرة على الـ Common Bus هو <strong><code>7 = 111</code></strong>! أما في <code>T0</code> (<code>AR ← PC</code>) فالمصدر <code>PC</code> ورقمه <code>010</code>.'
  },
  {
    id: 'c2q11', ch: 2, type: 'MCQ', diff: 'med',
    q: 'ما هو شرط التحكم <span class="en">(control function)</span> لتنفيذ تعليمة <strong><span class="en">Input-Output</span></strong>؟',
    opts: ['<code>D7\'IT3</code>', '<code>D7I\'T3</code>', '<code>D7IT3</code>', '<code>D7\'I\'T3</code>'],
    ans: 2,
    exp: 'من المخطط (Slide 71):<br>• <code>D7\'IT3</code>: جلب EA (Indirect MRI)<br>• <code>D7I\'T3</code> = <code>r</code>: Register-Reference<br>• <strong><code>D7IT3</code> = <code>p</code>: Input-Output!</strong>'
  },
  {
    id: 'c2q12', ch: 2, type: 'MCQ', diff: 'med',
    q: 'أي من تعليمات الذاكرة (MRI) تحتاج <strong>أكبر عدد من نبضات الساعة</strong> (حتى <code>T6</code>) لإتمام التنفيذ؟',
    opts: ['STA', 'ADD', 'BSA', 'ISZ'],
    ans: 3,
    exp: '<code>ISZ</code> تحتاج <code>T4</code> (قراءة لـ DR)، <code>T5</code> (زيادة DR)، و<code>T6</code> (كتابة في الذاكرة وفحص الصفر). أما <code>STA</code> و<code>BUN</code> فتنتهي عند <code>T4</code> فقط.'
  },
  {
    id: 'c2q13', ch: 2, type: 'Calc', diff: 'hard',
    q: 'تعليمة <code>0 BSA 135</code> موجودة في العنوان <code>20</code> (Slide 75). بعد تنفيذها مباشرة، ما هي قيمة <strong><code>M[135]</code></strong> وقيمة <strong><code>PC</code></strong>؟',
    opts: ['M[135] = 20, PC = 135', 'M[135] = 21, PC = 136', 'M[135] = 21, PC = 135', 'M[135] = 136, PC = 21'],
    ans: 1,
    exp: 'أثناء <code>T4</code> كان <code>PC = 21</code> (لأنه زاد في T1). تنفّذ <code>BSA</code>: <code>M[135] ← 21</code> ثم <code>PC ← 135 + 1 = 136</code>.'
  },
  {
    id: 'c2q14', ch: 2, type: 'MCQ', diff: 'med',
    q: 'ما هي عملية RTL الدقيقة التي تُنفّذها تعليمة <strong><code>CIR</code></strong> (<code>rB7</code>)؟',
    opts: ['<code>AC ← shr AC, AC(15) ← 0</code>', '<code>AC ← shr AC, AC(15) ← E, E ← AC(0)</code>', '<code>AC ← shl AC, AC(0) ← E, E ← AC(15)</code>', '<code>AC ← shr AC, AC(15) ← AC(0)</code>'],
    ans: 1,
    exp: 'من Slide 72: <code>CIR</code> تدوّر 17 بت معاً (AC + E) نحو اليمين: <code>AC ← shr AC, AC(15) ← E, E ← AC(0)</code>.'
  },
  {
    id: 'c2q15', ch: 2, type: 'T/F', diff: 'med',
    q: 'في بداية تشغيل جهاز I/O في Basic Computer، يكون علم الإدخال <code>FGI = 0</code> وعلم الإخراج <code>FGO = 1</code>.',
    opts: ['صح (True)', 'خطأ (False)'],
    ans: 0,
    exp: 'صح! <strong><code>FGI = 0</code></strong> (لا يوجد حرف مدخل بعد) و <strong><code>FGO = 1</code></strong> (الطابعة جاهزة لاستقبال أول حرف — Slides 79–80).'
  },
  {
    id: 'c2q16', ch: 2, type: 'MCQ', diff: 'hard',
    q: 'ما هو الشرط الكامل لرفع علم المقاطعة <strong><code>R ← 1</code></strong> في Basic Computer؟ (Slide 82)',
    opts: ['<code>T0\'T1\'T2\'(IEN)(FGI · FGO)</code>', '<code>T0\'T1\'T2\'(IEN)(FGI + FGO)</code>', '<code>RT0(IEN)(FGI + FGO)</code>', '<code>T0T1T2(FGI + FGO)</code>'],
    ans: 1,
    exp: 'يُرفع <code>R</code> خارج نبضات <code>T0, T1, T2</code> إذا كانت المقاطعة مُمكَّنة (<code>IEN = 1</code>) وأحد الجهازين جاهز (<code>FGI = 1</code> <strong>أو</strong> <code>FGO = 1</code>).'
  },
  {
    id: 'c2q17', ch: 2, type: 'MCQ', diff: 'hard',
    q: 'أثناء دورة المقاطعة <span class="en">(Interrupt Cycle)</span>، أين يُحفظ عنوان العودة (<code>PC</code>) وإلى أي عنوان يقفز المعالج؟',
    opts: ['يُحفظ في M[1] ويقفز إلى M[0]', 'يُحفظ في TR فقط ويقفز إلى M[100]', 'يُحفظ في M[0] ويقفز إلى M[1] مع تصفير IEN و R', 'يُحفظ في AR ويقفز إلى M[2]'],
    ans: 2,
    exp: '<code>RT0: AR←0, TR←PC</code> | <code>RT1: M[AR]←TR, PC←0</code> | <code>RT2: PC←PC+1, IEN←0, R←0, SC←0</code> ← يُحفظ في <code>M[0]</code> ويقفز إلى <code>M[1]</code>!'
  },
  {
    id: 'c2q18', ch: 2, type: 'MCQ', diff: 'hard',
    q: 'أي مما يلي هو المعادلة الصحيحة لإشارة التحميل <strong><code>LD(AR)</code></strong> لمسجل العنوان؟ (Slide 85)',
    opts: ['<code>R\'T0 + R\'T2 + D\'7IT3</code>', '<code>RT0 + D5T4</code>', '<code>D0T5 + D1T5 + D2T5</code>', '<code>R\'T0 + D7\'I\'T3</code>'],
    ans: 0,
    exp: 'الـ 3 جمل التي تحمّل قيمة جديدة في <code>AR</code> هي: <code>R\'T0: AR←PC</code>، <code>R\'T2: AR←IR(0-11)</code>، <code>D\'7IT3: AR←M[AR]</code>. (بينما <code>RT0</code> لـ <code>CLR(AR)</code> و<code>D5T4</code> لـ <code>INR(AR)</code>).'
  },
  {
    id: 'c2q19', ch: 2, type: 'MCQ', diff: 'med',
    q: 'في <span class="en">Common Bus Encoder</span> (Slide 86)، ما هي معادلة خط الاختيار <strong><code>S1</code></strong>؟',
    opts: ['<code>S1 = x1 + x3 + x5 + x7</code>', '<code>S1 = x2 + x3 + x6 + x7</code>', '<code>S1 = x4 + x5 + x6 + x7</code>', '<code>S1 = x1 + x2 + x4 + x7</code>'],
    ans: 1,
    exp: 'القيم التي فيها البت الأوسط <code>S1 = 1</code> هي <code>2 (010), 3 (011), 6 (110), 7 (111)</code> ← إذن <code>S1 = x2 + x3 + x6 + x7</code>.'
  },
  {
    id: 'c2q20', ch: 2, type: 'MCQ', diff: 'med',
    q: 'ما هي مداخل دائرة <strong><span class="en">Adder and Logic Circuit</span></strong> المتصلة بمسجل <code>AC</code>؟ (Slide 87)',
    opts: ['AC (16), PC (12), IR (16)', 'AC (16), DR (16), INPR (8)', 'DR (16), TR (16), OUTR (8)', 'Memory (16), AR (12), DR (16)'],
    ans: 1,
    exp: 'المصادر الـ 3 التي تدخل إلى دائرة <code>Adder & Logic</code> الخاصة بـ <code>AC</code> هي: <code>AC (16-bit)</code> و <code>DR (16-bit)</code> و <code>INPR (8-bit)</code>.'
  },

  /* ===================== CHAPTER 3 (20 Questions) ===================== */
  {
    id: 'c3q1', ch: 3, type: 'MCQ', diff: 'easy',
    q: 'ما اسم البرنامج الذي يُترجم <span class="en">Assembly Language</span> إلى <span class="en">Machine Language</span>؟',
    opts: ['Compiler', 'Assembler', 'Decoder', 'Interpreter'],
    ans: 1,
    exp: 'الـ <strong>Assembler</strong> يترجم لغة التجميع (Symbolic code)، بينما الـ <strong>Compiler</strong> يترجم اللغات عالية المستوى مثل Fortran (Slides 92–93).'
  },
  {
    id: 'c3q2', ch: 3, type: 'MCQ', diff: 'easy',
    q: 'في قواعد كتابة <span class="en">BC Assembly Language</span>، ما أقصى عدد حروف للـ <strong>Label</strong> وبماذا ينتهي؟',
    opts: ['4 حروف وينتهي بنقطتين (:)', '3 حروف وينتهي بفاصلة (,)', '8 حروف وينتهي بفاصلة منقوطة (;)', 'غير محدود وينتهي بمسافة'],
    ans: 1,
    exp: 'القاعدة (Slide 96): <span class="en">Symbolic address consists of up to 3 characters, terminated by a comma (<code>,</code>).</span>'
  },
  {
    id: 'c3q3', ch: 3, type: 'MCQ', diff: 'easy',
    q: 'أي مما يلي <strong>ليس</strong> من الـ <span class="en">Pseudo-Instructions</span> في الحاسب الأساسي؟',
    opts: ['ORG', 'END', 'DEC', 'HLT'],
    ans: 3,
    exp: 'الـ 4 Pseudo-instructions هي: <code>ORG, END, DEC, HEX</code>. أما <code>HLT</code> (<code>7001</code>) فهي تعليمة آلة <span class="en">(Register-Reference instruction)</span>!'
  },
  {
    id: 'c3q4', ch: 3, type: 'Calc', diff: 'med',
    q: 'في التعليمة الوهمية <code>ORG 100</code>، الرقم <code>100</code> يُفهم بالنظام:',
    opts: ['العشري (Decimal)', 'الثنائي (Binary)', 'السادس عشري (Hexadecimal)', 'الثماني (Octal)'],
    ans: 2,
    exp: 'حسب تعريف Slide 97: <code>ORG N</code> ← <strong>Hexadecimal number N</strong> هو عنوان الذاكرة للسطر التالي.'
  },
  {
    id: 'c3q5', ch: 3, type: 'Calc', diff: 'med',
    q: 'ما هو التمثيل الست عشري (16-bit signed) للسطر <code>DEC -23</code> كما في مثال Slide 99؟',
    opts: ['<code>0017</code>', '<code>FFE8</code>', '<code>FFE9</code>', '<code>FFF7</code>'],
    ans: 2,
    exp: '<code>23 = 0017₁₆</code> → الـ 1\'s complement هو <code>FFE8</code> → نضيف 1 للـ 2\'s complement = <strong><code>FFE9</code></strong>!'
  },
  {
    id: 'c3q6', ch: 3, type: 'MCQ', diff: 'med',
    q: 'لإجراء عملية طرح <code>MIN - SUB</code> في Basic Computer، ما التسلسل الصحيح للتعليمات؟',
    opts: ['LDA MIN, CMA, INC, ADD SUB', 'LDA SUB, CMA, INC, ADD MIN', 'LDA SUB, ADD MIN, CMA', 'LDA MIN, ADD SUB, INC'],
    ans: 1,
    exp: 'كما في Slide 98: نحمّل المطروح <code>SUB</code>، نجلب سالبه بـ <code>CMA</code> ثم <code>INC</code>، ثم نجمع عليه المطروح منه <code>ADD MIN</code>.'
  },
  {
    id: 'c3q7', ch: 3, type: 'Calc', diff: 'hard',
    q: 'في برنامج Slide 99 (يبدا بـ <code>ORG 100</code>)، التعليمة <code>LDA SUB</code> موجودة في <code>100</code> و<code>SUB</code> معرّفة عند <code>107</code>. ما هو كود الـ Hex للسطر <code>100</code>؟',
    opts: ['<code>1107</code>', '<code>2107</code>', '<code>A107</code>', '<code>3107</code>'],
    ans: 1,
    exp: '<code>LDA</code> مع <code>I = 0</code> (Direct) كودها <code>2xxx</code> + العنوان <code>107</code> = <strong><code>2107</code></strong>.'
  },
  {
    id: 'c3q8', ch: 3, type: 'MCQ', diff: 'med',
    q: 'لتنفيذ عملية <strong><code>A OR B</code></strong> في Basic Computer (لا توجد تعليمة OR مباشرة!)، نعتمد على:',
    opts: ['تطبيق قانون De Morgan: <code>(A\' ∧ B\')\'</code>', 'جمع A + B ثم AND', 'إزاحة A ثم B', 'استخدام ISZ'],
    ans: 0,
    exp: 'البرنامج (Slide 101): <code>LDA A, CMA, STA TMP, LDA B, CMA, AND TMP, CMA</code> لتطبيق <code>(A\'·B\')\' = A + B</code>.'
  },
  {
    id: 'c3q9', ch: 3, type: 'MCQ', diff: 'easy',
    q: 'لأن Basic Computer يمتلك <span class="en">Circular Shift</span> فقط، كيف نُنفّذ <strong><span class="en">Logical Shift Right</span></strong>؟',
    opts: ['CLA ثم CIR', 'CLE ثم CIR', 'CME ثم CIR', 'CLE ثم CIL'],
    ans: 1,
    exp: 'نصفّر البت <code>E</code> أولاً بـ <strong><code>CLE</code></strong> حتى يدخل <code>0</code> إلى <code>AC(15)</code> عند تنفيذ <strong><code>CIR</code></strong> (Slide 103).'
  },
  {
    id: 'c3q10', ch: 3, type: 'MCQ', diff: 'easy',
    q: 'ما هي الوظيفة الأساسية للمرور الأول <strong><span class="en">(First Pass)</span></strong> في <span class="en">Two-Pass Assembler</span>؟',
    opts: ['ترجمة التعليمات غير المرجعية للذاكرة', 'توليد جدول Address-Symbol Table يربط كل Label بعنوانه', 'تشغيل البرنامج وتصحيح الأخطاء', 'توليد ملف الـ Object Program النهائي'],
    ans: 1,
    exp: 'الـ <strong>1st Pass</strong> (Slides 104–105) يمسح الكود ويستخدم <code>LC</code> لإنشاء <strong>Address-Symbol Table</strong>. أما الترجمة الثنائية فتتم في الـ <strong>2nd Pass</strong>.'
  },
  {
    id: 'c3q11', ch: 3, type: 'MCQ', diff: 'med',
    q: 'ما هي الجداول الـ 4 التي يبحث فيها الـ Assembler خلال <strong><span class="en">Second Pass</span></strong>؟',
    opts: ['RAM, ROM, Cache, Register Tables', 'Pseudo-Instruction, MRI, Non-MRI, Address-Symbol Tables', 'Opcode, Flag, Interrupt, Stack Tables', 'Binary, Hex, Octal, Decimal Tables'],
    ans: 1,
    exp: 'حرفياً من Slide 106: (1) Pseudo-Instruction Table, (2) MRI Table, (3) Non-MRI Table, (4) Address Symbol Table.'
  },
  {
    id: 'c3q12', ch: 3, type: 'T/F', diff: 'med',
    q: 'عندما يجد الـ Assembler السطر <code>ORG 100</code> في الـ First Pass، يضبط <code>LC ← 100</code> ثم يزيده مباشرة ليصبح <code>101</code> للسطر التالي.',
    opts: ['صح (True)', 'خطأ (False)'],
    ans: 1,
    exp: 'خطأ! حسب Flowchart الـ First Pass (Slide 105): فرع <code>ORG</code> يضبط <code>LC ← 100</code> ويعود فوراً لقراءة السطر التالي <strong>دون زيادة LC</strong>.'
  },
  {
    id: 'c3q13', ch: 3, type: 'MCQ', diff: 'easy',
    q: 'في الـ Second Pass، إذا لم يجد الـ Assembler تعليمة Non-MRI ضمن الـ Non-MRI Table، ماذا يفعل؟ (Slide 107)',
    opts: ['يتجاهل السطر ويزيد LC', 'يعامله كـ Pseudo-instruction', 'يُسجّل رسالة خطأ (Error in line of code)', 'يضع القيمة 0000'],
    ans: 2,
    exp: 'فرع <code>no</code> بعد اختبار <code>Valid non-MRI instr</code> يتجه مباشرةً إلى صندوق <strong><code>Error in line of code</code></strong>.'
  },
  {
    id: 'c3q14', ch: 3, type: 'MCQ', diff: 'med',
    q: 'في حلقات Basic Computer (مثال جمع 100 رقم Slide 111)، لماذا نُخزّن <strong><code>-100</code></strong> في العداد <code>CTR</code> وليس <code>+100</code>؟',
    opts: ['لأن الذاكرة لا تخزن أرقاماً موجبة', 'لأن تعليمة ISZ تزيد العداد بمقدار 1 وتعمل Skip عندما يصل للصفر', 'لتقليل استهلاك المسجل AC', 'لأن BUN لا تقبل إلا أرقاماً سالبة'],
    ans: 1,
    exp: '<code>ISZ CTR</code> تُضيف <code>+1</code> كل دورة وتقفز <span class="en">(skip)</span> عن <code>BUN LOP</code> فقط عندما يصبح <code>CTR = 0</code>. لذلك يبدأ من <code>-100</code> حتى يصل إلى <code>0</code> بعد 100 دورة!'
  },
  {
    id: 'c3q15', ch: 3, type: 'MCQ', diff: 'med',
    q: 'في نفس مثال جمع 100 رقم (Slide 111)، ما وظيفة التعليمة <code>ADD PTR I</code> ثم <code>ISZ PTR</code>؟',
    opts: ['جمع قيمة العنوان PTR نفسه ثم تصفيره', 'جمع العنصر الذي يُشير إليه PTR (Indirect) ثم تحريك المؤشر للعنصر التالي', 'طرح قيمة PTR من SUM', 'القفز إلى أول عنصر في المصفوفة'],
    ans: 1,
    exp: '<code>ADD PTR I</code> تستخدم <strong>Indirect Addressing</strong> لقراءة <code>M[PTR]</code> وجمعه على <code>AC</code>، ثم <code>ISZ PTR</code> تزيد العنوان بمقدار 1 ليُشير للعنصر التالي في المصفوفة.'
  },
  {
    id: 'c3q16', ch: 3, type: 'MCQ', diff: 'easy',
    q: 'ما الزوج القياسي من التعليمات لاستدعاء <strong>Subroutine</strong> والعودة منها في Basic Computer؟',
    opts: ['BUN SUB ثم HLT', 'BSA SUB ثم BUN SUB I', 'LDA SUB ثم STA SUB', 'ISZ SUB ثم BUN SUB'],
    ans: 1,
    exp: '<strong><code>BSA SUB</code></strong> تحفظ عنوان العودة في <code>M[SUB]</code> وتقفز لـ <code>SUB + 1</code>، وفي نهاية الدالة نرجع بـ <strong><code>BUN SUB I</code></strong> (Indirect).'
  },
  {
    id: 'c3q17', ch: 3, type: 'Calc', diff: 'hard',
    q: 'في مثال الدالة الفرعية <code>SH4</code> (Slide 112)، إذا كان <code>X = 1234₁₆</code>، فما قيمة <code>AC</code> بعد تنفيذ 4×<code>CIL</code> ثم <code>AND FFF0</code>؟',
    opts: ['<code>2341</code>', '<code>2340</code>', '<code>0123</code>', '<code>1230</code>'],
    ans: 1,
    exp: '4 عمليات <code>CIL</code> تنقل الخانات الست عشرية خانة لليسار (وتلف الخانة الأولى 1 لليمين) → <code>2341</code> (بافتراض E=0 قبلها تقريبياً، والأهم أن <code>AND FFF0</code> يصفّر آخر 4 بت <code>AC(0-3)</code>) فتصبح النتيجة النهائية <strong><code>2340</code></strong>!'
  },
  {
    id: 'c3q18', ch: 3, type: 'MCQ', diff: 'hard',
    q: 'في برنامج <code>OR</code> Subroutine (Slide 113)، كيف تم تمرير المعامل الأول والثاني؟',
    opts: ['كلاهما داخل المسجل AC', 'الأول في المسجل AC، والثاني في الذاكرة مباشرة بعد تعليمة BSA OR', 'كلاهما في المكدس (Stack)', 'الأول في DR والثاني في TR'],
    ans: 1,
    exp: '<code>LDA X</code> حمّلت المعامل الأول في <code>AC</code>، ثم <code>BSA OR</code> وبعدها مباشرة في <code>202</code> وُضع <code>HEX 3AF6</code> كمعامل ثانٍ قُرِئ باستخدام <code>LDA OR I</code>.'
  },
  {
    id: 'c3q19', ch: 3, type: 'MCQ', diff: 'hard',
    q: 'في Slide 113، لماذا نكتب <strong><code>ISZ OR</code></strong> مباشرة قبل <strong><code>BUN OR I</code></strong> في نهاية الدالة الفرعية؟',
    opts: ['لمسح المعامل الأول', 'لزيادة عنوان العودة من 202 (مكان البيانات) إلى 203 (التعليمة التالية STA Y)', 'لضمان أن الناتج لا يساوي الصفر', 'لتصفير علم المقاطعة IEN'],
    ans: 1,
    exp: 'بدون <code>ISZ OR</code> سيعود البرنامج للعنوان <code>202</code> وينفذ القيمة <code>HEX 3AF6</code> كأنها تعليمة آلة! زيادتها إلى <code>203</code> تعيده بأمان إلى <code>STA Y</code>.'
  },
  {
    id: 'c3q20', ch: 3, type: 'MCQ', diff: 'med',
    q: 'في برنامج الضرب بالجمع المتكرر (Slide 109)، لماذا نفّذ البرنامج <code>LDA Y; SZA; BUN NZ; STA Z; HLT</code> في البداية؟',
    opts: ['لحساب المكمّل الثاني للعدد Y', 'لفحص حالة Y = 0؛ لأن ISZ لو بدأت من 0 ستلف 65536 مرة!', 'لقراءة العدد X من الكيبورد', 'لمضاعفة العدد Y مرتين'],
    ans: 1,
    exp: 'لو كانت <code>Y = 0</code> فسيكون <code>-Y = 0</code>، ومع <code>ISZ CTR</code> سيصبح <code>+1</code> ولن يصل إلى الصفر إلا بعد التفاف كامل (65536 دورة)! لذلك نعالج حالة الصفر أولاً ونخزّن الناتج <code>0</code> فوراً.'
  }
];
