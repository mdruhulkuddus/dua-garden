import { loadLibrary } from './data-service.js';

const status = document.querySelector('#library-status');
const statusMessage = document.querySelector('#status-message');
const retry = document.querySelector('#retry');
const reader = document.querySelector('#reader');
const topicNav = document.querySelector('#topic-navigation');
const sidebarLinks = document.querySelector('#topic-links');
const menuButton = document.querySelector('#menu-button');
const heading = document.querySelector('#topic-heading');
const description = document.querySelector('#topic-description');
const filters = document.querySelector('#source-filters');
const count = document.querySelector('#result-count');
const resultList = document.querySelector('#dua-list');
const sizeButton = document.querySelector('#arabic-size');
const cardTemplate = document.querySelector('#dua-card-template');
const formatNumber = new Intl.NumberFormat('bn-BD');
const linkLabels = { video: 'ভিডিও', audio: 'অডিও', text: 'লেখা' };

let library;
let topicsById;
let topicsBySlug;
let sourceLabels;
let activeTopic;
let activeSource = '';

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  topicNav.classList.toggle('is-open', open);
}

function topicLink(topic) {
  const link = document.createElement('a');
  link.href = `#${encodeURIComponent(topic.slug)}`;
  link.dataset.topicId = topic.id;
  link.textContent = topic.nameBn;
  if (topic.id === activeTopic?.id) link.setAttribute('aria-current', 'page');
  return link;
}

function externalLink(label, url) {
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = label;
  return link;
}

function buildNavigation() {
  for (const topic of library.topics) {
    const item = document.createElement('li');
    item.append(topicLink(topic));
    sidebarLinks.append(item);
  }

  for (const source of [{ id: '', labelBn: 'সব উৎস' }, ...library.sourceTypes]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.sourceId = source.id;
    button.textContent = source.labelBn;
    filters.append(button);
  }
}

function renderCard(dua) {
  const card = cardTemplate.content.firstElementChild.cloneNode(true);
  card.dataset.duaId = dua.id;
  const title = card.querySelector('.dua-title');
  title.id = `dua-${dua.id}`;
  title.textContent = dua.titleBn;
  card.setAttribute('aria-labelledby', title.id);
  card.querySelector('.dua-source').textContent = sourceLabels.get(dua.sourceTypeId);

  const context = card.querySelector('.dua-context');
  context.textContent = dua.contextBn || '';
  context.hidden = !dua.contextBn;
  card.querySelector('.dua-arabic').textContent = dua.arabic;
  card.querySelector('.dua-meaning').textContent = dua.meaningBn;

  const citation = card.querySelector('.dua-reference');
  citation.hidden = !dua.references.length;
  const citationList = citation.querySelector('span');
  for (const [index, { labelBn, url }] of dua.references.entries()) {
    if (index > 0) citationList.append(', ');
    const label = labelBn.replace(/[0-9]/g, digit => formatNumber.format(digit));
    citationList.append(url?.trim() ? externalLink(label, url) : label);
  }

  const related = card.querySelector('.related-links');
  for (const id of dua.topicIds) {
    const item = document.createElement('li');
    item.append(topicLink(topicsById.get(id)));
    related.append(item);
  }

  const links = dua.links ?? dua.videos?.map(video => ({ ...video, type: 'video' })) ?? [];
  const resourceList = card.querySelector('.dua-links');
  resourceList.hidden = !links.length;
  for (const resource of links.slice(0, 3)) {
    const item = document.createElement('li');
    const label = linkLabels[resource.type] ?? linkLabels.text;
    const link = externalLink(label, resource.url);
    if (resource.titleBn) link.setAttribute('aria-label', `${label} · ${resource.titleBn}`);
    item.append(link);
    resourceList.append(item);
  }

  return card;
}

function renderResults() {
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.dataset.sourceId === activeSource));
  }

  const duas = library.duas.filter(dua => dua.topicIds.includes(activeTopic.id)
    && (!activeSource || dua.sourceTypeId === activeSource));
  count.textContent = `${formatNumber.format(duas.length)}টি দোয়া`;

  if (duas.length) {
    resultList.replaceChildren(...duas.map(renderCard));
  } else {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'এই বিষয়ে এই উৎসের কোনো দোয়া এখনো যোগ করা হয়নি।';
    resultList.replaceChildren(empty);
  }
}

function selectTopic(topic, moveFocus = false) {
  setMenu(false);

  if (activeTopic !== topic) {
    activeTopic = topic;
    activeSource = '';
    heading.textContent = topic.nameBn;
    description.textContent = topic.descriptionBn;
    for (const link of sidebarLinks.querySelectorAll('a')) {
      if (link.dataset.topicId === topic.id) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    renderResults();
  }

  if (moveFocus) {
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'center' });
  }
}

function topicFromLocation() {
  let slug = window.location.hash.slice(1);
  try {
    slug = decodeURIComponent(slug);
  } catch {
    // An invalid URL fragment falls back to the default topic.
  }
  return topicsBySlug.get(slug) ?? topicsById.get('marriage-family') ?? library.topics[0];
}

async function start() {
  const isRetry = !retry.hidden;
  retry.hidden = true;
  statusMessage.textContent = 'দোয়াগুলো লোড হচ্ছে…';

  try {
    library = await loadLibrary();
  } catch {
    statusMessage.textContent = 'দোয়াগুলো লোড করা যায়নি।';
    retry.hidden = false;
    if (isRetry) retry.focus();
    return;
  }

  topicsById = new Map(library.topics.map(topic => [topic.id, topic]));
  topicsBySlug = new Map(library.topics.map(topic => [topic.slug, topic]));
  sourceLabels = new Map(library.sourceTypes.map(source => [source.id, source.labelBn]));
  buildNavigation();
  selectTopic(topicFromLocation());
  reader.hidden = false;
  status.hidden = true;
  if (isRetry) heading.focus();
}

reader.addEventListener('click', event => {
  const modified = event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;
  const link = event.target.closest('a[data-topic-id]');
  if (!link || modified) return;

  event.preventDefault();
  const topic = topicsById.get(link.dataset.topicId);
  if (topic !== activeTopic) history.pushState(null, '', link.href);
  selectTopic(topic, true);
});

window.addEventListener('hashchange', () => {
  if (library) selectTopic(topicFromLocation(), true);
});

filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-source-id]');
  if (!button || button.dataset.sourceId === activeSource) return;

  activeSource = button.dataset.sourceId;
  renderResults();
});

menuButton.addEventListener('click', () => setMenu(menuButton.getAttribute('aria-expanded') !== 'true'));

reader.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

sizeButton.addEventListener('click', () => {
  const enlarged = reader.classList.toggle('arabic-enlarged');
  sizeButton.setAttribute('aria-pressed', String(enlarged));
});

retry.addEventListener('click', start);
document.querySelector('.skip').addEventListener('click', event => {
  if (reader.hidden) return;
  event.preventDefault();
  document.querySelector('#reading').focus();
});

start();
