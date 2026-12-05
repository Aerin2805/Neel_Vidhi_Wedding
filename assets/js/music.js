/* Background music: soft fade-in, loop, play/pause; a missing file fails silently. */
let audio = null;
let audioFailed = false;
let fadeFrame = 0;

function musicState() {
  const playing = Boolean(audio && !audio.paused && !audioFailed);
  const button = select('#music-button');
  const label = audioFailed ? CONFIG.labels.musicUnavailable : playing ? CONFIG.labels.musicPause : CONFIG.labels.musicPlay;
  button.setAttribute('aria-label', label);
  button.title = label;
  button.setAttribute('aria-pressed', String(playing));
  button.setAttribute('aria-disabled', String(audioFailed));
  button.classList.toggle('playing', playing);
}

async function playMusic() {
  if (audioFailed) return;
  if (!audio) {
    audio = new Audio(CONFIG.MUSIC_URL);
    audio.loop = true;
    audio.preload = 'none';
    audio.addEventListener('error', () => { audioFailed = true; cancelAnimationFrame(fadeFrame); musicState(); });
    audio.addEventListener('pause', musicState);
    audio.addEventListener('playing', musicState);
  }
  cancelAnimationFrame(fadeFrame);
  audio.volume = 0;
  try {
    await audio.play();
    const start = performance.now();
    const fade = now => {
      if (audio.paused || audioFailed) return;
      audio.volume = Math.min(.22, (now - start) / 3500 * .22);
      if (audio.volume < .22) fadeFrame = requestAnimationFrame(fade);
    };
    fadeFrame = requestAnimationFrame(fade);
  } catch (error) {
    if (error.name === 'NotSupportedError') audioFailed = true;
    musicState();
  }
}

select('#music-button').addEventListener('click', () => {
  if (audio && !audio.paused) {
    cancelAnimationFrame(fadeFrame);
    audio.pause();
  } else {
    playMusic();
  }
});
