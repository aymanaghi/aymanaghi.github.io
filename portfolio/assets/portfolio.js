// Ayman Naghi portfolio — small progressive enhancements only. The page works without JS.
{
  // Project filters (More work on GitHub)
  const buttons = document.querySelectorAll('.filters button');
  const cards = document.querySelectorAll('.grid .card');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const f = btn.dataset.f;
      cards.forEach((c) => { c.hidden = !(f === 'all' || c.dataset.c.split(' ').includes(f)); });
    });
  });
  // Show every card again when printing the CV
  window.addEventListener('beforeprint', () => cards.forEach((c) => { c.hidden = false; }));

  // CV button prints a compact CV via the print stylesheet. Hidden inside embedded viewers where print is blocked.
  const pdf = document.getElementById('pdfbtn');
  let framed = false;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  if (pdf) {
    if (framed) pdf.hidden = true;
    else pdf.addEventListener('click', () => window.print());
  }

  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
}
