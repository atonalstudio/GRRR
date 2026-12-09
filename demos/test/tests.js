// ── Groups ───────────────────────────────────────────────────
// `short` is shown in the test selector, `description` under the test title.

var groups = {
    base: {
        name: 'Base',
        short: 'Column count and fluid mode',
        description: 'The default grid and fluid mode.'
    },
    still: {
        name: 'Still',
        short: 'Columns that keep their width while others shrink',
        description: 'A range of columns keeps its width while the rest shrink.'
    },
    fluidStill: {
        name: 'Fluid + Still',
        short: 'Still columns inside a fluid grid',
        description: 'Still columns inside a fluid grid.'
    },
    gutter: {
        name: 'Gutter',
        short: 'Fixed, zero, fluid and collapsing gutters',
        description: 'Fixed, zero and flexible gutters.'
    },
    margin: {
        name: 'Margin',
        short: 'Different left and right margins',
        description: 'Different left and right margins.'
    },
    off: {
        name: 'Off',
        short: 'Removing one or both off areas',
        description: 'Removing the off area on one or both sides.'
    },
    calc: {
        name: 'Calc',
        short: 'The --grrr-use-* width variables',
        description: 'Boxes sized from the --grrr-use-* variables.'
    },
    uncovered: {
        name: '⚠ Uncovered',
        short: 'Known limitations, unsupported on purpose',
        description: 'Unsupported on purpose to avoid increasing the bundle size for irrelevant use cases; shows the known output.'
    },
};

