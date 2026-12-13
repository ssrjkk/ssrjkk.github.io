(() => {
  const tabs = [...document.querySelectorAll('[data-console-tab]')];
  const ids = ['heroPaneLmsr', 'heroPaneTelegram', 'heroPaneX402'];
  function select(index, focus = false) {
    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      tab.id = `tippy-demo-tab-${i}`;
      tab.setAttribute('aria-controls', ids[i]);
      const pane = document.getElementById(ids[i]);
      pane.classList.toggle('active', active);
      pane.hidden = !active;
      pane.setAttribute('aria-labelledby', tab.id);
    });
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', event => {
      const keys = { ArrowLeft: (i + 2) % 3, ArrowRight: (i + 1) % 3, Home: 0, End: 2 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      select(keys[event.key], true);
    });
  });
  select(0);
})();
