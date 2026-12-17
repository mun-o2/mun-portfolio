// Brand marks from https://github.com/simple-icons/simple-icons
import githubIcon from '../assets/github.svg';
import xIcon from '../assets/x.svg';
import { renderLogs } from './logs.js';
const [logoUrl] = Object.values(import.meta.glob('../assets/mun.{png,jpg,jpeg,webp}', {
  eager: true, query: '?url', import: 'default'
}));

function showLogo(container) {
  const logo = document.createElement('img');
  logo.alt = 'mun';
  logo.src = logoUrl;
  container.replaceChildren(logo);
}

if (logoUrl) {
  showLogo(document.querySelector('h1 a'));
}

const { works: contentWorks, profile } = window.MunFloatContent;
const sortedWorks = [...contentWorks].sort((a, b) =>
  String(b.year || '').localeCompare(String(a.year || ''), 'ja', { numeric: true })
);
const works = sortedWorks.slice(0, 4);
const field = document.querySelector('#field');
const caption = document.querySelector('#caption');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const gallery = document.querySelector('#works-view');
const dialog = document.querySelector('#work-dialog');
const hero = document.querySelector('#hero');
const logPage = document.querySelector('#log');
const categoryNav = document.querySelector('#category-nav');
const navLogos = import.meta.glob('../assets/{about,works,log}.png', {
  eager: true, query: '?url', import: 'default'
});
for (const button of categoryNav.querySelectorAll('a')) {
  const name = button.hash.slice(1).replace('-view', '');
  const src = navLogos[`../assets/${name}.png`];
  if (!src) continue;
  const icon = document.createElement('img');
  icon.alt = '';
  icon.src = src;
  button.prepend(icon);
}

const worksById = new Map(sortedWorks.map((work, index) => [work.id, index]));

let position = 0;
let target = 0;
let animationFrame = 0;
let pointerGesture = null;

const byId = id => document.getElementById(id);
const wrap = index => ((index % works.length) + works.length) % works.length;
const step = () => cards[0].offsetWidth + Math.min(58, field.clientWidth * .05);

function createCard(item, index) {
  const element = document.createElement('div');
  element.className = 'card-slot';
  element.dataset.item = index;
  element.style.setProperty('--period', item.floatDuration || '3.7s');
  element.style.setProperty('--delay', item.floatDelay || '-1.2s');
  element.innerHTML = '<button class="work-card" type="button"><img alt="" draggable="false"><span class="new-badge" hidden>new</span><span class="name"></span></button>';
  const cardImage = element.querySelector('img');
  cardImage.src = item.image;
  cardImage.style.objectFit = item.imageFit || 'cover';
  cardImage.style.objectPosition = item.imagePosition || 'center';
  element.querySelector('.name').textContent = item.name;
  element.querySelector('.new-badge').hidden = !item.new;
  element.querySelector('button').setAttribute('aria-label', `${item.name}の詳細`);
  return element;
}

const cards = works.map(createCard);
field.append(...cards);
sortedWorks.forEach((work, index) => {
  const tile = (cards[index] ?? createCard(work, index)).querySelector('button').cloneNode(true);
  tile.onclick = () => enter('work/' + work.id);
  byId('work-grid').append(tile);
});

const allWorks = byId('works-all');
const dots = works.map((work, index) => {
  const dot = document.createElement('button');
  dot.type = 'button';
  dot.setAttribute('aria-label', work.name + 'を表示');
  dot.onclick = () => chooseNearest(index);
  byId('work-dots').append(dot);

  return dot;
});

function chooseNearest(index) {
  const cycle = Math.round((position - index) / works.length);
  choose(index + cycle * works.length);
}

