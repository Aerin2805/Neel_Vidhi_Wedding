/* સત્કાર સમારંભ: details, Pratishthan names and sparkles. */
select('#reception-details').append(eventDetails(CONFIG.reception));
appendLines(select('#pratishthan-names'), CONFIG.pratishthan);

[[12, 18], [84, 12], [92, 38], [8, 46], [18, 74], [88, 70], [50, 6], [70, 90], [30, 92], [96, 88], [4, 28], [62, 28]].forEach(([left, top], index) => {
  const sparkle = document.createElement('span');
  sparkle.className = 'sparkle';
  sparkle.style.left = `${left}%`;
  sparkle.style.top = `${top}%`;
  sparkle.style.animationDelay = `${(index * .53) % 3.4}s`;
  if (index % 3 === 0) sparkle.style.width = sparkle.style.height = '6px';
  select('#sparkles').append(sparkle);
});
