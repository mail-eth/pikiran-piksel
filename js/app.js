// === Indonesian calming messages (rotated during the 60s meditation) ===
const messages = [
  'Tarik napas dalam-dalam...',
  'Hembuskan perlahan...',
  'Pikiran ini hanya pikiran.',
  'Anda tidak harus mempercayainya.',
  'Biarkan ia lewat.',
  'Anda aman di sini.',
  'Lihat ia menyusut.',
  'Tarik napas lagi...',
  'Hembuskan...',
  'Tidak apa-apa untuk merasa begini.',
  'Anda lebih dari pikiran ini.',
  'Biarkan malam menelannya.',
  'Bintang itu memudar...',
  'Begitu juga pikiran Anda.',
  'Anda ada di sini, sekarang.',
  'Satu napas pada satu waktu.',
  'Lepaskan...',
  'Rasakan langit malam.',
  'Anda sudah cukup.',
  'Hampir sampai...',
  'Tarik napas...',
  'Hembuskan...',
  'Tenang.',
  'Anda sudah melakukan yang terbaik.',
  'Lihat — ia hampir hilang.',
  'Selesai. Anda melakukannya.',
];

// === State ===
let state = 'title'; // title -> input -> meditating -> done
let messageInterval = null;
let meditationTimeout = null;
let selectedRating = null;

// === DOM Elements ===
const titleScreen = document.getElementById('titleScreen');
const mainStar = document.getElementById('mainStar');
const thoughtText = document.getElementById('thoughtText');
const messageEl = document.getElementById('message');
const inputWrapper = document.getElementById('inputWrapper');
const thoughtInput = document.getElementById('thoughtInput');
const doneBtn = document.getElementById('doneBtn');
const titleDone = document.getElementById('titleDone');
const overlay = document.getElementById('overlay');
const ratingRow = document.getElementById('ratingRow');
const feedbackThanks = document.getElementById('feedbackThanks');
const shareBtn = document.getElementById('shareBtn');
const restartBtn = document.getElementById('restartBtn');
const musicWidget = document.getElementById('musicWidget');
const musicBtn = document.getElementById('musicBtn');
const musicIcon = document.getElementById('musicIcon');
const volumeSlider = document.getElementById('volumeSlider');

// === Music widget controls ===
musicBtn.addEventListener('click', () => {
  const on = !AudioEngine.isOn();
  AudioEngine.setMusicOn(on);
  if (on) {
    musicIcon.textContent = '🎵';
    musicBtn.classList.add('active');
  } else {
    musicIcon.textContent = '🔇';
    musicBtn.classList.remove('active');
    }
    });

    volumeSlider.addEventListener('input', (e) => {
    AudioEngine.setVolume(parseInt(e.target.value, 10) / 100);
    });

    // === First-interaction audio unlock (browsers block autoplay without gesture) ===
    let audioUnlocked = false;
    function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    document.removeEventListener('click', unlockAudio);
    document.removeEventListener('touchstart', unlockAudio);
    // Start audio + enable music
    AudioEngine.setMusicOn(true);
    musicIcon.textContent = '🎵';
    musicBtn.classList.add('active');
    }
    document.addEventListener('click', unlockAudio, { once: true });
    document.addEventListener('touchstart', unlockAudio, { once: true });

    // === Auto-start music after 2.5s (with unlock fallback) ===
    setTimeout(() => {
    titleScreen.classList.add('fade-out');

    // Reveal star
    requestAnimationFrame(() => {
      mainStar.style.opacity = '1';
    });

    // Reveal input + music widget
    setTimeout(() => {
      thoughtInput.disabled = false;
      thoughtInput.focus();
      doneBtn.classList.add('show');
      musicWidget.classList.add('show');

      // If audio was already unlocked (user tapped during title), music is already on.
      // If not yet unlocked, the unlockAudio handler will start it on first tap.
      if (audioUnlocked) return;
    }, 800);
    }, 2500);