function draw() {
  if (gallery.hidden || !cards.length) return;
  const center = wrap(Math.round(position));
  const spacing = step();
  cards.forEach((element, index) => {
    // Wrap each card at the hidden ends of the row.
    const distance = index - position - works.length * Math.round((index - position) / works.length);
    const offset = Math.min(1, Math.abs(distance));
    const button = element.querySelector('.work-card');
    element.style.transform = `translate(-50%, -50%) translateX(${distance * spacing}px) scale(${1 - offset * .12})`;
    element.style.opacity = Math.max(0, Math.min(1, 2 - Math.abs(distance)));
    element.inert = Math.abs(distance) >= 1.5;
    dots[index].setAttribute('aria-current', String(index === center));
    button.tabIndex = index === center ? 0 : -1;
    button.setAttribute('aria-label', index === center ? `${works[index].name}の詳細` : `${works[index].name}を中央に表示`);
  });
}

function choose(index, automatic = false) {
  scheduleSlide();
  cancelAnimationFrame(animationFrame);
  target = index;
  const item = works[wrap(index)];
  if (!automatic) caption.textContent = item.name;

  const start = position;
  const startTime = performance.now();

  function tick(now) {
    const progress = motion.matches ? 1 : Math.min(1, Math.max(0, now - startTime) / (automatic ? 650 : 220));
    const eased = automatic ? progress * progress * (3 - 2 * progress) : 1 - (1 - progress) ** 3;
    position = progress === 1 ? index : start + (index - start) * eased;
    draw();

    if (progress < 1) {
      animationFrame = requestAnimationFrame(tick);
    }
  }

  tick(startTime);
}

function activeButton() {
  return cards.find(element => element.querySelector('.work-card').tabIndex === 0)
    .querySelector('.work-card');
}

function renderFacts(work) {
  const facts = byId('facts');
  facts.replaceChildren();

  const factsToRender = [];
  if (work.year) factsToRender.push({ label: '制作', value: work.year });
  if (work.role) factsToRender.push({ label: '担当', value: work.role });
  for (const fact of work.facts || []) {
    if (fact.value) factsToRender.push(fact);
  }
  if (work.tools?.length) factsToRender.push({ label: '使用技術', tools: work.tools });
  if (work.links?.length) factsToRender.push({ label: 'リンク', links: work.links });

  for (const fact of factsToRender) {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = fact.label;

    if (fact.tools) {
      description.className = 'work-tech-stack';
      for (const tool of fact.tools) {
        const tag = document.createElement('span');
        tag.className = 'work-tech-tag';
        tag.textContent = tool;
        description.append(tag);
      }
    } else if (fact.links) {
      description.className = 'work-link-cards';
      for (const link of fact.links) {
        if (!link?.label || !link?.url) continue;

        const anchor = document.createElement('a');
        anchor.className = 'work-link-card';
        try { anchor.href = new URL(link.url, location.href).href; } catch { continue; }
        if (!['http:', 'https:', 'mailto:'].includes(anchor.protocol)) continue;
        anchor.target = anchor.protocol === 'mailto:' ? '_self' : '_blank';
        anchor.rel = 'noopener noreferrer';

        const caption = document.createElement('span');
        caption.className = 'work-link-caption';
        caption.textContent = link.title || link.label;
        anchor.append(caption);

        const arrow = document.createElement('span');
        arrow.className = 'work-link-arrow';
        arrow.textContent = '↗';
        arrow.setAttribute('aria-hidden', 'true');
        anchor.append(arrow);

        description.append(anchor);
      }
    } else {
      const value = fact.value;
      const items = Array.isArray(value)
        ? value
        : String(value).split(/\n+/).map(line => line.replace(/^\s*[-*]\s*/, '').trim()).filter(Boolean);

      if (items.length > 1) {
        const list = document.createElement('ul');
        list.className = 'fact-list';
        for (const item of items) {
          const li = document.createElement('li');
          li.textContent = item;
          list.append(li);
        }
        description.append(list);
      } else {
        description.textContent = items[0] || String(value);
      }
    }

    row.append(term, description);
    facts.append(row);
  }

  facts.hidden = !facts.childElementCount;
}

