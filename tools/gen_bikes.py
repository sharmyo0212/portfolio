import math,pathlib
src=pathlib.Path(__file__).resolve().parent.parent/'src'
# ---------- side view: illustrative Royal Enfield Himalayan (traced from the user's reference photo, mirrored to ride right) ----------
sp=[]
for i in range(36):
    a=math.radians(i*10); off=math.radians(16 if i%2 else -16)
    x1,y1=8*math.cos(a+off),8*math.sin(a+off); x2,y2=50*math.cos(a),50*math.sin(a)
    sp.append(f'M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}')
spokes=''.join(sp)
knobs=''.join(f'<rect x="-3.2" y="-71" width="6.4" height="7" rx="1.4" transform="rotate({i*10+ (5 if i%2 else 0)})"/>' for i in range(36))
M='matrix(-1.38 0 0 1.38 649.9 13.6)'
side=f'''<svg class="bike-side" viewBox="0 0 640 360" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="bsTank" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f1ea"/><stop offset=".45" stop-color="#bdb8af"/><stop offset="1" stop-color="#7d786f"/></linearGradient>
    <linearGradient id="bsTankLo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d6963"/><stop offset="1" stop-color="#34312d"/></linearGradient>
    <linearGradient id="bsPanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6e2da"/><stop offset="1" stop-color="#a29d94"/></linearGradient>
    <linearGradient id="bsSeat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a4a3a"/><stop offset=".35" stop-color="#46302a"/><stop offset="1" stop-color="#2a1c17"/></linearGradient>
    <linearGradient id="bsBlk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3632"/><stop offset="1" stop-color="#0f0e0c"/></linearGradient>
    <linearGradient id="bsMetal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2efe8"/><stop offset=".5" stop-color="#a7a29a"/><stop offset="1" stop-color="#55514b"/></linearGradient>
    <linearGradient id="bsGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d892"/><stop offset=".55" stop-color="#d4a452"/><stop offset="1" stop-color="#9a6a24"/></linearGradient>
    <linearGradient id="bsGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#55606a" stop-opacity=".85"/><stop offset="1" stop-color="#14181c" stop-opacity=".92"/></linearGradient>
    <radialGradient id="bsLamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fffaf0"/><stop offset=".35" stop-color="#ffe9bf" stop-opacity=".85"/><stop offset="1" stop-color="#ffe0a8" stop-opacity="0"/></radialGradient>
    <g id="bsWheel">
      <circle r="70" fill="#121110"/>
      <g fill="#1d1b19" style="opacity:calc(1 - var(--spin,0) * .85)">{knobs}</g>
      <circle r="67" fill="none" stroke="#1f1d1a" stroke-width="7" style="opacity:var(--spin,0)"/>
      <circle r="63" fill="none" stroke="#24211e" stroke-width="2"/>
      <circle r="55" fill="none" stroke="#0b0a09" stroke-width="6"/>
      <circle r="52.6" fill="none" stroke="#3b3733" stroke-width="1.2"/>
      <path d="{spokes}" stroke="#d9d4ca" stroke-width="1.1" fill="none" style="opacity:calc(.92 - var(--spin,0) * .72)"/>
      <circle r="31" fill="none" stroke="#d9d4ca" stroke-width="40" style="opacity:calc(var(--spin,0) * .16)"/>
      <circle r="44" fill="none" stroke="#efeae0" stroke-width="1" style="opacity:calc(var(--spin,0) * .25)"/>
      <circle r="11" fill="url(#bsMetal)"/><circle r="4" fill="#1a1816"/>
    </g>
  </defs>
  <g id="bikeArt">
  <ellipse class="bs-shadow" cx="324" cy="334" rx="262" ry="10" fill="rgba(0,0,0,.6)"/>
  <!-- rear wheel (17in) -->
  <g transform="translate(160 262)"><g style="transform:rotate(var(--wheel,0deg))"><use href="#bsWheel"/></g></g>
  <!-- front wheel (21in) with disc -->
  <g transform="translate(488 256) scale(1.1)"><g style="transform:rotate(var(--wheel,0deg))"><use href="#bsWheel"/>
    <circle r="27" fill="none" stroke="#c9c4bb" stroke-width="7" stroke-dasharray="3 2.2"/><circle r="27" fill="none" stroke="#8f8a82" stroke-width="1"/>
  </g></g>
  <g transform="{M}" stroke-linejoin="round" stroke-linecap="round">
    <!-- rear mudguard, number-plate hanger & indicator -->
    <path d="M318 100Q370 98 400 112L404 117Q372 108 322 112Z" fill="url(#bsPanel)" stroke="#57534d" stroke-width=".6"/>
    <path d="M398 114 410 138" stroke="#141210" stroke-width="3.4"/>
    <path d="M402 113h9" stroke="#141210" stroke-width="2.2"/><rect x="408" y="111" width="5" height="3.4" rx="1.4" fill="#f0792b"/>
    <!-- swingarm, chain guard -->
    <path d="M285 156 356 176 354 186 283 168Z" fill="url(#bsBlk)" stroke="#45413c" stroke-width=".6"/>
    <path d="M300 172 352 186" stroke="#2a2724" stroke-width="2.2"/>
    <circle cx="355" cy="180" r="5.5" fill="#2a2724" stroke="#8d887f" stroke-width="1"/>
    <!-- rear sub-frame & shock -->
    <path d="M296 104 338 96M300 128 336 100M292 140 306 106" stroke="#181614" stroke-width="3.6" fill="none"/>
    <path d="M300 146 314 110" stroke="#d4a452" stroke-width="3.2"/>
    <path d="M300 146 314 110" stroke="#1a1816" stroke-width="3.2" stroke-dasharray="1.4 2.2"/>
    <!-- side panel with tank badge text added outside the flip -->
    <path d="M258 110H306L301 134 262 140Z" fill="url(#bsPanel)" stroke="#5b5750" stroke-width=".7"/>
    <!-- frame: spine, down tube, cradle -->
    <path d="M172 66 200 84 262 98M178 82 186 124 192 186 262 192 284 158 262 112" stroke="#181614" stroke-width="6" fill="none"/>
    <!-- engine: air-cooled single, finned barrel -->
    <path d="M190 116 232 112 238 150 196 154Z" fill="#1c1a18"/>
    <path d="M192 120h40M192 125h41M193 130h41M193 135h42M194 140h42M194 145h42" stroke="#9f9a91" stroke-width="1.6"/>
    <path d="M196 152 258 150 262 186 252 196 202 196 194 180Z" fill="url(#bsBlk)" stroke="#45413c" stroke-width=".7"/>
    <circle cx="225" cy="166" r="14.5" fill="#2b2826" stroke="#77726a" stroke-width="1.4"/>
    <circle cx="225" cy="166" r="6" fill="none" stroke="#d4a452" stroke-width="1.3"/>
    <path d="M238 172 256 170 258 186 240 188Z" fill="#232120"/>
    <path d="M200 192 250 194 246 199 204 198Z" fill="url(#bsMetal)"/>
    <path d="M262 186h14" stroke="#b9b4ab" stroke-width="3"/>
    <!-- exhaust header sweeping under the engine -->
    <path d="M196 118Q184 150 196 196Q230 204 286 200" stroke="#33302c" stroke-width="4.4" fill="none"/>
    <!-- seat: rider low, pillion stepped -->
    <path d="M250 96Q258 92 300 96Q318 94 328 84Q352 78 380 80L380 88Q360 92 334 98Q320 108 296 110L262 112Q250 108 250 96Z" fill="url(#bsSeat)" stroke="#20150f" stroke-width=".8"/>
    <path d="M258 96Q290 94 304 98M332 86Q356 81 378 82" stroke="#8a6550" stroke-width=".9" fill="none" opacity=".8"/>
    <!-- luggage rack & tail lamp -->
    <path d="M364 78H394L393 81H366ZM372 81 370 90M388 81 386 92" fill="#141210" stroke="#141210" stroke-width="1.6"/>
    <path class="tail" d="M372 86h8l-1 6h-7z" fill="#e0281e"/>
    <circle cx="376" cy="89" r="9" fill="#ff3b2f" style="opacity:calc(var(--brake,0) * .55)"/>
    <!-- fuel tank: silver with dark lower shroud -->
    <path d="M198 74Q206 66 228 68Q248 70 256 92L248 104Q230 108 208 104Q196 96 198 74Z" fill="url(#bsTank)" stroke="#6a665f" stroke-width=".8"/>
    <path d="M206 72Q228 68 246 78" stroke="#fff" stroke-width="1.6" fill="none" opacity=".55"/>
    <path d="M204 96Q226 102 252 96" stroke="url(#bsGold)" stroke-width="1.4" fill="none"/>
    <path d="M180 84Q190 76 204 80L206 106Q194 112 184 110Z" fill="url(#bsTankLo)"/>
    <!-- tank guard frames -->
    <path d="M176 76Q170 100 186 114L206 112M196 74 204 106" stroke="#141210" stroke-width="3" fill="none"/>
    <!-- front fork -->
    <path d="M168 68 124 170" stroke="#141210" stroke-width="10.5"/><path d="M161 84 150 110" stroke="#2c2926" stroke-width="12" stroke-dasharray="1.6 1.4"/>
    <path d="M150 112 124 170" stroke="url(#bsMetal)" stroke-width="2.4" opacity=".55" transform="translate(2 0)"/>
    <path d="M131 156 126 166" stroke="#f0792b" stroke-width="3.2"/>
    <!-- high front fender (beak) -->
    <path d="M104 98Q124 88 160 88L164 94Q140 96 120 100Z" fill="url(#bsPanel)" stroke="#57534d" stroke-width=".6"/>
    <!-- front rack, headlamp & indicator -->
    <path d="M150 56 172 54 176 92 156 96" stroke="#141210" stroke-width="2.4" fill="none"/>
    <circle cx="151" cy="70" r="11.5" fill="#141210"/>
    <circle cx="149" cy="70" r="8" fill="#2c2a27"/>
    <ellipse cx="141" cy="70" rx="2.4" ry="7.6" fill="#fff4dc" style="opacity:calc(.35 + var(--lamp,0) * .65)"/>
    <rect x="156" y="68" width="6" height="4" rx="1.6" fill="#f0792b"/>
    <!-- tall windscreen -->
    <path d="M136 82 136 52Q140 30 158 12L160 14Q154 36 156 62L162 78Z" fill="url(#bsGlass)" stroke="#0e0d0c" stroke-width="1.2"/>
    <path d="M141 70 142 50Q145 36 153 24" stroke="#cfd6dc" stroke-width="1" fill="none" opacity=".45"/>
    <!-- bars, lever, mirror -->
    <path d="M176 48 200 42" stroke="#141210" stroke-width="4"/>
    <path d="M178 46 170 62" stroke="#141210" stroke-width="3"/>
    <path d="M184 48 188 22" stroke="#141210" stroke-width="1.8"/>
    <rect x="185" y="6" width="5" height="18" rx="2.4" fill="#141210"/>
  </g>
  <circle style="opacity:var(--lamp,0)" cx="462" cy="110" r="46" fill="url(#bsLamp)"/>
  <text x="256" y="187" text-anchor="middle" fill="#2a2724" font-family="Segoe UI,Arial,sans-serif" font-size="7.4" font-weight="800" letter-spacing=".9">HIMALAYAN</text>
  <text x="338" y="134" text-anchor="middle" fill="#2a2724" font-family="Segoe UI,Arial,sans-serif" font-size="6" font-weight="700" letter-spacing="1" opacity=".75">ROYAL ENFIELD</text>
  </g>
</svg>
'''
(src/'bike_side.svg').write_text(side)


