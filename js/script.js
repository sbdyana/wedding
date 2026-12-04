// ============ 설정 (여기 값들만 바꾸면 청첩장 정보가 전체 반영됩니다) ============
const WEDDING = {
  date: new Date(2027, 2, 13, 14, 30, 0), // 2027-03-13 14:30 (month는 0부터 시작: 2 = 3월)
  groom: '동오',
  bride: '수빈',
  venueName: '티웨딩홀 투데이홀',
  address: '충청남도 천안시 동남구 목천읍 응원3길 27',
  lat: 36.76983172208394, // 지도 핀 위치 (카카오맵 '티웨딩 천안점')
  lng: 127.18798535136682,
  mapSearch: '티웨딩 천안', // 지도 앱 버튼에서 검색할 이름
  pageUrl: window.location.href
};

// ============ 인트로 스플래시 (SAVE THE DATE) ============
function animateIntroLetters() {
  const label = document.querySelector('.intro-splash-label');
  if (!label) return;

  const text = label.textContent;
  const startDelay = 0.1; // seconds
  const step = 0.03; // 글자당 딜레이 간격

  label.textContent = '';
  Array.from(text).forEach((ch, i) => {
    const span = document.createElement('span');
    span.className = 'intro-letter';
    span.textContent = ch === ' ' ? ' ' : ch;
    span.style.animationDelay = `${startDelay + i * step}s`;
    label.appendChild(span);
  });
}

function setupIntroSplash() {
  const splash = document.getElementById('introSplash');
  if (!splash) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const hideSplash = () => {
    splash.classList.add('intro-hide');
    document.documentElement.classList.remove('intro-lock');
    setTimeout(() => splash.remove(), 600);
  };

  if (reduceMotion) {
    hideSplash();
    return;
  }

  animateIntroLetters();
  document.documentElement.classList.add('intro-lock');
  setTimeout(hideSplash, 2000); // SAVE THE DATE 화면 표시 시간 (ms)
}

// ============ 대문 사진 떠오르는 골드 반짝이 ============
function buildGoldSparkles() {
  const container = document.getElementById('coverSparkles');
  if (!container) return;

  const SPARK_COUNT = 22;
  let html = '';

  for (let i = 0; i < SPARK_COUNT; i++) {
    const left = Math.random() * 100; // %
    const size = 6 + Math.random() * 6; // 6px ~ 12px (하트 모양이 보이도록)
    const duration = 4 + Math.random() * 5; // 4s ~ 9s
    const delay = Math.random() * 8; // 0s ~ 8s
    const driftX = Math.round(Math.random() * 40 - 20); // -20px ~ 20px 좌우로 흔들림

    html += `<span class="spark" style="left:${left}%; width:${size}px; height:${size}px; animation-duration:${duration}s; animation-delay:${delay}s; --driftX:${driftX}px;"></span>`;
  }

  container.innerHTML = html;
}

// ============ 달력 생성 (2027년 3월) ============
function buildCalendar() {
  const grid = document.getElementById('calendarDates');
  const year = 2027, month = 2; // 3월
  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();
  const targetDate = WEDDING.date.getDate();

  let html = '';
  for (let i = 0; i < firstDay; i++) {
    html += '<span class="empty"></span>';
  }
  for (let d = 1; d <= lastDate; d++) {
    const cls = d === targetDate ? ' class="highlight"' : '';
    html += `<span${cls}>${d}</span>`;
  }
  grid.innerHTML = html;
}

// ============ 카운트다운 ============
function updateCountdown() {
  const now = new Date();
  const diff = WEDDING.date - now;

  const els = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    mins: document.getElementById('cd-mins'),
    secs: document.getElementById('cd-secs')
  };

  if (diff <= 0) {
    els.days.textContent = '00';
    els.hours.textContent = '00';
    els.mins.textContent = '00';
    els.secs.textContent = '00';
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  els.days.textContent = String(days).padStart(2, '0');
  els.hours.textContent = String(hours).padStart(2, '0');
  els.mins.textContent = String(mins).padStart(2, '0');
  els.secs.textContent = String(secs).padStart(2, '0');

  const ddayMsg = `${WEDDING.groom} ღ ${WEDDING.bride} 의 결혼식 ${days}일 전`;
  document.getElementById('ddayText').textContent = ddayMsg;
  document.getElementById('shareDday').textContent = `D - ${days}`;
}

