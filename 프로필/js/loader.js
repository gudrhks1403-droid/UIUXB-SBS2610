/* =========================================================
   로딩 화면 — "일상의 리듬에서 새로운 세계로의 도약"
   반복되는 일상의 리듬이 하나의 빛으로 응축되고,
   아무것도 없는 공간을 가로질러 새로운 세계(포트폴리오 표지)에 도달한다.

   Figma : 로딩 화면 · 장면별 편집용 (239:50) — 좌표는 1920 x 950 기준
     01 반복 RHYTHM      : 8 x 6 격자의 입자가 리듬처럼 맥동
     02 연결 CONNECTION  : 입자가 흩어지며 중심과 선으로 이어짐
     03 응축 FOCUS       : 입자가 중심으로 모여 황금빛 별이 됨
     04 도약 LEAP        : 별이 궤적을 그리며 날아오름
     05 도달 ARRIVAL     : 궤적 끝(표지의 태양 자리)에 도달
     06 확산 REVEAL      : 빛이 퍼지며 포트폴리오 표지가 드러남

   06 장면에서 빛이 퍼지기 시작하면 html 에 .is-revealed 를 붙이고
   'loader:reveal' 이벤트를 보냄 → v2.js 의 표지 마스크 리빌이 빛 아래에서 시작
   끝나면 .is-loaded 를 붙이고 로딩 화면을 DOM 에서 제거
   ========================================================= */
