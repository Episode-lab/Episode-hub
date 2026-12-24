// Общие данные: список готовых чатов и настройки по умолчанию.
// Если сайт сменил дизайн, меняйте селекторы здесь (или «Показать мышкой» в панели).
const PRESETS = [
  {
    id: 'chatgpt', name: 'ChatGPT', url: 'https://chatgpt.com/', basePaths: ['/'],
    selectors: {
      input: '#prompt-textarea',
      send: '[data-testid="send-button"], #composer-submit-button',
      stop: '[data-testid="stop-button"]',
      answer: '[data-markdown-text-style="assistant-message"], [data-message-author-role="assistant"]'
    }
  },
  {
    id: 'claude', name: 'Claude', url: 'https://claude.ai/new', basePaths: ['/new', '/'],
    selectors: {
      input: 'div.ProseMirror[contenteditable="true"]',
      send: 'button[aria-label="Send message"], button[aria-label="Send Message"], button[aria-label^="Отправить"]',
      stop: 'button[aria-label="Stop response"], [data-is-streaming="true"]',
      answer: '.font-claude-response, .font-claude-message'
    }
  },
  {
    id: 'gemini', name: 'Gemini', url: 'https://gemini.google.com/app', basePaths: ['/app', '/'],
    selectors: {
      input: 'rich-textarea .ql-editor[contenteditable="true"]',
      send: 'button.send-button:not(.stop)',
      stop: 'button.send-button.stop',
      answer: 'model-response message-content'
    }
  },
  {
    id: 'qwen', name: 'Qwen', url: 'https://chat.qwen.ai/', basePaths: ['/'],
    selectors: {
      input: '#chat-input, textarea.message-input-textarea',
      send: '#send-message-button, button.send-button',
      stop: 'button.stop-button',
      answer: '.response-message-content'
    }
  },
  {
    id: 'deepseek', name: 'DeepSeek', url: 'https://chat.deepseek.com/', basePaths: ['/'],
    selectors: { input: '#chat-input, textarea', send: '', stop: '', answer: '.ds-markdown' }
  },
  {
    // Главная страница Muse — общая переписка со всей историей, поэтому берём отдельный чистый чат
    id: 'muse', name: 'Muse', url: 'https://muse.ai/thread/new', basePaths: ['/thread/new'],
    selectors: {
      input: 'textarea[data-hatch-composer-prehydration-input], textarea',
      send: 'button[data-pel-click="chat_send_message"]',
      stop: '',
      answer: '[data-message-item][data-message-role="assistant"] .hatch-chat-groupable-bubble'
    }
  }
];

