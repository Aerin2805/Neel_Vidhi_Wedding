/* Page orchestration: reveal-on-scroll, off-screen pausing, parallax, progress line and garland swing. */
scatterDust(select('#page-dust'), 10, .55);

const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  entry.target.classList.toggle('offscreen', !entry.isIntersecting);
  entry.target.querySelectorAll('svg.map-route').forEach(svg => entry.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations());
  if (entry.target.id === 'save-date') {
    if (entry.isIntersecting && !document.hidden) startCountdown();
    else stopCountdown();
  }
}), { threshold:.02 });
document.querySelectorAll('main section').forEach(section => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (!entry.isIntersecting) return;
  entry.target.classList.add('entered');
  revealObserver.unobserve(entry.target);
  if (entry.target.id === 'location') restartRoute();
  if (entry.target.id === 'closing') setTimeout(() => burst(22), 700);
}), { threshold:.18 });
document.querySelectorAll('[data-reveal]').forEach(section => revealObserver.observe(section));

document.addEventListener('visibilitychange', () => {
  document.querySelectorAll('.ambient,.garlands,.particles').forEach(element => element.classList.toggle('offscreen', document.hidden));
  const rect = select('#save-date').getBoundingClientRect();
  if (!document.hidden && rect.top < innerHeight && rect.bottom > 0) startCountdown();
  else stopCountdown();
});

const edgeFlowers = [...document.querySelectorAll('.edge-flower')];
const progressBar = select('#scroll-progress');
let parallaxFrame = null;
window.addEventListener('scroll', () => {
  if (parallaxFrame !== null) return;
  parallaxFrame = requestAnimationFrame(() => {
    edgeFlowers.forEach((flower, index) => {
      const shift = Math.sin(scrollY / 500 + index) * 18;
      flower.style.transform = `translate3d(0,${shift.toFixed(1)}px,0) rotate(${(shift / 3).toFixed(1)}deg) scale(${(1 + Math.min(scrollY / 20000, .07)).toFixed(3)})`;
    });
    const scrollable = document.documentElement.scrollHeight - innerHeight;
    progressBar.style.transform = `scaleX(${scrollable > 0 ? Math.min(1, scrollY / scrollable).toFixed(4) : 0})`;
    parallaxFrame = null;
  });
}, { passive:true });

const marigolds = [...document.querySelectorAll('.marigold')];
let swing = 0, swingVelocity = 0, swingFrame = null, lastScrollY = scrollY;
function swingStep() {
  swingVelocity = (swingVelocity - swing * .06) * .92;
  swing = Math.max(-12, Math.min(12, swing + swingVelocity));
  marigolds.forEach(marigold => marigold.style.transform = `rotate(${swing.toFixed(2)}deg)`);
  swingFrame = Math.abs(swing) > .05 || Math.abs(swingVelocity) > .05 ? requestAnimationFrame(swingStep) : null;
}
window.addEventListener('scroll', () => {
  const delta = scrollY - lastScrollY;
  lastScrollY = scrollY;
  swingVelocity += Math.max(-1.4, Math.min(1.4, delta * .04));
  if (swingFrame === null) swingFrame = requestAnimationFrame(swingStep);
}, { passive:true });

prepare();