function renderTagGroups(section, groups) {
  const list = byId(section + '-list');
  list.replaceChildren();
  for (const group of groups || []) {
    const row = document.createElement('div');
    row.className = 'profile-tag-group';

    const label = document.createElement('h4');
    label.textContent = group.label;

    const tags = document.createElement('ul');
    tags.className = 'profile-tags';
    for (const item of group.items) {
      const tag = document.createElement('li');
      tag.textContent = item;
      tags.append(tag);
    }

    row.append(label, tags);
    list.append(row);
  }
  byId(section).hidden = !list.childElementCount;
}

function renderProfile() {
  byId('description').textContent = profile.description;

  const paragraphs = byId('profile-paragraphs');
  paragraphs.replaceChildren();
  for (const text of profile.paragraphs) {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    paragraphs.append(paragraph);
  }

  const events = byId('event-list');
  events.replaceChildren();
  const timeline = profile.timeline.map(entry => {
    const work = sortedWorks[worksById.get(entry.work)];
    const date = entry.date || work?.year.split(' ')[0].replace('/', '-');
    return { entry, work, date };
  }).filter(item => item.date).sort((a, b) => a.date.localeCompare(b.date));

  for (const { entry, work, date } of timeline) {
    const row = document.createElement('li');
    row.innerHTML = '<small></small><h4></h4>';
    row.querySelector('small').textContent = date.replace('-', '.');
    row.querySelector('h4').textContent = entry.event;
    const footer = document.createElement('div');
    footer.className = 'activity-footer';
    const summary = [entry.note, entry.award].filter(Boolean).join('　');
    if (summary) {
      const info = document.createElement('span');
      info.textContent = summary;
      footer.append(info);
    }
    if (work) {
      const link = document.createElement('a');
      link.className = 'source';
      link.href = '#work/' + work.id;
      link.textContent = work.name + ' →';
      link.setAttribute('aria-label', work.name + 'の詳細');
      link.setAttribute('aria-haspopup', 'dialog');
      footer.append(link);
    }
    if (footer.childElementCount) row.append(footer);
    events.append(row);
  }
  byId('profile-events').hidden = !events.childElementCount;

  renderTagGroups('profile-skills', profile.skills);
  renderTagGroups('profile-tech-stack', profile.techStack);

  const interests = byId('profile-interests-list');
  interests.replaceChildren();
  for (const item of profile.interests || []) {
    const interest = document.createElement('span');
    interest.className = 'profile-tag';
    interest.textContent = item;
    interests.append(interest);
  }
  byId('profile-interests').hidden = !interests.childElementCount;

  const icons = new Map([['github.com', githubIcon], ['x.com', xIcon]]);
  const links = byId('profile-links');
  links.replaceChildren();
  for (const { label, url } of profile.links) {
    if (!label || !URL.canParse(url)) continue;

    const parsedUrl = new URL(url);
    if (!['https:', 'mailto:'].includes(parsedUrl.protocol)) continue;

    const link = document.createElement('a');
    link.href = parsedUrl.href;
    const icon = icons.get(parsedUrl.hostname.replace(/^www\./, ''));
    if (icon) {
      const image = document.createElement('img');
      image.src = icon;
      image.alt = label;
      link.title = label;
      link.append(image);
    } else {
      link.textContent = label;
    }
    links.append(link);
  }
  byId('profile-links-section').hidden = !links.childElementCount;

  const email = byId('profile-email');
  if (profile.email) {
    email.textContent = profile.email;
    email.href = `mailto:${profile.email}`;
  } else {
    email.removeAttribute('href');
    email.textContent = '';
  }
  byId('contact').hidden = !profile.email;
}

let logArchive = false;
const aboutPage = byId('about');
let aboutDetail = false;
const sections = [gallery, aboutPage, logPage];
const navLinks = [...categoryNav.querySelectorAll('a')];

