// Выполняется в самой странице до её скриптов.
// Chrome почти не выполняет отложенную работу скрытой вкладки: кадры (requestAnimationFrame) и «свободное время»
// (requestIdleCallback). Без кадров чаты не дорисовывают ответ, без свободного времени Gemini не отправляет вопрос.
// Таймеры Chrome задерживает до секунды и дольше (Mistral печатает по буквам), а наблюдатели размера и видимости
// и события прокрутки молчат совсем (DeepSeek без них не строит список сообщений).
// Пока расширение работает с чатом, оно присылает событие episodehub-frame. Тогда мы выполняем эту работу сами,
// и вкладку не нужно показывать человеку. Когда события прекращаются, страница снова ведёт себя как обычно.
(() => {
  if (window.__episodeHubFrames) return;
  window.__episodeHubFrames = true;
  const early = document.readyState === 'loading';
  const getter = (name, proto = Document.prototype) => Object.getOwnPropertyDescriptor(proto, name).get;
  const realHidden = getter('hidden'), realState = getter('visibilityState');
  const isHidden = () => realHidden.call(document);

  // ---------- кадры и свободное время ----------
  const raf = window.requestAnimationFrame.bind(window), caf = window.cancelAnimationFrame.bind(window);
  const queue = new Map(), idle = new Map();
  window.requestAnimationFrame = cb => {
    const id = raf(t => { if (queue.delete(id)) cb(t); });
    queue.set(id, cb);
    return id;
  };
  window.cancelAnimationFrame = id => { queue.delete(id); caf(id); };
  const ric = window.requestIdleCallback?.bind(window), cic = window.cancelIdleCallback?.bind(window);
  if (ric) {
    window.requestIdleCallback = (cb, opt) => {
      const id = ric(d => { if (idle.delete(id)) cb(d); }, opt);
      idle.set(id, cb);
      return id;
    };
    window.cancelIdleCallback = id => { idle.delete(id); cic(id); };
  }
  const run = (cb, arg) => { try { cb(arg); } catch (e) { reportError(e); } };

  // ---------- таймеры ----------
  const timers = new Map();                        // id -> { due, every, fn }
  const nativeSet = { setTimeout: window.setTimeout.bind(window), setInterval: window.setInterval.bind(window) };
  const nativeClear = window.clearTimeout.bind(window);   // у таймеров и интервалов общий список номеров
  for (const name of ['setTimeout', 'setInterval']) window[name] = (cb, ms, ...args) => {
    if (typeof cb !== 'function') return nativeSet[name](cb, ms, ...args);
    const every = name === 'setInterval' ? Math.max(4, +ms || 0) : 0;
    const t = { due: performance.now() + (every || +ms || 0), every, fn: () => cb.apply(window, args) };
    const id = nativeSet[name](() => {
      if (!timers.has(id)) return;
      if (every) { if (performance.now() < t.due - 5) return; t.due = performance.now() + every; } else timers.delete(id);
      t.fn();
    }, ms);
    timers.set(id, t);
    return id;
  };
  window.clearTimeout = window.clearInterval = id => { timers.delete(id); nativeClear(id); };
  function runTimers() {
    const now = performance.now();
    for (const [id, t] of [...timers]) {
      if (t.due > now || !timers.has(id)) continue;
      if (t.every) t.due = now + t.every; else { timers.delete(id); nativeClear(id); }
      run(t.fn);
    }
  }

  // ---------- наблюдатели размера и видимости, прокрутка ----------
  const watchers = new Set();                      // WeakRef: чужую память не держим
  const each = (set, f) => { for (const r of [...set]) { const x = r.deref(); if (x) f(x); else set.delete(r); } };
  function wrapObserver(name, measure) {
    const Native = window[name];
    if (!Native) return;
    window[name] = class extends Native {
      #seen = []; #cb;
      constructor(cb, opt) {
        super((list, self) => { for (const e of list) this.#note(e.target, measure(e.target, this).key); cb.call(self, list, self); }, opt);
        this.#cb = cb; watchers.add(new WeakRef(this));
      }
      #note(el, key) { const s = this.#seen.find(x => x.ref.deref() === el); if (s) s.key = key; }
      observe(el, opt) { super.observe(el, opt); this.#seen = this.#seen.filter(x => x.ref.deref() && x.ref.deref() !== el); this.#seen.push({ ref: new WeakRef(el), key: null }); }
      unobserve(el) { super.unobserve(el); this.#seen = this.#seen.filter(x => x.ref.deref() !== el); }
      disconnect() { super.disconnect(); this.#seen = []; }
      __episodeHubPump() {
        const list = [];
        for (const s of this.#seen) {
          const el = s.ref.deref();
          if (!el?.isConnected) continue;
          const m = measure(el, this);
          if (m.key !== s.key) { s.key = m.key; list.push(m.entry()); }
        }
        if (list.length) run(() => this.#cb.call(this, list, this));
      }
    };
    Object.defineProperty(window[name], 'name', { value: name });
  }
  wrapObserver('ResizeObserver', el => {
    const r = el.getBoundingClientRect(), c = getComputedStyle(el), n = k => parseFloat(c[k]) || 0;
    const bw = el.offsetWidth ?? r.width, bh = el.offsetHeight ?? r.height;
    const w = Math.max(0, bw - n('paddingLeft') - n('paddingRight') - n('borderLeftWidth') - n('borderRightWidth'));
    const h = Math.max(0, bh - n('paddingTop') - n('paddingBottom') - n('borderTopWidth') - n('borderBottomWidth'));
    const box = (a, b) => [{ inlineSize: a, blockSize: b }], d = devicePixelRatio;
    return { key: [bw, bh, w, h].join(), entry: () => ({ target: el, contentRect: new DOMRect(n('paddingLeft'), n('paddingTop'), w, h),
      borderBoxSize: box(bw, bh), contentBoxSize: box(w, h), devicePixelContentBoxSize: box(Math.round(w * d), Math.round(h * d)) }) };
  });
  wrapObserver('IntersectionObserver', (el, io) => {
    const r = el.getBoundingClientRect(), base = io.root?.getBoundingClientRect?.() || new DOMRect(0, 0, innerWidth, innerHeight);
    const m = (io.rootMargin || '0px').split(' ').map(v => v.endsWith('%') ? parseFloat(v) / 100 * base.height : parseFloat(v) || 0);
    const [t, right = t, b = t, l = right] = m;
    const root = new DOMRect(base.left - l, base.top - t, base.width + l + right, base.height + t + b);
    const x = Math.max(r.left, root.left), y = Math.max(r.top, root.top), w = Math.min(r.right, root.right) - x, h = Math.min(r.bottom, root.bottom) - y;
    const shown = !!el.getClientRects().length && w >= 0 && h >= 0, area = r.width * r.height;
    const ratio = shown ? (area ? w * h / area : 1) : 0;
    return { key: shown + '|' + (io.thresholds || [0]).filter(v => ratio >= v).length, entry: () => ({ target: el, time: performance.now(), isIntersecting: shown, isVisible: false,
      intersectionRatio: ratio, boundingClientRect: r, rootBounds: root, intersectionRect: shown ? new DOMRect(x, y, w, h) : new DOMRect() }) };
  });
  const scrollers = new Set(), places = new WeakMap(), listen = EventTarget.prototype.addEventListener;
  const placeOf = el => el.scrollTop + '|' + el.scrollLeft;
  EventTarget.prototype.addEventListener = function (type, ...rest) {
    if (type === 'scroll' && this instanceof Element && !places.has(this)) { places.set(this, placeOf(this)); scrollers.add(new WeakRef(this)); }
    return listen.call(this, type, ...rest);
  };

  // ---------- видимость: только пока расширение работает с чатом ----------
  const AWAKE_MS = 4000;
  let awake = false, lastFrame = 0;
  Object.defineProperty(document, 'hidden', { configurable: true, get: () => awake ? false : isHidden() });
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => awake ? 'visible' : realState.call(document) });
  addEventListener('visibilitychange', e => { if (awake && e.isTrusted) e.stopImmediatePropagation(); }, true);
  const tell = () => document.dispatchEvent(new Event('visibilitychange', { bubbles: true }));
  function sleepAgain() {
    const left = lastFrame + AWAKE_MS - performance.now();
    if (left > 0) return void nativeSet.setTimeout(sleepAgain, left + 50);
    awake = false;
    if (isHidden()) tell();
  }

  document.addEventListener('episodehub-frame', () => {
    if (!isHidden()) return;
    lastFrame = performance.now();
    if (!awake) { awake = true; tell(); nativeSet.setTimeout(sleepAgain, AWAKE_MS); }
    runTimers();
    each(scrollers, el => { const p = placeOf(el); if (p !== places.get(el)) { places.set(el, p); el.dispatchEvent(new Event('scroll')); } });
    const free = [...idle]; idle.clear();
    for (const [id, cb] of free) {
      cic(id);
      const end = performance.now() + 50;
      run(cb, { didTimeout: false, timeRemaining: () => Math.max(0, end - performance.now()) });
    }
    const list = [...queue]; queue.clear();
    for (const [id, cb] of list) { caf(id); run(cb, performance.now()); }
    each(watchers, o => o.__episodeHubPump());
  });
  // Номер в имени события: после обновления расширения старые страницы не отвечают, и фон их обновляет
  document.addEventListener('episodehub-ask-3', () => { if (early) document.dispatchEvent(new Event('episodehub-early-3')); });
})();
