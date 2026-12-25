// ─────────────────────────────────────────────────────────────────────────────
// PAYMENT METHODS: edit this list to add, remove or update ways to pay.
//   address: ""      → the card shows "Details on your invoice"
//   qr: false        → no QR button (e.g. for a Pay ID)
// Copy a line to add another network, e.g. USDT on BEP-20.
// ─────────────────────────────────────────────────────────────────────────────
const PAYMENTS = [
  { symbol: "₮", name: "USDT", network: "TRC-20 · Tron network", address: "TLf9qkWBBxH1NPVQFg2ZzcxZrsbCy7p31T", color: "#26A17B" },
  { symbol: "◎", name: "Solana", network: "SOL · USDC · USDT (SPL)", address: "6EMFdzT9K9E25ZgvyDDKdjMANLvgW1habY3zofTnFsBQ", color: "#9945FF" },
  { symbol: "₿", name: "Bitcoin", network: "BTC network", address: "15TnWYZySMC8KHuoAWQQsMAKJWts8g8fua", color: "#F7931A" },
  { symbol: "Ξ", name: "Ethereum", network: "ETH · ERC-20 tokens", address: "0xdbAB2a1c7FaAC113384741BB7769BE1E023C2109", color: "#627EEA" },
  { symbol: "B", name: "Binance Pay", network: "Pay ID · instant, off-chain", address: "STINGER961", color: "#F0B90B", qr: false },
  { symbol: "W", name: "Whish Money", network: "Lebanon", address: "", color: "#E4007C" },
];
const CONTACT_FOR_DETAILS = "https://t.me/Stingerr961";

// ─────────────────────────────────────────────────────────────────────────────

const el = (tag, cls, text) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
};

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = el("textarea"); ta.value = text; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta);
    ta.select(); const ok = document.execCommand("copy"); ta.remove(); return ok;
  }
}

function qrSvg(text) {
  if (typeof qrcode !== "function") return null;
  const qr = qrcode(0, "M");
  qr.addData(text); qr.make();
  const n = qr.getModuleCount(), m = 2, size = n + m * 2;
  let d = "";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + m} ${r + m}h1v1h-1z`;
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${size} ${size}`); svg.setAttribute("shape-rendering", "crispEdges");
  svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "QR code");
  const bg = document.createElementNS(ns, "rect"); bg.setAttribute("width", size); bg.setAttribute("height", size); bg.setAttribute("fill", "#fff");
  const p = document.createElementNS(ns, "path"); p.setAttribute("d", d); p.setAttribute("fill", "#0B0D11");
  svg.append(bg, p);
  return svg;
}

function renderPayments() {
  const list = document.getElementById("payList");
  if (!list) return;
  const dlg = document.getElementById("qrDialog");
  PAYMENTS.forEach((p) => {
    const card = el("article", "paycard");
    const icon = el("span", "paycard__icon", p.symbol);
    icon.style.setProperty("--c", p.color || "#F4B400");
    const head = el("div", "paycard__head");
    const title = el("div");
    title.append(el("h3", null, p.name), el("p", "paycard__net", p.network));
    head.append(icon, title);
    card.append(head);

    if (p.address) {
      card.append(el("code", "paycard__addr", p.address));
      const row = el("div", "paycard__actions");
      const copy = el("button", "btn btn--sm", "Copy");
      copy.type = "button";
      copy.setAttribute("aria-label", `Copy ${p.name} ${p.network} address`);
      copy.addEventListener("click", async () => {
        const ok = await copyText(p.address);
        copy.textContent = ok ? "Copied ✓" : "Press Ctrl+C";
        setTimeout(() => (copy.textContent = "Copy"), 1600);
      });
      row.append(copy);
      if (p.qr !== false) {
        const qrBtn = el("button", "btn btn--sm btn--ghost", "QR");
        qrBtn.type = "button";
        qrBtn.setAttribute("aria-label", `Show QR code for ${p.name}`);
        qrBtn.addEventListener("click", () => {
          const box = document.getElementById("qrCode");
          box.replaceChildren(qrSvg(p.address) || el("p", null, "QR unavailable, use Copy instead."));
          document.getElementById("qrTitle").textContent = p.name;
          document.getElementById("qrNet").textContent = p.network;
          document.getElementById("qrAddr").textContent = p.address;
          if (dlg && dlg.showModal) dlg.showModal();
        });
        row.append(qrBtn);
      }
      card.append(row);
    } else {
      card.classList.add("paycard--soon");
      card.append(el("p", "paycard__addr paycard__addr--muted", "Details on your invoice"));
      const ask = el("a", "btn btn--sm btn--ghost", "Ask for details");
      ask.href = CONTACT_FOR_DETAILS;
      const row = el("div", "paycard__actions"); row.append(ask); card.append(row);
    }
    list.append(card);
  });
  if (dlg) dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
}

