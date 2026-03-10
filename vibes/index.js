const VIBES = [
  {
    id: 'dh',
    author: 'DH',
    title: '8-bit wine & fried',
    render(el) {
      const sceneId = 'dh-vibe-winebar';
      el.innerHTML = `
        <style>
          #${sceneId} {
            position: relative;
            width: 100%;
            height: 100%;
            overflow: hidden;
            background:
              radial-gradient(circle at 50% 18%, rgba(255, 214, 170, 0.18), transparent 24%),
              linear-gradient(180deg, #241122 0%, #1a1321 42%, #120d17 100%);
            font-family: "Courier New", monospace;
          }

          #${sceneId}::before {
            content: '';
            position: absolute;
            inset: 0;
            background:
              repeating-linear-gradient(
                180deg,
                rgba(255, 255, 255, 0.03) 0 2px,
                rgba(0, 0, 0, 0.06) 2px 4px
              );
            pointer-events: none;
            mix-blend-mode: screen;
          }

          #${sceneId} .marquee {
            position: absolute;
            top: 10px;
            left: 50%;
            transform: translateX(-50%);
            color: #ffd76b;
            font-size: 11px;
            letter-spacing: 2px;
            text-transform: uppercase;
            text-shadow:
              0 0 4px rgba(255, 215, 107, 0.8),
              2px 2px 0 rgba(111, 38, 66, 0.9);
            animation: ${sceneId}-flicker 4.2s steps(1) infinite;
            z-index: 2;
          }

          #${sceneId} .hud {
            position: absolute;
            left: 10px;
            bottom: 8px;
            color: #f7d9c8;
            font-size: 9px;
            line-height: 1.25;
            letter-spacing: 1px;
            text-transform: uppercase;
            opacity: 0.9;
            z-index: 2;
          }

          #${sceneId} svg {
            width: 100%;
            height: 100%;
            display: block;
            image-rendering: pixelated;
            shape-rendering: crispEdges;
          }

          #${sceneId} .wolf {
            animation: ${sceneId}-wolf 2.8s steps(2) infinite;
          }

          #${sceneId} .fox {
            animation: ${sceneId}-fox 2.4s steps(2) infinite;
          }

          #${sceneId} .glass-left {
            animation: ${sceneId}-sip-left 3.6s steps(3) infinite;
            transform-origin: 115px 144px;
          }

          #${sceneId} .glass-right {
            animation: ${sceneId}-sip-right 3.1s steps(3) infinite;
            transform-origin: 196px 147px;
          }

          @keyframes ${sceneId}-flicker {
            0%, 92%, 100% { opacity: 1; }
            94% { opacity: 0.75; }
            96% { opacity: 1; }
            98% { opacity: 0.68; }
          }

          @keyframes ${sceneId}-wolf {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-1px); }
          }

          @keyframes ${sceneId}-fox {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(1px); }
          }

          @keyframes ${sceneId}-sip-left {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            35% { transform: translate(0, 0) rotate(0deg); }
            55% { transform: translate(8px, -7px) rotate(-12deg); }
            75% { transform: translate(0, 0) rotate(0deg); }
          }

          @keyframes ${sceneId}-sip-right {
            0%, 100% { transform: translate(0, 0) rotate(0deg); }
            30% { transform: translate(0, 0) rotate(0deg); }
            50% { transform: translate(-7px, -8px) rotate(10deg); }
            72% { transform: translate(0, 0) rotate(0deg); }
          }
        </style>

        <div id="${sceneId}">
          <div class="marquee">DIRTY BIRD 2075</div>
          <svg viewBox="0 0 300 220" aria-label="8-bit wine bar with a tall gray wolf and a blonde fox drinking wine and eating fried chicken sandwiches">
            <rect width="300" height="220" fill="#1a1020" />
            <rect x="0" y="28" width="300" height="80" fill="#2b1832" />
            <rect x="14" y="34" width="272" height="40" fill="#432036" />
            <rect x="18" y="38" width="264" height="32" fill="#23121f" />

            <rect x="24" y="44" width="12" height="20" fill="#4f3321" />
            <rect x="42" y="48" width="10" height="16" fill="#6d8e5a" />
            <rect x="58" y="42" width="8" height="22" fill="#7a4252" />
            <rect x="72" y="46" width="12" height="18" fill="#b0a16b" />
            <rect x="214" y="43" width="12" height="21" fill="#577e6d" />
            <rect x="232" y="48" width="9" height="16" fill="#8e5964" />
            <rect x="247" y="44" width="14" height="20" fill="#d5a15d" />
            <rect x="267" y="49" width="8" height="15" fill="#8a8ac0" />

            <rect x="46" y="81" width="208" height="6" fill="#ffcf64" />
            <rect x="52" y="84" width="196" height="4" fill="#7d344e" />
            <rect x="62" y="90" width="14" height="10" fill="#5a854e" />
            <rect x="86" y="90" width="10" height="10" fill="#9b6676" />
            <rect x="204" y="90" width="14" height="10" fill="#7b6bb0" />
            <rect x="224" y="90" width="10" height="10" fill="#c89e58" />

            <rect x="0" y="108" width="300" height="26" fill="#181019" />
            <rect x="0" y="134" width="300" height="18" fill="#322136" />

            <rect x="0" y="152" width="300" height="46" fill="#6e442d" />
            <rect x="0" y="152" width="300" height="5" fill="#9d6a48" />
            <rect x="0" y="198" width="300" height="22" fill="#2a1820" />

            <g class="glass-left">
              <rect x="109" y="138" width="8" height="2" fill="#d8f7ff" />
              <rect x="110" y="140" width="6" height="6" fill="#8d2d4f" />
              <rect x="112" y="146" width="2" height="6" fill="#d8f7ff" />
              <rect x="110" y="152" width="6" height="2" fill="#d8f7ff" />
            </g>

            <g class="glass-right">
              <rect x="192" y="141" width="8" height="2" fill="#d8f7ff" />
              <rect x="193" y="143" width="6" height="6" fill="#8d2d4f" />
              <rect x="195" y="149" width="2" height="6" fill="#d8f7ff" />
              <rect x="193" y="155" width="6" height="2" fill="#d8f7ff" />
            </g>

            <g>
              <rect x="126" y="145" width="24" height="5" fill="#c38d4f" />
              <rect x="129" y="142" width="18" height="4" fill="#f1d06e" />
              <rect x="129" y="150" width="18" height="4" fill="#f1d06e" />
              <rect x="132" y="146" width="12" height="4" fill="#a85b2d" />
              <rect x="131" y="144" width="14" height="2" fill="#d7894d" />
            </g>

            <g>
              <rect x="173" y="149" width="24" height="5" fill="#c38d4f" />
              <rect x="176" y="146" width="18" height="4" fill="#f1d06e" />
              <rect x="176" y="154" width="18" height="4" fill="#f1d06e" />
              <rect x="179" y="150" width="12" height="4" fill="#a85b2d" />
              <rect x="178" y="148" width="14" height="2" fill="#d7894d" />
            </g>

            <g class="wolf">
              <rect x="78" y="96" width="10" height="12" fill="#8e95a1" />
              <rect x="88" y="90" width="20" height="26" fill="#9aa1ac" />
              <rect x="92" y="84" width="12" height="6" fill="#9aa1ac" />
              <rect x="90" y="80" width="4" height="6" fill="#9aa1ac" />
              <rect x="102" y="80" width="4" height="6" fill="#9aa1ac" />
              <rect x="94" y="94" width="4" height="4" fill="#f4f0e9" />
              <rect x="100" y="94" width="4" height="4" fill="#f4f0e9" />
              <rect x="96" y="100" width="6" height="8" fill="#c8cdd4" />
              <rect x="92" y="110" width="16" height="24" fill="#737a87" />
              <rect x="88" y="116" width="4" height="18" fill="#858c98" />
              <rect x="108" y="116" width="4" height="18" fill="#858c98" />
              <rect x="90" y="134" width="8" height="18" fill="#6d7480" />
              <rect x="102" y="134" width="8" height="18" fill="#6d7480" />
              <rect x="86" y="120" width="4" height="8" fill="#8e95a1" />
              <rect x="110" y="121" width="4" height="8" fill="#8e95a1" />
              <rect x="114" y="116" width="6" height="22" fill="#7c838f" />
              <rect x="120" y="120" width="4" height="8" fill="#7c838f" />
              <rect x="98" y="106" width="2" height="2" fill="#241419" />
              <rect x="94" y="90" width="3" height="3" fill="#241419" />
              <rect x="101" y="90" width="3" height="3" fill="#241419" />
              <rect x="97" y="99" width="4" height="2" fill="#241419" />
            </g>

            <g class="fox">
              <rect x="205" y="101" width="10" height="12" fill="#f1b756" />
              <rect x="212" y="93" width="24" height="26" fill="#f0bf6e" />
              <rect x="216" y="86" width="16" height="8" fill="#ffe08c" />
              <rect x="214" y="82" width="6" height="6" fill="#ffe08c" />
              <rect x="228" y="82" width="6" height="6" fill="#ffe08c" />
              <rect x="214" y="88" width="20" height="5" fill="#eac46a" />
              <rect x="218" y="98" width="4" height="4" fill="#241419" />
              <rect x="226" y="98" width="4" height="4" fill="#241419" />
              <rect x="220" y="104" width="8" height="6" fill="#f6ebde" />
              <rect x="216" y="113" width="16" height="24" fill="#f7f1ea" />
              <rect x="212" y="118" width="4" height="18" fill="#e6ddd3" />
              <rect x="232" y="118" width="4" height="18" fill="#e6ddd3" />
              <rect x="214" y="137" width="8" height="15" fill="#406284" />
              <rect x="226" y="137" width="8" height="15" fill="#406284" />
              <rect x="210" y="121" width="4" height="9" fill="#f0bf6e" />
              <rect x="236" y="122" width="4" height="9" fill="#f0bf6e" />
              <rect x="238" y="118" width="10" height="10" fill="#f08844" />
              <rect x="248" y="122" width="4" height="4" fill="#f6ebde" />
              <rect x="220" y="106" width="6" height="2" fill="#9d5c31" />
            </g>

            <rect x="0" y="152" width="300" height="2" fill="#d8a47a" opacity="0.35" />
            <rect x="30" y="171" width="42" height="6" fill="#805033" opacity="0.6" />
            <rect x="118" y="171" width="58" height="6" fill="#805033" opacity="0.6" />
            <rect x="217" y="171" width="46" height="6" fill="#805033" opacity="0.6" />
          </svg>
          <div class="hud">wolf: gamay + fried chicken sando<br>fox: riesling + spicy fried</div>
        </div>
      `;
    }
  }
];