// ============ 갤러리 생성 (images/gallery1.jpg ~ gallery10.jpg, 가로 스와이프) ============
const GALLERY_COUNT = 10;
// 갤러리에 보여줄 순서 (images/galleryN.jpg 의 N)
const GALLERY_ORDER = [2, 10, 1, 7, 4, 5, 3, 8, 9, 6];

function buildGallery() {
  const grid = document.getElementById('galleryGrid');
  let html = '';
  GALLERY_ORDER.forEach(n => {
    html += `
      <div class="photo-box gallery-item" data-src="images/gallery${n}.jpg?v=20261204i-v2">
        <img class="ph-img" src="images/gallery${n}.jpg?v=20261204i-v2" alt="갤러리 사진 ${n}"
             onload="if (this.naturalWidth > this.naturalHeight) this.parentElement.classList.add('is-landscape');"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
        <div class="photo-placeholder" style="display:none;">
          <span>gallery${n}.jpg</span>
        </div>
      </div>`;
  });
  grid.innerHTML = html;

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('.ph-img');
      if (img.style.display === 'none') return; // 이미지 없으면 라이트박스 생략
      openLightbox(item.dataset.src);
    });
  });

  setupGalleryNav(grid);
}

// ============ 갤러리 화살표 / 카운터 / 스와이프 힌트 ============
function setupGalleryNav(grid) {
  const prevBtn = document.getElementById('galleryPrev');
  const nextBtn = document.getElementById('galleryNext');
  const counter = document.getElementById('galleryCounter');
  const hintBadge = document.getElementById('galleryHintBadge');
  const total = GALLERY_ORDER.length;

  const updateCounter = () => {
    const idx = Math.round(grid.scrollLeft / grid.clientWidth);
    counter.textContent = `${Math.min(idx + 1, total)} / ${total}`;
  };
  updateCounter();

  let hintHidden = false;
  const hideHint = () => {
    if (hintHidden) return;
    hintHidden = true;
    hintBadge.classList.add('hide');
  };
  setTimeout(hideHint, 4000); // 계속 인터랙션이 없어도 일정 시간 후 자동으로 사라짐

  let scrollTimer;
  grid.addEventListener('scroll', () => {
    hideHint();
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(updateCounter, 80);
  });

  prevBtn.addEventListener('click', () => {
    hideHint();
    grid.scrollBy({ left: -grid.clientWidth, behavior: 'smooth' });
  });
  nextBtn.addEventListener('click', () => {
    hideHint();
    grid.scrollBy({ left: grid.clientWidth, behavior: 'smooth' });
  });
}

