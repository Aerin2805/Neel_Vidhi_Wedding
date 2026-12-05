/* સ્થળ: venue tabs, animated map route, directions and copy address. */
const ROUTES = {
  unava: { path:'M60 150H120V70H285', pin:[285, 70] },
  ramanwadi: { path:'M60 150H120V205H200', pin:[200, 205] }
};
const MAP_LINKS = { unava:CONFIG.MAP_UNAVA, ramanwadi:CONFIG.MAP_RAMANWADI };
const mapCard = select('#map-card');
const mapRoute = select('#map-route');

function positionLabel(label, [x, y], below) {
  label.style.left = `${x / 3.6}%`;
  label.style.top = `${y / 2.4}%`;
  label.style.transform = `translate(${-x / 3.6}%, ${below ? '10px' : 'calc(-100% - 30px)'})`;
}
positionLabel(select('#map-start'), [60, 150], true);

function restartRoute() {
  mapCard.classList.remove('drawing');
  void mapCard.offsetWidth;
  mapCard.classList.add('drawing');
  mapRoute.setCurrentTime?.(0);
}

const venueTabs = Object.entries(CONFIG.venues).map(([key, venue]) => {
  const tab = document.createElement('button');
  tab.className = 'venue-tab';
  tab.id = `venue-tab-${key}`;
  tab.dataset.venue = key;
  tab.setAttribute('role', 'tab');
  tab.setAttribute('aria-controls', 'venue-panel');
  tab.textContent = venue.name;
  tab.addEventListener('click', () => selectVenue(key));
  select('#venue-tabs').append(tab);
  return tab;
});
select('#venue-tabs').setAttribute('aria-label', CONFIG.labels.venueChoice);
select('#venue-tabs').addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const current = venueTabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
  const next = venueTabs[(current + (event.key === 'ArrowRight' ? 1 : -1) + venueTabs.length) % venueTabs.length];
  selectVenue(next.dataset.venue);
  next.focus();
});

function selectVenue(key) {
  const venue = CONFIG.venues[key];
  const route = ROUTES[key] || ROUTES.unava;
  const link = safeUrl(MAP_LINKS[key]);
  venueTabs.forEach(tab => {
    const selected = tab.dataset.venue === key;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });
  select('#venue-panel').setAttribute('aria-labelledby', `venue-tab-${key}`);
  select('#route-glow').setAttribute('d', route.path);
  select('#route-line').setAttribute('d', route.path);
  mapRoute.style.setProperty('--len', select('#route-line').getTotalLength().toFixed(1));
  select('#route-motion').setAttribute('path', route.path);
  select('#map-pin').setAttribute('transform', `translate(${route.pin[0]} ${route.pin[1]})`);
  select('#map-end').textContent = venue.name;
  positionLabel(select('#map-end'), route.pin, false);
  mapCard.href = link;
  mapCard.setAttribute('aria-label', `${venue.name} – ${CONFIG.labels.openMap}`);
  select('#directions').href = link;
  select('#directions').setAttribute('aria-label', `${venue.name} – ${CONFIG.labels.directions}`);
  select('#venue-name').textContent = venue.name;
  select('#venue-occasions').textContent = venue.occasions || '';
  select('#venue-address').textContent = venue.address;
  select('#copy-status').textContent = '';
  if (select('#location').classList.contains('entered')) restartRoute();
}
selectVenue(Object.keys(CONFIG.venues)[0]);

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
    document.body.append(area);
    area.select();
    const copied = document.execCommand('copy');
    area.remove();
    return copied;
  }
}
select('#copy-address').addEventListener('click', async () => {
  const key = venueTabs.find(tab => tab.getAttribute('aria-selected') === 'true').dataset.venue;
  select('#copy-status').textContent = await copyText(CONFIG.venues[key].address) ? CONFIG.labels.copied : CONFIG.labels.copyFailed;
});
