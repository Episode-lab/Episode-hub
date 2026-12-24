// Языки интерфейса, кроме русского и английского. Новый язык: файл lang/<код>.js, папка _locales/<код> и код в этом списке.
globalThis.LANG_CODES = ['uk', 'de', 'fr', 'tr', 'es'];
globalThis.LANG_FILES = LANG_CODES.map(c => `lang/${c}.js`);
// В панели файлы языков подключаются отсюда; в фоне и на страницах чатов их загружает background.js
if (globalThis.document?.currentScript) for (const f of LANG_FILES) document.write(`<script src="${f}"><\/script>`);