rear='''<svg class="bike-rear" viewBox="0 0 300 380" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="brgm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4036"/><stop offset="1" stop-color="#110f0c"/></linearGradient>
    <linearGradient id="brgj" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2822"/><stop offset="1" stop-color="#0e0c0a"/></linearGradient>
    <linearGradient id="brgg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d892"/><stop offset="1" stop-color="#a8762c"/></linearGradient>
    <radialGradient id="brgh" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#4a4036"/><stop offset=".6" stop-color="#1b1714"/><stop offset="1" stop-color="#0a0908"/></radialGradient>
    <radialGradient id="brgt" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff3b2f" stop-opacity=".9"/><stop offset="1" stop-color="#ff3b2f" stop-opacity="0"/></radialGradient>
  </defs>
  <ellipse cx="150" cy="368" rx="104" ry="10" fill="rgba(0,0,0,.65)"/>
  <ellipse class="tail-glow" cx="150" cy="226" rx="112" ry="56" fill="url(#brgt)" opacity=".35"/>
  <!-- knobby rear tyre -->
  <rect x="127" y="258" width="46" height="110" rx="21" fill="#0a0908"/>
  <path d="M131 276h14M155 276h14M136 290h28M131 304h14M155 304h14M136 318h28M131 332h14M155 332h14M136 346h28" stroke="#221e19" stroke-width="6"/>
  <!-- hugger & plate -->
  <path d="M118 258q32-26 64 0l-6 14q-26-18-52 0z" fill="#16130f"/>
  <path d="M146 232v32M154 232v32" stroke="#16130f" stroke-width="4"/>
  <rect x="128" y="262" width="44" height="22" rx="3" fill="#e9dfcc" opacity=".85"/>
  <rect x="136" y="271" width="28" height="3" rx="1.5" fill="#6b5e4c"/>
  <!-- upswept silencer, right side -->
  <path d="M212 270 236 196" stroke="#1d1915" stroke-width="26" stroke-linecap="round"/>
  <path d="M206 262 228 198" stroke="#7d7366" stroke-width="3" opacity=".55" stroke-linecap="round"/>
  <ellipse cx="236" cy="194" rx="13" ry="9" fill="#2b2620" stroke="url(#brgg)" stroke-width="2.2"/>
  <ellipse cx="236" cy="194" rx="6" ry="4" fill="#0a0908"/>
  <!-- tail unit: integrated stop/indicator lamps -->
  <path d="M94 196h112l-14 44q-42 16-84 0z" fill="url(#brgm)" stroke="#5a4d3e"/>
  <path class="tail" d="M104 214h22l-3 10h-17zM174 214h22l-2 10h-17zM130 218h40v5h-40z" fill="#ff2a1f"/>
  <rect x="84" y="210" width="14" height="7" rx="3" fill="#f0792b"/>
  <rect x="202" y="210" width="14" height="7" rx="3" fill="#f0792b"/>
  <!-- luggage rack -->
  <path d="M92 192h116M98 192l8-20h88l8 20" stroke="#2c261f" stroke-width="5" fill="none" stroke-linejoin="round"/>
  <path d="M92 192h116" stroke="url(#brgg)" stroke-width="1.6" opacity=".7"/>
  <path d="M74 170q-10-22 6-40l14 4q-8 18 0 36zM226 170q10-22-6-40l-14 4q8 18 0 36z" fill="#c9c4bb" stroke="#77726a"/>
  <path d="M88 186h124l-6 12H94z" fill="#46302a"/>
  <!-- tank protection frames (beside the knees) -->
  <path d="M70 176q-14-26 8-44M230 176q14-26-8-44" stroke="#2c261f" stroke-width="6" fill="none" stroke-linecap="round"/>
  <!-- mirrors & bars with hand guards -->
  <path d="M46 132 34 100M254 132l12-32" stroke="#2a241d" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="32" cy="94" rx="16" ry="11" fill="#1d1915" stroke="#6b5e4c"/>
  <ellipse cx="268" cy="94" rx="16" ry="11" fill="#1d1915" stroke="#6b5e4c"/>
  <path d="M94 104 44 146M206 104l50 42" stroke="#16130f" stroke-width="22" stroke-linecap="round"/>
  <path d="M20 132q10-16 34-8l2 22q-20-4-34 4z" fill="#1a1715" stroke="#4a4540"/>
  <path d="M280 132q-10-16-34-8l-2 22q20-4 34 4z" fill="#1a1715" stroke="#4a4540"/>
  <!-- rider -->
  <path d="M92 186h116l12-90q-70-32-140 0z" fill="url(#brgj)"/>
  <path d="M100 118q50 14 100 0" stroke="#3a332a" stroke-width="2" fill="none"/>
  <path d="M146 94h8v90h-8z" fill="url(#brgg)" opacity=".95"/>
  <path d="M84 150q10-30 8-56M216 150q-10-30-8-56" stroke="#2a241d" stroke-width="1.5" fill="none"/>
  <rect x="134" y="64" width="32" height="20" rx="7" fill="#0e0c0a"/>
  <ellipse cx="150" cy="42" rx="38" ry="41" fill="url(#brgh)"/>
  <path d="M108 20q42-30 84 0l-6 10q-36-22-72 0z" fill="#1d1915" stroke="#6b5e4c" stroke-width="1"/>
  <path d="M120 34q30-18 60 0" stroke="url(#brgg)" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M126 70q24 10 48 0" stroke="#5a4d3e" stroke-width="3" fill="none"/>
</svg>
'''
(src/'bike_rear.svg').write_text(rear)
print('ok')
