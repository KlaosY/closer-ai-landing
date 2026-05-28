/* =====================================================
   Closer — frontend interactions
   - Animated counter
   - Live feed: prepend new "AI activity" events
   ===================================================== */

(() => {
  'use strict';

  // ---------- Counter that ticks up ----------
  const counter = document.getElementById('counter');
  if (counter) {
    let value = 1247;
    setInterval(() => {
      // Sometimes increment by 1, sometimes by 2 — feels organic
      value += Math.random() > 0.7 ? 2 : 1;
      counter.textContent = value.toLocaleString('en-US');
    }, 2400);
  }

  // ---------- Live feed events ----------
  const feed = document.getElementById('feed');
  if (!feed) return;

  const companies = [
    'Loopwave', 'Northbeam', 'Stackline', 'Acme Corp', 'Ardent & Co.',
    'Tideglass', 'Ferrocast', 'Helix Labs', 'Brightwave', 'Quantum Mile'
  ];

  const names = [
    'Sarah K.', 'Marcus R.', 'Anya V.', 'Maya C.', 'David L.',
    'Elena P.', 'Tom H.', 'Priya N.', 'Lucas B.', 'Jin K.'
  ];

  const languages = ['english', 'français', 'deutsch', 'español', '日本語', 'português'];

  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const pad = (n) => String(n).padStart(2, '0');

  const eventTemplates = [
    () => {
      const score = Math.floor(Math.random() * 4) + 7; // 7..10
      return {
        html: `<p><span class="tag tag--lead">LEAD</span> ${pick(companies)} · qualified · BANT ${score}/10</p>`,
        highlight: false,
      };
    },
    () => ({
      html: `<p>Drafted reply in <em>${pick(languages)}</em> · sent</p>`,
      highlight: false,
    }),
    () => {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
      const hour = Math.floor(Math.random() * 6) + 9;
      const min = pick(['00', '15', '30', '45']);
      return {
        html: `<p><span class="tag tag--meeting">BOOKED</span> ${pick(days)} ${hour}:${min} ${hour < 12 ? 'AM' : 'PM'} · ${pick(names)} · ${pick(companies)}</p>`,
        highlight: true,
      };
    },
    () => ({
      html: `<p>Following up · ${pick(['2nd', '3rd', '4th'])} touch · ${pick(companies)}</p>`,
      highlight: false,
    }),
  ];

  let lastTime = new Date();

  const addEvent = () => {
    // Increment time by 5-20 seconds
    lastTime = new Date(lastTime.getTime() + (5 + Math.random() * 15) * 1000);
    const timeStr = `${pad(lastTime.getHours() % 24)}:${pad(lastTime.getMinutes())}:${pad(lastTime.getSeconds())}`;

    const template = pick(eventTemplates);
    const evt = template();

    const li = document.createElement('li');
    li.className = 'feed__item' + (evt.highlight ? ' feed__item--highlight' : '');
    li.innerHTML = `<time>${timeStr}</time><div>${evt.html}</div>`;

    feed.insertBefore(li, feed.firstChild);

    // Trim to keep height stable
    while (feed.children.length > 7) {
      feed.removeChild(feed.lastChild);
    }
  };

  // Start adding new events after initial render
  setTimeout(() => {
    setInterval(addEvent, 3800);
  }, 2000);
})();