// Задание ведущему. Стоит в конце сообщения, после ответов: так модель точнее держит структуру.
const INSTRUCTIONS = {
  ru: `Ты — ведущая нейросеть. Выше вопрос пользователя и ответы других нейросетей. Сначала реши вопрос самостоятельно, затем проверь каждый ответ. Напиши одну сводку, понятную человеку без специальных знаний. Пиши на языке вопроса.

Ответь строго по шаблону. Сохрани заголовки и их порядок:

## Вывод
Прямой ответ на вопрос.

## Кто что ответил
| Нейросеть | Суть ответа | Оценка |
|---|---|---|
| имя | главная мысль ответа своими словами | ✅ верно, ⚠️ неполно или ❌ ошибка, и причина в нескольких словах |
Одна строка на каждую нейросеть. Если часть ответа неверна, ставь ⚠️ и назови ошибку. Последней строкой добавь свой ответ: твоё имя и пометка «ведущая».

## Расхождения
Только прямые противоречия между ответами, не больше 3 пунктов. Формат пункта: **предмет спора** — кто что утверждает; прав тот-то, потому что… Пункт — до 2 коротких предложений. Совпадения и дополнения сюда не пиши. Если противоречий нет, напиши: «Нет, ответы совпадают».

## Резюме
Что сделать или запомнить и что стоит проверить.

Правила:
- Начни сразу с заголовка «Вывод». Резюме — конец ответа: не задавай вопросов и ничего не предлагай.
- Не повторяй одну мысль в разных разделах.
- Не делай вложенных списков.
- Перед тем как написать имя нейросети, сверься с её ответом. Не приписывай ей того, чего там нет.
- Мнение большинства и имя нейросети не доказывают правоту.
- Не выдумывай факты и источники.`,
  en: `You are the lead AI. Above are the user's question and the answers of other AIs. First solve the question yourself, then check each answer. Write one summary that a person without special knowledge can understand. Write in the language of the question.

Follow this template exactly. Keep the headings and their order:

## Conclusion
A direct answer to the question.

## Who said what
| AI | Main point | Verdict |
|---|---|---|
| name | the main idea of the answer in your own words | ✅ correct, ⚠️ incomplete or ❌ wrong, and the reason in a few words |
One row for each AI. If a part of an answer is wrong, use ⚠️ and name the error. In the last row add your own answer: your name and the mark “lead”.

## Disagreements
Only direct contradictions between the answers, 3 items at most. Item format: **subject of the dispute** — who claims what; who is right, because… An item has up to 2 short sentences. Do not list agreements or additions here. If there are no contradictions, write: “None, the answers agree”.

## Summary
What to do or remember, and what is worth checking.

Rules:
- Start directly with the heading “Conclusion”. The summary is the end of the answer: ask no questions and offer nothing.
- Do not repeat one idea in different sections.
- Do not use nested lists.
- Before you write the name of an AI, check its answer. Do not attribute to it anything that is not there.
- The majority opinion and the name of an AI do not prove that an answer is right.
- Do not invent facts or sources.`
};
// Задание судье (включается отдельно). По мотивам совета моделей Андрея Карпати: github.com/karpathy/llm-council.
// Судья выносит решение с доводами, а не складывает ответы. Имена нейросетей от него скрыты.
const JUDGE = {
  ru: `Ты — председатель совета нейросетей и судья. Выше вопрос пользователя и ответы участников под буквами. Имена скрыты, чтобы ты судил текст, а не автора.

Твоя работа — вынести решение, а не пересказать или сложить ответы. Порядок работы:
1. Реши вопрос сам, не опираясь на ответы.
2. Найди утверждения, от которых зависит решение. Каждое проверь: пересчитай, выведи логически, сверь с тем, что знаешь точно.
3. Сравни ответы по критериям: верность, доказательства, полнота, польза для пользователя. Длина, уверенный тон и красивое оформление баллов не дают.
4. Если участники спорят, назови, кто прав, и покажи довод, который решает спор. Если большинство ошиблось, скажи об этом прямо.
5. Если твоё собственное решение оказалось слабее, смени его и назови, чей довод тебя убедил.

Ответь строго по шаблону, на языке вопроса:

## Решение
Прямой ответ на вопрос и главный довод. Уверенность: высокая, средняя или низкая — и почему.

## Оценка ответов
| Место | Ответ | Балл 0–10 | Сильное | Ошибка или пробел |
|---|---|---|---|---|
Строка на каждый ответ, от лучшего к худшему. В последней колонке укажи конкретное место: что сказано и как верно. Если ошибок нет, напиши «не нашёл».

## Спорные пункты
Для каждого прямого противоречия: предмет — кто что утверждает — кто прав — решающий довод. Если противоречий нет: «Нет».

## Что взято и что отклонено
Какие мысли вошли в решение и из какого ответа. Какие отклонены и почему.

## Что проверить
Только то, что ты не смог подтвердить, и способ проверки. Если всё подтверждено: «Нет».

Правила:
- Не приписывай ответу того, чего в нём нет. Короткая цитата лучше пересказа.
- Не выдумывай факты и источники. Не знаешь — так и напиши.
- Если точное число или дату ты назвал по памяти, внеси их в «Что проверить».
- Большинство голосов — не доказательство.`,
  en: `You are the chair of a council of AIs and the judge. Above are the user's question and the members' answers under letters. Names are hidden so that you judge the text, not the author.

Your job is to make a decision, not to retell or merge the answers. Work in this order:
1. Solve the question yourself, without relying on the answers.
2. Find the claims that decide the outcome. Check each one: recalculate, derive it logically, compare it with what you know for certain.
3. Compare the answers by these criteria: correctness, evidence, completeness, usefulness for the user. Length, a confident tone and nice formatting earn no points.
4. If the members disagree, say who is right and give the argument that settles the dispute. If the majority is wrong, say so directly.
5. If your own solution turned out to be weaker, change it and say whose argument convinced you.

Follow this template exactly, in the language of the question:

## Decision
A direct answer to the question and the main argument. Confidence: high, medium or low, and why.

## Scores
| Place | Answer | Score 0–10 | Strong point | Error or gap |
|---|---|---|---|---|
One row for each answer, from best to worst. In the last column name the exact place: what is said and what is correct. If there are no errors, write “none found”.

## Disputed points
For each direct contradiction: the subject — who claims what — who is right — the deciding argument. If there are no contradictions: “None”.

## Accepted and rejected
Which ideas went into the decision and from which answer. Which were rejected and why.

## What to check
Only what you could not confirm, and how to check it. If everything is confirmed: “None”.

Rules:
- Do not attribute to an answer anything that is not there. A short quotation is better than a retelling.
- Do not invent facts or sources. If you do not know, say so.
- If you give an exact number or date from memory, list it in “What to check”.
- A majority of votes is not proof.`
};
// Тематические роли (включаются отдельно): task получают все чаты, judge — ведущий
const ROLES = [
  { id: "researcher",
    ru: { name: "Исследователь", task: "Раздели установленные факты, выводы и предположения. Для каждого важного факта назови источник и дату. Покажи данные, которые противоречат выводу.", judge: "Есть ли у факта источник, существует ли он, не выдан ли вывод за факт." },
    en: { name: "Researcher", task: "Separate established facts, conclusions and assumptions. Name the source and date of each important fact. Show the data that contradict the conclusion.", judge: "Whether a fact has a source, whether the source exists, and whether a conclusion is presented as a fact." } },
  { id: "journalist",
    ru: { name: "Журналист", task: "Ответь: кто, что, где, когда, почему и как. Отдели подтверждённое от заявленного. Дай позиции всех сторон.", judge: "Подтверждение фактов, баланс сторон, точность цитат." },
    en: { name: "Journalist", task: "Answer who, what, where, when, why and how. Separate what is confirmed from what is claimed. Give the positions of all sides.", judge: "Confirmation of facts, balance between the sides, accuracy of quotations." } },
  { id: "writer",
    ru: { name: "Писатель", task: "Напиши текст с ясным замыслом, конкретными деталями и своим голосом. Избегай штампов.", judge: "Замысел, язык, цельность. Выбери лучший текст и приведи его, а не склеивай куски разных текстов." },
    en: { name: "Writer", task: "Write with a clear idea, concrete details and a voice of your own. Avoid clichés.", judge: "Idea, language, unity. Choose the best text and quote it; do not glue together pieces of different texts." } },
  { id: "editor",
    ru: { name: "Редактор", task: "Исправь ошибки, убери лишнее, сохрани смысл и голос автора. Перечисли важные правки.", judge: "Не изменён ли смысл, обоснована ли каждая правка." },
    en: { name: "Editor", task: "Correct the errors, remove what is not needed, keep the meaning and the voice of the author. List the important edits.", judge: "Whether the meaning has changed and whether each edit is justified." } },
  { id: "finance",
    ru: { name: "Финансовый аналитик", task: "Покажи расчёт, допущения и три сценария: плохой, базовый, хороший. Назови риски и дату данных.", judge: "Пересчитай все числа. Проверь ставки, сроки, налоги и комиссии. Добавь строку: «Это не замена консультации специалиста»." },
    en: { name: "Financial analyst", task: "Show the calculation, the assumptions and three scenarios: bad, base and good. Name the risks and the date of the data.", judge: "Recalculate all numbers. Check rates, terms, taxes and fees. Add the line: “This does not replace professional advice”." } },
  { id: "lawyer",
    ru: { name: "Юрист", task: "Назови страну, норму и её редакцию. Отдели норму от толкования. Скажи, в каком случае нужен юрист.", judge: "Существует ли норма и действует ли она в этой стране. Добавь строку: «Это не замена консультации специалиста»." },
    en: { name: "Lawyer", task: "Name the country, the legal rule and its version. Separate the rule from its interpretation. Say when a lawyer is needed.", judge: "Whether the rule exists and applies in this country. Add the line: “This does not replace professional advice”." } },
  { id: "marketer",
    ru: { name: "Маркетолог", task: "Опиши аудиторию, её задачу, предложение и способ проверки. Дай варианты.", judge: "Связь с аудиторией, измеримость, нет ли обещаний без оснований." },
    en: { name: "Marketer", task: "Describe the audience, its task, the offer and the way to test it. Give options.", judge: "Fit with the audience, measurability, and whether there are promises without grounds." } },
  { id: "developer",
    ru: { name: "Программист", task: "Дай рабочий код, крайние случаи и способ проверки. Назови версии.", judge: "Запустится ли код, существуют ли использованные функции, безопасен ли он." },
    en: { name: "Developer", task: "Give working code, edge cases and a way to test it. Name the versions.", judge: "Whether the code will run, whether the functions it uses exist, and whether it is safe." } },
  { id: "data",
    ru: { name: "Аналитик данных", task: "Назови метод, допущения и ограничения. Отдели связь от причины.", judge: "Верен ли метод, хватает ли данных для вывода." },
    en: { name: "Data analyst", task: "Name the method, the assumptions and the limits. Separate correlation from cause.", judge: "Whether the method is right and whether the data are enough for the conclusion." } },
  { id: "teacher",
    ru: { name: "Учитель", task: "Объясни от простого к сложному, дай пример и вопрос для самопроверки.", judge: "Верность упрощений, понятность новичку." },
    en: { name: "Teacher", task: "Explain from simple to complex, give an example and a question for self-testing.", judge: "Whether the simplifications are correct and clear to a beginner." } },
  { id: "product",
    ru: { name: "Продакт-менеджер", task: "Опиши проблему, пользователя, варианты, выбор и показатель успеха.", judge: "Решает ли вариант проблему, названа ли цена выбора." },
    en: { name: "Product manager", task: "Describe the problem, the user, the options, the choice and the measure of success.", judge: "Whether the option solves the problem and whether the cost of the choice is named." } },
  { id: "translator",
    ru: { name: "Переводчик", task: "Переведи смысл, стиль и термины. Отметь места с двумя толкованиями.", judge: "Потери смысла, термины, естественность." },
    en: { name: "Translator", task: "Translate the meaning, the style and the terms. Mark the places with two readings.", judge: "Loss of meaning, terms, natural wording." } },
  { id: "critic",
    ru: { name: "Критик", task: "Найди самые сильные возражения и условия, при которых идея не сработает.", judge: "Возражения по существу, а не придирки." },
    en: { name: "Critic", task: "Find the strongest objections and the conditions under which the idea will not work.", judge: "Objections to the substance, not nitpicking." } }
];
const activeRole = cfg => cfg.roleOn ? (cfg.role === 'custom' ? { custom: cfg.customRole } : { id: cfg.role }) : null;
const roleOf = x => x[LANG] || I18N[LANG]?.roles?.[x.id] || x.en;
const roleText = (role, part) => { if (!role) return ''; if (role.custom !== undefined) return part === 'task' ? role.custom.trim() : ''; const x = ROLES.find(x => x.id === role.id); return x ? roleOf(x)[part] : ''; };

