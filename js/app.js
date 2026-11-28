(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
      catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* sin almacenamiento, no pasa nada */ }
    }
  };

  const audio = $("#audio");
  const els = {
    tracks: $("#tracks"),
    albumMeta: $("#album-meta"),
    songTitle: $("#song-title"),
    story: $("#story"),
    lyrics: $("#lyrics"),
    playerTitle: $("#player-title"),
    play: $("#play"),
    seek: $("#seek"),
    timeNow: $("#time-now"),
    timeTotal: $("#time-total"),
    error: $("#player-error")
  };

  let current = 0;   // canción seleccionada / sonando
  let seeking = false;

  /* ---------- Utilidades ---------- */

  const fmt = (s) => {
    if (!isFinite(s) || s < 0) s = 0;
    const m = Math.floor(s / 60);
    const r = Math.floor(s % 60);
    return `${m}:${String(r).padStart(2, "0")}`;
  };
  const toSeconds = (mmss) => {
    const [m, s] = String(mmss).split(":").map(Number);
    return (m || 0) * 60 + (s || 0);
  };

  /* ---------- Contenido fijo ---------- */

  function renderAbout() {
    $("#bio").innerHTML = ARTIST.bio.map((p) => `<p>${p}</p>`).join("");
    $("#handle").textContent = ARTIST.handle;
    const total = SONGS.reduce((acc, s) => acc + toSeconds(s.duration), 0);
    els.albumMeta.textContent =
      `Primer disco de ${ARTIST.name}. ${SONGS.length} canciones, ${Math.round(total / 60)} minutos.`;
  }

  function renderTracks() {
    const rows = SONGS.map((song, i) => `
      <li class="track" data-index="${i}">
        <button class="track__button" type="button" aria-label="Reproducir ${song.title}">
          <span class="track__num"><span class="track__digit">${i + 1}</span><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span></span>
          <span>
            <span class="track__name">${song.title}</span>
            <span class="track__genre">${song.genre}</span>
          </span>
          <span class="track__time">${song.duration}</span>
        </button>
      </li>`).join("");

    const soon = (ALBUM.comingSoon || []).map((title, j) => `
      <li class="track--soon">
        <span class="track__num">${SONGS.length + j + 1}</span>
        <span class="track__name">${title}</span>
        <span class="track__time">Próximamente</span>
      </li>`).join("");

    els.tracks.innerHTML = rows + soon;
    els.tracks.addEventListener("click", (e) => {
      const li = e.target.closest(".track");
      if (!li) return;
      const i = Number(li.dataset.index);
      if (i === current && audio.src) { togglePlay(); return; }
      selectSong(i, true);
      // Al elegir otra canción, baja a su letra
      $("#letra").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Letra ---------- */

  // Las partes vienen en inglés, como en Suno; en la web se muestran en español
  const PART_NAMES = {
    "verse": "Verso", "pre-chorus": "Pre-estribillo", "chorus": "Estribillo",
    "final chorus": "Estribillo final", "bridge": "Puente", "intro": "Intro", "outro": "Outro"
  };
  const partName = (name) => {
    const m = name.toLowerCase().match(/^(.*?)(\s+\d+)?$/);
    const base = PART_NAMES[m[1]];
    return base ? base + (m[2] || "") : name;
  };

  function renderSong(index) {
    const song = SONGS[index];
    els.songTitle.textContent = song.title;
    els.story.innerHTML = song.story.map((p) => `<p>${p}</p>`).join("");

    els.lyrics.innerHTML = song.sections.map((sec) => {
      const label = `<h3 class="part__name">${partName(sec.name)}</h3>`;
      if (sec.instrumental || !sec.lines.length) {
        return `<div class="part">${label}<p class="part__note">Instrumental</p></div>`;
      }
      const lines = sec.lines.map((line) =>
        `<p class="line"><span class="line__en" lang="en">${line.en}</span><span class="line__es">${line.es}</span></p>`
      ).join("");
      return `<div class="part">${label}${lines}</div>`;
    }).join("");
  }

  /* ---------- Idioma ---------- */

  const langButtons = [...document.querySelectorAll(".lang button")];
  function setLang(lang) {
    els.lyrics.dataset.lang = lang;
    langButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    store.set("nico-lang", lang);
  }
  langButtons.forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));

  /* ---------- Reproductor ---------- */

  function selectSong(index, autoplay) {
    current = (index + SONGS.length) % SONGS.length;
    const song = SONGS[current];
    els.error.hidden = true;
    audio.src = song.audio;
    els.playerTitle.textContent = song.title;
    els.timeTotal.textContent = song.duration;
    els.seek.value = 0;
    els.seek.style.setProperty("--fill", "0%");
    els.timeNow.textContent = "0:00";
    document.querySelectorAll(".track").forEach((li) =>
      li.classList.toggle("is-current", Number(li.dataset.index) === current));
    renderSong(current);
    updateMediaSession();
    if (autoplay) play();
  }

  function play() {
    if (!audio.src) selectSong(current, false);
    const p = audio.play();
    if (p && p.catch) p.catch(() => { /* el error de archivo lo muestra el evento "error" */ });
  }
  function pause() { audio.pause(); }
  function togglePlay() { audio.paused ? play() : pause(); }
  function prev() {
    if (audio.currentTime > 3) audio.currentTime = 0;
    else selectSong(current - 1, !audio.paused);
  }
  function next(autoplay = !audio.paused) { selectSong(current + 1, autoplay); }

  els.play.addEventListener("click", togglePlay);
  $("#prev").addEventListener("click", prev);
  $("#next").addEventListener("click", () => next());
  $("#player-song").addEventListener("click", () => $("#letra").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }));
  document.querySelector('[data-action="play-album"]').addEventListener("click", () => {
    selectSong(0, true);
    $("#disco").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });

  audio.addEventListener("play", () => {
    document.body.classList.add("is-playing");
    els.play.setAttribute("aria-label", "Pausar");
    store.set("nico-last-song", current);
  });
  audio.addEventListener("pause", () => {
    document.body.classList.remove("is-playing");
    els.play.setAttribute("aria-label", "Reproducir");
  });
  audio.addEventListener("loadedmetadata", () => { els.timeTotal.textContent = fmt(audio.duration); });
  audio.addEventListener("timeupdate", () => {
    const d = audio.duration || toSeconds(SONGS[current].duration);
    const pct = d ? (audio.currentTime / d) * 100 : 0;
    if (!seeking) els.seek.value = pct;
    els.seek.style.setProperty("--fill", `${pct}%`);
    els.timeNow.textContent = fmt(audio.currentTime);
  });
  audio.addEventListener("ended", () => {
    if (current < SONGS.length - 1) next(true);
  });
  audio.addEventListener("error", () => {
    if (!audio.getAttribute("src")) return;
    els.error.hidden = false;
    els.error.textContent = `No se encuentra el archivo ${SONGS[current].audio}. Súbelo a la carpeta audio con ese nombre exacto.`;
    document.body.classList.remove("is-playing");
  });

  els.seek.addEventListener("input", () => {
    seeking = true;
    const d = audio.duration;
    if (d) audio.currentTime = (els.seek.value / 100) * d;
    els.seek.style.setProperty("--fill", `${els.seek.value}%`);
  });
  els.seek.addEventListener("change", () => { seeking = false; });

  // Barra espaciadora: play / pausa (salvo si estás escribiendo o sobre un botón)
  document.addEventListener("keydown", (e) => {
    if (e.code !== "Space") return;
    const tag = (e.target.tagName || "").toLowerCase();
    if (["input", "textarea", "button", "select"].includes(tag)) return;
    e.preventDefault();
    togglePlay();
  });

  function updateMediaSession() {
    if (!("mediaSession" in navigator)) return;
    const song = SONGS[current];
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title,
      artist: ARTIST.name,
      album: ALBUM.title,
      artwork: [{ src: new URL(ALBUM.cover, location.href).href, sizes: "1254x1254", type: "image/jpeg" }]
    });
  }
  if ("mediaSession" in navigator) {
    const ms = navigator.mediaSession;
    ms.setActionHandler("play", play);
    ms.setActionHandler("pause", pause);
    ms.setActionHandler("previoustrack", prev);
    ms.setActionHandler("nexttrack", () => next());
    try { ms.setActionHandler("seekto", (d) => { audio.currentTime = d.seekTime; }); } catch { /* no compatible */ }
  }

  /* ---------- Telón ---------- */

  function openCurtain() {
    const curtain = $(".curtain");
    if (!curtain) return;
    // Solo se abre la primera vez de cada visita, no en cada recarga
    if (reduceMotion || sessionSeen()) { curtain.classList.add("is-gone"); return; }
    requestAnimationFrame(() => curtain.classList.add("is-open"));
    curtain.lastElementChild.addEventListener("transitionend", () => curtain.classList.add("is-gone"), { once: true });
    setTimeout(() => curtain.classList.add("is-gone"), 3000);
  }
  function sessionSeen() {
    try {
      const seen = sessionStorage.getItem("nico-curtain");
      sessionStorage.setItem("nico-curtain", "1");
      return seen === "1";
    } catch { return false; }
  }

  /* ---------- Lluvia en la portada ---------- */

  function rain() {
    const canvas = $(".hero__rain");
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext("2d");
    let w, h, drops = [], running = true, frame;

    const newDrop = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -20,
      len: 8 + Math.random() * 16,
      speed: 4 + Math.random() * 5,
      alpha: 0.06 + Math.random() * 0.16
    });
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drops = Array.from({ length: Math.round(w * h / 9000) }, () => newDrop(true));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      for (const d of drops) {
        ctx.strokeStyle = `rgba(205, 218, 255, ${d.alpha})`;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x - 1.2, d.y + d.len);
        ctx.stroke();
        d.y += d.speed;
        if (d.y > h) Object.assign(d, newDrop(false));
      }
      if (running) frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting && !document.hidden;
      if (visible && !running) { running = true; draw(); }
      if (!visible) { running = false; cancelAnimationFrame(frame); }
    }).observe(canvas);
    draw();
  }

  /* ---------- Arranque ---------- */

  renderAbout();
  renderTracks();
  setLang(store.get("nico-lang", "both"));
  selectSong(Math.min(store.get("nico-last-song", 2), SONGS.length - 1), false);
  openCurtain();
  rain();
})();
