(() => {
  'use strict';

  /* ============================================================
     STARFIELD GENERATION (parallax layers with twinkling)
     ============================================================ */
  function generateStars() {
    const backLayer = document.getElementById('starLayerBack');
    const frontLayer = document.getElementById('starLayerFront');

    createStarsInLayer(backLayer, 160, { minSize: 0.5, maxSize: 1.5, parallaxFactor: 0.3 });
    createStarsInLayer(frontLayer, 100, { minSize: 1, maxSize: 3, parallaxFactor: 1.0 });
  }

  function createStarsInLayer(container, count, opts) {
    const frag = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const star = document.createElement('div');
      const size = opts.minSize + Math.random() * (opts.maxSize - opts.minSize);
      const opacity = 0.3 + Math.random() * 0.7;
      const twinkleDuration = 2 + Math.random() * 4;
      const twinkleDelay = Math.random() * 5;

      let sizeClass = 'star--small';
      if (size > 2) sizeClass = 'star--large';
      else if (size > 1.2) sizeClass = 'star--medium';

      const twinkleClass = size > 2 ? 'star--twinkle-bright' : 'star--twinkle';

      star.className = `star ${sizeClass} ${twinkleClass}`;
      star.style.cssText = [
        `left:${Math.random() * 100}vw`,
        `top:${Math.random() * 100}vh`,
        `width:${size}px`,
        `height:${size}px`,
        `--star-base-opacity:${opacity}`,
        `--star-twinkle-dur:${twinkleDuration}s`,
        `--star-twinkle-delay:${twinkleDelay}s`,
      ].join(';');

      star.dataset.parallax = opts.parallaxFactor;

      frag.appendChild(star);
    }

    container.appendChild(frag);
  }

  /* ============================================================
     PARALLAX — subtle mouse-following depth effect
     ============================================================ */
  function initParallax() {
    const backLayer = document.getElementById('starLayerBack');
    const frontLayer = document.getElementById('starLayerFront');
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    document.addEventListener('mousemove', (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    });

    function updateParallax() {
      currentX += (targetX - currentX) * 0.03;
      currentY += (targetY - currentY) * 0.03;

      const backOffset = 4;
      const frontOffset = 12;

      backLayer.style.transform = `translate(${currentX * backOffset}px, ${currentY * backOffset}px)`;
      frontLayer.style.transform = `translate(${currentX * frontOffset}px, ${currentY * frontOffset}px)`;

      requestAnimationFrame(updateParallax);
    }

    requestAnimationFrame(updateParallax);
  }

  /* ============================================================
     SHOOTING STARS — periodic bright streaks across the sky
     ============================================================ */
  function initShootingStars() {
    const container = document.getElementById('shootingStars');

    function spawnShootingStar() {
      const star = document.createElement('div');
      star.className = 'shooting-star';

      const startX = Math.random() * 80 + 10;
      const startY = Math.random() * 40;
      const angle = -15 - Math.random() * 30;
      const distance = 400 + Math.random() * 400;
      const duration = 0.6 + Math.random() * 0.6;
      const width = 80 + Math.random() * 80;

      star.style.cssText = [
        `left:${startX}%`,
        `top:${startY}%`,
        `width:${width}px`,
        `--shoot-angle:${angle}deg`,
        `--shoot-distance:${distance}px`,
        `animation:shootingStar ${duration}s linear forwards`,
      ].join(';');

      container.appendChild(star);

      setTimeout(() => {
        star.remove();
      }, duration * 1000 + 100);
    }

    function scheduleWave() {
      const count = 5 + Math.floor(Math.random() * 4);
      for (let i = 0; i < count; i++) {
        setTimeout(spawnShootingStar, i * (200 + Math.random() * 400));
      }
      const nextWave = 8000 + Math.random() * 4000;
      setTimeout(scheduleWave, nextWave);
    }

    setTimeout(scheduleWave, 3000);
  }

  /* ============================================================
     EASING — easeInOutQuart for smooth circle shrink
     ============================================================ */
  function easeInOutQuart(t) {
    return t < 0.5
      ? 8 * t * t * t * t
      : 1 - Math.pow(-2 * t + 2, 4) / 2;
  }

  /* ============================================================
     CIRCLE SHRINK ANIMATION via requestAnimationFrame
     ============================================================ */
  const MEDITATION_DURATION = 60000;

  let shrinkAnimId = null;
  let shrinkStartTime = null;

  function startCircleShrink(circleContainer, onComplete) {
    const startScale = 1;
    const endScale = 0.03;
    const startOpacity = 1;
    const endOpacity = 0;

    shrinkStartTime = performance.now();

    function animate(now) {
      const elapsed = now - shrinkStartTime;
      const progress = Math.min(elapsed / MEDITATION_DURATION, 1);
      const eased = easeInOutQuart(progress);

      const scale = startScale + (endScale - startScale) * eased;
      const opacity = startOpacity + (endOpacity - startOpacity) * eased;

      circleContainer.style.transform = `translate(-50%, -50%) scale(${scale})`;
      circleContainer.style.opacity = opacity;

      const thoughtText = document.getElementById('thoughtText');
      if (thoughtText) {
        const textOpacity = Math.max(0, 1 - progress * 3);
        thoughtText.style.opacity = textOpacity;
      }

      if (progress < 1) {
        shrinkAnimId = requestAnimationFrame(animate);
      } else {
        onComplete();
      }
    }

    shrinkAnimId = requestAnimationFrame(animate);
  }

  function stopCircleShrink() {
    if (shrinkAnimId) {
      cancelAnimationFrame(shrinkAnimId);
      shrinkAnimId = null;
    }
  }

  /* ============================================================
     MEDITATION MESSAGES
     ============================================================ */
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

  /* ============================================================
     APP STATE & DOM REFERENCES
     ============================================================ */
  let state = 'title';
  let messageInterval = null;
  let selectedRating = null;

  const titleScreen = document.getElementById('titleScreen');
  const circleContainer = document.getElementById('circleContainer');
  const mainCircle = document.getElementById('mainCircle');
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

  /* ============================================================
     MUSIC WIDGET CONTROLS
     ============================================================ */
  musicBtn.addEventListener('click', () => {
    const on = !AudioEngine.isOn();
    AudioEngine.setMusicOn(on);
    musicIcon.textContent = on ? '🎵' : '🔇';
    musicBtn.classList.toggle('active', on);
  });

  volumeSlider.addEventListener('input', (e) => {
    AudioEngine.setVolume(parseInt(e.target.value, 10) / 100);
  });

  /* ============================================================
     FLOW: TITLE → INPUT
     ============================================================ */
  setTimeout(() => {
    titleScreen.classList.add('fade-out');
    circleContainer.classList.add('visible');

    setTimeout(() => {
      state = 'input';
      thoughtInput.disabled = false;
      thoughtInput.focus();
      doneBtn.classList.add('show');
      musicWidget.classList.add('show');
    }, 800);
  }, 2500);

  /* ============================================================
     FLOW: INPUT → MEDITATING
     ============================================================ */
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
    thoughtText.style.opacity = 1;

    inputWrapper.classList.add('hidden');
    setTimeout(() => { inputWrapper.style.display = 'none'; }, 800);

    startCircleShrink(circleContainer, finishMeditation);

    if (!AudioEngine.isOn()) {
      AudioEngine.setMusicOn(true);
      musicIcon.textContent = '🎵';
      musicBtn.classList.add('active');
    }
    setTimeout(() => AudioEngine.playBell(432), 200);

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
  }

  /* ============================================================
     FLOW: MEDITATING → DONE
     ============================================================ */
  function finishMeditation() {
    state = 'done';
    clearInterval(messageInterval);
    stopCircleShrink();

    if (AudioEngine.isOn()) {
      AudioEngine.setMusicOn(false);
      musicIcon.textContent = '🔇';
      musicBtn.classList.remove('active');
    }

    messageEl.classList.remove('show');
    setTimeout(() => { titleDone.classList.add('show'); }, 1500);
    setTimeout(() => { overlay.classList.add('show'); }, 4000);
  }

  /* ============================================================
     RATING
     ============================================================ */
  ratingRow.addEventListener('click', (e) => {
    const btn = e.target.closest('.rating-btn');
    if (!btn) return;
    selectedRating = btn.dataset.rating;
    ratingRow.querySelectorAll('.rating-btn').forEach((b) => b.classList.remove('selected'));
    btn.classList.add('selected');
    setTimeout(() => {
      ratingRow.style.display = 'none';
      feedbackThanks.style.display = 'block';
    }, 400);
  });

  /* ============================================================
     SHARE
     ============================================================ */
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
        window.prompt('Salin link ini:', window.location.href);
      }
    }
  });

  /* ============================================================
     RESTART
     ============================================================ */
  restartBtn.addEventListener('click', () => {
    state = 'input';
    selectedRating = null;
    stopCircleShrink();

    thoughtInput.value = '';
    thoughtInput.disabled = false;
    thoughtInput.placeholder = 'Apa yang mengganggu Anda?...';
    thoughtText.textContent = '';
    thoughtText.style.opacity = 1;

    circleContainer.style.transform = 'translate(-50%, -50%) scale(1)';
    circleContainer.style.opacity = 1;

    titleDone.classList.remove('show');
    overlay.classList.remove('show');

    inputWrapper.style.display = 'flex';
    inputWrapper.classList.remove('hidden');

    ratingRow.querySelectorAll('.rating-btn').forEach((b) => b.classList.remove('selected'));
    ratingRow.style.display = 'flex';
    feedbackThanks.style.display = 'none';

    setTimeout(() => { thoughtInput.focus(); }, 300);
  });

  /* ============================================================
     INIT
     ============================================================ */
  generateStars();
  initParallax();
  initShootingStars();
})();