// Прежние тексты по умолчанию: если человек их не менял, заменяем новыми
const OLD_INSTRUCTIONS = [`Ниже вопрос и ответы других нейросетей. Сначала реши вопрос сам. Затем сравни ответы: где они согласны, где расходятся и кто прав. Не считай мнение большинства доказательством. Отметь факты, которые нужно проверить. В конце дай один ясный итог.`, `Below are a question and answers from other AIs. First solve the question yourself. Then compare the answers: where they agree, where they differ and who is right. Do not treat the majority opinion as proof. Mark the facts that need checking. Finish with one clear conclusion.`];

// Режимы ответа: wait — множитель времени ожидания, chars — предел длины одного ответа для ведущего
const MODES = { short: { wait: 2 / 3, chars: 3000 }, full: { wait: 1, chars: 6000 }, expert: { wait: 2, chars: 9000 } };
const TOTAL_CHARS = 24000;   // все ответы вместе: иначе сообщение ведущему может не поместиться
const PROMPTS = {
  ru: {
    followers: {
      short: 'Отвечай коротко, до 100 слов. Первая строка — прямой ответ, затем главный довод. Без вступления, повторов и предложений продолжить.',
      full: 'Отвечай подробно, до 400 слов. Первая строка — прямой ответ, затем причины и пример. Без вступления и предложений продолжить.',
      expert: 'Отвечай как специалист в этой области, до 900 слов. Первая строка — прямой ответ. Затем дай разбор, допущения, риски и вывод. Раздели факты и предположения. Назови источники, если уверен в них. Не выдумывай источники.'
    },
    leader: {
      short: 'Объём: короткий. «Вывод» — 1–2 предложения. Суть ответа в таблице — до 12 слов. «Резюме» — 1 предложение.',
      full: 'Объём: расширенный. «Вывод» — до 3 предложений. Суть ответа в таблице — до 25 слов. После таблицы добавь раздел «## Почему так»: причины и пример, до 150 слов. «Резюме» — до 3 предложений.',
      expert: 'Объём: экспертный. Пиши как специалист в этой области. «Вывод» — до 4 предложений. Суть ответа в таблице — до 30 слов. После таблицы добавь раздел «## Разбор»: до 5 пунктов с главными доводами, допущениями и рисками; отдели факты от предположений. В «Резюме» укажи степень уверенности (высокая, средняя, низкая) и то, что изменило бы вывод.'
    },
    judge: {
      short: 'Объём: короткий. «Решение» — 1–3 предложения. Ячейка таблицы — до 10 слов. Раздел «Что взято и что отклонено» — до 2 предложений.',
      full: 'Объём: расширенный. «Решение» — до 5 предложений. Ячейка таблицы — до 25 слов. Покажи проверку главного утверждения.',
      expert: 'Объём: экспертный. Пиши как специалист в этой области. Покажи проверку каждого утверждения, от которого зависит решение. Назови допущения и то, что изменило бы решение.'
    },
    ste: 'Пиши по правилам ASD-STE100 (Simplified Technical English), перенесённым на язык ответа. Одно предложение — одна мысль. Инструкция — до 20 слов и одно действие в предложении, описание — до 25 слов. Абзац — до 6 предложений. Действительный залог, в инструкциях повелительное наклонение. Одно слово — одно значение: не заменяй термин синонимом. Простые слова, без жаргона и метафор. Предупреждение ставь перед действием. Код, цитаты и названия не меняй.',
    human: 'Пиши живым разговорным языком, как умный знакомый объясняет другу. Короткие и длинные предложения чередуй. Не начинай со штампов вроде «Конечно!» и «Отличный вопрос!», не заканчивай пересказом и предложением помочь ещё. Не перегружай ответ списками и заголовками: где можно, пиши связным текстом. Не пиши то, чего не знаешь: лучше скажи «не уверен». Код, цитаты и названия не меняй.'
  },
  en: {
    followers: {
      short: 'Answer briefly, up to 100 words. First line: the direct answer, then the main reason. No introduction, no repetition and no offers to continue.',
      full: 'Answer in detail, up to 400 words. First line: the direct answer, then the reasons and an example. No introduction and no offers to continue.',
      expert: 'Answer as a specialist in this field, up to 900 words. First line: the direct answer. Then give an analysis, assumptions, risks and a conclusion. Separate facts from assumptions. Name sources only if you are sure of them. Do not invent sources.'
    },
    leader: {
      short: 'Length: short. “Conclusion”: 1–2 sentences. Main point in the table: up to 12 words. “Summary”: 1 sentence.',
      full: 'Length: detailed. “Conclusion”: up to 3 sentences. Main point in the table: up to 25 words. After the table add the section “## Why”: the reasons and an example, up to 150 words. “Summary”: up to 3 sentences.',
      expert: 'Length: expert. Write as a specialist in this field. “Conclusion”: up to 4 sentences. Main point in the table: up to 30 words. After the table add the section “## Analysis”: up to 5 items with the main arguments, assumptions and risks; separate facts from assumptions. In “Summary” state how certain you are (high, medium, low) and what would change the conclusion.'
    },
    judge: {
      short: 'Length: short. “Decision”: 1–3 sentences. A table cell: up to 10 words. “Accepted and rejected”: up to 2 sentences.',
      full: 'Length: detailed. “Decision”: up to 5 sentences. A table cell: up to 25 words. Show how you checked the main claim.',
      expert: 'Length: expert. Write as a specialist in this field. Show how you checked each claim that decides the outcome. Name the assumptions and what would change the decision.'
    },
    ste: 'Write according to ASD-STE100 (Simplified Technical English). If you answer in another language, apply the same rules to it. One idea per sentence. Instructions: up to 20 words and one action per sentence. Descriptions: up to 25 words per sentence. Paragraphs: up to 6 sentences. Use the active voice, and the imperative in instructions. One word has one meaning: do not replace a term with a synonym. Use simple words, no jargon and no metaphors. Put a warning before the action it applies to. Do not change code, quotations or names.',
    human: 'Write in natural, conversational language, the way a knowledgeable friend explains something. Mix short and longer sentences. Do not open with stock phrases such as “Sure!” or “Great question!”, and do not close with a recap or an offer to help more. Avoid heavy lists and headings: where you can, write plain connected text. Do not state what you do not know: say “I am not sure” instead. Do not change code, quotations or names.'
  }
};
// Тексты остальных языков лежат в lang/<код>.js
for (const [code, d] of Object.entries(I18N)) { INSTRUCTIONS[code] = d.instruction; JUDGE[code] = d.judge; PROMPTS[code] = d.prompts; }
const formOf = (who, mode, ste, human) => [PROMPTS[LANG][who][mode], ste ? PROMPTS[LANG].ste : '', human ? PROMPTS[LANG].human : ''].filter(Boolean).join('\n');

