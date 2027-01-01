// "In the official docs" table for every Bootstrap and Tailwind lesson: the docs page(s) and what each class really does.
// Written for Bootstrap 5.3 and Tailwind CSS v4. It only APPENDS to lesson.body. Cells are code, identical in both languages.
// Arabic descriptions live in _ref-ar.js (tests check the two stay row for row).
// Row format: "Docs title|path ; …" then one "class = CSS" per line.
import { REF_AR } from "./_ref-ar.js";
const BASE = { bs: "https://getbootstrap.com/docs/5.3/", tw: "https://tailwindcss.com/docs/" };
export const REF = {
bs: {
1: ["Introduction|getting-started/introduction/", "bootstrap.min.css = all styles\nbootstrap.bundle.min.js = JavaScript plugins + Popper\ndata-bs-* = behaviour attributes"],
2: ["Containers|layout/containers/ ; Breakpoints|layout/breakpoints/", ".container = max-width per breakpoint: 540 / 720 / 960 / 1140 / 1320px\n.container-fluid = width: 100%\n.container-md = 100% below 768px\nsm md lg xl xxl = 576 / 768 / 992 / 1200 / 1400px"],
3: ["Grid system|layout/grid/", ".row = display: flex; flex-wrap: wrap\n.col = equal share\n.col-6 = 6 of 12 columns (50%)\n.col-md-4 = 4 of 12 from 768px\n.row-cols-3 = 3 columns per row"],
4: ["Columns|layout/columns/ ; Gutters|layout/gutters/", ".g-3 = 1rem gutter\n.gx-* / .gy-* = horizontal / vertical gutter\n.offset-md-2 = margin-inline-start: 2 columns\n.order-md-1 = order: 1 from 768px\n.align-items-center = vertical centering in a row"],
5: ["Colors|utilities/colors/ ; Text|utilities/text/", ".text-primary = theme text color\n.text-body-secondary = muted text\n.text-bg-success = background + readable text\n.text-center / .text-md-start = text-align\n.fs-1 … .fs-6 = heading sizes\n.fw-bold = font-weight: 700"],
6: ["Spacing|utilities/spacing/ ; Sizing|utilities/sizing/", "m / p = margin / padding\nt b s e x y = top, bottom, start, end, inline, block\n1 2 3 4 5 = .25 .5 1 1.5 3rem\n.mx-auto = center a block\n.w-50 / .h-100 = 50% width / 100% height"],
7: ["Flex|utilities/flex/", ".d-flex = display: flex\n.flex-column = flex-direction: column\n.justify-content-between = main axis spacing\n.align-items-center = cross axis\n.gap-3 = gap: 1rem\n.flex-md-row = row from 768px"],
8: ["Borders|utilities/borders/ ; Position|utilities/position/ ; Display|utilities/display/", ".border / .border-0 = add / remove border\n.rounded-3 = radius\n.shadow-sm = small shadow\n.position-relative / -absolute / -sticky = position\n.top-0 .start-50 .translate-middle = placement\n.d-none .d-md-block = hidden below 768px"],
9: ["Buttons|components/buttons/ ; Button group|components/button-group/", ".btn .btn-primary = base + color\n.btn-outline-secondary = outlined\n.btn-sm / .btn-lg = size\n.btn-group = joined buttons\ndisabled = disabled state"],
10: ["Card|components/card/", ".card = box\n.card-body = padded content\n.card-title / .card-text = headings and text\n.card-img-top = image on top\n.card-header / .card-footer = bars"],
11: ["Navbar|components/navbar/ ; Navs and tabs|components/navs-tabs/", ".navbar .navbar-expand-lg = expands from 992px\n.navbar-brand = logo or name\n.navbar-toggler = phone button\n.collapse .navbar-collapse = hidden menu\n.nav-link .active = current link"],
12: ["Forms|forms/overview/ ; Form control|forms/form-control/", ".form-label = label\n.form-control = input, textarea\n.form-select = select\n.form-check .form-check-input = checkbox, radio\n.form-text = help text"],
13: ["Validation|forms/validation/ ; Input group|forms/input-group/ ; Floating labels|forms/floating-labels/", ".needs-validation + .was-validated = show states\n.is-valid / .is-invalid = server-side states\n.invalid-feedback = error message\n.input-group = addon + input\n.form-floating = floating label"],
14: ["Tables|content/tables/ ; List group|components/list-group/", ".table = base style\n.table-striped / -hover = rows\n.table-responsive = horizontal scroll\n.list-group .list-group-item = list\n.list-group-item-action = clickable item"],
15: ["Alerts|components/alerts/ ; Badges|components/badge/ ; Progress|components/progress/ ; Spinners|components/spinners/", ".alert .alert-warning = message box\n.badge .text-bg-danger = small label\n.progress > .progress-bar = bar\n.spinner-border = loading\n.visually-hidden = screen reader text"],
16: ["Modal|components/modal/ ; Offcanvas|components/offcanvas/", "data-bs-toggle=\"modal\" = open\ndata-bs-target=\"#id\" = which one\ndata-bs-dismiss=\"modal\" = close\n.modal-dialog-centered = center\n.offcanvas-start = side panel"],
17: ["Collapse|components/collapse/ ; Accordion|components/accordion/ ; Dropdowns|components/dropdowns/", "data-bs-toggle=\"collapse\" = show / hide\n.accordion-item / -header / -body = parts\ndata-bs-parent = one open at a time\n.dropdown-menu .dropdown-item = menu\ndata-bs-toggle=\"dropdown\" = open menu"],
18: ["Tooltips|components/tooltips/ ; Popovers|components/popovers/ ; Toasts|components/toasts/", "new bootstrap.Tooltip(el) = required init\ndata-bs-title = tooltip text\nnew bootstrap.Popover(el) = required init\nbootstrap.Toast.getOrCreateInstance(el).show() = show toast"],
19: ["Color modes|customize/color-modes/ ; RTL|getting-started/rtl/ ; CSS variables|customize/css-variables/", "data-bs-theme=\"dark\" = dark mode\ndir=\"rtl\" + bootstrap.rtl.min.css = RTL\n--bs-primary = theme variable\n$primary (Sass) = rebuild theme colors"],
20: ["Examples|examples/ ; Utilities API|utilities/api/", ".container .row .col-* = layout\n.card = content blocks\n.navbar = navigation\nutilities before custom CSS = keep overrides small"],
},
tw: {
1: ["Installation|installation/using-vite ; Styling with utility classes|styling-with-utility-classes", "npm install tailwindcss @tailwindcss/vite = install\n@import \"tailwindcss\"; = entry CSS\n@tailwindcss/vite = Vite plugin\n@tailwindcss/browser = CDN, learning only"],
2: ["Padding|padding ; Margin|margin ; Gap|gap", "p-4 = padding: 1rem\npx-4 / py-2 = inline / block padding\nms-2 / me-2 = margin start / end\n-mt-2 = margin-top: -0.5rem\ngap-3 = gap: 0.75rem"],
3: ["Colors|colors ; Background color|background-color", "bg-sky-500 = background-color\ntext-slate-900 = color\nborder-rose-300 = border-color\nbg-sky-500/20 = 20% alpha\nshades = 50 … 950"],
4: ["Font size|font-size ; Font weight|font-weight ; Line height|line-height", "text-sm / -base / -xl = 0.875 / 1 / 1.25rem\nfont-medium / font-bold = 500 / 700\nleading-7 = line-height: 1.75rem\ntracking-tight = letter-spacing: -0.025em\ntext-balance = balanced headings"],
5: ["Width|width ; Height|height ; Max width|max-width", "w-full = width: 100%\nw-1/2 = 50%\nmax-w-md = 28rem\nmin-h-dvh = full dynamic viewport\nsize-10 = width and height 2.5rem"],
6: ["Display|display ; Flex direction|flex-direction ; Justify content|justify-content", "flex = display: flex\nflex-col = column\nflex-wrap = wrap lines\njustify-between = main axis\nitems-center = cross axis\nflex-1 = flex: 1 1 0%\nshrink-0 = do not shrink"],
7: ["Grid template columns|grid-template-columns ; Grid column|grid-column", "grid = display: grid\ngrid-cols-3 = repeat(3, minmax(0, 1fr))\ncol-span-2 = span 2 columns\ngrid-cols-[repeat(auto-fit,minmax(16rem,1fr))] = auto-fit\nplace-items-center = center both"],
8: ["Position|position ; Z-index|z-index ; Responsive design|responsive-design", "relative / absolute / fixed / sticky = position\ninset-0 = all sides 0\ntop-4 / start-4 = offsets\nz-10 = z-index: 10\nmax-w-5xl mx-auto = centered page column"],
9: ["Border radius|border-radius ; Box shadow|box-shadow", "border = 1px\nrounded-lg = radius 0.5rem\nshadow-md = medium shadow\nring-2 = 2px ring (box-shadow)\noutline-2 = outline for focus"],
10: ["Background image|background-image ; Object fit|object-fit", "bg-linear-to-r = linear gradient\nfrom-sky-500 to-indigo-500 = stops\nvia-* = middle stop\nbg-cover bg-center = image fill\nobject-cover = crop an img"],
11: ["Responsive design|responsive-design", "(none) = all screens\nsm: = 40rem (640px)\nmd: = 48rem (768px)\nlg: = 64rem (1024px)\nxl: = 80rem (1280px)\n@container + @md: = container queries"],
12: ["Hover, focus, and other states|hover-focus-and-other-states", "hover: = pointer over\nfocus-visible: = keyboard focus\nactive: = pressed\ndisabled: = disabled control\nfirst: / odd: = position"],
13: ["Hover, focus, and other states|hover-focus-and-other-states", "group + group-hover: = style child from parent\npeer + peer-invalid: = style later sibling\nhas-[input:checked]: = parent reacts to child\n*: = direct children\ndata-[state=open]: = data attribute"],
14: ["Dark mode|dark-mode", "dark: = prefers-color-scheme by default\n@custom-variant dark (&:where(.dark, .dark *)); = toggle by class\ndark:bg-slate-900 = dark background\nscheme-dark = native controls"],
15: ["Transition property|transition-property ; Translate|translate ; Animation|animation", "transition = common properties\nduration-300 = 300ms\nease-out = timing\nhover:-translate-y-1 = lift\nanimate-spin / animate-pulse = built-in\nmotion-reduce: = respect the setting"],
16: ["Adding custom styles|adding-custom-styles", "w-[37rem] = arbitrary value\nbg-[#0f766e] = arbitrary color\n[mask-type:alpha] = arbitrary property\n[&>p]:mt-2 = arbitrary variant\nw-(--my-width) = CSS variable value"],
17: ["Theme variables|theme", "@theme { --color-brand: #0f766e; } = bg-brand, text-brand\n--font-display = font-display\n--breakpoint-3xl = 3xl: variant\n--spacing = base of the spacing scale"],
18: ["Functions and directives|functions-and-directives", "@apply = utilities inside your CSS\n@layer components = reusable classes\n@utility name { … } = custom utility with variants\n@reference = use theme in separate CSS"],
19: ["Hover, focus, and other states|hover-focus-and-other-states ; Appearance|appearance", "placeholder: = placeholder text\ninvalid: / user-invalid: = validation\nchecked: = selected control\naccent-teal-600 = native control color\nfield-sizing-content = textarea grows"],
20: ["Styling with utility classes|styling-with-utility-classes", "components = remove repetition\nmd:grid-cols-3 = plans side by side\nflex-col + mt-auto = button at the bottom\nring-2 ring-teal-600 = highlight a plan"],
},
};
const UI = {
  ar: { label: "في المرجع الرسمي", h: "الأصناف وما تفعله", cls: "الصنف أو الأمر", css: "ما يفعله", open: "الصفحة الرسمية:" },
  en: { label: "In the official docs", h: "Classes and what they do", cls: "Class or command", css: "What it does", open: "Official page:" },
};
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// isolate characters, not elements: the Arabic and English bodies must keep identical tags
// short code stays on one line, so the bidi order never splits across two rows
const arabic = (s) => esc(s).replace(/‹([^›]*)›/g, (_, t) => `\u2066${t.length <= 34 ? t.replace(/ /g, "\u00a0") : t}\u2069`);

