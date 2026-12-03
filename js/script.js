document.addEventListener('DOMContentLoaded', () => {
  // スマホ用メニュー
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  // HOME：作品を画面いっぱいに表示するスライダー
  const slides = Array.from(document.querySelectorAll('.visual-slide'));
  if (slides.length) {
    const dots = document.getElementById('slide-dots');
    let current = 0;
    let timer = null;
    const hero = document.querySelector('.visual-hero');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    slides.forEach((slide, index) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'visual-dot';
      dot.setAttribute('aria-label', `${index + 1}番目の作品を表示`);
      dot.addEventListener('click', () => { show(index); restart(); });
      dots.appendChild(dot);
    });

    function show(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
        // 非表示中のリンクへTabキーで移動しないようにする
        slide.querySelectorAll('a').forEach(link => { link.tabIndex = active ? 0 : -1; });
        const dot = dots.children[i];
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-current', active ? 'true' : 'false');
      });
    }
    function stop() { clearInterval(timer); timer = null; }
    function start() {
      stop();
      if (!reducedMotion.matches && !document.hidden) {
        timer = setInterval(() => show(current + 1), 5000);
      }
    }
    function restart() { start(); }
    document.getElementById('slide-prev').addEventListener('click', () => { show(current - 1); restart(); });
    document.getElementById('slide-next').addEventListener('click', () => { show(current + 1); restart(); });
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);
    hero.addEventListener('focusin', stop);
    hero.addEventListener('focusout', event => { if (!hero.contains(event.relatedTarget)) start(); });
    document.addEventListener('visibilitychange', start);
    reducedMotion.addEventListener('change', start);
    show(0);
    start();
  }

  // CONTACT: 入力確認（送信は行わない）
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const review = document.querySelector('#review');
  const result = document.querySelector('#review-text');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const get = id => document.getElementById(id).value.trim();
    result.textContent = [
      `お問い合わせ種別：${get('category')}`,
      `対象タイトル：${get('game')}`,
      `お名前：${get('name')}`,
      `フリガナ：${get('kana')}`,
      `貴社名・媒体名：${get('organization')}`,
      `メールアドレス：${get('email')}`,
      `お問い合わせ内容：\n${get('message')}`
    ].join('\n\n');
    review.classList.remove('hidden');
    review.scrollIntoView({behavior:'smooth', block:'start'});
  });
  document.querySelector('#edit-button').addEventListener('click', () => {
    review.classList.add('hidden');
    document.getElementById('category').focus();
  });
});
