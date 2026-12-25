// The links and project disclosures work without JavaScript.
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

  const filters = document.querySelectorAll('.filters button');
  const cards = document.querySelectorAll('.grid .card');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(other => other.setAttribute('aria-pressed', String(button === other)));
    const category = button.dataset.f;
    cards.forEach(card => {
      card.hidden = category !== 'all' && !card.dataset.c.split(' ').includes(category);
    });
  }));

  // Show all project notes in the CV, then restore the reader's selections.
  const openedForPrint = new Set();
  window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.notes:not([open])').forEach(notes => {
      openedForPrint.add(notes);
      notes.open = true;
    });
  });
  window.addEventListener('afterprint', () => {
    openedForPrint.forEach(notes => { notes.open = false; });
    openedForPrint.clear();
  });
  const pdf = document.getElementById('pdfbtn');
  if (window.self !== window.top) pdf.hidden = true;
  else pdf.addEventListener('click', () => window.print());
  document.getElementById('year').textContent = String(new Date().getFullYear());
}
