// Проверка новой версии. Раз в сутки спрашиваем у GitHub номер последнего релиза. Ничего не скачиваем и не запускаем: панель только показывает ссылку.
const UPDATE_API = 'https://api.github.com/repos/Episode-lab/Multi-LLM-Chat-Hub/releases/latest';
const RELEASE_HOME = 'https://github.com/Episode-lab/Multi-LLM-Chat-Hub/';
const RELEASES_URL = RELEASE_HOME + 'releases/latest';
const UPDATE_EVERY = 24 * 3600e3;
const TAG_RE = /^v?\d+(\.\d+){1,3}$/;

// Номер из тега, если он новее текущей версии; иначе ''
function newerVersion(tag, current) {
  if (typeof tag !== 'string' || !TAG_RE.test(tag)) return '';
  const a = tag.replace(/^v/, '').split('.').map(Number), b = String(current).replace(/^v/, '').split('.').map(Number);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] || 0) - (b[i] || 0);
    if (d) return d > 0 ? a.join('.') : '';
  }
  return '';
}
// Ссылку из ответа берём только на страницу этого репозитория
const releaseLink = url => typeof url === 'string' && url.startsWith(RELEASE_HOME) && !/[\s"'<>\\]/.test(url) ? url : RELEASES_URL;
