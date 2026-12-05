/* Loader, straight 3D book opening and the first page. */
['groom', 'bride'].forEach(person => {
  appendLines(select(`#${person}-parents`), CONFIG.couple[`${person}Parents`]);
  select(`#${person}-name`).setAttribute('aria-label', CONFIG.couple[person]);
});
select('#open-book').setAttribute('aria-label', CONFIG.labels.open);
scatterDust(select('#opening-dust'), 18, 1);

function fitFirstPage() {
  const page = select('#first-page');
  const content = select('#page-content');
  content.style.transform = '';
  const style = getComputedStyle(page);
  const available = page.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
  content.style.transform = `scale(${Math.min(1, available / content.scrollHeight)})`;
}
new ResizeObserver(fitFirstPage).observe(select('#first-page'));
document.fonts.addEventListener('loadingdone', fitFirstPage);

async function prepare() {
  const fonts = Promise.all([
    document.fonts.load('400 42px "Noto Serif Gujarati"', 'ચિ. નીલ વિધી શ્રી'),
    document.fonts.load('400 12px "Hind Vadodara"', CONFIG.invite)
  ]).then(() => document.fonts.ready).catch(() => {});
  await Promise.all([prepareArt().catch(() => {}), Promise.race([fonts, wait(9000)])]);
  select('#loader').hidden = true;
  select('#open-hint').hidden = false;
  select('#open-book').disabled = false;
  fitFirstPage();
}

function typeName(element, text, delay) {
  if (!Intl.Segmenter) { element.textContent = text; return; }
  // Grapheme segments keep Gujarati conjuncts and matras intact while typing.
  const segments = [...new Intl.Segmenter('gu', { granularity:'grapheme' }).segment(text)];
  element.textContent = '';
  segments.forEach(({ segment }, index) => {
    const letter = document.createElement('span');
    letter.className = 'name-letter';
    letter.textContent = segment;
    letter.setAttribute('aria-hidden', 'true');
    letter.style.animationDelay = `${delay + index * .14}s`;
    element.append(letter);
  });
}

let opened = false;
function openBook() {
  if (opened || select('#open-book').disabled) return;
  opened = true;
  select('#open-book').disabled = true;
  select('#open-hint').disabled = true;
  select('#book').classList.add('open');
  select('#opening').classList.add('zooming');
  select('#opening-footer').style.opacity = 0;
  playMusic();
  setTimeout(() => {
    select('#opening').classList.add('dismissed');
    select('#opening').inert = true;
    select('#invitation').inert = false;
    document.body.classList.remove('locked');
    select('.ambient').classList.add('bloomed');
    typeName(select('#groom-name'), CONFIG.couple.groom, .75);
    typeName(select('#bride-name'), CONFIG.couple.bride, 2.3);
    select('#first-page').classList.add('entered');
    select('#music-button').hidden = false;
    musicState();
    burst();
    fitFirstPage();
    select('#groom-name').tabIndex = -1;
    select('#groom-name').focus({ preventScroll:true });
  }, 1350);
  setTimeout(() => select('#opening').hidden = true, 2300);
}
select('#open-book').addEventListener('click', openBook);
select('#open-hint').addEventListener('click', openBook);