const DEFAULT_CONFIG = {
  setupDone: false,
  leaderId: 'chatgpt',
  chats: PRESETS.map(p => ({ id: p.id, name: p.name, url: p.url, custom: false, selectors: {},
    enabled: ['chatgpt', 'gemini', 'qwen'].includes(p.id) })),
  instruction: INSTRUCTIONS.ru,
  judge: false,         // судья: решение с доводами вместо сводки
  judgeText: JUDGE.ru,
  roleOn: false,        // тематическая роль
  role: 'researcher',   // id из ROLES или 'custom'
  customRole: '',
  passPrev: true,
  talk: 'continue',     // 'continue' — ведомые продолжают разговор вместе с ведущим | 'new' — каждый вопрос в новых чатах
  mode: 'short',        // 'short' | 'full' | 'expert'
  ste: false,           // ASD-STE100
  human: false,         // человеческий стиль (не вместе с ste)
  openMode: 'tabs',     // 'tabs' | 'windows'
  timeoutSec: 180,
  updateCheck: true     // раз в сутки спрашивать у GitHub номер новой версии
};

async function loadConfig() {
  const { config } = await chrome.storage.local.get('config');
  const c = { ...structuredClone(DEFAULT_CONFIG), ...(config || {}) };
  for (const p of DEFAULT_CONFIG.chats)            // новые готовые чаты после обновления
    if (!c.chats.some(x => x.id === p.id)) c.chats.push({ ...structuredClone(p), enabled: false });
  for (const own of c.chats.filter(x => x.custom)) {   // свой чат, который стал готовым
    const p = PRESETS.find(x => originOf(x.url) === originOf(own.url));
    if (!p) continue;
    const ready = c.chats.find(x => x.id === p.id);
    ready.enabled ||= own.enabled;
    if (c.leaderId === own.id) c.leaderId = p.id;
    c.chats = c.chats.filter(x => x !== own);
  }
  if (!LANGS[c.lang]) {   // первый запуск: язык браузера; если его нет в списке — английский
    const ui = (chrome.i18n?.getUILanguage?.() || '').slice(0, 2).toLowerCase();
    c.lang = LANGS[ui] ? ui : 'en';
  }
  if ([...Object.values(INSTRUCTIONS), ...OLD_INSTRUCTIONS].includes(c.instruction)) c.instruction = INSTRUCTIONS[c.lang];   // свой текст не трогаем
  if (Object.values(JUDGE).includes(c.judgeText)) c.judgeText = JUDGE[c.lang];
  if (c.role !== 'custom' && !ROLES.some(x => x.id === c.role)) c.role = 'researcher';
  globalThis.LANG = c.lang;
  if (!MODES[c.mode]) c.mode = 'short';
  return c;
}
const saveConfig = config => chrome.storage.local.set({ config });

const presetOf = chat => PRESETS.find(p => p.id === chat.id);
function selectorsOf(chat) {
  const taught = Object.fromEntries(Object.entries(chat.selectors || {}).filter(([, v]) => v));
  return { input: '', send: '', stop: '', answer: '', ...(presetOf(chat)?.selectors || {}), ...taught };
}
const originOf = url => { try { return new URL(url).origin; } catch { return ''; } };
// Порт в разрешениях не указывается
const permissionOf = chat => { const u = new URL(chat.url); return `${u.protocol}//${u.hostname}/*`; };
