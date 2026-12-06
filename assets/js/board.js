(function () {
  const board = document.querySelector('.board');
  if (!board) return;

  const desktop = window.matchMedia('(min-width: 46rem)');
  const buttons = [...board.querySelectorAll('.board-hotspot')];
  const menus = new Map(buttons.map((button) => [
    button.dataset.family,
    document.getElementById(button.getAttribute('aria-controls')),
  ]));
  let pinned = '';
  let hovered = '';

  function render() {
    const active = hovered || pinned;
    board.dataset.active = active;
    for (const button of buttons) {
      const family = button.dataset.family;
      button.setAttribute('aria-pressed', String(pinned === family));
      menus.get(family).inert = !desktop.matches && family !== active;
    }
  }

  for (const button of buttons) {
    const family = button.dataset.family;
    const menu = menus.get(family);
    button.hidden = false;
    button.addEventListener('click', () => {
      pinned = pinned === family ? '' : family;
      hovered = '';
      render();
    });

    button.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      hovered = family;
      render();
    });
    for (const target of [button, menu]) {
      target.addEventListener('pointerleave', (event) => {
        if (event.pointerType !== 'mouse' || hovered !== family) return;
        if (button.contains(event.relatedTarget) || menu.contains(event.relatedTarget)) return;
        hovered = '';
        render();
      });
    }
  }

  board.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !board.dataset.active) return;
    const button = buttons.find((item) => item.dataset.family === board.dataset.active);
    pinned = '';
    hovered = '';
    render();
    button.focus();
  });
  desktop.addEventListener('change', render);
  render();
})();
