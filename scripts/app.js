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
const works = [...contentWorks].sort((a, b) =>
  String(b.year || '').localeCompare(String(a.year || ''), 'ja', { numeric: true })
);
const field = document.querySelector('#field');
const caption = document.querySelector('#caption');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const gallery = document.querySelector('#gallery');
const page = document.querySelector('#page');
const hero = document.querySelector('#hero');
const logPage = document.querySelector('#log-page');
const categoryNav = document.querySelector('#category-nav');
const navLogos = import.meta.glob('../assets/{about,works,log}.png', {
  eager: true, query: '?url', import: 'default'
});
for (const button of categoryNav.querySelectorAll('button')) {
  const name = button.dataset.category.replace('-view', '');
  const src = navLogos[`../assets/${name}.png`];
  if (!src) continue;
  const icon = document.createElement('img');
  icon.alt = '';
  icon.src = src;
  button.prepend(icon);
}

const footer = document.querySelector('body > footer');
const worksById = new Map(works.map((work, index) => [work.id, index]));
const categoryPage = document.querySelector('#category-page');

let position = 0;
let target = 0;
let animationFrame = 0;
let pointerGesture = null;
let previousRoute = '';
let zoomAnimation = null;
let flightImage = null;
let landingButton = null;
let flightTimer = 0;

const byId = id => document.getElementById(id);
const wrap = index => ((index % works.length) + works.length) % works.length;
const step = () => cards[0].offsetWidth + Math.min(58, field.clientWidth * .05);

const cards = works.map((item, index) => {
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
  field.append(element);
  return element;
});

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
    button.tabIndex = index === center ? 0 : -1;
    button.setAttribute('aria-label', index === center ? `${works[index].name}の詳細` : `${works[index].name}を中央に表示`);
  });
}