(function () {
  var root = document.documentElement;
  var loader = document.querySelector('.v2-loader');
  var revealed = false, finished = false;

  function reveal() {
    if (revealed) return;
    revealed = true;
    root.classList.add('is-revealed');
    root.classList.remove('is-loading');           // 스크롤 잠금 해제
    document.dispatchEvent(new CustomEvent('loader:reveal'));
  }

  function done() {
    if (finished) return;
    finished = true;
    reveal();
    root.classList.add('is-loaded');
    if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }

  if (!loader) return;

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!window.gsap || reduce) {
    done();
    return;
  }

  /* ---------- Figma 좌표 데이터 (입자 중심 x, y, 색) ---------- */
  var S1 = '694,285,#3455f5|770,285,#58c8f5|846,285,#b8f238|922,285,#ffd84d|998,285,#f2f5fc|1074,285,#3455f5|1150,285,#58c8f5|1226,285,#b8f238|694,361,#ffd84d|770,361,#f2f5fc|846,361,#3455f5|922,361,#58c8f5|998,361,#b8f238|1074,361,#ffd84d|1150,361,#f2f5fc|1226,361,#3455f5|694,437,#58c8f5|770,437,#b8f238|846,437,#ffd84d|922,437,#f2f5fc|998,437,#3455f5|1074,437,#58c8f5|1150,437,#b8f238|1226,437,#ffd84d|694,513,#f2f5fc|770,513,#3455f5|846,513,#58c8f5|922,513,#b8f238|998,513,#ffd84d|1074,513,#f2f5fc|1150,513,#3455f5|1226,513,#58c8f5|694,589,#b8f238|770,589,#ffd84d|846,589,#f2f5fc|922,589,#3455f5|998,589,#58c8f5|1074,589,#b8f238|1150,589,#ffd84d|1226,589,#f2f5fc|694,665,#3455f5|770,665,#58c8f5|846,665,#b8f238|922,665,#ffd84d|998,665,#f2f5fc|1074,665,#3455f5|1150,665,#58c8f5|1226,665,#b8f238';
  var S2 = '1080,475|857.1,569.2|973.9,316.6|1068.6,616.7|765,440.5|1143.5,358.3|898.5,703.9|841.8,247.4|1219.3,569.7|686.9,587.8|1093.5,189.7|1060.1,794.2|856.2,414.8|1096.2,445|868.6,605.1|937.1,298|1111.4,602.6|742.7,484|1128,307.8|948.2,731.2|783.2,263.1|1252.9,514.4|701.4,654.9|1033.4,148.7|1019.7,579.1|827.1,432.6|1104.3,408.3|891.1,639.7|893,288.7|1152.5,576.2|730.8,535.4|1098.7,259.2|1006.8,747|726.4,294.1|1273.9,449|732.9,720.6|960.6,355|1053.7,578.3|801.7,460.3|1102.2,367.1|924.6,669.8|844.1,290.9|1188.6,537.6|731.8,592.1|1055.9,216.2|1071.5,748.7|675.3,340.1|1279.6,376.4';
  var S3 = '980,475|942.9,490.7|962.3,448.6|978.1,498.6|927.5,469.3|990.6,455.5|949.7,513.1|940.3,437.1|1003.2,490.8|914.5,493.8|982.3,427.4|976.7,528.2|942.7,465|982.7,470|944.8,496.7|956.2,445.5|985.2,496.3|923.8,476.5|988,447.1|958,517.7|930.5,439.7|1008.8,481.6|916.9,505|972.2,420.6|969.9,492.4|937.8,467.9|984.1,463.9|948.5,502.4|948.8,443.9|992.1,491.9|921.8,485.1|983.1,439|967.8,520.3|921.1,444.8|1012.3,470.7|922.1,515.9|960.1,455|975.6,492.2|933.6,472.6|983.7,457|954.1,507.5|940.7,444.3|998.1,485.4|922,494.5|976,431.9|978.6,520.6|912.6,452.5|1013.3,458.6';

  function parse(str) {
    return str.split('|').map(function (s) {
      var p = s.split(',');
      return { x: parseFloat(p[0]), y: parseFloat(p[1]), c: p[2] };
    });
  }
  var s1 = parse(S1), s2 = parse(S2), s3 = parse(S3);

  var CX = 960, CY = 475;                         // 화면 중심
  // 이동 궤적 (Figma 05 · 도달 : M 0 424 C 240 174 546.7 32.7 920 0, 원점 560/311)
  var P0 = { x: 560, y: 735 }, P1 = { x: 800, y: 485 },
      P2 = { x: 1106.7, y: 343.7 }, P3 = { x: 1480, y: 311 };

  function bezier(t) {
    var u = 1 - t;
    return {
      x: u * u * u * P0.x + 3 * u * u * t * P1.x + 3 * u * t * t * P2.x + t * t * t * P3.x,
      y: u * u * u * P0.y + 3 * u * u * t * P1.y + 3 * u * t * t * P2.y + t * t * t * P3.y
    };
  }

  /* ---------- SVG 요소 생성 ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  var svg = loader.querySelector('.v2-loader__stage');
  var gLines = svg.querySelector('.v2-loader__lines');
  var gDots = svg.querySelector('.v2-loader__dots');
  var core = svg.querySelector('.v2-loader__core');
  var trails = svg.querySelectorAll('.v2-loader__trail');

  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    parent.appendChild(n);
    return n;
  }

  var dots = [], lines = [];
  s1.forEach(function (p) {
    lines.push(el('line', { x1: CX, y1: CY, x2: CX, y2: CY, stroke: '#58c8f5', 'stroke-opacity': 0.28, 'stroke-width': 1, opacity: 0 }, gLines));
    dots.push(el('circle', { cx: p.x, cy: p.y, r: 5, fill: p.c }, gDots));
  });

  // 세로 화면 : 장면이 잘리지 않도록 보이는 영역을 좁힘
  function fitViewBox() {
    var portrait = window.innerWidth / window.innerHeight < 1;
    svg.setAttribute('viewBox', portrait ? '540 130 960 760' : '0 0 1920 950');
    svg.setAttribute('preserveAspectRatio', portrait ? 'xMidYMid meet' : 'xMidYMid slice');
  }
  fitViewBox();
  window.addEventListener('resize', fitViewBox);

  /* ---------- 타임라인 ---------- */
  var travel = { t: 0 };
  var tl = gsap.timeline({ onComplete: done });

  // 01 · 반복 RHYTHM — 입자가 차례로 나타나고, 물결처럼 두 번 맥동
  tl.from(dots, {
      attr: { r: 0 }, opacity: 0, duration: 0.5, ease: 'back.out(3)',
      stagger: { each: 0.012, grid: [6, 8], from: 'start' }
    })
    .to(dots, {
      attr: { r: 7.5 }, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 1,
      stagger: { each: 0.025, grid: [6, 8], from: 'start', axis: 'x' }
    }, '+=0.1')

  // 02 · 연결 CONNECTION — 흩어지며 중심과 선으로 이어짐
    .addLabel('connect', '+=0.05')
    .to(dots, {
      attr: { cx: function (i) { return s2[i].x; }, cy: function (i) { return s2[i].y; }, r: 5 },
      duration: 1.1, ease: 'power3.inOut', stagger: 0.006
    }, 'connect')
    .to(lines, {
      attr: { x2: function (i) { return s2[i].x; }, y2: function (i) { return s2[i].y; } },
      opacity: 1, duration: 1.1, ease: 'power3.inOut', stagger: 0.006
    }, 'connect')

  // 03 · 응축 FOCUS — 선이 거둬지고 입자가 소용돌이치며 하나의 빛이 됨
    .addLabel('focus', '+=0.35')
    .to(lines, { attr: { x2: CX, y2: CY }, opacity: 0, duration: 0.6, ease: 'power2.in' }, 'focus')
    .to(dots, {
      attr: { cx: function (i) { return s3[i].x; }, cy: function (i) { return s3[i].y; } },
      duration: 0.8, ease: 'power3.inOut'
    }, 'focus')
    .to(core, { attr: { r: 90 }, opacity: 1, duration: 0.9, ease: 'power2.out' }, 'focus+=0.35')
    .to(dots, { attr: { cx: CX, cy: CY, r: 1.5 }, opacity: 0, duration: 0.5, ease: 'power2.in' }, 'focus+=0.85')

  // 04 · 도약 LEAP — 빛이 작게 응축된 뒤 궤적의 출발점으로
    .addLabel('leap', '+=0.15')
    .to(core, { attr: { r: 60, cx: P0.x, cy: P0.y }, duration: 0.55, ease: 'power2.inOut' }, 'leap')

  // 04 → 05 · 아무것도 없는 공간을 가로질러 도달
    .to(travel, {
      t: 1, duration: 1.5, ease: 'power2.inOut',
      onUpdate: function () {
        var pt = bezier(travel.t);
        core.setAttribute('cx', pt.x);
        core.setAttribute('cy', pt.y);
        core.setAttribute('r', 60 + 55 * travel.t);          // 120 → 230 지름
        for (var i = 0; i < trails.length; i++) {
          trails[i].style.strokeDashoffset = 1 - travel.t;    // 지나온 자리에 궤적이 남음
        }
      }
    }, '+=0.05')

  // 05 · 도달 ARRIVAL — 한 번 숨 쉬듯 빛남
    .to(core, { attr: { r: 135 }, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 1 })

  // 06 · 확산 REVEAL — 빛이 화면 전체로 퍼지며 표지가 드러남
    .addLabel('reveal')
    .to(core, { attr: { r: 1800 }, duration: 1.1, ease: 'power3.in' }, 'reveal')
    .to(trails, { opacity: 0, duration: 0.5 }, 'reveal')
    .call(reveal, null, 'reveal+=0.6')               // 빛 아래에서 표지 리빌 시작
    .to(loader, { opacity: 0, duration: 0.7, ease: 'power1.out' }, 'reveal+=0.75');

  // 전체 속도 (1 = Figma 기준 약 9초 → 1.3배속 약 7초)
  tl.timeScale(1.3);

  // 건너뛰기
  var skip = loader.querySelector('.v2-loader__skip');
  if (skip) skip.addEventListener('click', function () { tl.kill(); done(); });
})();