// Brief form → prefilled email (static hosting, no backend needed)
function initBrief() {
  const form = document.getElementById("briefForm");
  const need = document.getElementById("needSelect");
  document.querySelectorAll("[data-need]").forEach((a) =>
    a.addEventListener("click", () => {
      if (!need) return;
      const opt = [...need.options].find((o) => o.text === a.dataset.need);
      if (opt) need.value = opt.value;
    })
  );
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const subject = `${d.need}: ${d.company || d.name}`;
    const body = [
      `Name: ${d.name}`,
      `Company / website: ${d.company || "-"}`,
      `Need: ${d.need}`,
      `Budget: ${d.budget}`,
      `Timeline: ${d.timeline}`,
      "",
      d.task,
    ].join("\n");
    window.location.href = `mailto:naghiayman@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

renderPayments();
initBrief();

// Shared appearance preference and Beirut dial for the two public pages.
{
  const header = document.querySelector('.nav');
  const menu = document.getElementById('menu');
  const nav = document.getElementById('sections');
  const theme = document.getElementById('theme');
  const root = document.documentElement;

  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
  };
  header.classList.add('enhanced');
  menu.hidden = false;
  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    setMenu(open);
    if (open) nav.querySelector('a').focus({ preventScroll: true });
  });
  document.addEventListener('click', (event) => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  header.addEventListener('focusout', (event) => {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      menu.focus();
    }
  });
  window.matchMedia('(max-width: 940px)').addEventListener('change', () => setMenu(false));

  theme.hidden = false;
  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'light'));
  theme.addEventListener('click', () => {
    const light = root.dataset.theme !== 'light';
    root.dataset.theme = light ? 'light' : 'dark';
    theme.setAttribute('aria-pressed', String(light));
    try { localStorage.setItem('stinger.theme', root.dataset.theme); } catch {}
  });

  // One update per minute, with local daylight saving time handled by Intl.
  const clock = document.getElementById('beirut');
  const marker = document.getElementById('minute');
  const localTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Beirut', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  let timer;
  function showTime() {
    clearTimeout(timer);
    if (document.hidden) return;
    const now = new Date();
    const label = localTime.format(now);
    clock.dateTime = label;
    clock.textContent = label;
    clock.parentElement.setAttribute('aria-label', 'Beirut time ' + label);
    marker.setAttribute('transform', 'rotate(' + now.getUTCMinutes() * 6 + ' 130 130)');
    timer = setTimeout(showTime, 60000 - now.getTime() % 60000);
  }
  showTime();
  document.addEventListener('visibilitychange', showTime);

  const links = [...nav.querySelectorAll('a')];
  const sections = [...document.querySelectorAll('main section')];
  let current = null;
  function highlight() {
    let visible;
    for (const section of sections) {
      if (section.getBoundingClientRect().top <= header.offsetHeight + 50) visible = section.id;
    }
    if (visible === current) return;
    current = visible;
    for (const link of links) {
      if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  highlight();
  window.addEventListener('scroll', highlight, { passive: true });
  window.addEventListener('resize', highlight);
}
