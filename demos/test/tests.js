var tests = [

    // ── Base ─────────────────────────────────────────────────────

    {
        name: 'Base · 12 cols',
        expects: 'The board is centered. Columns stay at their max width (64px) and the two off areas split the leftover space equally. Below ~1006px the off areas are gone and the columns start to shrink.',
        className: 'grrr',
        html: () => makeBoard(12),
        css: () => `#container{${grrrConfig()}}`
    },
    {
        name: 'Base · 8 cols',
        expects: 'Same as Base · 12 cols, with 8 columns. Columns stay at 64px, so the board is narrower and the off areas are wider. Columns start to shrink below ~678px.',
        className: 'grrr',
        html: () => makeBoard(8),
        css: () => `#container{${grrrConfig(8)}}`
    },
    {
        name: 'Base · 16 cols',
        expects: 'Same as Base · 12 cols, with 16 columns. Columns stay at 64px, so the board is wider and the off areas are narrower. Columns start to shrink below ~1334px.',
        className: 'grrr',
        html: () => makeBoard(16),
        css: () => `#container{${grrrConfig(16)}}`
    },
    {
        name: 'Base · Fluid',
        expects: 'Columns stretch to fill the whole space between the margins (1fr each), with no max width. There are no off areas.',
        className: 'grrr grrr--fluid',
        html: () => makeBoard(12),
        css: () => `#container{${grrrConfig()}}`
    },

    // ── Still ────────────────────────────────────────────────────

    {
        name: 'Still · Default (cols 3–10)',
        expects: 'Cols 3–10 keep their 64px width while cols 1–2 and 11–12 (and the gutters around them) shrink first as the canvas narrows. Once those are gone (~678px), the still columns shrink too.',
        className: 'grrr grrr--still',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `#container{${grrrConfig()}}`
    },
    {
        name: 'Still · Turned off',
        expects: '--grrr-still: var(--grrr-unstill) turns the still area off. All 12 columns shrink together, exactly like Base · 12 cols. The still-area marker still spans cols 3–10.',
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
        name: 'Still · Start (cols 2–5)',
        expects: 'Cols 2–5 keep their 64px width while col 1 and cols 6–12 shrink first. The still columns only shrink once the canvas can\'t fit them (~350px).',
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
        name: 'Still · End (cols 8–11)',
        expects: 'Cols 8–11 keep their 64px width while cols 1–7 and col 12 shrink first. Regression check: the grid must have 12 columns, not 13.',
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
        name: 'Still · From first (cols 1–5)',
        expects: 'The still area starts at col 1, so nothing shrinks on its left. Cols 1–5 keep their 64px width; cols 6–12 shrink first.',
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
        name: 'Still · To last (cols 6–12)',
        expects: 'The still area ends at col 12, so nothing shrinks on its right. Cols 6–12 keep their 64px width; cols 1–5 shrink first.',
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
        name: 'Still · From first, near last (cols 1–11)',
        expects: 'Cols 1–11 are still; only col 12, on the right, shrinks. Below ~924px the still columns have to shrink too.',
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
        name: 'Still · To last, near first (cols 2–12)',
        expects: 'Cols 2–12 are still; only col 1, on the left, shrinks. Below ~924px the still columns have to shrink too.',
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
        name: 'Fluid + Still · Default (cols 3–10)',
        expects: 'Cols 3–10 stay at 64px. Cols 1–2 and 11–12 are fluid (1fr): they take all the leftover space on a wide canvas and are the first to shrink on a narrow one. There are no off areas.',
        className: 'grrr grrr--fluid grrr--still',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `#container{${grrrConfig()}}`
    },
    {
        name: 'Fluid + Still · Start (cols 2–5)',
        expects: 'Cols 2–5 stay at 64px. Col 1 and cols 6–12 are fluid (1fr) and share the leftover space equally.',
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
        name: 'Fluid + Still · End (cols 8–11)',
        expects: 'Cols 8–11 stay at 64px. Cols 1–7 and col 12 are fluid (1fr) and share the leftover space equally.',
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
        name: 'Fluid + Still · From first (cols 1–5)',
        expects: 'Cols 1–5 stay at 64px. Cols 6–12 are fluid (1fr), so all the extra space goes to the right side.',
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
        name: 'Fluid + Still · To last (cols 6–12)',
        expects: 'Cols 6–12 stay at 64px. Cols 1–5 are fluid (1fr), so all the extra space goes to the left side.',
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
        name: 'Fluid + Still · Still off',
        expects: 'The still area is turned off, so every column is fluid (1fr). The grid should look identical to Base · Fluid.',
        className: 'grrr grrr--fluid grrr--still',
        html: () => makeBoard(12) + stillAreaItem(),
        css: () => `#container{${grrrConfig()} --grrr-still: var(--grrr-unstill);}`
    },

    // ── Gutter ───────────────────────────────────────────────────

    {
        name: 'Gutter · Large (40px)',
        expects: 'Gutters are 40px instead of 18px. Columns stay at 64px, so the board is wider and the off areas are narrower than in Base · 12 cols. Columns start to shrink below ~1248px.',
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
        name: 'Gutter · Zero',
        expects: 'No gutters: the gutter tracks are 0px wide and the columns sit edge to edge.',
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
        name: 'Gutter · Fluid',
        expects: 'Gutters are minmax(0, 84px), the same max as the default 84px columns. Gutters and columns grow and shrink together, so they are always the same width.',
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
        name: 'Gutter · Collapsible',
        expects: 'Gutters are 1fr, so they share the leftover space equally with the off areas: on a wide canvas each gutter is as wide as each off area. As the canvas narrows, gutters and off areas collapse first; the columns (84px max) only shrink after they\'re gone.',
        className: 'grrr',
        html: () => makeBoard(12),
        css: () => `
        #container{
            --grrr-gutter: 1fr;
        }
        `
    },
    {
        name: 'Gutter · Clamp',
        expects: 'Gutters are minmax(10px, 1fr). They behave like Gutter · Collapsible but stop collapsing at 10px; after that, the columns shrink.',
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
        name: 'Margin · Asymmetric (left 60px, right 8px)',
        expects: 'The left margin is 60px and the right margin is 8px. On a wide canvas the off areas stay equal, so the board sits just 26px right of center. Once the off areas are gone, the board runs from 60px on the left to 8px on the right.',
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
        name: 'Off · None (both sides)',
        expects: '--grrr-off: 0px removes both off areas. The grid starts at the left edge and the columns stay at 64px, so on a wide canvas the leftover space is left empty to the right of the grid. Below ~1006px the board fills the space between both margins.',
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
        name: 'Off · Left only collapsed',
        expects: 'No off area on the left: col 1 starts right after the left margin, and the right off area takes all the leftover space.',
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
        name: 'Off · Right only collapsed',
        expects: 'No off area on the right: col 12 ends right before the right margin, and the left off area takes all the leftover space.',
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
        name: 'Calc · Single column width',
        expects: 'The orange box uses --grrr-use-col-width and should be exactly as wide as col 1 (200px max). Narrow the canvas: once the columns shrink, the box should keep matching them.',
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
        name: 'Calc · 4-column span',
        expects: 'The orange box is 4 × --grrr-use-col-width + 3 gutters. It is centered in the board, so it should line up exactly with cols 5–8 at any canvas width.',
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
        name: 'Calc · Responsive vs bounded col width',
        expects: 'Blue uses --grrr-use-col-responsive-width and always matches the column width. Orange uses --grrr-use-col-width, which is capped at the configured 100px: it matches the columns while they are narrower than 100px, then stops growing.',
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
        name: 'Calc · Still area width',
        expects: 'The orange box is 8 × --grrr-col-width + 7 gutters (a fixed 638px) and should line up with the still-area marker (cols 3–10) while the outer columns shrink. Below ~678px the still columns shrink too, and the box stops matching. That\'s expected, since it\'s built from the configured width.',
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
        name: 'Calc · Nested container-type: inline-size',
        expects: 'Both green boxes are 6 × --grrr-use-col-width + 5 gutters and should line up with cols 4–9 at any canvas width. The second box sits inside an element with its own container-type: inline-size, which must not change the result, because the canvas width (100cqw) is resolved on the .grrr container.',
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
        name: 'Calc · Board width',
        expects: 'The orange box uses --grrr-use-board-width and should line up exactly with the board (col 1 to col 12). It stays at the full board width (966px) and only shrinks once the canvas can\'t fit the whole board.',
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
        name: 'Calc · Board fluid width',
        expects: 'The orange box uses --grrr-use-board-fluid-width and should line up exactly with the board, running from margin to margin at any canvas width.',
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
        name: 'Calc · Off widths',
        expects: 'The yellow boxes use --grrr-use-off-width (one side) and should each fill an off area. The blue bar uses --grrr-use-off-total-width, both off areas combined. All of them shrink to zero once the canvas is too narrow for the full board.',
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
        name: 'Calc · Off width, board pushed right',
        expects: 'The right off area is 0px, so the board sits against the right margin. The yellow box uses --grrr-use-off-total-width and should fill the whole left off area. This confirms the total stays correct when the off areas are uneven, unlike --grrr-use-off-width, which assumes both sides are equal.',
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
        name: '⚠ Uncovered · 1 column',
        expects: 'Known limitation: --grrr-cols: 1 renders 2 columns. repeat() can\'t take a count of 0, so the browser clamps it to 1 and an extra column appears. Intentionally unsupported: handling it would add bundle size for a rare case that\'s easy to solve with custom CSS.',
        className: 'grrr',
        html: () => makeBoard(2),
        css: () => `
        #container{
            --grrr-cols: 1;
        }
        `
    },
    {
        name: '⚠ Uncovered · Still single column (start = end)',
        expects: 'Known limitation: when --grrr-still-start equals --grrr-still-end, the same repeat() clamp adds an extra still column, so the grid has 13 columns instead of 12. Intentionally unsupported, for the same reason as the 1-column case.',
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