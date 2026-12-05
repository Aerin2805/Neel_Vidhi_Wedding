/* શુભ પ્રસંગો: looping 3D carousel, one card per swipe. */
const EVENT_ICONS = {
  sthapan: '<path d="M7 25q13 11 26 0z" fill="currentColor" stroke="none"/><path d="M5 25h30"/><path class="ic-flame" d="M20 7q6 8 0 15q-6-7 0-15z" fill="#f2a33a" stroke="none"/>',
  matli: '<path d="M11 19h18q2 14-9 16-11-2-9-16zM9 19h22"/><path class="ic-steam" d="M16 15q-3-3 0-6t0-6M24 15q-3-3 0-6t0-6"/>',
  geet: '<g class="ic-note"><path d="M13 30V12l15-4v18"/><circle cx="10" cy="30" r="3.2" fill="currentColor"/><circle cx="25" cy="26" r="3.2" fill="currentColor"/></g>',
  jaan: '<g class="ic-bob"><path d="M12 35l2-10q-5-7 2-15l3-5 2 4q9 1 13 10l2 6-4 2-6-4-3 12z"/><path d="M19 11l7 6"/></g>',
  hastmelap: '<circle class="ic-ring-left" cx="15" cy="23" r="8"/><circle class="ic-ring-right" cx="25" cy="23" r="8"/><path d="M20 6l2.5 4-2.5 3-2.5-3z" fill="currentColor"/>',
  bhojan: '<g class="ic-spin"><circle cx="20" cy="20" r="14"/><circle cx="20" cy="12" r="3"/><circle cx="27" cy="22" r="3"/><circle cx="13" cy="22" r="3"/><circle cx="20" cy="27" r="2"/></g>'
};

const stage = select('#carousel-stage');
const eventCount = CONFIG.functions.length;
const totalLabel = gujaratiDigits(eventCount);
let carouselIndex = 0;
let carouselSwipe = null;
let suppressCardClick = false;

const cardOffset = index => {
  const offset = ((index - carouselIndex) % eventCount + eventCount) % eventCount;
  return offset > eventCount / 2 ? offset - eventCount : offset;
};

const eventCards = CONFIG.functions.map((event, index) => {
  const scene = EVENT_ICONS[event.scene] ? event.scene : 'sthapan';
  const card = document.createElement('article');
  card.className = 'event-card';
  card.setAttribute('role', 'group');
  card.setAttribute('aria-roledescription', CONFIG.labels.event);
  card.setAttribute('aria-label', `${gujaratiDigits(index + 1)} / ${totalLabel}: ${event.name}`);
  card.innerHTML = `<div class="card-inner"><img class="card-scene" data-art="scene-${scene}" alt="" draggable="false"><div class="card-panel"><span class="card-icon">${svgIcon(EVENT_ICONS[scene], '0 0 40 40')}</span><p class="card-number"></p><h3 class="card-title"></h3></div></div>`;
  card.querySelector('.card-number').textContent = `${CONFIG.labels.event} ${gujaratiDigits(index + 1)}`;
  card.querySelector('.card-title').textContent = event.name;
  card.querySelector('.card-panel').append(eventDetails(event));
  card.addEventListener('click', () => {
    if (suppressCardClick) { suppressCardClick = false; return; }
    moveCarousel(cardOffset(index));
  });
  stage.append(card);
  const dot = document.createElement('button');
  dot.className = 'carousel-dot';
  dot.setAttribute('aria-label', `${CONFIG.labels.event} ${gujaratiDigits(index + 1)}: ${event.name}`);
  dot.addEventListener('click', () => moveCarousel(cardOffset(index)));
  select('#carousel-dots').append(dot);
  return card;
});

function renderCarousel() {
  eventCards.forEach((card, index) => {
    const offset = cardOffset(index);
    const distance = Math.abs(offset);
    card.style.transform = `translateX(var(--drag)) translate3d(${offset * 74}%,0,${-distance * 150}px) rotateY(${-offset * 24}deg)`;
    card.style.opacity = distance > 1 ? 0 : distance ? .78 : 1;
    card.style.zIndex = 10 - distance;
    card.style.pointerEvents = distance > 1 ? 'none' : '';
    card.classList.toggle('side', distance === 1);
    card.setAttribute('aria-hidden', String(distance !== 0));
  });
  [...select('#carousel-dots').children].forEach((dot, index) => dot.setAttribute('aria-current', String(index === carouselIndex)));
  select('#carousel-status').textContent = `${gujaratiDigits(carouselIndex + 1)} / ${totalLabel}`;
}

function moveCarousel(step) {
  if (!step) return;
  carouselIndex = (carouselIndex + step + eventCount) % eventCount;
  select('#swipe-hint').classList.add('used');
  renderCarousel();
}

select('#carousel-previous').addEventListener('click', () => moveCarousel(-1));
select('#carousel-next').addEventListener('click', () => moveCarousel(1));
stage.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); moveCarousel(-1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); moveCarousel(1); }
});
stage.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  suppressCardClick = false;
  carouselSwipe = { x:event.clientX, y:event.clientY, id:event.pointerId, horizontal:null };
});
stage.addEventListener('pointermove', event => {
  if (!carouselSwipe || event.pointerId !== carouselSwipe.id) return;
  const dx = event.clientX - carouselSwipe.x;
  const dy = event.clientY - carouselSwipe.y;
  if (carouselSwipe.horizontal === null && Math.hypot(dx, dy) > 8) {
    carouselSwipe.horizontal = Math.abs(dx) > Math.abs(dy);
    if (carouselSwipe.horizontal) {
      stage.setPointerCapture(event.pointerId);
      stage.classList.add('dragging');
    }
  }
  if (carouselSwipe.horizontal) stage.style.setProperty('--drag', `${dx * .45}px`);
});
function endSwipe(event, cancelled) {
  if (!carouselSwipe || event.pointerId !== carouselSwipe.id) return;
  const dx = event.clientX - carouselSwipe.x;
  const horizontal = carouselSwipe.horizontal;
  carouselSwipe = null;
  stage.classList.remove('dragging');
  stage.style.setProperty('--drag', '0px');
  if (horizontal) suppressCardClick = true;
  if (!cancelled && horizontal && Math.abs(dx) > 40) moveCarousel(dx < 0 ? 1 : -1);
}
stage.addEventListener('pointerup', event => endSwipe(event, false));
stage.addEventListener('pointercancel', event => endSwipe(event, true));
renderCarousel();
