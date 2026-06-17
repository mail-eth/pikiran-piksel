// Pikiran Piksel — Simple Meditation App
(function() {
  // Generate starfield
  function generateStars() {
    const count = 150;
    for (let i = 0; i < count; i++) {
      const star = document.createElement('div');
      star.className = 'stars';
      star.style.left = Math.random() * 100 + 'vw';
      star.style.top = Math.random() * 100 + 'vh';
      star.style.width = (Math.random() * 2 + 0.5) + 'px';
      star.style.height = star.style.width;
      star.style.opacity = Math.random() * 0.7 + 0.3;
      star.style.animationDelay = Math.random() * 3 + 's';
      document.body.appendChild(star);
    }
  }

  // Calming messages (Indonesian)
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

  // DOM elements
  const title = document.getElementById('title');
  const circle = document.getElementById('circle');
  const thought = document.getElementById('thought');
  const inp = document.getElementById('inp');
  const btn = document.getElementById('btn');
  const msg = document.getElementById('msg');
  const doneTitle = document.getElementById('doneTitle');
  const restart = document.getElementById('restart');
  const inputArea = document.getElementById('inputArea');

  let state = 'title';
  let msgInterval = null;
  let medTimeout = null;

  // Start
  generateStars();

  // Fade title after 2.5s, show circle + input
  setTimeout(() => {
    title.style.opacity = '0';
    title.style.pointerEvents = 'none';
    circle.style.opacity = '1';
    circle.classList.add('glow');
    setTimeout(() => {
      inputArea.style.opacity = '1';
      inp.focus();
    }, 800);
  }, 2500);

  // Start meditation
  function startMed() {
    const text = inp.value.trim();
    if (!text) {
      inp.placeholder = 'Ketik dulu...';
      return;
    }
    state = 'meditating';
    thought.textContent = text;
    inputArea.classList.add('hidden');

    // Shrink circle over 60s
    setTimeout(() => circle.classList.add('shrink'), 100);

    // Cycle messages
    let msgIdx = 0;
    const cycleMsg = () => {
      msg.classList.remove('show');
      setTimeout(() => {
        msg.textContent = messages[msgIdx % messages.length];
        msg.classList.add('show');
        msgIdx++;
      }, 600);
    };
    cycleMsg();
    msgInterval = setInterval(cycleMsg, 4500);

    // End after 60s
    medTimeout = setTimeout(() => {
      state = 'done';
      clearInterval(msgInterval);
      msg.classList.remove('show');
      circle.style.opacity = '0';
      setTimeout(() => {
        doneTitle.classList.add('show');
        restart.classList.add('show');
      }, 2000);
    }, 60000);
  }

  // Event listeners
  btn.addEventListener('click', startMed);
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') startMed();
  });

  restart.addEventListener('click', () => {
    state = 'title';
    inp.value = '';
    inp.placeholder = 'Apa yang mengganggu Anda?...';
    thought.textContent = '';
    circle.classList.remove('shrink');
    circle.style.opacity = '1';
    doneTitle.classList.remove('show');
    restart.classList.remove('show');
    inputArea.classList.remove('hidden');
    inputArea.style.opacity = '1';
    setTimeout(() => inp.focus(), 300);
  });
})();