function choose(index) {
  cancelAnimationFrame(animationFrame);
  target = index;
  const item = works[wrap(index)];
  caption.textContent = item.name;

  const start = position;
  const startTime = performance.now();

  function tick(now) {
    const progress = motion.matches ? 1 : Math.min(1, Math.max(0, now - startTime) / 220);
    const eased = 1 - (1 - progress) ** 3;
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

function stopFlight() {
  clearTimeout(flightTimer);
  if (zoomAnimation) {
    zoomAnimation.cancel();
    zoomAnimation = null;
  }
  if (flightImage) {
    flightImage.remove();
    flightImage = null;
  }
  if (landingButton) {
    landingButton.classList.remove('landing');
    landingButton = null;
  }
}

function fly(from, to, source) {
  if (!from?.width || !to?.width || motion.matches || !hero.animate) return;

  const image = document.createElement('img');
  image.alt = '';
  image.className = 'flight';
  image.src = source;

  const radius = '50%';
  Object.assign(image.style, {
    left: `${to.left}px`,
    top: `${to.top}px`,
    width: `${to.width}px`,
    height: `${to.height}px`,
    borderRadius: radius
  });
  document.body.append(image);
  flightImage = image;

  const offset = `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`;
  zoomAnimation = image.animate(
    [
      { transform: offset, borderRadius: '50%' },
      { transform: 'none', borderRadius: radius }
    ],
    { duration: 320, easing: 'cubic-bezier(.22,.74,.22,1)' }
  );
  landingButton = activeButton();
  landingButton.classList.add('landing');

  const finish = () => {
    if (flightImage === image) stopFlight();
  };
  zoomAnimation.onfinish = finish;
  flightTimer = setTimeout(finish, 400);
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

function renderProfile() {
  byId('description').textContent = profile.description;

  const paragraphs = byId('profile-paragraphs');
  paragraphs.replaceChildren();
  for (const text of profile.paragraphs) {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    paragraphs.append(paragraph);
  }

  const timeline = byId('profile-timeline');
  timeline.replaceChildren();
  for (const item of profile.timeline || []) {
    const row = document.createElement('div');
    row.className = 'profile-timeline-item';

    const period = document.createElement('p');
    period.className = 'profile-period';
    period.textContent = item.period;

    const detail = document.createElement('div');
    const title = document.createElement('h4');
    title.textContent = item.title;
    const description = document.createElement('p');
    description.textContent = item.description;
    detail.append(title, description);

    row.append(period, detail);
    timeline.append(row);
  }
  byId('profile-history').hidden = !timeline.childElementCount;

  const skills = byId('profile-skills-list');
  skills.replaceChildren();
  for (const group of profile.skills || []) {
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
    skills.append(row);
  }
  byId('profile-skills').hidden = !skills.childElementCount;

  const interests = byId('profile-interests-list');
  interests.replaceChildren();
  for (const item of profile.interests || []) {
    const interest = document.createElement('span');
    interest.className = 'profile-tag';
    interest.textContent = item;
    interests.append(interest);
  }
  byId('profile-interests').hidden = !interests.childElementCount;

  const links = byId('profile-links');
  links.replaceChildren();
  for (const { label, url } of profile.links) {
    if (!label || !URL.canParse(url)) continue;

    const parsedUrl = new URL(url);
    if (!['https:', 'mailto:'].includes(parsedUrl.protocol)) continue;

    const link = document.createElement('a');
    link.textContent = label;
    link.href = parsedUrl.href;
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

  const techStack = byId('profile-tech-stack-list');
  techStack.replaceChildren();
  for (const item of profile.techStack || []) {
    const tag = document.createElement('span');
    tag.className = 'profile-tag';
    tag.textContent = item;
    techStack.append(tag);
  }
  byId('profile-tech-stack').hidden = !techStack.childElementCount;
}

function renderRoute(route = location.hash.slice(1)) {
  if (route.startsWith('log/') || route === 'log-page') {
    route = 'log';
    history.replaceState(null, '', '#log');
  }
  if (!['category', 'works-view', 'about', 'log'].includes(route)
    && !(route.startsWith('work/') && worksById.has(route.slice(5)))) route = 'works-view';
  const returningFromWork = previousRoute.startsWith('work/') && !page.hidden;
  const start = returningFromWork
    ? (flightImage || hero).getBoundingClientRect()
    : null;
  stopFlight();

  const workIndex = worksById.get(route.replace(/^work\//, ''));
  const isWork = route.startsWith('work/') && workIndex !== undefined;
  const isAbout = route === 'about';
  const isLog = route === 'log';
  const isCategory = route === 'category';
  const isWorksView = route === 'works-view';


  categoryPage.hidden = !isCategory;
  gallery.hidden = !isWorksView;
  logPage.hidden = !isLog;
  page.hidden = isCategory || isWorksView || isLog || (!isWork && !isAbout);
  if (categoryNav) categoryNav.hidden = isCategory;
  if (footer) footer.hidden = !isWorksView;

  categoryNav?.querySelectorAll('[data-category]').forEach(button => {
    const active = button.dataset.category === route
      || (button.dataset.category === 'works-view' && isWorksView)
      || (button.dataset.category === 'works-view' && isWork);
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });

  page.classList.toggle('profile', isAbout);
  byId('profile-extra').hidden = !isAbout;

  if (isCategory) {
    window.scrollTo(0, 0);
    previousRoute = route;
    return;
  }

  if (isWorksView) {
    if (previousRoute.startsWith('work/')) {
      const returnedWorkIndex = worksById.get(previousRoute.replace('work/', ''));
      if (returnedWorkIndex !== undefined) position = target = returnedWorkIndex;
    }
    if (previousRoute) window.scrollTo(0, 0);
    draw();
    if (start) {
      const image = activeButton().querySelector('img');
      fly(start, image.getBoundingClientRect(), image.src);
    }
    previousRoute = route;
    return;
  }

  if (isLog) {
    renderLogs(worksById);
    window.scrollTo(0, 0);
    previousRoute = route;
    return;
  }

  cancelAnimationFrame(animationFrame);
  pointerGesture = null;
  if (isWork) {
    target = position = workIndex;
    caption.textContent = works[workIndex].name;
    hero.src = works[workIndex].image;
    hero.style.objectFit = works[workIndex].imageFit || 'cover';
    hero.style.objectPosition = works[workIndex].imagePosition || 'center';
  }

  hero.hidden = isAbout;
  byId('back').hidden = isAbout;
  if (isAbout && logoUrl) showLogo(byId('heading'));
  else {
    const heading = byId('heading');
    heading.replaceChildren(document.createTextNode(isAbout ? 'mun' : works[workIndex].name));
    if (isWork && works[workIndex].new) {
      const badge = document.createElement('span');
      badge.className = 'new-badge detail-new-badge';
      badge.textContent = 'new';
      heading.append(badge);
    }
  }
  byId('description').textContent = isWork
    ? (works[workIndex].description || '')
    : profile.description;
  byId('description').hidden = !isAbout && !isWork;
  byId('facts').hidden = isAbout;
  byId('profile-extra').hidden = !isAbout;
  if (isWork) renderFacts(works[workIndex]);

  window.scrollTo(0, 0);
  byId('heading').focus({ preventScroll: true });

  if (isWork && !motion.matches) {
    zoomAnimation = hero.parentElement.animate([
      { transform: 'translateY(12px) scale(.95)' },
      { transform: 'none' }
    ], { duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)' });
  }

  previousRoute = route;
}

function enter(route) {
  history.pushState({ fromMunGallery: true }, '', `#${route}`);
  renderRoute();
}

function openCard(button) {
  const slot = button.closest('.card-slot');
  const storedIndex = Number(slot?.dataset.item);
  const itemIndex = Number.isInteger(storedIndex) ? storedIndex : wrap(target);
  const item = works[itemIndex];

  if (button.tabIndex !== 0) {
    const nearest = Math.round((position - itemIndex) / works.length);
    choose(itemIndex + nearest * works.length);
    return;
  }
  if (item) enter(`work/${item.id}`);
}

field.onpointerdown = event => {
  if (!event.isPrimary || event.button !== 0) return;
  stopFlight();
  cancelAnimationFrame(animationFrame);
  pointerGesture = {
    id: event.pointerId,
    x: event.clientX,
    y: event.clientY,
    start: position,
    button: event.target.closest('.work-card'),
    dragged: false
  };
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

document.querySelectorAll('footer nav button').forEach((button, index) => {
  const direction = index ? 1 : -1;
  button.onclick = () => {
    choose(target + direction);
    if (!motion.matches) {
      button.animate([
        { transform: 'none' },
        { transform: `translateX(${direction * 3}px)`, offset: .5 },
        { transform: 'none' }
      ], { duration: 180, easing: 'ease-out' });
    }
  };
});

document.onkeydown = event => {
  if (gallery.hidden || pointerGesture || event.altKey || event.ctrlKey || event.metaKey) return;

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

categoryNav?.querySelectorAll('[data-category]').forEach(button => {
  button.onclick = () => {
    const route = button.dataset.category;
    history.pushState(null, '', `#${route}`);
    renderRoute();
  };
});

const backButton = byId('back');
if (backButton) {
  backButton.onclick = event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.replaceState(null, '', '#works-view');
    renderRoute('works-view');
  };
}

window.addEventListener('hashchange', () => renderRoute());
window.addEventListener('resize', stopFlight);
motion.addEventListener('change', stopFlight);
new ResizeObserver(draw).observe(field);

renderProfile();

if (!location.hash) {
  history.replaceState(null, '', '#works-view');
}
position = target = 0;
draw();
renderRoute();

document.querySelectorAll('[data-category-card]').forEach(card => {
  card.onclick = () => {
    if (card.classList.contains('departing')) return;

    document.querySelectorAll('[data-category-card]').forEach(other => {
      other.classList.toggle('selected', other === card);
    });

    card.classList.add('departing');
    const route = card.dataset.categoryCard;

    setTimeout(() => {
      history.pushState(null, '', `#${route}`);
      renderRoute();
      card.classList.remove('departing', 'selected');
    }, motion.matches ? 0 : 320);
  };
});

const opening = document.querySelector('#opening');
const openingVideo = document.querySelector('#opening-video');
const openingSkip = document.querySelector('#opening-skip');

function finishOpening() {
  if (!opening || !opening.hidden) {
    try { sessionStorage.setItem('mun.opening.seen', 'true'); } catch { /* storage disabled */ }
    openingVideo?.pause();

    if (!motion.matches && opening?.animate) {
      const exit = opening.animate([
        { opacity: 1, filter: 'blur(0)' },
        { opacity: 0, filter: 'blur(3px)' }
      ], { duration: 900, easing: 'ease-in-out', fill: 'forwards' });
      exit.onfinish = () => {
        opening.hidden = true;
        history.replaceState(null, '', '#works-view');
        renderRoute();
      };
      return;
    }

    if (opening) opening.hidden = true;
    history.replaceState(null, '', '#works-view');
    renderRoute();
  }
}

if (opening && openingVideo && (!location.hash || location.hash === '#works-view')) {
  let seen = false;
  try { seen = sessionStorage.getItem('mun.opening.seen') === 'true'; } catch { seen = false; }

  if (!seen) {
    opening.hidden = false;
    openingVideo.playbackRate = 3;
    openingVideo.currentTime = 0;
    openingVideo.play().catch(finishOpening);
    openingVideo.onended = finishOpening;
    openingSkip?.addEventListener('click', finishOpening);
  }
}
