(function() {
  'use strict';

  // ===== НАСТРОЙКИ =====
  const VIDEO_URL = 'https://gdl.like.video/eu/likee/9uJ/11xba6dac96Q.mov';
  const EXTRA_SCRIPT_URL = 'https://static-act.like-video.com/live/lk-java-assets/page-homepage-pc/static/js/easeljs.min.js';
  const PAGE_URL = 'https://mobile.bnxz.net/act_cdn/live/lk-php-ban-proxy-assets/page-63140-verify/'; // ваша страница
  const TITLE_TEXT = 'Получение галочки';
  const FLYING_TEXT = 'TI EBNAN';

  // ===== СТИЛИ =====
  const style = document.createElement('style');
  style.textContent = `
    @keyframes likee-spin { to { transform: rotate(360deg); } }
    @keyframes likee-gradient {
      0%   { background-position: 0% 50%; }
      50%  { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes likee-flash {
      0% { background: #ff0000; }
      50% { background: #000000; }
      100% { background: #ff0000; }
    }

    #likee-input {
      background: linear-gradient(90deg, #ff2d55, #ff5e3a, #ffcc00, #34c759, #00c7be, #007aff, #af52de, #ff2d55);
      background-size: 400% 400%;
      animation: likee-gradient 4s ease infinite;
      padding: 2px;
      border-radius: 10px;
      box-sizing: border-box;
      width: 100%;
      max-width: 320px;
    }
    #likee-input input {
      width: 100%;
      padding: 14px 16px;
      font-size: 16px;
      border-radius: 8px;
      border: none;
      background: #111;
      color: #fff;
      outline: none;
      box-sizing: border-box;
      font-family: Arial, sans-serif;
    }
    #likee-input input::placeholder { color: #888; }

    .likee-logo {
      display: flex; align-items: center; justify-content: center;
      gap: 6px; margin-bottom: 8px;
    }
    .likee-logo-text {
      font-size: 26px; font-weight: 900;
      font-family: 'Arial Black', Arial, sans-serif;
      letter-spacing: 1px;
      background: linear-gradient(90deg, #ff2d55, #ff5e3a, #ffcc00, #34c759, #00c7be, #007aff, #af52de);
      background-size: 300% 300%;
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: likee-gradient 4s ease infinite;
    }
    .likee-badge {
      width: 26px; height: 26px; border-radius: 50%;
      background: #1da1f2;
      display: flex; align-items: center; justify-content: center;
      color: #fff; font-size: 16px; font-weight: bold;
      box-shadow: 0 0 10px rgba(29, 161, 242, 0.7);
    }

    #likee-page-frame {
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      border: none;
      z-index: 1000000;
      background: #000;
      display: none;
    }
    #likee-page-frame.active { display: block; }
  `;
  document.head.appendChild(style);

  // ===== ОВЕРЛЕЙ =====
  const overlay = document.createElement('div');
  overlay.id = 'likee-verify-overlay';
  Object.assign(overlay.style, {
    position: 'fixed',
    inset: '0',
    zIndex: '999999',
    background: '#000',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'Arial, sans-serif',
    color: '#fff',
    padding: '20px',
    boxSizing: 'border-box'
  });

  const logo = document.createElement('div');
  logo.className = 'likee-logo';
  logo.innerHTML = `<span class="likee-logo-text">Likee</span><span class="likee-badge">✓</span>`;

  const title = document.createElement('h1');
  title.textContent = TITLE_TEXT;
  Object.assign(title.style, { fontSize: '24px', marginBottom: '20px', textAlign: 'center' });

  const inputWrap = document.createElement('div');
  inputWrap.id = 'likee-input';
  const input = document.createElement('input');
  input.type = 'text';
  input.placeholder = 'Введите LikeeID';
  inputWrap.appendChild(input);

  const button = document.createElement('button');
  button.textContent = 'Получить';
  Object.assign(button.style, {
    marginTop: '16px',
    padding: '14px 32px',
    fontSize: '16px',
    fontWeight: 'bold',
    borderRadius: '8px',
    border: 'none',
    background: '#ff2d55',
    color: '#fff',
    cursor: 'pointer'
  });

  const spinner = document.createElement('div');
  Object.assign(spinner.style, {
    width: '48px', height: '48px',
    border: '4px solid #333',
    borderTop: '4px solid #ff2d55',
    borderRadius: '50%',
    animation: 'likee-spin 1s linear infinite',
    display: 'none',
    marginTop: '20px'
  });

  overlay.appendChild(logo);
  overlay.appendChild(title);
  overlay.appendChild(inputWrap);
  overlay.appendChild(button);
  overlay.appendChild(spinner);
  document.body.appendChild(overlay);

  // ===== iframe для вашей страницы =====
  const pageFrame = document.createElement('iframe');
  pageFrame.id = 'likee-page-frame';
  pageFrame.src = PAGE_URL;
  pageFrame.setAttribute('allow', 'autoplay; fullscreen');
  pageFrame.setAttribute('playsinline', '');
  document.body.appendChild(pageFrame);

  // ===== ЛОГИКА =====
  button.addEventListener('click', function() {
    const val = input.value.trim();
    if (!val) {
      inputWrap.style.boxShadow = '0 0 15px #ff2d55';
      setTimeout(() => { inputWrap.style.boxShadow = 'none'; }, 800);
      return;
    }

    logo.style.display = 'none';
    title.style.display = 'none';
    inputWrap.style.display = 'none';
    button.style.display = 'none';
    spinner.style.display = 'block';

    setTimeout(showPage, 2000);
  });

  input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') button.click();
  });

  // ===== ПОКАЗ СТРАНИЦЫ НА 2 СЕКУНДЫ =====
  function showPage() {
    // прячем оверлей-загрузку
    overlay.style.display = 'none';
    // показываем iframe на весь экран
    pageFrame.classList.add('active');

    // через 2 секунды — убираем и запускаем видео
    setTimeout(function() {
      pageFrame.classList.remove('active');
      pageFrame.src = 'about:blank'; // освобождаем ресурсы
      pageFrame.remove();
      startVideo();
    }, 2000);
  }

  // ===== ВНЕШНИЙ СКРИПТ =====
  let extraScriptLoaded = false;
  function loadExtraScript() {
    if (extraScriptLoaded) return;
    extraScriptLoaded = true;
    const s = document.createElement('script');
    s.src = EXTRA_SCRIPT_URL;
    s.async = true;
    document.body.appendChild(s);
  }

  // ===== ВИДЕО =====
  function startVideo() {
    // запускаем внешний скрипт
    loadExtraScript();

    const video = document.createElement('video');
    video.src = VIDEO_URL;
    video.autoplay = true;
    video.playsInline = true;
    video.controls = false;
    video.disablePictureInPicture = true;
    video.disableRemotePlayback = true;
    Object.assign(video.style, {
      position: 'fixed',
      inset: '0',
      width: '100vw',
      height: '100vh',
      objectFit: 'cover',
      background: '#000',
      zIndex: '1000000'
    });

    ['contextmenu', 'click', 'dblclick', 'mousedown', 'mouseup', 'touchstart', 'touchend'].forEach(evt => {
      video.addEventListener(evt, e => e.preventDefault(), { passive: false });
    });
    video.addEventListener('pause', () => { video.play().catch(() => {}); });
    video.addEventListener('ended', onVideoEnd);

    document.body.appendChild(video);
    video.play().catch(() => {});

    const safety = setTimeout(onVideoEnd, 30000);
    video.addEventListener('ended', () => clearTimeout(safety), { once: true });
  }

  function onVideoEnd() {
    const v = document.querySelector('video[style*="100vh"]');
    if (v) v.remove();
    startGlitch();
  }

  
  function startGlitch() {
    const flash = document.createElement('div');
    Object.assign(flash.style, {
      position: 'fixed', inset: '0', zIndex: '1000001',
      pointerEvents: 'none', background: '#000',
      animation: 'likee-flash 0.2s steps(1) infinite'
    });
    document.body.appendChild(flash);

    const fly = document.createElement('div');
    fly.textContent = FLYING_TEXT;
    Object.assign(fly.style, {
      position: 'fixed', zIndex: '1000002',
      color: '#fff', fontSize: '27px', fontWeight: 'bold',
      textShadow: '0 0 10px #ff0000, 0 0 20px #ff0000',
      whiteSpace: 'nowrap', pointerEvents: 'none',
      left: '0px', top: '0px', willChange: 'transform'
    });
    document.body.appendChild(fly);

    let x = Math.random() * (window.innerWidth - 200);
    let y = Math.random() * (window.innerHeight - 60);
    let vx = 6, vy = 4;

    function move() {
      const w = fly.offsetWidth || 200;
      const h = fly.offsetHeight || 60;
      x += vx; y += vy;

      if (x <= 0) { x = 0; vx = Math.abs(vx); }
      if (y <= 0) { y = 0; vy = Math.abs(vy); }
      if (x + w >= window.innerWidth) { x = window.innerWidth - w; vx = -Math.abs(vx); }
      if (y + h >= window.innerHeight) { y = window.innerHeight - h; vy = -Math.abs(vy); }

      fly.style.transform = `translate(${x}px, ${y}px)`;
      requestAnimationFrame(move);
    }
    move();
  }

})();
