/* ---------- audio ---------- */

function stopAudio() {
  if (audio) {
    try {
      audio.pause();
    } catch (e) {
      /* nada */
    }
  }
  audio = null;
  audioKey = null;
}

function updateAudioUI(playing) {
  document.querySelectorAll('[data-action="play-audio"]').forEach((btn) => {
    const isCurrent = audioKey && btn.dataset.audioKey === audioKey;
    const on = Boolean(isCurrent && playing);
    btn.innerHTML = on ? ICON.pause : ICON.play;
    const base = btn.dataset.label || 'Escuchar';
    btn.setAttribute('aria-label', on ? 'Pausar' : base);
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
}

function setProgress(pct) {
  const bar = document.querySelector('.listen-progress i');
  if (bar) bar.style.width = pct + '%';
}

function toggleAudio(btn) {
  const slug = btn.dataset.slug;
  const ctx = btn.dataset.ctx || 'app';
  const key = ctx + ':' + slug;
  const b = bySlug[slug];
  if (!b) return;
  const dur = Number(b.audio.duration) || 20;
  const start = Math.max(0, Math.min(dur * 0.3, dur - 8));
  const end = Math.min(dur, start + 8);

  if (audio && audioKey === key) {
    if (audio.paused) {
      const wasEnd = audio.currentTime >= end - 0.1;
      if (wasEnd) audio.currentTime = start;
      if (wasEnd && ctx === 'ronda' && ronda) ronda.escuchas++;
      if (wasEnd && ctx === 'duelo' && DUEL && DUEL.round) DUEL.round.escuchas++;
      const p = audio.play();
      if (p && p.catch) p.catch(() => {});
    } else {
      audio.pause();
    }
    return;
  }

  stopAudio();
  audio = new Audio(b.audio.url);
  audioKey = key;
  audioStart = start;
  audioEnd = end;
  audio.currentTime = start;
  audio.playbackRate = speed;
  if (ctx === 'ronda' && ronda) ronda.escuchas++;
  if (ctx === 'duelo' && DUEL && DUEL.round) DUEL.round.escuchas++;
  audio.addEventListener('timeupdate', () => {
    if (!audio) return;
    if (audio.currentTime >= audioEnd) {
      audio.pause();
      audio.currentTime = audioStart;
      setProgress(0);
      return;
    }
    setProgress(Math.max(0, Math.min(100, ((audio.currentTime - audioStart) / (audioEnd - audioStart)) * 100)));
  });
  audio.addEventListener('play', () => updateAudioUI(true));
  audio.addEventListener('pause', () => updateAudioUI(false));
  audio.addEventListener('ended', () => updateAudioUI(false));
  const p = audio.play();
  if (p && p.catch) p.catch(() => {});
}

function speedLabel() {
  return speed === 1 ? '1×' : '0.5×';
}

function toggleSpeed() {
  speed = speed === 1 ? 0.5 : 1;
  if (audio) audio.playbackRate = speed;
  document.querySelectorAll('[data-action="speed"]').forEach((el) => {
    el.textContent = speedLabel();
  });
}

