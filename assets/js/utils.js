/* Shared helpers used by every section. */
const select = selector => document.querySelector(selector);
const gujaratiDigits = value => String(value).replace(/\d/g, digit => '૦૧૨૩૪૫૬૭૮૯'[Number(digit)]);
const displayDate = date => gujaratiDigits(date.split('-').reverse().join('-'));
const wait = milliseconds => new Promise(resolve => setTimeout(resolve, milliseconds));
const safeUrl = url => /^https?:\/\//i.test(url) ? url : '#';
const svgIcon = (paths, viewBox = '0 0 24 24') => `<svg viewBox="${viewBox}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

const ROW_ICONS = {
  date: '<rect x="4" y="6" width="16" height="14" rx="2"/><path d="M8 4v4m8-4v4M4 11h16"/>',
  time: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  place: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'
};

function appendLines(container, lines) {
  lines.forEach(text => {
    const line = document.createElement('p');
    line.textContent = text;
    container.append(line);
  });
}

function eventDetails(event) {
  const fragment = document.createDocumentFragment();
  const list = document.createElement('dl');
  list.className = 'event-details';
  [['date', CONFIG.labels.dayDate, `${event.day} · ${displayDate(event.date)}`], ['time', CONFIG.labels.time, event.time], ['place', CONFIG.labels.place, event.place]].forEach(([icon, label, value]) => {
    const row = document.createElement('div');
    row.className = 'detail-row';
    row.innerHTML = `<dt>${svgIcon(ROW_ICONS[icon])}<span class="sr-only"></span></dt><dd></dd>`;
    row.querySelector('.sr-only').textContent = label;
    row.querySelector('dd').textContent = value;
    list.append(row);
  });
  fragment.append(list);
  if (event.invitee?.trim()) {
    const invitee = document.createElement('p');
    invitee.className = 'invitee-line';
    invitee.textContent = `${CONFIG.labels.invitee}: ${event.invitee.trim()}`;
    fragment.append(invitee);
  }
  return fragment;
}

function burst(count = 25, confetti = false) {
  const container = select('#particles');
  for (let index = 0; index < count; index++) {
    const petal = document.createElement('i');
    petal.className = `petal${confetti && index % 3 === 0 ? ' confetti' : ''}`;
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty('--duration', `${3.5 + Math.random() * 3}s`);
    petal.style.setProperty('--drift', `${Math.random() * 140 - 70}px`);
    petal.style.setProperty('--spin', `${Math.random() * 540 - 270}deg`);
    petal.style.animationDelay = `${Math.random() * .8}s`;
    petal.addEventListener('animationend', () => petal.remove(), { once:true });
    container.append(petal);
  }
}

function scatterDust(container, count, strength) {
  for (let index = 0; index < count; index++) {
    const dust = document.createElement('i');
    const size = (2 + Math.random() * 4).toFixed(1);
    dust.className = 'dust';
    dust.style.cssText = `left:${(Math.random() * 100).toFixed(1)}%;width:${size}px;height:${size}px;--t:${(8 + Math.random() * 8).toFixed(1)}s;--delay:${(-Math.random() * 14).toFixed(1)}s;--x:${(Math.random() * 60 - 30).toFixed(0)}px;--o:${((.4 + Math.random() * .6) * strength).toFixed(2)}`;
    container.append(dust);
  }
}

document.querySelectorAll('[data-text]').forEach(element => {
  element.textContent = element.dataset.text.split('.').reduce((value, key) => value[key], CONFIG);
});
document.querySelectorAll('[data-date]').forEach(element => element.textContent = displayDate(CONFIG.wedding.date));
document.title = `${CONFIG.couple.groomShort} અને ${CONFIG.couple.brideShort} | ${CONFIG.labels.wedding}`;
