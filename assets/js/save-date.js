/* Save the Date: pull-to-unroll scroll, live countdown and calendar (.ics) with every function. */
const widget = select('#scroll-widget');
const pull = select('#scroll-pull');
let pullStartY = null;
let dragged = false;
let scrollOpened = false;

function openScroll() {
  if (scrollOpened) return;
  scrollOpened = true;
  widget.classList.remove('dragging');
  widget.style.setProperty('--unroll', 1);
  widget.classList.add('opened');
  pull.setAttribute('aria-expanded', 'true');
  select('#scroll-paper').inert = false;
  select('#scroll-paper').setAttribute('aria-hidden', 'false');
  burst(30, true);
}
pull.addEventListener('pointerdown', event => {
  if (scrollOpened) return;
  pullStartY = event.clientY;
  dragged = false;
  pull.setPointerCapture(event.pointerId);
});
pull.addEventListener('pointermove', event => {
  if (pullStartY === null || scrollOpened) return;
  const distance = Math.max(0, event.clientY - pullStartY);
  if (distance > 5) dragged = true;
  widget.classList.add('dragging');
  widget.style.setProperty('--unroll', Math.min(1, distance / 150));
});
pull.addEventListener('pointerup', event => {
  if (pullStartY === null) return;
  const distance = event.clientY - pullStartY;
  pullStartY = null;
  widget.classList.remove('dragging');
  if (distance > 35 || !dragged) openScroll();
  else widget.style.setProperty('--unroll', 0);
});
pull.addEventListener('pointercancel', () => {
  pullStartY = null;
  widget.classList.remove('dragging');
  if (!scrollOpened) widget.style.setProperty('--unroll', 0);
});
pull.addEventListener('click', () => { if (!dragged) openScroll(); });

const countdownTarget = new Date(CONFIG.wedding.target).getTime();
const countdownElement = select('#countdown');
const countdownNumbers = ['days', 'hours', 'minutes', 'seconds'].map((key, index) => {
  if (index) {
    const separator = document.createElement('span');
    separator.className = 'sep';
    separator.setAttribute('aria-hidden', 'true');
    separator.textContent = '·';
    countdownElement.append(separator);
  }
  const part = document.createElement('span');
  const number = document.createElement('b');
  part.append(number, CONFIG.labels[key]);
  countdownElement.append(part);
  return number;
});
let countdownTimer = null;
function updateCountdown() {
  const remaining = Math.max(0, Math.floor((countdownTarget - Date.now()) / 1000));
  if (!remaining) {
    countdownElement.textContent = CONFIG.labels.arrived;
    stopCountdown();
    return;
  }
  [Math.floor(remaining / 86400), Math.floor(remaining / 3600) % 24, Math.floor(remaining / 60) % 60, remaining % 60]
    .forEach((value, index) => countdownNumbers[index].textContent = gujaratiDigits(index ? String(value).padStart(2, '0') : value));
}
function startCountdown() {
  stopCountdown();
  updateCountdown();
  countdownTimer = setInterval(updateCountdown, 1000);
}
function stopCountdown() {
  clearInterval(countdownTimer);
  countdownTimer = null;
}
updateCountdown();

const escapeICS = value => String(value).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
const utcStamp = date => date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
function foldICS(line) {
  const encoder = new TextEncoder();
  let result = '', chunk = '', size = 0;
  for (const character of line) {
    const length = encoder.encode(character).length;
    if (size + length > 75) { result += chunk + '\r\n'; chunk = ' '; size = 1; }
    chunk += character;
    size += length;
  }
  return result + chunk;
}
function calendarContent() {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Neel Vidhi//Wedding Invitation//GU', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  [...CONFIG.functions, CONFIG.reception].forEach((event, index) => {
    lines.push('BEGIN:VEVENT', `UID:neel-vidhi-${event.date}-${index}@wedding.local`, `DTSTAMP:${utcStamp(new Date())}`,
      `DTSTART:${utcStamp(new Date(`${event.date}T${event.start}:00+05:30`))}`,
      `DTEND:${utcStamp(new Date(`${event.date}T${event.end}:00+05:30`))}`,
      `SUMMARY:${escapeICS(event.name)}`, `LOCATION:${escapeICS(event.place)}`,
      `DESCRIPTION:${escapeICS(`${CONFIG.couple.groomShort} અને ${CONFIG.couple.brideShort}\n${event.day} · ${event.time}${event.invitee ? '\nઆમંત્રિત: ' + event.invitee : ''}`)}`, 'END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  return lines.map(foldICS).join('\r\n') + '\r\n';
}
select('#calendar-button').addEventListener('click', () => {
  try {
    const url = URL.createObjectURL(new Blob([calendarContent()], { type:'text/calendar;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'નીલ-વિધી-શુભ-લગ્ન.ics';
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    select('#calendar-status').textContent = CONFIG.labels.calendarDone;
  } catch {
    select('#calendar-status').textContent = CONFIG.labels.calendarError;
  }
});
