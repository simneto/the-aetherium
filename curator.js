(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const wingNames = {
    archives: 'Archives', laboratory: 'Laboratory', observatory: 'Observatory',
    nexus: 'Research Nexus', researcher: 'Researcher Desk', curator: 'Curator',
  };
  const classes = { Science: 'Established science', Speculation: 'Scientific speculation', Canon: 'Fictional canon' };
  const requested = new URLSearchParams(location.search).get('from');
  const context = Object.hasOwn(wingNames, requested) ? requested : 'curator';
  if (context !== 'curator') {
    const banner = byId('context');
    banner.textContent = 'Research context: ' + wingNames[context];
    banner.hidden = false;
    document.querySelectorAll('.path-card').forEach(card => {
      if (card.dataset.wings.split(' ').includes(context)) card.classList.add('recommended');
    });
  }

  const results = byId('results');
  const catalogQuery = byId('catalogQuery');
  const catalogClass = byId('catalogClass');
  function renderCatalog() {
    const words = catalogQuery.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    const filter = catalogClass.value;
    const found = CURATOR_CATALOG.filter(record => {
      const searchText = [record.id, record.title, record.summary, classes[record.classification]].join(' ').toLowerCase();
      return (!filter || record.classification === filter) && words.every(word => searchText.includes(word));
    });
    byId('catalogCount').textContent = found.length === 1 ? '1 record' : found.length + ' records';
    results.replaceChildren();
    for (const record of found) {
      const article = document.createElement('article');
      article.className = 'result';
      const label = document.createElement('small');
      label.textContent = classes[record.classification] + ' · ' + record.id;
      const link = document.createElement('a');
      link.href = 'archives.html#' + encodeURIComponent(record.id);
      link.textContent = record.title;
      const summary = document.createElement('p');
      summary.textContent = record.summary;
      article.append(label, link, summary);
      results.append(article);
    }
    if (found.length === 0) {
      const message = document.createElement('p');
      message.textContent = 'No matches. Try fewer words or a different evidence class.';
      results.append(message);
    }
  }
  catalogQuery.addEventListener('input', renderCatalog);
  catalogClass.addEventListener('change', renderCatalog);
  renderCatalog();

  // Never fall back to the public Worker when staging is not configured.
  let api;
  try {
    api = new URL(window.AETHERIUM_CURATOR_STAGING_ENDPOINT);
    if (api.protocol !== 'https:' || api.pathname !== '/chat' || api.username || api.password ||
        api.search || api.hash || api.hostname === 'aetheriumcurator.lhhornet74.workers.dev') return;
  } catch { return; }

  const chatStatus = byId('chatStatus');
  chatStatus.textContent = 'Staging AI chat is enabled. The offline research paths and index remain available.';
  byId('onlineChat').hidden = false;
  const log = byId('messages');
  const input = byId('question');
  const button = byId('askButton');
  const history = [];
  let busy = false;
  function message(text, kind = '') {
    const node = document.createElement('div');
    node.className = 'msg ' + kind;
    node.textContent = text;
    log.append(node);
    log.scrollTop = log.scrollHeight;
    return node;
  }

  message('Welcome, researcher. What would you like to investigate?');
  byId('askForm').addEventListener('submit', async event => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question || busy) return;
    busy = true;
    button.disabled = true;
    input.readOnly = true;
    message(question, 'user');
    const status = message('Consulting the records…');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const turn = { role: 'user', content: question };
      const res = await fetch(api.href, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: [...history, turn], context }), signal: controller.signal,
      });
      if (res.status === 429) throw new Error('The staging question limit was reached. The Research Index still works.');
      const data = await res.json().catch(() => ({}));
      if (!res.ok || typeof data.answer !== 'string' || !data.answer.trim()) {
        throw new Error('Staging chat is unavailable. Try again or use the Research Index.');
      }
      status.textContent = data.answer;
      history.push(turn, { role: 'assistant', content: data.answer });
      if (history.length > 10) history.splice(0, history.length - 10);
      input.value = '';
    } catch (error) {
      status.textContent = error.name === 'AbortError'
        ? 'Staging chat timed out. Your question is still in the box.'
        : error.message === 'Failed to fetch' || error instanceof TypeError
          ? 'Could not reach staging chat. Your question is still in the box.'
          : error.message;
    } finally {
      clearTimeout(timeout);
      busy = false;
      button.disabled = false;
      input.readOnly = false;
      log.scrollTop = log.scrollHeight;
    }
  });
})();
