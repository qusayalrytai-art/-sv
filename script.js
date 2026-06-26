// Fill in placeholders and build grade badges + YouTube play/pause

const VIDEO_ID = "F2FwZUiDGa8"; // from user link

function setPlaceholders() {
  const yearEl = document.querySelector('.footer-left');
  const nowYear = new Date().getFullYear();
  if (yearEl) yearEl.textContent = yearEl.textContent.replace('{السنة}', nowYear);

  // Replace {اسمك} placeholders if still present
  const placeholders = ['{اسمك}'];
  placeholders.forEach((ph) => {
    document.querySelectorAll('*').forEach((el) => {
      if (el.childNodes && el.childNodes.length) {
        if (el.textContent && el.textContent.includes(ph)) {
          el.textContent = el.textContent.replace(ph, 'اسمك');
        }
      }
      // also attributes
      for (const attr of ['title', 'alt']) {
        if (el.getAttribute && el.getAttribute(attr) && el.getAttribute(attr).includes(ph)) {
          el.setAttribute(attr, el.getAttribute(attr).replace(ph, 'اسمك'));
        }
      }
    });
  });
}

function renderGradesD(count = 20) {
  const container = document.getElementById('gradeBadges');
  if (!container) return;
  container.innerHTML = '';

  // If student already wants specific marks, count can be changed.
  // Default shows many D badges.
  for (let i = 0; i < count; i++) {
    const badge = document.createElement('div');
    badge.className = 'badge';
    badge.textContent = 'D';
    container.appendChild(badge);
  }
}

// YouTube IFrame API
let player;
let isReady = false;
let isPlaying = false;

function onYouTubeIframeAPIReady() {
  player = new YT.Player('ytPlayer', {
    height: '0',
    width: '0',
    videoId: VIDEO_ID,
    playerVars: {
      autoplay: 0,
      controls: 0,
      rel: 0,
      modestbranding: 1,
      playsinline: 1,
      loop: 1,
      playlist: VIDEO_ID
    },
    events: {
      onReady: () => {
        isReady = true;
      },
      onStateChange: (event) => {
        // -1 unstarted, 0 ended, 1 playing, 2 paused
        if (event.data === 1) isPlaying = true;
        if (event.data === 2 || event.data === 0 || event.data === -1) isPlaying = false;
        updateButton();
      }
    }
  });
}

function updateButton() {
  const btn = document.getElementById('musicBtn');
  const state = document.getElementById('musicState');
  if (!btn || !state) return;
  if (!isReady) {
    state.textContent = 'تحميل...';
    return;
  }
  state.textContent = isPlaying ? 'إيقاف' : 'تشغيل';
  btn.setAttribute('aria-pressed', String(isPlaying));
}

function toggleMusic() {
  const btn = document.getElementById('musicBtn');
  if (!player || !isReady) return;

  try {
    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  } catch (e) {
    // ignore
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setPlaceholders();
  renderGradesD(18);

  const btn = document.getElementById('musicBtn');
  if (btn) {
    btn.addEventListener('click', toggleMusic);
    updateButton();
  }

  // Hook API callback if script loaded before iframe_api
  if (window.YT && window.YT.Player) {
    onYouTubeIframeAPIReady();
  }
});

