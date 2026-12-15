// Small drawings for the service cards. Colours come from the brand tokens through the a-* classes in sections.css.
const wrap = (inner) => `<svg class="svc-svg" viewBox="0 0 220 150" aria-hidden="true" focusable="false">${inner}</svg>`;

export const SERVICE_ART = {
  // A logo being drawn: the K mark draws itself, colour swatches and a font sample pop in.
  brand: wrap(`
    <circle class="a-cream" cx="78" cy="72" r="50"/>
    <circle class="a-line a-dash" cx="78" cy="72" r="50"/>
    <path class="a-line a-draw a-thick" pathLength="1" d="M62 46v52M62 74l26-28M70 66l20 32"/>
    <g class="a-pen"><path class="a-wine" d="M118 22l10 10-30 30-13 3 3-13z"/><path class="a-cream" d="M93 55l-3 7 7-3z"/></g>
    <circle class="a-wine a-pop" style="--d:0s" cx="150" cy="112" r="11"/>
    <circle class="a-soft a-pop" style="--d:.15s" cx="176" cy="112" r="11"/>
    <circle class="a-deep a-pop" style="--d:.3s" cx="202" cy="112" r="11"/>
    <text class="a-font" x="150" y="82">Aa</text>`),

  // A phone with a grid of posts and a heart floating up.
  social: wrap(`
    <rect class="a-wine" x="70" y="8" width="80" height="136" rx="14"/>
    <rect class="a-cream" x="76" y="20" width="68" height="112" rx="6"/>
    <circle class="a-soft" cx="88" cy="32" r="6"/><rect class="a-deep" x="98" y="29" width="34" height="6" rx="3"/>
    <rect class="a-wine a-pop" style="--d:0s" x="80" y="44" width="19" height="19" rx="3"/>
    <rect class="a-deep a-pop" style="--d:.1s" x="101" y="44" width="19" height="19" rx="3"/>
    <rect class="a-soft a-pop" style="--d:.2s" x="122" y="44" width="19" height="19" rx="3"/>
    <rect class="a-deep a-pop" style="--d:.3s" x="80" y="65" width="19" height="19" rx="3"/>
    <rect class="a-soft a-pop" style="--d:.4s" x="101" y="65" width="19" height="19" rx="3"/>
    <rect class="a-wine a-pop" style="--d:.5s" x="122" y="65" width="19" height="19" rx="3"/>
    <rect class="a-soft a-pop" style="--d:.6s" x="80" y="86" width="19" height="19" rx="3"/>
    <rect class="a-wine a-pop" style="--d:.7s" x="101" y="86" width="19" height="19" rx="3"/>
    <rect class="a-deep a-pop" style="--d:.8s" x="122" y="86" width="19" height="19" rx="3"/>
    <g class="a-heart"><circle class="a-wine" cx="178" cy="62" r="16"/><path class="a-cream" d="M178 71l-8-8a4.5 4.5 0 0 1 8-5 4.5 4.5 0 0 1 8 5z"/></g>
    <g class="a-bubble"><rect class="a-deep" x="22" y="92" width="40" height="22" rx="11"/><circle class="a-wine" cx="34" cy="103" r="3"/><circle class="a-wine" cx="42" cy="103" r="3"/><circle class="a-wine" cx="50" cy="103" r="3"/></g>`),

  // A website on a laptop screen and a phone, with a cursor clicking the button.
  web: wrap(`
    <rect class="a-wine" x="14" y="14" width="150" height="104" rx="10"/>
    <rect class="a-cream" x="20" y="30" width="138" height="82" rx="4"/>
    <circle class="a-cream" cx="26" cy="22" r="3"/><circle class="a-soft" cx="36" cy="22" r="3"/><circle class="a-deep" cx="46" cy="22" r="3"/>
    <rect class="a-deep a-pop" style="--d:0s" x="28" y="38" width="64" height="40" rx="4"/>
    <rect class="a-wine a-pop" style="--d:.1s" x="100" y="40" width="48" height="7" rx="3.5"/>
    <rect class="a-deep a-pop" style="--d:.2s" x="100" y="52" width="40" height="5" rx="2.5"/>
    <rect class="a-deep a-pop" style="--d:.3s" x="100" y="61" width="44" height="5" rx="2.5"/>
    <rect class="a-wine a-btn" x="100" y="86" width="34" height="14" rx="7"/>
    <rect class="a-deep" x="28" y="86" width="60" height="5" rx="2.5"/><rect class="a-deep" x="28" y="95" width="44" height="5" rx="2.5"/>
    <rect class="a-ink" x="0" y="118" width="178" height="8" rx="4"/>
    <rect class="a-wine" x="166" y="52" width="46" height="88" rx="9"/>
    <rect class="a-cream" x="170" y="62" width="38" height="68" rx="3"/>
    <rect class="a-deep" x="174" y="66" width="30" height="22" rx="3"/>
    <rect class="a-wine" x="174" y="92" width="24" height="5" rx="2.5"/><rect class="a-deep" x="174" y="101" width="30" height="4" rx="2"/>
    <rect class="a-wine" x="174" y="114" width="18" height="8" rx="4"/>
    <path class="a-ink a-cursor" d="M120 96l0 22 6-6 5 10 5-2-5-10 8 0z"/>`),

  // A menu card, a gift box with the arch mark, and a business card.
  print: wrap(`
    <rect class="a-deep" x="22" y="24" width="64" height="104" rx="5" transform="rotate(-6 54 76)"/>
    <g transform="rotate(-6 54 76)">
      <rect class="a-cream" x="18" y="20" width="64" height="104" rx="5"/>
      <rect class="a-wine" x="32" y="32" width="36" height="6" rx="3"/>
      <rect class="a-deep a-pop" style="--d:0s" x="28" y="48" width="44" height="4" rx="2"/>
      <rect class="a-deep a-pop" style="--d:.1s" x="28" y="58" width="36" height="4" rx="2"/>
      <rect class="a-deep a-pop" style="--d:.2s" x="28" y="68" width="44" height="4" rx="2"/>
      <rect class="a-deep a-pop" style="--d:.3s" x="28" y="78" width="30" height="4" rx="2"/>
      <rect class="a-deep a-pop" style="--d:.4s" x="28" y="88" width="40" height="4" rx="2"/>
      <rect class="a-soft" x="28" y="104" width="20" height="6" rx="3"/>
    </g>
    <g class="a-box">
      <path class="a-soft" d="M100 62l46-16 46 16-46 16z"/>
      <path class="a-wine" d="M100 62v52l46 18V78z"/>
      <path class="a-wine-ink" d="M192 62v52l-46 18V78z"/>
      <path class="a-line-cream" d="M113 110v-18a10 10 0 0 1 20 7v18"/>
    </g>
    <g class="a-card" transform="rotate(8 170 128)"><rect class="a-cream a-outline" x="138" y="110" width="64" height="36" rx="4"/><rect class="a-wine" x="146" y="120" width="26" height="5" rx="2.5"/><rect class="a-deep" x="146" y="130" width="40" height="4" rx="2"/></g>`),
};
