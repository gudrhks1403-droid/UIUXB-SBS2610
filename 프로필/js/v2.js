/* =========================================================
   시안2 애니메이션 — jQuery + GSAP + ScrollTrigger
   Figma 메모 기준
     · 커버   : 이미지 마스크 리빌
     · 프로필 : 순차등장
     · 작업물 : 가로스크롤
   ========================================================= */
(function () {
  var root = document.documentElement;

  // 라이브러리 로드 실패 시 숨김 상태 해제 후 종료
  if (!window.jQuery || !window.gsap || !window.ScrollTrigger) {
    root.classList.remove('js');
    return;
  }

  $(function () {
    gsap.registerPlugin(ScrollTrigger);

    var mm = gsap.matchMedia();

    /* 모션 줄이기 설정 : 애니메이션 없이 모두 보이게 */
    mm.add('(prefers-reduced-motion: reduce)', function () {
      root.classList.remove('js');
    });

    mm.add({
      isDesktop: '(min-width: 1024px)',
      motionOK: '(prefers-reduced-motion: no-preference)'
    }, function (context) {
      if (!context.conditions.motionOK) return;

      coverMaskReveal();
      profileSequence();
      if (context.conditions.isDesktop) worksSlide();
      footerSequence(); // 가로스크롤(pin) 뒤에 만들어야 푸터 위치가 정확히 계산됨
    });

    /* 이미지 로드 후 위치 재계산 */
    $(window).on('load', function () {
      ScrollTrigger.refresh();
    });
  });

  /* ---------------------------------------------------------
     1. 커버 — 이미지 마스크 리빌
        마스크가 왼쪽 → 오른쪽으로 열리고, 안쪽 이미지는 확대 → 원래 크기
     --------------------------------------------------------- */
  function coverMaskReveal() {
    var $mask = $('.v2-cover__mask');
    var $img = $mask.find('.v2-cover__img');

    var tl = gsap.timeline({ paused: true })
      .fromTo($mask[0],
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power4.inOut' }
      )
      .fromTo($img[0],
        { scale: 1.25, transformOrigin: '50% 50%' },
        { scale: 1, duration: 2.2, ease: 'power3.out' },
        0
      );

    // 로딩 화면의 빛이 퍼지기 시작하고(loader:reveal) + 이미지가 준비된 뒤 리빌 시작
    function playWhenImageReady() {
      if ($img[0].complete && $img[0].naturalWidth) {
        tl.play();
      } else {
        $img.one('load error', function () { tl.play(); });
      }
    }

    var hasLoader = document.querySelector('.v2-loader');
    if (!hasLoader || root.classList.contains('is-revealed')) {
      playWhenImageReady();
    } else {
      document.addEventListener('loader:reveal', playWhenImageReady, { once: true });
    }
  }

  /* ---------------------------------------------------------
     2. 프로필 — 순차등장
        카드 배경 → 사진 → 이름 → 문장
        → Bento 타일 : EDUCATION → CERTIFICATION → PHONE → E-MAIL
        → EXTERNAL ACTIVITIES → SKILLS
     --------------------------------------------------------- */
  function profileSequence() {
    // 등장 순서 (DOM 순서가 아닌 이 목록 순서대로)
    var sequence = [
      '.v2-profile__card',
      '.v2-side__photo',
      '.v2-side__name',
      '.v2-slogan',
      // Bento 타일 : 그리드 배치 순서대로
      '.v2-edu',
      '.v2-cert',
      '.v2-phone',
      '.v2-mail',
      '.v2-ext',
      '.v2-skills'
    ];

    var order = [];
    $.each(sequence, function (_, sel) {
      $(sel).each(function () { order.push(this); });
    });

    gsap.fromTo(order,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: '.v2-profile',
          start: 'top 65%',
          once: true
        }
      }
    );
  }

  /* ---------------------------------------------------------
     2-1. 마무리(마지막 페이지) — 순차등장
          카드 배경 → 배경 질감 → 강조 문장 → 이름 문장
     --------------------------------------------------------- */
  function footerSequence() {
    var sequence = [
      '.v2-footer__card',
      '.v2-footer__bg',
      '.v2-footer__strong',
      '.v2-footer__light'
    ];

    var order = [];
    $.each(sequence, function (_, sel) {
      $(sel).each(function () { order.push(this); });
    });

    gsap.fromTo(order,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.2,
        scrollTrigger: {
          trigger: '.v2-footer',
          start: 'top 85%', // 페이지 맨 끝이라 너무 늦게 시작하면 안 보일 수 있음
          once: true
        }
      }
    );
  }

  /* ---------------------------------------------------------
     3. 작업물 — 가로스크롤
        섹션을 화면에 고정(pin)하고, 세로 스크롤 양만큼 리스트를 왼쪽으로 이동
        마지막 카드 오른쪽 끝이 왼쪽 여백(1920 기준 260)과 같은 위치에서 멈춤
        모바일은 CSS 가로 스크롤(scroll-snap)로 대체
     --------------------------------------------------------- */
  function worksSlide() {
    var $list = $('.v2-works__list');

    function getDistance() {
      var listLeft = $list.position().left; // 1920 기준 260
      return Math.max(0, $list[0].scrollWidth - (window.innerWidth - listLeft * 2));
    }

    gsap.to($list[0], {
      x: function () { return -getDistance(); },
      ease: 'none',
      scrollTrigger: {
        trigger: '.v2-works',
        start: 'top top',
        end: function () { return '+=' + getDistance(); },
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true
      }
    });
  }
})();
