(function () {
  const container = document.getElementById('bg-pixels');
  if (!container) return;
  const W = window.innerWidth;
  const H = window.innerHeight;
  const size = Math.round(Math.min(W, H) / 14);
  const cols = Math.ceil(W / size) + 1;
  const rows = Math.ceil(H / size) + 1;
  const frag = document.createDocumentFragment();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (Math.random() > 0.35) continue;
      const s = document.createElement('span');
      const sz = size * (0.4 + Math.random() * 0.6);
      s.style.cssText =
        'width:' + sz + 'px;' +
        'height:' + sz + 'px;' +
        'left:' + (c * size + Math.random() * size * 0.4) + 'px;' +
        'top:' + (r * size + Math.random() * size * 0.4) + 'px;' +
        'opacity:' + (0.15 + Math.random() * 0.45).toFixed(2) + ';';
      frag.appendChild(s);
    }
  }
  container.appendChild(frag);
}());

window.addEventListener('message', function (event) {
  if (!event.data) return;
  if (event.data.type === 'pageVisibility') return;
});