function card(track, n, [pages, list], lang) {
  const u = UI[lang];
  const links = pages.split(" ; ").map((p) => { const [t, path] = p.split("|"); return `<a href="${BASE[track]}${path}" target="_blank" rel="noopener noreferrer" dir="ltr">${t}</a>`; }).join(" · ");
  const ar = lang === "ar" ? REF_AR[track][n].split("\n") : null;
  const rows = list.split("\n").map((r, k) => { const i = r.indexOf(" = "); return `<tr><td><code dir="ltr">${esc(r.slice(0, i))}</code></td>${ar ? `<td>${arabic(ar[k])}</td>` : `<td>${esc(r.slice(i + 3))}</td>`}</tr>`; }).join("");
  return `<article class="content-card ref-card"><div class="info-label">${u.label}</div><h2>${u.h}</h2><div class="ref-scroll"><table class="ref-table"><thead><tr><th>${u.cls}</th><th>${u.css}</th></tr></thead><tbody>${rows}</tbody></table></div><p class="ref-links">${u.open} ${links}</p></article>`;
}

export function applyRef(track, lessons) {
  for (const [n, entry] of Object.entries(REF[track])) {
    const l = lessons.find((x) => x.id === `${track}-${String(n).padStart(2, "0")}`);
    if (!l) throw new Error("reference table for unknown lesson " + track + " " + n);
    const body = l.body && typeof l.body === "object" ? l.body : (l.body = { ar: "" });
    const en = typeof body.en === "string" && body.en ? body.en : body.ar;
    body.en = en + card(track, n, entry, "en"); body.ar = body.ar + card(track, n, entry, "ar");
  }
}