var tests = [

    // ── Base ─────────────────────────────────────────────────────

    {
        group: 'base',
        name: 'Base · 12 cols',
        tests: 'Plain .grrr with bounded columns (--grrr-col-width: 64px) and the default --grrr-off: minmax(0, 1fr).',
        expects: 'Board is 966px and centered, with both off areas equal. Below 1006px the off areas reach 0 and all 12 columns shrink equally. Gutters stay at 18px.',
        className: 'grrr',
        html: () => makeBoard(12),
        css: () => `#container{${grrrConfig()}}`
    },
    {
        group: 'base',
        name: 'Base · 8 cols',
        tests: '--grrr-cols: 8. Checks that the column count drives the track count and the board width.',
        expects: 'Exactly 8 columns. Board is 638px and centered. Columns shrink below 678px.',
        className: 'grrr',
        html: () => makeBoard(8),
        css: () => `#container{${grrrConfig(8)}}`
    },
    {
        group: 'base',
        name: 'Base · 16 cols',
        tests: '--grrr-cols: 16. Same check with more columns than the default.',
        expects: 'Exactly 16 columns. Board is 1294px and centered. Columns shrink below 1334px.',
        className: 'grrr',
        html: () => makeBoard(16),
        css: () => `#container{${grrrConfig(16)}}`
    },
    {
        group: 'base',
        name: 'Base · Fluid',
        tests: '.grrr--fluid: off areas collapse and columns become minmax(0, 1fr), so --grrr-col-width is ignored.',
        expects: 'No off areas at any width. The 12 columns are equal and fill the space from margin to margin, wider than 64px on a wide canvas. Gutters stay at 18px.',
        className: 'grrr grrr--fluid',
        html: () => makeBoard(12),
        css: () => `#container{${grrrConfig()}}`
    },

    // ── Still ────────────────────────────────────────────────────

    {
        group: 'still',
        name: 'Still · Default (cols 3–10)',
        tests: '.grrr--still with the default range (--grrr-still-start: 3, --grrr-still-end: 10) on a bounded grid.',
        expects: 'Above 1006px it looks identical to Base · 12 cols. Below that, cols 1–2 and 11–12 shrink to 0 while cols 3–10 stay at 64px. Cols 3–10 only shrink below 678px. The still marker stays aligned with cols 3–10.',
        className: 'grrr grrr--still',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `#container{${grrrConfig()}}`
    },
    {
        group: 'still',
        name: 'Still · Turned off',
        tests: '--grrr-still: var(--grrr-unstill) on an element that still has the .grrr--still class.',
        expects: 'Identical to Base · 12 cols at every width. The still marker still spans cols 3–10, so the named lines survive.',
        className: 'grrr grrr--still',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still: var(--grrr-unstill);
        }
        `
    },
    {
        group: 'still',
        name: 'Still · Start (cols 2–5)',
        tests: 'Custom range near the left edge (start 2, end 5), with 1 shrinking column before the range and 7 after it.',
        expects: 'Col 1 and cols 6–12 shrink first. Cols 2–5 stay at 64px down to ~350px.',
        className: 'grrr grrr--still',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still-start: 2;
            --grrr-still-end: 5;
        }
        `
    },
    {
        group: 'still',
        name: 'Still · End (cols 8–11)',
        tests: 'Custom range near the right edge (start 8, end 11). Regression test for the trailing repeat() count.',
        expects: 'The grid has exactly 12 columns, not 13. Cols 1–7 and col 12 shrink first, and cols 8–11 stay at 64px.',
        className: 'grrr grrr--still',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still-start: 8;
            --grrr-still-end: 11;
        }
        `
    },
    {
        group: 'still',
        name: 'Still · From first (cols 1–5)',
        tests: '.grrr--still--from-first with --grrr-still-end: 5. The range has no leading shrinking columns, so repeat(0) is avoided.',
        expects: '12 columns with no empty track before col 1. Only cols 6–12 shrink. Cols 1–5 stay at 64px down to ~432px.',
        className: 'grrr grrr--still grrr--still--from-first',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still-end: 5;
        }
        `
    },
    {
        group: 'still',
        name: 'Still · To last (cols 6–12)',
        tests: '.grrr--still--to-last with --grrr-still-start: 6. The range has no trailing shrinking columns.',
        expects: '12 columns with no empty track after col 12. Only cols 1–5 shrink. Cols 6–12 stay at 64px down to ~596px.',
        className: 'grrr grrr--still grrr--still--to-last',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still-start: 6;
        }
        `
    },
    {
        group: 'still',
        name: 'Still · From first, near last (cols 1–11)',
        tests: '.grrr--still--from-first with --grrr-still-end: 11. Edge case with a single trailing shrinking column, repeat(1).',
        expects: 'Only col 12 shrinks. Cols 1–11 stay at 64px down to ~924px.',
        className: 'grrr grrr--still grrr--still--from-first',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still-end: 11;
        }
        `
    },
    {
        group: 'still',
        name: 'Still · To last, near first (cols 2–12)',
        tests: '.grrr--still--to-last with --grrr-still-start: 2. Edge case with a single leading shrinking column.',
        expects: 'Only col 1 shrinks. Cols 2–12 stay at 64px down to ~924px.',
        className: 'grrr grrr--still grrr--still--to-last',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still-start: 2;
        }
        `
    },

    // ── Fluid + Still ────────────────────────────────────────────

    {
        group: 'fluidStill',
        name: 'Fluid + Still · Default (cols 3–10)',
        tests: '.grrr--fluid + .grrr--still: columns outside the range are 1fr and columns inside it are bounded.',
        expects: 'No off areas. Cols 3–10 are exactly 64px at any width above 678px. Cols 1–2 and 11–12 are equal, absorb all the leftover space, and shrink first.',
        className: 'grrr grrr--fluid grrr--still',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `#container{${grrrConfig()}}`
    },
    {
        group: 'fluidStill',
        name: 'Fluid + Still · Start (cols 2–5)',
        tests: 'Fluid + still with an asymmetric range (start 2, end 5).',
        expects: 'Cols 2–5 are fixed at 64px. Col 1 and cols 6–12 all have the same width and split the leftover space.',
        className: 'grrr grrr--fluid grrr--still',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still-start: 2;
            --grrr-still-end: 5;
        }
        `
    },
    {
        group: 'fluidStill',
        name: 'Fluid + Still · End (cols 8–11)',
        tests: 'Fluid + still with the range near the right edge (start 8, end 11).',
        expects: 'Exactly 12 columns. Cols 8–11 are fixed at 64px. Cols 1–7 and col 12 have the same width.',
        className: 'grrr grrr--fluid grrr--still',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still-start: 8;
            --grrr-still-end: 11;
        }
        `
    },
    {
        group: 'fluidStill',
        name: 'Fluid + Still · From first (cols 1–5)',
        tests: '.grrr--still--from-first combined with .grrr--fluid.',
        expects: 'Col 1 starts right after the left margin. Cols 1–5 are 64px and all the extra space goes to cols 6–12.',
        className: 'grrr grrr--fluid grrr--still grrr--still--from-first',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still-end: 5;
        }
        `
    },
    {
        group: 'fluidStill',
        name: 'Fluid + Still · To last (cols 6–12)',
        tests: '.grrr--still--to-last combined with .grrr--fluid.',
        expects: 'Col 12 ends right before the right margin. Cols 6–12 are 64px and all the extra space goes to cols 1–5.',
        className: 'grrr grrr--fluid grrr--still grrr--still--to-last',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still-start: 6;
        }
        `
    },
    {
        group: 'fluidStill',
        name: 'Fluid + Still · Still off',
        tests: '--grrr-still: var(--grrr-unstill) on a fluid + still grid.',
        expects: 'Identical to Base · Fluid at every width.',
        className: 'grrr grrr--fluid grrr--still',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `#container{${grrrConfig()} --grrr-still: var(--grrr-unstill);}`
    },

    // ── Gutter ───────────────────────────────────────────────────

    {
        group: 'gutter',
        name: 'Gutter · Large (40px)',
        tests: '--grrr-gutter: 40px.',
        expects: 'Board is 1208px. Columns stay at 64px and only shrink below 1248px.',
        className: 'grrr',
        html: () => makeBoard(12),
        css: () => `
        #container{
            --grrr-cols: 12;
            --grrr-gutter: 40px;
            --grrr-col-width: 64px;
            --grrr-margin: 20px;
        }
        `
    },
    {
        group: 'gutter',
        name: 'Gutter · Zero',
        tests: '--grrr-gutter: 0px. The gutter tracks must still exist at 0 width so that the named lines resolve.',
        expects: 'Columns touch each other. Board is 768px. Columns shrink below 808px.',
        className: 'grrr',
        html: () => makeBoard(12),
        css: () => `
        #container{
            --grrr-cols: 12;
            --grrr-gutter: 0px;
            --grrr-col-width: 64px;
            --grrr-margin: 20px;
        }
        `
    },
    {
        group: 'gutter',
        name: 'Gutter · Fluid',
        tests: '--grrr-gutter: minmax(0, 84px) with 8 cols and the default --grrr-col-width of 84px.',
        expects: 'Gutters are always exactly as wide as the columns. Maximum board is 1260px. Below 1300px, gutters and columns shrink together.',
        className: 'grrr',
        html: () => makeBoard(8),
        css: () => `
        #container{
            --grrr-gutter: minmax(0, 84px);
            --grrr-cols: 8;
        }
        `
    },
    {
        group: 'gutter',
        name: 'Gutter · Collapsible',
        tests: '--grrr-gutter: 1fr with the default col-width (84px). The gutters compete with the off areas for leftover space.',
        expects: 'On a wide canvas, the 11 gutters and 2 off areas all have the same width. They collapse to 0 first. Columns stay at 84px down to 1048px.',
        className: 'grrr',
        html: () => makeBoard(12),
        css: () => `
        #container{
            --grrr-gutter: 1fr;
        }
        `
    },
    {
        group: 'gutter',
        name: 'Gutter · Clamp',
        tests: '--grrr-gutter: minmax(10px, 1fr). Like Collapsible, but with a 10px floor.',
        expects: 'Same as Collapsible until the gutters reach 10px. Columns start shrinking below ~1158px.',
        className: 'grrr',
        html: () => makeBoard(12),
        css: () => `
        #container{
            --grrr-gutter: minmax(10px,1fr);
        }
        `
    },

    // ── Margin ───────────────────────────────────────────────────

    {
        group: 'margin',
        name: 'Margin · Asymmetric (left 60px, right 8px)',
        tests: '--grrr-margin-left and --grrr-margin-right overriding --grrr-margin.',
        expects: 'On a wide canvas the off areas are equal and the board sits 26px right of center. Below ~1034px the board runs from 60px on the left to 8px on the right.',
        className: 'grrr',
        html: () => makeBoard(12),
        css: () => `
        #container{
            --grrr-cols: 12;
            --grrr-gutter: 18px;
            --grrr-col-width: 64px;
            --grrr-margin-left: 60px;
            --grrr-margin-right: 8px;
        }
        `
    },

    // ── Off ──────────────────────────────────────────────────────

    {
        group: 'off',
        name: 'Off · None (both sides)',
        tests: '--grrr-off: 0px, which removes both off areas from the template.',
        expects: 'Col 1 starts at 20px. The board stays at 966px and the leftover space stays empty to the right. Below 1006px the board fills the space between the margins.',
        className: 'grrr',
        html: () => makeBoard(12),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-off: 0px;
        }
        `
    },
    {
        group: 'off',
        name: 'Off · Left only collapsed',
        tests: '--grrr-off-left: 0px overriding --grrr-off on one side only.',
        expects: 'Col 1 starts right after the left margin. The right off area takes all the leftover space.',
        className: 'grrr',
        html: () => makeBoard(12),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-off-left: 0px;
        }
        `
    },
    {
        group: 'off',
        name: 'Off · Right only collapsed',
        tests: '--grrr-off-right: 0px overriding --grrr-off on one side only.',
        expects: 'Col 12 ends right before the right margin. The left off area takes all the leftover space.',
        className: 'grrr',
        html: () => makeBoard(12),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-off-right: 0px;
        }
        `
    },

    // ── Calculations ─────────────────────────────────────────────

    {
        group: 'calc',
        name: 'Calc · Single column width',
        tests: '--grrr-use-col-width on a 4-col grid with --grrr-col-width: 200px.',
        expects: 'The orange box is exactly as wide as col 1 at any width: 200px down to 894px, then it follows the shrinking columns.',
        className: 'grrr',
        html: () => makeBoard(4) + `
            <div class="area t-1col__area" style="margin-top: 12px; justify-content: flex-start">
                <div class="calc-box t-1col__box">1 col</div>
            </div>
        `,
        css: () => `
        #container{ ${grrrConfig(4,200)} }
        .t-1col__area { grid-column: board; }
        .t-1col__box  { width: var(--grrr-use-col-width); }
        `
    },
    {
        group: 'calc',
        name: 'Calc · 4-column span',
        tests: '4 × --grrr-use-col-width + 3 × --grrr-gutter, the span formula from the docs.',
        expects: 'The box lines up with cols 5–8 at any width, both bounded and shrinking.',
        className: 'grrr',
        html: () => makeBoard(12) + `
            <div class="area t-4col__area" style="margin-top: 12px;">
                <div class="calc-box t-4col__box">4 cols + 3 gutters</div>
            </div>
        `,
        css: () => `
        #container{ ${grrrConfig()} }
        .t-4col__area { grid-column: board; }
        .t-4col__box  { width: calc((var(--grrr-use-col-width) * 4) + (var(--grrr-gutter) * 3)); }
        `
    },
    {
        group: 'calc',
        name: 'Calc · Responsive vs bounded col width',
        tests: '--grrr-use-col-responsive-width vs --grrr-use-col-width (min of responsive and col-width) on a 6-col fluid grid with col-width 100px.',
        expects: 'Blue always matches the column. Orange matches it up to ~730px, where the column reaches 100px, and stays capped at 100px after that.',
        className: 'grrr grrr--fluid',
        html: () => makeBoard(6) + `
            <div class="area t-resp__area" style="margin-top: 12px;grid-column: board; flex-direction: column; align-items: start; gap: 6px;">
                <div class="calc-box t-resp__col" style="background: #a8c8ff; color: #2255aa;">responsive</div>
                <div class="calc-box t-resp__bounded">bounded (min of both)</div>
            </div>
        `,
        css: () => `
        #container{ ${grrrConfig(6, 100)} }
        .t-resp__col     { width: var(--grrr-use-col-responsive-width); }
        .t-resp__bounded { width: var(--grrr-use-col-width); }
        `
    },
    {
        group: 'calc',
        name: 'Calc · Still area width',
        tests: '8 × --grrr-col-width + 7 gutters, built from the configured value and not a use-* variable, compared with the still area.',
        expects: 'The box is 638px and lines up with the still marker (cols 3–10) above 678px. Below that it no longer matches. This is expected, not a bug.',
        className: 'grrr grrr--still',
        html: () => makeBoard(12) + `
            <div class="area t-still-w__area" style="margin-top: 12px;">
                <div class="calc-box t-still-w__box">still span (8 cols + 7 gutters)</div>
            </div>
        ` + stillAreaItem(),
        css: () => `
        #container{ ${grrrConfig()} }
        .t-still-w__area { grid-column: col-start 2 / col-end -2; }
        .t-still-w__box  { margin-inline: auto; width: calc(var(--grrr-col-width) * 8 + var(--grrr-gutter) * 7); }
        `
    },
    {
        group: 'calc',
        name: 'Calc · Nested container-type: inline-size',
        tests: 'The use-* variables are resolved against the .grrr container (100cqw), even inside an element with its own container-type.',
        expects: 'Both green boxes are the same width and line up with cols 4–9 at any width.',
        className: 'grrr',
        html: () => makeBoard(12) + `
            <div class="area" style="margin-top: 12px;">
                <div style="font-size: 11px; margin-bottom: 6px; min-width: 100%; text-align: center;">no container-type:inline-size</div>
                <div class="calc-box" style="background: #c8e6c9; color: #2e7d32;">resolves to 6 columns.</div>
            </div>
            <div class="area area--container" style="margin-top: 12px;">
                <div style="font-size: 11px; margin-bottom: 6px; min-width: 100%; text-align: center;">intermediate container-type:inline-size</div>
                <div class="calc-box" style="background: #c8e6c9; color: #2e7d32;">resolves to 6 columns.</div>
            </div>
        `,
        css: () => `
        #container{ ${grrrConfig()}}
        .area { grid-column: col-start 2 / col-end -2; flex-wrap: wrap; }
        .area--container  { container-type: inline-size; }
        .calc-box    { width: calc(var(--grrr-use-col-width) * 6 + (var(--grrr-gutter) * 5)); }
        `
    },
    
    {
        group: 'calc',
        name: 'Calc · Board width',
        tests: '--grrr-use-board-width in bounded mode.',
        expects: 'The box lines up with col 1 → col 12: 966px down to 1006px, then it follows the board.',
        className: 'grrr',
        html: () => makeBoard(12) + `
            <div class="t-bw__area" style="margin-top: 12px;">
                <div class="calc-box t-bw__box">--grrr-use-board-width</div>
            </div>
        `,
        css: () => `
        #container  { ${grrrConfig()} }
        .t-bw__area { grid-column: full; display: flex; justify-content: center; }
        .t-bw__box  { width: var(--grrr-use-board-width); }
        `
    },
    {
        group: 'calc',
        name: 'Calc · Board fluid width',
        tests: '--grrr-use-board-fluid-width in .grrr--fluid mode.',
        expects: 'The box always measures canvas − 40px and lines up with the board from margin to margin.',
        className: 'grrr grrr--fluid',
        html: () => makeBoard(12) + `
            <div class="t-bw__area" style="margin-top: 12px;">
                <div class="calc-box t-bw__box">--grrr-use-board-fluid-width</div>
            </div>
        `,
        css: () => `
        #container  { ${grrrConfig()} }
        .t-bw__area { grid-column: full; display: flex; justify-content: center; }
        .t-bw__box  { width: var(--grrr-use-board-fluid-width); }
        `
    },
    {
        group: 'calc',
        name: 'Calc · Off widths',
        tests: '--grrr-use-off-width (one side) and --grrr-use-off-total-width (both sides) with symmetric off areas, on 6 cols.',
        expects: 'Each yellow box fills one off area exactly. The blue bar equals the two combined. Everything reaches 0 below 514px.',
        className: 'grrr',
        html: () => makeBoard(6) + `
            <div class="t-ow__left" style="margin-top: 12px;">
                <div class="calc-box t-ow__box" style="background: #fff9c4; color: #f57f17;">off-width</div>
            </div>
            <div class="t-ow__board" style="margin-top: 12px;"></div>
            <div class="t-ow__right" style="margin-top: 12px;">
                <div class="calc-box t-ow__box" style="background: #fff9c4; color: #f57f17;">off-width</div>
            </div>
            <div class="t-obw__area" style="margin-top: 8px;">
                <div class="calc-box t-obw__box" style="background: #bbdefb; color: #1565c0;">--grrr-use-off-total-width (total both sides)</div>
            </div>
        `,
        css: () => `
        #container   { ${grrrConfig(6)} }
        .t-ow__left  { grid-column: off-start 1 / off-end 1; display: flex; align-items: center; min-height: 48px; }
        .t-ow__board { grid-column: board; }
        .t-ow__right { grid-column: off-start 2 / off-end 2; display: flex; align-items: center; min-height: 48px; }
        .t-ow__box   { width: var(--grrr-use-off-width); }
        .t-obw__area { grid-column: full; display: flex; justify-content: center; }
        .t-obw__box  { width: var(--grrr-use-off-total-width); }
        `
    },
    {
        group: 'calc',
        name: 'Calc · Off width, board pushed right',
        tests: '--grrr-use-off-total-width with asymmetric off areas (--grrr-off-right: 0px).',
        expects: 'The yellow box fills the whole left off area. --grrr-use-off-width would be wrong here, because it assumes both sides are equal.',
        className: 'grrr',
        html: () => makeBoard(6) + `
            <div class="t-ow__left" style="margin-top: 12px;">
                <div class="calc-box t-ow__box" style="background: #fff9c4; color: #f57f17;">off-width</div>
            </div>
        `,
        css: () => `
        #container   { ${grrrConfig(6)} --grrr-off-right: 0px; }
        .t-ow__left  { grid-column: off-start 1 / off-end 1; display: flex; align-items: center; min-height: 48px; }
        .t-ow__board { grid-column: board; }
        .t-ow__right { grid-column: off-start 2 / off-end 2; display: flex; align-items: center; min-height: 48px; }
        .t-ow__box   { width: var(--grrr-use-off-total-width) }
        `
    },

    // ── Known issues ─────────────────────────────────────────────

    {
        group: 'uncovered',
        name: '⚠ Uncovered · 1 column',
        tests: 'Known limitation: --grrr-cols: 1. repeat() does not accept 0 and is clamped to 1.',
        expects: 'Renders 2 columns instead of one.',
        className: 'grrr',
        html: () => makeBoard(2),
        css: () => `
        #container{
            --grrr-cols: 1;
        }
        `
    },
    {
        group: 'uncovered',
        name: '⚠ Uncovered · Still single column (start = end)',
        tests: 'Known limitation: --grrr-still-start equal to --grrr-still-end. The same repeat() clamp applies.',
        expects: 'Renders one extra still column: 13 columns in total instead of 12.',
        className: 'grrr grrr--still',
        html: () => makeBoard(13) + stillAreaItem(),
        css: () => `
        #container{
            ${grrrConfig()}
            --grrr-still-start: 6;
            --grrr-still-end: 6;
        }
        `
    },

];

function grrrConfig(cols=12,width=64){
    return `
    --grrr-cols: ${cols};
    --grrr-gutter: 18px;
    --grrr-col-width: ${width}px;
    --grrr-margin: 20px;
    `
}

function makeBoard(cols = 12) {
    let board = '';
    for (let i = 1; i <= cols; i++) {
        board += makeCol(i, i < cols)
    }
    return `
        <div class="col col--margin">margin</div>
        <div class="col col--off">off</div>
        ${board}
        <div class="col col--off">off</div>
        <div class="col col--margin">margin</div>
    `
}

function makeCol(n, gutter = true) {
    let col = `<div class="col">col-${n}</div>`
    if (gutter) {
        col += '<div class="col col--gutter"></div>'
    }
    return col;
}

function stillAreaItem() {
    return `<div class="area area--still">still area</div>`;
}