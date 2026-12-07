/* =========================================================
   시안3 애니메이션 — jQuery + GSAP + ScrollTrigger
   v2 흐름을 그대로 이어받음
     · 로딩 화면 : js/loader.js (빛이 퍼지면 'loader:reveal')
     · 메인      : 이미지 마스크 리빌 → 텍스트 순차등장
     · 프로필    : 순차등장
     · 작업물    : 카드 순차등장 (3장이 한 화면에 들어가서 가로스크롤 대신)
     · 마무리    : 순차등장
   ========================================================= */
(function () {
  var root = document.documentElement;
  var hasMotion = window.jQuery && window.gsap && window.ScrollTrigger;

  // 라이브러리 로드 실패 시 숨김 상태 해제
  if (!hasMotion) root.classList.remove('js');
  if (!window.jQuery) return;

  $(function () {
    detailPopup();
    if (!hasMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    var mm = gsap.matchMedia();

    /* 모션 줄이기 설정 : 애니메이션 없이 모두 보이게 */
    mm.add('(prefers-reduced-motion: reduce)', function () {
      root.classList.remove('js');
    });

    mm.add('(prefers-reduced-motion: no-preference)', function () {
      mainReveal();
      sequence('.v3-profile', [
        '.v3-profile .v3-label',
        '.v3-profile__title',
        '.v3-side__photo',
        '.v3-side__en',
        '.v3-side__role',
        '.v3-edu',
        '.v3-cert',
        '.v3-exp',
        '.v3-skills',
        '.v3-contact'
      ], 0.12, 'top 65%');
      sequence('.v3-works', [
        '.v3-works .v3-label',
        '.v3-works__title',
        '.v3-works__desc',
        '.v3-work'
      ], 0.15, 'top 65%');
      sequence('.v3-ending', [
        '.v3-ending .v3-label',
        '.v3-ending__title',
        '.v3-ending__desc',
        '.v3-ending__line'
      ], 0.2, 'top 85%'); // 페이지 맨 끝이라 너무 늦게 시작하면 안 보일 수 있음
    });

    /* 이미지 로드 후 위치 재계산 */
    $(window).on('load', function () {
      ScrollTrigger.refresh();
    });
  });

  /* ---------------------------------------------------------
     1. 메인 — 이미지 마스크 리빌
        마스크가 왼쪽 → 오른쪽으로 열리고, 안쪽 이미지는 확대 → 원래 크기
        이어서 라벨 → PORTFOLIO → 부제 → 포인트 라인 → 이름 → 문장 → 스크롤 안내
     --------------------------------------------------------- */
  function mainReveal() {
    var $mask = $('.v3-main__bg');
    var $img = $mask.find('img');
    var $text = $('.v3-main__text').children().add('.v3-main__scroll');

    var tl = gsap.timeline({ paused: true })
      .fromTo($mask[0],
        { clipPath: 'inset(0% 100% 0% 0%)' },
        { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'power4.inOut' }
      )
      .fromTo($img[0],
        { scale: 1.25, transformOrigin: '50% 50%' },
        { scale: 1, duration: 2.2, ease: 'power3.out' },
        0
      )
      .fromTo($text.toArray(),
        { autoAlpha: 0, y: 30 },
        { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12 },
        0.9
      )
      // 포인트 라인 : 왼쪽부터 한 줄씩 그어짐
      .from('.v3-main__lines i', {
        scaleX: 0, transformOrigin: '0 50%', duration: 0.5, ease: 'power2.out', stagger: 0.12
      }, 1.4);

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
     2. 순차등장 — 목록 순서대로 아래에서 위로
     --------------------------------------------------------- */
  function sequence(trigger, list, stagger, start) {
    var order = [];
    $.each(list, function (_, sel) {
      $(sel).each(function () { order.push(this); });
    });

    gsap.fromTo(order,
      { autoAlpha: 0, y: 40 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: stagger,
        clearProps: 'transform', // 카드 hover 이동이 막히지 않게
        scrollTrigger: {
          trigger: trigger,
          start: start,
          once: true
        }
      }
    );
  }

  /* ---------------------------------------------------------
     3. 프로젝트 상세 (Figma 253:239)
        PROCESS 버튼 → 해당 카드의 번호·이미지로 상세 화면 채움
     --------------------------------------------------------- */
  function detailPopup() {
    var $detail = $('.v3-detail');
    var $lastBtn = null;

    function openDetail($work, $btn) {
      $detail.find('.v3-detail__no').text($work.data('no'));
      $detail.find('.v3-detail__img img')
        .attr('src', $work.data('img'))
        .attr('alt', $work.find('.v3-work__thumb img').attr('alt'));

      $lastBtn = $btn;
      $detail.prop('hidden', false);
      $('body').css('overflow', 'hidden');
      requestAnimationFrame(function () { $detail.addClass('is-open'); });
      $detail.find('.v3-detail__close').trigger('focus');
    }

    function closeDetail() {
      $detail.removeClass('is-open');
      $('body').css('overflow', '');
      setTimeout(function () { $detail.prop('hidden', true); }, 350);
      if ($lastBtn) $lastBtn.trigger('focus');
    }

    $('.v3-open').on('click', function () {
      openDetail($(this).closest('.v3-work'), $(this));
    });

    $detail.find('.v3-detail__close').on('click', closeDetail);

    $(document).on('keydown', function (e) {
      if (e.key === 'Escape' && !$detail.prop('hidden')) closeDetail();
    });

    // 링크가 아직 없는 WEBSITE / PDF 버튼은 페이지 맨 위로 튀지 않게
    $('.v3-work a[href="#"]').on('click', function (e) { e.preventDefault(); });
  }
})();
