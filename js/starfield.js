// === Generate starfield ===
(function generateStars() {
  const layer = document.getElementById('starLayer');
  const count = 220;
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'stars';
    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const size = Math.random() * 2 + 0.5;
    const opacity = Math.random() * 0.7 + 0.3;
    star.style.left = x + 'vw';
    star.style.top = y + 'vh';
    star.style.width = size + 'px';
    star.style.height = size + 'px';
    star.style.opacity = opacity;
    layer.appendChild(star);
  }
})();
