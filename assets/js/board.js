(function () {
  const panelsRoot = document.querySelector(".hub-panels");
  if (!panelsRoot) return;

  const tablist = document.querySelector(".family-switch");
  const tabs = [...document.querySelectorAll('.family-switch [role="tab"]')];
  const panels = new Map(
    tabs.map((tab) => [
      tab.dataset.family,
      document.getElementById(tab.getAttribute("aria-controls")),
    ]),
  );
  let active = "software";

  function render() {
    panelsRoot.dataset.active = active;
    for (const tab of tabs) {
      const family = tab.dataset.family;
      const selected = family === active;
      const panel = panels.get(family);
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panel.hidden = !selected;
      panel.inert = !selected;
    }
  }

  function select(family, moveFocus) {
    active = family;
    render();
    if (moveFocus) {
      tabs.find((tab) => tab.dataset.family === family).focus();
    }
  }

  for (const tab of tabs) {
    tab.addEventListener("click", () => select(tab.dataset.family));
  }

  tablist.addEventListener("keydown", (event) => {
    const index = tabs.findIndex((tab) => tab.dataset.family === active);
    let next = null;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft")
      next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    select(tabs[next].dataset.family, true);
  });

  render();
})();
