(() => {
  'use strict';
  const tools = document.querySelector('.catalog-tools');
  const cards = [...document.querySelectorAll('#project-results > .card')];
  if (!tools || !cards.length) return;

  const search = document.querySelector('#project-search');
  const reset = document.querySelector('#project-reset');
  const count = document.querySelector('#project-count');
  const empty = document.querySelector('#project-empty');
  const more = document.querySelector('.catalog-more');
  const filters = [...tools.querySelectorAll('[data-project-filter]')];
  let active = 'all';
  const normal = text => text.toLocaleLowerCase('ru').normalize('NFKC').replace(/ё/g, 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const rows = cards.map(card => ({
    card,
    text: normal([
      card.querySelector('h3')?.textContent,
      card.querySelector('.card-body > p')?.textContent,
      card.querySelector('.card-top .mono')?.textContent,
      [...card.querySelectorAll('.tags li')].map(tag => tag.textContent).join(' '),
      card.querySelector('.shot')?.getAttribute('aria-label'),
      card.querySelector('img')?.alt,
      card.querySelector('a[href*="?start=p_"]')?.search.match(/^\?start=p_(.+)$/)?.[1],
    ].filter(Boolean).join(' ')),
  }));

  function apply() {
    const query = normal(search.value);
    const words = query ? query.split(' ') : [];
    let visible = 0;
    for (const { card, text } of rows) {
      const categoryMatches = active === 'all' || card.classList.contains('project-' + active);
      card.hidden = !categoryMatches || !words.every(word => text.includes(word));
      if (!card.hidden) visible++;
    }
    count.textContent = 'Показано: ' + visible + ' из ' + rows.length;
    empty.hidden = visible !== 0;
    if (more) more.hidden = words.length > 0 || active !== 'all';
    for (const button of filters) {
      button.setAttribute('aria-pressed', String(button.dataset.projectFilter === active));
    }
  }

  search.addEventListener('input', apply);
  search.addEventListener('search', apply);
  reset.addEventListener('click', () => {
    search.value = '';
    active = 'all';
    apply();
    search.focus();
  });
  for (const button of filters) {
    button.addEventListener('click', () => {
      active = button.dataset.projectFilter;
      apply();
    });
  }
  apply();
  tools.hidden = false;
})();