// ============ 라이트박스 ============
function openLightbox(src) {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  lbImg.src = src;
  lb.classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

// ============ 지도 버튼 링크 ============
function buildMapLinks() {
  // 지도 앱에서 '티웨딩 천안'으로 검색되도록 (주소+홀이름을 합치면 검색이 안 되는 경우가 많음)
  const q = encodeURIComponent(WEDDING.mapSearch);
  document.getElementById('btnKakao').href = `https://map.kakao.com/link/search/${q}`;
  document.getElementById('btnNaver').href = `https://map.naver.com/p/search/${q}`;
  document.getElementById('btnTmap').href = `tmap://search?name=${q}`;
}

// ============ 카카오맵 표시 (JS 키 연결 시에만 동작) ============
function initKakaoMap() {
  if (typeof kakao === 'undefined' || !kakao.maps) {
    return; // 키가 없거나 SDK 로드 실패 시 placeholder 유지
  }
  try {
    kakao.maps.load(() => {
      const coords = new kakao.maps.LatLng(WEDDING.lat, WEDDING.lng);
      const container = document.getElementById('kakaoMap');
      const map = new kakao.maps.Map(container, { center: coords, level: 3 });
      const marker = new kakao.maps.Marker({ map, position: coords });
      new kakao.maps.InfoWindow({
        content: '<div style="padding:4px 10px;font-size:12px;white-space:nowrap;">티웨딩 천안</div>'
      }).open(map, marker);
      document.getElementById('mapPlaceholder').style.display = 'none';
      container.classList.add('is-loaded');
    });
  } catch (err) {
    // 키가 유효하지 않으면 placeholder를 그대로 둠
  }
}

// ============ 계좌 아코디언 ============
function buildAccordion() {
  document.querySelectorAll('.acc-header').forEach(btn => {
    btn.addEventListener('click', () => {
      const body = document.getElementById(btn.dataset.target);
      const isOpen = btn.classList.contains('open');
      // 다른 아코디언 닫기
      document.querySelectorAll('.acc-header').forEach(b => {
        b.classList.remove('open');
        document.getElementById(b.dataset.target).style.maxHeight = null;
      });
      if (!isOpen) {
        btn.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}

// ============ 계좌번호 복사 ============
function buildCopyButtons() {
  document.querySelectorAll('.copy-icon-btn').forEach(btn => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast('계좌번호가 복사되었습니다');
      } catch (err) {
        showToast('복사에 실패했습니다');
      }
    });
  });
}

// ============ 스크롤 등장 애니메이션 ============
function setupScrollReveal() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 부모(신랑측) 블록은 왼쪽에서, 신부측 블록은 오른쪽에서 살짝 등장
  const familyBlocks = document.querySelectorAll('.family-block');
  if (familyBlocks[0]) familyBlocks[0].classList.add('reveal', 'reveal-left');
  if (familyBlocks[1]) {
    familyBlocks[1].classList.add('reveal', 'reveal-right');
    familyBlocks[1].style.transitionDelay = '120ms';
  }
  const familyDivider = document.querySelector('.family-divider');
  if (familyDivider) familyDivider.classList.add('reveal');

  // 나머지 섹션은 직계 자식 단위로 아래에서 위로 등장 (커버/갤러리 grid는 별도 처리)
  document.querySelectorAll('section').forEach(section => {
    if (section.classList.contains('cover')) return;
    Array.from(section.children).forEach(child => {
      if (child.classList.contains('family-block') || child.classList.contains('family-divider')) return;
      child.classList.add('reveal');
    });
  });

  const revealEls = document.querySelectorAll('.reveal');

  if (reduceMotion) {
    revealEls.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  revealEls.forEach(el => observer.observe(el));
}

// ============ 토스트 ============
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
}

// ============ 초기화 ============
document.addEventListener('DOMContentLoaded', () => {
  setupIntroSplash();
  buildGoldSparkles();
  buildCalendar();
  updateCountdown();
  setInterval(updateCountdown, 1000);
  buildGallery();
  buildMapLinks();
  initKakaoMap();
  buildAccordion();
  buildCopyButtons();
  setupScrollReveal();

  document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
});

// ============ 손가락 확대(핀치 줌)·더블탭 확대 막기 ============
// iOS Safari는 user-scalable=no 를 무시해서 제스처를 직접 막아야 함
(function blockZoom() {
  const stop = e => e.preventDefault();
  // iOS: 핀치 제스처
  document.addEventListener('gesturestart', stop, { passive: false });
  document.addEventListener('gesturechange', stop, { passive: false });
  document.addEventListener('gestureend', stop, { passive: false });
  // 두 손가락 이상 터치 이동 = 핀치
  document.addEventListener('touchmove', e => {
    if (e.touches.length > 1 || (e.scale !== undefined && e.scale !== 1)) e.preventDefault();
  }, { passive: false });
  // 더블탭 확대는 CSS touch-action 으로 막음 (버튼 연속 탭은 그대로 동작)
  // PC: Ctrl/Cmd + 휠 확대
  document.addEventListener('wheel', e => { if (e.ctrlKey || e.metaKey) e.preventDefault(); }, { passive: false });
})();