function updateNavigation() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const current = !allWorks.hidden ? gallery : aboutDetail ? aboutPage : logArchive || atBottom ? logPage : sections.findLast(section =>
    section.getBoundingClientRect().top <= window.innerHeight * .35
  ) || gallery;
  for (const link of navLinks) {
    const active = link.hash === '#' + current.id;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function renderRoute() {
  const hash = location.hash;
  const work = hash.startsWith('#work/') && sortedWorks[worksById.get(hash.slice(6))];
  const grid = hash === '#works-all' || Boolean(work && history.state?.fromGrid);
  const archive = hash === '#log-all' || Boolean(work && history.state?.fromLog);
  const detail = hash === '#about-all' || Boolean(work && history.state?.fromAbout);
  if (grid === allWorks.hidden || archive !== logArchive || detail !== aboutDetail) {
    aboutDetail = detail;
    aboutPage.classList.toggle('expanded', detail);
    aboutPage.querySelector('.grid-heading a').hidden = !detail;
    aboutPage.querySelector('.all-works-link').hidden = detail;
    logArchive = archive;
    allWorks.hidden = !grid;
    for (const section of sections) section.hidden = grid || (archive && section !== logPage) || (detail && section !== aboutPage);
    document.querySelector('.top-link').hidden = grid || archive || detail;
    logPage.classList.toggle('archive', archive);
    logPage.querySelector('h2 span').textContent = archive ? 'ログ一覧' : 'log';
    logPage.querySelector('.grid-heading a').hidden = !archive;
    logPage.querySelector('.all-works-link').hidden = archive;
    if (grid || archive || detail) {
      clearTimeout(slideTimer);
      cancelAnimationFrame(animationFrame);
      target = position = Math.round(position);
      const heading = grid ? byId('grid-title') : (detail ? aboutPage : logPage).querySelector('h2');
      heading.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    } else {
      draw();
      const section = sections.find(item => '#' + item.id === hash) || gallery;
      section.scrollIntoView({ behavior: 'instant' });
    }
  }
  if (!work) {
    if (dialog.open) dialog.close();
    if (hash === '#log-page' || hash.startsWith('#log/')) location.replace('#log');
    updateNavigation();
    return;
  }
  hero.src = work.image;
  hero.style.objectFit = work.imageFit || 'cover';
  hero.style.objectPosition = work.imagePosition || 'center';
  const title = byId('work-title');
  title.textContent = work.name;
  if (work.new) {
    const badge = document.createElement('span');
    badge.className = 'new-badge detail-new-badge';
    badge.textContent = 'new';
    title.append(badge);
  }
  byId('work-description').textContent = work.description || '';
  renderFacts(work);
  if (!dialog.open) dialog.showModal();
  clearTimeout(slideTimer);
  dialog.scrollTop = 0;
}

function enter(route) {
  const fromGrid = !allWorks.hidden;
  const section = aboutDetail ? '#about-all' : fromGrid ? '#works-all' : logArchive ? '#log-all' : categoryNav.querySelector('.active')?.hash || '#works-view';
  history.replaceState(null, '', section);
  history.pushState({ fromPortfolio: true, fromGrid, fromLog: logArchive, fromAbout: aboutDetail }, '', '#' + route);
  renderRoute();
}

function closeWork() {
  if (history.state?.fromPortfolio) history.back();
  else {
    history.replaceState(null, '', '#works-view');
    dialog.close();
  }
}

function openCard(button) {
  const slot = button.closest('.card-slot');
  const storedIndex = Number(slot?.dataset.item);
  const itemIndex = Number.isInteger(storedIndex) ? storedIndex : wrap(target);
  const item = works[itemIndex];

  if (button.tabIndex !== 0) {
    chooseNearest(itemIndex);
    return;
  }
  if (item) {
    position = target = Math.round(position);
    draw();
    enter(`work/${item.id}`);
  }
}

field.onpointerdown = event => {
  if (!event.isPrimary || event.button !== 0) return;
  cancelAnimationFrame(animationFrame);
  pointerGesture = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    start: position,
    button: event.target.closest('.work-card'),
    dragged: false
  };
  clearTimeout(slideTimer);
  field.setPointerCapture(event.pointerId);
};

