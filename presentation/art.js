// Custom editorial SVG product compositions for the BARTR Guided Trade Experience
// Transparent canvas so illustrations adapt seamlessly to any container aspect ratio.

window.BARTR_TRADE_ART = {
  pixel6a(view = "front") {
    if (view === "back") {
      return `<svg viewBox="0 0 420 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="210" cy="282" rx="88" ry="12" fill="rgba(32,35,31,0.12)"/>
        <rect x="142" y="28" width="136" height="248" rx="22" fill="#2A322E" stroke="#174B3A" stroke-width="2.5"/>
        <path d="M142 96 L278 96 L278 254 Q278 276 256 276 L164 276 Q142 276 142 254 Z" fill="#3B4540"/>
        <rect x="142" y="72" width="136" height="34" fill="#181A18"/>
        <circle cx="176" cy="89" r="9" fill="#0B0C0B" stroke="#4D544F" stroke-width="2"/>
        <circle cx="202" cy="89" r="9" fill="#0B0C0B" stroke="#4D544F" stroke-width="2"/>
        <circle cx="246" cy="89" r="5" fill="#F5E6C4"/>
        <text x="210" y="192" text-anchor="middle" fill="rgba(245,241,232,0.45)" font-family="sans-serif" font-size="18" font-weight="700">G</text>
      </svg>`;
    }
    if (view === "battery") {
      return `<svg viewBox="0 0 420 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <rect x="142" y="28" width="136" height="248" rx="22" fill="#1B1E1B" stroke="#20231F" stroke-width="2.5"/>
        <rect x="150" y="36" width="120" height="232" rx="16" fill="#174B3A"/>
        <rect x="174" y="108" width="72" height="96" rx="8" fill="none" stroke="#78D69A" stroke-width="3"/>
        <rect x="196" y="98" width="28" height="10" rx="2" fill="#78D69A"/>
        <rect x="182" y="128" width="56" height="68" rx="4" fill="#78D69A"/>
        <text x="210" y="234" text-anchor="middle" fill="#F5F1E8" font-family="monospace" font-size="14" font-weight="700">89% HEALTH</text>
      </svg>`;
    }
    return `<svg viewBox="0 0 420 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="pxScreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#174B3A"/>
          <stop offset="65%" stop-color="#20231F"/>
          <stop offset="100%" stop-color="#572B75"/>
        </linearGradient>
      </defs>
      <ellipse cx="210" cy="282" rx="95" ry="12" fill="rgba(32,35,31,0.14)"/>
      <rect x="208" y="38" width="114" height="232" rx="20" fill="#3B4540" stroke="#20231F" stroke-width="2"/>
      <rect x="208" y="74" width="114" height="28" fill="#181A18"/>
      <circle cx="294" cy="88" r="7" fill="#0B0C0B" stroke="#5E6660" stroke-width="1.5"/>
      <rect x="108" y="28" width="126" height="250" rx="20" fill="#181A18" stroke="#3B403C" stroke-width="2.2"/>
      <rect x="115" y="36" width="112" height="234" rx="14" fill="url(#pxScreen)"/>
      <circle cx="171" cy="46" r="4" fill="#0B0C0B"/>
      <path d="M115 168 Q171 124 227 174 L227 270 L115 270 Z" fill="rgba(120,214,154,0.18)"/>
      <text x="171" y="104" text-anchor="middle" fill="#F5F1E8" font-family="sans-serif" font-size="24" font-weight="700">09:41</text>
      <rect x="141" y="118" width="60" height="18" rx="9" fill="rgba(255,255,255,0.14)"/>
      <text x="171" y="131" text-anchor="middle" fill="#78D69A" font-family="monospace" font-size="9.5" font-weight="700">128 GB</text>
    </svg>`;
  },

  sony51() {
    return `<svg viewBox="0 0 440 320" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="220" cy="272" rx="165" ry="13" fill="rgba(32,35,31,0.13)"/>
      <rect x="44" y="92" width="44" height="168" rx="4" fill="#20231F" stroke="#572B75" stroke-width="2"/>
      <circle cx="66" cy="126" r="11" fill="#323632" stroke="#B9A1E8" stroke-width="1.5"/>
      <circle cx="66" cy="164" r="13" fill="#141614" stroke="#4D524D" stroke-width="1.5"/>
      <circle cx="66" cy="204" r="13" fill="#141614" stroke="#4D524D" stroke-width="1.5"/>

      <rect x="352" y="92" width="44" height="168" rx="4" fill="#20231F" stroke="#572B75" stroke-width="2"/>
      <circle cx="374" cy="126" r="11" fill="#323632" stroke="#B9A1E8" stroke-width="1.5"/>
      <circle cx="374" cy="164" r="13" fill="#141614" stroke="#4D524D" stroke-width="1.5"/>
      <circle cx="374" cy="204" r="13" fill="#141614" stroke="#4D524D" stroke-width="1.5"/>

      <rect x="110" y="128" width="132" height="134" rx="6" fill="#1A1C1A" stroke="#3A3E3A" stroke-width="2.5"/>
      <circle cx="176" cy="195" r="46" fill="#101210" stroke="#572B75" stroke-width="3"/>
      <circle cx="176" cy="195" r="22" fill="#2B2E2B"/>
      <rect x="128" y="138" width="38" height="7" rx="2" fill="#78D69A"/>

      <rect x="252" y="198" width="88" height="64" rx="4" fill="#232623" stroke="#572B75" stroke-width="2"/>
      <rect x="262" y="210" width="52" height="16" rx="2" fill="#121412"/>
      <text x="288" y="221" text-anchor="middle" fill="#B9A1E8" font-family="monospace" font-size="8.5" font-weight="700">SONY 5.1</text>
      <circle cx="326" cy="218" r="8" fill="#141614" stroke="#77796F" stroke-width="1.5"/>

      <rect x="110" y="78" width="230" height="36" rx="4" fill="#20231F" stroke="#3A3E3A" stroke-width="2"/>
      <circle cx="145" cy="96" r="9" fill="#141614"/>
      <circle cx="225" cy="96" r="9" fill="#141614"/>
      <circle cx="305" cy="96" r="9" fill="#141614"/>
      <text x="225" y="99" text-anchor="middle" fill="#F5F1E8" font-family="monospace" font-size="8">5.1 SURROUND</text>
    </svg>`;
  },

  camera() {
    return `<svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="248" rx="115" ry="12" fill="rgba(32,35,31,0.12)"/>
      <rect x="92" y="90" width="216" height="142" rx="10" fill="#20231F"/>
      <rect x="92" y="90" width="216" height="36" rx="8" fill="#D4D2CA"/>
      <path d="M168 90 L178 66 L222 66 L232 90 Z" fill="#D4D2CA"/>
      <circle cx="200" cy="168" r="54" fill="#141614" stroke="#9CA3AF" stroke-width="5"/>
      <circle cx="200" cy="168" r="36" fill="#572B75" opacity="0.5"/>
      <circle cx="200" cy="168" r="20" fill="#174B3A"/>
    </svg>`;
  },

  table() {
    return `<svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="260" rx="125" ry="14" fill="rgba(32,35,31,0.10)"/>
      <polygon points="118,138 128,138 106,256 98,256" fill="#4D2D17"/>
      <polygon points="272,138 282,138 302,256 294,256" fill="#4D2D17"/>
      <rect x="114" y="132" width="172" height="28" rx="2" fill="#59351C"/>
      <ellipse cx="200" cy="130" rx="116" ry="14" fill="#7B4D2B" stroke="#4D2D17" stroke-width="1.5"/>
      <path d="M168 126 C164 102, 174 88, 178 78 L194 78 C198 88, 208 102, 204 126 Z" fill="#F5F1E8" stroke="#C5BEB2" stroke-width="1.2"/>
    </svg>`;
  },

  keyboard() {
    return `<svg viewBox="0 0 400 300" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="200" cy="226" rx="145" ry="12" fill="rgba(32,35,31,0.10)"/>
      <rect x="52" y="96" width="296" height="120" rx="10" fill="#20231F" stroke="#572B75" stroke-width="2"/>
      <rect x="64" y="108" width="272" height="96" rx="4" fill="#141614"/>
      <rect x="74" y="116" width="28" height="20" rx="2" fill="#78D69A"/>
      <rect x="108" y="116" width="218" height="20" rx="2" fill="#F5F1E8"/>
      <rect x="74" y="144" width="252" height="20" rx="2" fill="#E4DFD4"/>
      <rect x="134" y="172" width="132" height="20" rx="2" fill="#B9A1E8"/>
    </svg>`;
  }
};
