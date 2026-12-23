/* ==========================================================
   Active-Recall Flashcards (30 High-Yield Exam Cards)
   ========================================================== */

window.FLASHCARDS = [
  { cat: 'Ch 1 • RTL', q: 'ما هو تعريف Microoperation؟', a: 'An elementary operation performed during ONE clock pulse on data stored in one or more registers. (R ← f(R, R))' },
  { cat: 'Ch 1 • RTL', q: 'الفرق بين النقطتين (:) والفاصلة (,) في RTL؟', a: 'النقطتان (:) نهاية Control Function (شرط if). الفاصلة (,) تفصل عمليتين متزامنتين تحدثان في نفس الـ Clock Pulse.' },
  { cat: 'Ch 1 • RTL', q: 'هل عملية R2 ← R1 تدمّر محتوى R1؟', a: 'لا! هي Non-destructive (نسخ متزامن Simultaneous). محتوى R1 يبقى كما هو، ومحتوى R2 القديم هو الذي يُستبدل.' },
  { cat: 'Ch 1 • Bus', q: 'تكلفة التوصيل المباشر الكامل بين n مسجلات؟', a: 'n(n - 1) خط نقل، أي تكلفة O(n²). لذلك نستخدم Common Bus System لتقليل الدوائر.' },
  { cat: 'Ch 1 • Bus', q: 'قوانين الـ Common Bus المبني بـ Multiplexers لـ R مسجل حجم كل منهم B بت؟', a: 'عدد الـ MUX = B (حجم المسجل) | حجم كل MUX = R × 1 | عدد خطوط الاختيار = log₂(R).' },
  { cat: 'Ch 1 • RAM', q: 'RAM تحتوي r = 2ᵏ كلمة، كل كلمة n بت — ما هي خطوطها؟', a: 'n data input | n data output | k address lines | 1 Read | 1 Write.' },
  { cat: 'Ch 1 • Arithmetic', q: 'في الدائرة الحسابية (4×1 MUX + FA)، متى نحصل على A - B؟', a: 'S1=0, S0=1, Cin=1 → Y = B\' ⇒ D = A + B\' + 1 = A - B.' },
  { cat: 'Ch 1 • Arithmetic', q: 'في الدائرة الحسابية، ما نتيجة S1=1, S0=1, Cin=0؟', a: 'Y = 1 (all 1s = -1 in 2\'s complement) ⇒ D = A - 1 (Decrement A).' },
  { cat: 'Ch 1 • Logic', q: 'كم عدد الدوال المنطقية الممكنة لـ n متغيرات ثنائية؟', a: '2^(2ⁿ). لمتغيرين (n=2): 2⁴ = 16 دالة منطقية.' },
  { cat: 'Ch 1 • Logic', q: 'الفرق بين Selective-Clear و Mask؟', a: 'Selective-Clear: A ← A ∧ B\' (يصفّر عند 1 في B) | Mask: A ← A ∧ B (يصفّر عند 0 في B).' },
  { cat: 'Ch 1 • Logic', q: 'معادلة Selective-Set و Selective-Complement و Insert؟', a: 'Selective-Set: A ∨ B | Selective-Complement: A ⊕ B | Insert: (A ∧ B) ∨ C (Mask ثم OR).' },
  { cat: 'Ch 1 • Shift', q: 'ما شرط حدوث Overflow في Arithmetic Shift Left (ashl)؟', a: 'قبل الإزاحة: V = MSB ⊕ (next MSB). لو أول بتّين على اليسار مختلفين يحدث Overflow.' },
  { cat: 'Ch 2 • BC Model', q: 'مواصفات ذاكرة Basic Computer (M. Morris Mano)؟', a: '4096 × 16 bits (4096 = 2¹² → 12-bit address, 16-bit word).' },
  { cat: 'Ch 2 • Formats', q: 'توزيع الـ 16 بت في تعليمة Basic Computer؟', a: 'Bit 15: I (Mode) | Bits 14–12: Opcode (3 bits) | Bits 11–0: Address (12 bits).' },
  { cat: 'Ch 2 • Addressing', q: 'الفرق بين Direct (I=0) و Indirect (I=1) في حساب EA؟', a: 'Direct: EA = Address | Indirect: EA = M[Address] (تحتاج قراءة إضافية في T3).' },
  { cat: 'Ch 2 • Registers', q: 'أحجام مسجلات Basic Computer الـ 8؟', a: '12-bit: AR, PC | 16-bit: DR, AC, IR, TR | 8-bit: INPR, OUTR.' },
  { cat: 'Ch 2 • Bus', q: 'قيم S2S1S0 للناقل المشترك في Basic Computer؟', a: '000:none | 001:AR | 010:PC | 011:DR | 100:AC | 101:IR | 110:TR | 111:Memory.' },
  { cat: 'Ch 2 • Instructions', q: 'ما هي أول خانة Hex لتعليمات Register-Ref و I/O؟', a: 'Register-Ref (Opcode=111, I=0): 7xxx | I/O (Opcode=111, I=1): Fxxx.' },
  { cat: 'Ch 2 • Instructions', q: 'ما الفرق بين Hardwired و Micro-programmed Control Unit؟', a: 'Hardwired: دوائر منطقية، أسرع، صعبة التعديل. Micro-programmed: Control Memory، أبطأ، سهلة التعديل بالبرمجة.' },
  { cat: 'Ch 2 • Timing', q: 'اكتب عمليات Fetch و Decode في Basic Computer؟', a: 'T0: AR←PC | T1: IR←M[AR], PC←PC+1 | T2: Decode IR(12-14), AR←IR(0-11), I←IR(15).' },
  { cat: 'Ch 2 • MRI', q: 'ما هي أقصر وأطول تعليمات MRI في التنفيذ؟', a: 'الأقصر: STA و BUN (تنتهي عند T4) | الأطول: ISZ (تنتهي عند T6).' },
  { cat: 'Ch 2 • MRI', q: 'ماذا تفعل تعليمة BSA؟ (مع الـ RTL)', a: 'D5T4: M[AR]←PC, AR←AR+1 | D5T5: PC←AR, SC←0. تحفظ عنوان العودة وتقفز لـ AR+1.' },
  { cat: 'Ch 2 • I/O', q: 'ما القيمة الابتدائية لكل من FGI و FGO؟', a: 'FGI = 0 (ينتظر حرف من الكيبورد) | FGO = 1 (الطابعة جاهزة لاستقبال حرف!).' },
  { cat: 'Ch 2 • Interrupt', q: 'متى يُرفع Interrupt Flip-Flop R؟ وأين يُحفظ عنوان العودة؟', a: 'T0\'T1\'T2\'(IEN)(FGI+FGO): R←1. يُحفظ PC في M[0] وتقفز إلى M[1] مع IEN←0, R←0.' },
  { cat: 'Ch 2 • Design', q: 'معادلات التحكم في مسجل AR؟', a: 'LD(AR) = R\'T0 + R\'T2 + D\'7IT3 | CLR(AR) = RT0 | INR(AR) = D5T4.' },
  { cat: 'Ch 3 • Syntax', q: 'أقصى طول للـ Label في BC Assembly وبماذا ينتهي؟', a: 'بحد أقصى 3 حروف وينتهي بفاصلة (comma) مثل: LOP, أو MIN,' },
  { cat: 'Ch 3 • Pseudo', q: 'ما هي الـ 4 Pseudo-Instructions في BC Assembly؟', a: 'ORG N (عنوان Hex) | END (نهاية البرنامج) | DEC N (عشري موقّع) | HEX N (سادس عشري).' },
  { cat: 'Ch 3 • Shifts', q: 'كيف ننفذ Logical Shift Left/Right في Basic Computer؟', a: 'BC يملك Circular Shift فقط! لذا: Logical Right = CLE ثم CIR | Logical Left = CLE ثم CIL.' },
  { cat: 'Ch 3 • Assembler', q: 'ما هي الجداول الـ 4 المستخدمة في 2nd Pass من الـ Assembler؟', a: '1) Pseudo-Instruction Table | 2) MRI Table | 3) Non-MRI Table | 4) Address-Symbol Table.' },
  { cat: 'Ch 3 • Subroutine', q: 'كيف نرجع من Subroutine بعد تمرير Parameter مباشرة بعد BSA؟', a: 'نقرأ المعامل بـ LDA SUB I، ثم ننفذ ISZ SUB لزيادة عنوان العودة وتجاوز المعامل، ثم BUN SUB I.' }
];
