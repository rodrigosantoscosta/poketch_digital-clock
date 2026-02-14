// Color changer: updates UI palette CSS variables when the slider changes.
(function () {
  const slider = document.getElementById('color-slider');
  const steps = 7; // number of palettes

  if (!slider) return;

  const palettes = [
    // 0: Green (default)
    {
      '--c-soft': '#70b070',
      '--c-dark': '#385030',
      '--c-light': '#80e080',
      '--c-mid': '#388868',
      '--c-soft2': '#60a880',
      '--c-shadow': '#1a1300',
      '--c-thumb': '#9fd69f',
      '--c-thumb-dark': '#0f2a0f',
    },
    // 1: Yellow
    {
      '--c-soft': '#a09048',
      '--c-dark': '#483d20',
      '--c-light': '#d0c060',
      '--c-mid': '#806830',
      '--c-soft2': '#c0b070',
      '--c-shadow': '#201a08',
      '--c-thumb': '#e0d080',
      '--c-thumb-dark': '#302810',
    },
    // 2: Orange
    {
      '--c-soft': '#c09068',
      '--c-dark': '#504028',
      '--c-light': '#d0a070',
      '--c-mid': '#885038',
      '--c-soft2': '#e0b090',
      '--c-shadow': '#2a1a08',
      '--c-thumb': '#e8c090',
      '--c-thumb-dark': '#3a2810',
    },
    // 3: Red
    {
      '--c-soft': '#d87070',
      '--c-dark': '#602020',
      '--c-light': '#f09090',
      '--c-mid': '#a84848',
      '--c-soft2': '#e0a0a0',
      '--c-shadow': '#200808',
      '--c-thumb': '#f0b0b0',
      '--c-thumb-dark': '#340808',
    },
    // 4: Purple
    {
      '--c-soft': '#a070b0',
      '--c-dark': '#483050',
      '--c-light': '#c090d0',
      '--c-mid': '#785080',
      '--c-soft2': '#b090c8',
      '--c-shadow': '#201018',
      '--c-thumb': '#d8b0e0',
      '--c-thumb-dark': '#341830',
    },
    // 5: Blue
    {
      '--c-soft': '#8888f8',
      '--c-dark': '#383868',
      '--c-light': '#a0a8ff',
      '--c-mid': '#4050b8',
      '--c-soft2': '#90a0f8',
      '--c-shadow': '#101820',
      '--c-thumb': '#b8b8ff',
      '--c-thumb-dark': '#202040',
    },
    // 6: Turquoise
    {
      '--c-soft': '#58b8c0',
      '--c-dark': '#105860',
      '--c-light': '#80d8e0',
      '--c-mid': '#208088',
      '--c-soft2': '#98d0d8',
      '--c-shadow': '#182018',
      '--c-thumb': '#b8e8ec',
      '--c-thumb-dark': '#0f3838',
    },
  ];

  // Original SVG content (inlined from assets/color_changer/color_changer_sprite.svg)
  const originalSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="152" height="36">
<path d="M0 0 C50.16 0 100.32 0 152 0 C152 11.88 152 23.76 152 36 C101.84 36 51.68 36 0 36 C0 24.12 0 12.24 0 0 Z " fill="#385030" transform="translate(0,0)"/>
<path d="M0 0 C36.3 0 72.6 0 110 0 C110 7.92 110 15.84 110 24 C73.7 24 37.4 24 0 24 C0 22.02 0 20.04 0 18 C0.66 18 1.32 18 2 18 C2 16.68 2 15.36 2 14 C5.96 14 9.92 14 14 14 C14 15.32 14 16.64 14 18 C15.32 18 16.64 18 18 18 C18 16.68 18 15.36 18 14 C21.96 14 25.92 14 30 14 C30 15.32 30 16.64 30 18 C31.32 18 32.64 18 34 18 C34 16.68 34 15.36 34 14 C37.96 14 41.92 14 46 14 C46 15.32 46 16.64 46 18 C47.32 18 48.64 18 50 18 C50 16.68 50 15.36 50 14 C53.96 14 57.92 14 62 14 C62 15.32 62 16.64 62 18 C63.32 18 64.64 18 66 18 C66 16.68 66 15.36 66 14 C69.96 14 73.92 14 78 14 C78 15.32 78 16.64 78 18 C79.32 18 80.64 18 82 18 C82 16.68 82 15.36 82 14 C85.96 14 89.92 14 94 14 C94 15.32 94 16.64 94 18 C95.32 18 96.64 18 98 18 C98 16.68 98 15.36 98 14 C99.98 14 101.96 14 104 14 C104 12.68 104 11.36 104 10 C102.02 10 100.04 10 98 10 C98 8.68 98 7.36 98 6 C96.68 6 95.36 6 94 6 C94 7.32 94 8.64 94 10 C90.04 10 86.08 10 82 10 C82 8.68 82 7.36 82 6 C80.68 6 79.36 6 78 6 C78 7.32 78 8.64 78 10 C74.04 10 70.08 10 66 10 C66 8.68 66 7.36 66 6 C64.68 6 63.36 6 62 6 C62 7.32 62 8.64 62 10 C58.04 10 54.08 10 50 10 C50 8.68 50 7.36 50 6 C48.68 6 47.36 6 46 6 C46 7.32 46 8.64 46 10 C42.04 10 38.08 10 34 10 C34 8.68 34 7.36 34 6 C32.68 6 31.36 6 30 6 C30 7.32 30 8.64 30 10 C26.04 10 22.08 10 18 10 C18 8.68 18 7.36 18 6 C16.68 6 15.36 6 14 6 C14 7.32 14 8.64 14 10 C10.04 10 6.08 10 2 10 C2 8.68 2 7.36 2 6 C1.34 6 0.68 6 0 6 C0 4.02 0 2.04 0 0 Z " fill="#70B070" transform="translate(36,6)"/>
<path d="M0 0 C0.66 0 1.32 0 2 0 C2 1.32 2 2.64 2 4 C5.96 4 9.92 4 14 4 C14 2.68 14 1.36 14 0 C15.32 0 16.64 0 18 0 C18 1.32 18 2.64 18 4 C21.96 4 25.92 4 30 4 C30 2.68 30 1.36 30 0 C31.32 0 32.64 0 34 0 C34 1.32 34 2.64 34 4 C37.96 4 41.92 4 46 4 C46 2.68 46 1.36 46 0 C47.32 0 48.64 0 50 0 C50 1.32 50 2.64 50 4 C53.96 4 57.92 4 62 4 C62 2.68 62 1.36 62 0 C63.32 0 64.64 0 66 0 C66 1.32 66 2.64 66 4 C69.96 4 73.92 4 78 4 C78 2.68 78 1.36 78 0 C79.32 0 80.64 0 82 0 C82 1.32 82 2.64 82 4 C85.96 4 89.92 4 94 4 C94 2.68 94 1.36 94 0 C95.32 0 96.64 0 98 0 C98 1.32 98 2.64 98 4 C99.98 4 101.96 4 104 4 C104 5.32 104 6.64 104 8 C102.02 8 100.04 8 98 8 C98 9.32 98 10.64 98 12 C96.68 12 95.36 12 94 12 C94 10.68 94 9.36 94 8 C90.04 8 86.08 8 82 8 C82 9.32 82 10.64 82 12 C80.68 12 79.36 12 78 12 C78 10.68 78 9.36 78 8 C74.04 8 70.08 8 66 8 C66 9.32 66 10.64 66 12 C64.68 12 63.36 12 62 12 C62 10.68 62 9.36 62 8 C58.04 8 54.08 8 50 8 C50 9.32 50 10.64 50 12 C48.68 12 47.36 12 46 12 C46 10.68 46 9.36 46 8 C42.04 8 38.08 8 34 8 C34 9.32 34 10.64 34 12 C32.68 12 31.36 12 30 12 C30 10.68 30 9.36 30 8 C26.04 8 22.08 8 18 8 C18 9.32 18 10.64 18 12 C16.68 12 15.36 12 14 12 C14 10.68 14 9.36 14 8 C10.04 8 6.08 8 2 8 C2 9.32 2 10.64 2 12 C1.34 12 0.68 12 0 12 C0 8.04 0 4.08 0 0 Z " fill="#385030" transform="translate(36,12)"/>
<path d="M0 0 C9.24 0 18.48 0 28 0 C28 7.26 28 14.52 28 22 C18.76 22 9.52 22 0 22 C0 14.74 0 7.48 0 0 Z " fill="#70B070" transform="translate(6,4)"/>
<path d="M0 0 C10.56 0 21.12 0 32 0 C32 10.56 32 21.12 32 32 C21.44 32 10.88 32 0 32 C0 21.44 0 10.88 0 0 Z M2 2 C2 9.26 2 16.52 2 24 C11.24 24 20.48 24 30 24 C30 16.74 30 9.48 30 2 C20.76 2 11.52 2 2 2 Z " fill="#172F1C" transform="translate(4,2)"/>
<path d="M0 0 C9.24 0 18.48 0 28 0 C28 1.32 28 2.64 28 4 C18.76 4 9.52 4 0 4 C0 2.68 0 1.36 0 0 Z " fill="#508050" transform="translate(6,28)"/>
</svg>`;

  // map of original colors in the SVG to palette keys
  const svgReplacements = [
    { from: /#385030/gi, key: '--c-dark' },
    { from: /#70b070/gi, key: '--c-soft' },
    { from: /#172f1c/gi, key: '--c-thumb-dark' },
    { from: /#508050/gi, key: '--c-mid' },
  ];

  // SVG do quadrado seletor (extraído da sprite)
  const squareSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 36 36">
  <path d="M0 0 C9.24 0 18.48 0 28 0 C28 7.26 28 14.52 28 22 C18.76 22 9.52 22 0 22 C0 14.74 0 7.48 0 0 Z" fill="#70B070" transform="translate(4,7)"/>
  <path d="M0 0 C10.56 0 21.12 0 32 0 C32 10.56 32 21.12 32 32 C21.44 32 10.88 32 0 32 C0 21.44 0 10.88 0 0 Z M2 2 C2 9.26 2 16.52 2 24 C11.24 24 20.48 24 30 24 C30 16.74 30 9.48 30 2 C20.76 2 11.52 2 2 2 Z" fill="#172F1C" transform="translate(2,2)"/>
  <path d="M0 0 C9.24 0 18.48 0 28 0 C28 1.32 28 2.64 28 4 C18.76 4 9.52 4 0 4 C0 2.68 0 1.36 0 0 Z" fill="#508050" transform="translate(4,30)"/>
</svg>`;

  function applyPalette(index) {
    const palette = palettes[index] || palettes[0];
    const root = document.documentElement;
    Object.keys(palette).forEach((k) => root.style.setProperty(k, palette[k]));

    // Build a recolored SVG data URL for the background (sprite with marcações)
    let svgText = originalSvg;
    svgReplacements.forEach((r) => {
      const color = palette[r.key] || palette['--c-soft'];
      svgText = svgText.replace(r.from, color);
    });

    const encoded = encodeURIComponent(svgText).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29');
    const dataUrl = `data:image/svg+xml;utf8,${encoded}`;
    slider.style.backgroundImage = `url("${dataUrl}")`;

    // Mantém o background centralizado - o thumb é que se move!
    slider.style.backgroundPosition = 'center';

    // Build a recolored SVG data URL for the thumb (quadrado)
    let squareText = squareSvg;
    svgReplacements.forEach((r) => {
      const color = palette[r.key] || palette['--c-soft'];
      squareText = squareText.replace(r.from, color);
    });

    const squareEncoded = encodeURIComponent(squareText).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29');
    const squareDataUrl = `data:image/svg+xml;utf8,${squareEncoded}`;
    
    // Aplica o SVG do quadrado ao thumb usando CSS customizado
    const style = document.createElement('style');
    style.id = 'thumb-style';
    // Remove estilo anterior se existir
    const oldStyle = document.getElementById('thumb-style');
    if (oldStyle) oldStyle.remove();
    
    style.textContent = `
      .color-slider::-webkit-slider-thumb {
        background-image: url("${squareDataUrl}");
      }
      .color-slider::-moz-range-thumb {
        background-image: url("${squareDataUrl}");
      }
    `;
    document.head.appendChild(style);
  }

  // initialize
  applyPalette(Number(slider.value || 0));

  slider.addEventListener('input', (e) => {
    const idx = Number(e.target.value);
    applyPalette(idx);
  });
})();