// === Handle DONE click ===
doneBtn.addEventListener('click', startMeditation);
thoughtInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && thoughtInput.value.trim()) startMeditation();
});

function startMeditation() {
  const text = thoughtInput.value.trim();
  if (!text) {
    thoughtInput.focus();
    thoughtInput.placeholder = 'Ketik dulu apa yang mengganggu Anda...';
    return;
  }
  state = 'meditating';
  thoughtText.textContent = text;
  
  // Hide input UI
  inputWrapper.style.transition = 'opacity 0.8s';
  inputWrapper.style.opacity = '0';
  setTimeout(() => { inputWrapper.style.display = 'none'; }, 800);

  // Begin shrinking the star over 60s
  requestAnimationFrame(() => {
    mainStar.classList.add('shrinking');
  });

  // Play soft singing-bowl chime
  setTimeout(() => AudioEngine.playBell(432), 200);

  // Start cycling messages every ~4-5s
  let msgIndex = 0;
  const cycleMessage = () => {
    messageEl.classList.remove('show');
    setTimeout(() => {
      messageEl.textContent = messages[msgIndex % messages.length];
      messageEl.classList.add('show');
      msgIndex++;
    }, 600);
  };
  cycleMessage();
  messageInterval = setInterval(cycleMessage, 4500);

  // End meditation after 60 seconds
  meditationTimeout = setTimeout(finishMeditation, 60000);
}

function finishMeditation() {
  state = 'done';
  clearInterval(messageInterval);
  clearTimeout(meditationTimeout);

  // Fade out music gently
  if (AudioEngine.isOn()) {
    AudioEngine.setMusicOn(false);
    musicIcon.textContent = '🔇';
    musicBtn.classList.remove('active');
  }

  // Fade out last message
  messageEl.classList.remove('show');
  
  // Show completion title
  setTimeout(() => { titleDone.classList.add('show'); }, 1500);
  
  // Show overlay
  setTimeout(() => { overlay.classList.add('show'); }, 4000);
}

// === Rating buttons ===
ratingRow.addEventListener('click', (e) => {
  const btn = e.target.closest('.rating-btn');
  if (!btn) return;
  selectedRating = btn.dataset.rating;
  ratingRow.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
  setTimeout(() => {
    ratingRow.style.display = 'none';
    feedbackThanks.style.display = 'block';
  }, 400);
});

// === Share button ===
shareBtn.addEventListener('click', async () => {
  const shareData = {
    title: 'Pikiran Piksel',
    text: 'Alat meditasi gratis 60 detik untuk menjernihkan pikiran. Cobain deh — sangat membantu.',
    url: window.location.href,
  };
  if (navigator.share) {
    try { await navigator.share(shareData); } catch (_) {}
  } else {
    try {
      await navigator.clipboard.writeText(window.location.href);
      shareBtn.innerHTML = '<span>✓</span> TERSALIN';
      setTimeout(() => { shareBtn.innerHTML = '<span>🔗</span> BAGIKAN'; }, 2500);
    } catch (_) {
      alert('Bagikan link ini: ' + window.location.href);
    }
  }
});

// === Restart ===
restartBtn.addEventListener('click', () => {
  state = 'input';
  selectedRating = null;
  thoughtInput.value = '';
  thoughtInput.disabled = false;
  thoughtInput.placeholder = 'Apa yang mengganggu Anda?...';
  thoughtText.textContent = '';
  mainStar.classList.remove('shrinking');
  mainStar.style.opacity = '1';
  titleDone.classList.remove('show');
  overlay.classList.remove('show');
  inputWrapper.style.display = 'flex';
  setTimeout(() => { inputWrapper.style.opacity = '1'; }, 50);
  ratingRow.querySelectorAll('.rating-btn').forEach(b => b.classList.remove('selected'));
  ratingRow.style.display = 'flex';
  feedbackThanks.style.display = 'none';
  setTimeout(() => { thoughtInput.focus(); }, 300);
});
