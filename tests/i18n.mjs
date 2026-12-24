// Проверка переводов: у каждого ключа есть значение на каждом языке. Запуск: node tests/i18n.mjs
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
const ext = path.join(import.meta.dirname, '..', 'extension');
const read = f => fs.readFileSync(path.join(ext, f), 'utf8');
const ctx = vm.createContext({ chrome: {}, structuredClone, URL });
const run = f => vm.runInContext(read(f), ctx, { filename: f });
run('lang/list.js');
for (const f of vm.runInContext('LANG_FILES', ctx)) run(f);
run('i18n.js'); run('sites.js');
const { EN, I18N, LANGS, LANG_CODES, INSTRUCTIONS, JUDGE, PROMPTS, ROLES } = vm.runInContext('({ EN, I18N, LANGS, LANG_CODES, INSTRUCTIONS, JUDGE, PROMPTS, ROLES })', ctx);
const bad = []; const fail = (lang, what, key = '') => bad.push(`${lang}: ${what}${key ? ' — ' + JSON.stringify(key).slice(0, 90) : ''}`);
const marks = s => [(s.match(/\{\d\}/g) || []).sort().join(), (s.match(/\n/g) || []).length, /^\n/.test(s), (s.match(/^#+ |^\||^- |^\d\. /gm) || []).length].join('/');
const same = (lang, key, a, b) => { if (typeof b !== 'string' || !b.trim()) return fail(lang, 'нет перевода', key); if (marks(a) !== marks(b)) fail(lang, 'другие {0}, переносы строк или разметка', key); };
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => typeof v === 'string' ? [[p + k, v]] : flat(v, p + k + '.'));

// Тексты панели и кода есть в таблице
const html = read('panel.html');
const used = [...html.matchAll(/>([^<>]*[а-яё][^<>]*)</gi)].map(m => m[1].trim()).concat([...html.matchAll(/(?:title|placeholder|aria-label)="([^"]*[а-яё][^"]*)"/gi)].map(m => m[1]));
for (const f of ['panel.js', 'background.js', 'content.js', 'update.js'])
  for (const m of read(f).matchAll(/\bT\(\s*'((?:\\.|[^'\\])*)'/g)) used.push(m[1].replace(/\\n/g, '\n').replace(/\\(.)/g, '$1'));
for (const s of new Set(used)) if (!(s in EN)) fail('en', 'текста нет в таблице i18n.js', s);

// Подписи в кавычках совпадают с названиями кнопок и режимов
const labels = Object.entries(EN).filter(([ru]) => ru.length < 40 && !/[.:]$|\{/.test(ru));
const quoted = Object.keys(EN).map(key => [key, labels.filter(([ru]) => ru !== key && key.includes(`«${ru}»`)).map(([ru]) => ru)]).filter(x => x[1].length);

const codes = Object.keys(LANGS);
if (codes.join() !== ['en', 'ru', ...LANG_CODES].join()) fail('*', 'список языков не совпадает с lang/list.js', codes.join());
for (const code of codes) {
  const loc = path.join(ext, '_locales', code, 'messages.json');
  if (!fs.existsSync(loc)) { fail(code, 'нет _locales/' + code + '/messages.json'); continue; }
  const m = JSON.parse(fs.readFileSync(loc, 'utf8'));
  for (const k of ['name', 'description', 'open']) if (!m[k]?.message?.trim()) fail(code, 'нет сообщения в _locales', k);
  if (!m.name?.message?.startsWith('Episode Hub')) fail(code, 'название не начинается с Episode Hub');
  if ((m.name?.message || '').length > 75) fail(code, 'название длиннее 75 знаков');
  if ((m.description?.message || '').length > 132) fail(code, 'описание длиннее 132 знаков');
  for (const [k, v] of flat(PROMPTS.en)) same(code, 'PROMPTS.' + k, v, flat(PROMPTS[code] || {}).find(x => x[0] === k)?.[1]);
  same(code, 'INSTRUCTIONS', INSTRUCTIONS.en, INSTRUCTIONS[code]);
  same(code, 'JUDGE', JUDGE.en, JUDGE[code]);
  for (const r of ROLES) for (const part of ['name', 'task', 'judge']) same(code, `ROLES.${r.id}.${part}`, r.en[part], (r[code] || I18N[code]?.roles?.[r.id])?.[part]);
  if (code === 'en' || code === 'ru') continue;
  const d = I18N[code];
  if (!d.name) fail(code, 'нет названия языка');
  for (const [ru, en] of Object.entries(EN)) same(code, ru, en, d.strings[ru]);
  for (const k of Object.keys(d.strings)) if (!(k in EN)) fail(code, 'лишний ключ', k);
  for (const [key, list] of quoted) for (const ru of list) if (d.strings[key] && d.strings[ru] && !d.strings[key].includes(d.strings[ru])) fail(code, `в тексте нет названия «${d.strings[ru]}»`, key);
  if (!/^(uk)$/.test(code)) for (const [k, v] of [...Object.entries(d.strings), ...flat({ i: d.instruction, j: d.judge, p: d.prompts, r: d.roles })]) if (/[а-яё]/i.test(v)) fail(code, 'кириллица в переводе', k);
}
console.log(bad.length ? bad.join('\n') : `OK: ${Object.keys(EN).length} ключей × ${codes.length} языков (${codes.join(', ')})`);
process.exit(bad.length ? 1 : 0);
