// Filter buttons and search for the publication list. Without this script the full list still shows.
{
  const list = document.getElementById('pubs');
  const items = [...list.querySelectorAll('li')];
  const find = document.getElementById('find');
  const buttons = [...document.querySelectorAll('[data-show]')];
  const kinds = {
    selected: li => li.classList.contains('selected'),
    journal: li => !li.classList.contains('chapter'),
    chapter: li => li.classList.contains('chapter')
  };
  const plain = s => s.toLowerCase().normalize('NFKD').replace(/[\u2010-\u2015]/g, '-').replace(/\s+/g, ' ');
  let show = 'selected';
  function draw() {
    const words = plain(find.value).split(' ').filter(Boolean);
    let n = 0;
    for (const li of items) {
      const text = plain(li.textContent);
      li.hidden = !(kinds[show](li) && words.every(w => text.includes(w)));
      if (!li.hidden) n++;
    }
    for (const b of buttons) b.setAttribute('aria-pressed', b.dataset.show === show);
    document.getElementById('count').textContent = n ? n + (n === 1 ? ' publication' : ' publications') : 'Nothing matches that search in this list.';
  }
  for (const b of buttons) {
    b.append(' (' + items.filter(kinds[b.dataset.show]).length + ')');
    b.addEventListener('click', () => { show = b.dataset.show; draw(); });
  }
  find.addEventListener('input', draw);
  document.querySelector('.tools').hidden = false;
  draw();
}
