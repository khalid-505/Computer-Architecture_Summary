/* ==========================================================
   Crisp Vector SVG Diagrams matching all course slides
   Shared by both index.html (website) and pdf_book.html (PDF)
   ========================================================== */

window.DIAGRAMS = {
  registerTransferTiming: `
    <div class="diagram-box">
      <svg viewBox="0 0 680 230" width="660" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs>
          <marker id="arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
          </marker>
        </defs>
        <text x="15" y="24" font-size="13" font-weight="700" fill="#0f172a">Block Diagram: P: R2 ← R1</text>
        <rect x="30" y="42" width="120" height="52" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="90" y="64" font-size="13" font-weight="700" text-anchor="middle" fill="#1e3a8a">Control</text>
        <text x="90" y="81" font-size="13" font-weight="700" text-anchor="middle" fill="#1e3a8a">Circuit</text>
        <line x1="150" y1="68" x2="255" y2="68" stroke="#1e3a8a" stroke-width="2" marker-end="url(#arr1)"/>
        <text x="175" y="60" font-size="12" font-weight="700" fill="#be123c">P</text>
        <text x="215" y="60" font-size="11" font-weight="700" fill="#0f172a">Load</text>
        <rect x="260" y="46" width="145" height="36" rx="4" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
        <text x="332" y="69" font-size="14" font-weight="700" text-anchor="middle" fill="#0f172a">R2 (Destination)</text>
        <rect x="260" y="102" width="145" height="36" rx="4" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
        <text x="332" y="125" font-size="14" font-weight="700" text-anchor="middle" fill="#0f172a">R1 (Source)</text>
        <line x1="332" y1="102" x2="332" y2="85" stroke="#1e3a8a" stroke-width="2.5" marker-end="url(#arr1)"/>
        <line x1="324" y1="96" x2="340" y2="90" stroke="#1e3a8a" stroke-width="2"/>
        <text x="348" y="96" font-size="11" font-weight="700" fill="#1e3a8a">n bits</text>
        <!-- Clock -->
        <text x="455" y="68" font-size="12" font-weight="700" fill="#0f172a">Clock</text>
        <polyline points="450,64 425,64 425,30 90,30 90,42" fill="none" stroke="#475569" stroke-width="1.6"/>
        <line x1="425" y1="64" x2="405" y2="64" stroke="#475569" stroke-width="1.6"/>
        <polyline points="425,64 425,120 405,120" fill="none" stroke="#475569" stroke-width="1.6"/>
        <polygon points="405,58 395,64 405,70" fill="none" stroke="#475569" stroke-width="1.5"/>
        <polygon points="405,114 395,120 405,126" fill="none" stroke="#475569" stroke-width="1.5"/>

        <!-- Timing Diagram -->
        <text x="15" y="160" font-size="13" font-weight="700" fill="#0f172a">Timing Diagram (Positive-Edge Triggered):</text>
        <text x="20" y="185" font-size="12" font-weight="700" fill="#0f172a">Clock</text>
        <polyline points="75,188 115,188 115,168 155,168 155,188 215,188 215,168 255,168 255,188 315,188 315,168 355,168 355,188 415,188 415,168 455,168 455,188 510,188" fill="none" stroke="#0f172a" stroke-width="2"/>
        <text x="210" y="163" font-size="11" font-weight="700" fill="#1d4ed8">t</text>
        <text x="303" y="163" font-size="11" font-weight="700" fill="#be123c">t+1</text>
        <line x1="215" y1="168" x2="215" y2="216" stroke="#94a3b8" stroke-dasharray="3,3"/>
        <line x1="315" y1="168" x2="315" y2="216" stroke="#be123c" stroke-dasharray="3,3"/>
        <text x="20" y="213" font-size="12" font-weight="700" fill="#0f172a">Load</text>
        <polyline points="75,215 220,215 228,197 322,197 330,215 510,215" fill="none" stroke="#0d9488" stroke-width="2.4"/>
        <line x1="365" y1="205" x2="320" y2="180" stroke="#be123c" stroke-width="1.8" marker-end="url(#arr1)"/>
        <text x="370" y="209" font-size="11" font-weight="700" fill="#be123c">Transfer occurs at rising edge (t+1)</text>
      </svg>
      <div class="diagram-caption">Hardware Implementation &amp; Timing Diagram of Controlled Transfer (Slide 14)</div>
    </div>`,

  commonBus4x4: `
    <div class="diagram-box">
      <svg viewBox="0 0 680 255" width="650" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs>
          <marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/>
          </marker>
        </defs>
        <!-- Registers -->
        <g font-size="11" font-weight="700" text-anchor="middle">
          <rect x="40" y="24" width="120" height="32" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="100" y="16" fill="#1e3a8a">Register A</text>
          <text x="55" y="44">A3</text><text x="85" y="44">A2</text><text x="115" y="44">A1</text><text x="145" y="44">A0</text>
          <line x1="70" y1="24" x2="70" y2="56" stroke="#1d4ed8"/><line x1="100" y1="24" x2="100" y2="56" stroke="#1d4ed8"/><line x1="130" y1="24" x2="130" y2="56" stroke="#1d4ed8"/>

          <rect x="195" y="24" width="120" height="32" rx="4" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
          <text x="255" y="16" fill="#0f766e">Register B</text>
          <text x="210" y="44">B3</text><text x="240" y="44">B2</text><text x="270" y="44">B1</text><text x="300" y="44">B0</text>
          <line x1="225" y1="24" x2="225" y2="56" stroke="#0d9488"/><line x1="255" y1="24" x2="255" y2="56" stroke="#0d9488"/><line x1="285" y1="24" x2="285" y2="56" stroke="#0d9488"/>

          <rect x="350" y="24" width="120" height="32" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <text x="410" y="16" fill="#b45309">Register C</text>
          <text x="365" y="44">C3</text><text x="395" y="44">C2</text><text x="425" y="44">C1</text><text x="455" y="44">C0</text>
          <line x1="380" y1="24" x2="380" y2="56" stroke="#d97706"/><line x1="410" y1="24" x2="410" y2="56" stroke="#d97706"/><line x1="440" y1="24" x2="440" y2="56" stroke="#d97706"/>

          <rect x="505" y="24" width="120" height="32" rx="4" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.8"/>
          <text x="565" y="16" fill="#6d28d9">Register D</text>
          <text x="520" y="44">D3</text><text x="550" y="44">D2</text><text x="580" y="44">D1</text><text x="610" y="44">D0</text>
          <line x1="535" y1="24" x2="535" y2="56" stroke="#6d28d9"/><line x1="565" y1="24" x2="565" y2="56" stroke="#6d28d9"/><line x1="595" y1="24" x2="595" y2="56" stroke="#6d28d9"/>
        </g>

        <!-- MUXes -->
        <g font-size="11" font-weight="700" text-anchor="middle">
          <rect x="65" y="140" width="90" height="58" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <text x="110" y="170">4×1 MUX 3</text><text x="110" y="187" font-size="9" fill="#475569">0  1  2  3</text>
          <rect x="215" y="140" width="90" height="58" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <text x="260" y="170">4×1 MUX 2</text><text x="260" y="187" font-size="9" fill="#475569">0  1  2  3</text>
          <rect x="365" y="140" width="90" height="58" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <text x="410" y="170">4×1 MUX 1</text><text x="410" y="187" font-size="9" fill="#475569">0  1  2  3</text>
          <rect x="515" y="140" width="90" height="58" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <text x="560" y="170">4×1 MUX 0</text><text x="560" y="187" font-size="9" fill="#475569">0  1  2  3</text>
        </g>

        <!-- Sample routing lines (showing bit 0 & bit 3 clearly + bus concept) -->
        <path d="M 55 56 L 55 95 L 80 95 L 80 138" fill="none" stroke="#1d4ed8" stroke-width="1.4" marker-end="url(#arr2)"/>
        <path d="M 210 56 L 210 86 L 100 86 L 100 138" fill="none" stroke="#0d9488" stroke-width="1.4" marker-end="url(#arr2)"/>
        <path d="M 365 56 L 365 78 L 120 78 L 120 138" fill="none" stroke="#d97706" stroke-width="1.4" marker-end="url(#arr2)"/>
        <path d="M 520 56 L 520 70 L 140 70 L 140 138" fill="none" stroke="#6d28d9" stroke-width="1.4" marker-end="url(#arr2)"/>

        <path d="M 145 56 L 145 104 L 530 104 L 530 138" fill="none" stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="4,2" marker-end="url(#arr2)"/>
        <path d="M 300 56 L 300 112 L 550 112 L 550 138" fill="none" stroke="#0d9488" stroke-width="1.3" stroke-dasharray="4,2" marker-end="url(#arr2)"/>
        <path d="M 455 56 L 455 120 L 570 120 L 570 138" fill="none" stroke="#d97706" stroke-width="1.3" stroke-dasharray="4,2" marker-end="url(#arr2)"/>
        <path d="M 610 56 L 610 126 L 590 126 L 590 138" fill="none" stroke="#6d28d9" stroke-width="1.3" stroke-dasharray="4,2" marker-end="url(#arr2)"/>

        <!-- Select lines -->
        <line x1="18" y1="162" x2="515" y2="162" stroke="#be123c" stroke-width="1.4"/>
        <line x1="18" y1="176" x2="515" y2="176" stroke="#be123c" stroke-width="1.4"/>
        <text x="8" y="160" font-size="11" font-weight="700" fill="#be123c">S1</text>
        <text x="8" y="182" font-size="11" font-weight="700" fill="#be123c">S0</text>
        <text x="340" y="132" font-size="10" fill="#475569" text-anchor="middle" font-style="italic">(Each MUX k receives bit k from A, B, C, D)</text>

        <!-- Outputs -->
        <line x1="110" y1="198" x2="110" y2="230" stroke="#0f172a" stroke-width="2.2" marker-end="url(#arr2)"/>
        <line x1="260" y1="198" x2="260" y2="230" stroke="#0f172a" stroke-width="2.2" marker-end="url(#arr2)"/>
        <line x1="410" y1="198" x2="410" y2="230" stroke="#0f172a" stroke-width="2.2" marker-end="url(#arr2)"/>
        <line x1="560" y1="198" x2="560" y2="230" stroke="#0f172a" stroke-width="2.2" marker-end="url(#arr2)"/>
        <text x="335" y="247" font-size="13" font-weight="700" text-anchor="middle" fill="#0f172a">4-line Common Bus (S1S0: 00→A, 01→B, 10→C, 11→D)</text>
      </svg>
      <div class="diagram-caption">Common Bus System for 4 Registers × 4 Bits using 4×1 Multiplexers (Slide 18)</div>
    </div>`,

  ramUnit: `
    <div class="diagram-box">
      <svg viewBox="0 0 460 190" width="440" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/></marker></defs>
        <rect x="190" y="45" width="150" height="100" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>
        <text x="265" y="90" font-size="15" font-weight="800" text-anchor="middle" fill="#1e3a8a">RAM Unit</text>
        <text x="265" y="112" font-size="12" font-weight="600" text-anchor="middle" fill="#0f172a">r = 2ᵏ words × n bits</text>
        <line x1="265" y1="8" x2="265" y2="42" stroke="#1e3a8a" stroke-width="2" marker-end="url(#arrR)"/>
        <text x="275" y="25" font-size="11" font-weight="700" fill="#0f172a">n data input lines</text>
        <line x1="265" y1="145" x2="265" y2="178" stroke="#1e3a8a" stroke-width="2" marker-end="url(#arrR)"/>
        <text x="275" y="170" font-size="11" font-weight="700" fill="#0f172a">n data output lines</text>
        <line x1="40" y1="70" x2="187" y2="70" stroke="#0d9488" stroke-width="2.2" marker-end="url(#arrR)"/>
        <text x="110" y="62" font-size="11" font-weight="700" text-anchor="middle" fill="#0f766e">k address lines (MAR/AR)</text>
        <line x1="80" y1="102" x2="187" y2="102" stroke="#047857" stroke-width="2" marker-end="url(#arrR)"/>
        <text x="125" y="97" font-size="11" font-weight="700" text-anchor="middle" fill="#047857">Read</text>
        <line x1="80" y1="128" x2="187" y2="128" stroke="#be123c" stroke-width="2" marker-end="url(#arrR)"/>
        <text x="125" y="123" font-size="11" font-weight="700" text-anchor="middle" fill="#be123c">Write</text>
      </svg>
      <div class="diagram-caption">Memory (RAM) Unit Block Diagram (Slides 21–22)</div>
    </div>`,

  arithmeticCircuit4bit: `
    <div class="diagram-box">
      <svg viewBox="0 0 680 185" width="650" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <text x="340" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">One Typical Stage (i) of the 4-bit Arithmetic Circuit (Repeated for i = 0, 1, 2, 3)</text>
        <!-- MUX -->
        <rect x="220" y="42" width="120" height="110" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="280" y="98" font-size="13" font-weight="800" text-anchor="middle" fill="#b45309">4×1 MUX</text>
        <text x="234" y="62" font-size="10" font-weight="700">0</text>
        <text x="234" y="84" font-size="10" font-weight="700">1</text>
        <text x="234" y="106" font-size="10" font-weight="700">2</text>
        <text x="234" y="128" font-size="10" font-weight="700">3</text>
        <!-- Inputs to MUX -->
        <line x1="120" y1="58" x2="218" y2="58" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrA)"/>
        <text x="90" y="62" font-size="12" font-weight="700" fill="#1d4ed8">Bᵢ</text>
        <polyline points="145,58 145,80 165,80" fill="none" stroke="#0f172a" stroke-width="1.6"/>
        <polygon points="165,71 165,89 182,80" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="185" cy="80" r="3" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="188" y1="80" x2="218" y2="80" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrA)"/>
        <text x="200" y="75" font-size="10" font-weight="700">Bᵢ'</text>
        <line x1="150" y1="102" x2="218" y2="102" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrA)"/>
        <text x="120" y="106" font-size="12" font-weight="700" fill="#0d9488">0 (GND)</text>
        <line x1="150" y1="124" x2="218" y2="124" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrA)"/>
        <text x="120" y="128" font-size="12" font-weight="700" fill="#be123c">1 (VDD)</text>
        <!-- Select -->
        <line x1="265" y1="172" x2="265" y2="152" stroke="#be123c" stroke-width="1.8"/>
        <line x1="295" y1="172" x2="295" y2="152" stroke="#be123c" stroke-width="1.8"/>
        <text x="260" y="182" font-size="11" font-weight="700" fill="#be123c">S1</text>
        <text x="290" y="182" font-size="11" font-weight="700" fill="#be123c">S0</text>
        <!-- Full Adder -->
        <rect x="420" y="42" width="120" height="100" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="480" y="88" font-size="14" font-weight="800" text-anchor="middle" fill="#1e3a8a">Full Adder</text>
        <text x="480" y="107" font-size="11" text-anchor="middle" fill="#0f172a">(FAᵢ)</text>
        <line x1="340" y1="98" x2="418" y2="98" stroke="#0f172a" stroke-width="2" marker-end="url(#arrA)"/>
        <text x="380" y="92" font-size="12" font-weight="700" text-anchor="middle">Yᵢ</text>
        <line x1="370" y1="62" x2="418" y2="62" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrA)"/>
        <text x="360" y="66" font-size="12" font-weight="700" text-anchor="end" fill="#1d4ed8">Aᵢ = Xᵢ</text>
        <line x1="480" y1="22" x2="480" y2="40" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrA)"/>
        <text x="492" y="34" font-size="11" font-weight="700">Cᵢ (Cin for i=0)</text>
        <line x1="480" y1="142" x2="480" y2="168" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrA)"/>
        <text x="492" y="164" font-size="11" font-weight="700">Cᵢ₊₁ (Cout for i=3)</text>
        <line x1="540" y1="92" x2="610" y2="92" stroke="#047857" stroke-width="2.2" marker-end="url(#arrA)"/>
        <text x="618" y="96" font-size="13" font-weight="800" fill="#047857">Dᵢ</text>
      </svg>
      <div class="diagram-caption">Stage i of the 4-bit Arithmetic Circuit (Slide 30): D = A + Y + Cin</div>
    </div>`,

  logicCircuit1stage: `
    <div class="diagram-box">
      <svg viewBox="0 0 540 185" width="520" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrL" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <text x="270" y="18" font-size="12" font-weight="700" text-anchor="middle" fill="#0f172a">One Stage of Logic Circuit (S1, S0 Select AND / OR / XOR / NOT)</text>
        <rect x="300" y="35" width="110" height="125" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
        <text x="355" y="96" font-size="13" font-weight="800" text-anchor="middle" fill="#0f766e">4×1 MUX</text>
        <!-- Gates -->
        <rect x="165" y="42" width="75" height="24" rx="10" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
        <text x="202" y="58" font-size="10" font-weight="700" text-anchor="middle">AND (A∧B)</text>
        <line x1="240" y1="54" x2="298" y2="54" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrL)"/>
        <text x="312" y="58" font-size="10" font-weight="700">0</text>

        <rect x="165" y="72" width="75" height="24" rx="10" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.6"/>
        <text x="202" y="88" font-size="10" font-weight="700" text-anchor="middle">OR (A∨B)</text>
        <line x1="240" y1="84" x2="298" y2="84" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrL)"/>
        <text x="312" y="88" font-size="10" font-weight="700">1</text>

        <rect x="165" y="102" width="75" height="24" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
        <text x="202" y="118" font-size="10" font-weight="700" text-anchor="middle">XOR (A⊕B)</text>
        <line x1="240" y1="114" x2="298" y2="114" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrL)"/>
        <text x="312" y="118" font-size="10" font-weight="700">2</text>

        <rect x="165" y="132" width="75" height="24" rx="10" fill="#ffe4e6" stroke="#be123c" stroke-width="1.6"/>
        <text x="202" y="148" font-size="10" font-weight="700" text-anchor="middle">NOT (A')</text>
        <line x1="240" y1="144" x2="298" y2="144" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrL)"/>
        <text x="312" y="148" font-size="10" font-weight="700">3</text>

        <!-- Inputs A_i, B_i -->
        <text x="58" y="65" font-size="12" font-weight="700" fill="#1d4ed8">Aᵢ</text>
        <text x="58" y="115" font-size="12" font-weight="700" fill="#0d9488">Bᵢ</text>
        <line x1="80" y1="62" x2="108" y2="62" stroke="#1d4ed8" stroke-width="1.8"/>
        <line x1="108" y1="50" x2="108" y2="144" stroke="#1d4ed8" stroke-width="1.8"/>
        <line x1="108" y1="50" x2="165" y2="50" stroke="#1d4ed8" stroke-width="1.5"/>
        <line x1="108" y1="80" x2="165" y2="80" stroke="#1d4ed8" stroke-width="1.5"/>
        <line x1="108" y1="110" x2="165" y2="110" stroke="#1d4ed8" stroke-width="1.5"/>
        <line x1="108" y1="144" x2="165" y2="144" stroke="#1d4ed8" stroke-width="1.5"/>

        <line x1="80" y1="112" x2="132" y2="112" stroke="#0d9488" stroke-width="1.8"/>
        <line x1="132" y1="58" x2="132" y2="118" stroke="#0d9488" stroke-width="1.8"/>
        <line x1="132" y1="58" x2="165" y2="58" stroke="#0d9488" stroke-width="1.5"/>
        <line x1="132" y1="88" x2="165" y2="88" stroke="#0d9488" stroke-width="1.5"/>
        <line x1="132" y1="118" x2="165" y2="118" stroke="#0d9488" stroke-width="1.5"/>

        <line x1="340" y1="176" x2="340" y2="160" stroke="#be123c" stroke-width="1.8"/>
        <line x1="370" y1="176" x2="370" y2="160" stroke="#be123c" stroke-width="1.8"/>
        <text x="330" y="182" font-size="11" font-weight="700" fill="#be123c">S1</text>
        <text x="374" y="182" font-size="11" font-weight="700" fill="#be123c">S0</text>
        <line x1="410" y1="98" x2="475" y2="98" stroke="#0f172a" stroke-width="2.2" marker-end="url(#arrL)"/>
        <text x="485" y="102" font-size="13" font-weight="800" fill="#0f172a">Fᵢ (or Eᵢ)</text>
      </svg>
      <div class="diagram-caption">Hardware Implementation of Logic Microoperations (Slide 33)</div>
    </div>`,

  alsuBlock: `
    <div class="diagram-box">
      <svg viewBox="0 0 640 215" width="620" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrU" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <rect x="190" y="30" width="145" height="65" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <text x="262" y="60" font-size="13" font-weight="800" text-anchor="middle" fill="#1e3a8a">Arithmetic Circuit</text>
        <text x="262" y="78" font-size="10" text-anchor="middle">(S1, S0, Cin)</text>

        <rect x="190" y="110" width="145" height="58" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
        <text x="262" y="137" font-size="13" font-weight="800" text-anchor="middle" fill="#0f766e">Logic Circuit</text>
        <text x="262" y="154" font-size="10" text-anchor="middle">(S1, S0)</text>

        <rect x="435" y="55" width="105" height="125" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="488" y="116" font-size="13" font-weight="800" text-anchor="middle" fill="#b45309">4×1 MUX</text>
        <text x="448" y="76" font-size="10" font-weight="700">0</text>
        <text x="448" y="106" font-size="10" font-weight="700">1</text>
        <text x="448" y="136" font-size="10" font-weight="700">2</text>
        <text x="448" y="166" font-size="10" font-weight="700">3</text>

        <line x1="335" y1="68" x2="433" y2="68" stroke="#0f172a" stroke-width="2" marker-end="url(#arrU)"/>
        <text x="382" y="61" font-size="11" font-weight="700">Dᵢ</text>
        <line x1="335" y1="138" x2="405" y2="138" stroke="#0f172a" stroke-width="2"/>
        <polyline points="405,138 405,102 433,102" fill="none" stroke="#0f172a" stroke-width="2" marker-end="url(#arrU)"/>
        <text x="378" y="132" font-size="11" font-weight="700">Eᵢ</text>

        <line x1="120" y1="185" x2="433" y2="133" stroke="#6d28d9" stroke-width="1.6" marker-end="url(#arrU)"/>
        <text x="72" y="186" font-size="11" font-weight="700" fill="#6d28d9">Aᵢ₋₁ (shr)</text>
        <line x1="120" y1="204" x2="433" y2="164" stroke="#be123c" stroke-width="1.6" marker-end="url(#arrU)"/>
        <text x="72" y="206" font-size="11" font-weight="700" fill="#be123c">Aᵢ₊₁ (shl)</text>

        <line x1="262" y1="10" x2="262" y2="28" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrU)"/>
        <text x="272" y="20" font-size="11" font-weight="700">Cᵢ</text>
        <line x1="262" y1="95" x2="262" y2="108" stroke="#0f172a" stroke-width="1.6"/>
        <text x="272" y="106" font-size="10" font-weight="700">Cᵢ₊₁</text>

        <text x="65" y="55" font-size="12" font-weight="700" fill="#1d4ed8">Aᵢ, Bᵢ</text>
        <line x1="115" y1="52" x2="188" y2="52" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrU)"/>
        <polyline points="150,52 150,138 188,138" fill="none" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrU)"/>

        <line x1="472" y1="202" x2="472" y2="180" stroke="#be123c" stroke-width="1.8"/>
        <line x1="502" y1="202" x2="502" y2="180" stroke="#be123c" stroke-width="1.8"/>
        <text x="464" y="213" font-size="11" font-weight="700" fill="#be123c">S3</text>
        <text x="494" y="213" font-size="11" font-weight="700" fill="#be123c">S2</text>

        <line x1="540" y1="118" x2="600" y2="118" stroke="#047857" stroke-width="2.5" marker-end="url(#arrU)"/>
        <text x="608" y="122" font-size="14" font-weight="800" fill="#047857">Fᵢ</text>
      </svg>
      <div class="diagram-caption">One Stage of Arithmetic Logic Shift Unit — ALSU (Slide 50)</div>
    </div>`,

  instructionFormats: `
    <div class="diagram-box">
      <svg viewBox="0 0 620 185" width="600" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <!-- MRI -->
        <text x="20" y="22" font-size="12" font-weight="800" fill="#1d4ed8">1. Memory-Reference (Opcode = 000 ~ 110, Hex: 0–6 direct / 8–E indirect)</text>
        <rect x="20" y="30" width="55" height="32" fill="#ffe4e6" stroke="#be123c" stroke-width="2"/>
        <rect x="75" y="30" width="135" height="32" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
        <rect x="210" y="30" width="380" height="32" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <text x="47" y="51" font-size="13" font-weight="800" text-anchor="middle" fill="#be123c">I</text>
        <text x="142" y="51" font-size="13" font-weight="800" text-anchor="middle" fill="#1e3a8a">Opcode (3 bits)</text>
        <text x="400" y="51" font-size="13" font-weight="700" text-anchor="middle">Address (12 bits → 4096 words)</text>
        <text x="47" y="75" font-size="10" text-anchor="middle" fill="#475569">15</text>
        <text x="142" y="75" font-size="10" text-anchor="middle" fill="#475569">14 — 12</text>
        <text x="400" y="75" font-size="10" text-anchor="middle" fill="#475569">11 ———————————————— 0</text>

        <!-- RRI -->
        <text x="20" y="98" font-size="12" font-weight="800" fill="#0d9488">2. Register-Reference (Opcode = 111, I = 0 → Hex: 7xxx)</text>
        <rect x="20" y="106" width="190" height="32" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
        <rect x="210" y="106" width="380" height="32" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <text x="115" y="127" font-size="13" font-weight="800" text-anchor="middle" fill="#0f766e">0  1  1  1  (7)</text>
        <text x="400" y="127" font-size="13" font-weight="700" text-anchor="middle">Register Operation (one hot bit B0–B11)</text>

        <!-- IO -->
        <text x="20" y="156" font-size="12" font-weight="800" fill="#6d28d9">3. Input-Output (Opcode = 111, I = 1 → Hex: Fxxx)</text>
        <rect x="20" y="162" width="190" height="22" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
        <rect x="210" y="162" width="380" height="22" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
        <text x="115" y="177" font-size="12" font-weight="800" text-anchor="middle" fill="#6d28d9">1  1  1  1  (F)</text>
        <text x="400" y="177" font-size="12" font-weight="700" text-anchor="middle">I/O Operation (bits B6–B11)</text>
      </svg>
      <div class="diagram-caption">Basic Computer 16-bit Instruction Formats (Slides 55 &amp; 63)</div>
    </div>`,

  addressingModes: `
    <div class="diagram-box">
      <svg viewBox="0 0 640 215" width="610" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrM" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/></marker></defs>
        <!-- Direct -->
        <text x="150" y="20" font-size="13" font-weight="800" text-anchor="middle" fill="#0d9488">Direct Addressing (I = 0)</text>
        <rect x="55" y="32" width="195" height="145" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <text x="48" y="54" font-size="11" text-anchor="end" font-weight="700">22</text>
        <rect x="55" y="38" width="195" height="24" fill="#ccfbf1" stroke="#0d9488"/>
        <text x="152" y="55" font-size="12" font-weight="700" text-anchor="middle">0 | ADD | 457</text>
        <text x="48" y="128" font-size="11" text-anchor="end" font-weight="700">457</text>
        <rect x="55" y="112" width="195" height="24" fill="#fef3c7" stroke="#d97706"/>
        <text x="152" y="129" font-size="12" font-weight="700" text-anchor="middle">Operand (Data)</text>
        <path d="M 250 50 L 285 50 L 285 124 L 254 124" fill="none" stroke="#0d9488" stroke-width="2" marker-end="url(#arrM)"/>
        <text x="152" y="198" font-size="12" font-weight="800" text-anchor="middle" fill="#0f766e">EA = 457 (1 memory access for data)</text>

        <!-- Indirect -->
        <text x="480" y="20" font-size="13" font-weight="800" text-anchor="middle" fill="#be123c">Indirect Addressing (I = 1)</text>
        <rect x="385" y="32" width="195" height="145" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <text x="378" y="54" font-size="11" text-anchor="end" font-weight="700">35</text>
        <rect x="385" y="38" width="195" height="24" fill="#ffe4e6" stroke="#be123c"/>
        <text x="482" y="55" font-size="12" font-weight="700" text-anchor="middle">1 | ADD | 300</text>
        <text x="378" y="102" font-size="11" text-anchor="end" font-weight="700">300</text>
        <rect x="385" y="86" width="195" height="24" fill="#dbeafe" stroke="#1d4ed8"/>
        <text x="482" y="103" font-size="12" font-weight="700" text-anchor="middle">1350 (Pointer / EA)</text>
        <text x="378" y="154" font-size="11" text-anchor="end" font-weight="700">1350</text>
        <rect x="385" y="138" width="195" height="24" fill="#fef3c7" stroke="#d97706"/>
        <text x="482" y="155" font-size="12" font-weight="700" text-anchor="middle">Operand (Data)</text>
        <path d="M 580 50 L 610 50 L 610 98 L 584 98" fill="none" stroke="#be123c" stroke-width="2" marker-end="url(#arrM)"/>
        <path d="M 580 98 L 624 98 L 624 150 L 584 150" fill="none" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrM)"/>
        <text x="482" y="198" font-size="12" font-weight="800" text-anchor="middle" fill="#be123c">EA = M[300] = 1350 (2 accesses!)</text>
      </svg>
      <div class="diagram-caption">Direct vs. Indirect Addressing Modes &amp; Effective Address (Slide 56)</div>
    </div>`,

  bsaDiagram: `
    <div class="diagram-box">
      <svg viewBox="0 0 640 215" width="600" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <!-- Before -->
        <text x="150" y="20" font-size="13" font-weight="800" text-anchor="middle" fill="#1d4ed8">Before Execution (at T4)</text>
        <rect x="65" y="30" width="175" height="165" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="65" y="30" width="175" height="28" fill="#dbeafe" stroke="#1d4ed8"/>
        <text x="152" y="49" font-size="12" font-weight="700" text-anchor="middle">0 | BSA | 135</text>
        <text x="58" y="49" font-size="11" font-weight="700" text-anchor="end">20</text>
        <rect x="65" y="58" width="175" height="26" fill="#fff" stroke="#94a3b8"/>
        <text x="152" y="75" font-size="11" text-anchor="middle">Next instruction</text>
        <text x="58" y="75" font-size="11" font-weight="700" text-anchor="end" fill="#be123c">PC=21</text>
        <rect x="65" y="106" width="175" height="26" fill="#fef3c7" stroke="#d97706"/>
        <text x="152" y="123" font-size="11" text-anchor="middle" fill="#64748b">(empty / reserved)</text>
        <text x="58" y="123" font-size="11" font-weight="700" text-anchor="end" fill="#d97706">AR=135</text>
        <text x="58" y="148" font-size="11" font-weight="700" text-anchor="end">136</text>
        <text x="152" y="150" font-size="11" text-anchor="middle">Subroutine body ↓</text>
        <rect x="65" y="168" width="175" height="27" fill="#ede9fe" stroke="#6d28d9"/>
        <text x="152" y="186" font-size="12" font-weight="700" text-anchor="middle">1 | BUN | 135</text>

        <!-- Arrow between -->
        <text x="315" y="108" font-size="24" font-weight="800" text-anchor="middle" fill="#0d9488">⟹</text>
        <text x="315" y="126" font-size="10" font-weight="700" text-anchor="middle" fill="#0f766e">M[AR]←PC</text>
        <text x="315" y="140" font-size="10" font-weight="700" text-anchor="middle" fill="#0f766e">PC←AR+1</text>

        <!-- After -->
        <text x="490" y="20" font-size="13" font-weight="800" text-anchor="middle" fill="#047857">After Execution</text>
        <rect x="405" y="30" width="175" height="165" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
        <rect x="405" y="30" width="175" height="28" fill="#dbeafe" stroke="#1d4ed8"/>
        <text x="492" y="49" font-size="12" font-weight="700" text-anchor="middle">0 | BSA | 135</text>
        <text x="398" y="49" font-size="11" font-weight="700" text-anchor="end">20</text>
        <rect x="405" y="58" width="175" height="26" fill="#fff" stroke="#94a3b8"/>
        <text x="492" y="75" font-size="11" text-anchor="middle">Next instruction</text>
        <text x="398" y="75" font-size="11" font-weight="700" text-anchor="end">21</text>
        <rect x="405" y="106" width="175" height="26" fill="#d1fae5" stroke="#047857" stroke-width="2"/>
        <text x="492" y="124" font-size="13" font-weight="800" text-anchor="middle" fill="#047857">21 (Return Address)</text>
        <text x="398" y="123" font-size="11" font-weight="700" text-anchor="end">135</text>
        <text x="398" y="148" font-size="11" font-weight="700" text-anchor="end" fill="#047857">PC=136</text>
        <text x="492" y="150" font-size="11" font-weight="700" text-anchor="middle" fill="#047857">Starts executing here ↓</text>
        <rect x="405" y="168" width="175" height="27" fill="#ede9fe" stroke="#6d28d9"/>
        <text x="492" y="186" font-size="12" font-weight="700" text-anchor="middle">1 | BUN | 135 (Returns to 21!)</text>
      </svg>
      <div class="diagram-caption">BSA (Branch &amp; Save Return Address) Execution Example (Slide 75)</div>
    </div>`,

  instructionCycleFlow: `
    <div class="diagram-box">
      <svg viewBox="0 0 650 325" width="620" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrF" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <g font-size="11" font-weight="700" text-anchor="middle">
          <rect x="255" y="8" width="140" height="28" rx="14" fill="#0f172a"/>
          <text x="325" y="27" fill="#fff">Start: SC ← 0</text>
          <line x1="325" y1="36" x2="325" y2="50" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrF)"/>

          <rect x="245" y="52" width="160" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="325" y="70" fill="#1e3a8a">T0: AR ← PC</text>
          <line x1="325" y1="80" x2="325" y2="94" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrF)"/>

          <rect x="195" y="96" width="260" height="28" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
          <text x="325" y="114" fill="#1e3a8a">T1: IR ← M[AR], PC ← PC + 1</text>
          <line x1="325" y1="124" x2="325" y2="138" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrF)"/>

          <rect x="165" y="140" width="320" height="32" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
          <text x="325" y="159" fill="#92400e">T2: Decode IR(12–14), AR ← IR(0–11), I ← IR(15)</text>
          <line x1="325" y1="172" x2="325" y2="186" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrF)"/>

          <!-- D7 diamond -->
          <polygon points="325,186 365,208 325,230 285,208" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
          <text x="325" y="212" fill="#6d28d9">D7 ?</text>

          <!-- Left: D7 = 1 -->
          <line x1="285" y1="208" x2="175" y2="208" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="175" y1="208" x2="175" y2="225" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrF)"/>
          <text x="235" y="201" font-size="10" fill="#6d28d9">= 1 (Reg or I/O)</text>
          <polygon points="175,226 205,244 175,262 145,244" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
          <text x="175" y="248" fill="#0f766e">I ?</text>

          <line x1="145" y1="244" x2="80" y2="244" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="80" y1="244" x2="80" y2="270" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrF)"/>
          <text x="115" y="238" font-size="10">I=1</text>
          <rect x="20" y="272" width="120" height="42" rx="4" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.8"/>
          <text x="80" y="289" font-size="10" fill="#6d28d9">D7IT3: Execute I/O</text>
          <text x="80" y="305" font-size="10">SC ← 0</text>

          <line x1="205" y1="244" x2="255" y2="244" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="255" y1="244" x2="255" y2="270" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrF)"/>
          <text x="232" y="238" font-size="10">I=0</text>
          <rect x="190" y="272" width="130" height="42" rx="4" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.8"/>
          <text x="255" y="289" font-size="10" fill="#0f766e">D7I'T3: Execute Reg</text>
          <text x="255" y="305" font-size="10">SC ← 0</text>

          <!-- Right: D7 = 0 -->
          <line x1="365" y1="208" x2="480" y2="208" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="480" y1="208" x2="480" y2="225" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arrF)"/>
          <text x="425" y="201" font-size="10" fill="#1d4ed8">= 0 (Mem-Ref)</text>
          <polygon points="480,226 510,244 480,262 450,244" fill="#ffe4e6" stroke="#be123c" stroke-width="2"/>
          <text x="480" y="248" fill="#be123c">I ?</text>

          <line x1="450" y1="244" x2="405" y2="244" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="405" y1="244" x2="405" y2="262" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrF)"/>
          <text x="428" y="238" font-size="10">I=1</text>
          <rect x="348" y="264" width="114" height="22" rx="4" fill="#ffe4e6" stroke="#be123c" stroke-width="1.6"/>
          <text x="405" y="279" font-size="9.5" fill="#be123c">T3: AR ← M[AR]</text>

          <line x1="510" y1="244" x2="555" y2="244" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="555" y1="244" x2="555" y2="262" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrF)"/>
          <text x="532" y="238" font-size="10">I=0</text>
          <rect x="502" y="264" width="106" height="22" rx="4" fill="#f1f5f9" stroke="#64748b" stroke-width="1.6"/>
          <text x="555" y="279" font-size="9.5">T3: Nothing</text>

          <line x1="405" y1="286" x2="405" y2="294" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="555" y1="286" x2="555" y2="294" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="405" y1="294" x2="555" y2="294" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="372" y="296" width="216" height="24" rx="4" fill="#d1fae5" stroke="#047857" stroke-width="1.8"/>
          <text x="480" y="312" font-size="10" fill="#047857">T4+: Execute Mem-Ref Instr., SC ← 0</text>
        </g>
      </svg>
      <div class="diagram-caption">Flowchart to Determine the Type of Instruction in Basic Computer (Slide 71)</div>
    </div>`,

  controlUnitBC: `
    <div class="diagram-box">
      <svg viewBox="0 0 600 205" width="580" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <g font-size="11" font-weight="700" text-anchor="middle">
          <!-- IR -->
          <rect x="55" y="12" width="320" height="28" rx="4" fill="#f8fafc" stroke="#0f172a" stroke-width="2"/>
          <line x1="100" y1="12" x2="100" y2="40" stroke="#0f172a"/>
          <line x1="205" y1="12" x2="205" y2="40" stroke="#0f172a"/>
          <text x="77" y="30" fill="#be123c">15 (I)</text>
          <text x="152" y="30" fill="#1d4ed8">14–12 (Opcode)</text>
          <text x="290" y="30">11–0 (Address / Ops)</text>

          <!-- 3x8 decoder -->
          <rect x="105" y="62" width="110" height="44" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <text x="160" y="81" fill="#1e3a8a">3×8 Decoder</text>
          <text x="160" y="96" font-size="10">D0 … D7</text>
          <line x1="152" y1="40" x2="152" y2="60" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arrC)"/>

          <!-- I FF -->
          <rect x="60" y="72" width="30" height="26" rx="4" fill="#ffe4e6" stroke="#be123c" stroke-width="1.8"/>
          <text x="75" y="89" fill="#be123c">I</text>
          <line x1="75" y1="40" x2="75" y2="70" stroke="#be123c" stroke-width="1.8" marker-end="url(#arrC)"/>

          <!-- Combinational logic -->
          <rect x="330" y="60" width="160" height="100" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
          <text x="410" y="102" font-size="12" fill="#92400e">Combinational</text>
          <text x="410" y="120" font-size="12" fill="#92400e">Control Logic</text>
          <text x="410" y="138" font-size="9.5" fill="#78350f">(+ FGI, FGO, E, R, AC flags)</text>

          <line x1="215" y1="84" x2="328" y2="84" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arrC)"/>
          <text x="268" y="78" font-size="10" fill="#1d4ed8">D0 … D7</text>
          <polyline points="75,98 75,112 328,112" fill="none" stroke="#be123c" stroke-width="1.6" marker-end="url(#arrC)"/>
          <polyline points="355,40 355,58" fill="none" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrC)"/>

          <!-- 4-bit SC + 4x16 decoder -->
          <rect x="85" y="158" width="115" height="36" rx="5" fill="#d1fae5" stroke="#047857" stroke-width="2"/>
          <text x="142" y="174" fill="#047857">4-bit SC</text>
          <text x="142" y="188" font-size="9">(INR, CLR, CLK)</text>
          <rect x="215" y="128" width="90" height="44" rx="5" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
          <text x="260" y="147" font-size="10.5" fill="#0f766e">4×16</text>
          <text x="260" y="162" font-size="10" fill="#0f766e">Decoder</text>
          <polyline points="200,174 210,174 210,150 215,150" fill="none" stroke="#047857" stroke-width="1.8"/>
          <line x1="305" y1="145" x2="328" y2="145" stroke="#0d9488" stroke-width="1.8" marker-end="url(#arrC)"/>
          <text x="316" y="138" font-size="9" fill="#0f766e">T0–T15</text>

          <line x1="490" y1="110" x2="555" y2="110" stroke="#0f172a" stroke-width="2.5" marker-end="url(#arrC)"/>
          <text x="560" y="106" font-size="11" text-anchor="start" fill="#0f172a">Control</text>
          <text x="560" y="120" font-size="11" text-anchor="start" fill="#0f172a">Signals</text>
        </g>
      </svg>
      <div class="diagram-caption">Hardwired Control Unit of the Basic Computer (Slide 67)</div>
    </div>`,

  ioConfigDiagram: `
    <div class="diagram-box">
      <svg viewBox="0 0 600 165" width="580" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrI" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <g font-size="11" font-weight="700" text-anchor="middle">
          <rect x="20" y="20" width="110" height="45" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
          <text x="75" y="47">Printer</text>
          <rect x="20" y="95" width="110" height="45" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="2"/>
          <text x="75" y="122">Keyboard</text>

          <rect x="175" y="20" width="120" height="45" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="235" y="40">Receiver</text><text x="235" y="55" font-size="10">Interface</text>
          <rect x="175" y="95" width="120" height="45" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="235" y="115">Transmitter</text><text x="235" y="130" font-size="10">Interface</text>

          <rect x="360" y="22" width="105" height="36" rx="5" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
          <text x="412" y="44" fill="#6d28d9">OUTR (8-bit)</text>
          <rect x="475" y="22" width="52" height="36" rx="5" fill="#ffe4e6" stroke="#be123c" stroke-width="2"/>
          <text x="501" y="44" fill="#be123c">FGO</text>

          <rect x="360" y="99" width="105" height="36" rx="5" fill="#ccfbf1" stroke="#0d9488" stroke-width="2"/>
          <text x="412" y="121" fill="#0f766e">INPR (8-bit)</text>
          <rect x="475" y="99" width="52" height="36" rx="5" fill="#ffe4e6" stroke="#be123c" stroke-width="2"/>
          <text x="501" y="121" fill="#be123c">FGI</text>

          <rect x="360" y="64" width="105" height="28" rx="5" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
          <text x="412" y="83" fill="#1e3a8a">AC (16-bit)</text>

          <!-- Serial paths -->
          <line x1="360" y1="40" x2="297" y2="40" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrI)"/>
          <line x1="175" y1="40" x2="132" y2="40" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrI)"/>
          <line x1="130" y1="117" x2="173" y2="117" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrI)"/>
          <line x1="295" y1="117" x2="358" y2="117" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arrI)"/>
          <text x="235" y="82" font-size="10" fill="#475569">← Serial Path →</text>

          <!-- Parallel paths -->
          <line x1="412" y1="64" x2="412" y2="59" stroke="#1d4ed8" stroke-width="3.2" marker-end="url(#arrI)"/>
          <line x1="412" y1="99" x2="412" y2="93" stroke="#0d9488" stroke-width="3.2" marker-end="url(#arrI)"/>
          <text x="520" y="83" font-size="10" fill="#1d4ed8">Parallel (8 bits)</text>
        </g>
      </svg>
      <div class="diagram-caption">Input-Output Configuration: Serial to Terminal, Parallel to AC (Slide 78)</div>
    </div>`,

  exampleLogicCircuit: `
    <div class="diagram-box">
      <svg viewBox="0 0 540 165" width="520" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrE" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <text x="270" y="18" font-size="12" font-weight="700" text-anchor="middle">Solved Slide 42: One Stage for XOR, XNOR, NOR, NAND</text>
        <rect x="295" y="30" width="110" height="118" rx="6" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
        <text x="350" y="92" font-size="13" font-weight="800" text-anchor="middle" fill="#6d28d9">4×1 MUX</text>
        <g font-size="10" font-weight="700" text-anchor="middle">
          <rect x="145" y="36" width="90" height="22" rx="9" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/><text x="190" y="51">00: XOR (A⊕B)</text>
          <rect x="145" y="64" width="90" height="22" rx="9" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.5"/><text x="190" y="79">01: XNOR (A⊕B)'</text>
          <rect x="145" y="92" width="90" height="22" rx="9" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/><text x="190" y="107">10: NOR (A∨B)'</text>
          <rect x="145" y="120" width="90" height="22" rx="9" fill="#ffe4e6" stroke="#be123c" stroke-width="1.5"/><text x="190" y="135">11: NAND (A∧B)'</text>
        </g>
        <line x1="235" y1="47" x2="293" y2="47" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrE)"/>
        <line x1="235" y1="75" x2="293" y2="75" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrE)"/>
        <line x1="235" y1="103" x2="293" y2="103" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrE)"/>
        <line x1="235" y1="131" x2="293" y2="131" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrE)"/>
        <text x="80" y="78" font-size="12" font-weight="700" fill="#1d4ed8">Aᵢ, Bᵢ</text>
        <line x1="110" y1="47" x2="110" y2="131" stroke="#1d4ed8" stroke-width="1.8"/>
        <line x1="110" y1="47" x2="145" y2="47" stroke="#1d4ed8" stroke-width="1.5"/>
        <line x1="110" y1="75" x2="145" y2="75" stroke="#1d4ed8" stroke-width="1.5"/>
        <line x1="110" y1="103" x2="145" y2="103" stroke="#1d4ed8" stroke-width="1.5"/>
        <line x1="110" y1="131" x2="145" y2="131" stroke="#1d4ed8" stroke-width="1.5"/>
        <text x="350" y="162" font-size="11" font-weight="700" text-anchor="middle" fill="#be123c">Select: S1, S0</text>
        <line x1="405" y1="88" x2="465" y2="88" stroke="#0f172a" stroke-width="2" marker-end="url(#arrE)"/>
        <text x="475" y="92" font-size="13" font-weight="800">Fᵢ</text>
      </svg>
      <div class="diagram-caption">Solution to Slide 42 Exercise — All 4 gates share Aᵢ, Bᵢ and feed into a 4×1 MUX</div>
    </div>`,

  arControlCircuit: `
    <div class="diagram-box">
      <svg viewBox="0 0 580 175" width="560" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrAR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <g font-size="10.5" font-weight="700">
          <rect x="40" y="20" width="95" height="24" rx="5" fill="#dbeafe" stroke="#1d4ed8"/><text x="87" y="36" text-anchor="middle">D'7·I·T3 (AND)</text>
          <rect x="40" y="50" width="95" height="24" rx="5" fill="#dbeafe" stroke="#1d4ed8"/><text x="87" y="66" text-anchor="middle">R'·T2 (AND)</text>
          <rect x="40" y="80" width="95" height="24" rx="5" fill="#dbeafe" stroke="#1d4ed8"/><text x="87" y="96" text-anchor="middle">R'·T0 (AND)</text>
          <ellipse cx="205" cy="62" rx="32" ry="30" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="205" y="66" text-anchor="middle" fill="#b45309">OR</text>
          <line x1="135" y1="32" x2="177" y2="50" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="135" y1="62" x2="173" y2="62" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="135" y1="92" x2="177" y2="74" stroke="#0f172a" stroke-width="1.6"/>

          <rect x="40" y="114" width="95" height="22" rx="5" fill="#ccfbf1" stroke="#0d9488"/><text x="87" y="129" text-anchor="middle">D5·T4 (AND)</text>
          <rect x="40" y="142" width="95" height="22" rx="5" fill="#ffe4e6" stroke="#be123c"/><text x="87" y="157" text-anchor="middle">R·T0 (AND)</text>

          <rect x="335" y="45" width="150" height="110" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
          <text x="410" y="88" font-size="14" font-weight="800" text-anchor="middle">AR (12-bit)</text>
          <text x="348" y="66" fill="#d97706">LD</text>
          <text x="348" y="128" fill="#0d9488">INR</text>
          <text x="348" y="152" fill="#be123c">CLR</text>
          <line x1="237" y1="62" x2="333" y2="62" stroke="#d97706" stroke-width="2" marker-end="url(#arrAR)"/>
          <line x1="135" y1="125" x2="333" y2="125" stroke="#0d9488" stroke-width="2" marker-end="url(#arrAR)"/>
          <line x1="135" y1="153" x2="333" y2="153" stroke="#be123c" stroke-width="2" marker-end="url(#arrAR)"/>

          <line x1="410" y1="16" x2="410" y2="43" stroke="#0f172a" stroke-width="2" marker-end="url(#arrAR)"/>
          <text x="418" y="28">12 From Bus</text>
          <line x1="485" y1="100" x2="550" y2="100" stroke="#0f172a" stroke-width="2" marker-end="url(#arrAR)"/>
          <text x="518" y="92" text-anchor="middle">To Bus</text>
        </g>
      </svg>
      <div class="diagram-caption">Control Logic Gates for Address Register AR (Slide 85)</div>
    </div>`,

  shiftTypes: `
    <div class="diagram-box">
      <svg viewBox="0 0 650 185" width="630" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrS" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <g font-size="11" font-weight="700">
          <!-- Logical -->
          <text x="20" y="26" fill="#1d4ed8">1. Logical Shift Right (shr): serial input = 0</text>
          <text x="345" y="26" fill="#1d4ed8">Logical Shift Left (shl): serial input = 0</text>
          <rect x="70" y="34" width="180" height="26" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
          <text x="160" y="51" text-anchor="middle">b₇ → b₆ → … → b₁ → b₀ →</text>
          <text x="38" y="51" fill="#be123c">0 →</text>
          <rect x="395" y="34" width="180" height="26" rx="4" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.6"/>
          <text x="485" y="51" text-anchor="middle">← b₇ ← b₆ ← … ← b₁ ← b₀</text>
          <text x="582" y="51" fill="#be123c">← 0</text>

          <!-- Circular -->
          <text x="20" y="84" fill="#0d9488">2. Circular Shift (cir / cil): shifted-out bit wraps around</text>
          <rect x="70" y="92" width="180" height="26" rx="4" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
          <text x="160" y="109" text-anchor="middle">b₇ → b₆ → … → b₀ (cir)</text>
          <path d="M 250 105 L 270 105 L 270 126 L 52 126 L 52 105 L 68 105" fill="none" stroke="#0d9488" stroke-width="1.8" marker-end="url(#arrS)"/>
          <rect x="395" y="92" width="180" height="26" rx="4" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.6"/>
          <text x="485" y="109" text-anchor="middle">b₇ ← b₆ ← … ← b₀ (cil)</text>
          <path d="M 395 105 L 375 105 L 375 126 L 593 126 L 593 105 L 577 105" fill="none" stroke="#0d9488" stroke-width="1.8" marker-end="url(#arrS)"/>

          <!-- Arithmetic -->
          <text x="20" y="148" fill="#6d28d9">3. Arithmetic Right (ashr): preserve sign bit (÷2)</text>
          <text x="345" y="148" fill="#be123c">Arithmetic Left (ashl): ×2 + Overflow V = b₇ ⊕ b₆</text>
          <rect x="70" y="156" width="180" height="24" rx="4" fill="#ede9fe" stroke="#6d28d9" stroke-width="1.6"/>
          <text x="160" y="172" text-anchor="middle">[sign] → b₆ → … → b₀ →</text>
          <path d="M 92 180 L 92 184 L 58 184 L 58 168 L 68 168" fill="none" stroke="#6d28d9" stroke-width="1.8" marker-end="url(#arrS)"/>
          <rect x="395" y="156" width="180" height="24" rx="4" fill="#ffe4e6" stroke="#be123c" stroke-width="1.6"/>
          <text x="485" y="172" text-anchor="middle">← [sign] ← b₆ ← … ← b₀ ← 0</text>
        </g>
      </svg>
      <div class="diagram-caption">Comparison of Logical, Circular, and Arithmetic Shifts (Slides 43–48)</div>
    </div>`,

  twoPassFlow: `
    <div class="diagram-box">
      <svg viewBox="0 0 650 225" width="630" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI, Arial, sans-serif">
        <defs><marker id="arrP" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/></marker></defs>
        <g font-size="10.5" font-weight="700" text-anchor="middle">
          <!-- Pass 1 -->
          <text x="155" y="18" font-size="13" fill="#1d4ed8">First Pass (Build Symbol Table)</text>
          <rect x="105" y="28" width="100" height="24" rx="10" fill="#dbeafe" stroke="#1d4ed8"/>
          <text x="155" y="44">LC ← 0</text>
          <line x1="155" y1="52" x2="155" y2="66" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrP)"/>
          <rect x="85" y="68" width="140" height="24" rx="4" fill="#f8fafc" stroke="#0f172a"/>
          <text x="155" y="84">Scan next line of code</text>
          <line x1="155" y1="92" x2="155" y2="106" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrP)"/>
          <rect x="45" y="108" width="220" height="30" rx="4" fill="#fef3c7" stroke="#d97706"/>
          <text x="155" y="122">Has Label? → Save (Symbol, LC)</text>
          <text x="155" y="134" font-size="9.5">in Address-Symbol Table</text>
          <line x1="155" y1="138" x2="155" y2="152" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrP)"/>
          <rect x="55" y="154" width="200" height="28" rx="4" fill="#ccfbf1" stroke="#0d9488"/>
          <text x="155" y="172">ORG? Set LC | END? Go Pass 2</text>
          <line x1="155" y1="182" x2="155" y2="196" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrP)"/>
          <rect x="95" y="198" width="120" height="22" rx="4" fill="#d1fae5" stroke="#047857"/>
          <text x="155" y="213">Else: LC ← LC + 1</text>

          <!-- Arrow between passes -->
          <text x="315" y="118" font-size="22" fill="#0d9488">⟹</text>

          <!-- Pass 2 -->
          <text x="485" y="18" font-size="13" fill="#6d28d9">Second Pass (Binary Translation)</text>
          <rect x="435" y="28" width="100" height="24" rx="10" fill="#ede9fe" stroke="#6d28d9"/>
          <text x="485" y="44">LC ← 0</text>
          <line x1="485" y1="52" x2="485" y2="66" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrP)"/>
          <rect x="370" y="68" width="230" height="30" rx="4" fill="#fef3c7" stroke="#d97706"/>
          <text x="485" y="82">Pseudo? (ORG→Set LC, END→Done,</text>
          <text x="485" y="94" font-size="9.5">DEC/HEX→Convert to binary)</text>
          <line x1="485" y1="98" x2="485" y2="112" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrP)"/>
          <rect x="365" y="114" width="240" height="32" rx="4" fill="#dbeafe" stroke="#1d4ed8"/>
          <text x="485" y="128">MRI? Opcode(12–14) + Symbol(0–11)</text>
          <text x="485" y="141" font-size="9.5">+ I-bit(15): 1 if indirect, else 0</text>
          <line x1="485" y1="146" x2="485" y2="160" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrP)"/>
          <rect x="370" y="162" width="230" height="28" rx="4" fill="#ccfbf1" stroke="#0d9488"/>
          <text x="485" y="180">Non-MRI? Lookup hex (else Error!)</text>
          <line x1="485" y1="190" x2="485" y2="200" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arrP)"/>
          <rect x="415" y="201" width="140" height="22" rx="4" fill="#d1fae5" stroke="#047857"/>
          <text x="485" y="216">Store @ LC; LC ← LC + 1</text>
        </g>
      </svg>
      <div class="diagram-caption">Two-Pass Assembler Overview Flowcharts (Slides 105 &amp; 107)</div>
    </div>`
};
