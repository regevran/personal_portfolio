(function () {
  var root = document.documentElement;
  document.addEventListener(
    'pointerdown',
    function () {
      root.classList.add('using-pointer');
    },
    true
  );
  document.addEventListener(
    'keydown',
    function () {
      root.classList.remove('using-pointer');
    },
    true
  );

  var viewport = document.querySelector('.board-viewport');
  if (!viewport) return;

  function centeredLeft() {
    var max = viewport.scrollWidth - viewport.clientWidth;
    var portraitX = viewport.scrollWidth * 0.523;
    return Math.min(max, Math.max(0, portraitX - viewport.clientWidth / 2));
  }

  function centerBoard() {
    if (location.hash) return;
    if (viewport.scrollWidth <= viewport.clientWidth) {
      viewport.scrollLeft = 0;
      return;
    }
    viewport.scrollLeft = centeredLeft();
  }

  function panFromWheel(event) {
    if (viewport.scrollWidth <= viewport.clientWidth) return;
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      viewport.scrollLeft += event.deltaY;
      event.preventDefault();
    }
  }

  window.addEventListener('load', centerBoard);
  window.addEventListener('resize', centerBoard);
  viewport.addEventListener('wheel', panFromWheel, { passive: false });
})();
