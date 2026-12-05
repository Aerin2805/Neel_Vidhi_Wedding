/* Closing: Snehadhin, Nimantrak, phone, call and WhatsApp links. */
appendLines(select('#snehadhin-names'), CONFIG.snehadhin);
appendLines(select('#host-names'), CONFIG.hosts);

const phoneDigits = CONFIG.phone.replace(/\D/g, '');
select('#host-phone').textContent = `${CONFIG.labels.phonePrefix} ${gujaratiDigits(phoneDigits.replace(/^(\d{5})(\d{5})$/, '$1 $2'))}`;
select('#call-button').href = `tel:+91${phoneDigits}`;
select('#call-button').setAttribute('aria-label', `${CONFIG.labels.call}: ${gujaratiDigits(phoneDigits)}`);
select('#whatsapp-button').href = `https://wa.me/${CONFIG.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;

const studio = CONFIG.studio;
function trackedUrl(url) {
  const safe = safeUrl(url);
  if (safe === '#') return '';
  const link = new URL(safe);
  link.searchParams.set('utm_source', 'wedding-invitation');
  link.searchParams.set('utm_medium', 'footer');
  link.searchParams.set('utm_campaign', studio.campaign);
  return link.href;
}
function openInNewTab(anchor, href) {
  anchor.href = href;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
}
const studioWebsite = trackedUrl(studio.url);
if (studioWebsite) openInNewTab(select('#studio-link'), studioWebsite);

const studioWhatsapp = studio.whatsapp.replace(/\D/g, '');
const studioInstagram = studio.instagram.replace(/^@/, '').replace(/[^\w.]/g, '');
const STUDIO_ICONS = {
  website: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
  whatsapp: '<path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 0 1-2.8-2.8l.9-1-1-2z"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/>'
};
[
  ['website', studioWebsite],
  ['whatsapp', studioWhatsapp && `https://wa.me/${studioWhatsapp}?text=${encodeURIComponent(studio.whatsappMessage)}`],
  ['instagram', studioInstagram && `https://www.instagram.com/${studioInstagram}/`]
].filter(([, href]) => href).forEach(([type, href]) => {
  const link = document.createElement('a');
  link.className = 'credit-link';
  link.innerHTML = `${svgIcon(STUDIO_ICONS[type])}<span></span>`;
  link.querySelector('span').textContent = studio.labels[type];
  link.setAttribute('aria-label', `${studio.name} – ${studio.labels[type]}`);
  openInNewTab(link, href);
  select('#studio-links').append(link);
  select('#studio-contact').hidden = false;
});