field.onpointermove = event => {
  if (pointerGesture?.id !== event.pointerId) return;
  if (Math.hypot(event.clientX - pointerGesture.x, event.clientY - pointerGesture.y) > 6) {
    pointerGesture.dragged = true;
  }
  if (pointerGesture.dragged) {
    position = pointerGesture.start + (pointerGesture.x - event.clientX) / step();
    draw();
  }
};

field.onpointerup = event => {
  if (pointerGesture?.id !== event.pointerId) return;
  const gesture = pointerGesture;
  pointerGesture = null;

  if (!gesture.dragged && Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) <= 6 && gesture.button) {
    const hit = document.elementFromPoint(event.clientX, event.clientY);
    if (hit?.closest('.work-card') === gesture.button) {
      openCard(gesture.button);
      return;
    }
  }

  const delta = position - gesture.start;
  choose(Math.abs(delta) > 0.14 && Math.abs(delta) < 0.5
    ? Math.round(gesture.start) + Math.sign(delta)
    : Math.round(position));
};

field.onpointercancel = field.onlostpointercapture = event => {
  if (pointerGesture?.id === event.pointerId) {
    pointerGesture = null;
    choose(Math.round(position));
  }
};

field.onclick = event => {
  const button = event.target.closest('.work-card');
  if (!gallery.hidden && event.detail === 0 && button) openCard(button);
};

let inView = false;
let slideTimer;

function scheduleSlide() {
  clearTimeout(slideTimer);
  if (gallery.hidden || !inView || motion.matches || document.hidden || dialog.open ||
      pointerGesture || field.querySelector(':focus-visible') || works.length < 2) return;
  slideTimer = setTimeout(() => choose(target + 1, true), 5000);
}

new IntersectionObserver(([entry]) => {
  inView = entry.intersectionRatio >= .5;
  scheduleSlide();
}, { threshold: .5 }).observe(field);
document.addEventListener('visibilitychange', scheduleSlide);
motion.addEventListener('change', scheduleSlide);
dialog.addEventListener('close', scheduleSlide);
field.addEventListener('focusin', scheduleSlide);
field.addEventListener('focusout', () => queueMicrotask(scheduleSlide));

document.onkeydown = event => {
  if (gallery.hidden || dialog.open || !navLinks[0].classList.contains('active') || pointerGesture || event.altKey || event.ctrlKey || event.metaKey) return;

  if (['ArrowRight', 'ArrowLeft'].includes(event.key)) {
    event.preventDefault();
    choose(target + (event.key === 'ArrowRight' ? 1 : -1));

    if (field.contains(document.activeElement)) {
      field.focus({ preventScroll: true });
      const keyboardTarget = target;
      const restoreFocus = () => {
        if (gallery.hidden || document.activeElement !== field || target !== keyboardTarget) return;
        if (position === target) activeButton().focus({ preventScroll: true });
        else requestAnimationFrame(restoreFocus);
      };
      restoreFocus();
    }
  }

  if (document.activeElement === field && ['Enter', ' '].includes(event.key)) {
    event.preventDefault();
    openCard(activeButton());
  }
};

field.tabIndex = -1;

byId('back').onclick = closeWork;
dialog.oncancel = event => {
  event.preventDefault();
  closeWork();
};
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) closeWork();
};
function openLinkedWork(event) {
  const link = event.target.closest('a.source');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  enter(link.hash.slice(1));
}
logPage.addEventListener('click', openLinkedWork);
aboutPage.addEventListener('click', openLinkedWork);
window.addEventListener('hashchange', renderRoute);
window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
new ResizeObserver(draw).observe(field);

renderProfile();
if (logoUrl) showLogo(byId('heading'));
else byId('heading').textContent = 'mun';
renderLogs(worksById);
draw();
renderRoute();
