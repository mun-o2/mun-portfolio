import logs from '../content/logs.js';

const list = document.querySelector('.log-list');
const template = document.querySelector('#log-entry');

export function renderLogs(worksById) {
  const entries = [...logs].sort((a, b) =>
    Number(!!b.pinned) - Number(!!a.pinned) || b.date.localeCompare(a.date)
  );

  list.replaceChildren(...entries.map(log => {
    const row = template.content.firstElementChild.cloneNode(true);
    row.classList.toggle("pinned", Boolean(log.pinned));
    if (!log.pinned) row.querySelector('.log-pin').remove();
    const time = row.querySelector('time');
    time.dateTime = log.date;
    time.textContent = log.date.replaceAll('-', '.');
    row.querySelector('h3').textContent = log.title;
    row.querySelector('.log-card-text').textContent =
      Array.isArray(log.text) ? log.text.join('\n\n') : (log.text || '');

    const tags = row.querySelector('.log-tags');
    const names = (log.tags || []).map(name => name.trim().replace(/^#+/, ''));
    for (const name of new Set(names.filter(Boolean))) {
      const tag = document.createElement('span');
      tag.className = 'log-tag';
      tag.textContent = '#' + name;
      tags.append(tag);
    }

    if (log.url?.startsWith('#work/') && worksById.has(log.url.slice(6))) {
      const link = row.querySelector('.source');
      link.href = log.url;
      link.textContent = log.linkLabel || '作品を見る';
      link.hidden = false;
    }
    return row;
  }));
}
