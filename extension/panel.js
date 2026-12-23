const $ = id => document.getElementById(id);
const call = (type, data = {}) => chrome.runtime.sendMessage({ type, ...data });
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const screenBox = () => ({ left: screen.availLeft || 0, top: screen.availTop || 0, width: screen.availWidth, height: screen.availHeight });
let cfg, timer;

// ---------- язык ----------
const texts = [];                                  // исходные русские тексты из panel.html
{
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n; (n = walk.nextNode());) if (/[а-яё]/i.test(n.data)) { const s = n.data.trim(); texts.push([s, v => { n.data = v; }]); }
  for (const a of ['placeholder', 'aria-label', 'title'])
    for (const e of document.querySelectorAll(`[${a}]`)) { const s = e.getAttribute(a); texts.push([s, v => e.setAttribute(a, v)]); }
}
function applyLang() {
  document.documentElement.lang = LANG;
  for (const [s, set] of texts) set(T(s));
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === LANG);
  $('role').replaceChildren(...ROLES.map(x => el('option', { value: x.id, textContent: x[LANG].name })), el('option', { value: 'custom', textContent: T('Своя роль…') }));
}
async function setLang(lang) {
  const saved = await loadConfig();                // несохранённый выбор чатов не теряем
  await saveConfig({ ...saved, lang });
  const fresh = await loadConfig();
  cfg.lang = fresh.lang; cfg.instruction = fresh.instruction; cfg.judgeText = fresh.judgeText;
  applyLang(); showForm(); showUpdate(); $('saved').textContent = '';
  if (!$('setup').hidden) showSetup();
  await call('relang').catch(() => {});
  if (!$('work').hidden) { lastView = ''; refresh(); }
}
for (const b of document.querySelectorAll('[data-lang]')) b.onclick = () => setLang(b.dataset.lang);
$('howBtn').onclick = () => $('how').showModal();

// текст, цвет точки, действие, пояснение
const STATUS = {
  ready: ['Готов', 'good'], loading: ['Загружается', 'wait'], asleep: ['Просыпается', 'wait'], closed: ['Закрыт', 'off', 'Открыть'],
  login: ['Нужно войти', 'warn', 'Открыть'], captcha: ['Проверка «я не робот»', 'warn', 'Открыть'],
  limit: ['Похоже, лимит исчерпан', 'warn', 'Открыть'], noinput: ['Не найдено поле ввода', 'warn', 'Открыть'],
  gone: ['Разговор не открылся', 'warn', 'Открыть', 'Этого разговора на сайте больше нет. Со следующим вопросом начнётся новый.'],
  noperm: ['Нет разрешения', 'warn', 'Разрешить']
};
const FOLLOWER = { queued: 'В очереди', opening: 'Открываю разговор', sending: 'Отправляю вопрос', waiting: 'Пишет ответ', done: 'Ответил', failed: 'Не ответил', skipped: 'Пропущен' };

