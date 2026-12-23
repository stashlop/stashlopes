/**
 * Background song. Browsers refuse sound until the visitor interacts, so it
 * fades in on their first click, tap or key press, and the header button stops
 * it for good (the choice is remembered). Nothing downloads before that.
 */
(() => {
  const SONG = "assets/audio/theme.mp3";
  const VOLUME = 0.22;
  const KEY = "stash_music_off";

  const btn = document.getElementById("btn-toggle-music");
  if (!btn) return;

  let off = localStorage.getItem(KEY) === "true";
  let audio = null;
  let fade = 0;

  const paint = playing => {
    btn.classList.toggle("is-playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
  };

  const fadeTo = (target, done) => {
    clearInterval(fade);
    fade = setInterval(() => {
      const gap = target - audio.volume;
      if (Math.abs(gap) < 0.015) {
        audio.volume = target;
        clearInterval(fade);
        if (done) done();
      } else audio.volume += Math.sign(gap) * 0.012;
    }, 50);
  };

  const play = async () => {
    if (!audio) {
      audio = new Audio(SONG);
      audio.loop = true;
      audio.volume = 0;
      audio.addEventListener("error", () => { btn.hidden = true; });
    }
    try {
      await audio.play();
      if (off || document.hidden) { audio.pause(); return; }
      stopWaiting();
      paint(true);
      fadeTo(VOLUME);
    } catch { /* not allowed yet: the next click or key tries again */ }
  };

  const pause = () => {
    paint(false);
    if (audio) fadeTo(0, () => audio.pause());
  };

  const first = e => {
    if (!btn.contains(e.target)) play();
  };
  const stopWaiting = () => ["click", "keydown"].forEach(t => document.removeEventListener(t, first));
  if (!off) ["click", "keydown"].forEach(t => document.addEventListener(t, first));

  btn.addEventListener("click", () => {
    off = btn.getAttribute("aria-pressed") === "true";
    localStorage.setItem(KEY, off);
    stopWaiting();
    off ? pause() : play();
  });

  // Quiet while the visitor is in another tab
  document.addEventListener("visibilitychange", () => {
    if (!audio || off) return;
    if (document.hidden) { clearInterval(fade); audio.pause(); }
    else play();
  });
})();
