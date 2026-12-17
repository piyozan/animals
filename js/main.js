// おもちとまめ — ちょっとした動き
{
  const NAKAYOSHI = 30; // 仲良し度（%）。仲良くなったら数字を上げてください

  // スクロールでふわっと表示
  const fades = document.querySelectorAll('.fade');
  if ('IntersectionObserver' in window) {
    const fadeObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('show');
          fadeObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    fades.forEach((el) => fadeObs.observe(el));
  } else {
    fades.forEach((el) => el.classList.add('show'));
  }

  // 写真をタップすると鳴く
  document.querySelectorAll('.meow').forEach((el) => {
    el.addEventListener('click', (ev) => {
      const box = el.getBoundingClientRect();
      const b = document.createElement('span');
      b.className = 'bubble';
      b.textContent = el.dataset.say || 'にゃー';
      b.style.left = (ev.clientX - box.left) + 'px';
      b.style.top = (ev.clientY - box.top - 40) + 'px';
      el.appendChild(b);
      setTimeout(() => b.remove(), 1700);
    });
  });

  // どこをクリックしても足あと
  document.addEventListener('pointerdown', (ev) => {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 28 24');
    svg.classList.add('pawprint');
    const use = document.createElementNS(ns, 'use');
    use.setAttribute('href', '#paw');
    use.setAttribute('fill', 'currentColor');
    svg.appendChild(use);
    svg.style.left = ev.clientX + 'px';
    svg.style.top = ev.clientY + 'px';
    document.body.appendChild(svg);
    setTimeout(() => svg.remove(), 1000);
  });

  // 仲良し度メーター
  const fill = document.getElementById('fill');
  const pct = document.getElementById('pct');
  const runMeter = () => {
    fill.style.width = NAKAYOSHI + '%';
    let n = 0;
    const step = () => {
      n = Math.min(NAKAYOSHI, n + 1);
      pct.textContent = n + '%';
      if (n < NAKAYOSHI) requestAnimationFrame(step);
    };
    step();
  };
  if ('IntersectionObserver' in window) {
    const meterObs = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        runMeter();
        meterObs.disconnect();
      }
    }, { threshold: 0.4 });
    meterObs.observe(fill);
  } else {
    runMeter();
  }
}