// ---------- выбор чатов ----------
function showSetup() {
  clearInterval(timer);
  $('start').hidden = cfg.setupDone; $('startSaved').hidden = $('back').hidden = !cfg.setupDone;
  $('work').hidden = true; $('setup').hidden = false; $('setupError').textContent = '';
  $('list').replaceChildren(...cfg.chats.map(c => {
    const on = el('input', { type: 'checkbox', checked: c.enabled, onchange: () => { c.enabled = on.checked; if (!on.checked && cfg.leaderId === c.id) cfg.leaderId = ''; showSetup(); } });
    const lead = el('input', { type: 'radio', name: 'leader', checked: cfg.leaderId === c.id, onchange: () => { cfg.leaderId = c.id; c.enabled = true; showSetup(); } });
    const row = el('div', { className: 'row' }, el('label', { className: 'grow' }, on, c.name), el('label', {}, lead, T('ведущий')));
    if (c.custom) row.append(el('button', { textContent: T('Убрать'), onclick: () => { cfg.chats = cfg.chats.filter(x => x !== c); if (cfg.leaderId === c.id) cfg.leaderId = ''; showSetup(); } }));
    const signin = el('a', { className: 'signin small', href: c.url, target: '_blank', rel: 'noopener noreferrer', textContent: T('Нет аккаунта или не вошли? Откройте сайт и войдите') });
    return el('div', { className: 'card' }, row, signin);
  }));
}
$('addr').oninput = () => { $('setupError').textContent = ''; };
$('add').onsubmit = e => {
  e.preventDefault();
  const fail = t => { $('setupError').textContent = T(t); };
  let raw = $('addr').value.trim(), u;
  if (!raw) return;
  if (!/^https?:\/\//i.test(raw)) raw = 'https://' + raw;
  try { u = new URL(raw); } catch { return fail('Это не похоже на адрес сайта'); }
  if (!u.hostname.includes('.') && u.hostname !== 'localhost') return fail('Это не похоже на адрес сайта');
  if (u.protocol !== 'https:' && u.hostname !== 'localhost') return fail('Адрес должен начинаться с https://');
  const same = cfg.chats.find(c => originOf(c.url) === u.origin);
  if (same) same.enabled = true;
  else cfg.chats.push({ id: 'c' + crypto.randomUUID().slice(0, 8), name: u.host, url: u.href, custom: true, enabled: true, selectors: {} });
  $('addr').value = '';
  showSetup();
};
$('back').onclick = async () => { cfg = await loadConfig(); showWork(); };
$('start').onclick = $('startSaved').onclick = async () => {
  const on = cfg.chats.filter(c => c.enabled);
  if (on.length < 2) return void ($('setupError').textContent = T('Отметьте хотя бы два чата'));
  if (!on.some(c => c.id === cfg.leaderId)) return void ($('setupError').textContent = T('Выберите, какой чат ведущий'));
  // Запрос разрешения должен идти сразу после нажатия
  const ok = await chrome.permissions.request({ origins: [...new Set(on.map(permissionOf))] });
  if (!ok) return void ($('setupError').textContent = T('Без разрешения расширение не сможет работать с чатами. Нажмите кнопку ещё раз'));
  cfg.setupDone = true;
  await saveConfig(cfg);
  showWork(true);
};

// ---------- работа ----------
// start — человек нажал кнопку: открываем чаты и переходим в ведущий. Само открытие панели ничего не переключает
async function showWork(start = false) {
  $('setup').hidden = true; $('work').hidden = false;
  for (const k of ['openMode', 'timeoutSec', 'customRole']) $(k).value = cfg[k];
  $('passPrev').checked = cfg.passPrev; $('updateCheck').checked = cfg.updateCheck;
  showForm();
  report(await call('activate', { screen: screenBox(), start, focus: start }).catch(e => ({ ok: false, error: e.message })));
  refresh(); clearInterval(timer); timer = setInterval(refresh, 2500);
}
const report = r => { $('workError').textContent = r && r.ok === false ? T(r.error) : ''; };
let lastView = '';
async function refresh() {
  const r = await call('status').catch(() => null);
  if (!r?.chats) return;
  const view = JSON.stringify(r);
  if (view === lastView) return;                  // не перерисовываем зря: иначе закроются раскрытые ответы
  lastView = view;
  showPlan(r.plan);
  $('status').replaceChildren(...r.chats.map(c => {
    const [text, color, action, hint] = STATUS[c.status];
    const row = el('div', { className: 'chat' }, el('i', { className: 'dot ' + color }),
      el('span', { className: 'name', title: c.name }, c.name, c.leader ? el('small', { textContent: T('ведущий') }) : ''));
    if (c.status !== 'ready') row.append(el('span', { className: 'state', textContent: T(text), title: T(hint || text) }));
    else row.append(el('span', { className: 'hide', textContent: T(text) }));
    if (action) row.append(el('button', { textContent: T(action), onclick: async () => {
      if (c.status === 'noperm') await chrome.permissions.request({ origins: [permissionOf(cfg.chats.find(x => x.id === c.id))] });
      report(await call('open', { id: c.id }));
    } }));
    if (c.status === 'noinput' || /Показать мышкой/.test(r.run?.followers[c.id]?.error || '') || (c.leader && /Показать мышкой/.test(r.run?.error || ''))) row.append(el('button', { textContent: T('Показать мышкой'), title: T('Если расширение не видит поле или ответ. Сначала задайте чату любой вопрос вручную.'), onclick: async () => report(await call('teach', { id: c.id })) }));
    return row;
  }));
  $('openAll').hidden = !r.chats.some(c => c.status === 'closed');
  const run = r.run;
  $('run').hidden = !run;
  if (!run) return;
  $('runMsg').textContent = run.message || ''; $('cancel').hidden = !run.active;
  const open = new Set([...document.querySelectorAll('#answers details[open]')].map(d => d.dataset.id));
  $('answers').replaceChildren(...run.order.map(id => {
    const f = run.followers[id];
    const title = `${f.letter ? f.letter + ' · ' : ''}${f.name}: ${T(f.partial && f.state === 'done' ? 'Ответил не до конца' : FOLLOWER[f.state])}`;
    const why = f.note || f.error || (f.lost ? 'Прошлый разговор не открылся, начат новый' : '');
    const card = el('div', { className: 'card' });
    if (f.answer) {
      const d = el('details', { open: open.has(id) }, el('summary', { textContent: title }), el('pre', { textContent: f.answer }),
        el('button', { textContent: T('Скопировать'), onclick: e => { navigator.clipboard.writeText(f.answer); e.target.textContent = T('Скопировано'); } }));
      d.dataset.id = id; card.append(d);
    } else card.append(el('b', { textContent: title }));
    if (why) card.append(el('p', { className: 'small', textContent: T(why) }));
    if (run.active && f.state === 'waiting') card.classList.add('line'), card.append(el('button', { textContent: T('Пропустить'), onclick: () => call('skip', { id }) }));
    return card;
  }));
}
function showPlan(p) {
  $('plan').textContent = !p ? '' : [p.same.length && T('Продолжим: {0}.', p.same.join(', ')), p.fresh.length && T('Новый чат: {0}.', p.fresh.join(', '))].filter(Boolean).join(' ');
  $('ctxBox').hidden = !p?.canCtx; $('ctx').checked = !!p?.ctx;
}
$('talk').onchange = async e => { await call('setTalk', { talk: e.target.value }); cfg = await loadConfig(); call('relang').catch(() => {}); refresh(); };
$('ctx').onchange = async e => { report(await call('setCtx', { on: e.target.checked })); refresh(); };
$('newTopic').onclick = async () => { report(await call('newTopic')); refresh(); };
$('toLeader').onclick = async () => report(await call('open', { id: cfg.leaderId }));
$('openAll').onclick = async e => {                // открываем в фоне, человека никуда не переключаем
  e.target.disabled = true;
  report(await call('activate', { screen: screenBox(), start: true }).catch(x => ({ ok: false, error: x.message })));
  e.target.disabled = false; refresh();
};
$('cancel').onclick = () => call('cancel');
$('edit').onclick = async () => { cfg = await loadConfig(); showSetup(); };

let queue = Promise.resolve();                     // по очереди: иначе вторая запись затрёт первую
const change = (key, value) => queue = queue.catch(() => {}).then(async () => {
  cfg = await loadConfig();                        // «Показать мышкой» могло изменить настройки
  cfg[key] = value; await saveConfig(cfg);
  $('saved').textContent = T('Сохранено');
});
$('diag').onclick = async e => {
  const box = $('diagText'), name = t => { e.target.firstChild.data = T(t); };
  name('Собираю…');
  const r = await call('diag').catch(x => ({ error: x.message }));
  box.hidden = false; box.value = r?.text || T('Ошибка: {0}', T(r?.error || 'нет ответа'));
  box.focus(); box.select();
  try { await navigator.clipboard.writeText(box.value); name('Скопировано'); }
  catch { name(document.execCommand('copy') ? 'Скопировано' : 'Скопируйте текст ниже'); }
};
// Одно поле для двух инструкций: сводка ведущего или решение судьи
const textKey = () => cfg.judge ? ['judgeText', JUDGE] : ['instruction', INSTRUCTIONS];
$('instruction').onchange = e => { const [key, base] = textKey(); change(key, e.target.value.trim() || base[LANG]); };
$('resetInstruction').onclick = () => { const [key, base] = textKey(); $('instruction').value = base[LANG]; change(key, base[LANG]); };
$('passPrev').onchange = e => change('passPrev', e.target.checked);
$('updateCheck').onchange = async e => { await change('updateCheck', e.target.checked); checkForUpdate(); };
// Два стиля письма противоречат друг другу: включается один из них
for (const [k, other] of [['ste', 'human'], ['human', 'ste']]) $(k).onchange = async e => {
  await change(k, e.target.checked);
  if (e.target.checked && cfg[other]) await change(other, false);
  showForm();
};
for (const k of ['judge', 'roleOn']) $(k).onchange = async e => { await change(k, e.target.checked); showForm(); };
$('role').onchange = async e => { await change('role', e.target.value); showForm(); };
$('customRole').onchange = e => change('customRole', e.target.value.trim());
$('mode').onchange = async e => { await change('mode', e.target.value); showForm(); call('relang').catch(() => {}); };
function showForm() {
  $('mode').value = cfg.mode; $('talk').value = cfg.talk; $('ste').checked = cfg.ste; $('human').checked = cfg.human; $('expertNote').hidden = cfg.mode !== 'expert';
  $('judge').checked = cfg.judge; $('roleOn').checked = cfg.roleOn; $('role').value = cfg.role;
  $('roleBox').hidden = !cfg.roleOn; $('customRole').hidden = cfg.role !== 'custom';
  $('instructionName').textContent = T(cfg.judge ? 'Инструкция для судьи' : 'Инструкция для ведущего');
  $('instruction').value = cfg[textKey()[0]];
  $('version').textContent = chrome.runtime.getManifest().version;
}
// Закрытие в два нажатия: первое показывает, что будет
let armed;
$('closeAll').onclick = async e => {
  const b = e.currentTarget, calm = () => { clearTimeout(armed); armed = 0; b.classList.remove('danger'); b.textContent = T('Закрыть все окна'); };
  $('closed').textContent = '';
  if (!armed) { b.textContent = T('Нажмите ещё раз, чтобы закрыть'); b.classList.add('danger'); armed = setTimeout(calm, 5000); return; }
  calm();
  const r = await call('closeAll'); report(r);
  if (r?.ok) $('closed').textContent = [T('Закрыто вкладок: {0}.', r.closed), r.pinned ? T('Закреплённые остались: {0}.', r.pinned) : ''].filter(Boolean).join(' ');
  refresh();
};
// Режим могли сменить кнопками на странице чата
chrome.storage.onChanged.addListener(ch => {
  const v = ch.config?.newValue;
  if (v && cfg && !$('work').hidden) { cfg.mode = v.mode; cfg.ste = v.ste; cfg.human = v.human; cfg.talk = v.talk; showForm(); }
  if (ch.update && cfg) { updateInfo = ch.update.newValue || null; showUpdate(); }   // фон проверил версию по расписанию
});
$('openMode').onchange = async e => { await change('openMode', e.target.value); report(await call('activate', { screen: screenBox(), start: true })); };
$('timeoutSec').onchange = e => { const v = Math.min(900, Math.max(30, +e.target.value || 180)); e.target.value = v; change('timeoutSec', v); };

(async () => { cfg = await loadConfig(); applyLang(); cfg.setupDone ? showWork() : showSetup(); checkForUpdate(); })();

// ---------- новая версия: только строка со ссылкой, ничего не скачиваем ----------
let updateInfo = null;
async function checkForUpdate() {                  // фон сам решает, пора ли спрашивать GitHub
  updateInfo = cfg.updateCheck ? await call('update').catch(() => null) : null;
  showUpdate();
}
function showUpdate() {
  const box = $('update'), v = cfg?.updateCheck && updateInfo ? newerVersion(updateInfo.latest, chrome.runtime.getManifest().version) : '';
  box.hidden = !v;
  if (!v) return void box.replaceChildren();
  box.replaceChildren(el('b', { textContent: T('Доступно обновление: {0}', v) }), ' ',
    el('a', { href: releaseLink(updateInfo.url), target: '_blank', rel: 'noopener noreferrer', textContent: T('Страница релиза'), title: T('Откроет страницу релиза на GitHub в новой вкладке.') }),
    el('br'), T('Как обновить: скачайте ZIP, распакуйте его поверх старой папки и нажмите круглую стрелку на карточке Episode Hub в chrome://extensions.'));
}

// ---------- «Поддержать»: скромная карточка, закрывается навсегда ----------
const SUPPORT_PREVIEW = false;                     // true только для просмотра карточки поддержки
const SUPPORT_AFTER = 20;                          // карточка появляется один раз, после стольких успешных вопросов
(async () => {
  const { supportHidden, asks = 0 } = await chrome.storage.local.get(['supportHidden', 'asks']);
  $('support').hidden = SUPPORT_PREVIEW ? false : !!supportHidden || asks < SUPPORT_AFTER;
})();
$('supportHide').onclick = async () => { $('support').hidden = true; await chrome.storage.local.set({ supportHidden: true }); };
