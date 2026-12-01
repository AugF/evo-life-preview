document.querySelectorAll('[data-view-tabs]').forEach((tabs) => {
  const group = tabs.dataset.viewTabs;
  const buttons = [...tabs.querySelectorAll('button[data-view-target]')];
  const panels = [...document.querySelectorAll(`[data-view-group="${group}"]`)];
  buttons.forEach((button) => button.addEventListener('click', () => {
    buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    panels.forEach((panel) => panel.classList.toggle('active', panel.dataset.viewPanel === button.dataset.viewTarget));
  }));
});
